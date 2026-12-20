# SSHhole — current narration root-r9

6 November 2026. Only the root-access passage changes from plain-r8. A natural sentence pause follows “root access.” Other narration and motion artwork are retained.

## Hook

A new Linux bug just dropped. On vulnerable Alpine servers, it can bypass authentication with just a really long password.

## Vault / box comparison

Meet SSHhole, a wild authentication bypass hitting OpenSSH on Alpine Linux's musl library.

## Asterisk explanation

Some accounts are set up for SSH keys only. Their password field contains an asterisk, meaning there’s no usable password. In the vulnerable setup, a password between 257 and 1,024 bytes made the password check return an asterisk too. SSH mistakenly treated that as a match and let the login through.

## Four conditions

This only works if password login is enabled, PAM is off, the target account is set up for SSH keys only, and another local account has a password set.

## Root-access note — user wording

One thing to note: getting into an account doesn’t automatically mean root access. The attacker can become root only if that account has permission to do so.

## Patch and restart the SSH daemon

Upstream's fix is OpenSSH 10.6p2. Install the patched package for your Alpine branch. If you use keys, test that login first, disable password authentication, and validate the config. Then restart the SSH daemon. Because updating the file on disk doesn't replace the old daemon already running.

## Replay setup

And nobody wants their next alert to be…
