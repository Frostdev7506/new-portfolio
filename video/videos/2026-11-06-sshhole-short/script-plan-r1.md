# SSHhole — proposed narration r1

6 November 2026, Asia/Kolkata. Spoken narration remains r1; stage directions updated for visual plan r2. Planning draft; not approved or recorded. Read numbers and technical names naturally; exact spelling stays in captions. Estimated delivery: roughly 95 seconds including deliberate explanatory pauses and four short reaction gaps. Actual recording will determine the edit.

Wanna see magic? On vulnerable Alpine servers, a random password, two hundred fifty-seven to one thousand twenty-four bytes long, could bypass SSH login.

[Brief reaction gap: November polar bear.]

This is SSHhole, an authentication bypass involving OpenSSH and Alpine's musl library.

Here's the absurd part. Some key-only accounts have a star where the password hash would be. A hashing error could return that same star. The comparison matched. Login accepted.

[Brief reaction gap.]

It needed password logins enabled, PAM disabled, a star-marked target account, and another local account with a SHA-two-fifty-six or SHA-five-twelve password hash.

Does that mean instant root? Only if root password login is allowed, or that account can elevate to root.

[Brief reaction gap: overwhelmed admin / permission to cry.]

Fix it with your Alpine branch's patched OpenSSH package. Upstream's fix is ten point six P two.

If you use keys, test that login first. Then explicitly set PasswordAuthentication to no, and validate the config.

And restart S-S-H-D. Upgrading the file on disk doesn't replace the old daemon already running.

[Brief reaction gap.]

A longer password should make access harder. Here, it opened the door.

Patch. Restart. Verify.

## Caption and pronunciation notes

- Preserve `SSHhole`, `OpenSSH`, `musl`, `PAM`, `SHA-256`, `SHA-512`, `PasswordAuthentication no`, `sshd`, `10.6p2`, and `257–1,024 bytes` in writing. Do not spell out the pronunciation forms in captions.
- Voice: conversational and incredulous in the opening; slow down for the star comparison; direct and clear during the fix. No synthetic speed increase to fit a target runtime.
- The opening is conditional on vulnerable servers. The conditions and account-dependent root outcome are spoken, not buried in a footer.
- `*` is a disabled-password marker, not an empty password. The diagram shows a simplified error-result comparison, not an actual login session or an exploit demonstration. Do not show the input-attempt sequence.
- This is a standalone security explainer. The ending is not assigned an AI Engineering series day.

## Claim sources

- [Alpine advisory and branch fixes](https://alpinelinux.org/posts/2026-11-05-openssh-password-authentication-bypass/): range in bytes, account/configuration conditions, root restrictions, update and restart guidance.
- [Researcher's disclosure](https://sshhole.com/): the error-result `*` collision and historical mechanism.
- [OpenSSH 10.6p2 release](https://www.openssh.org/txt/release-10.6p2): upstream workaround and affected musl/no-PAM combination.
- [Technical research and qualifications](research.md): primary-source cross-check, CVE assignment and details intentionally left out of the Short.
