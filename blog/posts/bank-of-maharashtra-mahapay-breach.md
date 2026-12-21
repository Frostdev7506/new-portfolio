---
title: "How ₹92.54 Crore Left Bank of Maharashtra Without an OTP"
seoTitle: "Bank of Maharashtra Hack: What Engineers Should Learn"
description: "Police say attackers tampered with maker-checker roles and OTP checks to move ₹92.54 crore. What is confirmed, what is not, and why the controls failed."
seoDescription: "How the Bank of Maharashtra breach moved ₹92.54 crore in 1,113 transfers without customer OTPs, and what payment teams can fix first."
date: "2026-12-21"
category: "Security"
tags: ["Security", "Banking", "Payments", "Incident Analysis"]
cover: "/illustrations/articles/bank-of-maharashtra-mahapay-breach.png"
coverAlt: "A broken payment approval chain sends funds to many accounts while an alert bell goes unnoticed."
takeaway: "Maker-checker and SMS OTP only protect money when role changes and settlement rules live outside the payment portal an attacker can change."
draft: false
---
Between December 14 and 17, 2026, attackers moved ₹92,54,71,502 (about ₹92.54 crore) out of Bank of Maharashtra corporate accounts through 1,113 transfers to beneficiary accounts at 57 banks. Police say they tampered with maker-checker roles and the OTP system in MahaPay, the bank's corporate payment platform. No customer shared an OTP.

## What police have confirmed

The table below collects facts that appear in police briefings and company statements. Figures can still change as tracing continues.

| Item | Confirmed detail |
| --- | --- |
| Total moved | ₹92,54,71,502 in 1,113 transactions, sent to accounts at 57 banks |
| Attack window | December 14 to 17, 2026 |
| Platform | MahaPay corporate payment portal, per Pune Police |
| Main targets | MMGSY/MRRDA account (about ₹88 crore), BCCI (₹3.92 crore), Sumeet Facilities, some private accounts |
| Method described by police | Maker and checker roles tampered with; OTP facility manipulated |
| How it surfaced | A corporate customer with SMS alerts saw a debit of about ₹4.5 lakh; a server check then found an unfamiliar file |
| Recovery so far | ₹9 crore frozen and ₹2.5 crore returned as of December 20 |
| Legal status | FIR at Pune Cyber Crime Cell under the BNS and IT Act; about 200 police personnel and I4C involved |

