# Model Club Website – Development Roadmap

## Stack

React 19 · Parcel · plain CSS · react-router-dom with HashRouter (added in T4)

## Rules

- One task per branch. Never edit unrelated files.
- Never force push. Never overwrite `main` directly. Merge through Pull Requests.
- Mobile-first, accessible, and as few libraries as possible.
- A task is Completed only after its test checklist passes.
- Update PROJECT_TRACKER.md in the same branch as the task.
- Before each task: explain what we are building, which files change and how to test it.

## Design system

The single source of truth is the `:root` block in `src/style.css`. No hard-coded colours or random pixel values in component CSS.

| Group             | Tokens                                                                                                                       |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Colours           | --color-bg, --color-surface, --color-surface-2, --color-text, --color-muted, --color-primary, --color-accent, --color-border |
| Fonts             | --font-main (Inter), --font-heading (Space Grotesk)                                                                          |
| Spacing           | --space-1 to --space-8 (4px to 64px), --section-space                                                                        |
| Shape and effects | --radius, --radius-sm, --radius-pill, --shadow-sm, --shadow-md, --shadow-glow, --gradient-accent, --transition               |
| Layout helpers    | .container, .section                                                                                                         |
| Components        | .card, Button (variants: primary, outline)                                                                                   |
| Accessibility     | :focus-visible outline, prefers-reduced-motion respected                                                                     |

### Breakpoints (mobile-first, use min-width)

| Name    | Width  |
| ------- | ------ |
| small   | 480px  |
| tablet  | 768px  |
| laptop  | 1024px |
| desktop | 1280px |

## Phases

1. Foundation and Home: T0.1, T1, T2, T3, T4 (about 2–3 weeks)
2. Core pages: T5, T6, T8, T11 (about 3 weeks)
3. Secondary pages: T7, T9, T10, T12 (about 2–3 weeks)
4. Polish and launch: T13, T14, T15, T16 (about 2 weeks)

## Dependencies

```
T0 - T0.1 -+- T1 -+
           +- T2 -+  Home sections, independent of each other
           +- T3 -+
           +- T4 -+- T5, T6, T7, T8, T9, T10, T11, T12  (independent of each other)
                         |
                         +- T13 - T14 - T15 - T16
```

T4 creates stub pages for every route, so T5 to T12 can be built in any order.

## Git workflow

```
git checkout main
git pull origin main
git checkout -b feature/<ID>-<name>
# work on the task, then:
git add <only the files you changed>
git commit -m "Complete <ID> <name>"
git push -u origin feature/<ID>-<name>
```

Open a Pull Request on GitHub, check the "Files changed" tab, then merge.

## Decisions log

- Routing: react-router-dom with HashRouter (approved).
- Contact and Membership forms: frontend only for now; backend or form service decided later.
- Fonts: Inter (body) and Space Grotesk (headings) from Google Fonts, with system fonts as fallback.
- Design: keep the existing palette (navy, blue, cyan); extend it with tokens.
