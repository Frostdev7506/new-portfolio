# sshhole: primary-source fact check

Checked 6 November 2026. Research only; no exploitation was performed. Recommended editorial angle: a password-checking error could admit certain accounts intended for SSH keys, but only when several server and account conditions line up.

## Identity and date

- **CVE-2026-123158 is confirmed.** The official CVE Program record is `PUBLISHED`, assigned by MITRE, with publication time `2026-11-05T15:46:26.488Z`. Alpine's statement that no CVE had been assigned was accurate only at its writing time. [Official CVE JSON](https://raw.githubusercontent.com/CVEProject/cvelistV5/main/cves/2026/123xxx/CVE-2026-123158.json), [live CVE API](https://cveawg.mitre.org/api/cve/CVE-2026-123158).
- Portable OpenSSH **10.6p2 was released on 5 November 2026**. Its release notes call the change a critical security workaround and credit Özgün Kültekin of Wakefield. OpenSSH considers the root cause external to sshd while acknowledging that sshd can avoid it. Describe it as an **authentication bypass**, without implying broken SSH encryption. [OpenSSH release notes](https://www.openssh.org/txt/release-10.6p2).
- MITRE's CVSS 3.1 rating is **8.1 High**. If a score appears, attribute it; OpenSSH's word “critical” and the CVSS severity label are different things. [Official CVE JSON](https://raw.githubusercontent.com/CVEProject/cvelistV5/main/cves/2026/123xxx/CVE-2026-123158.json).

## Exact boundary: bytes, not characters

For the SHA-256/SHA-512 salt configuration described in the Alpine advisory, use **257–1,024 bytes, inclusive**. musl's SHA-crypt code sets `KEY_MAX` to 256 and rejects a key longer than that; its SHA-512 wrapper returns `"*"` on failure. OpenSSH's `MAX_PASSWORD_LEN` is 1024, and its check rejects only lengths **greater than** 1024. These are byte-oriented C string checks, so visual character count is not the correct general unit. [musl SHA-512 source](https://git.musl-libc.org/cgit/musl/tree/src/crypt/crypt_sha512.c), [OpenSSH 10.6p1 password code](https://raw.githubusercontent.com/openssh/openssh-portable/V_10_6_P1/auth-passwd.c).

**Source conflict:** the CVE description says “256 and 1024 characters,” while the researcher sometimes says “characters.” Prefer the code-supported byte boundaries above; do not repeat 256 as the triggering lower bound. This is a correction of those summaries, not an unverified alternative exploit. [Official CVE JSON](https://raw.githubusercontent.com/CVEProject/cvelistV5/main/cves/2026/123xxx/CVE-2026-123158.json), [researcher's disclosure](https://sshhole.com/).

## Conditions and account-field distinctions

The relevant configuration is **OpenSSH's sshd on musl Linux, using the non-PAM password path, with `PasswordAuthentication yes`**. PAM support merely being installed or compiled in does not help when `UsePAM no` selects that path. The musl maintainer confirms these settings; OpenSSH's code returns through PAM only when `options.use_pam` is enabled. [musl maintainer's advisory](https://www.openwall.com/lists/musl/2026/11/05/4), [OpenSSH password code](https://raw.githubusercontent.com/openssh/openssh-portable/V_10_6_P1/auth-passwd.c).

| Stored password field | Meaning for this story |
| --- | --- |
| Exactly `*` | The vulnerable sentinel: it is not a real password hash. Under the relevant failure path, musl returns the same string. Do not imply that every account described casually as “key-only” necessarily uses this field. [Researcher's explanation](https://sshhole.com/), [musl SHA-512 source](https://git.musl-libc.org/cgit/musl/tree/src/crypt/crypt_sha512.c). |
| `!` or a Linux locked-password prefix | A different account state. Linux config defines the locked prefix as `!`; the platform check rejects locked accounts before the non-PAM authentication flow. Do not conflate `!` with `*`. [OpenSSH Linux build configuration](https://raw.githubusercontent.com/openssh/openssh-portable/V_10_6_P1/configure.ac), [platform lock check](https://raw.githubusercontent.com/openssh/openssh-portable/V_10_6_P1/platform.c), [allowed-user check](https://raw.githubusercontent.com/openssh/openssh-portable/V_10_6_P1/auth.c). |
| Empty string | Not the same as `*`. OpenSSH has a separate empty-password case, controlled by `PermitEmptyPasswords`, whose default is `no`. Avoid the ambiguous phrase “blank password account.” [OpenSSH password code](https://raw.githubusercontent.com/openssh/openssh-portable/V_10_6_P1/auth-passwd.c), [configuration manual](https://man.openbsd.org/sshd_config#PermitEmptyPasswords). |

Other account restrictions still matter: OpenSSH checks allowed/denied users and groups, account locking, and the login shell. The bypass is not a promise that every system account yields an unrestricted shell. [OpenSSH allowed-user code](https://raw.githubusercontent.com/openssh/openssh-portable/V_10_6_P1/auth.c).

### Why another account matters

When the target's stored field is too short to supply a salt, sshd selects a fallback salt by enumerating account records. Alpine specifies **another local account with a `$5$` or `$6$` hash** for the long-password case. A freshly provisioned host without such a hash does not meet that advisory's conditions. [OpenSSH salt-selection code](https://raw.githubusercontent.com/openssh/openssh-portable/V_10_6_P1/openbsd-compat/xcrypt.c), [Alpine advisory](https://alpinelinux.org/posts/2026-11-05-openssh-password-authentication-bypass/).

**Code-based inference:** the donor account need not itself be permitted to SSH in; `pick_salt()` reads account/password entries and does not run its donor through `allowed_user()`. “Another account has a real password hash” is clearer than “another active SSH user.” Hash type and fallback selection affect the path, so do not present 257–1,024 as a universal boundary for every possible hash format. [OpenSSH salt-selection code](https://raw.githubusercontent.com/openssh/openssh-portable/V_10_6_P1/openbsd-compat/xcrypt.c).

### One connection is safer wording than one attempt

The researcher's disclosure explicitly notes that a `*` in shadow needs a preceding wrong attempt. Therefore **do not promise success on the first password submission**. “One connection” avoids confusing a network connection with the authentication exchanges inside it. The default `MaxAuthTries` is six per connection. [Researcher's disclosure](https://sshhole.com/), [OpenSSH manual](https://man.openbsd.org/sshd_config#MaxAuthTries).

The code explains a plausible reason: the old `shadow_pw()` returns a pointer to musl's reusable `getspnam()` buffer, and `pick_salt()` performs more lookups and zeroes the borrowed hash; it caches the salt for later calls. This is a **source-based explanation, not a reproduction in this research**. The fix duplicates password storage and rejects comparisons against stored hashes shorter than four bytes. [Old OpenSSH helper](https://raw.githubusercontent.com/openssh/openssh-portable/V_10_6_P1/openbsd-compat/xcrypt.c), [musl getspnam source](https://git.musl-libc.org/cgit/musl/plain/src/passwd/getspnam.c), [OpenSSH fix](https://github.com/openssh/openssh-portable/commit/4353fdc43ef646c43a8dda7025cc1a898caf1482).

## Root and Alpine cloud images

Direct password authentication as root still requires **`PermitRootLogin yes`**. OpenSSH's default is `prohibit-password`; the bug does not override that policy. [OpenSSH manual](https://man.openbsd.org/sshd_config#PermitRootLogin).

Alpine's official tiny-cloud images from **3.18.11 through 3.24.3** ship an `alpine` user with `*` and passwordless `doas`. They are safe initially; adding a `$6$` hash can enable entry through `alpine`, then root privileges through `doas`. Do not call all Alpine cloud images immediately exploitable. Cloud-init configurations that disable password authentication are excluded. [Alpine advisory](https://alpinelinux.org/posts/2026-11-05-openssh-password-authentication-bypass/).

## Fixes and operational wording

Use **“install your distribution's fixed OpenSSH package, then restart sshd.”** Upstream's fix is 10.6p2, but stable Alpine branches carry backports with older upstream version numbers. Alpine lists these fixed packages: [Alpine advisory](https://alpinelinux.org/posts/2026-11-05-openssh-password-authentication-bypass/).

| Alpine branch | Fixed `openssh` package |
| --- | --- |
| edge | `10.6_p2-r0` |
| 3.24 | `10.3_p1-r2` |
| 3.23 | `10.2_p1-r1` |
| 3.22 | `10.0_p1-r11` |
| 3.21 | `9.9_p2-r1` |
| 3.20 | `9.7_p1-r6` |
| 3.19 | `9.6_p1-r3` |
| 3.18 | `9.3_p2-r4` |
| 3.17 | `9.1_p1-r7` |
| 3.16 | `9.0_p1-r6` |

Alpine **3.21.10, 3.22.8, 3.23.8, and 3.24.4** include fixes. A package update leaves the existing daemon running until it is restarted. If immediate updating is impossible, set **`PasswordAuthentication no` and restart sshd**, first ensuring working SSH key access. [Alpine release announcement](https://alpinelinux.org/posts/alpine-3.21.10-3.22.8-3.23.8-3.24.4-released/), [musl maintainer's mitigation](https://www.openwall.com/lists/musl/2026/11/05/4), [Alpine advisory](https://alpinelinux.org/posts/2026-11-05-openssh-password-authentication-bypass/).

## Script-ready wording for a 70–90 second Short

These are original proposed lines, not quotations. Keep the conditions adjacent to the hook; allow time for the root caveat and action.

1. **Hook:** “An SSH account intended for keys could accept a password nobody had ever set.” [Researcher's disclosure](https://sshhole.com/)
2. **Scope:** “This is sshhole, CVE-2026-123158: OpenSSH on musl Linux, with PAM off and password login still on.” [Official CVE record](https://raw.githubusercontent.com/CVEProject/cvelistV5/main/cves/2026/123xxx/CVE-2026-123158.json), [musl advisory](https://www.openwall.com/lists/musl/2026/11/05/4)
3. **Mechanism:** “The account stores a star instead of a password hash. musl can return that same star as an error. sshd compared them and called it a match.” [Researcher's disclosure](https://sshhole.com/), [musl source](https://git.musl-libc.org/cgit/musl/tree/src/crypt/crypt_sha512.c)
4. **Condition/boundary:** “With a suitable hash on another local account, passwords from 257 through 1,024 bytes can trigger that failure.” [OpenSSH salt selection](https://raw.githubusercontent.com/openssh/openssh-portable/V_10_6_P1/openbsd-compat/xcrypt.c), [musl SHA-512 source](https://git.musl-libc.org/cgit/musl/tree/src/crypt/crypt_sha512.c)
5. **Root caveat:** “Root is still protected by the default root-login policy. But an exposed user that can become root makes this much worse.” [OpenSSH root-login policy](https://man.openbsd.org/sshd_config#PermitRootLogin), [researcher's cloud-user warning](https://sshhole.com/)
6. **Action:** “The fix shipped November fifth. Install your distribution's fixed OpenSSH package, and restart sshd. Can't update yet? Disable password authentication and restart.” [OpenSSH release](https://www.openssh.org/txt/release-10.6p2), [Alpine release announcement](https://alpinelinux.org/posts/alpine-3.21.10-3.22.8-3.23.8-3.24.4-released/), [musl mitigation](https://www.openwall.com/lists/musl/2026/11/05/4)

Do not add unsupported claims that all Linux systems, all key-only accounts, all containers, or all Alpine cloud instances are affected. Do not call this password cracking, an encryption break, or automatic root access. This research does not establish active exploitation or a victim count.