Sources: [The Hindu](https://www.thehindu.com/news/national/maharashtra/bank-of-maharashtra-cyber-fraud-9-crore-traced-frozen-25-crore-back-into-original-accounts/article71839166.ece), [The Indian Express](https://indianexpress.com/article/explained/bcci-targeted-inside-bank-of-maharashtra-cyberattack-11013560), [Hindustan Times](https://www.hindustantimes.com/india-news/925-crore-siphoned-from-key-bank-of-maharashtra-accounts-in-cyberattack-routed-through-1-100-accounts-bcci-mrrda-mukhyamantri-gram-sadak-yojana-101797727605068.html) and [NDTV Profit](https://www.ndtvprofit.com/india/bank-of-maharashtra-cyberfraud-otp-facility-tampered-over-1-100-transactions-made-say-police-12489786).

BCCI said in its own [statement](https://www.bcci.tv/news/article/bcci-statement-on-bank-of-maharashtra-cyber-attack) that the bank reversed all ₹3.92 crore debited from its account. It also said its payment process, where one official uploads a file and two signatories approve it, stayed intact.

## Timeline

- December 14 to 17: The transfers run for four days.
- December 17 and 18: A corporate customer with SMS alerts reports the ₹4.5 lakh debit. Bank staff check the server and find an unfamiliar file. They learn the problem is much larger.
- December 18: The bank approaches Pune City Police.
- December 19: Police file an FIR at the Cyber Crime police station. The bank tells stock exchanges that it sees no material impact on operations, without giving an amount or a cause.
- December 20: BCCI confirms its full reversal. Police say ₹9 crore is frozen and ₹2.5 crore has returned. They also warn that money is still moving through layers of accounts.

## How the approval chain should work

Corporate payments normally pass through more than one person before a rupee leaves the bank. The exact MahaPay internals are not public, but the standard chain looks like this:

```diagram
{"title":"The corporate payment approval chain","layout":"flow","steps":[{"label":"Maker uploads","detail":"A company official prepares a beneficiary list and amounts."},{"label":"Checker approves","detail":"A second, independent signatory reviews and approves the batch."},{"label":"Portal releases","detail":"The portal forwards the approved batch to the core banking system."},{"label":"Bank debits","detail":"The core banking system moves funds to the beneficiary banks."}],"caption":"A standard enterprise model of dual control. Bank of Maharashtra has not published the internal MahaPay flow or said which step failed."}
```

This chain puts two independent people between a request and a debit. It holds only if an attacker cannot change the roles or skip a step inside the bank's systems. BCCI says its side held, which points to a failure inside the bank's systems or on the route between the portal and the core ledger.

## Why the controls failed

### One mutable record can erase the second signature

Police said the attackers tampered with the "maker and checker roles in the bank's system". In simple terms, they changed who was allowed to do each job, then used those roles to push payments through.

This fails badly when roles, approvals and payment state all live inside the same portal database. Changing a single role row, or marking a batch as approved directly, is then enough. The core banking system sees a message from a trusted internal service and pays out.

The fix is separation. A payment portal should not be able to rewrite signatory roles, skip dual control, or declare a crore-sized batch valid on its word alone. A hypothetical safe rule is simple: the core ledger accepts a debit only with two valid signatures from two distinct corporate signatories, tied to the exact beneficiary list and total amount.

### An OTP checked by the same system proves nothing

Police also said the OTP system was compromised. The method is not public yet. But the design weakness is easy to see: if the bank generates, stores, sends and verifies the OTP inside the same network an attacker has entered, the OTP proves nothing about the customer. It is a code the bank writes to itself.

SMS messages add another weak point. The code travels over a telecom network to a phone, but its value is still decided by the bank's application. Phishing and stolen codes are the usual worry for retail customers. Here, the worry is server-side: a changed verification path, a rerouted message, or a reused token can approve payments without any human seeing a prompt.

For large corporate payments, a hardware token or signing key is stronger. The checker's device shows the amount, the beneficiary count and a fingerprint of the batch, then signs that exact data. The bank's ledger verifies the signature. A compromised web server cannot forge it.

### No alert fired for four days

Four days is a long time for 1,113 payments to leave a bank. Reports point to a few reasons it took so long to notice:

- Big accounts often turn off SMS alerts. A government scheme pays hundreds of contractors. Alerts on every debit would drown the officials' phones. The breach surfaced only because a different corporate customer had alerts on.
- The payouts were split into small pieces. The arithmetic average is about ₹8.31 lakh per transfer (₹92.54 crore divided by 1,113), small enough to sit inside normal vendor noise.
- No apparent stop for unusual beneficiaries. Money went to accounts across 57 banks and then fanned out through about 1,100 accounts. A burst of new recipients like this should not need a human to notice it.

## What is still unknown?

Several basic questions remain open as of December 21, 2026:

- How did the attacker get in? Police have not named a stolen credential, a software flaw, a vendor path or an insider.
- How were the roles changed? Through an admin screen, direct database access, or an API permission flaw? Each points to a different fix.
- Why did monitoring not stop it? Police have not said whether alerts fired and were missed.
- Who did it? No public attribution has been made. Investigators have also not said whether a bank employee helped.
- Was AI involved? There is no public evidence of this, according to [The Indian Express](https://indianexpress.com/article/explained/bcci-targeted-inside-bank-of-maharashtra-cyberattack-11013560).
- How much is gone? The ₹9 crore frozen and ₹2.5 crore returned are not a final figure. Tracing has passed through 10 to 15 layers of accounts.

This is the same trust-boundary problem that appears in smaller systems: a permission is safe only when the check and the resource sit apart ([narrow permissions](/blog/oauth-and-supply-chain-security)).

## What payment teams should take away

Five controls would reduce the impact of this kind of breach. They come from standard separation-of-duties and integrity practice, such as [NIST SP 800-53](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final) and the [OWASP Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html). Each one moves a check out of the portal that an attacker can edit.

### Verify signatures in the ledger

Make the core banking system check the maker's and checker's signatures against stored public keys, for the exact batch. The portal can show an "approved" status, but the ledger must not accept that status as proof. The two signatures cover the beneficiary list, account numbers, amounts and total, so a changed rupee amount or a swapped account breaks the signature.

This control matters because police say the attackers changed roles in the portal. If the ledger trusts the portal's word, one database edit is enough to approve a batch. If the ledger needs two signatures that the portal cannot create, an attacker must steal two signers' private keys, not one row. Public reporting does not say what the ledger checked, so a bank may already do part of this.

To start, apply the check to corporate batches above a set value. Sign the payment file with keys held in hardware tokens or a hardware security module (a device that stores keys and cannot be copied out). Let the ledger verify the signature before any debit, and log the signature result with the transaction.

Without this control, a single mutable role row decides the payout, and an audit trail can show a batch as "approved by the system" with no person behind it.

### Keep role changes out of the payment app

Any change to signatory roles, OTP phone numbers or payout limits should go through a separate process. The process verifies the requester out of band, for example by calling a number on file, requires a second approver, waits a cooling-off period, tells the existing signatories, and writes to an append-only log that the payment app cannot edit.

A role change changes who holds the keys, so it should cost as much effort as moving money. An attacker who can edit roles can make an accomplice a checker, or approve alone. Without a delay, the attacker promotes a role and pays in the same minute. A delay gives the real signatories time to see the notice and stop the change.

To start, list every admin screen that can edit maker-checker mappings or OTP numbers. Move those screens behind a separate workflow with two approvers and an email or SMS notice to all current signatories. Add an alert to the security team for every role change and review the mappings each quarter.

Without this control, one admin account can promote itself, and the portal will still display a valid two-person approval. The log cannot help an investigation if the same app an attacker entered can rewrite it.

### Set limits at settlement

Place limits in the ledger, not only in the portal. Useful limits are a daily cap per account, an hourly cap on total outbound value, a limit on new beneficiaries per day, and a hold on payments to many unseen recipients or to many banks at once. For corporate accounts, an allowlist of verified beneficiaries is the strongest form.

This breach sent 1,113 transfers over four days at an average of about ₹8.31 lakh each, and the money went to 57 banks before fanning out. Amounts of that size fit inside normal vendor traffic, so a per-transaction check may not flag them. A velocity limit catches the pattern: many new accounts, many banks, same day. Limits set only in the portal are weak, because an attacker who can change roles can often change those limits too.

To start, add a rule at the ledger that refuses payment instructions above a cap or to new beneficiaries without a second callback to two different officials. Send exceptions to a manual queue instead of auto-approving them. Review the caps each month against real traffic, so legitimate peak days do not stall.

Without this control, the bank learns about the loss only after the money has passed through many layers, and recovery falls to whatever is left in the first accounts.

### Make payment servers hard to change

Run payment servers on read-only filesystems, deploy application files only from signed builds, and use file integrity monitoring to alert on any change within minutes. Limit each server's outbound network access to what the payment path needs: the database, the key device, the SMS gateway and the core banking API.

Reports say staff found an unfamiliar file on a server after the customer complaint. Public reporting does not say what the file was or when it arrived, so treat this as a design lesson. A payment server that accepts new files without an alarm gives an attacker room to change code, such as an OTP check, and stay for days. A fast alert cuts that room to minutes.

To start, turn on file integrity checks for the portal and payment servers, with alerts to a phone that is answered at night. Restrict who can log in to those servers, separate production from admin tools, and write a runbook that disables batch release as soon as a check fires.

Without this control, an attacker can edit the verification code or patch the portal, and the change leaves no trace that anyone checks.

### Remove standing admin access

Do not keep permanent admin or vendor access to payment systems. Give staff and vendors elevated access only when needed, with approval from a second person, a short time limit that expires on its own, and a recorded session. Vendors should enter through one monitored gateway, not through direct tunnels. On the payout side, screen beneficiary accounts against fraud and mule-account lists, and share flags with other banks so a suspicious account can be frozen before the money moves on.

Every standing admin account and every vendor tunnel is a door an attacker can try. Police have not said whether an employee helped in this case, and no public report names an insider. Still, each recorded session narrows the list of people who could have made a change and makes a stolen password less useful on its own.

To start, count the accounts with standing admin rights on payment systems and remove the ones that are not needed every day. Move the rest to a request-and-approve tool with session recording. For beneficiary checks, start with payments above a set value and with accounts that receive money for the first time.

Without this control, one stolen password or one compromised vendor machine can reach both the role tables and the server file system, which is enough to recreate the path police describe.

These controls add cost and slow some legitimate payments. A bank can add them in stages. Start with the ledger signature check and the role-change delay for corporate accounts, because those accounts carry the largest amounts and the longest approval chains.

