// ==UserScript==
// @name         Fix blank map issue for wplace.live
// @namespace    http://tampermonkey.net/
// @version      0.1
// @description  Remove Referer and Origin headers for specific requests
// @author       You
// @match        *://*.wplace.live/*
// @grant        GM_xmlhttpRequest
// @connect      *.openfreemap.org
// ==/UserScript==

(function() {
    'use strict';

    // Function to intercept and modify headers
    function modifyHeaders(details) {
        const url = new URL(details.url);

        // Check if the domain is from openfreemap.org
        if (url.hostname.endsWith('.openfreemap.org')) {
            // Modify headers
            for (let header of details.requestHeaders) {
                if (header.name.toLowerCase() === 'referer' || header.name.toLowerCase() === 'origin') {
                    header.value = '';
                }
            }
        }

        return { requestHeaders: details.requestHeaders };
    }

    // Browser API check to ensure compatibility
    if (typeof browser !== 'undefined') {
        browser.webRequest.onBeforeSendHeaders.addListener(
            modifyHeaders,
            { urls: ["*://*.openfreemap.org/*"] },
            ["blocking", "requestHeaders"]
        );
    } else if (typeof chrome !== 'undefined') {
        chrome.webRequest.onBeforeSendHeaders.addListener(
            modifyHeaders,
            { urls: ["*://*.openfreemap.org/*"] },
            ["blocking", "requestHeaders"]
        );
    }
})();
