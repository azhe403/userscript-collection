# Dependencies & Permissions

This repo has no package-managed dependencies. All dependencies are runtime-provided by the userscript manager and the browser.

## Userscript Host (Tampermonkey / Greasemonkey)

The script declares the following grants in its metadata header ([auto-submit-and-forget.user.js:L1-L11](file:///workspace/auto-submit-and-forget/auto-submit-and-forget.user.js#L1-L11)):

- `GM_getValue`: read persisted settings
- `GM_setValue`: write persisted settings
- `GM_registerMenuCommand`: expose settings UI in the manager menu

These APIs are required; if the userscript manager does not support them (or grants are disabled), configuration and menu commands will not work.

## Browser / Web Platform APIs

The script relies on standard browser APIs:

- DOM & events: `document`, `window`, `addEventListener`, `dispatchEvent`
- Timing: `setTimeout`, `queueMicrotask`
- Keyboard synthesis: `KeyboardEvent`
- Navigation/closing: `window.close()`, `window.location.href`

## Behavioral Constraints

- Synthetic keyboard events are subject to site/browser restrictions; some apps ignore untrusted events.
- `window.close()` is often blocked on non-script-opened tabs; the `about:blank` fallback is best-effort and may not behave like a true close.
- The script currently does not define `@match` / `@include` rules in the metadata header. Different userscript managers handle this differently; if it does not run on the intended sites, add appropriate match patterns to scope execution.

## Privacy & Data

- The script stores only two numeric settings (`enterDelay`, `closeDelay`) in userscript storage.
- It does not make network requests or collect page content.
