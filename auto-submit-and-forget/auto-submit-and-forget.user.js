// ==UserScript==
// @name         Auto-Submit and Forget (Configurable Delay)
// @namespace    `http://tampermonkey.net/`
// @version      2.1
// @description  Auto send Enter and close tab with configurable delay
// @author       You
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @run-at       document-idle
// ==/UserScript==
(function () {
    'use strict';

    const DEFAULT_ENTER_DELAY = 1000;
    const DEFAULT_CLOSE_DELAY = 3000;

    let enterDelay = GM_getValue('enterDelay', DEFAULT_ENTER_DELAY);
    let closeDelay = GM_getValue('closeDelay', DEFAULT_CLOSE_DELAY);

    GM_registerMenuCommand('Set Enter Delay (ms)', () => {
        const val = prompt('Delay before pressing Enter (ms):', enterDelay);
        if (val !== null && !isNaN(val)) {
            GM_setValue('enterDelay', Number(val));
            alert('Saved! Reload page to apply.');
        }
    });

    GM_registerMenuCommand('Set Close Delay (ms)', () => {
        const val = prompt('Delay before closing tab (ms):', closeDelay);
        if (val !== null && !isNaN(val)) {
            GM_setValue('closeDelay', Number(val));
            alert('Saved! Reload page to apply.');
        }
    });

    function dispatchEnter() {
        const enterEvent = new KeyboardEvent('keydown', {
            key: 'Enter',
            code: 'Enter',
            keyCode: 13,
            which: 13,
            bubbles: true,
            cancelable: true
        });

        const target = document.activeElement && document.activeElement !== document.body
            ? document.activeElement
            : document.body || document;

        target.dispatchEvent(enterEvent);
        document.dispatchEvent(enterEvent);
        console.log('[AutoSubmit] Enter dispatched to', target.tagName || 'document');
    }

    function tryCloseTab() {
        window.close();

        setTimeout(() => {
            if (!window.closed) {
                console.log('[AutoSubmit] window.close() blocked, trying navigation fallback');
                window.location.href = 'about:blank';
            }
        }, 500);
    }

    function run() {
        console.log('[AutoSubmit] Script running on:', window.location.href);

        let submitSeen = false;
        let submitAllowed = false;

        const onSubmitCapture = (e) => {
            if (submitSeen) return;
            submitSeen = true;
            document.removeEventListener('submit', onSubmitCapture, true);

            queueMicrotask(() => {
                submitAllowed = !e.defaultPrevented;
                console.log('[AutoSubmit] Submit detected. defaultPrevented=', e.defaultPrevented);
            });
        };

        document.addEventListener('submit', onSubmitCapture, true);

        setTimeout(() => {
            dispatchEnter();
            console.log('[AutoSubmit] Enter sent');

            setTimeout(() => {
                if (submitSeen && submitAllowed) {
                    tryCloseTab();
                } else {
                    console.log('[AutoSubmit] Not closing: submit not detected or prevented');
                }
            }, closeDelay);
        }, enterDelay);
    }

    if (document.readyState === 'complete' || document.readyState === 'interactive') {
        run();
    } else {
        window.addEventListener('DOMContentLoaded', run, { once: true });
        window.addEventListener('load', run, { once: true });
    }
})();
