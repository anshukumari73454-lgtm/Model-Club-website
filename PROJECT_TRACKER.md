# Model Club Website – Project Tracker

**Current task:** T1 – Home: Hero redesign
**Next recommended task:** T2 – Home: About + What We Do
**Last updated:** 2026-12-13

## Status key

Not Started · In Progress · Testing · Completed · Blocked

| Task ID | Task                                                | Priority | Status      | Git Branch                 | Notes                                                                             |
| ------- | --------------------------------------------------- | -------- | ----------- | -------------------------- | --------------------------------------------------------------------------------- |
| T0      | Foundation, Navbar, Footer                          | –        | Completed   | main                       | Parcel + React 19                                                                 |
| T0.1    | Design tokens                                       | High     | Completed   | feature/T0.1-design-system | Fonts, spacing scale, shape and effect variables, breakpoints, focus style, .card |
| T1      | Home: Hero redesign                                 | High     | Not Started | feature/T1-home-hero       | Hero exists; redesign using tokens, mobile-first                                  |
| T2      | Home: About + What We Do                            | High     | Not Started | feature/T2-about           | Sections exist; switch cards to .card                                             |
| T3      | Home: Patronage + Sandhaan teaser                   | Medium   | Not Started | feature/T3-patronage       |                                                                                   |
| T4      | Routing + Navigation (react-router-dom, HashRouter) | High     | Not Started | feature/T4-routing         | Approved; check React 19 compatibility on install                                 |
| T5      | Events page                                         | High     | Not Started | feature/T5-events          |                                                                                   |
| T6      | Techfest (Sandhaan)                                 | High     | Not Started | feature/T6-techfest        |                                                                                   |
| T7      | Podcast                                             | Low      | Not Started | feature/T7-podcast         |                                                                                   |
| T8      | Post Bearers                                        | Medium   | Not Started | feature/T8-post-bearers    |                                                                                   |
| T9      | Internship                                          | Low      | Not Started | feature/T9-internship      |                                                                                   |
| T10     | Gallery                                             | Medium   | Not Started | feature/T10-gallery        |                                                                                   |
| T11     | Contact Us                                          | High     | Not Started | feature/T11-contact        | Frontend form only, no service yet                                                |
| T12     | Membership registration                             | Medium   | Not Started | feature/T12-join           | Frontend form only, no service yet                                                |
| T13     | Animations and polish                               | Low      | Not Started | feature/T13-animations     |                                                                                   |
| T14     | Responsive + accessibility audit                    | High     | Not Started | feature/T14-audit          |                                                                                   |
| T15     | Testing and bug fixes                               | High     | Not Started | feature/T15-testing        |                                                                                   |
| T16     | Deployment                                          | High     | Not Started | feature/T16-deploy         |                                                                                   |

## Completed

- T0
- T0.1

## Pending

- T1–T16

## Known bugs / improvements

- Navbar links (Home, About, Events, Team, Contact) don't match the planned pages (fix in T4)
- Hero.css hard-codes the navbar height (72px) and uses 100vh, which can cut off on phones (fix in T1)
- Hero.css is desktop-first (max-width media query); convert to mobile-first (T1)
- Hero description is still a placeholder (needs the club's own text)
- index.html title is still the placeholder "Document" (fix before deployment)
- Project folder is inside OneDrive, which can cause Git file-lock issues (consider moving it)

## Change log

- 2026-12-13: Tracker created. T0.1 completed and merged.

- 2026-12-13: Chore: stopped tracking .parcel-cache and added it to .gitignore.
