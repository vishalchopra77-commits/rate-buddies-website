# Rate Buddies: app (v2.2.2) vs website (test r11) — what is missing

Scope: Phase 1 only (Google Review swaps). Facebook recommendation screens are parked and left out.
Source for the app: `Grok-Handover-2026-12-06/files/fb-marketing/v2.2.2-work/github-repo/www/app.js` (screen list at about line 235).
Status: **Done** = matches the app. **Partly** = exists but differs. **Missing** = not on the website yet.

## Sign up and sign in
| App screen | Website | Status |
|---|---|---|
| Welcome carousel (4 slides, Skip) | Home page is the marketing version | Different on purpose (home page replaces it) |
| Sign in (email + password, "Welcome back") | Sign in page | Done (this round) |
| Sign up: choose method (Facebook, email, phone) | Step 1 of 3 | Done |
| Sign up: email + password (8+ characters) | Step 1 email | Done |
| Sign up: phone + one-time code (482913) | Step 1 phone | Done |
| Facebook connect consent sheet | Pop-up saying "not live", then demo | Partly |
| Your details (first, last, business, trade, ABN, phone) | Step 2 of 3 | Done |
| Choose regions (state, then Metro / Regional) | Step 3 of 3 with country added | Done (website adds the country step, the app has none yet) |
| Choose areas as accordions (Metro open, Regional collapsed) | Both groups always open | Partly |
| Select all Perth metro (one switch) | "Select all" per group | Partly |
| Awaiting approval (with demo approve button) | Done, same wording | Done |
| Complete your profile (after approval, can skip) | none | **Missing** |

## Member area (signed in)
| App screen | Website | Status |
|---|---|---|
| Home dashboard (greeting, stats, things that need you, quick actions) | Goes to "My profile" after sign-in | **Missing** |
| Members: My areas / All metro / trade filter / search autocomplete | Directory page with trade and region filters | Partly (no My areas / All metro switch, no autocomplete) |
| Member profile | Member page | Done (check Facebook CTA is hidden, Phase 1) |
| My profile / Edit profile | Pages exist | Partly (need check against app fields) |
| Settings (connections, notification toggles) | Settings page | Partly |
| Google Business connect (consent sheet) | none | **Missing** |
| Google Reviews: received today, swap on/off toggle, filters, member list | Reviews page with tabs | Partly (no swap toggle) |
| Review ideas helper | Page exists | Done (check wording) |
| Reviews: review back | inside Reviews tabs | Partly |
| Chat list (pinned, unread, online) | Messages page | Partly (no pinned or online) |
| 1:1 chat (replies, reactions, voice note, read ticks) | Basic chat | **Missing** reactions, voice notes, read ticks |
| Region group chat (@mention) | Group thread exists | Partly (no @mention) |
| Notifications centre | Page exists | Done |
| Notification settings (toggles, quiet hours) | Toggles only | **Missing** quiet hours |
| Lock screen push mock | n/a on web | Not needed |
| More menu / drawer | Top navigation | Different on purpose |
| Video tutorials | Page exists | Done |
| Subscription ($50/month, 1 month free) | Page exists | Done (check price wording) |
| Invite a tradie (share link) | Page exists | Done |
| Help and how it works | Page exists | Done |
| My regions (state, metro/regional) | Page exists | Partly (no country step yet, uses old picker) |
| AI assistant (connect Grok / ChatGPT / Claude) | Page exists | Partly |
| AI voice command | none | **Missing** |

## Needs your decision
1. **Home dashboard** is the biggest gap: it should be the first page after sign in.
2. The member area still uses the older (r8) page layout. It should get the same design as the new home and join pages, on desktop and phone.
3. Phone/OTP and Facebook are demo only until a backend exists.

Notes: the website is a test site with fictional data. Rows marked "check" were not compared line by line.


## Update 13 Dec 2026: built since the list above
- Member home dashboard (greeting, Google Reviews card, Messages card, quick actions, recent activity).
- Complete your profile (after approval, with Skip).
- Google Business connect consent screen (also reachable from Reviews and Settings).
- Reviews: swap on/off switch, stats tiles, Review back buttons.
- Directory: My areas / All metro switch and trade search suggestions.
- Notification settings: Google Review alerts, message alerts, quiet hours window.
- Chat: pinned chats, online dots, reactions, read ticks, @mention chips, voice-note button (demo).
- AI voice command demo page.
- My regions: country, state and Metro/Regional areas (same picker as sign up).
- All signed-in page headers restyled; phone layouts fixed (chat, directory, account menus).

Still different on purpose or demo only: welcome carousel, lock screen push, More drawer (top menu instead), voice notes and microphone (no recording), Facebook, phone codes and Google sign-in (no backend).
