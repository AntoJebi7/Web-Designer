# Interactive forms

Replace the plain form wall with a short conversation. People finish more of them.

## Pattern

1. **One question per step**, large type, the input focused automatically.
2. **Choices as cards or chips**, not dropdowns, when there are fewer than eight options.
3. **Progress shown** (a thin bar or "2 of 5").
4. **Enter to continue**, Back always available, answers kept when going back.
5. **Smart branching**: skip questions that do not apply.
6. **Contact details last**, after the visitor has invested in the answers.
7. **Clear success screen** that says what happens next and when.
8. **Evidence from Baymard testing:** one "Full name" field, not First and Last (42% typed the full name into "First name"); mark both required and optional fields; accept phone numbers in any format and normalise them on the server; never use placeholder text as the label; keep visible fields per step few, since 10 to 15 at once intimidates people.

## Build

- `react-hook-form` holds all steps in one form; `zod` schema per step for validation.
- Steps animate with Motion `AnimatePresence` (slide and fade, under 0.4 s).
- Submit through a Server Action or route handler. Validate again on the server with the same schema.
- Protect with a honeypot field and rate limiting. Add Cloudflare Turnstile if spam appears.
- Send a notification email to the business and an optional confirmation to the visitor.
- Save partial progress in `sessionStorage` so a refresh does not lose answers.

## Tracking

Fire a Clarity event on each step and on submit (see [analytics.md](analytics.md)):
`form_start`, `form_step_2`, `form_step_3` and so on, `form_submit`, `form_error`.
This shows exactly where people drop off.

## Accessibility

- Every input has a visible label (the question is the label).
- Errors are announced (`aria-live="polite"`) and tied to the field.
- The whole flow works with the keyboard only.
