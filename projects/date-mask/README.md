# DateMask Library

## Purpose

`date-mask` adds a tiny standalone Angular directive that formats and validates text inputs in `DD-MM-YYYY` format while the user types.

## Features

- Auto-format typed or pasted input to `DD-MM-YYYY`.
- Handles insertion, replacement, and separator deletion without jumping caret unexpectedly.
- Validates completed dates and keeps invalid completed values in the field.
- Integrates with Angular forms through browser-native validation (`setCustomValidity`).
- Accepts years from `1900` to `2099`.

## Install

- Install with your package manager, then import and use the directive.
- Add `DateMaskDirective` in imports where the host input is declared.

```bash
npm install date-mask
```

## Usage

```ts
import { DateMaskDirective } from 'date-mask';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DateMaskDirective],
  template: `<input type="text" dateMask />`
})
```

## Project commands

- `ng build dateMask` — build library assets into `dist/`.
- `ng test dateMask` — run tests for the library spec files.

## Validation behavior

- Incomplete values are not considered errors while editing.
- Fully completed dates are parsed with calendar checks:
  - invalid dates stay visible to the user (for example `31-02-2025`);
  - the input receives a custom validation error.

## Limits and known trade-offs

- Only `DD-MM-YYYY` format is supported.
- Year range is `1900` to `2099` by design.
- This directive focuses on numeric input formatting and does not include locale-specific date parsing.

## What was verified

- Focused tests were added for:
  - continuous typing,
  - pasted separators,
  - replacing selected text,
  - separator deletion,
  - leap-year validity checks.
