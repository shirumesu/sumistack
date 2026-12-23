# Definition of Done

The gate before you say that a component or a screen is finished. Every line is **met and seen**, or does not apply for a stated reason. What you cannot meet now goes into the coverage table and the report.

The second column is how to catch a miss. Prefer it to rereading your own code, which will look right to you.

## The Element

| Holds | Catch it by |
| --- | --- |
| All ten stages are decided and built ([lifecycle.md](lifecycle.md)) | Render each stage side by side; compare with the spec |
| It answers hover, press, and keyboard focus | `gaps.mjs` no-press, no-focus; press the real one and hold |
| Every control does something, and undoes it | `gaps.mjs` dead-control; use each one, use it back, reopen the page |
| One press is one action | Press twice quickly against a slow backend; count the requests |
| Fast work shows no spinner, slow work moves nothing | Answer after 50 ms and after 3 s; measure the control's width in both |
| The step between any two stages is smooth, or a decided cut | Turn it round midway; press five times quickly ([verify.md](verify.md#4-motion)) |
| Its siblings can do the same | Line the class up in one image |

## Content

| Holds | Catch it by |
| --- | --- |
| Long text wraps, or is cut with a way to read it whole. A number, a date, a control's label is never cut | The longest realistic text plus a third; one unbroken word of 60 letters |
| None, one, the usual count, far too many | Feed 0, 1, 20, 5,000 items |
| Missing picture, missing field | Remove each from the data |
| Nothing jumps when content arrives or changes | Compare the positions of the neighbors before and after |
| No invented content, no raw error text | `gaps.mjs` placeholder; follow every number on the screen to its source |
| Mixed scripts sit on one baseline; right-to-left, when the product ships it | Render a line of both; mirror the screen |

## Regions and Flow

| Holds | Catch it by |
| --- | --- |
| First load, refresh, empty, no results, partly failed, failed, offline | Hold, fail, and empty the backend for each region |
| Each action survives slow, fails, again, another, leaves, returns | [flow.md](flow.md#six-probes) |
| An error is beside what failed, says what to do, and leaves with its cause | Fail, fix, retry; look for a message that stayed |
| Only irreversible, uncommon actions ask first; the others offer undo | List the confirmations |

## Reach

| Holds | Catch it by |
| --- | --- |
| Every action works from the keyboard, in reading order | Put the mouse away and do the main task. Escape closes; focus returns to where it was |
| Icons and fields have names; changes of state are announced | `gaps.mjs` no-name; the platform's accessibility check |
| Text 4.5:1, large text and boundaries 3:1; never color alone | Compute it for every surface and theme |
| Targets 24 px at least for a pointer, 44 for touch; nothing only on hover | Measure; emulate a device without hover |

## Surroundings

| Holds | Catch it by |
| --- | --- |
| Every theme and accent, on each surface it stands on: page, panel, floating, over media, under a scrim | One sheet per theme and surface |
| The narrowest and the widest window, text at 200 % | Render both; nothing scrolls sideways that should not |
| Reduced motion keeps the feedback and loses the travel | Switch it on and use the element |
| Row neighbors share height, corner, fill, and line; both edges line up ([layout.md](layout.md#one-line)) | Whole screens, not only the component |

## System

| Holds | Catch it by |
| --- | --- |
| No new literal, no raw call outside the shared folder | `census.mjs --compare`; search the raw-call table |
| The old version is gone | Search its name and its values |
| It does not look generated | The three quick looks in [generated.md](generated.md#three-quick-looks) |
| Spec, coverage, and decisions say what was built | Read them against the code |
