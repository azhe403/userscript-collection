# auto-submit-and-forget

Source: [auto-submit-and-forget.user.js](file:///workspace/auto-submit-and-forget/auto-submit-and-forget.user.js)

## Purpose

This userscript automates two actions:

1. After a configurable delay, it dispatches an Enter keydown event to trigger typical “submit” behaviors on many sites (e.g., submitting a focused form field).
2. If a `submit` event is observed and not prevented, it attempts to close the current tab after a second configurable delay.

## Configuration

Defaults (hard-coded):

- `DEFAULT_ENTER_DELAY = 1000` ms ([auto-submit-and-forget.user.js:L15-L16](file:///workspace/auto-submit-and-forget/auto-submit-and-forget.user.js#L15-L16))
- `DEFAULT_CLOSE_DELAY = 3000` ms ([auto-submit-and-forget.user.js:L15-L16](file:///workspace/auto-submit-and-forget/auto-submit-and-forget.user.js#L15-L16))

Stored keys (Tampermonkey storage):

- `enterDelay` via `GM_getValue('enterDelay', DEFAULT_ENTER_DELAY)` ([auto-submit-and-forget.user.js:L18](file:///workspace/auto-submit-and-forget/auto-submit-and-forget.user.js#L18))
- `closeDelay` via `GM_getValue('closeDelay', DEFAULT_CLOSE_DELAY)` ([auto-submit-and-forget.user.js:L19](file:///workspace/auto-submit-and-forget/auto-submit-and-forget.user.js#L19))

Menu commands:

- “Set Enter Delay (ms)” ([auto-submit-and-forget.user.js:L21-L27](file:///workspace/auto-submit-and-forget/auto-submit-and-forget.user.js#L21-L27))
- “Set Close Delay (ms)” ([auto-submit-and-forget.user.js:L29-L35](file:///workspace/auto-submit-and-forget/auto-submit-and-forget.user.js#L29-L35))

Note: values are persisted, but the script only loads them at startup; the menu UI instructs reloading the page after saving.

## Key Functions

### dispatchEnter()

Location: [auto-submit-and-forget.user.js:L37-L54](file:///workspace/auto-submit-and-forget/auto-submit-and-forget.user.js#L37-L54)

Responsibilities:

- Creates a synthetic `KeyboardEvent('keydown')` with Enter-like fields (`key`, `code`, `keyCode`, `which`).
- Chooses a dispatch target:
  - `document.activeElement` if it exists and is not `document.body`
  - otherwise `document.body` (or `document` as a fallback)
- Dispatches the event to both the chosen target and `document`.

Behavioral notes:

- Many sites listen to `keydown` on the focused input to submit/search; others require `keyup`, `keypress`, or direct form submission. This script only dispatches `keydown`.

### tryCloseTab()

Location: [auto-submit-and-forget.user.js:L56-L65](file:///workspace/auto-submit-and-forget/auto-submit-and-forget.user.js#L56-L65)

Responsibilities:

- Calls `window.close()`.
- After 500ms, checks `window.closed`; if still open, navigates to `about:blank` as a fallback.

Behavioral notes:

- Modern browsers commonly block `window.close()` unless the tab was opened by script, so “closing” is best-effort.

### run()

Location: [auto-submit-and-forget.user.js:L67-L98](file:///workspace/auto-submit-and-forget/auto-submit-and-forget.user.js#L67-L98)

Responsibilities:

- Installs `document.addEventListener('submit', onSubmitCapture, true)` to detect form submission in the capture phase.
- Tracks:
  - `submitSeen`: whether a submit was observed
  - `submitAllowed`: whether `preventDefault()` was not used
- Scheduling:
  - after `enterDelay`, calls `dispatchEnter()`
  - after `closeDelay`, closes the tab only if `submitSeen && submitAllowed`

Why the microtask?

- `submitAllowed` is set in `queueMicrotask()` ([auto-submit-and-forget.user.js:L78-L81](file:///workspace/auto-submit-and-forget/auto-submit-and-forget.user.js#L78-L81)) so that page code running later in the same `submit` event cycle has a chance to call `preventDefault()` before the script checks `e.defaultPrevented`.

## Bootstrapping / Entrypoint

The file is wrapped in an IIFE ([auto-submit-and-forget.user.js:L12-L106](file:///workspace/auto-submit-and-forget/auto-submit-and-forget.user.js#L12-L106)).

Readiness gating:

- Runs immediately if `document.readyState` is `interactive` or `complete` ([auto-submit-and-forget.user.js:L100-L105](file:///workspace/auto-submit-and-forget/auto-submit-and-forget.user.js#L100-L105))
- Otherwise listens for `DOMContentLoaded` and `load` (each `{ once: true }`)
