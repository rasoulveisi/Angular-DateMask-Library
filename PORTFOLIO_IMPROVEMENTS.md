# Angular DateMask — modest portfolio improvements

Reviewed 5 September 2026. Source inspection only; no application tests or builds were run. This document does not assert that the project was written at a particular career level or without AI assistance.

## Recommendation
Second priority for Angular roles: useful evidence of browser input handling and reusable UI behavior.

## What is present
projects/date-mask/src/lib/datemask.directive.ts formats on keyup, writes the input value directly, derives cursor position from string length, and clears fully invalid dates. This warrants checks for paste, mid-string editing and Angular forms synchronisation. It is not proof that those paths were tested.

## Small improvement plan
1. Add tests for typing, paste, deleting separators, replacing selected text, leap years and invalid calendar dates. Define the accepted year range explicitly.
2. Use appropriate input/composition handling and the actual caret position. Separate formatting from validation; do not silently erase a completed invalid value when showing a validation error would preserve user input.
3. Verify Reactive Forms and ngModel behaviour; use the smallest suitable Angular forms integration. Replace the generated library README with installation/build steps, one form example and documented limitations.

## Stop when
Keyboard and paste flows work in a real input, caret stays usable, model and displayed values agree, and invalid dates are handled predictably. A short browser demo and focused tests are enough.

## Resume evidence
**Current candidate wording (confirm your personal ownership before use):** Created a standalone Angular directive that formats date input and checks completed calendar dates.

**Future wording — not yet an achievement:** Added predictable paste/caret handling and Angular forms integration with date-boundary tests. Use only after verification.

## Working limits
Make the smallest useful improvement. Preserve working behavior and existing user changes. Avoid a redesign, wholesale framework upgrade or extra architecture. Verify actual scripts and dependencies before running commands. Use local/isolated fixtures, not real accounts or shared production data. Do not commit, push, deploy, publish or change the resume without a separate request.

## README checklist
Include purpose, real features, setup, one usage example, verified test commands, known limits and what you personally learned. Add screenshots/demo links only after checking them. Do not claim production scale, performance gains, users or comprehensive tests without evidence.
