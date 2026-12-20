# SSHhole — current loop voiceover r3

6 November 2026. The original six passages are retained and slowed with pitch preserved. Pauses carry memes; the new seventh phrase connects the replay.

## Hook

A new Linux bug just dropped. On vulnerable Alpine servers, it can bypass authentication with just a really long password.

## Vault / box comparison

Meet SSHhole, a wild authentication bypass hitting OpenSSH on Alpine Linux's musl library.

## Star comparison

Some accounts set up only for SSH keys use an asterisk instead of a password hash. But a hashing error could return that same asterisk for passwords between 257 and 1,024 bytes. OpenSSH compared the two, found a match, and opened the door.

## Conditions

Before you panic, it needs specific stars to align: password logins on, PAM off, a star-marked account, and another local account with a SHA-256 or SHA-512 password hash.

## Root policy

Instant root? Only if root password login was actually enabled, or the compromised account can elevate to root.

## Patch and restart

Upstream's fix is OpenSSH 10.6p2. Install the patched package for your Alpine branch. If you use keys, test that login first, disable password authentication, and validate the config. Then restart sshd. Because updating the file on disk doesn't replace the old daemon already running.

## Replay setup

And nobody wants their next alert to be…

On replay, the closing phrase leads into: **A new Linux bug just dropped.**
