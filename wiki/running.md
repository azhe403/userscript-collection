# Run / Install Guide

## Prerequisites

- A browser with a userscript manager installed (e.g., Tampermonkey).

## Install

1. Open your userscript manager dashboard.
2. Create a new script and paste the contents of:
   - [auto-submit-and-forget.user.js](file:///workspace/auto-submit-and-forget/auto-submit-and-forget.user.js)
3. Save the script.

## Scope (Where It Runs)

The script metadata currently does not define `@match` or `@include` patterns ([auto-submit-and-forget.user.js:L1-L11](file:///workspace/auto-submit-and-forget/auto-submit-and-forget.user.js#L1-L11)).

If the script runs on too many pages (or not at all), edit the metadata header to add match rules for your target sites, for example:

```js
// @match        https://example.com/*
```

## Configure Delays

1. Open a page where the script runs.
2. Use the userscript manager’s menu:
   - “Set Enter Delay (ms)”
   - “Set Close Delay (ms)”
3. Save values and reload the page to apply.

Defaults:

- Enter delay: 1000ms
- Close delay: 3000ms

## Expected Behavior

- After the Enter delay elapses, the script dispatches a `keydown` Enter event to the currently focused element (or the document body).
- The script listens for a `submit` event.
- After the close delay elapses, it attempts to close the tab only if it detected a submit and it was not prevented.

## Troubleshooting

- Tab does not close:
  - Browser may block `window.close()` for tabs not opened by script.
- Nothing happens:
  - Page may not accept synthetic `keydown` events.
  - Script may not be running on the page; add `@match` patterns in the header.
- It closes when it shouldn’t:
  - A submit event might be triggered by other page interactions; narrow the `@match` scope.
