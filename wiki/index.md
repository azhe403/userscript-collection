# Code Wiki

This repository is a small “userscript collection” currently containing a single Tampermonkey/Greasemonkey userscript.

## Contents

- [Project Architecture](./architecture.md)
- [auto-submit-and-forget](./auto-submit-and-forget.md)
- [Dependencies & Permissions](./dependencies.md)
- [Run / Install Guide](./running.md)

## Quick Summary

- Type: browser userscript (runs inside a userscript manager like Tampermonkey)
- Entrypoint: [auto-submit-and-forget.user.js](file:///workspace/auto-submit-and-forget/auto-submit-and-forget.user.js)
- What it does: after a configurable delay, dispatches a synthetic Enter key event; if a form submission is detected and not prevented, it attempts to close the tab after another configurable delay.
