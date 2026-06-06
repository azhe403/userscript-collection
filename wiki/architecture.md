# Project Architecture

## Repository Layout

- [README.md](file:///workspace/README.md): repository title
- [LICENSE](file:///workspace/LICENSE): MIT license
- [auto-submit-and-forget/auto-submit-and-forget.user.js](file:///workspace/auto-submit-and-forget/auto-submit-and-forget.user.js): the only script in this repo
- `wiki/`: this documentation

There is no build system, package manager manifest, or server component. The script is executed by a userscript manager in the browser.

## High-Level Design

The userscript is structured as a single Immediately Invoked Function Expression (IIFE) that:

1. Loads configuration values from userscript storage (Enter delay, close delay).
2. Registers menu commands to update those values.
3. Installs an early `submit` listener (capture phase) to detect whether a submission occurred and whether it was prevented.
4. Schedules:
   - an Enter key dispatch after `enterDelay`
   - a conditional tab-close attempt after `closeDelay`

## Execution Flow

```mermaid
flowchart TD
  A[Userscript runs @ document-idle] --> B[Read config from GM_getValue]
  B --> C[Register menu commands]
  C --> D[run()]
  D --> E[Install submit capture listener]
  D --> F[setTimeout enterDelay]
  F --> G[dispatchEnter()]
  G --> H[setTimeout closeDelay]
  H --> I{submitSeen && submitAllowed?}
  I -- yes --> J[tryCloseTab()]
  I -- no --> K[Do nothing; log]
```

## “Modules” (In-File Responsibilities)

Because the project is a single-file userscript, the “modules” are logical sections within the file:

- Metadata & bootstrapping: defines userscript grants and runtime, then calls `run()` once the page is ready.
- Configuration: uses `GM_getValue`/`GM_setValue` and `GM_registerMenuCommand` to store and update delays.
- Input simulation: `dispatchEnter()` synthesizes and dispatches a `KeyboardEvent('keydown')` with Enter key codes.
- Submit detection: a capture-phase `submit` listener sets flags for whether a submit happened and if it was prevented.
- Tab closing: `tryCloseTab()` attempts `window.close()` with a navigation fallback.

## Key Design Choices

- Submit detection uses the capture phase and checks `e.defaultPrevented` in a microtask, allowing page code to call `preventDefault()` later in the same event tick.
- Closing is gated on “submit actually occurred and wasn’t prevented” to reduce false-positive tab closes.
- Tab closing behavior depends on browser rules; `window.close()` may be blocked when the tab was not opened via script.
