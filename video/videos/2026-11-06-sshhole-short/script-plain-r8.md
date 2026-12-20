# SSHhole — current voiceover plain-r8

6 November 2026. Narration is included in the current motion-r5 HyperFrames preview. Main tempo .85 with pitch preserved, plus explicit reaction gaps.

## Hook

A new Linux bug just dropped. On vulnerable Alpine servers, it can bypass authentication with just a really long password.

## Vault / box comparison

Meet SSHhole, a wild authentication bypass hitting OpenSSH on Alpine Linux's musl library.

## Asterisk explanation — user wording

Some accounts are set up for SSH keys only. Their password field contains an asterisk, meaning there’s no usable password. In the vulnerable setup, a password between 257 and 1,024 bytes made the password check return an asterisk too. SSH mistakenly treated that as a match and let the login through.

## Four conditions — user wording

This only works if password login is enabled, PAM is off, the target account is set up for SSH keys only, and another local account has a password set.

## Root policy

Instant root? Only if root password login was actually enabled, or the compromised account can elevate to root.

## Patch and restart the SSH daemon

Upstream's fix is OpenSSH 10.6p2. Install the patched package for your Alpine branch. If you use keys, test that login first, disable password authentication, and validate the config. Then restart the SSH daemon. Because updating the file on disk doesn't replace the old daemon already running.

## Replay setup

And nobody wants their next alert to be…

The closing phrase feeds into the opening hook on replay.
