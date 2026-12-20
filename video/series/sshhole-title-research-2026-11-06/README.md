# SSHhole title research — 6 November 2026

Scope: improve the title of the existing public Short https://www.youtube.com/shorts/-8zRKHt9_SI . The user authorized researching Google Trends and renaming the YouTube video. The video, voice, cover, description, tags and Downloads MP4 were outside the requested edit.

**Changed and verified:** Alpine Linux OpenSSH Bug: A Long Password Can Bypass Login

Previous: SSHhole: A Long Password Could Bypass SSH on Alpine

All five compared entries were **search terms**, not Google Trends topics: SSHhole, OpenSSH, Alpine Linux, SSH vulnerability, Linux vulnerability. Settings: **YouTube Search · All categories**. Worldwide and India were compared separately for **Past 90 days** and **Past 12 months**, observed 6 November 2026. Each row is normalized independently. The displayed current period can be incomplete; do not compare indices across rows as growth or search counts.

| Scope | SSHhole | OpenSSH | Alpine Linux | SSH vulnerability | Linux vulnerability | Source capture |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| Worldwide, 90 days | 0 | 2 | 12 | 0 | 1 | [Live report](https://trends.google.com/trends/explore?date=today%203-m&gprop=youtube&q=SSHhole,OpenSSH,Alpine%20Linux,SSH%20vulnerability,Linux%20vulnerability), [captured tables](worldwide-90d.json) |
| India, 90 days | 0 | 0 | 1 | 0 | 0 | [Live report](https://trends.google.com/trends/explore?date=today%203-m&geo=IN&gprop=youtube&q=SSHhole,OpenSSH,Alpine%20Linux,SSH%20vulnerability,Linux%20vulnerability), [captured tables](india-90d.json) |
| Worldwide, 12 months | 0 | 24 | 65 | 0 | 5 | [Live report](https://trends.google.com/trends/explore?date=today%2012-m&gprop=youtube&q=SSHhole,OpenSSH,Alpine%20Linux,SSH%20vulnerability,Linux%20vulnerability), [captured tables](worldwide-12m.json) |
| India, 12 months | 1 | 0 | 1 | 0 | 4 | [Live report](https://trends.google.com/trends/explore?date=today%2012-m&geo=IN&gprop=youtube&q=SSHhole,OpenSSH,Alpine%20Linux,SSH%20vulnerability,Linux%20vulnerability), [captured tables](india-12m.json) |

These are the displayed average indices, not monthly search volumes. Zero can mean insufficient data. SSHhole is a newly disclosed name, so its 90-day/year average should not be treated as a forecast of its future popularity. Worldwide 90-day related queries under OpenSSH include **openssh vulnerability: Breakout**. This is a signal for that related query, not the growth rate of OpenSSH as a whole. The initial chart/settings screenshot is `worldwide-90d.jpg`.

YouTube Studio → Channel Analytics → Trends was accessible. Searching **OpenSSH vulnerability** showed adjacent top searches (Linux vulnerability scanning, integer overflow, OpenVAS tutorial) and videos named “this SSH exploit is absolutely wild,” “Another Critical OpenSSH Vulnerability,” and “SSH in 2 minutes.” No numerical interest score or Shorts content-gap score was displayed. Actual channel search terms and audience geography were not established; India is a separate check, not an assumed channel audience.

Primary technical cross-check: [Alpine’s 5 November advisory](https://www.alpinelinux.org/posts/2026-11-05-openssh-password-authentication-bypass/) confirms an OpenSSH password-authentication bypass in specific Alpine configurations. [YouTube title guidance](https://support.google.com/youtube/answer/12340300?hl=en) recommends accurate, succinct titles with important words near the beginning.

**Editorial decision:** lead with Alpine Linux and OpenSSH, then the specific long-password payoff. This retains the actual platform scope and conditional “can” while removing the unfamiliar nickname from the lead. The existing description and tags retain SSHhole. India’s sparse, mixed results do not support a strong regional ranking; no promised reach increase or causal performance claim is made.

Alternatives deferred: “OpenSSH Vulnerability: Long Passwords Can Bypass Login on Alpine Linux” is longer and puts platform scope late; “SSHhole Explained: Alpine Linux SSH Login Bypass” still leads with the new nickname. See `decision.json` for the recorded pre-edit decision and post-edit verification.

YouTube Studio showed All changes saved. Reloading confirmed the title and unchanged description; reloading the public Short confirmed the new page title. Proof: `youtube-title-saved.jpg`. No re-render, media replacement or automation was performed.
