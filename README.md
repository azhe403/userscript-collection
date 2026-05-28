# userscript-collection

Tampermonkey/Greasemonkey userscripts.

## Contents

- Auto-Submit and Forget: [auto-submit-and-forget.user.js](file:///workspace/auto-submit-and-forget/auto-submit-and-forget.user.js)

## Auto-Submit and Forget

Automatically:

- Sends an Enter key press after a configurable delay
- Listens for a form submit
- Closes the tab (or navigates to `about:blank` if closing is blocked) after a configurable delay, but only if the submit was not prevented

### Install

1. Install the Tampermonkey extension in your browser.
2. In Tampermonkey, create a new script (or use “Import”).
3. Paste the contents of [auto-submit-and-forget.user.js](file:///workspace/auto-submit-and-forget/auto-submit-and-forget.user.js) and save.
4. Configure where it runs:
   - Recommended: add one or more `@match` lines in the header for the sites you want, or
   - Use Tampermonkey’s “Includes / User matches” UI to scope the script to specific pages.

### Configure

Use the Tampermonkey menu for the script:

- Set Enter Delay (ms)
- Set Close Delay (ms)

Both values are saved and applied after a page reload.

### Verify It Works

1. Open a target page and open DevTools Console.
2. Confirm you see a log like:
   - `[AutoSubmit] Script running on: ...`
3. After the Enter delay, it dispatches an Enter keydown to the active element (or `document.body`).
4. If a form submit happens and isn’t prevented, it attempts to close the tab after the Close delay.

### Troubleshooting

- It doesn’t run at all: the script is probably not matched to the page; add `@match` entries or update Tampermonkey’s Includes/User matches.
- It presses Enter in the wrong place: focus the intended input/button before the Enter delay elapses.
- The tab doesn’t close: many pages block `window.close()` unless the tab was opened by script; the fallback navigates to `about:blank`.
