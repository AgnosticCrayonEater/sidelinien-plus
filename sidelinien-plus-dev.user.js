// ==UserScript==
// @name         Sidelinien+ DEV
// @namespace    https://sidelinien.dk/dev/
// @version      0.14.13-dev.1
// @description  Udviklingsversion til test af Sidelinien og Skakten
// @author       UnaX (AgnosticCrayonEater)
// @license      MIT
// @homepageURL  https://github.com/AgnosticCrayonEater/sidelinien-plus
// @supportURL   https://github.com/AgnosticCrayonEater/sidelinien-plus/issues
// @updateURL    https://raw.githubusercontent.com/AgnosticCrayonEater/sidelinien-plus/dev-dist/sidelinien-plus-dev.user.js
// @downloadURL  https://raw.githubusercontent.com/AgnosticCrayonEater/sidelinien-plus/dev-dist/sidelinien-plus-dev.user.js
// @match        *://sidelinien.dk/*
// @match        *://*.sidelinien.dk/*
// @run-at       document-idle
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @connect      www.fck.dk
// @connect      fck.dk
// ==/UserScript==

(function () {
    'use strict';

    // Architecture contract.
    // Shared tokens -> native component defaults -> specific page adapters.
    // Extend verified component aliases before adding page-specific styles.
    // Preserve native handlers, independent feature flags and user content.
    // Keep storage compatibility and lifecycle ordering; prove redundancy
    // before removing CSS overrides, repeated calls or observer work.

    // Application metadata

    const APP = {
        name: 'Sidelinien+ DEV',
        version: '0.14.13-dev.1'
    };


    // Shared SVG image registry. CSS consumers retain their original selectors
    // and sizing; identical payloads share a single named definition.
    const SVG_ICONS = Object.freeze({
        profileMail: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Crect%20x%3D%223%22%20y%3D%225%22%20width%3D%2218%22%20height%3D%2214%22%20rx%3D%222%22%2F%3E%3Cpath%20d%3D%22m3%207%209%206%209-6%22%2F%3E%3C%2Fsvg%3E",
        profileNote: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M5%203h14v14l-4%204H5zM15%2021v-4h4M8%208h8M8%2012h8%22%2F%3E%3C%2Fsvg%3E",
        profilePerson: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%228%22%20r%3D%223.5%22%2F%3E%3Cpath%20d%3D%22M4%2021v-2a8%208%200%200%201%2016%200v2%22%2F%3E%3C%2Fsvg%3E",
        profilePhoto: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Crect%20x%3D%223%22%20y%3D%224%22%20width%3D%2218%22%20height%3D%2216%22%20rx%3D%222%22%2F%3E%3Ccircle%20cx%3D%228%22%20cy%3D%229%22%20r%3D%221.5%22%2F%3E%3Cpath%20d%3D%22m3%2017%206-5%204%204%203-3%205%205%22%2F%3E%3C%2Fsvg%3E",
        profileIgnore: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%2212%22%20r%3D%229%22%2F%3E%3Cpath%20d%3D%22m6%206%2012%2012%22%2F%3E%3C%2Fsvg%3E",
        profileAdd: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Ccircle%20cx%3D%229%22%20cy%3D%227%22%20r%3D%223%22%2F%3E%3Cpath%20d%3D%22M2%2021v-3a7%207%200%200%201%2014%200v3M19%208v8m-4-4h8%22%2F%3E%3C%2Fsvg%3E",

        activityClose: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2214%22%20height%3D%2214%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%3E%3Cpath%20d%3D%22m6%206%2012%2012M18%206%206%2018%22%2F%3E%3C%2Fsvg%3E",
        activityCloseDark: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2214%22%20height%3D%2214%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%3E%3Cpath%20d%3D%22m6%206%2012%2012M18%206%206%2018%22%2F%3E%3C%2Fsvg%3E",
        activityTab: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M2%2012h5l4-8%204%2016%204-8h3%22%2F%3E%3C%2Fsvg%3E",
        forumTab: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m3%2010%209-7%209%207v10a1%201%200%200%201-1%201H4a1%201%200%200%201-1-1z%22%2F%3E%3Cpath%20d%3D%22M9%2021v-8h6v8%22%2F%3E%3C%2Fsvg%3E",
        navigationChevron: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Ccircle%20cx%3D%2211%22%20cy%3D%2211%22%20r%3D%227%22%2F%3E%3Cpath%20d%3D%22m16%2016%205%205%22%2F%3E%3C%2Fsvg%3E",
        forumNew16: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2216%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%220.5%22%20y%3D%220.5%22%20width%3D%2223%22%20height%3D%2223%22%20rx%3D%225%22%20fill%3D%22%23304969%22%2F%3E%3Cg%20color%3D%22%23ffffff%22%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cg%20transform%3D%22translate%283%203%29%20scale%28.75%29%22%3E%3Cpath%20d%3D%22M20.5%2011.5a8.5%208.5%200%200%201-8.5%208.5%209%209%200%200%201-3.7-.8L4%2021l1.5-4.4a8.5%208.5%200%201%201%2015-5.1Z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        forumNew48: "data:image/svg+xml,%3Csvg%20width%3D%2248%22%20height%3D%2248%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%22-4%20-4%2032%2032%22%3E%3Crect%20x%3D%220.5%22%20y%3D%220.5%22%20width%3D%2223%22%20height%3D%2223%22%20rx%3D%225%22%20fill%3D%22%23304969%22%2F%3E%3Cg%20color%3D%22%23ffffff%22%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cg%20transform%3D%22translate%283%203%29%20scale%28.75%29%22%3E%3Cpath%20d%3D%22M20.5%2011.5a8.5%208.5%200%200%201-8.5%208.5%209%209%200%200%201-3.7-.8L4%2021l1.5-4.4a8.5%208.5%200%201%201%2015-5.1Z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        forumOld16: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2216%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%220.5%22%20y%3D%220.5%22%20width%3D%2223%22%20height%3D%2223%22%20rx%3D%225%22%20fill%3D%22%238395aa%22%20fill-opacity%3D%220.12%22%20stroke%3D%22%238290a0%22%20stroke-width%3D%220.8%22%2F%3E%3Cg%20color%3D%22%234c647a%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cg%20transform%3D%22translate%283%203%29%20scale%28.75%29%22%3E%3Cpath%20d%3D%22M20.5%2011.5a8.5%208.5%200%200%201-8.5%208.5%209%209%200%200%201-3.7-.8L4%2021l1.5-4.4a8.5%208.5%200%201%201%2015-5.1Z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        forumOld48: "data:image/svg+xml,%3Csvg%20width%3D%2248%22%20height%3D%2248%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%22-4%20-4%2032%2032%22%3E%3Crect%20x%3D%220.5%22%20y%3D%220.5%22%20width%3D%2223%22%20height%3D%2223%22%20rx%3D%225%22%20fill%3D%22%238395aa%22%20fill-opacity%3D%220.12%22%20stroke%3D%22%238290a0%22%20stroke-width%3D%220.8%22%2F%3E%3Cg%20color%3D%22%234c647a%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cg%20transform%3D%22translate%283%203%29%20scale%28.75%29%22%3E%3Cpath%20d%3D%22M20.5%2011.5a8.5%208.5%200%200%201-8.5%208.5%209%209%200%200%201-3.7-.8L4%2021l1.5-4.4a8.5%208.5%200%201%201%2015-5.1Z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        forumLock16: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2216%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%220.5%22%20y%3D%220.5%22%20width%3D%2223%22%20height%3D%2223%22%20rx%3D%225%22%20fill%3D%22%238395aa%22%20fill-opacity%3D%220.12%22%20stroke%3D%22%238290a0%22%20stroke-width%3D%220.8%22%2F%3E%3Cg%20color%3D%22%234c647a%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cg%20transform%3D%22translate%283%203%29%20scale%28.75%29%22%3E%3Crect%20x%3D%225%22%20y%3D%2210%22%20width%3D%2214%22%20height%3D%2211%22%20rx%3D%222%22%2F%3E%3Cpath%20d%3D%22M8%2010V7a4%204%200%200%201%208%200v3%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        forumLock48: "data:image/svg+xml,%3Csvg%20width%3D%2248%22%20height%3D%2248%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%22-4%20-4%2032%2032%22%3E%3Crect%20x%3D%220.5%22%20y%3D%220.5%22%20width%3D%2223%22%20height%3D%2223%22%20rx%3D%225%22%20fill%3D%22%238395aa%22%20fill-opacity%3D%220.12%22%20stroke%3D%22%238290a0%22%20stroke-width%3D%220.8%22%2F%3E%3Cg%20color%3D%22%234c647a%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cg%20transform%3D%22translate%283%203%29%20scale%28.75%29%22%3E%3Crect%20x%3D%225%22%20y%3D%2210%22%20width%3D%2214%22%20height%3D%2211%22%20rx%3D%222%22%2F%3E%3Cpath%20d%3D%22M8%2010V7a4%204%200%200%201%208%200v3%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        category16: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2216%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%220.5%22%20y%3D%220.5%22%20width%3D%2223%22%20height%3D%2223%22%20rx%3D%225%22%20fill%3D%22%238395aa%22%20fill-opacity%3D%220.12%22%20stroke%3D%22%238290a0%22%20stroke-width%3D%220.8%22%2F%3E%3Cg%20color%3D%22%234c647a%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cg%20transform%3D%22translate%283%203%29%20scale%28.75%29%22%3E%3Cpath%20d%3D%22M3%206h7l3%203h8v11H3z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        category48: "data:image/svg+xml,%3Csvg%20width%3D%2248%22%20height%3D%2248%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%22-4%20-4%2032%2032%22%3E%3Crect%20x%3D%220.5%22%20y%3D%220.5%22%20width%3D%2223%22%20height%3D%2223%22%20rx%3D%225%22%20fill%3D%22%238395aa%22%20fill-opacity%3D%220.12%22%20stroke%3D%22%238290a0%22%20stroke-width%3D%220.8%22%2F%3E%3Cg%20color%3D%22%234c647a%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cg%20transform%3D%22translate%283%203%29%20scale%28.75%29%22%3E%3Cpath%20d%3D%22M3%206h7l3%203h8v11H3z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        forumLink16: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2216%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%220.5%22%20y%3D%220.5%22%20width%3D%2223%22%20height%3D%2223%22%20rx%3D%225%22%20fill%3D%22%238395aa%22%20fill-opacity%3D%220.12%22%20stroke%3D%22%238290a0%22%20stroke-width%3D%220.8%22%2F%3E%3Cg%20color%3D%22%234c647a%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cg%20transform%3D%22translate%283%203%29%20scale%28.75%29%22%3E%3Cpath%20d%3D%22M13%203h8v8m0-8L10%2014M10%204H4v16h16v-6%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        forumLink48: "data:image/svg+xml,%3Csvg%20width%3D%2248%22%20height%3D%2248%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%22-4%20-4%2032%2032%22%3E%3Crect%20x%3D%220.5%22%20y%3D%220.5%22%20width%3D%2223%22%20height%3D%2223%22%20rx%3D%225%22%20fill%3D%22%238395aa%22%20fill-opacity%3D%220.12%22%20stroke%3D%22%238290a0%22%20stroke-width%3D%220.8%22%2F%3E%3Cg%20color%3D%22%234c647a%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cg%20transform%3D%22translate%283%203%29%20scale%28.75%29%22%3E%3Cpath%20d%3D%22M13%203h8v8m0-8L10%2014M10%204H4v16h16v-6%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        subforumOld: "data:image/svg+xml,%3Csvg%20width%3D%2212%22%20height%3D%2211%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%220.5%22%20y%3D%220.5%22%20width%3D%2223%22%20height%3D%2223%22%20rx%3D%225%22%20fill%3D%22%238395aa%22%20fill-opacity%3D%220.12%22%20stroke%3D%22%238290a0%22%20stroke-width%3D%220.8%22%2F%3E%3Cg%20color%3D%22%234c647a%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cg%20transform%3D%22translate%283%203%29%20scale%28.75%29%22%3E%3Cpath%20d%3D%22M20.5%2011.5a8.5%208.5%200%200%201-8.5%208.5%209%209%200%200%201-3.7-.8L4%2021l1.5-4.4a8.5%208.5%200%201%201%2015-5.1Z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        subforumNew: "data:image/svg+xml,%3Csvg%20width%3D%2212%22%20height%3D%2211%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%220.5%22%20y%3D%220.5%22%20width%3D%2223%22%20height%3D%2223%22%20rx%3D%225%22%20fill%3D%22%23304969%22%2F%3E%3Cg%20color%3D%22%23ffffff%22%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cg%20transform%3D%22translate%283%203%29%20scale%28.75%29%22%3E%3Cpath%20d%3D%22M20.5%2011.5a8.5%208.5%200%200%201-8.5%208.5%209%209%200%200%201-3.7-.8L4%2021l1.5-4.4a8.5%208.5%200%201%201%2015-5.1Z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        threadNew: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2216%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%220.5%22%20y%3D%220.5%22%20width%3D%2223%22%20height%3D%2223%22%20rx%3D%225%22%20fill%3D%22%23304969%22%2F%3E%3Cg%20color%3D%22%23ffffff%22%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cg%20transform%3D%22translate%283%203%29%20scale%28.75%29%22%3E%3Crect%20x%3D%223%22%20y%3D%225%22%20width%3D%2218%22%20height%3D%2214%22%20rx%3D%222%22%2F%3E%3Cpath%20d%3D%22m3%207%209%207%209-7%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        threadOld: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2216%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%220.5%22%20y%3D%220.5%22%20width%3D%2223%22%20height%3D%2223%22%20rx%3D%225%22%20fill%3D%22%238395aa%22%20fill-opacity%3D%220.12%22%20stroke%3D%22%238290a0%22%20stroke-width%3D%220.8%22%2F%3E%3Cg%20color%3D%22%234c647a%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cg%20transform%3D%22translate%283%203%29%20scale%28.75%29%22%3E%3Cpath%20d%3D%22m3%2010%209-6%209%206v10H3z%20M3%2010l9%206%209-6%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        threadLock: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2215%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%220.5%22%20y%3D%220.5%22%20width%3D%2223%22%20height%3D%2223%22%20rx%3D%225%22%20fill%3D%22%238395aa%22%20fill-opacity%3D%220.12%22%20stroke%3D%22%238290a0%22%20stroke-width%3D%220.8%22%2F%3E%3Cg%20color%3D%22%234c647a%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cg%20transform%3D%22translate%283%203%29%20scale%28.75%29%22%3E%3Crect%20x%3D%225%22%20y%3D%2210%22%20width%3D%2214%22%20height%3D%2211%22%20rx%3D%222%22%2F%3E%3Cpath%20d%3D%22M8%2010V7a4%204%200%200%201%208%200v3%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        threadDot: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2216%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%220.5%22%20y%3D%220.5%22%20width%3D%2223%22%20height%3D%2223%22%20rx%3D%225%22%20fill%3D%22%238395aa%22%20fill-opacity%3D%220.12%22%20stroke%3D%22%238290a0%22%20stroke-width%3D%220.8%22%2F%3E%3Cg%20color%3D%22%234c647a%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cg%20transform%3D%22translate%283%203%29%20scale%28.75%29%22%3E%3Cpath%20d%3D%22M3%203h18v14H9l-6%204z%22%2F%3E%3Ccircle%20cx%3D%2216%22%20cy%3D%228%22%20r%3D%222%22%20fill%3D%22currentColor%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        userOffline: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2218%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%234c647a%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%2212%22%20r%3D%228%22%2F%3E%3Cpath%20d%3D%22M8%2012h8%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        userOnline: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2218%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%234c647a%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%2212%22%20r%3D%228%22%2F%3E%3Cpath%20d%3D%22m8%2012%203%203%205-6%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        lastPost: "data:image/svg+xml,%3Csvg%20width%3D%2212%22%20height%3D%2210%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%234c647a%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m6%205%207%207-7%207m7-14%207%207-7%207%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        collapse: "data:image/svg+xml,%3Csvg%20width%3D%2213%22%20height%3D%2213%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%234c647a%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m5%2015%207-7%207%207%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        expand: "data:image/svg+xml,%3Csvg%20width%3D%2213%22%20height%3D%2213%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%234c647a%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m5%209%207%207%207-7%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        breadcrumbHome: "data:image/svg+xml,%3Csvg%20width%3D%2212%22%20height%3D%2212%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%234c647a%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m3%2011%209-8%209%208v10h-6v-7H9v7H3z%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        usersOnline: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2216%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%234c647a%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Ccircle%20cx%3D%229%22%20cy%3D%227%22%20r%3D%223%22%2F%3E%3Cpath%20d%3D%22M2%2021v-3a7%207%200%200%201%2014%200v3M17%204a3%203%200%200%201%200%206m2%203a5%205%200%200%201%203%205v3%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        birthday: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2216%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%234c647a%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Crect%20x%3D%223%22%20y%3D%2212%22%20width%3D%2218%22%20height%3D%229%22%20rx%3D%222%22%2F%3E%3Cpath%20d%3D%22M3%2016h18M8%2012V8m4%204V8m4%204V8M8%205V3m4%202V3m4%202V3%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        forumStats: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2216%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%234c647a%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M4%2020V12m5%208V5m6%2015V9m5%2011V3M2%2021h20%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        legend: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2216%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%234c647a%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%2212%22%20r%3D%229%22%2F%3E%3Cpath%20d%3D%22M12%2011v6m0-10h.01%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        widgetComment: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2216%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%234c647a%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M4%204h16v13H9l-5%204z%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        sidebarExpanded: "data:image/svg+xml,%3Csvg%20width%3D%2228%22%20height%3D%2236%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2028%2036%22%3E%3Crect%20x%3D%221%22%20y%3D%224%22%20width%3D%2226%22%20height%3D%2228%22%20rx%3D%224%22%20fill%3D%22%23344762%22%20stroke%3D%22%23526b81%22%2F%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20transform%3D%22translate%282%200%29%22%3E%3Cpath%20d%3D%22m18%2011-7%207%207%207m-7-14-7%207%207%207%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        sidebarCollapsed: "data:image/svg+xml,%3Csvg%20width%3D%2228%22%20height%3D%2236%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2028%2036%22%3E%3Crect%20x%3D%221%22%20y%3D%224%22%20width%3D%2226%22%20height%3D%2228%22%20rx%3D%224%22%20fill%3D%22%23344762%22%20stroke%3D%22%23526b81%22%2F%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20transform%3D%22translate%282%200%29%22%3E%3Cpath%20d%3D%22m6%2011%207%207-7%207m7-14%207%207-7%207%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        paperclip: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23536f86%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m21.4%2011.6-9.2%209.2a6%206%200%200%201-8.5-8.5l10-10a4%204%200%200%201%205.7%205.7l-10%2010a2%202%200%200%201-2.8-2.8l9.2-9.2%22%2F%3E%3C%2Fsvg%3E",
        tag: "data:image/svg+xml,%3Csvg%20width%3D%2215%22%20height%3D%2214%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%234c647a%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M3%203h9l9%209-9%209-9-9zM8%208h.01%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        paginationNext: "data:image/svg+xml,%3Csvg%20width%3D%2215%22%20height%3D%2215%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%234c647a%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m9%205%207%207-7%207%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        paginationLast: "data:image/svg+xml,%3Csvg%20width%3D%2215%22%20height%3D%2215%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%234c647a%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m7%206%206%206-6%206%20M17%206v12%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        sortAscending: "data:image/svg+xml,%3Csvg%20width%3D%2212%22%20height%3D%227%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%234c647a%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m5%2015%207-7%207%207%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        sortDescending: "data:image/svg+xml,%3Csvg%20width%3D%2212%22%20height%3D%227%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%234c647a%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m5%209%207%207%207-7%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        firstNew: "data:image/svg+xml,%3Csvg%20width%3D%2212%22%20height%3D%2212%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%234c647a%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m9%205%207%207-7%207%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        multiQuote: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2216%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%234c647a%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M3%205h12v10H8l-5%204zm15%206v10m-5-5h10%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        quote: "data:image/svg+xml,%3Csvg%20width%3D%2218%22%20height%3D%2211%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%234c647a%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M4%206h6v7H7l-3%205v-5zm10%200h6v7h-3l-3%205v-5z%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        reply: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2216%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%234c647a%22%20fill%3D%22none%22%20stroke%3D%22%234c647a%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m10%205-7%207%207%207v-5h5a6%206%200%200%201%206%206v-5a6%206%200%200%200-6-6h-5z%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        threadStatusOld: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2230%22%20height%3D%2230%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%222.5%22%20y%3D%222.5%22%20width%3D%2219%22%20height%3D%2219%22%20rx%3D%224%22%20fill%3D%22%238395aa%22%20fill-opacity%3D%22.12%22%20stroke%3D%22%238290a0%22%20stroke-width%3D%22.7%22%2F%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%2352677e%22%20stroke-width%3D%221.3%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m6%2011%206-4%206%204v7H6z%20M6%2011l6%204%206-4%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        threadStatusNew: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2230%22%20height%3D%2230%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%222.5%22%20y%3D%222.5%22%20width%3D%2219%22%20height%3D%2219%22%20rx%3D%224%22%20fill%3D%22%23304969%22%2F%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%221.3%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Crect%20x%3D%226%22%20y%3D%228%22%20width%3D%2212%22%20height%3D%229%22%20rx%3D%221%22%2F%3E%3Cpath%20d%3D%22m6%209%206%205%206-5%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        threadStatusDotOld: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2230%22%20height%3D%2230%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%222.5%22%20y%3D%222.5%22%20width%3D%2219%22%20height%3D%2219%22%20rx%3D%224%22%20fill%3D%22%238395aa%22%20fill-opacity%3D%22.12%22%20stroke%3D%22%238290a0%22%20stroke-width%3D%22.7%22%2F%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%2352677e%22%20stroke-width%3D%221.3%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m6%2011%206-4%206%204v7H6z%20M6%2011l6%204%206-4%22%2F%3E%3C%2Fg%3E%3Ccircle%20cx%3D%2219%22%20cy%3D%2219%22%20r%3D%223%22%20fill%3D%22%2352677e%22%20stroke%3D%22%238395aa%22%20stroke-width%3D%221%22%2F%3E%3C%2Fsvg%3E",
        threadStatusDotNew: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2230%22%20height%3D%2230%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%222.5%22%20y%3D%222.5%22%20width%3D%2219%22%20height%3D%2219%22%20rx%3D%224%22%20fill%3D%22%23304969%22%2F%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%221.3%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Crect%20x%3D%226%22%20y%3D%228%22%20width%3D%2212%22%20height%3D%229%22%20rx%3D%221%22%2F%3E%3Cpath%20d%3D%22m6%209%206%205%206-5%22%2F%3E%3C%2Fg%3E%3Ccircle%20cx%3D%2219%22%20cy%3D%2219%22%20r%3D%223%22%20fill%3D%22%23ffffff%22%20stroke%3D%22%23304969%22%20stroke-width%3D%221%22%2F%3E%3C%2Fsvg%3E",
        threadStatusLockOld: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2230%22%20height%3D%2230%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%222.5%22%20y%3D%222.5%22%20width%3D%2219%22%20height%3D%2219%22%20rx%3D%224%22%20fill%3D%22%238395aa%22%20fill-opacity%3D%22.12%22%20stroke%3D%22%238290a0%22%20stroke-width%3D%22.7%22%2F%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%2352677e%22%20stroke-width%3D%221.3%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Crect%20x%3D%228%22%20y%3D%2211%22%20width%3D%228%22%20height%3D%227%22%20rx%3D%221%22%2F%3E%3Cpath%20d%3D%22M10%2011V9a2%202%200%200%201%204%200v2%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        threadStatusLockNew: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2230%22%20height%3D%2230%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%222.5%22%20y%3D%222.5%22%20width%3D%2219%22%20height%3D%2219%22%20rx%3D%224%22%20fill%3D%22%23304969%22%2F%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%221.3%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Crect%20x%3D%228%22%20y%3D%2211%22%20width%3D%228%22%20height%3D%227%22%20rx%3D%221%22%2F%3E%3Cpath%20d%3D%22M10%2011V9a2%202%200%200%201%204%200v2%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        forumOld16Dark: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2216%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%220.5%22%20y%3D%220.5%22%20width%3D%2223%22%20height%3D%2223%22%20rx%3D%225%22%20fill%3D%22%238395aa%22%20fill-opacity%3D%220.12%22%20stroke%3D%22%2367798c%22%20stroke-width%3D%220.8%22%2F%3E%3Cg%20color%3D%22%23a7b9cc%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cg%20transform%3D%22translate%283%203%29%20scale%28.75%29%22%3E%3Cpath%20d%3D%22M20.5%2011.5a8.5%208.5%200%200%201-8.5%208.5%209%209%200%200%201-3.7-.8L4%2021l1.5-4.4a8.5%208.5%200%201%201%2015-5.1Z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        forumOld48Dark: "data:image/svg+xml,%3Csvg%20width%3D%2248%22%20height%3D%2248%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%22-4%20-4%2032%2032%22%3E%3Crect%20x%3D%220.5%22%20y%3D%220.5%22%20width%3D%2223%22%20height%3D%2223%22%20rx%3D%225%22%20fill%3D%22%238395aa%22%20fill-opacity%3D%220.12%22%20stroke%3D%22%2367798c%22%20stroke-width%3D%220.8%22%2F%3E%3Cg%20color%3D%22%23a7b9cc%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cg%20transform%3D%22translate%283%203%29%20scale%28.75%29%22%3E%3Cpath%20d%3D%22M20.5%2011.5a8.5%208.5%200%200%201-8.5%208.5%209%209%200%200%201-3.7-.8L4%2021l1.5-4.4a8.5%208.5%200%201%201%2015-5.1Z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        forumLock16Dark: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2216%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%220.5%22%20y%3D%220.5%22%20width%3D%2223%22%20height%3D%2223%22%20rx%3D%225%22%20fill%3D%22%238395aa%22%20fill-opacity%3D%220.12%22%20stroke%3D%22%2367798c%22%20stroke-width%3D%220.8%22%2F%3E%3Cg%20color%3D%22%23a7b9cc%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cg%20transform%3D%22translate%283%203%29%20scale%28.75%29%22%3E%3Crect%20x%3D%225%22%20y%3D%2210%22%20width%3D%2214%22%20height%3D%2211%22%20rx%3D%222%22%2F%3E%3Cpath%20d%3D%22M8%2010V7a4%204%200%200%201%208%200v3%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        forumLock48Dark: "data:image/svg+xml,%3Csvg%20width%3D%2248%22%20height%3D%2248%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%22-4%20-4%2032%2032%22%3E%3Crect%20x%3D%220.5%22%20y%3D%220.5%22%20width%3D%2223%22%20height%3D%2223%22%20rx%3D%225%22%20fill%3D%22%238395aa%22%20fill-opacity%3D%220.12%22%20stroke%3D%22%2367798c%22%20stroke-width%3D%220.8%22%2F%3E%3Cg%20color%3D%22%23a7b9cc%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cg%20transform%3D%22translate%283%203%29%20scale%28.75%29%22%3E%3Crect%20x%3D%225%22%20y%3D%2210%22%20width%3D%2214%22%20height%3D%2211%22%20rx%3D%222%22%2F%3E%3Cpath%20d%3D%22M8%2010V7a4%204%200%200%201%208%200v3%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        category16Dark: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2216%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%220.5%22%20y%3D%220.5%22%20width%3D%2223%22%20height%3D%2223%22%20rx%3D%225%22%20fill%3D%22%238395aa%22%20fill-opacity%3D%220.12%22%20stroke%3D%22%2367798c%22%20stroke-width%3D%220.8%22%2F%3E%3Cg%20color%3D%22%23a7b9cc%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cg%20transform%3D%22translate%283%203%29%20scale%28.75%29%22%3E%3Cpath%20d%3D%22M3%206h7l3%203h8v11H3z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        category48Dark: "data:image/svg+xml,%3Csvg%20width%3D%2248%22%20height%3D%2248%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%22-4%20-4%2032%2032%22%3E%3Crect%20x%3D%220.5%22%20y%3D%220.5%22%20width%3D%2223%22%20height%3D%2223%22%20rx%3D%225%22%20fill%3D%22%238395aa%22%20fill-opacity%3D%220.12%22%20stroke%3D%22%2367798c%22%20stroke-width%3D%220.8%22%2F%3E%3Cg%20color%3D%22%23a7b9cc%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cg%20transform%3D%22translate%283%203%29%20scale%28.75%29%22%3E%3Cpath%20d%3D%22M3%206h7l3%203h8v11H3z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        forumLink16Dark: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2216%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%220.5%22%20y%3D%220.5%22%20width%3D%2223%22%20height%3D%2223%22%20rx%3D%225%22%20fill%3D%22%238395aa%22%20fill-opacity%3D%220.12%22%20stroke%3D%22%2367798c%22%20stroke-width%3D%220.8%22%2F%3E%3Cg%20color%3D%22%23a7b9cc%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cg%20transform%3D%22translate%283%203%29%20scale%28.75%29%22%3E%3Cpath%20d%3D%22M13%203h8v8m0-8L10%2014M10%204H4v16h16v-6%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        forumLink48Dark: "data:image/svg+xml,%3Csvg%20width%3D%2248%22%20height%3D%2248%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%22-4%20-4%2032%2032%22%3E%3Crect%20x%3D%220.5%22%20y%3D%220.5%22%20width%3D%2223%22%20height%3D%2223%22%20rx%3D%225%22%20fill%3D%22%238395aa%22%20fill-opacity%3D%220.12%22%20stroke%3D%22%2367798c%22%20stroke-width%3D%220.8%22%2F%3E%3Cg%20color%3D%22%23a7b9cc%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cg%20transform%3D%22translate%283%203%29%20scale%28.75%29%22%3E%3Cpath%20d%3D%22M13%203h8v8m0-8L10%2014M10%204H4v16h16v-6%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        subforumOldDark: "data:image/svg+xml,%3Csvg%20width%3D%2212%22%20height%3D%2211%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%220.5%22%20y%3D%220.5%22%20width%3D%2223%22%20height%3D%2223%22%20rx%3D%225%22%20fill%3D%22%238395aa%22%20fill-opacity%3D%220.12%22%20stroke%3D%22%2367798c%22%20stroke-width%3D%220.8%22%2F%3E%3Cg%20color%3D%22%23a7b9cc%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cg%20transform%3D%22translate%283%203%29%20scale%28.75%29%22%3E%3Cpath%20d%3D%22M20.5%2011.5a8.5%208.5%200%200%201-8.5%208.5%209%209%200%200%201-3.7-.8L4%2021l1.5-4.4a8.5%208.5%200%201%201%2015-5.1Z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        threadOldDark: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2216%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%220.5%22%20y%3D%220.5%22%20width%3D%2223%22%20height%3D%2223%22%20rx%3D%225%22%20fill%3D%22%238395aa%22%20fill-opacity%3D%220.12%22%20stroke%3D%22%2367798c%22%20stroke-width%3D%220.8%22%2F%3E%3Cg%20color%3D%22%23a7b9cc%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cg%20transform%3D%22translate%283%203%29%20scale%28.75%29%22%3E%3Cpath%20d%3D%22m3%2010%209-6%209%206v10H3z%20M3%2010l9%206%209-6%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        threadLockDark: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2215%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%220.5%22%20y%3D%220.5%22%20width%3D%2223%22%20height%3D%2223%22%20rx%3D%225%22%20fill%3D%22%238395aa%22%20fill-opacity%3D%220.12%22%20stroke%3D%22%2367798c%22%20stroke-width%3D%220.8%22%2F%3E%3Cg%20color%3D%22%23a7b9cc%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cg%20transform%3D%22translate%283%203%29%20scale%28.75%29%22%3E%3Crect%20x%3D%225%22%20y%3D%2210%22%20width%3D%2214%22%20height%3D%2211%22%20rx%3D%222%22%2F%3E%3Cpath%20d%3D%22M8%2010V7a4%204%200%200%201%208%200v3%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        threadDotDark: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2216%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%220.5%22%20y%3D%220.5%22%20width%3D%2223%22%20height%3D%2223%22%20rx%3D%225%22%20fill%3D%22%238395aa%22%20fill-opacity%3D%220.12%22%20stroke%3D%22%2367798c%22%20stroke-width%3D%220.8%22%2F%3E%3Cg%20color%3D%22%23a7b9cc%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cg%20transform%3D%22translate%283%203%29%20scale%28.75%29%22%3E%3Cpath%20d%3D%22M3%203h18v14H9l-6%204z%22%2F%3E%3Ccircle%20cx%3D%2216%22%20cy%3D%228%22%20r%3D%222%22%20fill%3D%22currentColor%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        userOfflineDark: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2218%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%23a7b9cc%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%2212%22%20r%3D%228%22%2F%3E%3Cpath%20d%3D%22M8%2012h8%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        userOnlineDark: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2218%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%23a7b9cc%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%2212%22%20r%3D%228%22%2F%3E%3Cpath%20d%3D%22m8%2012%203%203%205-6%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        lastPostDark: "data:image/svg+xml,%3Csvg%20width%3D%2212%22%20height%3D%2210%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%23a7b9cc%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m6%205%207%207-7%207m7-14%207%207-7%207%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        collapseDark: "data:image/svg+xml,%3Csvg%20width%3D%2213%22%20height%3D%2213%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%23a7b9cc%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m5%2015%207-7%207%207%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        expandDark: "data:image/svg+xml,%3Csvg%20width%3D%2213%22%20height%3D%2213%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%23a7b9cc%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m5%209%207%207%207-7%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        breadcrumbHomeDark: "data:image/svg+xml,%3Csvg%20width%3D%2212%22%20height%3D%2212%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%23a7b9cc%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m3%2011%209-8%209%208v10h-6v-7H9v7H3z%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        usersOnlineDark: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2216%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%23a7b9cc%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Ccircle%20cx%3D%229%22%20cy%3D%227%22%20r%3D%223%22%2F%3E%3Cpath%20d%3D%22M2%2021v-3a7%207%200%200%201%2014%200v3M17%204a3%203%200%200%201%200%206m2%203a5%205%200%200%201%203%205v3%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        birthdayDark: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2216%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%23a7b9cc%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Crect%20x%3D%223%22%20y%3D%2212%22%20width%3D%2218%22%20height%3D%229%22%20rx%3D%222%22%2F%3E%3Cpath%20d%3D%22M3%2016h18M8%2012V8m4%204V8m4%204V8M8%205V3m4%202V3m4%202V3%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        forumStatsDark: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2216%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%23a7b9cc%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M4%2020V12m5%208V5m6%2015V9m5%2011V3M2%2021h20%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        legendDark: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2216%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%23a7b9cc%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%2212%22%20r%3D%229%22%2F%3E%3Cpath%20d%3D%22M12%2011v6m0-10h.01%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        widgetCommentDark: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2216%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%23a7b9cc%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M4%204h16v13H9l-5%204z%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        sidebarExpandedDark: "data:image/svg+xml,%3Csvg%20width%3D%2228%22%20height%3D%2236%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2028%2036%22%3E%3Crect%20x%3D%221%22%20y%3D%224%22%20width%3D%2226%22%20height%3D%2228%22%20rx%3D%224%22%20fill%3D%22%2326394a%22%20stroke%3D%22%238294a8%22%2F%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20transform%3D%22translate%282%200%29%22%3E%3Cpath%20d%3D%22m18%2011-7%207%207%207m-7-14-7%207%207%207%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        sidebarCollapsedDark: "data:image/svg+xml,%3Csvg%20width%3D%2228%22%20height%3D%2236%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2028%2036%22%3E%3Crect%20x%3D%221%22%20y%3D%224%22%20width%3D%2226%22%20height%3D%2228%22%20rx%3D%224%22%20fill%3D%22%2326394a%22%20stroke%3D%22%238294a8%22%2F%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20transform%3D%22translate%282%200%29%22%3E%3Cpath%20d%3D%22m6%2011%207%207-7%207m7-14%207%207-7%207%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        tagDark: "data:image/svg+xml,%3Csvg%20width%3D%2215%22%20height%3D%2214%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%23a7b9cc%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M3%203h9l9%209-9%209-9-9zM8%208h.01%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        paginationNextDark: "data:image/svg+xml,%3Csvg%20width%3D%2215%22%20height%3D%2215%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%23a7b9cc%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m9%205%207%207-7%207%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        paginationLastDark: "data:image/svg+xml,%3Csvg%20width%3D%2215%22%20height%3D%2215%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%23a7b9cc%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m7%206%206%206-6%206%20M17%206v12%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        sortAscendingDark: "data:image/svg+xml,%3Csvg%20width%3D%2212%22%20height%3D%227%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%23a7b9cc%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m5%2015%207-7%207%207%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        sortDescendingDark: "data:image/svg+xml,%3Csvg%20width%3D%2212%22%20height%3D%227%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%23a7b9cc%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m5%209%207%207%207-7%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        firstNewDark: "data:image/svg+xml,%3Csvg%20width%3D%2212%22%20height%3D%2212%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%23a7b9cc%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m9%205%207%207-7%207%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        multiQuoteDark: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2216%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%23a7b9cc%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M3%205h12v10H8l-5%204zm15%206v10m-5-5h10%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        quoteDark: "data:image/svg+xml,%3Csvg%20width%3D%2218%22%20height%3D%2211%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%23a7b9cc%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M4%206h6v7H7l-3%205v-5zm10%200h6v7h-3l-3%205v-5z%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        replyDark: "data:image/svg+xml,%3Csvg%20width%3D%2216%22%20height%3D%2216%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cg%20color%3D%22%23a7b9cc%22%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m10%205-7%207%207%207v-5h5a6%206%200%200%201%206%206v-5a6%206%200%200%200-6-6h-5z%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        threadStatusOldDark: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2230%22%20height%3D%2230%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%222.5%22%20y%3D%222.5%22%20width%3D%2219%22%20height%3D%2219%22%20rx%3D%224%22%20fill%3D%22%238395aa%22%20fill-opacity%3D%22.12%22%20stroke%3D%22%2367798c%22%20stroke-width%3D%22.7%22%2F%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.3%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m6%2011%206-4%206%204v7H6z%20M6%2011l6%204%206-4%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        threadStatusDotOldDark: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2230%22%20height%3D%2230%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%222.5%22%20y%3D%222.5%22%20width%3D%2219%22%20height%3D%2219%22%20rx%3D%224%22%20fill%3D%22%238395aa%22%20fill-opacity%3D%22.12%22%20stroke%3D%22%2367798c%22%20stroke-width%3D%22.7%22%2F%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.3%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m6%2011%206-4%206%204v7H6z%20M6%2011l6%204%206-4%22%2F%3E%3C%2Fg%3E%3Ccircle%20cx%3D%2219%22%20cy%3D%2219%22%20r%3D%223%22%20fill%3D%22%23a7b9cc%22%20stroke%3D%22%238395aa%22%20stroke-width%3D%221%22%2F%3E%3C%2Fsvg%3E",
        threadStatusLockOldDark: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2230%22%20height%3D%2230%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%222.5%22%20y%3D%222.5%22%20width%3D%2219%22%20height%3D%2219%22%20rx%3D%224%22%20fill%3D%22%238395aa%22%20fill-opacity%3D%22.12%22%20stroke%3D%22%2367798c%22%20stroke-width%3D%22.7%22%2F%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%23a7b9cc%22%20stroke-width%3D%221.3%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Crect%20x%3D%228%22%20y%3D%2211%22%20width%3D%228%22%20height%3D%227%22%20rx%3D%221%22%2F%3E%3Cpath%20d%3D%22M10%2011V9a2%202%200%200%201%204%200v2%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        rss: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2216%22%20height%3D%2216%22%20viewBox%3D%220%200%2024%2024%22%20color%3D%22%23506176%22%20fill%3D%22none%22%20stroke%3D%22%23506176%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M4%2011a9%209%200%200%201%209%209M4%204a16%2016%200%200%201%2016%2016%22%2F%3E%3Ccircle%20cx%3D%225%22%20cy%3D%2219%22%20r%3D%221%22%20fill%3D%22currentColor%22%2F%3E%3C%2Fsvg%3E",
        subscribe: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2216%22%20height%3D%2216%22%20viewBox%3D%220%200%2024%2024%22%20color%3D%22%23506176%22%20fill%3D%22none%22%20stroke%3D%22%23506176%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M18%208a6%206%200%200%200-12%200c0%207-3%207-3%209h18c0-2-3-2-3-9M10%2021h4M9%2010l2%202%204-4%22%2F%3E%3C%2Fsvg%3E",
        unsubscribe: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2216%22%20height%3D%2216%22%20viewBox%3D%220%200%2024%2024%22%20color%3D%22%23506176%22%20fill%3D%22none%22%20stroke%3D%22%23506176%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M10%2021h4M3%203l18%2018M6%208c0%207-3%207-3%209h14M9%203a6%206%200%200%201%209%205c0%202%20.3%204%201%205%22%2F%3E%3C%2Fsvg%3E",
        rssDark: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2216%22%20height%3D%2216%22%20viewBox%3D%220%200%2024%2024%22%20color%3D%22%23a5b6c8%22%20fill%3D%22none%22%20stroke%3D%22%23a5b6c8%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M4%2011a9%209%200%200%201%209%209M4%204a16%2016%200%200%201%2016%2016%22%2F%3E%3Ccircle%20cx%3D%225%22%20cy%3D%2219%22%20r%3D%221%22%20fill%3D%22currentColor%22%2F%3E%3C%2Fsvg%3E",
        subscribeDark: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2216%22%20height%3D%2216%22%20viewBox%3D%220%200%2024%2024%22%20color%3D%22%23a5b6c8%22%20fill%3D%22none%22%20stroke%3D%22%23a5b6c8%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M18%208a6%206%200%200%200-12%200c0%207-3%207-3%209h18c0-2-3-2-3-9M10%2021h4M9%2010l2%202%204-4%22%2F%3E%3C%2Fsvg%3E",
        unsubscribeDark: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2216%22%20height%3D%2216%22%20viewBox%3D%220%200%2024%2024%22%20color%3D%22%23a5b6c8%22%20fill%3D%22none%22%20stroke%3D%22%23a5b6c8%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M10%2021h4M3%203l18%2018M6%208c0%207-3%207-3%209h14M9%203a6%206%200%200%201%209%205c0%202%20.3%204%201%205%22%2F%3E%3C%2Fsvg%3E",
        postQuickReply: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m9%2010-5%205%205%205M4%2015h11a5%205%200%200%200%200-10%22%2F%3E%3C%2Fsvg%3E",
        postQuote: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M3%205h8v8H7l-4%204zM14%205h7v8h-4l-3%204z%22%2F%3E%3C%2Fsvg%3E",
        postMultiQuote: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M3%204h13v11H8l-5%204zM18%2013v8m-4-4h8%22%2F%3E%3C%2Fsvg%3E",
        postThanks: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M7%2010v11H3V10zM7%2010l5-8c3%200%203%203%202%207h5a2%202%200%200%201%202%202l-2%208a2%202%200%200%201-2%202H7%22%2F%3E%3C%2Fsvg%3E",
        postReport: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M4%2022V3m0%201h14l-3%205%203%205H4%22%2F%3E%3C%2Fsvg%3E",
        tagEdit: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%221.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M3%203h8l10%2010-8%208L3%2011z%22%2F%3E%3Ccircle%20cx%3D%227.5%22%20cy%3D%227.5%22%20r%3D%221%22%2F%3E%3C%2Fsvg%3E",
        rating1: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%2018%22%3E%3Cpath%20transform%3D%22translate%280%200%29%22%20d%3D%22m9%202%202.2%204.5%205%20.7-3.6%203.5.9%205L9%2013.4l-4.5%202.3.9-5L1.8%207.2l5-.7Z%22%20fill%3D%22%23d4aa42%22%20stroke%3D%22%23d4aa42%22%20stroke-width%3D%221.3%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20transform%3D%22translate%2820%200%29%22%20d%3D%22m9%202%202.2%204.5%205%20.7-3.6%203.5.9%205L9%2013.4l-4.5%202.3.9-5L1.8%207.2l5-.7Z%22%20fill%3D%22none%22%20stroke%3D%22%238996a3%22%20stroke-width%3D%221.3%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20transform%3D%22translate%2840%200%29%22%20d%3D%22m9%202%202.2%204.5%205%20.7-3.6%203.5.9%205L9%2013.4l-4.5%202.3.9-5L1.8%207.2l5-.7Z%22%20fill%3D%22none%22%20stroke%3D%22%238996a3%22%20stroke-width%3D%221.3%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20transform%3D%22translate%2860%200%29%22%20d%3D%22m9%202%202.2%204.5%205%20.7-3.6%203.5.9%205L9%2013.4l-4.5%202.3.9-5L1.8%207.2l5-.7Z%22%20fill%3D%22none%22%20stroke%3D%22%238996a3%22%20stroke-width%3D%221.3%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20transform%3D%22translate%2880%200%29%22%20d%3D%22m9%202%202.2%204.5%205%20.7-3.6%203.5.9%205L9%2013.4l-4.5%202.3.9-5L1.8%207.2l5-.7Z%22%20fill%3D%22none%22%20stroke%3D%22%238996a3%22%20stroke-width%3D%221.3%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E",
        rating2: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%2018%22%3E%3Cpath%20transform%3D%22translate%280%200%29%22%20d%3D%22m9%202%202.2%204.5%205%20.7-3.6%203.5.9%205L9%2013.4l-4.5%202.3.9-5L1.8%207.2l5-.7Z%22%20fill%3D%22%23d4aa42%22%20stroke%3D%22%23d4aa42%22%20stroke-width%3D%221.3%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20transform%3D%22translate%2820%200%29%22%20d%3D%22m9%202%202.2%204.5%205%20.7-3.6%203.5.9%205L9%2013.4l-4.5%202.3.9-5L1.8%207.2l5-.7Z%22%20fill%3D%22%23d4aa42%22%20stroke%3D%22%23d4aa42%22%20stroke-width%3D%221.3%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20transform%3D%22translate%2840%200%29%22%20d%3D%22m9%202%202.2%204.5%205%20.7-3.6%203.5.9%205L9%2013.4l-4.5%202.3.9-5L1.8%207.2l5-.7Z%22%20fill%3D%22none%22%20stroke%3D%22%238996a3%22%20stroke-width%3D%221.3%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20transform%3D%22translate%2860%200%29%22%20d%3D%22m9%202%202.2%204.5%205%20.7-3.6%203.5.9%205L9%2013.4l-4.5%202.3.9-5L1.8%207.2l5-.7Z%22%20fill%3D%22none%22%20stroke%3D%22%238996a3%22%20stroke-width%3D%221.3%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20transform%3D%22translate%2880%200%29%22%20d%3D%22m9%202%202.2%204.5%205%20.7-3.6%203.5.9%205L9%2013.4l-4.5%202.3.9-5L1.8%207.2l5-.7Z%22%20fill%3D%22none%22%20stroke%3D%22%238996a3%22%20stroke-width%3D%221.3%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E",
        rating3: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%2018%22%3E%3Cpath%20transform%3D%22translate%280%200%29%22%20d%3D%22m9%202%202.2%204.5%205%20.7-3.6%203.5.9%205L9%2013.4l-4.5%202.3.9-5L1.8%207.2l5-.7Z%22%20fill%3D%22%23d4aa42%22%20stroke%3D%22%23d4aa42%22%20stroke-width%3D%221.3%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20transform%3D%22translate%2820%200%29%22%20d%3D%22m9%202%202.2%204.5%205%20.7-3.6%203.5.9%205L9%2013.4l-4.5%202.3.9-5L1.8%207.2l5-.7Z%22%20fill%3D%22%23d4aa42%22%20stroke%3D%22%23d4aa42%22%20stroke-width%3D%221.3%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20transform%3D%22translate%2840%200%29%22%20d%3D%22m9%202%202.2%204.5%205%20.7-3.6%203.5.9%205L9%2013.4l-4.5%202.3.9-5L1.8%207.2l5-.7Z%22%20fill%3D%22%23d4aa42%22%20stroke%3D%22%23d4aa42%22%20stroke-width%3D%221.3%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20transform%3D%22translate%2860%200%29%22%20d%3D%22m9%202%202.2%204.5%205%20.7-3.6%203.5.9%205L9%2013.4l-4.5%202.3.9-5L1.8%207.2l5-.7Z%22%20fill%3D%22none%22%20stroke%3D%22%238996a3%22%20stroke-width%3D%221.3%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20transform%3D%22translate%2880%200%29%22%20d%3D%22m9%202%202.2%204.5%205%20.7-3.6%203.5.9%205L9%2013.4l-4.5%202.3.9-5L1.8%207.2l5-.7Z%22%20fill%3D%22none%22%20stroke%3D%22%238996a3%22%20stroke-width%3D%221.3%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E",
        rating4: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%2018%22%3E%3Cpath%20transform%3D%22translate%280%200%29%22%20d%3D%22m9%202%202.2%204.5%205%20.7-3.6%203.5.9%205L9%2013.4l-4.5%202.3.9-5L1.8%207.2l5-.7Z%22%20fill%3D%22%23d4aa42%22%20stroke%3D%22%23d4aa42%22%20stroke-width%3D%221.3%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20transform%3D%22translate%2820%200%29%22%20d%3D%22m9%202%202.2%204.5%205%20.7-3.6%203.5.9%205L9%2013.4l-4.5%202.3.9-5L1.8%207.2l5-.7Z%22%20fill%3D%22%23d4aa42%22%20stroke%3D%22%23d4aa42%22%20stroke-width%3D%221.3%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20transform%3D%22translate%2840%200%29%22%20d%3D%22m9%202%202.2%204.5%205%20.7-3.6%203.5.9%205L9%2013.4l-4.5%202.3.9-5L1.8%207.2l5-.7Z%22%20fill%3D%22%23d4aa42%22%20stroke%3D%22%23d4aa42%22%20stroke-width%3D%221.3%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20transform%3D%22translate%2860%200%29%22%20d%3D%22m9%202%202.2%204.5%205%20.7-3.6%203.5.9%205L9%2013.4l-4.5%202.3.9-5L1.8%207.2l5-.7Z%22%20fill%3D%22%23d4aa42%22%20stroke%3D%22%23d4aa42%22%20stroke-width%3D%221.3%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20transform%3D%22translate%2880%200%29%22%20d%3D%22m9%202%202.2%204.5%205%20.7-3.6%203.5.9%205L9%2013.4l-4.5%202.3.9-5L1.8%207.2l5-.7Z%22%20fill%3D%22none%22%20stroke%3D%22%238996a3%22%20stroke-width%3D%221.3%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E",
        rating5: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%2018%22%3E%3Cpath%20transform%3D%22translate%280%200%29%22%20d%3D%22m9%202%202.2%204.5%205%20.7-3.6%203.5.9%205L9%2013.4l-4.5%202.3.9-5L1.8%207.2l5-.7Z%22%20fill%3D%22%23d4aa42%22%20stroke%3D%22%23d4aa42%22%20stroke-width%3D%221.3%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20transform%3D%22translate%2820%200%29%22%20d%3D%22m9%202%202.2%204.5%205%20.7-3.6%203.5.9%205L9%2013.4l-4.5%202.3.9-5L1.8%207.2l5-.7Z%22%20fill%3D%22%23d4aa42%22%20stroke%3D%22%23d4aa42%22%20stroke-width%3D%221.3%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20transform%3D%22translate%2840%200%29%22%20d%3D%22m9%202%202.2%204.5%205%20.7-3.6%203.5.9%205L9%2013.4l-4.5%202.3.9-5L1.8%207.2l5-.7Z%22%20fill%3D%22%23d4aa42%22%20stroke%3D%22%23d4aa42%22%20stroke-width%3D%221.3%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20transform%3D%22translate%2860%200%29%22%20d%3D%22m9%202%202.2%204.5%205%20.7-3.6%203.5.9%205L9%2013.4l-4.5%202.3.9-5L1.8%207.2l5-.7Z%22%20fill%3D%22%23d4aa42%22%20stroke%3D%22%23d4aa42%22%20stroke-width%3D%221.3%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20transform%3D%22translate%2880%200%29%22%20d%3D%22m9%202%202.2%204.5%205%20.7-3.6%203.5.9%205L9%2013.4l-4.5%202.3.9-5L1.8%207.2l5-.7Z%22%20fill%3D%22%23d4aa42%22%20stroke%3D%22%23d4aa42%22%20stroke-width%3D%221.3%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E",
        chatSend: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M22 2 7 17M22 2l-5 20-6-9-9-6 20-5Z'/%3E%3C/svg%3E",
        chatCommand: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m4 6 6 6-6 6m8 0h8'/%3E%3C/svg%3E",
        chatPrivateTarget: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round'%3E%3Ccircle cx='12' cy='7' r='4'/%3E%3Cpath d='M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2'/%3E%3C/svg%3E",
        chatPublicTarget: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round'%3E%3Ccircle cx='9' cy='7' r='4'/%3E%3Cpath d='M2 21v-2a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v2M17 3a4 4 0 0 1 0 8m5 10v-2a6 6 0 0 0-4-5.7'/%3E%3C/svg%3E",
    });

    // Default configuration

    const DEFAULT_SETTINGS = Object.freeze({
        collectPhpWarnings: true,
        showNextMatch: false,
        hideForumSidebar: false,
        hideMarkForumsRead: false,
        modernIcons: false,
        modernLayout: false,
        fixTranslations: false,
        highlightUsername: true,
        highlightKeywords: true,
        keywords: '',
        highlightColor: '#f5d76e',
        refreshInterval: 'native',
        refreshIndicator: true,
        unreadFavicon: true,
        unreadTitle: true,
        unreadSeparator: true,
        singleLineInput: true,
        inputPosition: 'top',
        messageOrder: 'newest-first',
        independentPopoutLayout: false,
        popoutInputPosition: 'bottom',
        popoutMessageOrder: 'newest-last',

        previewImages: true,
        previewPosts: true,
        previewYouTube: true,
        previewBluesky: true,
        previewTwitter: true,
        readableLinks: true
    });

    // Developer logging is opt-in per tab. Storage may be blocked.
    let debugEnabled = false;
    try {
        debugEnabled = sessionStorage.getItem('sidelinien-plus-dev.debug') === '1';
    } catch { /* Keep normal logging. */ }

    function log(...args) {
        if (debugEnabled) console.debug(`[${APP.name}]`, ...args);
    }

    // Only fixed summaries reach the console in normal mode.
    function report(level, summary, error) {
        console[level](`[${APP.name}] ${summary}`);
        if (error) log(error);
    }

    // Persistent settings

    const STORAGE_KEY = 'skakt-enhanced-dev.settings';

    function loadSettings() {
        try {
            const saved = JSON.parse(
                localStorage.getItem(STORAGE_KEY) || '{}'
            );

            const result = { ...DEFAULT_SETTINGS };

            for (const key of Object.keys(DEFAULT_SETTINGS)) {
                if (
                    saved &&
                    typeof saved[key] === typeof DEFAULT_SETTINGS[key]
                ) {
                    result[key] = saved[key];
                }
            }

            if (typeof saved?.unreadCounter === 'boolean') {
                for (const key of ['unreadFavicon', 'unreadTitle', 'unreadSeparator']) {
                    if (typeof saved[key] !== 'boolean') result[key] = saved.unreadCounter;
                }
            }
            if (!['top', 'bottom'].includes(result.inputPosition)) result.inputPosition = 'top';
            if (!['newest-first', 'newest-last'].includes(result.messageOrder)) result.messageOrder = 'newest-first';
            if (!['top', 'bottom'].includes(result.popoutInputPosition)) result.popoutInputPosition = DEFAULT_SETTINGS.popoutInputPosition;
            if (!['newest-first', 'newest-last'].includes(result.popoutMessageOrder)) result.popoutMessageOrder = DEFAULT_SETTINGS.popoutMessageOrder;
            // The former explicit ten-second option is now the native default.
            if (!['native', '3', '5'].includes(result.refreshInterval)) result.refreshInterval = 'native';
            return result;
        } catch (error) {
            report('warn', 'Could not load settings', error);

            return { ...DEFAULT_SETTINGS };
        }
    }

    let settings = loadSettings();

    function effectiveChatLayout(source = settings, standalone = popoutMode) {
        return standalone && source.independentPopoutLayout
            ? { inputPosition: source.popoutInputPosition, messageOrder: source.popoutMessageOrder }
            : { inputPosition: source.inputPosition, messageOrder: source.messageOrder };
    }

    function saveSettings(newSettings) {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(newSettings)
        );

        settings = { ...newSettings };

        log('Settings saved');

        onSettingsChanged();
    }

    function onSettingsChanged() {
        closePostPreview();
        applyForumSettings();
        updatePopoutButton();
        applyHighlights(state.messages.values());
        applyEditorLayout();
        applyMessageOrder();
        applyChatRefreshSettings();
        updateUnreadIndicators();
        renderUnreadSeparator();
        applyTranslations();
    }


    // DOM selectors

    const SELECTORS = {
        form: 'form[name="dbtech_vbshout_form"]',
        shoutbox: '#dbtech_shoutbox1',
        frame: '.dbtech_vbshout_frame',
        content: 'div[name="dbtech_vbshout_content"]',
        editor: '#dbtech_vbshout_editor1',
        message: '.dbtech_vbshout_shout[data-shoutid]',
        messageText: 'span[name="dbtech_vbshout_shout"]',
        messageRaw: 'input[name="dbtech_vbshout_shout_raw"]',
        messageAuthor: 'a[name="dbtech_vbshout_togglemenu"]',
        currentUser: '.welcomelink a',
        onlineUsers: '#wgo_onlineusers_list',
        tabs: '.dbtech_vbshout_tabcontainer',
        sendButton: '[name="dbtech_vbshout_savebutton"]'
    };

    // Application state

    const state = {
        username: null,
        messages: new Map(),
        highestShoutId: 0,
        initialised: false,
        observer: null
    };

    // Forum front-page enhancements (independent of vBShout).
    function applyForumSettings() {
        const frontPage = /^\/forums\/(?:forum\.php)?$/i.test(location.pathname);
        const enabled = frontPage && !popoutMode && settings.hideForumSidebar;
        if (!document.getElementById('se-forum-css')) {
            const style = document.createElement('style');
            style.id = 'se-forum-css';
            style.textContent = `
                #content > .se-markread-hidden { display: none !important; }
                .se-markread-icon { width: 14px; height: 14px; vertical-align: middle; margin-right: 5px; }
                html.se-modern-layout #content > .se-markread-bar {
                    display: flex; justify-content: flex-end; align-items: center;
                    margin: 8px 0 0 !important; padding: 0 !important;
                    min-height: 0 !important; height: auto !important;
                    border: 0 !important;
                }
                html.se-modern-layout #content > .se-markread-bar > a {
                    display: inline-flex; align-items: center;
                    padding: 5px 9px !important; border: 1px solid var(--se-flat-border) !important;
                    border-radius: 3px !important; font-size: 12px; line-height: 1.23;
                }
                html.se-modern-layout #content > .se-markread-bar > a:hover {
                    background: var(--se-flat-muted) !important; text-decoration: none;
                }
                html.se-modern-layout #content > .se-markread-bar > a:focus-visible {
                    outline: 2px solid var(--se-flat-link); outline-offset: 2px;
                }
                html.se-hide-forum-sidebar #sidebar_container,
                html.se-hide-forum-sidebar #sidebar_button {
                    display: none !important;
                }
                html.se-hide-forum-sidebar #content_container,
                html.se-hide-forum-sidebar #content {
                    margin-left: 0 !important;
                }
            `;
            document.head.appendChild(style);
        }
        document.documentElement.classList.toggle('se-hide-forum-sidebar', enabled);
        document.documentElement.classList.toggle('se-forum-frontpage', frontPage && !popoutMode);
        document.documentElement.classList.toggle('se-forum-listing', !popoutMode && /\/forumdisplay\.php$/i.test(location.pathname));
        applyModernIcons();
        applyModernLayout();
        updateBottomBreadcrumb();
        updateCompactAccountNavigation();
        applyTranslations();
        updateCompactAccountNavigation();
        updateUnifiedHeader();
        updatePhpWarnings();
        updatePrimaryNavigationOrder();
        updateMarkForumsRead(frontPage && !popoutMode);
        updateFrontpageStatsAlignment(frontPage && !popoutMode);
        updateMatchFeature(frontPage && !popoutMode);
    }


    // Collect only PHP-shaped diagnostics in the direct body prefix, never post content.
    // Keep original nodes intact so disabling the feature restores native output.
    function updatePhpWarnings() {
        const body = document.body;
        if (!body) return;
        const nav = document.querySelector('#toplinks > ul.isuser');
        const enabled = settings.collectPhpWarnings && !popoutMode && nav;
        const wrappers = () => [...body.children].filter(el => el.hasAttribute('data-se-php-warning'));
        const oldItem = document.getElementById('se-php-warning-nav');
        const oldDialog = document.getElementById('se-php-warning-dialog');
        if (!enabled) {
            if (oldDialog?.open) oldDialog.close();
            oldDialog?.remove(); oldItem?.remove();
            for (const wrapper of wrappers()) wrapper.replaceWith(...wrapper.childNodes);
            unifiedHeader?.reflow();
            return;
        }
        // Scan only the non-structural prefix emitted before vBulletin markup.
        const lines = [];
        let line = [];
        for (const node of [...body.childNodes]) {
            if (node.nodeType === Node.COMMENT_NODE) continue;
            if (node.nodeType === Node.ELEMENT_NODE && node.hasAttribute('data-se-php-warning')) continue;
            if (node.nodeType === Node.TEXT_NODE || (node.nodeType === Node.ELEMENT_NODE && ['B','STRONG'].includes(node.tagName))) line.push(node);
            else if (node.nodeType === Node.ELEMENT_NODE && node.tagName === 'BR') {
                line.push(node); lines.push(line); line = [];
            } else break;
        }
        if (line.length) lines.push(line);
        let pendingBlank = [];
        for (const nodes of lines) {
            const text = nodes.map(node => node.textContent).join('').trim();
            if (!text) { pendingBlank.push(...nodes); continue; }
            // Require PHP's diagnostic markup and file/line suffix. Fatal errors and notices stay visible.
            const marker = nodes.find(node => node.nodeType === Node.ELEMENT_NODE && /^(B|STRONG)$/.test(node.tagName));
            if (!marker || !/^Warning:?$/i.test(marker.textContent.trim()) || !/^Warning:\s*[\s\S]+\s+in\s+[\s\S]+\.php\s+on line\s+\d+\s*$/i.test(text)) {
                pendingBlank = []; continue;
            }
            const group = [...pendingBlank, ...nodes]; pendingBlank = [];
            const wrapper = document.createElement('span');
            wrapper.setAttribute('data-se-php-warning', '');
            wrapper.dataset.warningText = text;
            wrapper.style.setProperty('display', 'none', 'important');
            body.insertBefore(wrapper, group[0]);
            for (const node of group) wrapper.appendChild(node);
        }
        const messages = wrappers().map(el => el.dataset.warningText);
        if (!messages.length) return;
        if (oldItem && oldDialog) return;
        const style = document.createElement('style');
        if (!document.getElementById('se-php-warning-css')) {
            style.id = 'se-php-warning-css';
            style.textContent = `
#toplinks #se-php-warning-nav {order:0;}
#toplinks #se-php-warning-nav > button {display:inline-flex!important;align-items:center;justify-content:center;gap:3px;padding:3px 4px!important;min-height:26px;border:0!important;background:transparent!important;color:#e5b65c!important;font:inherit;cursor:pointer;}
#se-php-warning-nav svg {width:20px;height:20px;flex:none;}
#se-php-warning-nav button:focus-visible {outline:2px solid currentColor;outline-offset:2px;}
#se-php-warning-dialog {box-sizing:border-box;position:fixed;inset:0;margin:auto;width:620px;max-width:calc(100vw - 32px);max-height:85vh;overflow:auto;padding:16px;border:1px solid var(--se-flat-border,#8797aa);border-radius:0;background:var(--se-flat-panel,#fff);color:var(--se-flat-text,#303942);font:inherit;}
#se-php-warning-dialog::backdrop {background:rgba(0,0,0,.4);}
#se-php-warning-dialog h2 {font-size:16px;margin:0 0 12px;font-weight:bold;}
#se-php-warning-dialog textarea {box-sizing:border-box;width:100%;min-height:170px;max-height:45vh;resize:vertical;padding:10px;border:1px solid var(--se-flat-border,#8797aa);background:var(--se-flat-panel,#fff);color:inherit;font:inherit;}
#se-php-warning-dialog .se-warning-actions {display:flex;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:8px;margin-top:12px;}
#se-php-warning-dialog button {padding:5px 9px;border:1px solid var(--se-flat-border,#8797aa);border-radius:3px;background:var(--se-flat-panel,#fff);color:inherit;font:inherit;cursor:pointer;}
`;
            document.head.append(style);
        }
        const item = document.createElement('li'); item.id = 'se-php-warning-nav';
        const button = document.createElement('button'); button.type = 'button';
        button.title = `PHP-advarsler (${messages.length})`;
        button.setAttribute('aria-label', button.title); button.setAttribute('aria-haspopup','dialog');
        button.setAttribute('aria-controls','se-php-warning-dialog');
        button.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.3 3.9 2.2 18a2 2 0 0 0 1.7 3h16.2a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4m0 4h.01"/></svg>';
        const count = document.createElement('span'); count.textContent = String(messages.length); button.append(count); item.append(button);
        const welcome = nav.querySelector(':scope > li.welcomelink');
        if (welcome) welcome.after(item); else nav.prepend(item);
        const dialog = document.createElement('dialog'); dialog.id = 'se-php-warning-dialog';
        dialog.setAttribute('aria-labelledby','se-php-warning-title');
        const title = document.createElement('h2'); title.id = 'se-php-warning-title'; title.textContent = button.title;
        const diagnostics = document.createElement('textarea'); diagnostics.readOnly = true; diagnostics.setAttribute('aria-label','Originale PHP-advarsler'); diagnostics.value = messages.join('\n\n');
        const actions = document.createElement('div'); actions.className = 'se-warning-actions';
        const status = document.createElement('span'); status.setAttribute('role','status');
        const copy = document.createElement('button'); copy.type = 'button'; copy.textContent = 'Kopiér advarsler';
        const close = document.createElement('button'); close.type = 'button'; close.textContent = 'Luk';
        actions.append(status,copy,close); dialog.append(title,diagnostics,actions); body.append(dialog);
        button.addEventListener('click', () => { if (!dialog.open) { status.textContent = ''; dialog.showModal(); close.focus(); } });
        close.addEventListener('click', () => dialog.close());
        dialog.addEventListener('close', () => { if (button.isConnected) button.focus(); });
        copy.addEventListener('click', async () => {
            try {
                if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
                await navigator.clipboard.writeText(diagnostics.value);
                status.textContent = 'Kopieret';
            } catch {
                diagnostics.focus(); diagnostics.select();
                try { status.textContent = document.execCommand('copy') ? 'Kopieret' : 'Tryk Ctrl+C for at kopiere'; }
                catch { status.textContent = 'Tryk Ctrl+C for at kopiere'; }
            }
        });
        unifiedHeader?.reflow();
    }

    // Next-match data foundation. Presentation is handled by the front-page adapter.
    const MATCH_FEED = 'https://www.fck.dk/fck.ics';
    const MATCH_CACHE = 'sidelinien-plus-dev.matches.v1';
    const MATCH_TTL = 3600000;
    const MATCH_ZONE = 'Europe/Copenhagen';
    let matchTimer = null, matchRequest = null, matchGeneration = 0;
    let matchMemoryCache = null;
    let matchEnabled = false, matchLastLog = '', matchRetryAfter = 0;

    function parseMatchCalendar(source) {
        const lines = source.replace(/^\uFEFF/, '').replace(/\r\n|\r/g, '\n').replace(/\n[ \t]/g, '').split('\n');
        if (lines[0] !== 'BEGIN:VCALENDAR' || !lines.includes('END:VCALENDAR')) throw new Error('Invalid calendar');
        const matches = new Map();
        const revisions = new Map();
        const decode = value => value.replace(/\\([nN,;\\])/g, (_, c) => /n/i.test(c) ? '\n' : c);
        function date(value) {
            if (/^\d{8}$/.test(value || '')) {
                const day = `${value.slice(0,4)}-${value.slice(4,6)}-${value.slice(6,8)}`;
                if (new Date(day + 'T00:00:00Z').toISOString().slice(0,10) !== day) throw new Error('Invalid date');
                return { day, time: null };
            }
            if (!/^\d{8}T\d{6}Z$/.test(value || '')) throw new Error('Unsupported calendar time');
            const iso = `${value.slice(0,4)}-${value.slice(4,6)}-${value.slice(6,8)}T${value.slice(9,11)}:${value.slice(11,13)}:${value.slice(13,15)}Z`;
            const time = Date.parse(iso);
            if (!Number.isFinite(time) || new Date(time).toISOString().replace('.000','') !== iso) throw new Error('Invalid time');
            return { day: matchLocalDay(time), time };
        }
        let event = null;
        for (const line of lines) {
            if (line === 'BEGIN:VEVENT') { if (event) throw new Error('Nested event'); event = {}; continue; }
            if (line === 'END:VEVENT' && event) {
                const e = event; event = null;
                if (!(e.CATEGORIES || '').split(',').includes('Kamp')) continue;
                if (!e.UID) throw new Error('Missing fixture UID');
                const revision = { sequence: Number(e.SEQUENCE || 0) || 0, stamp: e.DTSTAMP || '', cancelled: e.STATUS === 'CANCELLED' };
                const prior = revisions.get(e.UID);
                if (prior && (prior.sequence > revision.sequence || (prior.sequence === revision.sequence && (prior.stamp > revision.stamp || (prior.stamp === revision.stamp && prior.cancelled && !revision.cancelled))))) continue;
                revisions.set(e.UID, revision);
                if (revision.cancelled) { matches.delete(e.UID); continue; }
                const teams = decode(e.SUMMARY || '').split(/\s+–\s+/);
                if (teams.length !== 2 || !teams.includes('F.C. København')) throw new Error('Unsupported fixture summary');
                const start = date(e.DTSTART), end = date(e.DTEND);
                if ((start.time === null) !== (end.time === null) || (start.time === null ? end.day <= start.day : end.time <= start.time)) throw new Error('Invalid fixture duration');
                let url = '';
                try { const u = new URL(e.URL); if (u.protocol === 'https:' && ['fck.dk','www.fck.dk'].includes(u.hostname)) url = u.href; } catch {}
                matches.set(e.UID, { uid:e.UID, home:teams[0], away:teams[1], start, end, stadium:decode(e.LOCATION || ''), competition:decode((e.CATEGORIES || '').split(',').filter(x=>x !== 'Kamp').join(', ')), url });
                continue;
            }
            if (event) { const i = line.indexOf(':'); if (i > 0) event[line.slice(0,i).split(';')[0].toUpperCase()] = line.slice(i+1); }
        }
        if (event) throw new Error('Incomplete event');
        return [...matches.values()];
    }

    function matchLocalDay(time) {
        const parts = new Intl.DateTimeFormat('en-GB', {timeZone:MATCH_ZONE, year:'numeric', month:'2-digit', day:'2-digit'}).formatToParts(time);
        const p = Object.fromEntries(parts.map(x=>[x.type,x.value]));
        return `${p.year}-${p.month}-${p.day}`;
    }

    function selectNextMatch(matches, now = Date.now()) {
        const today = matchLocalDay(now);
        return matches.filter(m => m.end.time === null ? m.end.day > today : m.end.time > now)
            .sort((a,b) => a.start.day.localeCompare(b.start.day) || (a.start.time ?? -Infinity) - (b.start.time ?? -Infinity))[0] || null;
    }

    function readMatchCache(now = Date.now()) {
        const valid = cached => cached && Number.isFinite(cached.fetchedAt) && cached.fetchedAt <= now && now-cached.fetchedAt <= 7*24*MATCH_TTL;
        let best = valid(matchMemoryCache) ? matchMemoryCache : null;
        try {
            const cached = JSON.parse(localStorage.getItem(MATCH_CACHE) || 'null');
            if (valid(cached) && (!best || cached.fetchedAt > best.fetchedAt)) {
                best = { fetchedAt:cached.fetchedAt, matches:parseMatchCalendar(cached.source) };
            }
        } catch { /* Keep usable in-memory data if storage is blocked or malformed. */ }
        matchMemoryCache = best;
        return best;
    }

    // Footmap crest adapter. Verified names and files; unknown clubs remain text-only.
    const MATCH_CRESTS = Object.freeze({
        'fc københavn':505, 'brøndby if':496, 'fc midtjylland':526, 'agf':482,
        'fc nordsjælland':932443, 'fc fredericia':504, 'ob':545, 'randers fc':930621,
        'silkeborg if':551, 'sønderjyske':926867, 'sønderjyske fodbold':926867,
        'vejle boldklub':2142, 'viborg ff':569, 'ac horsens':481, 'aab':483,
        'aarhus fremad':925050, 'b93':493, 'esbjerg fb':502, 'hb køge':27035536,
        'hillerød fodbold':520, 'hobro ik':930210, 'hvidovre if':524, 'kolding if':2121,
        'lyngby boldklub':533, 'middelfart boldklub':930248, 'ab':480,
        'brabrand idrætsforening':930105, 'fc helsingør':516, 'fc roskilde':943835,
        'fremad amager':508, 'hik':512, 'ishøj if':27155310, 'næstved if':542,
        'skive idræts klub':552, 'thisted fc':562, 'vsk aarhus':27128372,
        'vendsyssel ff':521, 'brønshøj boldklub':497, 'fa2000':933945, 'bk frem':507,
        'hørsholm-usserød ik':930214, 'holbæk b&i':27017889, 'if lyseng':534,
        'næsby boldklub':541, 'nykøbing fc':539, 'odder igf':930256,
        'sundby bk':932442, 'vanløse if':2139, 'vejgaard b':2141, 'skovshoved if':2134
    });
    // Supplemental crests are served separately from Footmap's Danish data.
    const MATCH_LOCAL_CRESTS = Object.freeze({
        57111101: 'https://raw.githubusercontent.com/AgnosticCrayonEater/sidelinien-plus/main/assets/crests/universitatea-craiova.webp'
    });
    const MATCH_LOCAL_CLUB_IDS = Object.freeze({ 'universitatea craiova': 57111101 });
    function matchCrestUrl(team) {
        const key = team.normalize('NFC').toLocaleLowerCase('da-DK').replace(/\./g, '').replace(/\s+/g, ' ').trim();
        if (Object.hasOwn(MATCH_LOCAL_CLUB_IDS, key)) return MATCH_LOCAL_CRESTS[MATCH_LOCAL_CLUB_IDS[key]];
        const id = Object.hasOwn(MATCH_CRESTS, key) ? MATCH_CRESTS[key] : null;
        return id ? `https://raw.githubusercontent.com/AgnosticCrayonEater/footmap/master/graphics/logos/clubs/da/${id}.png` : null;
    }
    function createMatchCrest(team) {
        const slot = document.createElement('span');
        slot.className = 'se-match-crest';
        const url = matchCrestUrl(team);
        if (url) {
            const img = document.createElement('img');
            img.alt = ''; img.width = 44; img.height = 44;
            img.referrerPolicy = 'no-referrer';
            img.addEventListener('error', () => img.remove(), {once:true});
            img.src = url;
            slot.append(img);
        }
        return slot;
    }

    // Front-page adapter: reuse the native welcome area without moving native nodes.
    let matchWidget = null, matchHost = null, matchPlacementWarned = false;

    function removeMatchWidget() {
        matchWidget?.remove();
        matchHost?.classList.remove('se-next-match-host');
        matchWidget = null; matchHost = null;
    }

    function renderNextMatch(match) {
        if (!matchEnabled || !match) { removeMatchWidget(); return; }
        const welcome = document.getElementById('welcomemessage');
        const title = document.getElementById('pagetitle');
        const host = title?.querySelector('h1,h2') ? title :
            (welcome?.parentElement?.querySelector('h1,h2') ? welcome.parentElement : null);
        if (!host || !document.getElementById('forums')) {
            removeMatchWidget();
            if (!matchPlacementWarned) { log('Næste kamp: velkomstområdet blev ikke fundet'); matchPlacementWarned = true; }
            return;
        }
        if (!document.getElementById('se-next-match-css')) {
            const style = document.createElement('style');
            style.id = 'se-next-match-css';
            style.textContent = `
                .se-next-match-host { display: flow-root; container-type: inline-size; }
                #se-next-match {
                    float: right; display: flex; flex-direction: row; align-items: center; justify-content: center;
                    box-sizing: border-box; width: min(45%, 420px); min-width: 0;
                    margin: 0 0 0 var(--se-ds-space-xl, 12px); padding: 0;
                    gap: var(--se-ds-space-md, 8px); line-height: 1.25; text-align: center;
                    color: var(--se-flat-text, inherit); background: transparent;
                    text-decoration: none; overflow-wrap: anywhere;
                }
                #se-next-match .se-match-copy { display: flex; flex-direction: column; align-items: center; min-width: 0; gap: 1px; }
                #se-next-match .se-match-crest { flex: 0 0 44px; width: 44px; height: 44px; }
                #se-next-match .se-match-crest img { display: block; width: 100%; height: 100%; object-fit: contain; }
                #se-next-match .se-match-label { font-size: .79em; font-weight: 600; color: var(--se-flat-link, inherit); }
                #se-next-match .se-match-teams { font-size: 1.08em; font-weight: 700; }
                #se-next-match .se-match-details { font-size: .91em; }
                a#se-next-match:hover .se-match-teams { text-decoration: underline; }
                a#se-next-match:focus-visible { outline: 2px solid var(--se-flat-link, currentColor); outline-offset: 2px; }
                /* Use actual welcome-area width as well as viewport width. */
                @container (max-width: 760px) {
                    #se-next-match { float: none; width: 100%; margin: 0 0 var(--se-ds-space-md, 8px); }
                }
                @media (max-width: 700px) {
                    #se-next-match { float: none; width: 100%; margin: 0 0 var(--se-ds-space-md, 8px); }
                }
                @container (max-width: 360px) {
                    #se-next-match { gap: var(--se-ds-space-xs, 4px); }
                    #se-next-match .se-match-crest { flex-basis: 32px; width: 32px; height: 32px; }
                }
                @media (max-width: 400px) {
                    #se-next-match { gap: var(--se-ds-space-xs, 4px); }
                    #se-next-match .se-match-crest { flex-basis: 32px; width: 32px; height: 32px; }
                }
            `;
            document.head.appendChild(style);
        }
        const today = matchLocalDay(Date.now());
        const label = (match.start.day === today ? 'Dagens kamp' : 'Næste kamp') + (match.competition ? ' · ' + match.competition : '');
        const date = new Intl.DateTimeFormat('da-DK', {timeZone:MATCH_ZONE, weekday:'long', day:'numeric', month:'long', ...(match.start.day.slice(0,4) !== today.slice(0,4) ? {year:'numeric'} : {})}).format(match.start.time ?? Date.parse(match.start.day + 'T12:00:00Z'));
        const kickoff = match.start.time === null ? 'Tidspunkt ikke fastlagt' : 'kl. ' + new Intl.DateTimeFormat('da-DK',{timeZone:MATCH_ZONE,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(match.start.time);
        const details = [date.charAt(0).toUpperCase()+date.slice(1) + (match.start.time === null ? ' · ' : ' ') + kickoff, match.stadium].filter(Boolean).join(' · ');
        const signature = JSON.stringify([label, match.home, match.away, details, match.url]);
        if (matchWidget?.isConnected && matchHost === host && matchWidget.dataset.signature === signature) return;
        removeMatchWidget();
        const widget = document.createElement(match.url ? 'a' : 'div');
        widget.id = 'se-next-match';
        widget.dataset.signature = signature;
        if (match.url) { widget.href = match.url; widget.target = '_blank'; widget.rel = 'noopener noreferrer'; }
        const copy = document.createElement('span'); copy.className = 'se-match-copy';
        for (const [className, text] of [['se-match-label',label],['se-match-teams',match.home+' – '+match.away],['se-match-details',details]]) {
            const line = document.createElement('span'); line.className = className; line.textContent = text; copy.append(line);
        }
        widget.append(createMatchCrest(match.home), copy, createMatchCrest(match.away));
        host.classList.add('se-next-match-host');
        host.prepend(widget);
        matchWidget = widget; matchHost = host;
    }

    function publishNextMatch(matches, source) {
        const match = selectNextMatch(matches);
        renderNextMatch(match);
        if (!debugEnabled) return;
        const signature = JSON.stringify([match,source]);
        if (signature === matchLastLog) return;
        matchLastLog = signature;
        log('Næste kamp (' + source + ')', match ? { ...match, kickoff:match.start.time === null ? 'Tidspunkt ikke fastlagt' : new Intl.DateTimeFormat('da-DK',{timeZone:MATCH_ZONE,dateStyle:'full',timeStyle:'short'}).format(match.start.time) } : 'Ingen kommende kampe', `${matches.length} kampe`);
    }

    function refreshMatchData() {
        if (!matchEnabled) return;
        const cache = readMatchCache();
        if (cache) publishNextMatch(cache.matches, 'cache');
        else removeMatchWidget();
        if (matchRequest || (cache && Date.now()-cache.fetchedAt < MATCH_TTL) || Date.now() < matchRetryAfter) return;
        const generation = matchGeneration;
        if (typeof GM_xmlhttpRequest !== 'function') { matchRetryAfter = Date.now() + 5 * 60000; report('warn', 'Kalenderadgang mangler'); return; }
        const fail = error => {
            if (generation !== matchGeneration) return;
            matchRequest = null;
            matchRetryAfter = Date.now() + 5 * 60000;
            report('warn', 'Kalender kunne ikke hentes', error);
            const fallback = readMatchCache();
            publishNextMatch(fallback?.matches || [], fallback ? 'cache' : 'utilgængelig');
        };
        try {
            matchRequest = GM_xmlhttpRequest({ method:'GET', url: MATCH_FEED + '?_=' + Date.now(), anonymous:true, timeout:15000,
                onload(response) {
                    if (generation !== matchGeneration || !matchEnabled) return;
                    matchRequest = null;
                    try {
                        if (response.status !== 200) throw new Error(`HTTP ${response.status}`);
                        const matches = parseMatchCalendar(response.responseText);
                        const fetchedAt = Date.now();
                        matchMemoryCache = {fetchedAt, matches};
                        matchRetryAfter = 0;
                        try { localStorage.setItem(MATCH_CACHE, JSON.stringify({fetchedAt,source:response.responseText})); } catch {}
                        publishNextMatch(matches,'fck.dk');
                    } catch(error) { fail(error); }
                }, onerror:fail, ontimeout:fail, onabort:fail
            });
        } catch(error) { fail(error); }
    }

    function updateMatchFeature(frontPage) {
        const enabled = Boolean(frontPage && settings.showNextMatch);
        if (enabled === matchEnabled) return;
        matchEnabled = enabled;
        matchGeneration++;
        if (!enabled) {
            clearInterval(matchTimer); matchTimer = null;
            const request = matchRequest; matchRequest = null;
            try { request?.abort?.(); } catch {}
            matchLastLog = ''; matchRetryAfter = 0;
            removeMatchWidget(); matchPlacementWarned = false;
            return;
        }
        refreshMatchData();
        matchTimer = setInterval(refreshMatchData, 60000);
    }

    // Match each category heading to the real statistics column, including native offsets.
    let frontStatsObserver = null;
    let frontStatsFrame = 0;
    let frontStatsRoot = null;
    function alignFrontpageStats() {
        if (frontStatsFrame) cancelAnimationFrame(frontStatsFrame);
        frontStatsFrame = requestAnimationFrame(() => {
            frontStatsFrame = 0;
            if (!frontStatsRoot || !settings.modernLayout) return;
            const textLeft = el => {
                const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
                for (let node; (node = walker.nextNode());) {
                    const start = node.nodeValue.search(/\S/);
                    if (start < 0) continue;
                    const range = document.createRange();
                    range.setStart(node, start);
                    range.setEnd(node, start + 1);
                    const rect = range.getBoundingClientRect();
                    if (rect.width && rect.height) return rect.left;
                }
                return null;
            };
            for (const header of frontStatsRoot.querySelectorAll('.forumhead :is(.forumthreadpost, .forumlastpost)')) {
                const category = header.closest('.forumbit_nopost') || (document.documentElement.classList.contains('se-forum-listing') ? frontStatsRoot : null);
                const selector = header.matches('.forumthreadpost')
                    ? '.forumrow :is(.forumstats,.forumstats_2) > li'
                    : '.forumrow .forumlastpost .lastposttitle a:first-child';
                const item = [...(category?.querySelectorAll(selector) || [])]
                    .find(el => el.getClientRects().length && el.getBoundingClientRect().width > 0);
                if (!item || !header.getClientRects().length) continue;
                const old = parseFloat(header.style.getPropertyValue('--se-front-stats-shift')) || 0;
                const from = textLeft(header), to = textLeft(item);
                if (from === null || to === null) continue;
                const shift = Math.round((to - from + old) * 100) / 100;
                if (Math.abs(shift - old) >= 0.1) header.style.setProperty('--se-front-stats-shift', `${shift}px`);
            }
        });
    }
    function updateFrontpageStatsAlignment(frontPage) {
        const root = settings.modernLayout && !popoutMode ? (frontPage ? document.querySelector('#forums') : document.documentElement.classList.contains('se-forum-listing') ? document.querySelector('.body_wrapper') : null) : null;
        if (root === frontStatsRoot) { if (root) alignFrontpageStats(); return; }
        frontStatsObserver?.disconnect();
        frontStatsObserver = null;
        if (frontStatsFrame) cancelAnimationFrame(frontStatsFrame);
        frontStatsFrame = 0;
        window.removeEventListener('resize', alignFrontpageStats);
        frontStatsRoot?.querySelectorAll('.forumhead :is(.forumthreadpost, .forumlastpost)').forEach(el => el.style.removeProperty('--se-front-stats-shift'));
        frontStatsRoot = root;
        if (!root) return;
        frontStatsObserver = new ResizeObserver(alignFrontpageStats);
        frontStatsObserver.observe(root);
        root.querySelectorAll('.forumhead, .forumrow :is(.forumstats,.forumstats_2), .forumrow .forumlastpost').forEach(el => frontStatsObserver.observe(el));
        window.addEventListener('resize', alignFrontpageStats);
        document.fonts?.ready.then(alignFrontpageStats);
        alignFrontpageStats();
    }

    // Move only the standalone front-page action, never the menu entry.
    let markReadOriginal = null;
    function updateMarkForumsRead(frontPage) {
        if (!frontPage) return;
        const forums = document.querySelector('#content > #forums');
        const link = document.querySelector('#content > .navlinks > a[href*="do=markread"]');
        if (!forums || !link) return;
        const bar = link.parentElement;
        if (settings.modernLayout && !markReadOriginal) {
            markReadOriginal = document.createComment('se-markread-original');
            bar.before(markReadOriginal);
            forums.after(bar);
        } else if (!settings.modernLayout && markReadOriginal) {
            markReadOriginal.replaceWith(bar);
            markReadOriginal = null;
        }
        bar.classList.toggle('se-markread-bar', Boolean(settings.modernLayout));
        bar.classList.toggle('se-markread-hidden', Boolean(settings.hideMarkForumsRead));
        let icon = link.querySelector('.se-markread-icon');
        if (settings.modernIcons && !icon) {
            icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            icon.setAttribute('class', 'se-markread-icon');
            icon.setAttribute('viewBox', '0 0 24 24');
            icon.setAttribute('aria-hidden', 'true');
            const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            path.setAttribute('d', 'm2 12 4 4L16 6 M10 16l2 2L22 8');
            path.setAttribute('fill', 'none');
            path.setAttribute('stroke', 'currentColor');
            path.setAttribute('stroke-width', '2');
            path.setAttribute('stroke-linecap', 'round');
            path.setAttribute('stroke-linejoin', 'round');
            icon.appendChild(path);
            link.prepend(icon);
        } else if (!settings.modernIcons && icon) icon.remove();
    }

    // Keep visual and keyboard navigation order consistent, and restore native order.
    let primaryNavigationOrder = null;
    function updatePrimaryNavigationOrder() {
        const enabled = !popoutMode && settings.modernLayout;
        if (!enabled) {
            if (primaryNavigationOrder) {
                for (const [node, marker] of primaryNavigationOrder) marker.replaceWith(node);
                primaryNavigationOrder = null;
            }
            return;
        }
        if (primaryNavigationOrder) return;
        const tabs = document.querySelector('#navtabs');
        const forum = tabs?.querySelector(':scope > #vbtab_forum');
        const activity = tabs?.querySelector(':scope > #vbtab_whatsnew');
        const shortcuts = tabs?.querySelector(':scope > ul.floatcontainer');
        if (!forum || !activity) return;
        primaryNavigationOrder = [];
        for (const node of [forum, shortcuts].filter(Boolean)) {
            const marker = document.createComment('se-primary-original');
            node.before(marker);
            primaryNavigationOrder.push([node, marker]);
        }
        activity.before(forum);
        if (shortcuts && forum.classList.contains('selected')) forum.after(shortcuts);
    }

    // Keep native popup positioning, correcting only horizontal viewport overflow.
    let ratingPopup = null;
    let ratingPopupObserver = null;
    let ratingPopupResize = null;
    let ratingPopupFrame = 0;
    function fitRatingPopup() {
        if (ratingPopupFrame) cancelAnimationFrame(ratingPopupFrame);
        ratingPopupFrame = requestAnimationFrame(() => {
            ratingPopupFrame = 0;
            const popup = ratingPopup;
            if (!popup || !settings.modernLayout || !popup.getClientRects().length) return;
            const rect = popup.getBoundingClientRect();
            const previous = parseFloat(popup.style.getPropertyValue('--se-rating-shift')) || 0;
            const baseLeft = rect.left - previous;
            const viewport = document.documentElement.clientWidth;
            const target = Math.max(12, Math.min(baseLeft, viewport - 12 - rect.width));
            const shift = Math.round(target - baseLeft);
            if (shift !== previous) popup.style.setProperty('--se-rating-shift', `${shift}px`);
        });
    }
    function updateRatingPopup() {
        const popup = settings.modernLayout
            ? document.getElementById('showthread_threadrate_form')?.closest('.popupbody') : null;
        if (popup === ratingPopup) { if (popup) fitRatingPopup(); return; }
        ratingPopupObserver?.disconnect();
        ratingPopupResize?.disconnect();
        ratingPopupObserver = null;
        ratingPopupResize = null;
        if (ratingPopupFrame) cancelAnimationFrame(ratingPopupFrame);
        ratingPopupFrame = 0;
        window.removeEventListener('resize', fitRatingPopup);
        ratingPopup?.style.removeProperty('--se-rating-shift');
        ratingPopup = popup;
        if (!popup) return;
        ratingPopupObserver = new MutationObserver(fitRatingPopup);
        ratingPopupObserver.observe(popup, { attributes: true, attributeFilter: ['style', 'class', 'hidden'] });
        ratingPopupResize = new ResizeObserver(fitRatingPopup);
        ratingPopupResize.observe(popup);
        window.addEventListener('resize', fitRatingPopup);
        fitRatingPopup();
    }

    // Replace only the verified previous/next-thread navigation, never page pagination.
    function updateBottomBreadcrumb() {
        const existing = document.querySelector('.se-bottom-breadcrumb');
        const enabled = !popoutMode && settings.modernLayout && /\/showthread\.php$/i.test(location.pathname);
        const source = enabled ? document.getElementById('breadcrumb') : null;
        const info = enabled ? document.getElementById('thread_info') : null;
        const native = info && [...document.querySelectorAll('.navlinks')].find(el =>
            !el.querySelector('a[href*="do=markread"]') &&
            el.querySelector('a[href*="showthread.php"]') &&
            (el.compareDocumentPosition(info) & Node.DOCUMENT_POSITION_FOLLOWING));
        if (existing && source && native && existing.nextElementSibling === native) return;
        existing?.remove();
        for (const el of document.querySelectorAll('.se-replaced-thread-nav')) el.classList.remove('se-replaced-thread-nav');
        if (!source || !native) return;
        const copy = source.cloneNode(true);
        copy.classList.add('se-bottom-breadcrumb');
        // Keep real links and native breadcrumb classes, but not duplicate IDs or shortcuts.
        copy.removeAttribute('id');
        for (const el of copy.querySelectorAll('[id], [accesskey]')) {
            el.removeAttribute('id');
            el.removeAttribute('accesskey');
        }
        native.before(copy);
        native.classList.add('se-replaced-thread-nav');
    }

    // Modern layout design system. Keep icon backgrounds and native layout intact.
    // Cascade contract: tokens and shared surfaces/controls first; existing page
    // adapters and compatibility overrides retain their original ordering.
    // Consolidate components in later releases only after regression testing.
    // The --se-flat-* palette includes Dark Reader variants; --se-ds-* metrics
    // are theme-independent. Keep feature scoping on html.se-modern-layout.
    function applyModernLayout() {
        if (!document.getElementById('se-modern-layout-css')) {
            const style = document.createElement('style');
            style.id = 'se-modern-layout-css';
            style.textContent = `
html.se-modern-layout {
    /* Shared design metrics. Values are intentionally identical to v0.9.29. */
    --se-ds-font-compact: 12px;
    --se-ds-font-field: 11px;
    --se-ds-line-compact: 1.23;
    --se-ds-line-control: 1.2;
    --se-ds-line-pagination: 1.3;
    --se-ds-radius-square: 0;
    --se-ds-radius-control: 3px;
    --se-ds-radius-small: 2px;
    --se-ds-border-width: 1px;
    --se-ds-space-xs: 4px;
    --se-ds-space-sm: 6px;
    --se-ds-space-md: 8px;
    --se-ds-space-lg: 10px;
    --se-ds-space-xl: 12px;
    --se-ds-nav-height: 32px;
    --se-ds-search-control-size: 28px;
    --se-ds-padding-secondary: 5px 9px;
    --se-ds-padding-panel-header: 8px 10px;
    --se-flat-blue: #536f86;
    --se-flat-nav: #2b3e50;
    --se-flat-tab: #435d73;
    --se-flat-primary: #304969;
    --se-flat-panel: #ffffff;
    --se-flat-muted: #f0f2f4;
    --se-flat-border: #b9c4cf;
    --se-flat-text: #303942;
    --se-flat-link: #426780;
    --se-flat-white: #ffffff;
}
html.se-modern-layout[data-darkreader-scheme="dark"] {
    --se-flat-blue: #344c60;
    --se-flat-nav: #243442;
    --se-flat-tab: #304557;
    --se-flat-primary: #304969;
    --se-flat-panel: #1c1921;
    --se-flat-muted: #252831;
    --se-flat-border: #485563;
    --se-flat-text: #d3d7dd;
    --se-flat-link: #9ab8d0;
    --se-flat-white: #f0f3f6;
}
/* Shared panel components: low-specificity defaults for native vBulletin
   chrome. Existing page adapters below retain precedence. Never target post
   content, signatures, editor content or our own settings/chat controls. */
html.se-modern-layout :where(.blockhead, .forumhead, .threadlisthead, .block > .blocksubhead, .blockbody > .blocksubhead):not(:where(.postcontent *, .signature *, .bbcode_container *, .cke *, #se-settings-dialog *, #dbtech_shoutbox1 *, form[name="dbtech_vbshout_form"] *)) {
    border-radius: var(--se-ds-radius-square) !important;
    text-shadow: none !important;
    box-shadow: none !important;
}
html.se-modern-layout :where(.block > .blockbody, .blockhead + .blockbody, .blocksubhead + .blockbody):not(:where(.postcontent *, .signature *, .bbcode_container *, .cke *, #se-settings-dialog *, #dbtech_shoutbox1 *, form[name="dbtech_vbshout_form"] *)) {
    background-image: none !important;
    background-color: var(--se-flat-panel) !important;
    border-color: var(--se-flat-border) !important;
    border-radius: var(--se-ds-radius-square) !important;
    box-shadow: none !important;
    text-shadow: none !important;
}
html.se-modern-layout :where(.block:has(> .blockhead, > .blocksubhead), .block > .blockrow, .blockbody > .blockrow):not(:where(.postcontent *, .signature *, .bbcode_container *, .cke *, #se-settings-dialog *, #dbtech_shoutbox1 *, form[name="dbtech_vbshout_form"] *)) {
    border-radius: var(--se-ds-radius-square) !important;
    box-shadow: none !important;
}
/* Secondary headings within a native panel are muted unless a page adapter
   assigns a blue title bar (e.g. sidebar widgets). Retain native font sizes,
   padding, widths and collapse-control geometry. */
html.se-modern-layout :where(.block > .blocksubhead, .blockbody > .blocksubhead):not(:where(.postcontent *, .signature *, .bbcode_container *, .cke *, #se-settings-dialog *, #dbtech_shoutbox1 *, form[name="dbtech_vbshout_form"] *)) {
    background-image: none !important;
    background-color: var(--se-flat-muted) !important;
    color: var(--se-flat-text) !important;
    border-color: var(--se-flat-border) !important;
}
html.se-modern-layout :where(h1.blockhead, h2.blockhead, h3.blockhead, h4.blockhead, h5.blockhead, h6.blockhead, h1.blocksubhead, h2.blocksubhead, h3.blocksubhead, h4.blocksubhead, h5.blocksubhead, h6.blocksubhead, .blockhead > .blocktitle):not(:where(.postcontent *, .signature *, .bbcode_container *, .cke *, #se-settings-dialog *, #dbtech_shoutbox1 *, form[name="dbtech_vbshout_form"] *)) {
    font-weight: 700 !important;
}

/* Shared menus and tabs. Keep native positioning, visibility, arrow images,
   event handlers and geometry. Existing page adapters retain precedence. */
html.se-modern-layout :where(.popupbody):not(:where(.postcontent, .postcontent *, .signature, .signature *, .bbcode_container *, .cke *, [contenteditable="true"] *, #se-settings-dialog *, #dbtech_shoutbox1 *, form[name="dbtech_vbshout_form"] *, #navbar *, #header *, #toplinks *, [class*="se-"])) {
    border-radius: var(--se-ds-radius-square) !important;
    border-color: var(--se-flat-border) !important;
    box-shadow: none !important;
}
html.se-modern-layout :where(.popupbody > li > a, .popupbody > ul > li > a):not(:where(.postcontent, .postcontent *, .signature, .signature *, .bbcode_container *, .cke *, [contenteditable="true"] *, #se-settings-dialog *, #dbtech_shoutbox1 *, form[name="dbtech_vbshout_form"] *, #navbar *, #header *, #toplinks *, [class*="se-"])) {
    background-color: var(--se-flat-panel) !important;
    color: var(--se-flat-link) !important;
    text-shadow: none !important;
    border-color: var(--se-flat-border) !important;
}
html.se-modern-layout :where(.popupbody > li > a:hover, .popupbody > ul > li > a:hover, .popupbody > li > a:focus-visible, .popupbody > ul > li > a:focus-visible):not(:where(.postcontent, .postcontent *, .signature, .signature *, .bbcode_container *, .cke *, [contenteditable="true"] *, #se-settings-dialog *, #dbtech_shoutbox1 *, form[name="dbtech_vbshout_form"] *, #navbar *, #header *, #toplinks *, [class*="se-"])) {
    background-color: var(--se-flat-muted) !important;
    color: var(--se-flat-text) !important;
}
html.se-modern-layout :where(.popupmenu > a.popupctrl.button, .popupmenu > button.popupctrl.button):not(:where(.postcontent, .postcontent *, .signature, .signature *, .bbcode_container *, .cke *, [contenteditable="true"] *, #se-settings-dialog *, #dbtech_shoutbox1 *, form[name="dbtech_vbshout_form"] *, #navbar *, #header *, #toplinks *, [class*="se-"])) {
    background-color: var(--se-flat-panel) !important;
    color: var(--se-flat-text) !important;
    border-color: var(--se-flat-border) !important;
    border-radius: var(--se-ds-radius-control) !important;
    box-shadow: none !important;
    text-shadow: none !important;
}
html.se-modern-layout :where(.tabslight, .tabs, .tabcontainer, .tabgroup, .tabbar, #searchtypeswitcher):not(:where(.postcontent, .postcontent *, .signature, .signature *, .bbcode_container *, .cke *, [contenteditable="true"] *, #se-settings-dialog *, #dbtech_shoutbox1 *, form[name="dbtech_vbshout_form"] *, #navbar *, #header *, #toplinks *, [class*="se-"])) {
    border-color: var(--se-flat-border) !important;
    box-shadow: none !important;
}
html.se-modern-layout :where(:is(:is(.tabslight, .tabs, .tabcontainer, .tabgroup, .tabbar, #searchtypeswitcher), :is(.tabslight, .tabs, .tabcontainer, .tabgroup, .tabbar, #searchtypeswitcher) > ul) > li):not(:where(.postcontent, .postcontent *, .signature, .signature *, .bbcode_container *, .cke *, [contenteditable="true"] *, #se-settings-dialog *, #dbtech_shoutbox1 *, form[name="dbtech_vbshout_form"] *, #navbar *, #header *, #toplinks *, [class*="se-"])) {
    border-radius: var(--se-ds-radius-square) !important;
    background-image: none !important;
    box-shadow: none !important;
    text-shadow: none !important;
}
html.se-modern-layout :where(:is(:is(.tabslight, .tabs, .tabcontainer, .tabgroup, .tabbar, #searchtypeswitcher), :is(.tabslight, .tabs, .tabcontainer, .tabgroup, .tabbar, #searchtypeswitcher) > ul) > li > a):not(:where(.postcontent, .postcontent *, .signature, .signature *, .bbcode_container *, .cke *, [contenteditable="true"] *, #se-settings-dialog *, #dbtech_shoutbox1 *, form[name="dbtech_vbshout_form"] *, #navbar *, #header *, #toplinks *, [class*="se-"])) {
    font-size: var(--se-ds-font-compact) !important;
    font-weight: 400 !important;
    font-family: inherit !important;
    border-radius: var(--se-ds-radius-square) !important;
    background-image: none !important;
    background-color: var(--se-flat-muted) !important;
    color: var(--se-flat-text) !important;
    border-color: var(--se-flat-border) !important;
    box-shadow: none !important;
    text-shadow: none !important;
}
html.se-modern-layout :where(:is(:is(.tabslight, .tabs, .tabcontainer, .tabgroup, .tabbar, #searchtypeswitcher), :is(.tabslight, .tabs, .tabcontainer, .tabgroup, .tabbar, #searchtypeswitcher) > ul) > li:is(.selected, .active, .current) > a, :is(:is(.tabslight, .tabs, .tabcontainer, .tabgroup, .tabbar, #searchtypeswitcher), :is(.tabslight, .tabs, .tabcontainer, .tabgroup, .tabbar, #searchtypeswitcher) > ul) > li > a:is(.selected, .active, .current, [aria-selected="true"], [aria-current="page"])):not(:where(.postcontent, .postcontent *, .signature, .signature *, .bbcode_container *, .cke *, [contenteditable="true"] *, #se-settings-dialog *, #dbtech_shoutbox1 *, form[name="dbtech_vbshout_form"] *, #navbar *, #header *, #toplinks *, [class*="se-"])) {
    background-color: var(--se-flat-blue) !important;
    color: var(--se-flat-white) !important;
    border-color: var(--se-flat-blue) !important;
}
html.se-modern-layout :where(:is(:is(.tabslight, .tabs, .tabcontainer, .tabgroup, .tabbar, #searchtypeswitcher), :is(.tabslight, .tabs, .tabcontainer, .tabgroup, .tabbar, #searchtypeswitcher) > ul) > li > a:hover:not(:is(.selected, .active, .current, [aria-selected="true"], [aria-current="page"]))):not(:where(.postcontent, .postcontent *, .signature, .signature *, .bbcode_container *, .cke *, [contenteditable="true"] *, #se-settings-dialog *, #dbtech_shoutbox1 *, form[name="dbtech_vbshout_form"] *, #navbar *, #header *, #toplinks *, [class*="se-"])) {
    text-decoration: underline !important;
}

/* Structural surfaces only; never clear all backgrounds globally. */
html.se-modern-layout :is(#header, #navbar, .navbar, #navtabs, .navtabs, .navlinks, #footer, .footer) {
    background-image: none !important;
    background-color: var(--se-flat-nav) !important;
    box-shadow: none !important;
    text-shadow: none !important;
}
html.se-modern-layout :is(.blockhead, .forumhead, .threadlisthead, .searchresults > .searchlisthead, #threadlist .threadlisthead, .wgo_block .blockhead, .wgo_block .blocksubhead) {
    background-image: none !important;
    background-color: var(--se-flat-blue) !important;
    color: var(--se-flat-white) !important;
    border-color: var(--se-flat-blue) !important;
    box-shadow: none !important;
    text-shadow: none !important;
}
html.se-modern-layout :is(.blockhead, .forumhead, .threadlisthead, .searchresults > .searchlisthead) a:not(.popupctrl):not(.collapse) {
    color: inherit;
    text-shadow: none !important;
}
html.se-modern-layout :is(.forumbit_post .forumrow, .forumbit_nopost .forumrow, .threadbit > div, .threadbit .threadinfo, .threadbit .threadstats, .threadbit .threadlastpost, .blockbody, .blockrow, .wgo_block, .postbit, .postbit .postbody, .postbitlegacy, .postbitlegacy .postbody, .postbitlegacy .userinfo, .popupbody, #sidebar_container, #sidebar .block, #sidebar .blockbody) {
    background-image: none !important;
    box-shadow: none !important;
    text-shadow: none !important;
}
html.se-modern-layout :is(.forumbit_post .forumrow, .forumbit_nopost .forumrow, .threadbit > div, .threadbit .threadinfo, .threadbit .threadlastpost, .wgo_block, .postbit .postbody, .postbitlegacy .postbody, .popupbody, #sidebar .blockbody) {
    background-color: var(--se-flat-panel) !important;
    border-color: var(--se-flat-border) !important;
}
html.se-modern-layout :is(.threadbit .threadstats, .postbitlegacy .userinfo, .blocksubhead, .threadlist .threadlisthead + .threadlisthead, .threadlist .threadlistfoot, .thread_controls, .threadlist .threadcontrols, .postfoot) {
    background-image: none !important;
    background-color: var(--se-flat-muted) !important;
    border-color: var(--se-flat-border) !important;
    box-shadow: none !important;
    text-shadow: none !important;
}
/* Post metadata bars: retain a solid blue surface and readable light text. */
html.se-modern-layout :is(.postbit, .postbitlegacy) .posthead,
html.se-modern-layout .posthead {
    background-image: none !important;
    background-color: var(--se-flat-blue) !important;
    color: var(--se-flat-white) !important;
    border-color: var(--se-flat-blue) !important;
    box-shadow: none !important;
    text-shadow: none !important;
}
html.se-modern-layout .posthead :is(.date, .time, .postdate, .postcounter, a, .date span, .postdate span) {
    color: var(--se-flat-white) !important;
    text-shadow: none !important;
}
/* v0.13.2: individual post titles are secondary headings, not thread headings. */
html.se-modern-layout #posts :is(.postbit, .postbitlegacy) :is(h2,h3).posttitle {
    font-size: var(--se-ds-font-compact) !important;
    font-weight: bold !important;
}
/* Flat primary navigation: reset native tab wrappers and all link states.
   Keep the secondary list and its absolute positioning untouched. */
html.se-modern-layout #navtabs > li {
    float: left !important;
    display: block !important;
    position: relative !important;
    top: auto !important;
    bottom: auto !important;
    margin: 0 4px 0 0 !important;
    padding: 0 !important;
    border: 0 !important;
    background: transparent !important;
    box-shadow: none !important;
    height: var(--se-ds-nav-height) !important;
    min-height: var(--se-ds-nav-height) !important;
    max-height: var(--se-ds-nav-height) !important;
    width: auto !important;
    box-sizing: border-box !important;
}
html.se-modern-layout #navtabs > li > a.navtab,
html.se-modern-layout #navtabs > li > a.navtab:is(:hover, :focus, :active),
html.se-modern-layout #navtabs > li.selected > a.navtab {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    box-sizing: border-box !important;
    position: static !important;
    float: none !important;
    height: var(--se-ds-nav-height) !important;
    min-height: var(--se-ds-nav-height) !important;
    max-height: var(--se-ds-nav-height) !important;
    width: auto !important;
    line-height: var(--se-ds-line-control) !important;
    margin: 0 !important;
    padding: 0 12px !important;
    border: 0 !important;
    border-radius: var(--se-ds-radius-control) !important;
    background: transparent !important;
    color: var(--se-flat-white) !important;
    font-weight: bold !important;
    box-shadow: none !important;
    text-shadow: none !important;
    white-space: nowrap;
    transform: none !important;
    vertical-align: top !important;
}
html.se-modern-layout #navtabs > li.selected > a.navtab,
html.se-modern-layout #navtabs > li > a.navtab.selected {
    background: transparent !important;
    color: var(--se-flat-white) !important;
    font-weight: 700 !important;
}
html.se-modern-layout #navtabs > li:not(.selected) > a.navtab:not(.selected) {
    font-weight: 500 !important;
}
html.se-modern-layout #navtabs > li > a.navtab:hover,
html.se-modern-layout #navtabs > li.selected > a.navtab:hover,
html.se-modern-layout #navtabs > li > a.navtab.selected:hover {
    background: var(--se-flat-tab) !important;
    text-decoration: none !important;
}
html.se-modern-layout #navtabs > li > a.navtab:focus-visible {
    outline: 2px solid var(--se-flat-white) !important;
    outline-offset: -2px;
}
/* Compact search: retain the original form and image submit input. */
html.se-modern-layout #navbar_search {
    display: flex !important;
    align-items: center !important;
    justify-content: flex-end;
    gap: var(--se-ds-space-xs);
}
html.se-modern-layout #navbar_search > :is(.textboxcontainer, .buttoncontainer),
html.se-modern-layout #navbar_search > :is(.textboxcontainer, .buttoncontainer) > span {
    display: flex !important;
    align-items: center !important;
    float: none !important;
    position: static !important;
    width: auto !important;
    height: auto !important;
    margin: 0 !important;
    padding: 0 !important;
    border: 0 !important;
    background: transparent !important;
}
html.se-modern-layout #navbar_search > .textboxcontainer {
    min-width: 0;
    flex: 1 1 auto;
}
html.se-modern-layout #navbar_search > .textboxcontainer > span {
    flex: 1 1 auto;
    min-width: 0;
}
html.se-modern-layout #navbar_search input.textbox {
    box-sizing: border-box !important;
    width: 100% !important;
    min-width: 0 !important;
    margin: 0 !important;
}
html.se-modern-layout #navbar_search > .buttoncontainer {
    flex: 0 0 auto;
}
html.se-modern-layout #navbar_search input.searchbutton {
    box-sizing: border-box !important;
    width: var(--se-ds-search-control-size) !important;
    height: var(--se-ds-search-control-size) !important;
    padding: 5px !important;
    margin: 0 !important;
    object-fit: contain;
    background: transparent !important;
    border: 0 !important;
    box-shadow: none !important;
    cursor: pointer;
}
/* Shared native controls: low-specificity defaults, no fixed geometry.
   Explicit existing primary controls and page adapters below win. */
html.se-modern-layout :where(input.button:is([type="submit"], [type="button"], [type="reset"]), button.button, a.button:not(:has(img)), input[type="reset"], .formsubmit > input:is([type="submit"], [type="button"]), .formsubmit > button:not([type="reset"])):not(:where(.postcontent, .postcontent *, .signature, .signature *, .bbcode_container *, .cke *, [contenteditable="true"] *, #se-settings-dialog *, #dbtech_shoutbox1 *, form[name="dbtech_vbshout_form"] *, #navbar_search *, [class*="se-"], .popupctrl, .collapse)) {
    background-image: none !important;
    background-color: var(--se-flat-panel) !important;
    color: var(--se-flat-text) !important;
    border: var(--se-ds-border-width) solid var(--se-flat-border) !important;
    border-radius: var(--se-ds-radius-control) !important;
    box-shadow: none !important;
    text-shadow: none !important;
    cursor: pointer;
}
html.se-modern-layout :where(input.button:is([type="submit"], [type="button"], [type="reset"]), button.button, a.button:not(:has(img)), input[type="reset"], .formsubmit > input:is([type="submit"], [type="button"]), .formsubmit > button:not([type="reset"])):not(:where(.postcontent, .postcontent *, .signature, .signature *, .bbcode_container *, .cke *, [contenteditable="true"] *, #se-settings-dialog *, #dbtech_shoutbox1 *, form[name="dbtech_vbshout_form"] *, #navbar_search *, [class*="se-"], .popupctrl, .collapse)):where(:hover:not(:disabled):not([aria-disabled="true"])) {
    background-color: var(--se-flat-muted) !important;
}
html.se-modern-layout :where(.formsubmit > input[type="submit"], .formsubmit > button:is([type="submit"], :not([type]))):not(:where(.postcontent, .postcontent *, .signature, .signature *, .bbcode_container *, .cke *, [contenteditable="true"] *, #se-settings-dialog *, #dbtech_shoutbox1 *, form[name="dbtech_vbshout_form"] *, #navbar_search *, [class*="se-"], .popupctrl, .collapse)) {
    background-color: var(--se-flat-primary) !important;
    color: var(--se-flat-white) !important;
    border-color: var(--se-flat-primary) !important;
}
html.se-modern-layout :where(.formsubmit > input[type="submit"], .formsubmit > button:is([type="submit"], :not([type]))):not(:where(.postcontent, .postcontent *, .signature, .signature *, .bbcode_container *, .cke *, [contenteditable="true"] *, #se-settings-dialog *, #dbtech_shoutbox1 *, form[name="dbtech_vbshout_form"] *, #navbar_search *, [class*="se-"], .popupctrl, .collapse)):where(:hover:not(:disabled)) {
    background-color: var(--se-flat-blue) !important;
}
html.se-modern-layout :where(input:is([type="text"], [type="search"], [type="password"], [type="email"], [type="url"], [type="number"], [type="tel"], :not([type])).textbox, input:is([type="email"], [type="url"], [type="number"], [type="tel"]), textarea, select):not(:where(.postcontent, .postcontent *, .signature, .signature *, .bbcode_container *, .cke *, [contenteditable="true"] *, #se-settings-dialog *, #dbtech_shoutbox1 *, form[name="dbtech_vbshout_form"] *, #navbar_search *, [class*="se-"], .popupctrl, .collapse)) {
    background-image: none !important;
    background-color: var(--se-flat-panel) !important;
    color: var(--se-flat-text) !important;
    border-color: var(--se-flat-border) !important;
    box-shadow: none !important;
    text-shadow: none !important;
    border-radius: var(--se-ds-radius-control);
}
html.se-modern-layout :where(input[type="checkbox"], input[type="radio"]):not(:where(.postcontent, .postcontent *, .signature, .signature *, .bbcode_container *, .cke *, [contenteditable="true"] *, #se-settings-dialog *, #dbtech_shoutbox1 *, form[name="dbtech_vbshout_form"] *, #navbar_search *, [class*="se-"], .popupctrl, .collapse)) {
    accent-color: var(--se-flat-primary);
}
html.se-modern-layout :where(input.button:is([type="submit"], [type="button"], [type="reset"]), button.button, a.button:not(:has(img)), input[type="reset"], .formsubmit > input:is([type="submit"], [type="button"]), .formsubmit > button:not([type="reset"])):not(:where(.postcontent, .postcontent *, .signature, .signature *, .bbcode_container *, .cke *, [contenteditable="true"] *, #se-settings-dialog *, #dbtech_shoutbox1 *, form[name="dbtech_vbshout_form"] *, #navbar_search *, [class*="se-"], .popupctrl, .collapse)):focus-visible,
html.se-modern-layout :where(input:is([type="text"], [type="search"], [type="password"], [type="email"], [type="url"], [type="number"], [type="tel"], :not([type])).textbox, input:is([type="email"], [type="url"], [type="number"], [type="tel"]), textarea, select):not(:where(.postcontent, .postcontent *, .signature, .signature *, .bbcode_container *, .cke *, [contenteditable="true"] *, #se-settings-dialog *, #dbtech_shoutbox1 *, form[name="dbtech_vbshout_form"] *, #navbar_search *, [class*="se-"], .popupctrl, .collapse)):focus-visible,
html.se-modern-layout :where(input[type="checkbox"], input[type="radio"]):not(:where(.postcontent, .postcontent *, .signature, .signature *, .bbcode_container *, .cke *, [contenteditable="true"] *, #se-settings-dialog *, #dbtech_shoutbox1 *, form[name="dbtech_vbshout_form"] *, #navbar_search *, [class*="se-"], .popupctrl, .collapse)):focus-visible {
    outline: 2px solid var(--se-flat-link);
    outline-offset: 1px;
}
html.se-modern-layout :where(input.button:is([type="submit"], [type="button"], [type="reset"]), button.button, a.button:not(:has(img)), input[type="reset"], .formsubmit > input:is([type="submit"], [type="button"]), .formsubmit > button:not([type="reset"])):not(:where(.postcontent, .postcontent *, .signature, .signature *, .bbcode_container *, .cke *, [contenteditable="true"] *, #se-settings-dialog *, #dbtech_shoutbox1 *, form[name="dbtech_vbshout_form"] *, #navbar_search *, [class*="se-"], .popupctrl, .collapse)):where(:disabled, [aria-disabled="true"]) {
    opacity: .65;
    cursor: default;
}
/* Native multi-selects are listboxes, not single-line dropdowns. Keep
   their intrinsic row count and allow the surrounding form to size naturally.
   Search form is a verified alias for the native formcontrols component. */
html.se-modern-layout :where(.formcontrols, #searchform) select[multiple]:not(:where(.postcontent *, .signature *, .bbcode_container *, .cke *, [contenteditable="true"] *, #se-settings-dialog *, #dbtech_shoutbox1 *, form[name="dbtech_vbshout_form"] *, [class*="se-"])) {
    height: auto !important;
    min-height: 0 !important;
    max-height: none !important;
    box-sizing: border-box;
    vertical-align: top;
}
/* Shared form typography: use verified native form aliases, never body text.
   Explicit control sizes preserve the native compact interface. */
html.se-modern-layout :where(.formcontrols, #searchform) :where(.blockrow > label, .multifield > li > label, .checkradio > li > label, .savepreferences, input.textbox, select, input.button, button.button):not(:where(.postcontent *, .signature *, .bbcode_container *, .cke *, [contenteditable="true"] *, #se-settings-dialog *, #dbtech_shoutbox1 *, form[name="dbtech_vbshout_form"] *)) {
    font-family: inherit !important;
    font-size: var(--se-ds-font-field) !important;
    line-height: var(--se-ds-line-compact) !important;
}
html.se-modern-layout :where(.formcontrols, #searchform) :where(.blockrow > label, .multifield > li > label, .checkradio > li > label):not(:where(.postcontent *, .signature *, .bbcode_container *, .cke *, [contenteditable="true"] *, #se-settings-dialog *, #dbtech_shoutbox1 *, form[name="dbtech_vbshout_form"] *)) {
    font-weight: 400 !important;
}
html.se-modern-layout :where(.formcontrols, #searchform) :where(.blocksubhead):not(:where(.postcontent *, .signature *, .bbcode_container *, .cke *, [contenteditable="true"] *, #se-settings-dialog *, #dbtech_shoutbox1 *, form[name="dbtech_vbshout_form"] *)) {
    font-family: inherit !important;
    font-size: var(--se-ds-font-compact) !important;
    line-height: var(--se-ds-line-compact) !important;
    font-weight: 700 !important;
}
/* The tag-cloud heading is interface chrome; leave tag weights/sizes intact. */
html.se-modern-layout #searchform_tagcloud .blocksubhead {
    font-size: var(--se-ds-font-compact) !important;
    font-family: inherit !important;
    line-height: var(--se-ds-line-compact) !important;
}

/* Advanced Search page adapter: replace legacy floated form geometry.
   Keep native DOM, visibility, autocomplete popups and submission handlers. */
html.se-modern-layout :is(#searchform, .blockbody.formcontrols:has(#searchform)) :is(.section, .blockbody.formcontrols) {
    height: auto !important;
    min-height: 0 !important;
    box-sizing: border-box;
}
html.se-modern-layout :is(#searchform, .blockbody.formcontrols:has(#searchform)) :is(.section > .blockrow, .blockrow:has(> select[name="contenttypeid"], > select[name="searchtype"], > select#contenttypeid, > select#searchtype)):not([hidden]):not([style*="display: none"]):not([style*="display:none"]) {
    display: grid !important;
    grid-template-columns: minmax(0, 25%) minmax(0, 1fr);
    justify-items: start;
    align-items: start;
    gap: var(--se-ds-space-md);
    height: auto !important;
    min-height: 0 !important;
    clear: both;
    float: none !important;
    box-sizing: border-box;
    padding: var(--se-ds-space-md) var(--se-ds-space-xs) !important;
    overflow: visible !important;
}
html.se-modern-layout :is(#searchform, .blockbody.formcontrols:has(#searchform)) :is(.section > .blockrow, .blockrow:has(> select[name="contenttypeid"], > select[name="searchtype"], > select#contenttypeid, > select#searchtype))::before,
html.se-modern-layout :is(#searchform, .blockbody.formcontrols:has(#searchform)) :is(.section > .blockrow, .blockrow:has(> select[name="contenttypeid"], > select[name="searchtype"], > select#contenttypeid, > select#searchtype))::after,
html.se-modern-layout :is(#searchform, .blockbody.formcontrols:has(#searchform)) .blockrow > :is(.multifield,.checkradio)::before,
html.se-modern-layout :is(#searchform, .blockbody.formcontrols:has(#searchform)) .blockrow > :is(.multifield,.checkradio)::after,
html.se-modern-layout :is(#searchform, .blockbody.formcontrols:has(#searchform)) .blockfoot.actionbuttons::before,
html.se-modern-layout :is(#searchform, .blockbody.formcontrols:has(#searchform)) .blockfoot.actionbuttons::after {
    content: none !important;
    display: none !important;
}
html.se-modern-layout :is(#searchform, .blockbody.formcontrols:has(#searchform)) :is(.section > .blockrow, .blockrow:has(> select[name="contenttypeid"], > select[name="searchtype"], > select#contenttypeid, > select#searchtype)) > * {
    float: none !important;
    min-width: 0;
    max-width: 100%;
    margin: 0 !important;
    box-sizing: border-box;
}
html.se-modern-layout :is(#searchform, .blockbody.formcontrols:has(#searchform)) .blockrow > label:first-child {
    width: auto !important;
    padding: var(--se-ds-space-xs) 0 !important;
}
html.se-modern-layout :is(#searchform, .blockbody.formcontrols:has(#searchform)) .blockrow > :is(.multifield,.checkradio) {
    display: flex !important;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--se-ds-space-sm) var(--se-ds-space-xl);
    width: 100% !important;
    height: auto !important;
    padding: 0 !important;
    list-style: none;
    overflow: visible !important;
}
html.se-modern-layout :is(#searchform, .blockbody.formcontrols:has(#searchform)) .blockrow > :is(.multifield.stacked,.checkradio) {
    flex-direction: column;
    align-items: flex-start;
}
html.se-modern-layout :is(#searchform, .blockbody.formcontrols:has(#searchform)) .blockrow > #searchtypelist {
    display: grid !important;
    grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr));
    max-width: 480px;
    align-items: start;
}
html.se-modern-layout :is(#searchform, .blockbody.formcontrols:has(#searchform)) .blockrow > :is(.multifield,.checkradio) > li {
    float: none !important;
    width: auto !important;
    height: auto !important;
    min-width: 0;
    max-width: 100%;
    padding: 0 !important;
    margin: 0 !important;
}
html.se-modern-layout :is(#searchform, .blockbody.formcontrols:has(#searchform)) .blockrow :is(.multifield,.checkradio) > li > label {
    float: none !important;
    width: auto !important;
    margin: 0 !important;
    display: inline-flex;
    align-items: center;
    gap: var(--se-ds-space-xs);
}
html.se-modern-layout :is(#searchform, .blockbody.formcontrols:has(#searchform)) .blockrow :is(#userfield,#tag_add) {
    float: none !important;
    width: auto !important;
    max-width: 100%;
    margin: 0 !important;
}
html.se-modern-layout :is(#searchform, .blockbody.formcontrols:has(#searchform)) .blockrow :is(input.textbox,select) {
    max-width: 100%;
    box-sizing: border-box;
}
html.se-modern-layout :is(#searchform, .blockbody.formcontrols:has(#searchform)) .blockrow :is(#keyword,#userfield_txt,#tag_add_input,select.primary,select[name="contenttypeid"]) {
    width: 250px !important;
    max-width: 100%;
}
html.se-modern-layout :is(#searchform, .blockbody.formcontrols:has(#searchform)) .blockrow #replylimit {
    width: 4em !important;
}
html.se-modern-layout :is(#searchform, .blockbody.formcontrols:has(#searchform)) .blockfoot.actionbuttons {
    display: flex !important;
    flex-wrap: wrap;
    justify-content: flex-end;
    align-items: center;
    gap: var(--se-ds-space-md);
    height: auto !important;
    padding: var(--se-ds-space-sm) var(--se-ds-space-lg) !important;
    box-sizing: border-box;
    clear: both;
}
html.se-modern-layout :is(#searchform, .blockbody.formcontrols:has(#searchform)) .blockfoot.actionbuttons > :is(.group,.savepreferences) {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--se-ds-space-xs);
    float: none !important;
    width: auto !important;
    margin: 0 !important;
}
html.se-modern-layout :is(#searchform, .blockbody.formcontrols:has(#searchform)) .blockfoot.actionbuttons > .savepreferences {
    margin-right: auto !important;
}
@media (max-width: 640px) {
    html.se-modern-layout :is(#searchform, .blockbody.formcontrols:has(#searchform)) :is(.section > .blockrow, .blockrow:has(> select[name="contenttypeid"], > select[name="searchtype"], > select#contenttypeid, > select#searchtype)):not([hidden]):not([style*="display: none"]):not([style*="display:none"]) {
        grid-template-columns: minmax(0, 1fr);
    }
}

/* Single-content search has an additional native wrapper around the inner
   form. Keep its surface consistent with the search sections, not a second
   contrasting panel. Limit the override to the search page. */
html.se-modern-layout .body_wrapper:has(#searchtypeswitcher) :is(.blockbody:has(#searchform), #searchform, #searchform .section, .section:has(> .blockrow > select[name="contenttypeid"]), .section:has(> .blockrow > select[name="searchtype"]), .section:has(> .blockrow > select#contenttypeid), .section:has(> .blockrow > select#searchtype)) {
    background-image: none !important;
    background-color: transparent !important;
    box-shadow: none !important;
}

/* Text buttons only; leave image-based action controls intact. */
html.se-modern-layout :is(a.newcontent_text, a.newcontent_textcontrol, input.button[type="submit"], input.button[type="button"], button.button):not([type="reset"]):not([class*="se-"]):not(#se-settings-dialog *):not(#dbtech_shoutbox1 .se-editor-controls *) {
    background-image: none !important;
    background-color: var(--se-flat-primary) !important;
    color: var(--se-flat-white) !important;
    border: var(--se-ds-border-width) solid var(--se-flat-primary) !important;
    border-radius: var(--se-ds-radius-control) !important;
    box-shadow: none !important;
    text-shadow: none !important;
}
html.se-modern-layout :is(a.newcontent_text, a.newcontent_textcontrol, input.button[type="submit"], input.button[type="button"], button.button):not([type="reset"]):not([class*="se-"]):not(#se-settings-dialog *):not(#dbtech_shoutbox1 .se-editor-controls *):hover:not(:disabled):not([aria-disabled="true"]) {
    background-color: var(--se-flat-blue) !important;
}
/* Plain text-entry surfaces; do not restyle checkboxes, radio buttons or the enhanced editor. */
html.se-modern-layout :is(input[type="text"], input[type="search"], input[type="password"], textarea, select):not(#se-settings-dialog *):not(#dbtech_shoutbox1 *) {
    background-image: none !important;
    background-color: var(--se-flat-panel) !important;
    color: var(--se-flat-text) !important;
    border-color: var(--se-flat-border) !important;
    box-shadow: none !important;
    text-shadow: none !important;
}
html.se-modern-layout :is(input[type="text"], input[type="search"], input[type="password"], textarea, select, a.newcontent_text, a.newcontent_textcontrol, input.button, button.button):not(#se-settings-dialog *):not(#dbtech_shoutbox1 *):focus-visible {
    outline: 2px solid var(--se-flat-link);
    outline-offset: 1px;
}
/* Reset is a secondary action, including native button.button resets. */
html.se-modern-layout :is(input[type="reset"], button.button[type="reset"], button[type="reset"]):not([class*="se-"]):not(#se-settings-dialog *):not(#dbtech_shoutbox1 *):not(:where(.postcontent *, .signature *, .bbcode_container *, .cke *, [contenteditable="true"] *, #navbar_search *)) {
    background-image: none !important;
    background-color: var(--se-flat-panel) !important;
    color: var(--se-flat-text) !important;
    border: var(--se-ds-border-width) solid var(--se-flat-border) !important;
    border-radius: var(--se-ds-radius-control) !important;
    box-shadow: none !important;
    text-shadow: none !important;
}
html.se-modern-layout :is(input[type="reset"], button.button[type="reset"], button[type="reset"]):not([class*="se-"]):not(#se-settings-dialog *):not(#dbtech_shoutbox1 *):not(:where(.postcontent *, .signature *, .bbcode_container *, .cke *, [contenteditable="true"] *, #navbar_search *)):hover:not(:disabled) {
    background-color: var(--se-flat-muted) !important;
}
/* Native new-thread/reply controls and poll results. */
html.se-modern-layout a.newcontent_textcontrol {
    background-image: none !important;
    box-shadow: none !important;
    text-shadow: none !important;
    border-radius: var(--se-ds-radius-control) !important;
}
html.se-modern-layout a.newcontent_textcontrol > span {
    background-image: none !important;
    color: inherit !important;
    text-shadow: none !important;
    box-shadow: none !important;
}
html.se-modern-layout #pollinfo {
    background-image: none !important;
    background-color: var(--se-flat-panel) !important;
    color: var(--se-flat-text) !important;
    border-color: var(--se-flat-border) !important;
    border-radius: var(--se-ds-radius-control) !important;
    box-shadow: none !important;
}
html.se-modern-layout #pollinfo .blockhead {
    background-color: var(--se-flat-blue) !important;
    color: var(--se-flat-white) !important;
    padding: var(--se-ds-padding-panel-header);
}
html.se-modern-layout #pollinfo .blockhead *,
html.se-modern-layout #pollinfo .blockhead .polltitle {
    color: var(--se-flat-white) !important;
    text-shadow: none !important;
}
html.se-modern-layout #pollinfo .pollsubhead,
html.se-modern-layout #pollresults {
    background-image: none !important;
    background-color: var(--se-flat-panel) !important;
    color: var(--se-flat-text) !important;
    border-color: var(--se-flat-border) !important;
    box-shadow: none !important;
    text-shadow: none !important;
}
html.se-modern-layout #pollinfo .pollsubhead a,
html.se-modern-layout #pollresults a {
    color: var(--se-flat-link) !important;
}
html.se-modern-layout #pollinfo .pollbarwrapper,
html.se-modern-layout #pollresults .pollbarwrapper {
    background-image: none !important;
    background-color: var(--se-flat-muted) !important;
    border: 0 !important;
    border-radius: var(--se-ds-radius-small);
    box-shadow: none !important;
}
html.se-modern-layout .pollbarwrapper > div[class^="pollbar"] {
    background-image: none !important;
    background-color: var(--se-flat-blue) !important;
    border: 0 !important;
    border-radius: var(--se-ds-radius-small);
    box-shadow: none !important;
    min-height: 8px;
}
html.se-modern-layout[data-darkreader-scheme="dark"] .pollbarwrapper > div[class^="pollbar"] {
    background-color: #7795b4 !important;
}
html.se-modern-layout #pollresults :is(.numvotes, .percentvotes) {
    color: var(--se-flat-text) !important;
    font-variant-numeric: tabular-nums;
}

/* Poll results: match the modern unvoted poll shell and full-width alignment. */
html.se-modern-layout #pollinfo.pollresultsblock {
    box-sizing: border-box !important;
    width: 100% !important;
    max-width: 100% !important;
    min-width: 0 !important;
    border-radius: var(--se-ds-radius-square) !important;
    margin: var(--se-ds-space-lg) 0 var(--se-ds-space-lg) !important;
    padding: 0 !important;
}
html.se-modern-layout #pollinfo.pollresultsblock > .blockhead {
    display: flex !important;
    flex-wrap: wrap !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: var(--se-ds-space-sm) !important;
    box-sizing: border-box !important;
    width: 100% !important;
    margin: 0 !important;
    padding: 5px 10px !important;
    border-radius: var(--se-ds-radius-square) !important;
    height: auto !important;
    min-height: 0 !important;
    max-height: none !important;
    overflow: visible !important;
}
html.se-modern-layout #pollinfo.pollresultsblock > .blockhead :is(h2,.polltitle) {
    margin: 0 !important;
    padding: 0 !important;
    color: inherit !important;
    font-family: inherit !important;
    font-size: var(--se-ds-font-compact) !important;
    font-weight: 700 !important;
    line-height: var(--se-ds-line-compact) !important;
    white-space: normal !important;
    height: auto !important;
    min-height: 0 !important;
    max-height: none !important;
    overflow: visible !important;
    text-shadow: none !important;
}
html.se-modern-layout #pollinfo.pollresultsblock > .blockhead > h2 {
    flex: 1 1 auto !important;
    display: block !important;
    width: auto !important;
}
html.se-modern-layout #pollinfo.pollresultsblock > .blockhead > :not(h2) {
    flex: 0 1 auto !important;
}
html.se-modern-layout #pollinfo.pollresultsblock > .pollsubhead {
    box-sizing: border-box !important;
    width: auto !important;
    margin: 0 !important;
    padding: var(--se-ds-space-lg) var(--se-ds-space-lg) 0 !important;
    font-family: inherit !important;
    font-size: var(--se-ds-font-field) !important;
    line-height: 1.4 !important;
}
html.se-modern-layout #pollinfo.pollresultsblock > #pollresults {
    box-sizing: border-box !important;
    width: auto !important;
    margin: 0 !important;
    padding: var(--se-ds-space-md) var(--se-ds-space-lg) var(--se-ds-space-lg) !important;
    border: 0 !important;
    overflow: visible !important;
}
html.se-modern-layout #pollinfo.pollresultsblock > .blockfoot {
    box-sizing: border-box !important;
    width: auto !important;
    margin: 0 !important;
    padding: 0 !important;
    background: transparent !important;
    border: 0 !important;
    box-shadow: none !important;
}

/* Release native width caps at every level of the verified results hierarchy. */
html.se-modern-layout #pollinfo.pollresultsblock > #pollresults,
html.se-modern-layout #pollresults > ul,
html.se-modern-layout #pollresults > ul > li.blockrow,
html.se-modern-layout #pollresults > ul > li.blockrow > .votes {
    box-sizing: border-box !important;
    width: 100% !important;
    max-width: none !important;
    min-width: 0 !important;
    float: none !important;
    clear: both !important;
    position: static !important;
    inset: auto !important;
}

/* Verified results markup: fluid bars, fixed numeric columns, native percentages. */
html.se-modern-layout #pollinfo.pollresultsblock > .blockhead > dl.stats {
    display: flex !important; flex-wrap: wrap; align-items: baseline; justify-content: flex-end;
    gap: 0 4px; float: none !important; position: static !important;
    width: auto !important; height: auto !important; margin: 0 !important; padding: 0 !important;
    font-family: inherit !important; font-size: var(--se-ds-font-field) !important;
    line-height: var(--se-ds-line-compact) !important;
}
html.se-modern-layout #pollinfo.pollresultsblock > .blockhead > dl.stats :is(dt,dd,span) {
    float: none !important; display: inline !important; width: auto !important;
    margin: 0 !important; padding: 0 !important; font-size: inherit !important; line-height: inherit !important;
}
html.se-modern-layout #pollresults > ul { margin: 0 !important; padding: 0 !important; width: 100% !important; list-style: none; }
html.se-modern-layout #pollresults > ul > li.blockrow {
    display: block !important; float: none !important; width: 100% !important; height: auto !important;
    margin: 0 !important; padding: 0 0 var(--se-ds-space-sm) !important; border: 0 !important;
    font-family: inherit !important; font-size: var(--se-ds-font-field) !important; line-height: 1.4 !important;
}
html.se-modern-layout #pollresults > ul > li.blockrow > p {
    float: none !important; width: auto !important; margin: 0 0 3px !important; padding: 0 !important;
    font: inherit !important; overflow-wrap: anywhere;
}
html.se-modern-layout #pollresults .votes {
    display: grid !important; grid-template-columns: minmax(0,1fr) minmax(5ch,max-content) minmax(9ch,max-content) !important;
    grid-template-rows: auto !important; align-items: center !important;
    gap: 0 clamp(4px, 1vw, 10px) !important; float: none !important;
    width: 100% !important; box-sizing: border-box !important; margin: 0 !important; padding: 0 !important;
    height: auto !important; overflow: visible !important;
}
html.se-modern-layout #pollresults .votes::before,
html.se-modern-layout #pollresults .votes::after { content: none !important; display: none !important; }
html.se-modern-layout #pollresults .votes > :is(.pollbarwrapper,.numvotes,.percentvotes) {
    position: static !important; inset: auto !important; float: none !important;
    grid-row: 1 !important; box-sizing: border-box !important;
    min-width: 0 !important; max-width: 100% !important; margin: 0 !important; padding: 0 !important;
}
html.se-modern-layout #pollresults .votes > .pollbarwrapper {
    grid-column: 1 !important; width: 100% !important; height: 14px !important; overflow: hidden !important;
}
html.se-modern-layout #pollresults .pollbarwrapper > div[class^="pollbar"] { height: 100% !important; box-sizing: border-box !important; min-width: 0 !important; }
html.se-modern-layout #pollresults .votes > :is(.numvotes,.percentvotes) {
    display: block !important; visibility: visible !important; width: auto !important;
    text-align: right !important; font: inherit !important; font-variant-numeric: tabular-nums !important; white-space: nowrap;
    height: auto !important; overflow: visible !important; justify-self: stretch !important;
}
html.se-modern-layout #pollresults .votes > .numvotes { grid-column: 2 !important; }
html.se-modern-layout #pollresults .votes > .percentvotes { grid-column: 3 !important; }

/* Native unvoted poll: remove legacy column offsets without changing voting. */
html.se-modern-layout #pollinfo:has(form.block #polloptions) {
    box-sizing: border-box !important; padding: 0 !important;
    width: 100% !important; max-width: 100% !important; min-width: 0 !important;
    margin-top: var(--se-ds-space-lg) !important;
    margin-left: 0 !important; margin-right: 0 !important;
    border-radius: var(--se-ds-radius-square) !important;
}
html.se-modern-layout form.block[action*="poll.php?do=pollvote"]:has(#polloptions),
html.se-modern-layout form.block[action*="poll.php?do=pollvote"]:has(#polloptions) > :is(.blockhead,.blockbody,.blockfoot) {
    box-sizing: border-box !important; width: 100% !important;
    max-width: 100% !important; min-width: 0 !important;
    margin: 0 !important; float: none !important; clear: both !important;
    position: relative !important; inset: auto !important;
    border-radius: var(--se-ds-radius-square) !important;
    box-shadow: none !important; background-image: none !important;
}
html.se-modern-layout form.block[action*="poll.php?do=pollvote"]:has(#polloptions) { padding: 0 !important; background: var(--se-flat-panel) !important; }
html.se-modern-layout form.block[action*="poll.php?do=pollvote"]:has(#polloptions) > .blockhead {
    display: block !important;
    height: auto !important; min-height: 0 !important; max-height: none !important;
    overflow: visible !important;
    padding: 5px 10px !important;
    background: var(--se-flat-blue) !important; color: var(--se-flat-white) !important;
}
html.se-modern-layout form.block[action*="poll.php?do=pollvote"]:has(#polloptions) > .blockhead :is(h2,.polltitle) {
    margin: 0 !important; padding: 0 !important; color: inherit !important;
    font-family: inherit !important; font-size: var(--se-ds-font-compact) !important;
    font-weight: 700 !important; line-height: var(--se-ds-line-compact) !important;
    height: auto !important; min-height: 0 !important; max-height: none !important;
    position: static !important; float: none !important;
    overflow: visible !important; white-space: normal !important;
}
html.se-modern-layout form.block[action*="poll.php?do=pollvote"]:has(#polloptions) > .blockhead > h2 {
    display: block !important; width: auto !important;
}
html.se-modern-layout form.block[action*="poll.php?do=pollvote"]:has(#polloptions) > .blockbody { padding: var(--se-ds-space-lg) !important; border: 0 !important; }
html.se-modern-layout form.block[action*="poll.php?do=pollvote"]:has(#polloptions) .pollsubhead,
html.se-modern-layout form.block[action*="poll.php?do=pollvote"]:has(#polloptions) #polloptions {
    box-sizing: border-box !important; width: auto !important; margin: 0 !important;
    padding: 0 !important; float: none !important; clear: both !important;
    font-family: inherit !important; font-size: var(--se-ds-font-field) !important;
    line-height: 1.4 !important; font-weight: 400 !important;
}
html.se-modern-layout form.block[action*="poll.php?do=pollvote"]:has(#polloptions) #polloptions > ul.checkradio {
    display: flex !important; flex-direction: column; gap: var(--se-ds-space-xs);
    margin: var(--se-ds-space-md) 0 0 !important; padding: 0 !important;
    width: auto !important; float: none !important; list-style: none;
}
html.se-modern-layout form.block[action*="poll.php?do=pollvote"]:has(#polloptions) #polloptions > ul > li { width: auto !important; float: none !important; margin: 0 !important; padding: 0 !important; }
html.se-modern-layout form.block[action*="poll.php?do=pollvote"]:has(#polloptions) #polloptions label { display: inline-flex !important; align-items: center; gap: 4px; font: inherit !important; }
html.se-modern-layout form.block[action*="poll.php?do=pollvote"]:has(#polloptions) > .blockfoot { padding: 0 var(--se-ds-space-lg) var(--se-ds-space-lg) !important; border: 0 !important; background: transparent !important; }
html.se-modern-layout form.block[action*="poll.php?do=pollvote"]:has(#polloptions) > .blockfoot > .group { display: flex !important; flex-wrap: wrap; align-items: center; gap: var(--se-ds-space-sm); float: none !important; margin: 0 !important; padding: 0 !important; width: auto !important; }
html.se-modern-layout form.block[action*="poll.php?do=pollvote"]:has(#polloptions) > .blockfoot :is(input.button,a.textcontrol) { box-sizing: border-box !important; margin: 0 !important; padding: var(--se-ds-padding-secondary) !important; font-family: inherit !important; font-size: var(--se-ds-font-field) !important; font-weight: 700 !important; line-height: var(--se-ds-line-control) !important; height: auto !important; }
html.se-modern-layout form.block[action*="poll.php?do=pollvote"]:has(#polloptions) > .blockfoot a.textcontrol { display: inline-block !important; background: var(--se-flat-panel) !important; color: var(--se-flat-text) !important; border: 1px solid var(--se-flat-border) !important; border-radius: var(--se-ds-radius-control) !important; box-shadow: none !important; text-shadow: none !important; text-decoration: none !important; }
html.se-modern-layout form.block[action*="poll.php?do=pollvote"]:has(#polloptions) > .blockfoot a.textcontrol:hover { background: var(--se-flat-muted) !important; }
html.se-modern-layout form.block[action*="poll.php?do=pollvote"]:has(#polloptions) > .blockfoot a.textcontrol:focus-visible { outline: 2px solid var(--se-flat-link); outline-offset: 1px; }

/* Pagination: preserve native geometry and dropdown/arrow images. */
html.se-modern-layout :is(.threadpagenav, .threadpagestats, #threadpagestats, form.pagination, .pagenav) {
    background: transparent !important;
    box-shadow: none !important;
    text-shadow: none !important;
}
html.se-modern-layout form.pagination > span:not(.separator) {
    background: transparent !important;
    box-shadow: none !important;
}
html.se-modern-layout form.pagination > span:not(.separator) > a {
    background-color: var(--se-flat-panel) !important;
    color: var(--se-flat-link) !important;
    border-color: var(--se-flat-border) !important;
    border-radius: var(--se-ds-radius-small) !important;
    box-shadow: none !important;
    text-shadow: none !important;
}
html.se-modern-layout form.pagination > span:not(.separator) > a:not(.popupctrl) {
    background-image: none !important;
}
html.se-modern-layout form.pagination > span:not(.selected):not(.separator) > a:hover {
    background-color: var(--se-flat-muted) !important;
}
html.se-modern-layout form.pagination > span.selected:not(.separator) > a,
html.se-modern-layout form.pagination > span.selected:not(.separator) > a:hover {
    background: var(--se-flat-primary) !important;
    color: var(--se-flat-white) !important;
    border-color: var(--se-flat-primary) !important;
    font-weight: bold;
}

/* Compact full-page pagination; leave inline thread page links alone. */
html.se-modern-layout form.pagination,
html.se-modern-layout :is(.threadpagestats, #threadpagestats, .threadpagenav, .pagenav) {
    font-family: inherit !important;
    font-size: var(--se-ds-font-field) !important;
    line-height: var(--se-ds-line-pagination) !important;
}
/* Normalise the outer page wrappers as well as their links. */
html.se-modern-layout form.pagination > span {
    display: inline-flex !important;
    align-items: center !important;
    vertical-align: middle !important;
    float: none !important;
    position: static !important;
    margin: 0 2px 0 0 !important;
    padding: 0 !important;
    border: 0 !important;
    line-height: var(--se-ds-line-pagination) !important;
    font-size: inherit !important;
}
html.se-modern-layout form.pagination > span:not(.separator) > a {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    box-sizing: border-box !important;
    height: calc(1.3em + 6px) !important;
    padding-inline: 5px !important;
    font-size: var(--se-ds-font-field) !important;
    min-height: 0 !important;
    line-height: var(--se-ds-line-pagination) !important;
    font-size: inherit !important;
    margin: 0 !important;
    padding-top: 2px !important;
    padding-bottom: 2px !important;
    float: none !important;
    position: relative !important;
    top: auto !important;
    bottom: auto !important;
    vertical-align: middle !important;
    white-space: nowrap;
}
html.se-modern-layout form.pagination > span:not(.separator) > a > img {
    display: block !important;
    position: static !important;
    float: none !important;
    margin: 0 !important;
    padding: 0 !important;
    flex: none;
}
html.se-modern-layout.se-modern-icons form.pagination > span:not(.separator) > a > img {
    width: 1em !important;
    height: 1em !important;
    max-width: 1em !important;
    max-height: 1em !important;
}
html.se-modern-layout form.pagination > span.first_last > a {
    gap: 3px;
}

html.se-modern-layout form.pagination > span > a.popupctrl { padding-inline-start: 16px !important; }
/* Verified native search and jump-to-page popup variants. Preserve native open/close state. */
html.se-modern-layout .popupbody:has(> #popupsearch):has(input.searchbox[name="q"]),
html.se-modern-layout form.pagination > .popupbody:has(> .jumptopage) {
    box-sizing: border-box !important; min-width: 0 !important;
    max-width: calc(100vw - 24px) !important;
    background: var(--se-flat-panel) !important; color: var(--se-flat-text) !important;
    border: 1px solid var(--se-flat-border) !important; border-radius: 0 !important;
    padding: var(--se-ds-space-md) !important; box-shadow: none !important;
    font-family: inherit !important; font-size: var(--se-ds-font-field) !important;
}
html.se-modern-layout .popupbody:has(> #popupsearch):has(input.searchbox[name="q"]) { width: 280px !important; }
html.se-modern-layout .popupbody:has(> #popupsearch):has(input.searchbox[name="q"]) > li,
html.se-modern-layout form.pagination > .popupbody:has(> .jumptopage) > .jumptopage {
    box-sizing: border-box !important; width: auto !important; min-width: 0 !important;
    margin: 0 !important; padding: 0 !important; float: none !important;
    background: transparent !important; border: 0 !important; list-style: none !important;
    display: flex !important; align-items: center; gap: var(--se-ds-space-sm);
}
html.se-modern-layout .popupbody:has(> #popupsearch):has(input.searchbox[name="q"]) > li:first-child input.searchbox { flex: 1 1 0; width: 0 !important; min-width: 0 !important; }
html.se-modern-layout .popupbody:has(> #popupsearch):has(input.searchbox[name="q"]) > #popupsearch { align-items: flex-start; justify-content: space-between; flex-wrap: wrap; margin-top: var(--se-ds-space-md) !important; }
html.se-modern-layout .popupbody:has(> #popupsearch):has(input.searchbox[name="q"]) #popupsearch > :is(.submitoptions,.advancedsearchlink) { float: none !important; width: auto !important; margin: 0 !important; padding: 0 !important; position: static !important; }
html.se-modern-layout .popupbody:has(> #popupsearch):has(input.searchbox[name="q"]) .submitoptions { display: flex !important; flex-direction: column; gap: var(--se-ds-space-xs); }
html.se-modern-layout .popupbody:has(> #popupsearch):has(input.searchbox[name="q"]) .submitoptions label { display: flex !important; align-items: center; gap: 4px; white-space: normal !important; font: inherit !important; }
html.se-modern-layout .popupbody:has(> #popupsearch):has(input.searchbox[name="q"]) .advancedsearchlink a { color: var(--se-flat-link) !important; font: inherit !important; }
html.se-modern-layout form.pagination > .popupbody:has(> .jumptopage) { width: max-content !important; }
html.se-modern-layout form.pagination > .popupbody:has(> .jumptopage) > .jumptopage { flex-wrap: wrap; justify-content: flex-start; }
html.se-modern-layout form.pagination > .popupbody:has(> .jumptopage) .jumptopage label { display: flex !important; align-items: center; gap: 4px; font: inherit !important; width: auto !important; float: none !important; }
html.se-modern-layout form.pagination > .popupbody:has(> .jumptopage) input[name="page"] { width: 48px !important; }
html.se-modern-layout .popupbody:has(> #popupsearch):has(input.searchbox[name="q"]) input.searchbox,
html.se-modern-layout form.pagination > .popupbody:has(> .jumptopage) input[name="page"] { box-sizing: border-box !important; height: auto !important; padding: 5px 6px !important; border: 1px solid var(--se-flat-border) !important; border-radius: var(--se-ds-radius-control) !important; background: var(--se-flat-panel) !important; color: var(--se-flat-text) !important; font: inherit !important; }
html.se-modern-layout .popupbody:has(> #popupsearch):has(input.searchbox[name="q"]) input.button,
html.se-modern-layout form.pagination > .popupbody:has(> .jumptopage) input.button { flex: none; margin: 0 !important; width: auto !important; float: none !important; padding: 5px 8px !important; font-size: var(--se-ds-font-field) !important; }
/* Compact jump-to-page popup; keep the native anchor and submission. */
html.se-modern-layout form.pagination > .popupbody:has(> .jumptopage) {
    padding: var(--se-ds-space-xs) var(--se-ds-space-sm) !important;
}
html.se-modern-layout form.pagination > .popupbody:has(> .jumptopage) > .jumptopage {
    gap: var(--se-ds-space-sm); min-height: 0 !important; height: auto !important;
}
html.se-modern-layout form.pagination > .popupbody:has(> .jumptopage) .jumptopage label {
    margin: 0 !important; padding: 0 !important;
}
html.se-modern-layout form.pagination > .popupbody:has(> .jumptopage) input[name="page"] {
    width: 40px !important; margin: 0 !important; min-height: 0 !important;
    padding: 3px 4px !important; line-height: var(--se-ds-line-pagination) !important;
}
html.se-modern-layout form.pagination > .popupbody:has(> .jumptopage) input.button {
    min-height: 0 !important; height: auto !important;
    padding: 3px 7px !important; line-height: var(--se-ds-line-pagination) !important;
}
/* Footer metadata sits on the forum's dark outer background. */
html.se-modern-layout :is(#footer_time, #footer_copyright, #footer_morecopyright) {
    background: transparent !important;
    color: #d3dce5 !important;
    text-shadow: none !important;
    box-shadow: none !important;
}
html.se-modern-layout :is(#footer_time, #footer_copyright, #footer_morecopyright) :is(a, span, strong) {
    color: inherit !important;
}
html.se-modern-layout :is(#footer_time, #footer_copyright, #footer_morecopyright) a {
    text-decoration: underline;
}
html.se-modern-layout[data-darkreader-scheme="dark"] :is(#footer_time, #footer_copyright, #footer_morecopyright) {
    color: #c1ccd7 !important;
}

/* Forum listing footer panels: preserve native column widths and collapse controls. */
html.se-modern-layout :is(#forum_info, #forum_options, #forum_icon_legend, #posting_rules) {
    background-image: none !important;
    box-shadow: none !important;
}
html.se-modern-layout :is(#forum_info, #forum_options, #forum_icon_legend, #posting_rules):is(.blockbody, .blockrow),
html.se-modern-layout :is(#forum_info, #forum_options, #forum_icon_legend, #posting_rules) > .blockbody {
    box-sizing: border-box;
    background-color: var(--se-flat-panel) !important;
    border-color: var(--se-flat-border) !important;
    padding: 10px 12px !important;
}
html.se-modern-layout .collapse:has(> :is(#collapse_forum_info, #collapse_forum_options, #collapse_forum_icon_legend, #collapse_posting_rules)) > h4.blockhead {
    padding: 6px 12px !important;
    box-sizing: border-box;
    border-radius: var(--se-ds-radius-square) !important;
}
html.se-modern-layout .collapse:has(> :is(#collapse_forum_info, #collapse_forum_options, #collapse_forum_icon_legend, #collapse_posting_rules)) {
    border-radius: var(--se-ds-radius-square) !important;
}
html.se-modern-layout #forum_options :is(select, input[type="radio"]) {
    vertical-align: middle;
}
html.se-modern-layout #forum_options input[type="radio"] {
    accent-color: var(--se-flat-primary);
}
html.se-modern-layout #forum_options :is(input[type="submit"], button[type="submit"]) {
    background: var(--se-flat-primary) !important;
    color: var(--se-flat-white) !important;
    border: var(--se-ds-border-width) solid var(--se-flat-primary) !important;
    border-radius: var(--se-ds-radius-control) !important;
    padding: 4px 10px !important;
    box-shadow: none !important;
    text-shadow: none !important;
}
html.se-modern-layout #forum_options :is(input[type="submit"], button[type="submit"]):hover {
    background-color: var(--se-flat-blue) !important;
}
html.se-modern-layout #forum_icon_legend img {
    vertical-align: middle;
    margin-right: 4px;
}
html.se-modern-layout #forum_icon_legend li {
    line-height: 1.5;
}
html.se-modern-layout #footer.floatcontainer.footer {
    display: flex !important;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 8px 12px;
    box-sizing: border-box;
    padding: 6px 10px !important;
}
html.se-modern-layout #footer::after,
html.se-modern-layout #footer::before {
    display: none !important;
}
html.se-modern-layout #footer > :is(#footer_select, #footer_links) {
    float: none !important;
    margin: 0 !important;
    padding: 0 !important;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--se-ds-space-sm);
}
html.se-modern-layout #footer > #footer_links {
    margin-left: auto !important;
    gap: var(--se-ds-space-xl);
}
html.se-modern-layout #footer_links > li {
    float: none !important;
    margin: 0 !important;
    padding: 0 !important;
}
html.se-modern-layout #footer_links a {
    color: var(--se-flat-white) !important;
    text-shadow: none !important;
}
html.se-modern-layout #footer_select select {
    margin: 0 !important;
    max-width: 100%;
}
/* An empty style chooser cannot offer a useful action. */
html.se-modern-layout #footer_select select[name="styleid"]:not(:has(option)) {
    display: none !important;
}

/* Front-page chrome: preserve the forum geometry and native links. */
html.se-modern-layout.se-forum-frontpage :is(.blockhead, .forumhead, .threadlisthead, .wgo_block, #wgo, .forumrow, .forumbit_post, .forumbit_nopost) {
    border-radius: var(--se-ds-radius-square) !important;
}
/* The front-page statistics headings use blue surfaces, so their modern
   monochrome icons need the same light contrast as the heading text. */
html.se-modern-layout.se-modern-icons.se-forum-frontpage :is(.blockhead, .blocksubhead) img:is([src$="/users_online.png"], [src$="/birthday.png"], [src$="/forum_stats.png"], [src$="/legend.png"], [src*="/collapse_"]) {
    filter: brightness(0) invert(1) !important;
}
/* Keep the front-page statistics typography subordinate to the forum list.
   Do not set font-family: browser and Dark Reader font choices remain intact. */
html.se-modern-layout.se-forum-frontpage #wgo {
    font-size: var(--se-ds-font-compact) !important;
    line-height: var(--se-ds-line-compact) !important;
}
html.se-modern-layout.se-forum-frontpage #wgo :is(.blockhead, .blocksubhead) {
    font-size: var(--se-ds-font-compact) !important;
    font-weight: 700 !important;
    line-height: normal !important;
}
html.se-modern-layout.se-forum-frontpage #wgo .wgo_subblock :is(p, ol, ul, li, dl, dt, dd, a, span) {
    font-size: var(--se-ds-font-compact) !important;
    line-height: var(--se-ds-line-compact) !important;
}
/* Give the front-page statistics content breathing room below each heading.
   Keep native horizontal spacing and all forum/thread panels unchanged. */
html.se-modern-layout.se-forum-frontpage :is(#wgo, .wgo_block) :is(.blockhead, .blocksubhead) + :not(.blockhead):not(.blocksubhead):not(.wgo_block) {
    padding-top: 8px !important;
    padding-bottom: 8px !important;
}
/* Mark-all-read is a text link, not a navigation bar or filled button. */
html.se-modern-layout.se-forum-frontpage :is(.navlinks, #markforumsread, #markforums):has(a[href*="do=markread"]),
html.se-modern-layout.se-forum-frontpage :is(#markforumsread, #markforums) {
    background: transparent !important;
    border-color: transparent !important;
    box-shadow: none !important;
    border-radius: var(--se-ds-radius-square) !important;
}
html.se-modern-layout.se-forum-frontpage a[href*="do=markread"] {
    background: transparent !important;
    color: var(--se-flat-link) !important;
    text-shadow: none !important;
    box-shadow: none !important;
}
html.se-modern-layout.se-forum-frontpage a[href*="do=markread"]:hover {
    text-decoration: underline;
}

/* Flatten the remaining navigation chrome, not the search button or
   dropdown indicators (which may themselves use background images). */
html.se-modern-layout :is(.above_body, #toplinks, .toplinks, #globalsearch, .globalsearch, #navbar .navtabs, .navbar .navtabs) {
    background-image: none !important;
    background-color: var(--se-flat-nav) !important;
    box-shadow: none !important;
    text-shadow: none !important;
}
html.se-modern-layout :is(#navtabs, .navtabs) > li {
    background-image: none !important;
    box-shadow: none !important;
}
/* Keep the search field and magnifier, remove the surrounding legacy frame. */
html.se-modern-layout :is(#globalsearch, .globalsearch),
html.se-modern-layout :is(#globalsearch, .globalsearch) :is(form, .textboxcontainer, .searchbutton, .searchbuttoncontainer, .buttoncontainer),
html.se-modern-layout :is(#globalsearch, .globalsearch) input[type="image"] {
    border-color: transparent !important;
    box-shadow: none !important;
    outline: none;
}
html.se-modern-layout :is(#globalsearch, .globalsearch) input[type="image"]:focus-visible {
    outline: 2px solid var(--se-flat-white);
    outline-offset: 2px;
}
/* Native search chrome also lives on the nested spans, not just their wrappers. */
html.se-modern-layout #navbar_search > :is(.textboxcontainer, .buttoncontainer),
html.se-modern-layout #navbar_search > :is(.textboxcontainer, .buttoncontainer) > span {
    border-color: transparent !important;
    box-shadow: none !important;
}
/* Hide the legacy horizontal rule beneath the primary navigation tabs.
   Retain border dimensions and individual tab borders to avoid layout shifts. */
html.se-modern-layout #navtabs > ul.floatcontainer {
    border-top-color: transparent !important;
    top: 36px !important;
}
/* Consistent hover/focus treatment for secondary navigation only. */
html.se-modern-layout #navtabs > li > ul > li > a,
html.se-modern-layout #navtabs > ul.floatcontainer > li > a {
    border-radius: var(--se-ds-radius-control) !important;
}
html.se-modern-layout #navtabs > li > ul > li > a:is(:hover,:focus-visible),
html.se-modern-layout #navtabs > ul.floatcontainer > li > a:is(:hover,:focus-visible) {
    background-color: var(--se-flat-tab) !important;
    box-shadow: inset 0 0 0 1px var(--se-flat-border) !important;
    text-decoration: none !important;
    color: var(--se-flat-white) !important;
}
html.se-modern-layout .forumrow .forumdescription + .subforums {
    margin-top: var(--se-ds-space-xs) !important;
}
/* Reserve the extra space for the absolutely positioned shortcut row. */
html.se-modern-layout #navbar {
    padding-bottom: 10px !important;
}
/* Forum/thread tools: limit overrides to toolbar surfaces, leaving the
   actual popup links and their indicators intact. */
html.se-modern-layout :is(#forumtoolbar, .forumtoolbar, #threadtoolbar, .threadtoolbar, .threadlistcontrols, .thread_controls, .threadcontrols, .forumcontrols, .forumdisplay .forumtools, #threadlist .threadlisthead + .threadlisthead, .threadlist .threadlisthead + .threadlisthead) {
    background-image: none !important;
    background-color: var(--se-flat-muted) !important;
    border-color: var(--se-flat-border) !important;
    box-shadow: none !important;
    text-shadow: none !important;
}


/* Sidebar widgets: use the same flat surfaces as the forum sections.
   Keep native dimensions, visibility, collapse links and toggle intact. */
html.se-modern-layout #sidebar_container #sidebar,
html.se-modern-layout #sidebar_container #sidebar > li > .block,
html.se-modern-layout #sidebar_container #sidebar .widget_content.blockbody,
html.se-modern-layout #sidebar_container #sidebar .widget_content > .blockrow {
    border-radius: var(--se-ds-radius-square) !important;
    box-shadow: none !important;
    background-image: none !important;
    background-color: var(--se-flat-panel) !important;
    border-color: var(--se-flat-border) !important;
}
html.se-modern-layout #sidebar_container #sidebar > li > .underblock {
    background-image: none !important;
    box-shadow: none !important;
}
html.se-modern-layout #sidebar_container #sidebar .block > .blocksubhead {
    border-radius: var(--se-ds-radius-square) !important;
    background-image: none !important;
    background-color: var(--se-flat-blue) !important;
    border-color: var(--se-flat-blue) !important;
    color: var(--se-flat-white) !important;
    box-shadow: none !important;
    text-shadow: none !important;
}
html.se-modern-layout #sidebar_container #sidebar .blocksubhead .blocktitle {
    color: var(--se-flat-white) !important;
    text-shadow: none !important;
}
html.se-modern-layout.se-modern-icons #sidebar_container #sidebar .blocksubhead img:is([src$="/widget-comment.png"], [src*="/collapse_"]) {
    filter: brightness(0) invert(1) !important;
}

/* Member profile foundation: native sidebar widgets use the shared panel palette.
   Scoped to the captured member.php structure; no DOM or event changes. */
html.se-modern-layout #member_content > #sidebar_container.profile_widgets {
    background: transparent !important; border: 0 !important;
    border-radius: var(--se-ds-radius-square) !important; box-shadow: none !important;
    padding: 0 !important; box-sizing: border-box !important;
}
html.se-modern-layout #member_content #sidebar_container > .block {
    background: var(--se-flat-panel) !important;
    border: var(--se-ds-border-width) solid var(--se-flat-border) !important;
    border-radius: var(--se-ds-radius-square) !important; box-shadow: none !important;
    margin: 0 0 var(--se-ds-space-md) !important; padding: 0 !important;
    box-sizing: border-box !important;
}
html.se-modern-layout #member_content #sidebar_container > .underblock {
    display: none !important;
}
html.se-modern-layout #member_content #sidebar_container :is(.block > .blocksubhead, .block > div > .blocksubhead, .mini_stats > .userinfo > .blocksubhead) {
    background: var(--se-flat-blue) !important; color: var(--se-flat-white) !important;
    border: 0 !important; border-radius: var(--se-ds-radius-square) !important;
    box-shadow: none !important; text-shadow: none !important;
    margin: 0 !important; padding: var(--se-ds-padding-panel-header) !important;
    font-family: inherit !important; font-size: var(--se-ds-font-compact) !important;
    line-height: 1.4 !important; overflow-wrap: anywhere;
    height: auto !important; min-height: 0 !important;
}
html.se-modern-layout #member_content #sidebar_container .blocksubhead a {
    color: inherit !important; text-shadow: none !important;
}
html.se-modern-layout #member_content #sidebar_container :is(.moduleinactive_bg, .userprof_content, .member_blockrow, .mini_stats > .userinfo) {
    background: var(--se-flat-panel) !important; color: var(--se-flat-text) !important;
    border-radius: var(--se-ds-radius-square) !important;
    box-shadow: none !important; text-shadow: none !important;
}
html.se-modern-layout #member_content #sidebar_container :is(.blockbody, .mini_stats > .userinfo) {
    padding: 0 !important; margin: 0 !important; border: 0 !important;
}
html.se-modern-layout #member_content #sidebar_container :is(.member_blockrow, #userinfoblock) {
    padding: var(--se-ds-space-lg) !important; margin: 0 !important; border: 0 !important;
    font-family: inherit !important; font-size: var(--se-ds-font-field) !important; line-height: 1.4 !important;
    overflow-wrap: anywhere; box-sizing: border-box !important;
}
html.se-modern-layout #member_content #sidebar_container #userinfo .member_username {
    font-size: var(--se-ds-font-compact) !important; font-weight: 700 !important;
}
html.se-modern-layout #member_content #sidebar_container #userinfo .usertitle {
    font-size: var(--se-ds-font-field) !important; font-weight: normal !important; color: inherit !important;
}
html.se-modern-layout #member_content #sidebar_container #userinfoblock > a.avatar {
    display: block !important; float: none !important; width: auto !important;
    margin: 0 0 var(--se-ds-space-md) !important; text-align: center !important;
}
html.se-modern-layout #member_content #sidebar_container #userinfoblock .avatarcontainer,
html.se-modern-layout #member_content #sidebar_container #userinfoblock .avatarcontainer > img {
    background: transparent !important; padding: 0 !important; border: 0 !important;
    border-radius: 0 !important; box-shadow: none !important; max-width: 100% !important;
    height: auto !important;
}
html.se-modern-layout #member_content #sidebar_container #usermenu {
    margin: 0 !important; padding: 0 !important; float: none !important; width: auto !important;
}
html.se-modern-layout #member_content #sidebar_container #usermenu > li {
    padding: var(--se-ds-space-xs) 0 !important; margin: 0 !important;
}
html.se-modern-layout #member_content #sidebar_container #view-stats_mini dl.stats {
    display: grid !important; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
    gap: var(--se-ds-space-sm); align-items: start;
    width: auto !important; margin: 0 0 var(--se-ds-space-sm) !important; padding: 0 !important;
}
html.se-modern-layout #member_content #sidebar_container #view-stats_mini dl.stats > :is(dt,dd) {
    float: none !important; position: static !important; width: auto !important;
    min-width: 0 !important; margin: 0 !important; padding: 0 !important;
    font-family: inherit !important; font-size: var(--se-ds-font-field) !important; line-height: 1.4 !important;
    text-align: left !important; white-space: normal !important; overflow-wrap: anywhere;
}
html.se-modern-layout #member_content #sidebar_container #view-stats_mini dl.stats > dt { font-weight: 700 !important; }
html.se-modern-layout #member_content #sidebar_container #view-stats_mini dl.stats > dd > img { max-width: 100% !important; height: auto !important; }

/* Profile sidebar typography: native descendants can set their own font metrics. */
html.se-modern-layout #member_content #sidebar_container :is(#usermenu a, .member_blockrow a, .member_blockrow .meta, .member_blockrow .totalvisits, .member_blockrow li, .member_blockrow h6, .member_blockrow strong) {
    font-family: inherit !important; font-size: var(--se-ds-font-field) !important; line-height: 1.4 !important;
}
html.se-modern-layout #member_content #sidebar_container #userinfo .member_username > strong {
    font-size: inherit !important; font-family: inherit !important;
}
html.se-modern-layout #member_content #sidebar_container #userinfoblock > a.avatar,
html.se-modern-layout #member_content #sidebar_container #userinfoblock > a.avatar :is(span.avatarcontainer,img) {
    border: 0 !important; outline: 0 !important; box-shadow: none !important; background: transparent !important; padding: 0 !important;
}
html.se-modern-layout #member_content #sidebar_container #view-stats_mini dl.stats > dt {
    overflow-wrap: normal; word-break: normal;
}
/* Native profile tab geometry: definition lists rather than list-item tabs.
   Use the same design tokens and native selection classes; no event changes. */
html.se-modern-layout #member_content :is(#profile_tabs,#tab_container,#activity_tab_container,#activity_tab_container > div) {
    float: none !important; width: auto !important; height: auto !important; min-height: 0 !important;
    margin: 0 !important; padding: 0 !important; border: 0 !important;
    background: transparent !important; box-shadow: none !important;
}
html.se-modern-layout #member_content #profile_tabs .memberprofiletabunder { display: none !important; }
html.se-modern-layout #member_content :is(#profile_tabs dl.tabslight,#activity_tab_container dl.as-tabs) {
    display: flex !important; flex-wrap: wrap; align-items: stretch; gap: 0;
    float: none !important; width: auto !important; height: auto !important; min-height: 0 !important;
    margin: 0 !important; padding: 0 !important; border: 0 !important;
    background: transparent !important; box-shadow: none !important;
}
html.se-modern-layout #member_content :is(#profile_tabs dl.tabslight,#activity_tab_container dl.as-tabs) > dt { display: none !important; }
html.se-modern-layout #member_content :is(#profile_tabs dl.tabslight,#activity_tab_container dl.as-tabs) > dd {
    display: flex !important; float: none !important; position: static !important;
    width: auto !important; height: auto !important; margin: 0 !important; padding: 0 !important;
    border: 0 !important; border-radius: 0 !important; background: transparent !important; box-shadow: none !important;
}
html.se-modern-layout #member_content #activity_tab_container dl.as-tabs > dd > div {
    display: flex !important; margin: 0 !important; padding: 0 !important; border: 0 !important; background: transparent !important;
}
html.se-modern-layout #member_content :is(#profile_tabs dl.tabslight > dd > a,#activity_tab_container dl.as-tabs > dd > div > a) {
    display: flex !important; align-items: center; gap: var(--se-ds-space-xs);
    position: static !important; float: none !important; height: auto !important; width: auto !important;
    margin: 0 !important; padding: var(--se-ds-padding-secondary) !important; line-height: var(--se-ds-line-control) !important;
    font-family: inherit !important; font-weight: 400 !important; font-size: var(--se-ds-font-compact) !important;
    color: var(--se-flat-text) !important; background: var(--se-flat-muted) !important;
    border: 1px solid var(--se-flat-border) !important; border-radius: 0 !important; box-shadow: none !important; text-shadow: none !important;
}
html.se-modern-layout #member_content #activity_tab_container dl.as-tabs > dd > div > a { font-size: var(--se-ds-font-field) !important; }
html.se-modern-layout #member_content :is(#profile_tabs dl.tabslight > dd.userprof_module > a,#activity_tab_container dl.as-tabs > dd.selected > div > a) {
    background: var(--se-flat-blue) !important; color: var(--se-flat-white) !important; border-color: var(--se-flat-blue) !important;
}
html.se-modern-layout #member_content :is(#profile_tabs dl.tabslight > dd > a,#activity_tab_container dl.as-tabs > dd > div > a):hover { text-decoration: underline !important; }
/* Primary section navigation and subordinate activity toolbar. */
html.se-modern-layout #member_content #profile_tabs {
    border-bottom: 3px solid var(--se-flat-blue) !important;
}
html.se-modern-layout #member_content #profile_tabs dl.tabslight > dd > a {
    border: 0 !important; padding: var(--se-ds-padding-panel-header) !important;
}
html.se-modern-layout #member_content #activity_tab_container {
    margin: 0 0 var(--se-ds-space-md) !important;
    padding: var(--se-ds-space-xs) var(--se-ds-space-sm) !important;
    background: var(--se-flat-muted) !important;
}
html.se-modern-layout #member_content #activity_tab_container dl.as-tabs {
    gap: var(--se-ds-space-xs); align-items: center;
}
html.se-modern-layout #member_content #activity_tab_container dl.as-tabs > dd > div > a {
    border: 0 !important; background: transparent !important; color: var(--se-flat-link) !important;
}
html.se-modern-layout #member_content #activity_tab_container dl.as-tabs > dd.selected > div > a {
    background: var(--se-flat-border) !important; color: var(--se-flat-text) !important; font-weight: 700 !important;
}
html.se-modern-layout #member_content #profile_tabs a:focus-visible,
html.se-modern-layout #member_content #activity_tab_container a:focus-visible {
    outline: 2px solid var(--se-flat-link) !important; outline-offset: -2px;
}

/* Profile detail views: same panel palette and typography as the sidebar.
   Do not set display on native tab sections or replace editable field nodes. */
html.se-modern-layout #member_content #activity_tab_container {
    display: block !important; position: relative !important; float: none !important;
    width: 100% !important; max-width: 100% !important;
    border: 0 !important; box-sizing: border-box !important; border-radius: 0 !important;
    padding: 0 !important; overflow: visible !important;
}
html.se-modern-layout #member_content #activity_tab_container dl.as-tabs {
    width: 100% !important; box-sizing: border-box !important;
    border: var(--se-ds-border-width) solid var(--se-flat-border) !important;
    padding: var(--se-ds-space-xs) var(--se-ds-space-sm) !important;
    background: var(--se-flat-muted) !important;
}
html.se-modern-layout #member_content :is(#view-aboutme,#view-friends-content) {
    font-family: inherit !important; font-size: var(--se-ds-font-compact) !important;
    line-height: 1.4 !important; color: var(--se-flat-text) !important;
}
html.se-modern-layout #member_content :is(#view-aboutme,#view-friends-content) > a.floatright {
    float: none !important; display: block !important; text-align: right;
    margin: var(--se-ds-space-md) 0 !important; font-size: var(--se-ds-font-field) !important;
    overflow-wrap: anywhere;
}
html.se-modern-layout #member_content #view-aboutme .blocksubhead.subsectionhead,
html.se-modern-layout #member_content #view-friends-content h3.subsectionhead {
    background: var(--se-flat-blue) !important; color: var(--se-flat-white) !important;
    border: var(--se-ds-border-width) solid var(--se-flat-border) !important;
    border-radius: 0 !important; box-shadow: none !important; text-shadow: none !important;
    margin: var(--se-ds-space-md) 0 0 !important; padding: var(--se-ds-padding-panel-header) !important;
    height: auto !important; min-height: 0 !important; font-family: inherit !important;
    font-size: var(--se-ds-font-compact) !important; line-height: 1.4 !important; font-weight: 700 !important;
    box-sizing: border-box !important;
}
html.se-modern-layout #member_content #view-aboutme .blocksubhead.subsectionhead > :is(h4,.subsectiontitle) {
    float: none !important; width: auto !important; margin: 0 !important; padding: 0 !important;
    font: inherit !important; color: inherit !important; background: transparent !important; border: 0 !important;
}
html.se-modern-layout #member_content #view-aboutme .blocksubhead.subsectionhead > br { display: none !important; }
html.se-modern-layout #member_content #view-aboutme .blockbody {
    background: var(--se-flat-panel) !important; color: var(--se-flat-text) !important;
    border: var(--se-ds-border-width) solid var(--se-flat-border) !important; border-top: 0 !important;
    border-radius: 0 !important; box-shadow: none !important; margin: 0 !important;
    padding: var(--se-ds-space-lg) !important; box-sizing: border-box !important;
    font: inherit !important; overflow-wrap: anywhere;
}
html.se-modern-layout #member_content #view-aboutme .subsection {
    margin-bottom: 0 !important; border-radius: 0 !important; box-shadow: none !important;
}
html.se-modern-layout #member_content #view-aboutme .underblock { display: none !important; }
html.se-modern-layout #member_content #view-aboutme .subsubsectionhead {
    font: inherit !important; font-weight: 700 !important; color: var(--se-flat-text) !important;
    background: transparent !important; border: 0 !important; border-bottom: var(--se-ds-border-width) solid var(--se-flat-border) !important; border-radius: 0 !important;
    box-shadow: none !important; margin: var(--se-ds-space-md) 0 var(--se-ds-space-xs) !important;
    padding: var(--se-ds-space-xs) var(--se-ds-space-sm) !important;
}
html.se-modern-layout #member_content #view-aboutme .blockbody > .subsubsectionhead:first-child { margin-top: 0 !important; }
html.se-modern-layout #member_content #view-aboutme .blockbody :is(dl.stats,dl:has(> dt.aboutme_left)) {
    display: grid !important; grid-template-columns: minmax(0, 38%) minmax(0, 1fr);
    align-items: start; gap: var(--se-ds-space-md); width: auto !important;
    margin: 0 !important; padding: var(--se-ds-space-xs) var(--se-ds-space-sm) !important;
    border: 0 !important; box-sizing: border-box !important;
}
html.se-modern-layout #member_content #view-aboutme .blockbody :is(dl.stats,dl:has(> dt.aboutme_left)) > :is(dt,dd) {
    float: none !important; position: static !important; width: auto !important; min-width: 0 !important;
    margin: 0 !important; padding: 0 !important; text-align: left !important;
    font-family: inherit !important; font-size: var(--se-ds-font-compact) !important;
    line-height: 1.4 !important; white-space: normal !important; overflow-wrap: anywhere;
}
html.se-modern-layout #member_content #view-aboutme .blockbody dt { font-weight: 700 !important; }
html.se-modern-layout #member_content #view-aboutme .blockbody dd { font-weight: 400 !important; }
html.se-modern-layout #member_content #view-aboutme .blockbody :is(dl.stats,dl:has(> dt.aboutme_left)) > dd a { font: inherit !important; }
html.se-modern-layout #member_content #view-aboutme dt.aboutme_left > a { margin-left: var(--se-ds-space-xs) !important; }
html.se-modern-layout #member_content #view-aboutme .blockbody ul.group {
    margin: var(--se-ds-space-xs) 0 !important; padding: 0 var(--se-ds-space-sm) !important;
    font: inherit !important;
}
html.se-modern-layout #member_content #view-friends-content ol.friends_list {
    display: grid !important; grid-template-columns: repeat(auto-fit,minmax(min(100%, 220px),1fr));
    gap: var(--se-ds-space-md); margin: 0 !important; padding: var(--se-ds-space-lg) !important;
    background: var(--se-flat-panel) !important; border: var(--se-ds-border-width) solid var(--se-flat-border) !important;
    border-top: 0 !important; box-shadow: none !important; border-radius: 0 !important;
    list-style: none !important; box-sizing: border-box !important;
}
html.se-modern-layout #member_content #view-friends-content ol.friends_list::before,
html.se-modern-layout #member_content #view-friends-content ol.friends_list::after { content: none !important; }
html.se-modern-layout #member_content #view-friends-content ol.friends_list > li {
    display: grid !important; grid-template-columns: 48px minmax(0,1fr); align-items: center;
    gap: var(--se-ds-space-md); float: none !important; width: auto !important; height: auto !important;
    min-height: 0 !important; margin: 0 !important; padding: var(--se-ds-space-md) !important;
    background: var(--se-flat-panel) !important; border: var(--se-ds-border-width) solid var(--se-flat-border) !important;
    border-radius: 0 !important; box-shadow: none !important; box-sizing: border-box !important;
}
html.se-modern-layout #member_content #view-friends-content .friends_list .friend_info {
    grid-column: 2; grid-row: 1; float: none !important; position: static !important; width: auto !important; min-width: 0 !important;
    margin: 0 !important; padding: 0 !important; overflow-wrap: anywhere;
}
html.se-modern-layout #member_content #view-friends-content .friend_info :is(h4,p,.presence,.breakfriendship) {
    font: inherit !important; margin: 0 0 var(--se-ds-space-xs) !important; padding: 0 !important;
    float: none !important; position: static !important; width: auto !important; height: auto !important;
}
html.se-modern-layout #member_content #view-friends-content .friend_info h4 { font-weight: 700 !important; }
html.se-modern-layout #member_content #view-friends-content .friend_info :is(.description,.presence,.breakfriendship a) { font-size: var(--se-ds-font-field) !important; }
html.se-modern-layout #member_content #view-friends-content .friends_list .image_friend_link {
    grid-column: 1; grid-row: 1; float: none !important; position: static !important; width: 48px !important; height: 48px !important;
    display: flex !important; align-items: center; justify-content: center;
    margin: 0 !important; padding: 0 !important; border: 0 !important; background: transparent !important;
    box-shadow: none !important; border-radius: 0 !important;
}
html.se-modern-layout #member_content #view-friends-content .image_friend_link img,
html.se-modern-layout #member_content #sidebar_container .friends_mini .image_friend_link img {
    width: 48px !important; height: 48px !important; object-fit: contain !important;
    border: 0 !important; padding: 0 !important; box-shadow: none !important; border-radius: 0 !important;
}
html.se-modern-layout #member_content #sidebar_container #user_avatar {
    width: 48px !important; height: 48px !important; object-fit: contain !important;
    border: 0 !important; padding: 0 !important; box-shadow: none !important; border-radius: 0 !important;
}
html.se-modern-layout #member_content #view-friends-content > div.userprof_title {
    font-size: var(--se-ds-font-field) !important; margin: var(--se-ds-space-md) 0 !important;
    color: var(--se-flat-text) !important; background: transparent !important;
}

/* Profile closure: compact sidebar actions and full-width native subsection panels. */
html.se-modern-layout #member_content #sidebar_container h5.blocksubhead {
    display: flow-root !important; font-weight: 700 !important;
    overflow-wrap: normal !important; word-break: normal !important;
}
html.se-modern-layout #member_content #sidebar_container h5.blocksubhead :is(.friends_total,.group_count) {
    display: inline !important; float: none !important; width: auto !important;
    margin: 0 !important; padding: 0 !important; font: inherit !important;
}
html.se-modern-layout #member_content #sidebar_container h5.blocksubhead > a.textcontrol {
    float: right !important; position: static !important; display: inline-flex !important;
    align-items: center; gap: var(--se-ds-space-xs); width: auto !important;
    height: auto !important; margin: 0 0 0 var(--se-ds-space-xs) !important; padding: 0 !important;
    font-family: inherit !important; font-size: var(--se-ds-font-field) !important;
    line-height: 1.53 !important; font-weight: 400 !important; white-space: nowrap;
    background: transparent !important; border: 0 !important; box-shadow: none !important;
}
html.se-modern-layout #member_content #sidebar_container h5.blocksubhead > a.textcontrol :is(span,strong) {
    font: inherit !important;
}
/* Preserve the shared inter-panel gap when the statistics parent heading is hidden. */
html.se-modern-layout #member_content #view-aboutme #view-stats:has(> .blockbody > h5.subsubsectionhead) {
    padding-top: var(--se-ds-space-md) !important;
}
/* Keep the native field and statistics nodes in place, including editor controls.
   Adjacent content rows form a single bordered body beneath each blue heading. */
html.se-modern-layout #member_content #view-aboutme :is(#view-stats > .blockbody, .subsection > .blockbody):has(> h5.subsubsectionhead) {
    background: transparent !important; border: 0 !important; padding: 0 !important;
}
html.se-modern-layout #member_content #view-aboutme #view-stats:has(> .blockbody > h5.subsubsectionhead) > .blocksubhead.subsectionhead {
    display: none !important;
}
html.se-modern-layout #member_content #view-aboutme .blockbody > h5.subsubsectionhead {
    display: block !important; float: none !important; width: auto !important;
    background: var(--se-flat-blue) !important; color: var(--se-flat-white) !important;
    border: var(--se-ds-border-width) solid var(--se-flat-border) !important;
    padding: var(--se-ds-padding-panel-header) !important;
    margin: var(--se-ds-space-md) 0 0 !important; font-size: var(--se-ds-font-compact) !important;
    line-height: 1.4 !important; box-sizing: border-box !important;
}
html.se-modern-layout #member_content #view-aboutme .blockbody:has(> h5.subsubsectionhead) > :is(dl,ul,p,div):not(.hidden) {
    background: var(--se-flat-panel) !important;
    border: var(--se-ds-border-width) solid var(--se-flat-border) !important;
    border-top: 0 !important; border-bottom: 0 !important;
    margin: 0 !important; padding: var(--se-ds-space-sm) var(--se-ds-space-lg) !important;
    box-sizing: border-box !important;
}
html.se-modern-layout #member_content #view-aboutme .blockbody:has(> h5.subsubsectionhead) > :is(dl,ul,p,div):not(.hidden):is(:has(+ h5.subsubsectionhead),:last-child) {
    border-bottom: var(--se-ds-border-width) solid var(--se-flat-border) !important;
}

/* Profile refinements: native inline editor, friend geometry and optional sidebar avatar. */
html.se-modern-layout #member_content #view-aboutme dd.aboutme_right :is(input:not([type]),input[type="text"],textarea,select) {
    box-sizing: border-box !important; max-width: 100% !important; height: auto !important;
    padding: var(--se-ds-space-xs) var(--se-ds-space-sm) !important;
    border: var(--se-ds-border-width) solid var(--se-flat-border) !important;
    border-radius: var(--se-ds-radius-control) !important; background: var(--se-flat-panel) !important;
    color: var(--se-flat-text) !important; font: inherit !important; box-shadow: none !important;
}
html.se-modern-layout #member_content #view-aboutme dd.aboutme_right :is(button,input[type="button"],input[type="submit"],input[type="reset"],a.button,a.textcontrol) {
    display: inline-block !important; box-sizing: border-box !important; height: auto !important;
    margin: var(--se-ds-space-xs) var(--se-ds-space-xs) 0 0 !important;
    padding: var(--se-ds-padding-secondary) !important; font-family: inherit !important;
    font-size: var(--se-ds-font-field) !important; line-height: var(--se-ds-line-control) !important;
    font-weight: 400 !important; border: var(--se-ds-border-width) solid var(--se-flat-border) !important;
    border-radius: var(--se-ds-radius-control) !important; background: var(--se-flat-panel) !important;
    color: var(--se-flat-text) !important; box-shadow: none !important; text-shadow: none !important;
    cursor: pointer;
}
html.se-modern-layout #member_content #view-aboutme dd.aboutme_right :is(input[type="submit"],button[type="submit"],input[value="Save" i],input[value="Gem" i]) {
    background: var(--se-flat-primary) !important; color: var(--se-flat-white) !important;
    border-color: var(--se-flat-primary) !important;
}
html.se-modern-layout #member_content #view-aboutme dd.aboutme_right :is(button,input,a.button,a.textcontrol):focus-visible {
    outline: 2px solid var(--se-flat-link); outline-offset: 1px;
}
html.se-modern-layout #member_content #view-friends-content .friends_list .friend_info {
    display: flex !important; flex-direction: column; justify-content: center;
    height: auto !important; min-height: 0 !important;
}
html.se-modern-layout #member_content #view-friends-content .friend_info :is(.presence,.breakfriendship,.breakfriendship a) {
    position: static !important; float: none !important; inset: auto !important;
    height: auto !important; width: auto !important; text-align: left !important;
}
html.se-modern-layout #member_content #view-friends-content .image_friend_link > img {
    position: static !important; float: none !important; inset: auto !important;
    display: block !important; margin: 0 !important; max-width: 48px !important; max-height: 48px !important;
}
html.se-modern-layout #member_content #sidebar_container #view-stats_mini dl.stats:has(> dd.avatar) {
    display: block !important; text-align: center !important;
    margin: var(--se-ds-space-md) 0 0 !important;
}
html.se-modern-layout #member_content #sidebar_container #view-stats_mini dl.stats:has(> dd.avatar) > dt { display: none !important; }
html.se-modern-layout #member_content #sidebar_container #view-stats_mini dl.stats > dd.avatar { text-align: center !important; }
html.se-modern-layout #member_content #sidebar_container #view-stats_mini dl.stats > dd.avatar > #user_avatar {
    display: block !important; width: 48px !important; height: 48px !important;
    max-width: 48px !important; max-height: 48px !important; object-fit: contain !important;
    margin: 0 auto !important;
}
html.se-modern-layout #member_content #sidebar_container #view-stats_mini dl.stats:has(> dd.avatar):not(:has(#user_avatar)),
html.se-modern-layout #member_content #sidebar_container #view-stats_mini dl.stats:has(#user_avatar[data-se-profile-image-failed]) {
    display: none !important;
}

/* Active activity filters: retain native links and their removal targets. */
html.se-modern-layout .activitystream .filterbar {
    background: var(--se-flat-muted) !important;
    color: var(--se-flat-text) !important;
    border: var(--se-ds-border-width) solid var(--se-flat-border) !important;
    border-top: 0 !important;
    border-radius: var(--se-ds-radius-square) !important;
    box-shadow: none !important;
    padding: 6px 10px !important;
    line-height: 2.4 !important;
}
html.se-modern-layout .activitystream .filterbar > .filtertype,
html.se-modern-layout .activitystream .filterbar > .filtertype + a {
    display: inline-flex !important;
    align-items: center !important;
    box-sizing: border-box !important;
    height: 24px !important;
    vertical-align: middle !important;
    line-height: var(--se-ds-line-control) !important;
    background: var(--se-flat-panel) !important;
    color: var(--se-flat-link) !important;
    border: var(--se-ds-border-width) solid var(--se-flat-border) !important;
    box-shadow: none !important;
    white-space: nowrap;
}
html.se-modern-layout .activitystream .filterbar > .filtertype {
    border-right: 0 !important;
    border-radius: 3px 0 0 3px !important;
    padding: 0 7px !important;
    margin: 0 0 0 4px !important;
}
html.se-modern-layout .activitystream .filterbar > .filtertype + a {
    border-left: 0 !important;
    border-radius: 0 3px 3px 0 !important;
    padding: 0 5px !important;
    margin: 0 5px 0 -4px !important;
    justify-content: center !important;
}
html.se-modern-layout .activitystream .filterbar > a:last-child {
    color: var(--se-flat-link) !important;
    margin-left: 5px !important;
}
html.se-modern-layout .activitystream .filterbar > a:hover {
    text-decoration: underline;
}
html.se-modern-layout .activitystream .filterbar > .filtertype + a:hover {
    background: var(--se-flat-muted) !important;
}
html.se-modern-layout .activitystream .filterbar > a:focus-visible {
    outline: 2px solid var(--se-flat-link) !important;
    outline-offset: 2px;
}

/* Activity stream: flat, avatar-free entries; native filtering and loading remain intact. */
html.se-modern-layout :is(.activitystream, #member_content .activitystream_block) .blockhead {
    border-radius: var(--se-ds-radius-square) !important;
    box-shadow: none !important;
    background-image: none !important;
    background-color: var(--se-flat-blue) !important;
    color: var(--se-flat-white) !important;
}
html.se-modern-layout :is(.activitystream, #member_content .activitystream_block) #activitylist > .activitybit {
    box-sizing: border-box !important;
    background: var(--se-flat-panel) !important;
    border: var(--se-ds-border-width) solid var(--se-flat-border) !important;
    border-radius: var(--se-ds-radius-square) !important;
    box-shadow: none !important;
    margin: 0 0 8px !important;
    padding: var(--se-ds-space-xl) !important;
    color: var(--se-flat-text) !important;
}
html.se-modern-layout .activitystream .activitybit > .avatar {
    display: none !important;
}
html.se-modern-layout :is(.activitystream, #member_content .activitystream_block) .activitybit > .content,
html.se-modern-layout :is(.activitystream, #member_content .activitystream_block) .activitybit > .content.hasavatar {
    float: none !important;
    width: auto !important;
    margin: 0 !important;
    padding: 0 !important;
    min-width: 0;
}
html.se-modern-layout :is(.activitystream, #member_content .activitystream_block) .activitybit .datetime {
    float: right;
    margin: 0 0 6px 12px !important;
    white-space: nowrap;
    color: var(--se-flat-text) !important;
}
html.se-modern-layout :is(.activitystream, #member_content .activitystream_block) .activitybit .title {
    overflow-wrap: anywhere;
    margin-bottom: 6px;
}
html.se-modern-layout :is(.activitystream, #member_content .activitystream_block) .activitybit .excerpt {
    clear: both;
}
html.se-modern-layout :is(.activitystream, #member_content .activitystream_block) .activitybit .fulllink,
html.se-modern-layout :is(.activitystream, #member_content .activitystream_block) .activitybit > .views {
    margin: 8px 0 0 !important;
    padding: 0 !important;
}
html.se-modern-layout :is(.activitystream, #member_content .activitystream_block) .activitybit a {
    color: var(--se-flat-link) !important;
}
/* The profile uses activitystream_block rather than the global activitystream wrapper. */
html.se-modern-layout #member_content .activitystream_block #activitylist {
    margin: 0 !important; padding: 0 !important; border: 0 !important;
    background: transparent !important;
}
html.se-modern-layout #member_content .activitystream_block .activitybit {
    display: grid !important; grid-template-columns: 44px minmax(0, 1fr);
    column-gap: var(--se-ds-space-lg); row-gap: var(--se-ds-space-sm);
    font-family: inherit !important; font-size: var(--se-ds-font-compact) !important; line-height: 1.4 !important;
}
html.se-modern-layout #member_content .activitystream_block .activitybit::before,
html.se-modern-layout #member_content .activitystream_block .activitybit::after { content: none !important; }
html.se-modern-layout #member_content .activitystream_block .activitybit > .avatar {
    grid-column: 1; grid-row: 1; float: none !important; width: auto !important;
    margin: 0 !important; padding: 0 !important; border: 0 !important; background: transparent !important;
}
html.se-modern-layout #member_content .activitystream_block .activitybit > .avatar > img {
    width: 44px !important; height: 44px !important; object-fit: contain;
    border: 0 !important; padding: 0 !important; font-size: var(--se-ds-font-field) !important;
}
html.se-modern-layout #member_content .activitystream_block .activitybit > .content { grid-column: 2; grid-row: 1; }
html.se-modern-layout #member_content .activitystream_block .activitybit:not(:has(> .avatar)) > .content { grid-column: 1 / -1; }
html.se-modern-layout #member_content .activitystream_block .activitybit .datetime {
    float: none !important; position: static !important; width: auto !important;
    margin: 0 0 var(--se-ds-space-xs) !important; text-align: right !important;
    font-size: var(--se-ds-font-field) !important; line-height: 1.3 !important;
}
html.se-modern-layout #member_content .activitystream_block .activitybit :is(.title,.excerpt,.fulllink) {
    font-family: inherit !important; font-size: var(--se-ds-font-compact) !important;
    line-height: 1.4 !important; overflow-wrap: anywhere;
}
html.se-modern-layout #member_content .activitystream_block .activitybit :is(.title,.fulllink) a {
    font-family: inherit !important; font-size: inherit !important;
}
html.se-modern-layout #member_content .activitystream_block .activitybit > .views {
    grid-column: 1 / -1; border-top: 1px solid var(--se-flat-border) !important;
    padding-top: var(--se-ds-space-sm) !important; margin: 0 !important;
    font-size: var(--se-ds-font-field) !important; line-height: 1.3 !important;
}
html.se-modern-layout #member_content #moreactivity_container {
    font-family: inherit !important; font-size: var(--se-ds-font-field) !important;
    background: var(--se-flat-muted) !important; padding: var(--se-ds-space-md) !important;
}
html.se-modern-layout #member_content #moreactivity_container :is(#noresults,#noactivity,#moreactivitylink) {
    font-family: inherit !important; font-size: var(--se-ds-font-field) !important;
}

html.se-modern-layout #streamfilter table.popupbody.filter {
    border: var(--se-ds-border-width) solid var(--se-flat-border) !important;
    border-radius: var(--se-ds-radius-square) !important;
    background: var(--se-flat-panel) !important;
    box-shadow: none !important;
    color: var(--se-flat-text) !important;
}
html.se-modern-layout #streamfilter table.filter :is(th, td) {
    border-color: var(--se-flat-border) !important;
    padding: 6px 10px !important;
}
html.se-modern-layout #streamfilter table.filter a,
html.se-modern-layout #streamfilter table.filter .selected {
    color: var(--se-flat-link) !important;
}
html.se-modern-layout #moreactivity_container {
    border: var(--se-ds-border-width) solid var(--se-flat-border) !important;
    border-radius: var(--se-ds-radius-square) !important;
    background: var(--se-flat-panel) !important;
    box-shadow: none !important;
    padding: var(--se-ds-space-md) !important;
    text-align: center;
}
html.se-modern-layout #moreactivitylink:not(.hidden) {
    background: var(--se-flat-primary) !important;
    color: var(--se-flat-white) !important;
    border: var(--se-ds-border-width) solid var(--se-flat-primary) !important;
    border-radius: var(--se-ds-radius-control) !important;
    padding: 6px 14px !important;
    box-shadow: none !important;
    text-shadow: none !important;
}
html.se-modern-layout #moreactivitylink:hover {
    background: var(--se-flat-tab) !important;
}
html.se-modern-layout #moreactivitylink:focus-visible {
    outline: 2px solid var(--se-flat-link) !important;
    outline-offset: 2px;
}

/* Match the chat heading to the other forum section headings. */
html.se-modern-layout form[name="dbtech_vbshout_form"] .blockhead:has(> .se-chat-title),
html.se-modern-layout form[name="dbtech_vbshout_form"] .blockhead:has(> .popupmenu > a.popupctrl) {
    text-align: left !important;
}
html.se-modern-layout form[name="dbtech_vbshout_form"] .blockhead > .se-chat-title,
html.se-modern-layout form[name="dbtech_vbshout_form"] .blockhead > .popupmenu > a.popupctrl {
    font-weight: 700 !important;
    text-align: left !important;
}

/* Bottom breadcrumb replaces adjacent-thread navigation, not page pagination. */
html.se-modern-layout .se-replaced-thread-nav { display: none !important; }
html.se-modern-layout .se-bottom-breadcrumb {
    clear: both;
    margin: var(--se-ds-space-md) 0 !important;
}
/* Thread navigation: exclude the independent mark-all-read action. */
html.se-modern-layout:has(#thread_info) .navlinks:has(a[href*="showthread.php"]):not(:has(a[href*="do=markread"])) {
    background: transparent !important;
    border-color: transparent !important;
    box-shadow: none !important;
    color: var(--se-flat-text) !important;
}
html.se-modern-layout:has(#thread_info) .navlinks:has(a[href*="showthread.php"]):not(:has(a[href*="do=markread"])) a {
    color: var(--se-flat-link) !important;
}
/* Forum listing typography: shared across front page and child forums, not thread rows. */
html.se-modern-layout .forumrow :is(.forumdescription, .subforums, .forumstats, .forumstats_2, .lastposttitle) {
    font-size: var(--se-ds-font-compact) !important;
    line-height: 1.35 !important;
}
html.se-modern-layout .forumrow :is(.forumstats,.forumstats_2) > li,
html.se-modern-layout .forumrow .lastposttitle > a,
html.se-modern-layout .forumrow .subforums a { font-size: inherit !important; }
html.se-modern-layout .forumrow .forumtitle,
html.se-modern-layout .forumrow .forumtitle > a {
    font-size: 14px !important;
    font-weight: 700 !important;
    line-height: 1.3 !important;
}
html.se-modern-layout .forumrow :is(.viewing,.lastpostby,.lastpostdate) {
    font-size: var(--se-ds-font-field) !important;
    line-height: 1.35 !important;
}
/* Verified four-column native row variants. Preserve the desktop column proportions;
   narrow forum-list redesign is deferred to the responsive branch. */
@media (min-width: 700px) {
    html.se-modern-layout .forumrow:has(> .foruminfo):has(> .forumactionlinks):has(> :is(.forumstats,.forumstats_2)):has(> .forumlastpost) {
        display: grid !important;
        grid-template-columns: minmax(0, 1fr) 4% 14% 24%;
        align-items: center !important;
        box-sizing: border-box !important;
        width: 100% !important;
        height: auto !important;
        min-height: 0 !important;
        padding: var(--se-ds-space-md) var(--se-ds-space-lg) !important;
    }
    html.se-modern-layout .forumrow:has(> .foruminfo):has(> .forumactionlinks):has(> :is(.forumstats,.forumstats_2)):has(> .forumlastpost) > :is(.foruminfo,.forumactionlinks,.forumstats,.forumstats_2,.forumlastpost) {
        box-sizing: border-box !important;
        width: auto !important; min-width: 0 !important; max-width: none !important;
        height: auto !important; min-height: 0 !important;
        float: none !important; clear: none !important;
        position: relative !important; inset: auto !important;
        margin: 0 !important; padding: 0 var(--se-ds-space-xs) !important;
        align-self: center !important;
        text-align: left !important;
    }
    html.se-modern-layout .forumrow:has(> .foruminfo):has(> .forumactionlinks):has(> :is(.forumstats,.forumstats_2)):has(> .forumlastpost) > :is(.nocss_label) { display: none !important; }
    html.se-modern-layout .forumrow:has(> .foruminfo):has(> .forumactionlinks):has(> :is(.forumstats,.forumstats_2)):has(> .forumlastpost)::before,
    html.se-modern-layout .forumrow:has(> .foruminfo):has(> .forumactionlinks):has(> :is(.forumstats,.forumstats_2)):has(> .forumlastpost)::after { content: none !important; }
    html.se-modern-layout .forumrow:has(> .foruminfo):has(> .forumactionlinks):has(> :is(.forumstats,.forumstats_2)):has(> .forumlastpost) > .foruminfo {
        display: flex !important;
        align-items: center !important;
        gap: var(--se-ds-space-lg);
    }
    html.se-modern-layout .forumrow > .foruminfo:has(> .forumdata) > img.forumicon {
        position: static !important; inset: auto !important; transform: none !important;
        float: none !important; margin: 0 !important; flex: 0 0 auto;
    }
    html.se-modern-layout .forumrow > .foruminfo > .forumdata,
    html.se-modern-layout .forumrow > .foruminfo > .forumdata > .datacontainer {
        position: static !important; float: none !important;
        width: auto !important; min-width: 0 !important; max-width: none !important;
        margin: 0 !important; padding: 0 !important;
        flex: 1 1 auto;
    }
    html.se-modern-layout .forumrow .forumdata .titleline,
    html.se-modern-layout .forumrow .forumdata .forumdescription,
    html.se-modern-layout .forumrow .forumlastpost :is(.lastposttitle,.lastpostdate) {
        margin: 0 !important; padding: 0 !important;
        overflow-wrap: anywhere;
    }
    html.se-modern-layout .forumrow > .forumactionlinks {
        display: flex !important; flex-direction: column; justify-content: center; align-items: center;
        gap: var(--se-ds-space-lg);
    }
    html.se-modern-layout .forumrow > .forumactionlinks > li.forumactionlink {
        float: none !important; clear: none !important; margin: 0 !important;
    }
    html.se-modern-layout.se-modern-icons .forumrow ul.forumactionlinks > li.forumactionlink:is(.rsslink,.subslink,[data-se-action-icon="unsubscribed"],:has(> a[href*="do=removesubscription"])) {
        margin: 0 !important;
    }
}

/* Align statistics columns without changing native widths. Forum headings are handled below. */
html.se-modern-layout .forumrow :is(.forumstats,.forumstats_2),
html.se-modern-layout .forumrow :is(.forumstats,.forumstats_2) > li,
html.se-modern-layout .threadlisthead .threadstats,
html.se-modern-layout .threadbit .threadstats,
html.se-modern-layout .threadbit .threadstats :is(li, a, span) {
    text-align: left !important;
}
html.se-modern-layout .forumrow :is(.forumstats,.forumstats_2) > li,
html.se-modern-layout .threadbit .threadstats > li {
    white-space: nowrap !important;
}
/* Match the thread footer to the front-page statistics panels. */
html.se-modern-layout #thread_info .blockhead {
    border-radius: var(--se-ds-radius-square) !important;
    font-size: var(--se-ds-font-compact) !important;
    font-weight: 700 !important;
    line-height: normal !important;
}
html.se-modern-layout #thread_info .thread_info_block {
    border-radius: var(--se-ds-radius-square) !important;
    font-size: var(--se-ds-font-compact) !important;
    line-height: var(--se-ds-line-compact) !important;
}
html.se-modern-layout #thread_info .thread_info_block :is(p, ol, ul, li, div, span, h5, h6, a) {
    font-size: var(--se-ds-font-compact) !important;
    line-height: var(--se-ds-line-compact) !important;
}


/* v0.9.21: statistics and secondary actions */
html.se-modern-layout .threadbit .threadstats.alt { background-color: transparent !important; }
html.se-modern-layout .forumhead .forumthreadpost { text-align: left !important; text-indent: 0 !important; }
html.se-modern-layout.se-forum-frontpage #forums .forumhead :is(.forumthreadpost, .forumlastpost),
html.se-modern-layout.se-forum-listing .body_wrapper .forumhead :is(.forumthreadpost, .forumlastpost) {
    text-align: left !important;
    text-indent: 0 !important;
    translate: var(--se-front-stats-shift, 0px) 0;
}
/* Forum listing toolbar: native popup container and its enclosing strip. */
html.se-modern-layout.se-forum-listing .body_wrapper :is(#forumdisplaypopups, :has(> #forumdisplaypopups), #above_threadlist, .forumdisplaypopups):not(:has(> .blockhead)) {
    background-image: none !important;
    box-shadow: none !important;
    text-shadow: none !important;
}
html.se-modern-layout.se-forum-listing .body_wrapper :is(#forumdisplaypopups, :has(> #forumdisplaypopups), .forumdisplaypopups) {
    background-color: var(--se-flat-muted) !important;
    border-color: var(--se-flat-border) !important;
}
html.se-modern-layout.se-forum-listing .body_wrapper .forumrow > ul:is(.forumstats,.forumstats_2).td,
html.se-modern-layout.se-forum-listing .body_wrapper .forumrow > ul:is(.forumstats,.forumstats_2).td > li {
    text-align: left !important;
    text-indent: 0 !important;
}
html.se-modern-layout #thread_info #tag_edit_link {
    display: inline-flex; align-items: center; gap: 5px;
    background: transparent !important; color: var(--se-flat-link) !important;
    border: var(--se-ds-border-width) solid var(--se-flat-border) !important; border-radius: var(--se-ds-radius-control) !important;
    padding: var(--se-ds-padding-secondary) !important; font-weight: normal !important; box-shadow: none !important;
    text-shadow: none !important;
}
html.se-modern-layout #thread_info #tag_edit_link:hover { background: var(--se-flat-muted) !important; text-decoration: none; }

/* v0.9.22: contain the floated tag action without clipping it. */
html.se-modern-layout #thread_info #thread_tags_list > .inner_block {
    display: flow-root;
    min-height: 48px;
    padding-bottom: 6px;
    box-sizing: border-box;
}
html.se-modern-layout #thread_info #tag_edit_link { margin: 4px 8px 4px 12px !important; }

/* v0.9.25: give the thread title the remaining space, with matching header widths. */
@media (min-width: 700px) {
    html.se-modern-layout .threadlisthead > div:has(> .threadinfo + .threadstats + .threadlastpost),
    html.se-modern-layout .threadbit > div:has(> .threadinfo + .threadstats + .threadlastpost) {
        --se-thread-stats-width: max(112px, 14%);
        --se-thread-lastpost-width: max(128px, 16%);
    }
    html.se-modern-layout :is(.threadlisthead, .threadbit) > div:has(> .threadinfo + .threadstats + .threadlastpost) > :is(.threadinfo, .threadstats, .threadlastpost) {
        box-sizing: border-box !important;
        min-width: 0 !important;
    }
    html.se-modern-layout :is(.threadlisthead, .threadbit) > div:has(> .threadinfo + .threadstats + .threadlastpost) > .threadinfo {
        width: calc(100% - var(--se-thread-stats-width) - var(--se-thread-lastpost-width)) !important;
    }
    html.se-modern-layout :is(.threadlisthead, .threadbit) > div:has(> .threadinfo + .threadstats + .threadlastpost) > .threadstats {
        width: var(--se-thread-stats-width) !important;
    }
    html.se-modern-layout :is(.threadlisthead, .threadbit) > div:has(> .threadinfo + .threadstats + .threadlastpost) > .threadlastpost {
        width: var(--se-thread-lastpost-width) !important;
        padding-left: 8px !important;
        overflow-wrap: anywhere;
    }
}

/* v0.13.0: forum thread rows grow with their title and metadata. */
@media (min-width: 700px) {
    html.se-modern-layout.se-forum-listing .threadbit > div:has(> .threadinfo + .threadstats + .threadlastpost):not(:has(> .threadpostedin)) {
        display: flex !important;
        align-items: center !important;
        height: auto !important;
        box-sizing: border-box !important;
        padding-block: var(--se-ds-space-xs) !important;
    }
    html.se-modern-layout.se-forum-listing .threadbit > div:has(> .threadinfo + .threadstats + .threadlastpost):not(:has(> .threadpostedin))::before,
    html.se-modern-layout.se-forum-listing .threadbit > div:has(> .threadinfo + .threadstats + .threadlastpost):not(:has(> .threadpostedin))::after { content: none !important; }
    html.se-modern-layout.se-forum-listing .threadbit > div:has(> .threadinfo + .threadstats + .threadlastpost):not(:has(> .threadpostedin)) > :is(.threadinfo,.threadstats,.threadlastpost) {
        flex: 0 0 auto !important;
        float: none !important;
        position: relative !important;
        inset: auto !important;
        height: auto !important;
        min-height: 0 !important;
        margin: 0 !important;
        padding-block: 0 !important;
        align-self: center !important;
    }
    html.se-modern-layout.se-forum-listing .threadbit .threadinfo > .inner {
        display: flow-root;
        min-width: 0 !important;
        height: auto !important;
        padding-block: 0 !important;
        margin-block: 0 !important;
    }
    html.se-modern-layout.se-forum-listing .threadbit .threadinfo h3.threadtitle {
        margin-block: 0 !important;
        white-space: normal !important;
        overflow-wrap: anywhere;
    }
    html.se-modern-layout.se-forum-listing .threadbit .threadinfo .threadmeta {
        display: flow-root;
        height: auto !important;
        margin-block: 2px 0 !important;
        padding-block: 0 !important;
    }
    html.se-modern-layout.se-forum-listing .threadbit .threadmeta .author {
        height: auto !important;
        min-height: 0 !important;
        display: flow-root;
    }
}
/* Native posting permissions: retain emphasis on permission states, not links. */
html.se-modern-layout :is(#posting_rules,#forumrules) :is(.bbcodeblock,.rules_link) a,
html.se-modern-layout #posting_rules a {
    font-size: inherit !important;
    font-weight: normal !important;
    line-height: inherit !important;
}

/* Search result adapter: the fourth native field is forum metadata. */
html.se-modern-layout .searchresults > .searchlisthead {
    border-radius: 0 !important;
    font-size: var(--se-ds-font-compact) !important;
}
html.se-modern-layout #searchbits > .threadbit > div:has(> .threadpostedin) {
    display: grid !important;
    grid-template-columns: minmax(0, 1fr) minmax(100px, 14%) minmax(180px, 25%);
    grid-template-rows: auto auto;
    gap: 4px 8px;
    align-content: start;
    height: auto !important;
    padding: 8px !important;
    box-sizing: border-box !important;
}
html.se-modern-layout #searchbits > .threadbit > div:has(> .threadpostedin) > :is(.threadinfo,.threadstats,.threadlastpost,.threadpostedin) {
    float: none !important; position: relative !important; inset: auto !important;
    width: auto !important; min-width: 0 !important; max-width: none !important;
    height: auto !important; min-height: 0 !important; max-height: none !important;
    margin: 0 !important; box-sizing: border-box !important;
    background: transparent !important; border: 0 !important;
    overflow: visible !important; white-space: normal !important; overflow-wrap: anywhere;
}
html.se-modern-layout #searchbits > .threadbit > div > .threadinfo { grid-column: 1; grid-row: 1 / 3; }
html.se-modern-layout #searchbits > .threadbit > div > .threadstats { grid-column: 2; grid-row: 1 / 3; padding: 0 !important; }
html.se-modern-layout #searchbits > .threadbit > div > .threadlastpost { grid-column: 3; grid-row: 1; padding: 0 !important; }
html.se-modern-layout #searchbits > .threadbit > div > .threadpostedin { grid-column: 3; grid-row: 2; padding: 0 !important; }
html.se-modern-layout #searchbits .threadlastpost dd, html.se-modern-layout #searchbits .threadpostedin p {
    margin: 0 !important; width: auto !important; white-space: normal !important; overflow: visible !important; text-align: left !important;
}
html.se-modern-layout #searchbits .threadinfo .searchtitle { white-space: normal !important; overflow-wrap: anywhere; }
@media (max-width: 700px) {
    html.se-modern-layout #searchbits > .threadbit > div:has(> .threadpostedin) { grid-template-columns: minmax(0,1fr) minmax(0,1fr); grid-template-rows: auto auto auto; }
    html.se-modern-layout #searchbits > .threadbit > div > .threadinfo { grid-column: 1 / 3; grid-row: 1; }
    html.se-modern-layout #searchbits > .threadbit > div > .threadstats { grid-column: 1; grid-row: 2 / 4; }
    html.se-modern-layout #searchbits > .threadbit > div > .threadlastpost { grid-column: 2; grid-row: 2; }
    html.se-modern-layout #searchbits > .threadbit > div > .threadpostedin { grid-column: 2; grid-row: 3; }
}

/* v0.9.27: contain the native rating form and keep its popup in the viewport. */
html.se-modern-layout .popupbody:has(> #showthread_threadrate_form) {
    width: 270px !important;
    min-width: 0 !important;
    max-width: calc(100vw - 24px) !important;
    box-sizing: border-box !important;
    padding: var(--se-ds-space-xs) !important;
    translate: var(--se-rating-shift, 0px) 0;
}
html.se-modern-layout #showthread_threadrate_form,
html.se-modern-layout #showthread_threadrate_form > ul,
html.se-modern-layout #showthread_threadrate_form > ul > li,
html.se-modern-layout #showthread_threadrate_form > ul > li > label {
    box-sizing: border-box !important;
    width: 100% !important;
    min-width: 0 !important;
    max-width: 100% !important;
    margin: 0 !important;
    float: none !important;
}
html.se-modern-layout #showthread_threadrate_form,
html.se-modern-layout #showthread_threadrate_form > ul {
    padding: 0 !important;
}
html.se-modern-layout #showthread_threadrate_form > ul > li {
    padding: 6px 8px !important;
    list-style: none;
}
html.se-modern-layout #showthread_threadrate_form > ul > li > label {
    display: block !important;
    padding: 0 !important;
}
html.se-modern-layout #showthread_threadrate_form .rating {
    box-sizing: border-box !important;
    max-width: 100% !important;
    min-width: 0 !important;
    white-space: normal !important;
    overflow-wrap: anywhere;
}
html.se-modern-layout #showthread_threadrate_form li.formsubmit {
    display: flex !important;
    justify-content: flex-end;
    align-items: center;
    background: transparent !important;
    padding: 7px 8px !important;
}
html.se-modern-layout #showthread_threadrate_form li.formsubmit input.button {
    margin: 0 !important;
    float: none !important;
    max-width: 100% !important;
    box-sizing: border-box !important;
    font: inherit !important;
    font-weight: 600 !important;
    line-height: var(--se-ds-line-pagination) !important;
    padding: 5px 12px !important;
    height: auto !important;
    border-radius: var(--se-ds-radius-control) !important;
    cursor: pointer;
}

/* Remove the old panel shadows without changing geometry. */
html.se-modern-layout :is(.forumbit, .forumbit_post, .forumbit_nopost, .forumrow, .threadlist, .threadbit, .block, .blockbody, .wgo_block, .postbit, .postbitlegacy, .popupbody) {
    box-shadow: none !important;
}
            `;
            document.head.appendChild(style);
        }
        document.documentElement.classList.toggle('se-modern-layout', Boolean(settings.modernLayout));
        updateRatingPopup();
    }

    // Keep native thread backgrounds intact so vBulletin can update their state.
    let threadIconObserver = null;
    let threadIconRoot = null;
    function updateThreadIcons() {
        for (const link of document.querySelectorAll('a.threadstatus')) {
            const background = getComputedStyle(link).backgroundImage;
            const match = background.match(/thread_([a-z_]+)-30(?:-right)?\.png/i);
            let state = null;
            if (match) {
                const tokens = match[1].toLowerCase().split('_');
                // Leave unknown variants (e.g. hot threads) native rather than lose their meaning.
                if (tokens.every(token => ['old', 'new', 'dot', 'lock'].includes(token))) {
                    const read = tokens.includes('new') ? 'new' : 'old';
                    state = (tokens.includes('lock') ? 'lock-' : tokens.includes('dot') ? 'dot-' : '') + read;
                }
            }
            if (state) {
                if (link.dataset.seThreadIcon !== state) link.dataset.seThreadIcon = state;
            } else {
                delete link.dataset.seThreadIcon;
            }
        }
    }

    function updateForumActionIcons() {
        for (const item of document.querySelectorAll('li.forumactionlink')) {
            const background = getComputedStyle(item).backgroundImage;
            const match = background.match(/\/(rss|subscribed|unsubscribed)_40b\.png/i);
            // The action URL is more reliable than the legacy background filename.
            const action = item.classList.contains('rsslink')
                ? 'rss'
                : item.querySelector('a[href*="do=removesubscription"]')
                ? 'unsubscribed'
                : item.querySelector('a[href*="do=addsubscription"]')
                    ? 'subscribed'
                    : match?.[1].toLowerCase();
            if (action) {
                if (item.dataset.seActionIcon !== action) item.dataset.seActionIcon = action;
            } else {
                delete item.dataset.seActionIcon;
            }
        }
    }

    // Profile fallback marks only failed native avatar images; CSS owns presentation.
    let profileImageRoot = null;
    let profileImageObserver = null;
    const profileImageSelector = '#user_avatar, #activitylist .activitybit .avatar img, .friends_list .image_friend_link img';
    function updateProfileImage(img) {
        if (!(img instanceof HTMLImageElement) || !img.matches(profileImageSelector)) return;
        if (!img.getAttribute('src') || (img.complete && img.naturalWidth === 0)) {
            img.dataset.seProfileImageFailed = '';
        } else {
            delete img.dataset.seProfileImageFailed;
        }
    }
    function profileImageEvent(event) { updateProfileImage(event.target); }
    function updateProfileImageFallbacks(enabled) {
        const root = enabled ? document.getElementById('member_content') : null;
        if (profileImageRoot === root) return;
        if (profileImageRoot) {
            profileImageRoot.removeEventListener('error', profileImageEvent, true);
            profileImageRoot.removeEventListener('load', profileImageEvent, true);
            profileImageRoot.querySelectorAll('[data-se-profile-image-failed]').forEach(img => delete img.dataset.seProfileImageFailed);
        }
        profileImageObserver?.disconnect();
        profileImageObserver = null;
        profileImageRoot = root;
        if (!root) return;
        root.addEventListener('error', profileImageEvent, true);
        root.addEventListener('load', profileImageEvent, true);
        root.querySelectorAll(profileImageSelector).forEach(updateProfileImage);
        profileImageObserver = new MutationObserver(records => {
            for (const record of records) {
                if (record.type === 'attributes') updateProfileImage(record.target);
                else for (const node of record.addedNodes) {
                    if (node.nodeType !== 1) continue;
                    updateProfileImage(node);
                    node.querySelectorAll(profileImageSelector).forEach(updateProfileImage);
                }
            }
        });
        profileImageObserver.observe(root, {subtree:true, childList:true, attributes:true, attributeFilter:['src']});
    }

    function applyModernIcons() {
        if (!document.getElementById('se-modern-icons-css')) {
            const style = document.createElement('style');
            style.id = 'se-modern-icons-css';
            style.textContent = `
html.se-modern-icons .activitystream .filterbar img.closeicon[src$="/x.png"] {
    content: url("${SVG_ICONS.activityClose}") !important;
    width: 14px !important;
    height: 14px !important;
    vertical-align: middle !important;
    object-fit: contain;
}
html.se-modern-icons[data-darkreader-scheme="dark"] .activitystream .filterbar img.closeicon[src$="/x.png"] {
    content: url("${SVG_ICONS.activityCloseDark}") !important;
    width: 14px !important;
    height: 14px !important;
    vertical-align: middle !important;
    object-fit: contain;
}


/* Profile icons: preserve native links and handlers. */
html.se-modern-icons #member_content #usermenu a[href*="do=newpm"]::before { content: ""; display:inline-block; width:1em; height:1em; flex:0 0 1em; vertical-align:-.12em; margin-right:.35em; background-color:currentColor; mask:url("${SVG_ICONS.profileMail}") center / contain no-repeat; pointer-events:none; }
html.se-modern-icons #member_content #usermenu a[href*="do=newpm"] > img { display:none !important; }
html.se-modern-icons #member_content #usermenu a[href*="usernote.php"]::before { content: ""; display:inline-block; width:1em; height:1em; flex:0 0 1em; vertical-align:-.12em; margin-right:.35em; background-color:currentColor; mask:url("${SVG_ICONS.profileNote}") center / contain no-repeat; pointer-events:none; }
html.se-modern-icons #member_content #usermenu a[href*="usernote.php"] > img { display:none !important; }
html.se-modern-icons #member_content #usermenu a[href*="showposts=1"]::before { content: ""; display:inline-block; width:1em; height:1em; flex:0 0 1em; vertical-align:-.12em; margin-right:.35em; background-color:currentColor; mask:url("${SVG_ICONS.widgetComment}") center / contain no-repeat; pointer-events:none; }
html.se-modern-icons #member_content #usermenu a[href*="showposts=1"] > img { display:none !important; }
html.se-modern-icons #member_content #usermenu a[href*="starteronly=1"]::before { content: ""; display:inline-block; width:1em; height:1em; flex:0 0 1em; vertical-align:-.12em; margin-right:.35em; background-color:currentColor; mask:url("${SVG_ICONS.forumTab}") center / contain no-repeat; pointer-events:none; }
html.se-modern-icons #member_content #usermenu a[href*="starteronly=1"] > img { display:none !important; }
html.se-modern-icons #member_content #usermenu a[href*="userlist=friend"]::before { content: ""; display:inline-block; width:1em; height:1em; flex:0 0 1em; vertical-align:-.12em; margin-right:.35em; background-color:currentColor; mask:url("${SVG_ICONS.profileAdd}") center / contain no-repeat; pointer-events:none; }
html.se-modern-icons #member_content #usermenu a[href*="userlist=friend"] > img { display:none !important; }
html.se-modern-icons #member_content #usermenu a[href*="userlist=ignore"]::before { content: ""; display:inline-block; width:1em; height:1em; flex:0 0 1em; vertical-align:-.12em; margin-right:.35em; background-color:currentColor; mask:url("${SVG_ICONS.profileIgnore}") center / contain no-repeat; pointer-events:none; }
html.se-modern-icons #member_content #usermenu a[href*="userlist=ignore"] > img { display:none !important; }
html.se-modern-icons #member_content .friends_mini a.imagecontrol::before { content: ""; display:inline-block; width:1em; height:1em; flex:0 0 1em; vertical-align:-.12em; margin-right:.35em; background-color:currentColor; mask:url("${SVG_ICONS.tagEdit}") center / contain no-repeat; pointer-events:none; }
html.se-modern-icons #member_content .friends_mini a.imagecontrol > img { display:none !important; }
html.se-modern-icons #member_content dt.aboutme_left > a:has(img[src$="/userfield_edit.gif"])::before { content: ""; display:inline-block; width:1em; height:1em; flex:0 0 1em; vertical-align:-.12em; margin-right:.35em; background-color:currentColor; mask:url("${SVG_ICONS.tagEdit}") center / contain no-repeat; pointer-events:none; }
html.se-modern-icons #member_content dt.aboutme_left > a:has(img[src$="/userfield_edit.gif"]) > img { display:none !important; }
html.se-modern-icons #member_content #asuser a::before { content: ""; display:inline-block; width:1em; height:1em; flex:0 0 1em; vertical-align:-.12em; margin-right:.35em; background-color:currentColor; mask:url("${SVG_ICONS.profilePerson}") center / contain no-repeat; pointer-events:none; }
html.se-modern-icons #member_content #asuser a > img { display:none !important; }
html.se-modern-icons #member_content #asuser a { background-image:none !important; }
html.se-modern-icons #member_content #asfriend a::before { content: ""; display:inline-block; width:1em; height:1em; flex:0 0 1em; vertical-align:-.12em; margin-right:.35em; background-color:currentColor; mask:url("${SVG_ICONS.usersOnline}") center / contain no-repeat; pointer-events:none; }
html.se-modern-icons #member_content #asfriend a > img { display:none !important; }
html.se-modern-icons #member_content #asfriend a { background-image:none !important; }
html.se-modern-icons #member_content #assub a::before { content: ""; display:inline-block; width:1em; height:1em; flex:0 0 1em; vertical-align:-.12em; margin-right:.35em; background-color:currentColor; mask:url("${SVG_ICONS.subscribe}") center / contain no-repeat; pointer-events:none; }
html.se-modern-icons #member_content #assub a > img { display:none !important; }
html.se-modern-icons #member_content #assub a { background-image:none !important; }
html.se-modern-icons #member_content #asphoto a::before { content: ""; display:inline-block; width:1em; height:1em; flex:0 0 1em; vertical-align:-.12em; margin-right:.35em; background-color:currentColor; mask:url("${SVG_ICONS.profilePhoto}") center / contain no-repeat; pointer-events:none; }
html.se-modern-icons #member_content #asphoto a > img { display:none !important; }
html.se-modern-icons #member_content #asphoto a { background-image:none !important; }
html.se-modern-icons.se-modern-layout #member_content .prof_blocksubhead img.onlinestatus { filter: brightness(0) invert(1) !important; }
html.se-modern-icons #member_content img[data-se-profile-image-failed] { content: url("${SVG_ICONS.profilePerson}") !important; object-fit: contain !important; background: transparent !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] #member_content img[data-se-profile-image-failed] { filter: brightness(0) invert(.8); }
html.se-modern-layout #member_content .friends_mini .image_friend_link,
html.se-modern-layout #member_content .friends_mini .image_friend_link img { border:0 !important; padding:0 !important; box-shadow:none !important; border-radius:0 !important; }

/* Optional primary navigation icons; no changes to native link text. */
html.se-modern-icons #navtabs > :is(#vbtab_whatsnew, #vbtab_forum) > a.navtab::before {
    content: "";
    display: inline-block;
    width: 1em;
    height: 1em;
    flex: 0 0 1em;
    margin-right: .4em;
    vertical-align: -.12em;
    background-color: currentColor;
    mask-repeat: no-repeat;
    mask-position: center;
    mask-size: contain;
    pointer-events: none;
}
html.se-modern-icons #navtabs > #vbtab_whatsnew > a.navtab::before { mask-image: url("${SVG_ICONS.activityTab}"); }
html.se-modern-icons #navtabs > #vbtab_forum > a.navtab::before { mask-image: url("${SVG_ICONS.forumTab}"); }
html.se-modern-layout.se-modern-icons #navbar_search > .buttoncontainer > span {
    position: relative !important;
}
html.se-modern-layout.se-modern-icons #navbar_search > .buttoncontainer > span::after {
    content: "";
    position: absolute;
    top: 50%; left: 50%;
    width: 18px; height: 18px;
    transform: translate(-50%, -50%);
    color: var(--se-flat-white) !important;
    background-color: currentColor !important;
    filter: brightness(0) invert(1) !important;
    mask: url("${SVG_ICONS.navigationChevron}") center / contain no-repeat;
    pointer-events: none;
}
html.se-modern-layout.se-modern-icons #navbar_search input.searchbutton {
    opacity: 0 !important;
}
html.se-modern-layout.se-modern-icons #navbar_search > .buttoncontainer > span:has(input.searchbutton:focus-visible) {
    outline: 2px solid var(--se-flat-white);
    outline-offset: 1px;
}
html.se-modern-icons img[src="images/statusicon/forum_new-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/statusicon/forum_new-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/statusicon/forum_new-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/statusicon/forum_new-16.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.forumNew16}"); object-fit: contain; width: 16px !important; height: 16px !important; max-width: 16px !important; max-height: 16px !important; }
html.se-modern-icons img[src="images/statusicon/forum_new-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/statusicon/forum_new-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/statusicon/forum_new-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/statusicon/forum_new-48.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.forumNew48}"); object-fit: contain; width: 48px !important; height: 48px !important; max-width: 48px !important; max-height: 48px !important; }
html.se-modern-icons img[src="images/statusicon/forum_old-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/statusicon/forum_old-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/statusicon/forum_old-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/statusicon/forum_old-16.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.forumOld16}"); object-fit: contain; width: 16px !important; height: 16px !important; max-width: 16px !important; max-height: 16px !important; }
html.se-modern-icons img[src="images/statusicon/forum_old-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/statusicon/forum_old-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/statusicon/forum_old-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/statusicon/forum_old-48.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.forumOld48}"); object-fit: contain; width: 48px !important; height: 48px !important; max-width: 48px !important; max-height: 48px !important; }
html.se-modern-icons img[src="images/statusicon/forum_lock-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/statusicon/forum_lock-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/statusicon/forum_lock-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/statusicon/forum_lock-16.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.forumLock16}"); object-fit: contain; width: 16px !important; height: 16px !important; max-width: 16px !important; max-height: 16px !important; }
html.se-modern-icons img[src="images/statusicon/forum_lock-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/statusicon/forum_lock-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/statusicon/forum_lock-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/statusicon/forum_lock-48.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.forumLock48}"); object-fit: contain; width: 48px !important; height: 48px !important; max-width: 48px !important; max-height: 48px !important; }
html.se-modern-icons img[src="images/statusicon/category-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/statusicon/category-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/statusicon/category-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/statusicon/category-16.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.category16}"); object-fit: contain; width: 16px !important; height: 16px !important; max-width: 16px !important; max-height: 16px !important; }
html.se-modern-icons img[src="images/statusicon/category-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/statusicon/category-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/statusicon/category-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/statusicon/category-48.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.category48}"); object-fit: contain; width: 48px !important; height: 48px !important; max-width: 48px !important; max-height: 48px !important; }
html.se-modern-icons img[src="images/statusicon/forum_link-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/statusicon/forum_link-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/statusicon/forum_link-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/statusicon/forum_link-16.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.forumLink16}"); object-fit: contain; width: 16px !important; height: 16px !important; max-width: 16px !important; max-height: 16px !important; }
html.se-modern-icons img[src="images/statusicon/forum_link-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/statusicon/forum_link-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/statusicon/forum_link-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/statusicon/forum_link-48.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.forumLink48}"); object-fit: contain; width: 48px !important; height: 48px !important; max-width: 48px !important; max-height: 48px !important; }
html.se-modern-icons img[src="images/statusicon/subforum_old-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/statusicon/subforum_old-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/statusicon/subforum_old-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/statusicon/subforum_old-48.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.subforumOld}"); object-fit: contain; width: 12px !important; height: 11px !important; max-width: 12px !important; max-height: 11px !important; }
html.se-modern-icons img[src="images/statusicon/subforum_new-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/statusicon/subforum_new-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/statusicon/subforum_new-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/statusicon/subforum_new-48.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.subforumNew}"); object-fit: contain; width: 12px !important; height: 11px !important; max-width: 12px !important; max-height: 11px !important; }
html.se-modern-icons img[src="images/statusicon/thread_new-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/statusicon/thread_new-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/statusicon/thread_new-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/statusicon/thread_new-16.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.threadNew}"); object-fit: contain; width: 16px !important; height: 16px !important; max-width: 16px !important; max-height: 16px !important; }
html.se-modern-icons img[src="images/statusicon/thread-16-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/statusicon/thread-16-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/statusicon/thread-16-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/statusicon/thread-16-right.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.threadOld}"); object-fit: contain; width: 16px !important; height: 16px !important; max-width: 16px !important; max-height: 16px !important; }
html.se-modern-icons img[src="images/statusicon/thread_lock-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/statusicon/thread_lock-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/statusicon/thread_lock-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/statusicon/thread_lock-16.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.threadLock}"); object-fit: contain; width: 16px !important; height: 15px !important; max-width: 16px !important; max-height: 15px !important; }
html.se-modern-icons img[src="images/statusicon/thread_dot-16-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/statusicon/thread_dot-16-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/statusicon/thread_dot-16-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/statusicon/thread_dot-16-right.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.threadDot}"); object-fit: contain; width: 16px !important; height: 16px !important; max-width: 16px !important; max-height: 16px !important; }
html.se-modern-icons img[src="images/statusicon/user-offline.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/statusicon/user-offline.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/statusicon/user-offline.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/statusicon/user-offline.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.userOffline}"); object-fit: contain; width: 16px !important; height: 18px !important; max-width: 16px !important; max-height: 18px !important; }
html.se-modern-icons img[src="images/statusicon/user-online.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/statusicon/user-online.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/statusicon/user-online.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/statusicon/user-online.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.userOnline}"); object-fit: contain; width: 16px !important; height: 18px !important; max-width: 16px !important; max-height: 18px !important; }
html.se-modern-icons img[src="images/buttons/lastpost-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/buttons/lastpost-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/buttons/lastpost-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/buttons/lastpost-right.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.lastPost}"); object-fit: contain; width: 12px !important; height: 10px !important; max-width: 12px !important; max-height: 10px !important; }
html.se-modern-icons img[src="images/buttons/viewpost-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/buttons/viewpost-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/buttons/viewpost-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/buttons/viewpost-right.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.lastPost}"); object-fit: contain; width: 12px !important; height: 10px !important; max-width: 12px !important; max-height: 10px !important; }
html.se-modern-icons img[src="images/buttons/collapse_40b.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/buttons/collapse_40b.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/buttons/collapse_40b.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/buttons/collapse_40b.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.collapse}"); object-fit: contain; width: 13px !important; height: 13px !important; max-width: 13px !important; max-height: 13px !important; }
html.se-modern-icons img[src="images/buttons/collapse_40b_collapsed.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/buttons/collapse_40b_collapsed.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/buttons/collapse_40b_collapsed.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/buttons/collapse_40b_collapsed.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.expand}"); object-fit: contain; width: 13px !important; height: 13px !important; max-width: 13px !important; max-height: 13px !important; }
html.se-modern-icons img[src="images/misc/navbit-home.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/misc/navbit-home.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/misc/navbit-home.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/misc/navbit-home.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.breadcrumbHome}"); object-fit: contain; width: 12px !important; height: 12px !important; max-width: 12px !important; max-height: 12px !important; }
html.se-modern-icons img[src="images/misc/users_online.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/misc/users_online.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/misc/users_online.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/misc/users_online.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.usersOnline}"); object-fit: contain; width: 16px !important; height: 16px !important; max-width: 16px !important; max-height: 16px !important; }
html.se-modern-icons img[src="images/misc/birthday.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/misc/birthday.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/misc/birthday.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/misc/birthday.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.birthday}"); object-fit: contain; width: 16px !important; height: 16px !important; max-width: 16px !important; max-height: 16px !important; }
html.se-modern-icons img[src="images/misc/forum_stats.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/misc/forum_stats.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/misc/forum_stats.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/misc/forum_stats.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.forumStats}"); object-fit: contain; width: 16px !important; height: 16px !important; max-width: 16px !important; max-height: 16px !important; }
html.se-modern-icons img[src="images/misc/legend.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/misc/legend.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/misc/legend.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/misc/legend.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.legend}"); object-fit: contain; width: 16px !important; height: 16px !important; max-width: 16px !important; max-height: 16px !important; }
html.se-modern-icons img[src="images/cms/widget-comment.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/cms/widget-comment.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/cms/widget-comment.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/cms/widget-comment.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.widgetComment}"); object-fit: contain; width: 16px !important; height: 16px !important; max-width: 16px !important; max-height: 16px !important; }
html.se-modern-icons img[src="images/misc/tab-expanded-left.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/misc/tab-expanded-left.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/misc/tab-expanded-left.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/misc/tab-expanded-left.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.sidebarExpanded}"); object-fit: contain; width: 28px !important; height: 36px !important; max-width: 28px !important; max-height: 36px !important; }
html.se-modern-icons img[src="images/misc/tab-collapsed-left.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/misc/tab-collapsed-left.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/misc/tab-collapsed-left.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/misc/tab-collapsed-left.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.sidebarCollapsed}"); object-fit: contain; width: 28px !important; height: 36px !important; max-width: 28px !important; max-height: 36px !important; }
html.se-modern-icons .threadbit img[src$="/paperclip.png"] { content: url("${SVG_ICONS.paperclip}"); object-fit: contain; width: 15px !important; height: 15px !important; }
html.se-modern-icons img[src="images/misc/tag.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/misc/tag.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/misc/tag.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/misc/tag.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.tag}"); object-fit: contain; width: 15px !important; height: 14px !important; max-width: 15px !important; max-height: 14px !important; }
html.se-modern-icons img[src="images/pagination/next-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/pagination/next-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/pagination/next-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/pagination/next-right.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.paginationNext}"); object-fit: contain; width: 15px !important; height: 15px !important; max-width: 15px !important; max-height: 15px !important; }
/* Keep the last-page label and icon on the same centre line. */
html.se-modern-icons form.pagination > span.first_last > a:has(> img[src$="/last-right.png"]) {
    display: inline-flex !important;
    align-items: center !important;
    gap: 3px;
    white-space: nowrap;
    vertical-align: middle;
}
html.se-modern-icons form.pagination > span.first_last > a > img[src$="/last-right.png"] {
    display: block !important;
    position: static !important;
    float: none !important;
    margin: 0 !important;
    padding: 0 !important;
    flex: none;
}
html.se-modern-icons img[src="images/pagination/last-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/pagination/last-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/pagination/last-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/pagination/last-right.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.paginationLast}"); object-fit: contain; width: 15px !important; height: 15px !important; max-width: 15px !important; max-height: 15px !important; }
html.se-modern-icons img[src="images/buttons/sortarrow-asc.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/buttons/sortarrow-asc.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/buttons/sortarrow-asc.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/buttons/sortarrow-asc.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.sortAscending}"); object-fit: contain; width: 12px !important; height: 7px !important; max-width: 12px !important; max-height: 7px !important; }
html.se-modern-icons img[src="images/buttons/sortarrow-desc.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/buttons/sortarrow-desc.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/buttons/sortarrow-desc.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/buttons/sortarrow-desc.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.sortDescending}"); object-fit: contain; width: 12px !important; height: 7px !important; max-width: 12px !important; max-height: 7px !important; }
/* Native first-unread thread action (verified anchor, no image child). */
html.se-modern-icons a.firstunread {
    background-image: url("${SVG_ICONS.firstNew}") !important;
    background-repeat: no-repeat !important; background-position: right center !important;
    background-size: 12px 12px !important; padding-right: 16px !important;
}
html.se-modern-icons[data-darkreader-scheme="dark"] a.firstunread { background-image: url("${SVG_ICONS.firstNewDark}") !important; }
html.se-modern-icons img[src="images/buttons/firstnew.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/buttons/firstnew.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/buttons/firstnew.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/buttons/firstnew.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.firstNew}"); object-fit: contain; width: 12px !important; height: 12px !important; max-width: 12px !important; max-height: 12px !important; }
html.se-modern-icons img[src="images/buttons/multiquote_40b.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/buttons/multiquote_40b.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/buttons/multiquote_40b.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/buttons/multiquote_40b.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.multiQuote}"); object-fit: contain; width: 16px !important; height: 16px !important; max-width: 16px !important; max-height: 16px !important; }
html.se-modern-icons img[src="images/misc/quote_icon.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/misc/quote_icon.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/misc/quote_icon.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/misc/quote_icon.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.quote}"); object-fit: contain; width: 18px !important; height: 11px !important; max-width: 18px !important; max-height: 11px !important; }
html.se-modern-icons img[src="images/buttons/reply_40b.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="/forums/images/buttons/reply_40b.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="http://sidelinien.dk/forums/images/buttons/reply_40b.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons img[src="https://sidelinien.dk/forums/images/buttons/reply_40b.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.reply}"); object-fit: contain; width: 16px !important; height: 16px !important; max-width: 16px !important; max-height: 16px !important; }
html.se-modern-icons a.threadstatus[data-se-thread-icon="old"]::after { background-image: url("${SVG_ICONS.threadStatusOld}"); }
html.se-modern-icons a.threadstatus[data-se-thread-icon="new"]::after { background-image: url("${SVG_ICONS.threadStatusNew}"); }
html.se-modern-icons a.threadstatus[data-se-thread-icon="dot-old"]::after { background-image: url("${SVG_ICONS.threadStatusDotOld}"); }
html.se-modern-icons a.threadstatus[data-se-thread-icon="dot-new"]::after { background-image: url("${SVG_ICONS.threadStatusDotNew}"); }
html.se-modern-icons a.threadstatus[data-se-thread-icon="lock-old"]::after { background-image: url("${SVG_ICONS.threadStatusLockOld}"); }
html.se-modern-icons a.threadstatus[data-se-thread-icon="lock-new"]::after { background-image: url("${SVG_ICONS.threadStatusLockNew}"); }
html.se-modern-icons a.threadstatus[data-se-thread-icon] { background-size: 0 0 !important; }
html.se-modern-icons a.threadstatus[data-se-thread-icon]::after { content: ""; display: block; width: 100%; height: 100%; min-height: 30px; background-repeat: no-repeat; background-position: center; background-size: 30px 30px; pointer-events: none; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/statusicon/forum_old-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/statusicon/forum_old-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/statusicon/forum_old-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/statusicon/forum_old-16.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.forumOld16Dark}"); object-fit: contain; width: 16px !important; height: 16px !important; max-width: 16px !important; max-height: 16px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/statusicon/forum_old-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/statusicon/forum_old-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/statusicon/forum_old-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/statusicon/forum_old-48.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.forumOld48Dark}"); object-fit: contain; width: 48px !important; height: 48px !important; max-width: 48px !important; max-height: 48px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/statusicon/forum_lock-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/statusicon/forum_lock-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/statusicon/forum_lock-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/statusicon/forum_lock-16.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.forumLock16Dark}"); object-fit: contain; width: 16px !important; height: 16px !important; max-width: 16px !important; max-height: 16px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/statusicon/forum_lock-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/statusicon/forum_lock-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/statusicon/forum_lock-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/statusicon/forum_lock-48.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.forumLock48Dark}"); object-fit: contain; width: 48px !important; height: 48px !important; max-width: 48px !important; max-height: 48px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/statusicon/category-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/statusicon/category-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/statusicon/category-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/statusicon/category-16.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.category16Dark}"); object-fit: contain; width: 16px !important; height: 16px !important; max-width: 16px !important; max-height: 16px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/statusicon/category-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/statusicon/category-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/statusicon/category-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/statusicon/category-48.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.category48Dark}"); object-fit: contain; width: 48px !important; height: 48px !important; max-width: 48px !important; max-height: 48px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/statusicon/forum_link-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/statusicon/forum_link-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/statusicon/forum_link-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/statusicon/forum_link-16.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.forumLink16Dark}"); object-fit: contain; width: 16px !important; height: 16px !important; max-width: 16px !important; max-height: 16px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/statusicon/forum_link-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/statusicon/forum_link-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/statusicon/forum_link-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/statusicon/forum_link-48.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.forumLink48Dark}"); object-fit: contain; width: 48px !important; height: 48px !important; max-width: 48px !important; max-height: 48px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/statusicon/subforum_old-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/statusicon/subforum_old-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/statusicon/subforum_old-48.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/statusicon/subforum_old-48.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.subforumOldDark}"); object-fit: contain; width: 12px !important; height: 11px !important; max-width: 12px !important; max-height: 11px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/statusicon/thread-16-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/statusicon/thread-16-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/statusicon/thread-16-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/statusicon/thread-16-right.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.threadOldDark}"); object-fit: contain; width: 16px !important; height: 16px !important; max-width: 16px !important; max-height: 16px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/statusicon/thread_lock-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/statusicon/thread_lock-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/statusicon/thread_lock-16.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/statusicon/thread_lock-16.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.threadLockDark}"); object-fit: contain; width: 16px !important; height: 15px !important; max-width: 16px !important; max-height: 15px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/statusicon/thread_dot-16-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/statusicon/thread_dot-16-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/statusicon/thread_dot-16-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/statusicon/thread_dot-16-right.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.threadDotDark}"); object-fit: contain; width: 16px !important; height: 16px !important; max-width: 16px !important; max-height: 16px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/statusicon/user-offline.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/statusicon/user-offline.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/statusicon/user-offline.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/statusicon/user-offline.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.userOfflineDark}"); object-fit: contain; width: 16px !important; height: 18px !important; max-width: 16px !important; max-height: 18px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/statusicon/user-online.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/statusicon/user-online.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/statusicon/user-online.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/statusicon/user-online.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.userOnlineDark}"); object-fit: contain; width: 16px !important; height: 18px !important; max-width: 16px !important; max-height: 18px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/buttons/lastpost-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/buttons/lastpost-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/buttons/lastpost-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/buttons/lastpost-right.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.lastPostDark}"); object-fit: contain; width: 12px !important; height: 10px !important; max-width: 12px !important; max-height: 10px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/buttons/viewpost-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/buttons/viewpost-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/buttons/viewpost-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/buttons/viewpost-right.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.lastPostDark}"); object-fit: contain; width: 12px !important; height: 10px !important; max-width: 12px !important; max-height: 10px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/buttons/collapse_40b.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/buttons/collapse_40b.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/buttons/collapse_40b.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/buttons/collapse_40b.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.collapseDark}"); object-fit: contain; width: 13px !important; height: 13px !important; max-width: 13px !important; max-height: 13px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/buttons/collapse_40b_collapsed.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/buttons/collapse_40b_collapsed.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/buttons/collapse_40b_collapsed.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/buttons/collapse_40b_collapsed.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.expandDark}"); object-fit: contain; width: 13px !important; height: 13px !important; max-width: 13px !important; max-height: 13px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/misc/navbit-home.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/misc/navbit-home.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/misc/navbit-home.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/misc/navbit-home.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.breadcrumbHomeDark}"); object-fit: contain; width: 12px !important; height: 12px !important; max-width: 12px !important; max-height: 12px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/misc/users_online.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/misc/users_online.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/misc/users_online.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/misc/users_online.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.usersOnlineDark}"); object-fit: contain; width: 16px !important; height: 16px !important; max-width: 16px !important; max-height: 16px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/misc/birthday.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/misc/birthday.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/misc/birthday.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/misc/birthday.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.birthdayDark}"); object-fit: contain; width: 16px !important; height: 16px !important; max-width: 16px !important; max-height: 16px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/misc/forum_stats.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/misc/forum_stats.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/misc/forum_stats.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/misc/forum_stats.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.forumStatsDark}"); object-fit: contain; width: 16px !important; height: 16px !important; max-width: 16px !important; max-height: 16px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/misc/legend.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/misc/legend.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/misc/legend.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/misc/legend.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.legendDark}"); object-fit: contain; width: 16px !important; height: 16px !important; max-width: 16px !important; max-height: 16px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/cms/widget-comment.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/cms/widget-comment.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/cms/widget-comment.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/cms/widget-comment.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.widgetCommentDark}"); object-fit: contain; width: 16px !important; height: 16px !important; max-width: 16px !important; max-height: 16px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/misc/tab-expanded-left.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/misc/tab-expanded-left.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/misc/tab-expanded-left.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/misc/tab-expanded-left.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.sidebarExpandedDark}"); object-fit: contain; width: 28px !important; height: 36px !important; max-width: 28px !important; max-height: 36px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/misc/tab-collapsed-left.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/misc/tab-collapsed-left.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/misc/tab-collapsed-left.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/misc/tab-collapsed-left.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.sidebarCollapsedDark}"); object-fit: contain; width: 28px !important; height: 36px !important; max-width: 28px !important; max-height: 36px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/misc/tag.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/misc/tag.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/misc/tag.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/misc/tag.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.tagDark}"); object-fit: contain; width: 15px !important; height: 14px !important; max-width: 15px !important; max-height: 14px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/pagination/next-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/pagination/next-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/pagination/next-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/pagination/next-right.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.paginationNextDark}"); object-fit: contain; width: 15px !important; height: 15px !important; max-width: 15px !important; max-height: 15px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/pagination/last-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/pagination/last-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/pagination/last-right.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/pagination/last-right.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.paginationLastDark}"); object-fit: contain; width: 15px !important; height: 15px !important; max-width: 15px !important; max-height: 15px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/buttons/sortarrow-asc.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/buttons/sortarrow-asc.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/buttons/sortarrow-asc.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/buttons/sortarrow-asc.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.sortAscendingDark}"); object-fit: contain; width: 12px !important; height: 7px !important; max-width: 12px !important; max-height: 7px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/buttons/sortarrow-desc.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/buttons/sortarrow-desc.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/buttons/sortarrow-desc.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/buttons/sortarrow-desc.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.sortDescendingDark}"); object-fit: contain; width: 12px !important; height: 7px !important; max-width: 12px !important; max-height: 7px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/buttons/firstnew.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/buttons/firstnew.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/buttons/firstnew.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/buttons/firstnew.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.firstNewDark}"); object-fit: contain; width: 12px !important; height: 12px !important; max-width: 12px !important; max-height: 12px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/buttons/multiquote_40b.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/buttons/multiquote_40b.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/buttons/multiquote_40b.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/buttons/multiquote_40b.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.multiQuoteDark}"); object-fit: contain; width: 16px !important; height: 16px !important; max-width: 16px !important; max-height: 16px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/misc/quote_icon.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/misc/quote_icon.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/misc/quote_icon.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/misc/quote_icon.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.quoteDark}"); object-fit: contain; width: 18px !important; height: 11px !important; max-width: 18px !important; max-height: 11px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="images/buttons/reply_40b.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="/forums/images/buttons/reply_40b.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="http://sidelinien.dk/forums/images/buttons/reply_40b.png"]:not([name="dbtech_vbshout_active"]),
html.se-modern-icons[data-darkreader-scheme="dark"] img[src="https://sidelinien.dk/forums/images/buttons/reply_40b.png"]:not([name="dbtech_vbshout_active"]) { content: url("${SVG_ICONS.replyDark}"); object-fit: contain; width: 16px !important; height: 16px !important; max-width: 16px !important; max-height: 16px !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] a.threadstatus[data-se-thread-icon="old"]::after { background-image: url("${SVG_ICONS.threadStatusOldDark}"); }
html.se-modern-icons[data-darkreader-scheme="dark"] a.threadstatus[data-se-thread-icon="dot-old"]::after { background-image: url("${SVG_ICONS.threadStatusDotOldDark}"); }
html.se-modern-icons[data-darkreader-scheme="dark"] a.threadstatus[data-se-thread-icon="lock-old"]::after { background-image: url("${SVG_ICONS.threadStatusLockOldDark}"); }

/* Align forum icons without changing the native table-cell layout. */
/* Sidebar toggle: keep the original hit target and native state handling. */
html.se-modern-icons #sidebar_button {
    cursor: pointer;
}
@media (min-width: 1000px) {
    html.se-modern-icons #sidebar_button {
        translate: -6px 0;
    }
}

html.se-modern-icons .foruminfo.td:has(> img.forumicon):has(> .forumdata) {
    position: relative !important;
    vertical-align: middle !important;
}
html.se-modern-icons .foruminfo.td:has(> .forumdata) > img.forumicon {
    position: absolute !important;
    float: none !important;
    top: 50% !important;
    left: 10px !important;
    transform: translateY(-50%) !important;
    margin: 0 !important;
}
/* Preserve native forumdata width, padding and text offsets. */
/* Keep thread columns intact; centre the icon against title and author. */
html.se-modern-icons .threadinfo:has(> a.threadstatus[data-se-thread-icon]) {
    display: flex !important;
    align-items: center !important;
    gap: 8px;
}
html.se-modern-icons .threadinfo > a.threadstatus[data-se-thread-icon] {
    position: relative !important;
    inset: auto !important;
    float: none !important;
    flex: 0 0 30px !important;
    width: 30px !important;
    height: 30px !important;
    margin: 0 0 0 8px !important;
    padding: 0 !important;
}
html.se-modern-icons .threadinfo:has(> a.threadstatus[data-se-thread-icon]) > .inner {
    flex: 1 1 0% !important;
    width: auto !important;
    min-width: 0 !important;
    margin-left: 0 !important;
    padding-left: 0 !important;
}
/* Keep action geometry and icon rendering on the actual native links. */
html.se-modern-icons .forumrow ul.forumactionlinks > li.forumactionlink:is(.rsslink, .subslink, [data-se-action-icon="unsubscribed"], :has(> a[href*="do=removesubscription"])) {
    float: none !important;
    clear: both !important;
    position: relative !important;
    width: 18px !important;
    height: 18px !important;
    box-sizing: border-box !important;
    margin: 0 10px 0 auto !important;
    padding: 0 !important;
    background-size: 0 0 !important;
    overflow: visible !important;
}
/* Unsubscribe uses a different native class; suppress its legacy artwork. */
html.se-modern-icons .forumrow ul.forumactionlinks > li.forumactionlink:has(> a[href*="do=removesubscription"]) {
    background-image: none !important;
}
html.se-modern-icons .forumrow ul.forumactionlinks > li.forumactionlink:has(> a[href*="do=removesubscription"])::before,
html.se-modern-icons .forumrow ul.forumactionlinks > li.forumactionlink:has(> a[href*="do=removesubscription"])::after {
    content: none !important;
}
html.se-modern-icons .forumrow ul.forumactionlinks > li.forumactionlink.rsslink {
    margin-top: 3px !important;
    margin-bottom: 3px !important;
}
html.se-modern-icons .forumrow ul.forumactionlinks > li.forumactionlink:is(.rsslink, .subslink, [data-se-action-icon="unsubscribed"], :has(> a[href*="do=removesubscription"])) > a {
    display: block !important;
    position: relative !important;
    top: auto !important;
    left: auto !important;
    right: auto !important;
    bottom: auto !important;
    width: 18px !important;
    height: 18px !important;
    box-sizing: border-box !important;
    padding: 0 !important;
    margin: 0 !important;
    overflow: hidden !important;
    white-space: nowrap !important;
    text-indent: -9999px !important;
    background-color: transparent !important;
    background-repeat: no-repeat !important;
    background-position: center !important;
    background-size: 14px 14px !important;
    visibility: visible !important;
    opacity: 1 !important;
}
html.se-modern-icons .forumrow ul.forumactionlinks > li.forumactionlink.rsslink > a,
html.se-modern-icons .forumrow ul.forumactionlinks > li.forumactionlink[data-se-action-icon="rss"] > a { background-image: url("${SVG_ICONS.rss}") !important; }
html.se-modern-icons .forumrow ul.forumactionlinks > li.forumactionlink[data-se-action-icon="subscribed"] > a,
html.se-modern-icons .forumrow li:has(> a[href*="subscription.php"][href*="do=addsubscription"]) > a { background-image: url("${SVG_ICONS.subscribe}") !important; }
html.se-modern-icons .forumrow ul.forumactionlinks > li.forumactionlink[data-se-action-icon="unsubscribed"] > a,
html.se-modern-icons .forumrow li:has(> a[href*="subscription.php"][href*="do=removesubscription"]) > a { background-image: url("${SVG_ICONS.unsubscribe}") !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] .forumrow ul.forumactionlinks > li.forumactionlink.rsslink > a,
html.se-modern-icons[data-darkreader-scheme="dark"] .forumrow ul.forumactionlinks > li.forumactionlink[data-se-action-icon="rss"] > a { background-image: url("${SVG_ICONS.rssDark}") !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] .forumrow ul.forumactionlinks > li.forumactionlink[data-se-action-icon="subscribed"] > a,
html.se-modern-icons[data-darkreader-scheme="dark"] .forumrow li:has(> a[href*="subscription.php"][href*="do=addsubscription"]) > a { background-image: url("${SVG_ICONS.subscribeDark}") !important; }
html.se-modern-icons[data-darkreader-scheme="dark"] .forumrow ul.forumactionlinks > li.forumactionlink[data-se-action-icon="unsubscribed"] > a,
html.se-modern-icons[data-darkreader-scheme="dark"] .forumrow li:has(> a[href*="subscription.php"][href*="do=removesubscription"]) > a { background-image: url("${SVG_ICONS.unsubscribeDark}") !important; }

/* Native post controls: preserve anchors and image state. */
html.se-modern-icons .postfoot a:is(.quickreply,.newreply,.multiquote,.post_thanks_button,.report) { background-image: none !important; padding-left: 0 !important; }
html.se-modern-icons .postfoot a:is(.quickreply,.newreply,.multiquote) > img { display: none !important; }
html.se-modern-icons .postfoot a:is(.quickreply,.newreply,.multiquote,.post_thanks_button,.report)::before, html.se-modern-icons #tag_edit_link::before { content: ""; display: inline-block; width: 16px; height: 16px; vertical-align: middle; background-color: currentColor; mask-size: contain; mask-repeat: no-repeat; mask-position: center; margin-right: 4px; }
html.se-modern-icons .postfoot a.quickreply::before { mask-image: url("${SVG_ICONS.postQuickReply}"); }
html.se-modern-icons .postfoot a.newreply::before { mask-image: url("${SVG_ICONS.postQuote}"); }
html.se-modern-icons .postfoot a.multiquote::before { mask-image: url("${SVG_ICONS.postMultiQuote}"); }
html.se-modern-icons .postfoot a.post_thanks_button::before { mask-image: url("${SVG_ICONS.postThanks}"); }
html.se-modern-icons .postfoot a.report::before { mask-image: url("${SVG_ICONS.postReport}"); }
html.se-modern-icons #tag_edit_link::before { mask-image: url("${SVG_ICONS.tagEdit}"); }
html.se-modern-icons .postfoot a:is(.report,.multiquote)::before { margin-right: 0; }
/* v0.9.22: align action text and icons on a common centreline. */
html.se-modern-icons .postfoot a:is(.quickreply,.newreply,.multiquote,.post_thanks_button,.report) {
    display: inline-flex !important;
    align-items: center;
    justify-content: center;
    gap: 4px;
    vertical-align: middle;
    line-height: 1.25 !important;
    min-height: 18px;
}
html.se-modern-icons .postfoot a:is(.quickreply,.newreply,.multiquote,.post_thanks_button,.report)::before {
    flex: 0 0 16px;
    margin: 0 !important;
    vertical-align: initial;
}
html.se-modern-icons .postfoot a:is(.report,.multiquote) { gap: 0; font-size: 0; }
/* v0.9.25: use the same five-star graphics in the native rating popup. */
html.se-modern-icons #showthread_threadrate_form .rating:is(.r1,.r1_right,.r2,.r2_right,.r3,.r3_right,.r4,.r4_right,.r5,.r5_right) {
    display: inline-block !important;
    background-size: 75px 15px !important;
    background-repeat: no-repeat !important;
    background-position: left center !important;
    padding-left: 85px !important;
    min-height: 15px;
}
html.se-modern-icons #showthread_threadrate_form .rating:is(.r1, .r1_right) { background-image: url("${SVG_ICONS.rating1}") !important; }
html.se-modern-icons #showthread_threadrate_form .rating:is(.r2, .r2_right) { background-image: url("${SVG_ICONS.rating2}") !important; }
html.se-modern-icons #showthread_threadrate_form .rating:is(.r3, .r3_right) { background-image: url("${SVG_ICONS.rating3}") !important; }
html.se-modern-icons #showthread_threadrate_form .rating:is(.r4, .r4_right) { background-image: url("${SVG_ICONS.rating4}") !important; }
html.se-modern-icons #showthread_threadrate_form .rating:is(.r5, .r5_right) { background-image: url("${SVG_ICONS.rating5}") !important; }
/* Preserve the native rating image and its metadata; replace only its rendering. */
html.se-modern-icons .threadbit img[src$="/rating_1.png"], html.se-modern-icons .threadbit img[src$="/rating_1.gif"], html.se-modern-icons .threadbit img[src$="/rating-1.png"], html.se-modern-icons .threadbit img[src$="/rating-1.gif"] { content: url("${SVG_ICONS.rating1}"); width: 76px !important; height: auto !important; }
html.se-modern-icons .threadbit .rating1 > .threadinfo > .inner > h3.threadtitle { background-image: url("${SVG_ICONS.rating1}") !important; background-size: 75px 15px !important; padding-right: 85px !important; }
html.se-modern-icons .threadbit img[src$="/rating_2.png"], html.se-modern-icons .threadbit img[src$="/rating_2.gif"], html.se-modern-icons .threadbit img[src$="/rating-2.png"], html.se-modern-icons .threadbit img[src$="/rating-2.gif"] { content: url("${SVG_ICONS.rating2}"); width: 76px !important; height: auto !important; }
html.se-modern-icons .threadbit .rating2 > .threadinfo > .inner > h3.threadtitle { background-image: url("${SVG_ICONS.rating2}") !important; background-size: 75px 15px !important; padding-right: 85px !important; }
html.se-modern-icons .threadbit img[src$="/rating_3.png"], html.se-modern-icons .threadbit img[src$="/rating_3.gif"], html.se-modern-icons .threadbit img[src$="/rating-3.png"], html.se-modern-icons .threadbit img[src$="/rating-3.gif"] { content: url("${SVG_ICONS.rating3}"); width: 76px !important; height: auto !important; }
html.se-modern-icons .threadbit .rating3 > .threadinfo > .inner > h3.threadtitle { background-image: url("${SVG_ICONS.rating3}") !important; background-size: 75px 15px !important; padding-right: 85px !important; }
html.se-modern-icons .threadbit img[src$="/rating_4.png"], html.se-modern-icons .threadbit img[src$="/rating_4.gif"], html.se-modern-icons .threadbit img[src$="/rating-4.png"], html.se-modern-icons .threadbit img[src$="/rating-4.gif"] { content: url("${SVG_ICONS.rating4}"); width: 76px !important; height: auto !important; }
html.se-modern-icons .threadbit .rating4 > .threadinfo > .inner > h3.threadtitle { background-image: url("${SVG_ICONS.rating4}") !important; background-size: 75px 15px !important; padding-right: 85px !important; }
html.se-modern-icons .threadbit img[src$="/rating_5.png"], html.se-modern-icons .threadbit img[src$="/rating_5.gif"], html.se-modern-icons .threadbit img[src$="/rating-5.png"], html.se-modern-icons .threadbit img[src$="/rating-5.gif"] { content: url("${SVG_ICONS.rating5}"); width: 76px !important; height: auto !important; }
html.se-modern-icons .threadbit .rating5 > .threadinfo > .inner > h3.threadtitle { background-image: url("${SVG_ICONS.rating5}") !important; background-size: 75px 15px !important; padding-right: 85px !important; }
/* Native selected multi-quote image remains the source of truth. */
html.se-modern-icons .postfoot a.multiquote:has(img[src*="multiquote"][src*="on"])::before,
html.se-modern-icons .postfoot a.multiquote:has(img[src*="multiquote"][src*="selected"])::before { background-color: #31854d; }
html.se-modern-icons .postfoot a.multiquote:has(img:not([src$="/multiquote_40b.png"]))::before { display: none !important; }
html.se-modern-icons .postfoot a.multiquote > img:not([src$="/multiquote_40b.png"]) { display: inline-block !important; width: 16px !important; height: 16px !important; }
            `;
            document.head.appendChild(style);
        }
        const enabled = Boolean(settings.modernIcons) && !popoutMode;
        document.documentElement.classList.toggle('se-modern-icons', enabled);
        updateProfileImageFallbacks(enabled || Boolean(settings.modernLayout));
        const root = enabled ? (document.querySelector('#content') || document.body) : null;
        if (threadIconRoot !== root || !enabled) {
            threadIconObserver?.disconnect();
            threadIconObserver = null;
            threadIconRoot = null;
        }
        if (!enabled) {
            document.querySelectorAll('[data-se-thread-icon]').forEach(link => delete link.dataset.seThreadIcon);
            document.querySelectorAll('[data-se-action-icon]').forEach(item => delete item.dataset.seActionIcon);
            return;
        }
        updateThreadIcons();
        updateForumActionIcons();
        // Reuse the observer when settings are reapplied to the same content root.
        if (!root || threadIconObserver) return;
        threadIconRoot = root;
        threadIconObserver = new MutationObserver(records => {
            if (records.some(record => {
                const el = record.target;
                return el.nodeType === 1 && (el.matches('a.threadstatus, li.forumactionlink') || el.closest('li.forumactionlink') || el.querySelector('a.threadstatus, li.forumactionlink'));
            })) {
                updateThreadIcons();
                updateForumActionIcons();
            }
        });
        threadIconObserver.observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'style', 'href'] });
    }

    // Danish UI corrections. Never replace text globally or rebuild native links.
    const translationRules = [
        // Profile: generated controls and labels only, not member names or field values.
        ['#member_content #activitystream-tab', {'My Activity':'Min aktivitet'}],
        ['#member_content #aboutme-tab', {'About Me':'Om mig'}],
        ['#member_content #friends-tab, #member_content #asfriend a', {'Friends':'Venner'}],
        ['#member_content #asall a', {'All':'Alle'}],
        ['#member_content #asphoto a', {'Photos':'Billeder'}],
        ['#member_content #usermenu a, #member_content #usermenu img', {'Send Private Message':'Send privat besked','Find latest posts':'Find seneste indlæg','Find latest started threads':'Find seneste oprettede tråde','Add to Ignore List':'Tilføj til ignoreringslisten','Add as Friend':'Tilføj som ven','Bruger noter':'Brugernoter'}],
        ['#member_content :is(#view-stats_mini,#view-stats,#view-contactinfo) dl.stats > dt', {'Current Activity':'Nuværende aktivitet','This Page':'Profilside','Total indlæg':'Antal indlæg','Posts Per Day':'Indlæg pr. dag','Total Thanks':'Afgivne Enig!-klik'}],
        ['#member_content :is(#view-stats_mini,#view-stats,#view-contactinfo) dl.stats > dt', {'Current Activity:':'Nuværende aktivitet:','This Page:':'Profilside:','Total indlæg:':'Antal indlæg:','Posts Per Day:':'Indlæg pr. dag:','Total Thanks:':'Afgivne Enig!-klik:'}],
        ['#member_content #view-stats_mini h5', {'Mini Statistics':'Medlemsinformation'}],
        ['#member_content .friends_mini h5 > a', {'More':'Vis flere','Edit':'Rediger'}],
        ['#member_content #view-albums h5, #member_content #view-albums h5 > a', {'Albums':'Albummer','Add Album':'Opret album'}],
        ['#member_content #view-albums .member_blockrow', {'You have not created any albums':'Du har ikke oprettet nogen albummer','This user has not created any albums':'Brugeren har ikke oprettet nogen albummer'}],
        ['#member_content #sidebar_container .groups h5 > a', {'Join Groups':'Tilmeld grupper'}],
        ['#member_content #view-groups .member_blockrow', {'You are not a member of any groups':'Du er ikke medlem af nogen grupper','This user is not a member of any groups':'Brugeren er ikke medlem af nogen grupper'}],
        ['#member_content #view-visitors h5', {'Recent Visitors':'Seneste besøgende'}],
        ['#member_content #view-aboutme > a.floatright', {'View your "About Me" as seen by everyone else':'Se din profil, som andre ser den'}],
        ['#member_content #about-me', {'Basic Information':'Grundlæggende oplysninger'}],
        ['#member_content #view-statistics', {'Statistics':'Statistik'}],
        ['#member_content #view-stats h5', {'Total indlæg':'Antal indlæg','Bruger noter':'Brugernoter','Total Thanks':'Enig!-statistik','General Information':'Generelle oplysninger'}],
        ['#member_content #view-stats a[href^="usernote.php"]', {'Post a User Note':'Skriv en brugernote'}],
        ['#member_content #view-friends-content > a.floatright', {'Edit Your Friends List':'Rediger venneliste'}],
        ['#member_content #view-friends-content .breakfriendship a', {'Break Friendship':'Fjern ven'}],
        ['#member_content #view-aboutme :is(button,input[type="button"],input[type="submit"])', {'Save':'Gem','Cancel':'Fortryd'}],
        ['#member_content #newactivitylink', {'New Activity (':'Ny aktivitet ('}],
        ['#member_content #newactivity_nomore span', {'Please reload this page to view the 200+ new activity items that have been created.':'Genindlæs siden for at se de over 200 nye aktiviteter.'}],
        ['#member_content #olderactivity .block2', {'Older Activity':'Ældre aktivitet'}],
        // Advanced Search: native controls only; never translate user-created tags or prefixes.
        ["#searchtypeswitcher > li > a", {"Search Single Content Type": "Søg i én indholdstype", "Search Multiple Content Types": "Søg i flere indholdstyper"}],
        [":is(#searchform, .blockbody:has(#searchform)) h3.blocksubhead", {"Search In": "Søg i", "Search For": "Søg efter", "Search for Posts": "Søg efter indlæg", "Search for Forums": "Søg efter fora", "Search for Groups": "Søg efter grupper", "Search for Group Messages": "Søg efter gruppemeddelelser", "Additional Options": "Avancerede indstillinger"}],
        [":is(#searchform, .blockbody:has(#searchform)) .blockrow > label, #searchform .checkradio label, #searchform .multifield label", {"Search Type:": "Indholdstype:", "Search Types:": "Indholdstyper:", "Search Type": "Indholdstype", "Search Types": "Indholdstyper", "All Types": "Alle indholdstyper", "Posts": "Indlæg", "Forums": "Fora", "Groups": "Grupper", "Group Messages": "Gruppemeddelelser", "Tag:": "Emneord:", "Search by Prefix:": "Søg efter præfiks:", "Find emner med:": "Find tråde med:", "Find Posts": "Find indlæg", "Find posts:": "Find indlæg:", "Find Posts:": "Find indlæg:", "Sort Results by": "Sortér resultater efter", "Sort Results by:": "Sortér resultater efter:", "Emner": "Tråde"}],
        [":is(#searchform, .blockbody:has(#searchform)) select:is([name=\"contenttypeid\"],[name=\"searchtype\"],#contenttypeid,#searchtype) option[value]", {"Posts": "Indlæg", "Forums": "Fora", "Groups": "Grupper", "Group Messages": "Gruppemeddelelser", "All Types": "Alle indholdstyper", "Events": "Begivenheder", "Albums": "Album", "Visitor Messages": "Besøgsmeddelelser"}],
        ["#searchform select[name=\"prefixchoice[]\"] option[value=\"\"], #searchform select[name=\"prefixchoice[]\"] option[value=\"-2\"], #searchform select[name=\"prefixchoice[]\"] option[value=\"-1\"]", {"(any thread)": "(alle tråde)", "(any prefix)": "(alle præfikser)", "(no prefix)": "(uden præfiks)"}],
        ["#searchform select[name=\"titleonly\"] option[value]", {"Søg hele meddelelsen": "Søg i hele indlægget", "Søg kun i overskrifter": "Søg kun i titler"}],
        ["#searchform select[name=\"starteronly\"] option[value]", {"Find meddelelser af bruger": "Find indlæg af bruger", "Find emner startet af bruger": "Find tråde startet af bruger"}],
        ["#searchform select[name=\"searchdate\"] option[value]", {"Alle dato'er": "Alle datoer"}],
        ["#searchform select[name=\"sortby\"] option[value]", {"Relevance": "Relevans", "Emne start dato": "Trådens oprettelsesdato", "Sidste post dato": "Seneste indlægsdato"}],
        ["#searchform select[name=\"order\"] option[value]", {"in Descending Order": "Faldende rækkefølge", "in Ascending Order": "Stigende rækkefølge"}],
        ["#searchform select[name=\"saveprefs\"] option[value]", {"Gem søge indstillinger": "Gem søgeindstillinger", "Nulstil søge indstillinger": "Nulstil søgeindstillinger"}],
        ["#searchform select[name=\"replyless\"] option[value]", {"Med mest": "Med højst"}],
        ["#searchform_tagcloud h2.blockhead", {"Search Tag Cloud": "Populære emneord"}],
        ['#showthread_threadrate_form #threadrating_current .rating', {'Current Rating':'Nuværende vurdering'}],
        ['body:has(#thread_info) :is(#pagetitle, #pagetitle h1, #pagetitle h2, #pagetitle span, h1.pagetitle, h2.pagetitle, .pagetitle span, h1, h2, h1 > span, h2 > span)', {'Emner:':'Tråd:','Emne:':'Tråd:'}],
        ['body:has(#thread_info) a.popupctrl', {'Vurder dette emne':'Vurdér denne tråd','Vurdér dette emne':'Vurdér denne tråd','Vurder denne tråd':'Vurdér denne tråd'}],
        ['a[href*="post_thanks.php"][href*="remove"], a[id^="post_thanks_remove"], [id^="post_thanks_box_"] a', {'Remove Your Thanks':'Fortryd Enig!'}],
        ['.options_block .blockhead, .collapse > h4.blockhead', {'Regler for meddelelser':'Regler for indlæg'}],
        ['#forumrules .bbcodeblock a', {'Smilies':'Smileys'}],
        ['#forumrules .bbcodeblock li', {'code is':'-kode er','kode er':'-kode er','HTML kode er':'HTML-kode er'}],
        ['.postfoot a.multiquote', {'Multi-Quote This Message':'Citér flere indlæg'}],
        ['#thread_info .blockhead', {'Thread Information':'Trådoplysninger','Lignende emner':'Lignende tråde','Tags for this Thread':'Emneord for denne tråd'}],
        ['#thread_onlineusers h5', {'Users Browsing this Thread':'Brugere i denne tråd'}],
        ['#thread_info #tag_edit_link', {'Add / Edit Tags':'Tilføj / redigér emneord'}],
        ['#thread_tags_list a[href="tags.php"]', {'View Tag Cloud':'Vis emneordssky'}],
        ['#content > .navlinks > a[href*="do=markread"]', {'Marker Fora som Gamle':'Markér fora som læst'}],
        ['#wgo_onlineusers > h3.blocksubhead', {'Nuværende aktive brugere':'Aktive brugere'}],
        ['#wgo_stats > h3.blocksubhead', {'FCKFC Forum Statistikker':'Forumstatistik'}],
        ['#wgo_stats dt', {'Emner':'Tråde'}],
        ['#wgo_onlineusers > div > p', {'There are currently':'Der er i øjeblikket'}],
        ['#wgo_legend #icon_legends > dd', {'Contains unread forum posts':'Indeholder ulæste indlæg','Contains no unread forum posts':'Ingen ulæste indlæg','Forumet er lukket for nye meddelelser':'Forummet er lukket for nye indlæg','Forum is a Link':'Forummet er et link'}],
        ['#footer_links > li > a[href$="#top"]', {'Top':'Til toppen'}],
        ['#dbtech_shoutbox1 [name="dbtech_vbshout_tab"][data-tabid="shouts"]', {'Shoutbox':'Skakten'}],
        ['.threadlisthead .threadtitle > a[href*="sort=postusername"], span.threadtitle > a[href*="sort=postusername"]', {'Emnet er startet af':'Tråden er startet af'}],
        ['#sel_sort > option[value="postusername"]', {'Emnet er startet af':'Tråden er startet af'}],
        ['#sel_sort > option[value="title"]', {'Emne titel':'Trådens titel'}],
        ['#sel_sort > option[value="dateline"]', {'Thread Start Time':'Trådens oprettelsestidspunkt'}],
        ['#toplinks > ul.isuser > li.popupmenu .popupbody, #toplinks > ul.isuser > li.popupmenu .popupbody :is(li,a,span,div)', {'No new messages':'Ingen nye meddelelser'}],
        ['.forumhead, .forumhead span, .forumhead h2, .threadlisthead, .threadlisthead span, .threadlisthead div, .threadlisthead li', {'Emner / Indlæg':'Tråde / Indlæg','Titel / Emnet er startet af':'Titel / Tråden er startet af','Titel / Emnet er startet af:':'Titel / Tråden er startet af:'}],
        ['.forumrow :is(.forumstats,.forumstats_2) li, #wgo_stats dt, #wgo_stats span, #wgo_stats div, #wgo_stats p', {'Emner:':'Tråde:'}],
        ['a.newcontent_textcontrol, a.newcontent_text', {'Post ny emne':'Opret ny tråd','Post nyt emne':'Opret ny tråd','Besvar dette emne':'Besvar denne tråd','+ Besvar dette emne':'+ Besvar denne tråd','+ Post ny emne':'+ Opret ny tråd'}],
        ['#threadtoolbar a.popupctrl, .threadtoolbar a.popupctrl, #threadtools a.popupctrl, #threadsearch a.popupctrl, .thread_controls a.popupctrl', {'Søg i emnet':'Søg i tråden'}],
        ['#forum_icon_legend li, #forum_icon_legend li img', {'Emnet er lukket':'Tråden er lukket','Du har indlæg i dette emne':'Du har indlæg i denne tråd','Luk emnet.':'Luk tråden.','Emnet indeholder et indlæg skrevet af dig':'Tråden indeholder et indlæg skrevet af dig'}],
        ['#dbtech_shoutbox1 .dbtech_vbshout_tabcontainer, #dbtech_shoutbox1 .dbtech_vbshout_tabcontainer :is(span,a,li)', {'Shoutbox':'Skakten'}],
        ['#toplinks .welcomelink', {'Welcome,':'Velkommen,'}],
        ['#toplinks > ul.isuser > li.popupmenu > a.popupctrl', {'Notifications':'Notifikationer'}],
        ['#toplinks > ul.isuser > li:not(.welcomelink) > a[href^="member.php"]', {'My Profile':'Min profil'}],
        ['#toplinks > ul.isuser > li > a[href^="login.php?do=logout"]', {'Log Ud':'Log ud','Log Out':'Log ud'}],
        ['#vbtab_whatsnew > a.navtab', {"What's New?":'Seneste aktivitet'}],
        ['#vbflink_newposts > a', {'New Posts':'Nye meddelelser'}],
        ['#vbnew_activitystream > a', {'Activity Stream':'Seneste aktivitet'}],
        ['#vbnew_newposts > a', {'New Posts':'Nye meddelelser'}],
        ['#vbnew_groupm > a', {'New Group Messages':'Nye gruppemeddelelser'}],
        ['#vbnew_events > a', {'New Events':'Nye begivenheder'}],
        ['#vbnew_mfr > a', {'Mark Forums Read':'Marker fora som læst'}],
        ['#streamfilter, #streamfilter *', {
            'SORT BY':'SORTÉR EFTER','Sort By':'Sortér efter','Sort by':'Sortér efter',
            'Recent':'Seneste','Popular':'Populære','TIME':'PERIODE','Time':'Periode',
            'Anytime':'Alle tidspunkter','Last 7 Days':'Seneste 7 dage','Last 30 Days':'Seneste 30 dage',
            'SHOW':'VIS','Show':'Vis','Photos':'Billeder','Groups':'Grupper','Forum':'Fora','Today':'I dag'
        }],
        ['.activitystream .filterbar', {'Filter by:':'Aktive filtre:'}],
        ['.activitystream .filterbar > .filtertype', {'Recent':'Seneste','Popular':'Populære','Anytime':'Alle tidspunkter','Today':'I dag','Last 7 Days':'Seneste 7 dage','Last 30 Days':'Seneste 30 dage','Photos':'Billeder','Forum':'Fora','Groups':'Grupper'}],
        ['.activitystream .filterbar > a', {'Clear All':'Nulstil filtre'}],
        ['#moreactivitylink, #moreactivitylink span', {'More Activity':'Indlæs flere'}],
        ['#moreactivity_container #noresults', {'No More Results':'Ikke flere resultater','Ingen flere resultater':'Ikke flere resultater'}],
        ['#moreactivity_container #noactivity', {'No Recent Activity':'Ingen seneste aktivitet'}],
        ['body:has(.activitystream) #breadcrumb .navbit > a', {'Home':'Forside'}],
        ['body:has(.activitystream) #breadcrumb .lastnavbit > span, body:has(.activitystream) :is(h1,h2).pagetitle, .activitystream > :is(h1,h2), body:has(.activitystream) #pagetitle > :is(h1,h2)', {'Activity Stream':'Seneste aktivitet'}],
        ['.forumrow .forumactionlinks > li.rsslink > a', {"View this forum's RSS feed":'Vis dette forums RSS-feed'}],
        ['.forumrow .forumactionlinks > li.subslink > a', {'Subscribe to This Forum':'Abonnér på dette forum'}],
        ['#vbflink_pms > a', {'Private Messages':'Private meddelelser'}],
        ['#vbflink_calendar > a', {'Calendar':'Kalender'}],
        ['#vbmenu_community > a', {'Community':'Fællesskab'}],
        ['#vbmenu_actions > a', {'Forum Actions':'Forumhandlinger'}],
        ['#vbmenu_qlinks > a', {'Quick Links':'Genveje'}],
        ['#navtabs > ul > li > ul > li > a', {
            'Groups':'Grupper','Albums':'Album','Friends & Contacts':'Venner og kontakter','Member List':'Medlemsliste',
            'Mark Forums Read':'Markér fora som læst','General Settings':'Generelle indstillinger','Edit Profile':'Redigér profil',
            "Today's Posts":'Dagens indlæg','Subscribed Threads':'Abonnerede tråde','Open Contacts Popup':'Åbn kontaktliste',"Who's Online":'Hvem er online?'
        }],
        ['.forumhead, .forumhead span, .forumhead h2, .threadlisthead, .threadlisthead span, .threadlisthead a, .threadlisthead div, .threadlisthead li', {'Threads / Posts':'Tråde / Indlæg','Last Post By':'Sidste indlæg af','Seneste indlæg af':'Sidste indlæg af','Sidste Meddelelse':'Sidste indlæg','Sidste Meddelelse:':'Sidste indlæg:'}],
        ['.threadmeta .author .label', {'Started by':'Oprettet af'}],
        ['.threadlastpost .lastpostby', {'Last Post By':'Sidste indlæg af','Seneste indlæg af':'Sidste indlæg af','Sidste Meddelelse':'Sidste indlæg','Sidste Meddelelse:':'Sidste indlæg:'}],
        ['#sidebar .blocksubhead .blocktitle', {'New Forum Posts':'Nye forumindlæg','Tag Cloud':'Emneord'}],
        ['#wgo .blocksubhead, .wgo_block .blocksubhead, #wgo .blocksubhead span, .wgo_block .blocksubhead span, .collapse > h4.blockhead', {'Icon Legend':'Ikonforklaring','Forum Information and Options':'Foruminformation og indstillinger','Thread Display Options':'Visningsindstillinger'}],
        ['#forum_info, #forum_info :is(dt,h4,h5,h6,p,div,span,strong,label)', {'Moderators of this Forum':'Moderatorer for dette forum','Moderators of this Forum:':'Moderatorer for dette forum:'}],
        ['#forum_options, #forum_options :is(label,legend,dt,h4,h5,h6,span,strong,p,div)', {'Show threads from the...':'Vis tråde fra ...','Sort threads by:':'Sortér tråde efter:','Order threads in...':'Sortering','Order threads in ...':'Sortering','Order threads in…':'Sortering'}],
        ['#posting_rules li, #posting_rules a', {'You may post new threads':'Du må oprette nye tråde','You may post replies':'Du må svare i tråde','You may post attachments':'Du må vedhæfte filer','You may edit your posts':'Du må redigere dine indlæg','Forum Rules':'Forumregler'}],
        ['#wgo li, #forum_icon_legend li', {'Contains unread forum posts':'Indeholder ulæste indlæg','Contains no unread forum posts':'Ingen ulæste indlæg','Forum is a Link':'Forummet er et link'}],
        ['#threadtoolbar a.popupctrl, .threadtoolbar a.popupctrl, #threadtools a.popupctrl, #threadsearch a.popupctrl, #thread_display a.popupctrl, .thread_controls a.popupctrl', {'Search Thread':'Søg i tråden','Display':'Visning'}],
        ['.popupbody:has(> #popupsearch) .submitoptions label', {'Vis emner':'Vis tråde','Show Posts':'Vis indlæg','Show Threads':'Vis tråde'}],
        ['.pagination .jumptopage label', {'Jump to page:':'Gå til side:'}],
        ['#dbtech_shoutbox1 .dbtech_vbshout_tabcontainer a, #dbtech_shoutbox1 .dbtech_vbshout_tabcontainer li', {'Shoutbox':'Skakten'}],
        ['#dbtech_shoutbox1 [name="dbtech_vbshout_everyone"], #dbtech_shoutbox1 [name="dbtech_vbshout_resettarget"]', {'Everyone':'Alle'}],
        ['#dbtech_shoutbox1 [name="dbtech_vbshout_target"] > a.popupctrl', {'To':'Til'}],
        ['#dbtech_shoutbox1 [name="dbtech_vbshout_target"] > ul > li, #dbtech_shoutbox1 .popupbody > li', {'Shout Target':'Modtager','Shoutbox Commands':'Kommandoer'}],
        ['#dbtech_shoutbox1 [name="dbtech_vbshout_lookupbutton"]', {'Look Up':'Find'}]
    ];
    const translatedNodes = new Map();
    const translatedAttributes = new Map();
    function danishInterface() {
        const language = document.querySelector('#footer_select select[name="langid"]');
        if (language && language.value) return language.value === '2';
        return /^da(?:[-_]|$)/i.test(document.documentElement.lang || '');
    }
    function translatedText(value, dictionary) {
        const match = /^(\s*)(.*?)(\s*)$/s.exec(value);
        if (!match) return value;
        const key = match[2].replace(/\s+/g, ' ');
        return Object.prototype.hasOwnProperty.call(dictionary, key) ? match[1] + dictionary[key] + match[3] : value;
    }
    function applyTranslations() {
        const enabled = settings.fixTranslations && danishInterface();
        for (const [node, entry] of translatedNodes) {
            if (!node.isConnected || node.nodeValue !== entry.translated) translatedNodes.delete(node);
            else if (!enabled) { node.nodeValue = entry.original; translatedNodes.delete(node); }
        }
        for (const [el, entries] of translatedAttributes) {
            for (const [attr, entry] of entries) {
                if (!el.isConnected || el.getAttribute(attr) !== entry.translated) entries.delete(attr);
                else if (!enabled) { el.setAttribute(attr, entry.original); entries.delete(attr); }
            }
            if (!entries.size) translatedAttributes.delete(el);
        }
        if (!enabled) return;
        function changeAttribute(el, attr, dictionary) {
            const original = el.getAttribute(attr);
            if (original === null) return;
            const translated = translatedText(original, dictionary);
            if (translated === original) return;
            if (!translatedAttributes.has(el)) translatedAttributes.set(el, new Map());
            translatedAttributes.get(el).set(attr, {original, translated});
            el.setAttribute(attr, translated);
        }
        // Preserve the native emphasis on permission states.
        for (const el of document.querySelectorAll('#forumrules .youcandoblock > li')) {
            const permission = el.querySelector('strong');
            if (!permission || !/^may(?: not)?$/i.test(permission.textContent.trim())) continue;
            const verbs = {'post new threads':'oprette nye tråde','post replies':'svare på tråde','post attachments':'vedhæfte filer','edit your posts':'redigere dine indlæg'};
            const match = /^You may(?: not)? (.+)$/i.exec(el.textContent.trim().replace(/\s+/g,' '));
            if (!match || !verbs[match[1]]) continue;
            for (const node of el.childNodes) changeActivityNode(node, value => value.replace(/You\b/, 'Du').replace(/post new threads|post replies|post attachments|edit your posts/, verb => verbs[verb]));
            for (const node of permission.childNodes) changeActivityNode(node, value => value.replace(/may not/i,'må ikke').replace(/may/i,'må'));
        }
        for (const el of document.querySelectorAll('#forumrules .bbcodeblock li')) {
            for (const node of el.childNodes) changeActivityNode(node, value => value.replace(/^\s*(?:code is|kode er)(?=\s|$)/, '-kode er').replace(/HTML kode er/, 'HTML-kode er'));
        }
        for (const [selector, dictionary] of translationRules) {
            for (const el of document.querySelectorAll(selector)) {
                if (el.closest('.dbtech_vbshout_shout, .postcontent, .postmessage, .signature, .se-settings-panel')) continue;
                for (const node of el.childNodes) {
                    if (node.nodeType !== Node.TEXT_NODE || translatedNodes.has(node)) continue;
                    const original = node.nodeValue;
                    const translated = translatedText(original, dictionary);
                    if (translated !== original) {
                        translatedNodes.set(node, {original, translated});
                        node.nodeValue = translated;
                    }
                }
                for (const attr of ['title','aria-label']) changeAttribute(el, attr, dictionary);
                if (el.matches('input[type="button"]')) changeAttribute(el, 'value', dictionary);
            }
        }
        for (const el of document.querySelectorAll(':is(#forumdisplaypopups,.forumdisplaypopups) .popupbody input[name="query"]')) {
            changeAttribute(el, 'placeholder', {'Search...':'Søg...','Search…':'Søg…'});
        }
        // Forum metadata only: preserve linked titles and user content.
        for (const el of document.querySelectorAll('.forumhead :is(span,div,h2), .forumlastpost .lastpostlabel, #searchbits .threadlastpost > dd')) {
            for (const node of el.childNodes) changeActivityNode(node, value => value.replace(/^(\s*)Sidste Meddelelse(?=\s*:|\s*$)/i, '$1Sidste indlæg'));
        }
        for (const el of document.querySelectorAll('.forumlastpost a img, .threadlastpost a img, .forumlastpost a.threadtitle, .threadlastpost a, .threadbit a:has(img[src$="lastpost-right.png"])')) {
            for (const attr of ['title','alt','aria-label']) {
                const original = el.getAttribute(attr);
                if (!original) continue;
                const translated = original.replace(/^Gå til (sidste|første ulæste) meddelelse/i, 'Gå til $1 indlæg');
                if (translated !== original) changeAttribute(el, attr, {[original.trim().replace(/\s+/g,' ')]: translated.trim()});
            }
        }
        for (const el of document.querySelectorAll('form.pagination .jumptopage input[type="submit"]')) changeAttribute(el, 'value', {'Start':'Gå'});
        // Post metadata and poll labels: only native UI fields, never message text.
        for (const el of document.querySelectorAll('#pollinfo > .blockhead dl.stats, #pollinfo > .blockhead dl.stats :is(dt,dd,span,strong,b,a)')) {
            for (const node of el.childNodes) changeActivityNode(node, value => value.replace(/^(\s*)Stemmeafgivere(?=\s*(?::|$))/i, '$1Stemmer'));
        }
        for (const el of document.querySelectorAll('#posts :is(.postbit,.postbitlegacy) :is(.userinfo,.userinfo_noavatar,.userinfo_extra) dl > dd')) {
            if (!/^Indlæg\s*:?$/i.test(el.previousElementSibling?.textContent.trim() || '')) continue;
            for (const node of el.childNodes) changeActivityNode(node, value => value.replace(/^(\s*)(\d{1,3}(?:,\d{3})+)(\s*)$/, (_, before, count, after) => before + count.replace(/,/g, '.') + after));
        }
        for (const el of document.querySelectorAll('#similar_threads_list .dateblock > .starter_forum > .shade')) {
            for (const node of el.childNodes) changeActivityNode(node, value => value.replace(/^(\s*)Sidste Meddelelse(?=\s*(?::|$))/i, '$1Sidste indlæg'));
        }
        // Poll result percentages only; retain native vote counts and links.
        for (const el of document.querySelectorAll('#pollresults .percentvotes')) {
            for (const node of el.childNodes) changeActivityNode(node, value => value.replace(/^(\s*)(\d+)(?:[.,](\d+))?\s*%(\s*)$/, (_, before, whole, decimals, after) => before + whole + (decimals ? ',' + decimals : '') + ' %' + after));
        }
        // Search results: translate generated labels only, not linked titles or query text.
        for (const el of document.querySelectorAll('.body_wrapper:has(.searchresults) #pagetitle > .description')) {
            for (const node of el.childNodes) changeActivityNode(node, value => value.replace(/^(\s*Type:\s*)Posts(?=\s*[;\s]|$)/, '$1Indlæg'));
        }
        for (const el of document.querySelectorAll('#searchbits .postbit .username_container > h2')) {
            for (const node of el.childNodes) changeActivityNode(node, value => value.replace(/^(\s*)Emner(?=\s*:)/, '$1Tråd'));
        }
        for (const el of document.querySelectorAll('#searchbits .postbit .userstats > dd')) {
            if (!/^(Svar|Visninger):?$/.test(el.previousElementSibling?.textContent.trim() || '')) continue;
            for (const node of el.childNodes) changeActivityNode(node, value => value.replace(/^(\s*)(\d{1,3}(?:,\d{3})+)(\s*)$/, (_, before, count, after) => before + count.replace(/,/g, '.') + after));
        }
        for (const el of document.querySelectorAll('.searchresults .mainsearchstats')) {
            for (const node of el.childNodes) changeActivityNode(node, value => value
                .replace(/^(\s*)Search took\s*$/, '$1Søgningen tog ')
                .replace(/^(\s*)seconds; generated (\d+) minute\(s\) ago\.(\s*)$/, (_, before, n, after) => before + 'sekunder; genereret for ' + n + (n === '1' ? ' minut siden.' : ' minutter siden.') + after)
                .replace(/^(\s*)seconds\.(\s*)$/, '$1sekunder.$2')
                .replace(/(Søgningen tog\s+\d+)\.(\d+)(?=\s+sekunder)/, '$1,$2'));
            for (const strong of el.querySelectorAll(':scope > strong')) {
                for (const node of strong.childNodes) changeActivityNode(node, value => value.replace(/^(\s*\d+)\.(\d+\s*)$/, '$1,$2'));
            }
        }
        // Dynamic tag-cloud heading: preserve the count and leave tag links untouched.
        for (const el of document.querySelectorAll('#searchform_tagcloud h3.blocksubhead')) {
            for (const node of el.childNodes) changeActivityNode(node, value =>
                value.replace(/^(\s*)These are the ([\d,.]+) most-searched-for thread tags(\s*)$/, (_, before, count, after) =>
                    before + 'De ' + Number(count.replace(/[,.]/g, '')).toLocaleString('da-DK') + ' mest søgte emneord' + after));
        }
        // Forum listing range: format only the native generated summary, never linked titles.
        if (/\/forumdisplay\.php$/i.test(location.pathname)) {
            for (const el of document.querySelectorAll('.body_wrapper :is(.threadpagestats, #threadpagestats, .threadpagenav, #above_threadlist, .pagenav, .pagination, .threadlistcontrols, #threadlist, #pagetitle)')) {
                for (const node of el.childNodes) changeActivityNode(node, value => value.replace(/^(\s*Viser )(?:tråde|emner)(\s+)(\d+(?:[.,]\d{3})*)(\s+til\s+)(\d+(?:[.,]\d{3})*)(\s+af\s+)(\d+(?:[.,]\d{3})*)(\s*)$/i,
                    (_, a, b, first, c, last, d, total, e) => a + 'tråde' + b + [first, last, total].map(n => n.replace(/[.,]/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, '.')).reduce((out, n, i) => out + (i === 1 ? c : i === 2 ? d : '') + n, '') + e));
            }
        }
        // Native Danish thread terminology, restricted to known statistics labels.
        for (const el of document.querySelectorAll('.forumrow :is(.forumstats,.forumstats_2) li, .threadbit .threadstats, .threadbit .threadstats :is(li,span,a), #wgo_stats, #wgo_stats :is(div,p,span,dt,dd,li), .threadpagestats, #threadpagestats')) {
            for (const node of el.childNodes) {
                if (node.nodeType !== Node.TEXT_NODE || translatedNodes.has(node)) continue;
                const original = node.nodeValue;
                let translated = original.replace(/^(\s*)Emner(?=\s*:)/, '$1Tråde')
                    .replace(/^(\s*Viser )emner(?=\s+\d)/, '$1tråde');
                if (el.closest('.forumrow :is(.forumstats,.forumstats_2), .threadbit .threadstats')) {
                    translated = translated.replace(/^(\s*(?:(?:Tråde|Indlæg|Svar|Visninger):\s*)?)(\d+(?:[,.]\d{3})*)(\s*)$/, (_, before, count, after) => before + count.replace(/[,.]/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, '.') + after);
                }
                if (translated !== original) {
                    translatedNodes.set(node, {original, translated});
                    node.nodeValue = translated;
                }
            }
        }
        for (const el of document.querySelectorAll(`${SELECTORS.shoutbox} ${SELECTORS.message}`)) {
            translateChatAnnouncement(parseMessage(el));
        }
        // Format only known statistics fields; never traverse usernames or dates.
        const formatWgoCount = value => {
            const number = Number(value.replace(/[,.]/g, ''));
            return Number.isSafeInteger(number) ? number.toLocaleString('da-DK') : value;
        };
        for (const el of document.querySelectorAll('#wgo_stats dd')) {
            for (const node of el.childNodes) changeActivityNode(node, value =>
                value.replace(/^(\s*)(\d[\d,.]*)(\s*)$/, (_, before, count, after) => before + formatWgoCount(count) + after));
        }
        for (const el of document.querySelectorAll('#wgo_onlineusers > div > p > a[href="online.php"]')) {
            for (const node of el.childNodes) changeActivityNode(node, value =>
                value.replace(/^(\s*)(\d[\d,.]*)\s+users? online(\s*)$/i, (_, before, count, after) =>
                    before + formatWgoCount(count) + (Number(count.replace(/[,.]/g, '')) === 1 ? ' bruger online' : ' brugere online') + after));
        }
        for (const el of document.querySelectorAll('#wgo_onlineusers > div > p')) {
            for (const node of el.childNodes) changeActivityNode(node, value =>
                value.replace(/^(\s*Flest brugere online nogensinde var\s+)(\d+(?:[,.]\d{3})*)(?=,\s)/, (_, prefix, count) => prefix + formatWgoCount(count)));
        }
        for (const el of document.querySelectorAll('#wgo_onlineusers > div > p > span.shade')) {
            for (const node of el.childNodes) changeActivityNode(node, value =>
                value.replace(/\b\d+(?:[,.]\d{3})*(?=\s+(?:medlem(?:mer)?|gæst(?:er)?))/g, formatWgoCount));
        }
        // Profile metadata: preserve native spans, links, numbers and edit handlers.
        const profile = document.querySelector('#member_content');
        if (profile) {
            const direct = (selector, replacement) => {
                for (const el of profile.querySelectorAll(selector))
                    for (const node of el.childNodes) changeActivityNode(node, replacement);
            };
            const integer = value => Number(value.replace(/[,.]/g, ''));
            const member = profile.querySelector('.member_username')?.textContent.trim();
            if (member) {
                direct('#activitystream-tab', value => translatedText(value, {[member + "'s Activity"]:'Aktivitet for ' + member}));
                direct('#view-aboutme :is(.subsectiontitle,.subsubsectionhead)', value => translatedText(value, {['About ' + member]:'Om ' + member}));
            }
            for (const heading of profile.querySelectorAll('.friends_mini h5, #friends, #sidebar_container .groups h5')) {
                const count = heading.querySelector('.friends_total,.group_count')?.textContent.trim();
                for (const node of heading.childNodes) changeActivityNode(node, value => translatedText(value, {
                    'Friend':'ven','Friends':integer(count || '0') === 1 ? 'ven' : 'venner','Groups':integer(count || '0') === 1 ? 'gruppe' : 'grupper','Permission Groups':integer(count || '0') === 1 ? 'rettighedsgruppe' : 'rettighedsgrupper',
                    'Group':'gruppe','Permission Group':'rettighedsgruppe'
                }));
                for (const el of heading.querySelectorAll('.friends_total,.group_count'))
                    for (const node of el.childNodes) changeActivityNode(node, value => value.replace(/^(\s*)([\d,.]+)(\s*)$/, (_, a,n,b) => a + formatWgoCount(n) + b));
            }
            direct('#view-visitors .meta', value => value.replace(/The last ([\d,.]+) visitor(?:\(s\)|s)? to this page (?:were|was):/i, (_, n) => integer(n) === 1 ? 'Den seneste besøgende på siden:' : 'De seneste ' + formatWgoCount(n) + ' besøgende på siden:'));
            direct('#view-visitors .totalvisits', value => value.replace(/This page has had\s*/i, 'Denne side har haft ').replace(/\bvisits?\b/i, 'besøg'));
            direct('#view-visitors .totalvisits > strong', value => value.replace(/\b\d[\d,.]*\b/g, formatWgoCount));
            direct('#view-friends-content > .userprof_title', value => value.replace(/Showing Friends ([\d,.]+) to ([\d,.]+) of ([\d,.]+)/i, (_, a,b,c) => 'Viser venner ' + formatWgoCount(a) + ' til ' + formatWgoCount(b) + ' af ' + formatWgoCount(c)));
            direct('#view-stats ul.group > li', value => value.replace(/Thanked ([\d,.]+) Times? in ([\d,.]+) Posts?/i, (_, a,b) => 'Har modtaget ' + formatWgoCount(a) + ' Enig!-klik fordelt på ' + formatWgoCount(b) + ' indlæg.'));
            for (const row of profile.querySelectorAll('#view-stats dl.stats')) {
                const label = row.querySelector('dt')?.textContent.trim().replace(/:$/, '');
                const dd = row.querySelector('dd');
                if (!dd) continue;
                for (const node of dd.childNodes) changeActivityNode(node, value => {
                    if (label === 'Indlæg pr. dag') return value.replace(/^(\s*\d+)\.(\d+\s*)$/, '$1,$2');
                    if (label === 'Antal indlæg' || label === 'Afgivne Enig!-klik') return value.replace(/^(\s*)(\d[\d,.]*)(\s*)$/, (_, a,n,b) => a + formatWgoCount(n) + b);
                    return value;
                });
            }
            direct('#activitylist > .activitybit > .views', value => value.replace(/^(\s*)([\d,.]+)\s+svar\s*\|\s*([\d,.]+)\s+visning(?:er)?(\s*)$/i, (_, a,n,m,b) => a + formatWgoCount(n) + ' svar | ' + formatWgoCount(m) + (integer(m) === 1 ? ' visning' : ' visninger') + b));
            for (const el of profile.querySelectorAll('#usermenu img, .friends_mini h5 img, #view-aboutme img[src*="userfield_edit"]')) changeAttribute(el, 'alt', {'Send Private Message':'Send privat besked','Find latest posts':'Find seneste indlæg','Find latest started threads':'Find seneste oprettede tråde','Add to Ignore List':'Tilføj til ignoreringslisten','Edit':'Rediger','Edit Value':'Rediger værdi'});
            for (const el of profile.querySelectorAll('#view-aboutme img[src*="userfield_edit"]')) changeAttribute(el, 'title', {'Edit Value':'Rediger værdi'});
            for (const el of profile.querySelectorAll('#view-aboutme input[type="submit"]')) changeAttribute(el, 'value', {'Save':'Gem','Cancel':'Fortryd'});
        }
        // Thread footer: translate generated metadata, never linked titles or usernames.
        for (const el of document.querySelectorAll('#thread_onlineusers p')) {
            for (const node of el.childNodes) changeActivityNode(node, value =>
                value.replace(/^(\s*)There (?:are|is) currently ([\d,.]+) users? browsing this thread\.(\s*)$/i,
                    (_, before, count, after) => before + 'Der er i øjeblikket ' + formatWgoCount(count) +
                    (Number(count.replace(/[,.]/g, '')) === 1 ? ' bruger' : ' brugere') + ' i denne tråd.' + after));
        }
        for (const el of document.querySelectorAll('#thread_onlineusers p > .shade')) {
            for (const node of el.childNodes) changeActivityNode(node, value =>
                value.replace(/^(\s*\()([\d,.]+) members? and ([\d,.]+) guests?(\)\s*)$/i,
                    (_, before, members, guests, after) => before + formatWgoCount(members) +
                    (Number(members.replace(/[,.]/g, '')) === 1 ? ' medlem og ' : ' medlemmer og ') + formatWgoCount(guests) +
                    (Number(guests.replace(/[,.]/g, '')) === 1 ? ' gæst' : ' gæster') + after));
        }
        for (const el of document.querySelectorAll('#similar_threads_list .titleblock > .starter_forum')) {
            for (const node of el.childNodes) changeActivityNode(node, value =>
                value.replace(/^(\s*)By (.+?) in forum (.+?)(\s*)$/s, '$1Af $2 i forummet $3$4'));
        }
        // Activity summaries: only translate generated text around native links.
        // Never translate the linked titles, usernames or the message excerpts.
        function changeActivityNode(node, replacement) {
            if (node.nodeType !== Node.TEXT_NODE || translatedNodes.has(node)) return;
            const original = node.nodeValue;
            const translated = replacement(original);
            if (translated !== original) {
                translatedNodes.set(node, {original, translated});
                node.nodeValue = translated;
            }
        }
        for (const bit of document.querySelectorAll('#activitylist > .activitybit')) {
            const excluded = '.excerpt, .preview, .postcontent, .postmessage, .signature, blockquote';
            // Identify the generated headline by its direct member, thread and forum links.
            for (const el of bit.querySelectorAll('div, h1, h2, h3, h4, p, span')) {
                if (el.closest(excluded)) continue;
                const children = [...el.children];
                const hasLink = pattern => children.some(child =>
                    child.matches('a[href]') && pattern.test(child.getAttribute('href')));
                if (!hasLink(/member\.php/i) || !hasLink(/showthread\.php/i) || !hasLink(/forumdisplay\.php/i)) continue;
                for (const node of el.childNodes) {
                    changeActivityNode(node, value => translatedText(value, {
                        'replied to a poll':'svarede på en afstemning',
                        'replied to a thread':'svarede i en tråd',
                        'started a poll':'oprettede en afstemning',
                        'started a thread':'startede en tråd',
                        'in':'i'
                    }));
                }
            }
            // Match the complete native counter, including counters split across spans.
            // Require a known metadata container or placement after the native read-more link.
            const counterPattern = /^\s*([\d.,]+)\s+repl(?:y|ies)\s*\|\s*([\d.,]+)\s+view(?:\(s\)|s)?\s*$/i;
            const readMore = [...bit.querySelectorAll('a')].find(link => /^(?:see more|Se mere)$/i.test(link.textContent.trim()));
            const metadata = '.stats, .activitystats, .activitymeta, .activityinfo, .activitydata, .activityfooter, .activitydetails, .activitycount, .activitycounts';
            const formatCount = value => {
                const number = Number(value.replace(/[.,]/g, ''));
                return Number.isSafeInteger(number) ? number.toLocaleString('da-DK') : value;
            };
            for (const el of bit.querySelectorAll('div, p, span, li, dd, footer')) {
                if (el.closest(excluded + ', a, .message, .activitymessage, .activityexcerpt')) continue;
                if (!counterPattern.test(el.textContent)) continue;
                if (!el.closest(metadata) && !(readMore && (readMore.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) && !el.contains(readMore))) continue;
                // Work on the innermost complete counter to avoid processing it twice.
                if ([...el.children].some(child => counterPattern.test(child.textContent))) continue;
                if (el.querySelector('a, input, button, textarea')) continue;
                const viewCount = counterPattern.exec(el.textContent)[2];
                const viewLabel = Number(viewCount.replace(/[.,]/g, '')) === 1 ? 'visning' : 'visninger';
                const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
                const nodes = [];
                while (walker.nextNode()) nodes.push(walker.currentNode);
                for (const node of nodes) {
                    changeActivityNode(node, value => value
                        .replace(/\b[\d.,]+\b/g, formatCount)
                        .replace(/\brepl(?:y|ies)\b/gi, 'svar')
                        .replace(/\bview(?:\(s\)|s)?/gi, viewLabel));
                }
            }
            for (const link of bit.querySelectorAll('a.seemore, a.see_more, a.more, a.morelink, a[href*="showthread.php"]')) {
                if (link.closest(excluded)) continue;
                // Native read-more links must be separate from linked titles.
                if (!link.matches('.seemore, .see_more, .more, .morelink') && !link.parentElement.matches('div, p, span')) continue;
                if (!link.matches('.seemore, .see_more, .more, .morelink') && link.parentElement.textContent.trim() !== 'see more') continue;
                for (const node of link.childNodes) changeActivityNode(node, value => translatedText(value, {'see more':'Se mere'}));
            }
        }
        const tooltipDictionary = {'Nuværende aktive brugere':'Aktive brugere','FCKFC Forum Statistikker':'Forumstatistik','Icon Legend':'Ikonforklaring','Forumet er lukket for nye meddelelser':'Forummet er lukket for nye indlæg','Home':'Forside','Contains unread forum posts':'Indeholder ulæste indlæg','Contains no unread forum posts':'Ingen ulæste indlæg','Forum is a Link':'Forummet er et link','Double-click this icon to mark this forum and its contents as read':'Dobbeltklik for at markere dette forum og dets indhold som læst','Multi-Quote This Message':'Citér flere indlæg'};
        for (const el of document.querySelectorAll('img.forumicon, #wgo img, #forum_icon_legend img, img[src$="/navbit-home.png"], img[src*="/multiquote_"]')) {
            if (el.closest('.postcontent, .postmessage, .signature, .dbtech_vbshout_shout')) continue;
            for (const attr of ['title','alt']) changeAttribute(el, attr, tooltipDictionary);
        }
    }
    function translateChatAnnouncement(message) {
        if (!settings.fixTranslations || !danishInterface() || message.type !== 'announcement') return;
        const match = /^has just (replied to|created|started) the thread\s+\[(post|thread)=\d+\]/i.exec(message.raw);
        if (!match || !message.textElement || !message.textElement.querySelector('a[href^="showthread.php"]')) return;
        const prefix = match[0].slice(0, match[0].lastIndexOf('[')).trim();
        const replacement = match[1].toLowerCase() === 'replied to' ? 'har svaret i tråden' : 'har startet tråden';
        for (const node of message.textElement.childNodes) {
            if (node.nodeType !== Node.TEXT_NODE || translatedNodes.has(node)) continue;
            const original = node.nodeValue;
            const translated = translatedText(original, {[prefix]: replacement});
            if (original !== translated) {
                translatedNodes.set(node, {original, translated});
                node.nodeValue = translated;
            }
        }
    }

    function observeTranslations() {
        let pending = false;
        const observer = new MutationObserver(records => {
            if (!settings.fixTranslations || pending) return;
            if (!records.some(record => {
                const el = record.target.nodeType === Node.ELEMENT_NODE ? record.target : record.target.parentElement;
                return el && !el.closest('.dbtech_vbshout_shout, [name="dbtech_vbshout_content"], .postcontent, .postmessage, #se-settings-dialog');
            })) return;
            pending = true;
            setTimeout(() => {
                pending = false;
                // A settings change may have restored native text during the delay.
                if (settings.fixTranslations) applyTranslations();
            }, 80);
        });
        observer.observe(document.body, {subtree:true, childList:true, characterData:true});
    }

    // Settings interface

    function addSettingsStyles() {
        if (document.getElementById('se-settings-css')) return;
        const style = document.createElement('style');
        style.id = 'se-settings-css';
        style.textContent = `
            #se-settings-dialog { box-sizing: border-box; position: fixed; inset: 0; margin: auto; padding: 0; width: 540px; max-width: calc(100vw - 32px); max-height: 85vh; overflow: auto; border: 1px solid var(--se-flat-border, #b9c4cf); border-radius: 0; background: var(--se-flat-panel, #ffffff); color: var(--se-flat-text, #303942); font: inherit; font-size: var(--se-ds-font-compact, 12px); box-shadow: none; }
            #se-settings-dialog::backdrop { background: rgba(0,0,0,.5); }
            #se-settings-dialog .se-settings-header { display: flex; align-items: center; justify-content: space-between; padding: var(--se-ds-padding-panel-header, 8px 10px); background: var(--se-flat-blue, #536f86); color: var(--se-flat-white, #ffffff); }
            #se-settings-dialog .se-settings-title { font-size: var(--se-ds-font-compact, 12px); font-weight: bold; }
            #se-settings-dialog .se-settings-version { font-size: 11px; opacity: .8; }
            #se-settings-dialog .se-settings-tabs { display: flex; background: var(--se-flat-muted, #f0f2f4); border-bottom: 1px solid var(--se-flat-border, #b9c4cf); }
            #se-settings-dialog .se-settings-tab { flex: 1; padding: 8px 6px; border: 0; border-bottom: 3px solid transparent; background: transparent; color: var(--se-flat-text, #303942); cursor: pointer; font-weight: bold; }
            #se-settings-dialog .se-settings-tab.se-active { border-bottom-color: var(--se-flat-blue, #536f86); color: var(--se-flat-white, #ffffff); background: var(--se-flat-blue, #536f86); }
            #se-settings-dialog .se-settings-panel { padding: var(--se-ds-space-xl, 12px); min-height: 290px; }
            #se-settings-dialog .se-settings-panel[hidden] { display: none !important; }
            #se-settings-dialog .se-settings-option { display: flex; align-items: center; gap: 10px; padding: 6px 0; cursor: pointer; }
            #se-settings-dialog .se-settings-option input { margin: 0; width: 14px; height: 14px; accent-color: var(--se-flat-primary, #304969); }
            #se-settings-dialog .se-settings-label { display: block; margin: 16px 0 6px; font-weight: bold; }
            #se-settings-dialog .se-settings-input { box-sizing: border-box; width: 100%; padding: 8px; border: 1px solid var(--se-flat-border, #b9c4cf); border-radius: 3px; background: var(--se-flat-panel, #ffffff); color: var(--se-flat-text, #303942); }
            #se-settings-dialog .se-settings-help { margin-top: 6px; color: var(--se-flat-text, #303942); font-size: 11px; }
            #se-settings-dialog .se-settings-footer { display: flex; align-items: center; gap: 8px; padding: var(--se-ds-space-lg, 10px); border-top: 1px solid var(--se-flat-border, #b9c4cf); background: var(--se-flat-muted, #f0f2f4); }
            #se-settings-dialog .se-settings-spacer { flex: 1; }
            #se-settings-dialog .se-settings-button { padding: var(--se-ds-padding-secondary, 5px 9px); border: 1px solid var(--se-flat-border, #b9c4cf); border-radius: 3px; background: var(--se-flat-panel, #ffffff); color: var(--se-flat-text, #303942); cursor: pointer; }
            #se-settings-dialog .se-settings-button:hover { background: var(--se-flat-muted, #f0f2f4); }
            #se-settings-dialog .se-settings-button.se-primary { background: var(--se-flat-primary, #304969); border-color: var(--se-flat-primary, #304969); color: var(--se-flat-white, #ffffff); }
            #se-settings-dialog .se-settings-preview { margin-top: 12px; padding: 10px; border-radius: 3px; color: #222; }
            #se-settings-dialog .se-settings-divider { border: 0; border-top: 1px solid var(--se-flat-border, #b9c4cf); margin: 12px 0; }
            #se-settings-dialog :is(button,input,select) { font-family: inherit; font-size: var(--se-ds-font-field, 11px); }
            #se-settings-dialog .se-settings-option:has(input:disabled) { opacity: .6; cursor: not-allowed; }
            #se-settings-dialog .se-settings-help { margin: 0 0 6px 24px; }
            #se-settings-dialog :is(button,input,select):focus-visible { outline: 2px solid var(--se-flat-link, #426780); outline-offset: 2px; }
        `;
        document.head.appendChild(style);
    }

    // Detect only public DOM markers; never execute or change another userscript.
    function detectSkaktTweaker() {
        return document.body.classList.contains('skakt-css-loaded') && Boolean(
            document.getElementById('skakt-style-btn') ||
            document.getElementById('skakt-theme-btn') ||
            document.getElementById('input-format-btn-container') ||
            document.getElementById('additional-hightlight')
        );
    }

    function updateTweakerStatus(dialog) {
        const notice = dialog.querySelector('[data-se-tweaker-status]');
        if (!notice) return;
        notice.textContent = detectSkaktTweaker()
            ? 'Skakt Tweaker registreret på denne side. Eksterne forhåndsvisninger håndteres af Skakt Tweaker, hvis de virker. Skakt Tweaker har egne eksterne tjenester og analytics.'
            : 'Skakt Tweaker ikke registreret på denne side. Eksterne forhåndsvisninger er ikke en del af Sidelinien+ DEV.';
    }

    function createSettingsDialog(scope = 'all') {
        const chatOnly = scope === 'chat' || popoutMode;
        const dialogScope = chatOnly ? 'chat' : 'all';
        const existing = document.getElementById('se-settings-dialog');
        if (existing?.dataset.settingsScope === dialogScope) return existing;
        if (existing) {
            if (existing.open) existing.close();
            existing.remove();
        }

        const categories = [
            { id: 'forum', label: 'Forum', options: [
                ['showNextMatch', 'Vis næste FCK-kamp'],
                ['hideForumSidebar', 'Skjul sidepanelet'],
                ['hideMarkForumsRead', 'Skjul knappen »Markér fora som læst«'],
                ['collectPhpWarnings', 'Saml PHP-advarsler'],
                ['modernIcons', 'Moderne ikoner'],
                ['modernLayout', 'Moderne layout'],
                ['fixTranslations', 'Ret oversættelser']
            ] },
            { id: 'chat', label: 'Skakten', options: [
                ['highlightUsername', 'Fremhæv omtaler af mit brugernavn'],
                ['highlightKeywords', 'Fremhæv nøgleord'],
                ['singleLineInput', 'Enkeltlinje til indtastning']
            ] },
            { id: 'previews', label: 'Forhåndsvisning', options: [
                ['previewImages', 'Billeder'],
                ['previewPosts', 'Forumindlæg'],
                ['previewYouTube', 'YouTube'],
                ['previewBluesky', 'Bluesky'],
                ['previewTwitter', 'X / Twitter'],
                ['readableLinks', 'Læsbare artikellinks']
            ] }
        ];

        const dialog = document.createElement('dialog');
        dialog.id = 'se-settings-dialog';
        dialog.dataset.settingsScope = dialogScope;
        dialog.setAttribute('aria-labelledby', 'se-settings-title');
        dialog.innerHTML = `
            <div class="se-settings-header">
                <span class="se-settings-title" id="se-settings-title">Sidelinien+ DEV</span>
                <span class="se-settings-version">v${APP.version}</span>
            </div>
            <div class="se-settings-tabs"></div>
            <div class="se-settings-content"></div>
            <div class="se-settings-footer">
                <button type="button" class="se-settings-button" id="se-settings-reset">Nulstil</button>
                <span class="se-settings-spacer"></span>
                <button type="button" class="se-settings-button" id="se-settings-cancel">Annuller</button>
                <button type="button" class="se-settings-button se-primary" id="se-settings-save">Gem</button>
            </div>`;

        const tabs = dialog.querySelector('.se-settings-tabs');
        const content = dialog.querySelector('.se-settings-content');
        const controls = new Map();

        function selectTab(id) {
            tabs.querySelectorAll('button').forEach(button => {
                const active = button.dataset.tab === id;
                button.classList.toggle('se-active', active);
                button.setAttribute('aria-pressed', String(active));
            });
            if (id === 'previews') updateTweakerStatus(dialog);
            content.querySelectorAll('.se-settings-panel').forEach(panel => {
                panel.hidden = panel.dataset.panel !== id;
            });
        }

        for (const category of categories.filter(category => !chatOnly || category.id !== 'forum')) {
            const tab = document.createElement('button');
            tab.type = 'button';
            tab.className = 'se-settings-tab';
            tab.dataset.tab = category.id;
            tab.textContent = category.label;
            tab.addEventListener('click', () => selectTab(category.id));
            tabs.appendChild(tab);

            const panel = document.createElement('section');
            panel.className = 'se-settings-panel';
            panel.dataset.panel = category.id;
            if (category.id === 'forum') {
                const heading = document.createElement('div');
                heading.className = 'se-settings-label';
                heading.textContent = 'Forside';
                panel.appendChild(heading);
            }
            if (category.id === 'previews') {
                const notice = document.createElement('p');
                notice.className = 'se-settings-help';
                notice.dataset.seTweakerStatus = '';
                notice.setAttribute('role', 'status');
                panel.appendChild(notice);
                const pending = document.createElement('p');
                pending.className = 'se-settings-help';
                pending.textContent = 'Forumindlæg vises ved at holde musen over et internt trådlink. Læsbare artikellinks og eksterne forhåndsvisninger er endnu ikke implementeret. Slå Skakt Tweaker fra for at bruge Sidelinien+ DEV\'s egne forhåndsvisninger.';
                panel.appendChild(pending);
            }
            for (const [key, text] of category.options) {
                if (key === 'modernIcons' || key === 'collectPhpWarnings') {
                    const heading = document.createElement('div');
                    heading.className = 'se-settings-label';
                    heading.textContent = key === 'collectPhpWarnings' ? 'Generelt' : 'Udseende';
                    panel.appendChild(heading);
                }
                const label = document.createElement('label');
                const checkbox = document.createElement('input');
                label.className = 'se-settings-option';
                checkbox.type = 'checkbox';
                label.append(checkbox, document.createTextNode(text));
                panel.appendChild(label);
                if (category.id === 'previews' && key !== 'previewPosts') {
                    checkbox.disabled = true;
                } else {
                    controls.set(key, checkbox);
                }
                if (['showNextMatch', 'collectPhpWarnings', 'hideForumSidebar', 'hideMarkForumsRead', 'modernIcons', 'modernLayout', 'fixTranslations'].includes(key)) {
                    const help = document.createElement('div');
                    help.className = 'se-settings-help';
                    help.textContent = key === 'showNextMatch' ? 'Viser F.C. Københavns næste kamp på forsiden med tidspunkt, spillested og klublogoer.' : key === 'collectPhpWarnings' ? 'Samler PHP-advarsler bag en advarselsknap i navigationen.' : key === 'hideMarkForumsRead' ? 'Skjuler knappen på forsiden. Funktionen er stadig tilgængelig under Forumhandlinger.' : key === 'fixTranslations' ? 'Retter manglende og inkonsekvente danske oversættelser i brugerfladen. Gælder kun ved dansk forumsprog.' : key === 'hideForumSidebar' ? 'Fjerner sidepanelet med seneste forumindlæg, emneord og tilhørende vis/skjul-knap.' : key === 'modernIcons' ? 'Erstatter forummets oprindelige ikoner og tilføjer moderne, skalerbare ikoner i navigationen.' : 'Moderniserer forummets layout, typografi og betjeningselementer.';
                    panel.appendChild(help);
                }
            }
            content.appendChild(panel);
        }

        const notificationSection = document.createElement('div');
        notificationSection.innerHTML = '<hr class="se-settings-divider"><div class="se-settings-label">Notifikationer</div>';
        for (const [key, text] of [
            ['unreadFavicon', 'Vis antal ulæste beskeder på fanebladets ikon'],
            ['unreadTitle', 'Vis antal ulæste beskeder i fanebladets titel'],
            ['unreadSeparator', 'Markér nye beskeder i Skakten']
        ]) {
            const label = document.createElement('label');
            label.className = 'se-settings-option';
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            label.append(checkbox, document.createTextNode(text));
            notificationSection.appendChild(label);
            controls.set(key, checkbox);
        }
        content.querySelector('[data-panel="chat"]').appendChild(notificationSection);

        const refreshOptions = document.createElement('div');
        refreshOptions.innerHTML = `
            <hr class="se-settings-divider">
            <div class="se-settings-label">Opdatering af Skakten</div>
            <label class="se-settings-label" for="se-refresh-interval">Opdateringsinterval</label>
            <select class="se-settings-input" id="se-refresh-interval">
                <option value="3">3 sekunder</option>
                <option value="5">5 sekunder</option>
                <option value="native">Standard (Sidelinien)</option>
            </select>
            <label class="se-settings-option"><input type="checkbox" id="se-refresh-indicator"> Vis opdateringsindikator</label>
            <div class="se-settings-help">Nedtællingen er vejledende. Ændringer træder i kraft ved næste planlægning af en opdatering; genindlæs siden ved behov.</div>`;
        content.querySelector('[data-panel="chat"]').appendChild(refreshOptions);
        controls.set('refreshInterval', refreshOptions.querySelector('select'));
        controls.set('refreshIndicator', refreshOptions.querySelector('input'));

        const layoutHeading = document.createElement('div');
        layoutHeading.innerHTML = '<hr class="se-settings-divider"><div class="se-settings-label">Almindelig Skakt</div>';
        content.querySelector('[data-panel="chat"]').appendChild(layoutHeading);
        const positionOptions = document.createElement('div');
        positionOptions.innerHTML = `
            <label class="se-settings-label" for="se-input-position">Placering af indtastningsfelt</label>
            <select class="se-settings-input" id="se-input-position">
                <option value="top">Over Skakten</option>
                <option value="bottom">Under Skakten</option>
            </select>`;
        content.querySelector('[data-panel="chat"]').appendChild(positionOptions);
        controls.set('inputPosition', positionOptions.querySelector('select'));
        const orderOptions = document.createElement('div');
        orderOptions.innerHTML = `
            <label class="se-settings-label" for="se-message-order">Visningsrækkefølge</label>
            <select class="se-settings-input" id="se-message-order">
                <option value="newest-first">Nyeste beskeder øverst</option>
                <option value="newest-last">Nyeste beskeder nederst</option>
            </select>`;
        content.querySelector('[data-panel="chat"]').appendChild(orderOptions);
        controls.set('messageOrder', orderOptions.querySelector('select'));
        const popoutOptions = document.createElement('div');
        popoutOptions.innerHTML = `
            <hr class="se-settings-divider">
            <div class="se-settings-label">Separat vindue</div>
            <label class="se-settings-option"><input type="checkbox" id="se-independent-popout"> Brug særskilte layoutindstillinger</label>
            <div class="se-settings-help">Når indstillingen er slået fra, bruges layoutet for den almindelige Skakt. Dine særskilte valg gemmes.</div>
            <label class="se-settings-label" for="se-popout-input-position">Placering af indtastningsfelt</label>
            <select class="se-settings-input" id="se-popout-input-position">
                <option value="top">Over Skakten</option>
                <option value="bottom">Under Skakten</option>
            </select>
            <label class="se-settings-label" for="se-popout-message-order">Visningsrækkefølge</label>
            <select class="se-settings-input" id="se-popout-message-order">
                <option value="newest-first">Nyeste beskeder øverst</option>
                <option value="newest-last">Nyeste beskeder nederst</option>
            </select>`;
        content.querySelector('[data-panel="chat"]').appendChild(popoutOptions);
        const independent = popoutOptions.querySelector('#se-independent-popout');
        const popoutPosition = popoutOptions.querySelector('#se-popout-input-position');
        const popoutOrder = popoutOptions.querySelector('#se-popout-message-order');
        controls.set('independentPopoutLayout', independent);
        controls.set('popoutInputPosition', popoutPosition);
        controls.set('popoutMessageOrder', popoutOrder);
        function updatePopoutControls() {
            popoutPosition.disabled = popoutOrder.disabled = !independent.checked;
        }
        independent.addEventListener('change', updatePopoutControls);

        const highlightOptions = document.createElement('div');
        highlightOptions.innerHTML = `
            <hr class="se-settings-divider">
            <label class="se-settings-label" for="se-keywords">Nøgleord</label>
            <input type="text" class="se-settings-input" id="se-keywords" placeholder="FCK; København">
            <div class="se-settings-help">Adskil nøgleord med semikolon. Der skelnes ikke mellem store og små bogstaver.</div>
            <label class="se-settings-label" for="se-highlight-color">Fremhævningsfarve</label>
            <input type="color" id="se-highlight-color">
            <div class="se-settings-preview">[12:34] Brugernavn: Hvad siger du til det?</div>`;
        content.querySelector('[data-panel="chat"]').appendChild(highlightOptions);

        const keywordInput = dialog.querySelector('#se-keywords');
        const colorInput = dialog.querySelector('#se-highlight-color');
        const preview = dialog.querySelector('.se-settings-preview');
        controls.set('keywords', keywordInput);
        controls.set('highlightColor', colorInput);

        function updatePreview() {
            preview.style.backgroundColor = colorInput.value;
        }
        colorInput.addEventListener('input', updatePreview);

        let openedSettings = {};
        let resetRequested = false;
        function populateControls(source) {
            const nativeInterval = Number(chatRefresh?.original);
            const nativeOption = refreshOptions.querySelector('option[value="native"]');
            nativeOption.textContent = nativeInterval > 0 ? `${nativeInterval} sekunder (standard)` : 'Standard (Sidelinien)';
            for (const [key, control] of controls) {
                if (control.type === 'checkbox') control.checked = source[key];
                else control.value = source[key];
            }
            updatePreview();
            updatePopoutControls();
        }

        function readControls() {
            const result = loadSettings();
            for (const [key, control] of controls) {
                const value = control.type === 'checkbox' ? control.checked : control.value;
                if (resetRequested || value !== openedSettings[key]) result[key] = value;
            }
            return result;
        }

        dialog.querySelector('#se-settings-reset').addEventListener('click', () => { resetRequested = true; populateControls(DEFAULT_SETTINGS); });
        dialog.querySelector('#se-settings-cancel').addEventListener('click', () => dialog.close());
        dialog.querySelector('#se-settings-save').addEventListener('click', () => {
            try {
                saveSettings(readControls());
                dialog.close();
            } catch (error) {
                report('error', 'Could not save settings', error);
                alert('Indstillingerne kunne ikke gemmes.');
            }
        });

        dialog.openSettings = function () {
            if (dialog.open) return;
            settings = loadSettings();
            openedSettings = { ...settings };
            resetRequested = false;
            populateControls(settings);
            selectTab(chatOnly ? 'chat' : 'forum');
            dialog.showModal();
        };

        document.body.appendChild(dialog);
        return dialog;
    }

    function addSettingsNavigation() {
        if (document.getElementById('se-settings-nav')) return;
        const navigation = document.querySelector('#toplinks > ul.isuser');
        if (!navigation) {
            log('User navigation not found');
            return;
        }

        const controlPanel = navigation.querySelector(':scope > li > a[href="usercp.php"]')?.closest('li');
        const item = document.createElement('li');
        const link = document.createElement('a');
        item.id = 'se-settings-nav';
        link.href = '#';
        link.textContent = 'Sidelinien+ DEV';
        link.title = 'Indstillinger for Sidelinien+ DEV';
        link.setAttribute('aria-haspopup', 'dialog');
        link.addEventListener('click', event => {
            event.preventDefault();
            createSettingsDialog('all').openSettings();
        });
        item.appendChild(link);
        if (controlPanel) navigation.insertBefore(item, controlPanel);
        else navigation.prepend(item);
        log('Settings navigation added');
    }

    // Compact account navigation is strictly the intersection of both appearance settings.
    const compactAccountOriginals = new Map();
    const accountLabels = [
        ['li.popupmenu > a.popupctrl', 'Notifications', 'Notifikationer', 1],
        ['li:not(.welcomelink) > a[href^="member.php"]', 'My Profile', 'Min profil', 2],
        ['li > a[href="usercp.php"]:not(.popupctrl)', 'Kontrolpanel', 'Kontrolpanel', 3],
        ['#se-settings-nav > a', 'Sidelinien+ DEV', 'Sidelinien+ DEV', 4],
        ['li > a[href^="login.php?do=logout"]', 'Log Ud', 'Log ud', 5]
    ];
    let accountAlignmentFrame = 0;
    function scheduleCompactAccountAlignment() {
        if (accountAlignmentFrame) cancelAnimationFrame(accountAlignmentFrame);
        accountAlignmentFrame = requestAnimationFrame(() => {
            accountAlignmentFrame = 0;
            const nav = document.querySelector('#toplinks > ul.isuser');
            if (!nav) return;
            nav.style.removeProperty('--se-account-offset');
            if (!document.documentElement.classList.contains('se-compact-account') || document.documentElement.classList.contains('se-unified-header')) return;
            const last = nav.querySelector('a[data-se-compact-account="5"] > .se-nav-icon');
            const search = document.querySelector('#navbar_search input.searchbutton');
            if (!last || !search || !last.getClientRects().length || !search.getClientRects().length) return;
            const a = last.getBoundingClientRect();
            const b = search.getBoundingClientRect();
            const n = nav.getBoundingClientRect();
            const delta = (b.left + b.width / 2) - (a.left + a.width / 2);
            const bounded = Math.max(-n.left, Math.min(delta, document.documentElement.clientWidth - n.right));
            nav.style.setProperty('--se-account-offset', `${bounded}px`);
        });
    }
    window.addEventListener('resize', scheduleCompactAccountAlignment);
    function updateCompactAccountNavigation() {
        const navigation = document.querySelector('#toplinks > ul.isuser');
        const enabled = !popoutMode && settings.modernIcons && settings.modernLayout;
        document.documentElement.classList.toggle('se-compact-account', Boolean(enabled));
        scheduleCompactAccountAlignment();
        if (!enabled) {
            for (const [link, original] of compactAccountOriginals) {
                for (const attr of ['title', 'aria-label']) {
                    if (original[attr] === null) link.removeAttribute(attr);
                    else link.setAttribute(attr, original[attr]);
                }
                delete link.dataset.seCompactAccount;
                delete link.dataset.seCompactCount;
                if (link.parentElement) delete link.parentElement.dataset.seAccountOrder;
            }
            compactAccountOriginals.clear();
            return;
        }
        if (!navigation) return;
        const danish = settings.fixTranslations && danishInterface();
        for (const [selector, english, dansk, order] of accountLabels) {
            const link = navigation.querySelector(':scope > ' + selector);
            if (!link || !link.querySelector('.se-nav-icon')) continue;
            if (!compactAccountOriginals.has(link)) compactAccountOriginals.set(link, {
                title: link.getAttribute('title'), 'aria-label': link.getAttribute('aria-label')
            });
            const label = danish ? dansk : english;
            // Preserve a native numeric count whether it is direct text or in a child span.
            const count = order === 1 ? link.textContent.match(/\d+/)?.[0] : null;
            const accessible = count && Number(count) > 0 ? `${label} (${count})` : label;
            link.dataset.seCompactAccount = String(order);
            link.parentElement.dataset.seAccountOrder = String(order);
            if (count && Number(count) > 0) link.dataset.seCompactCount = count;
            else delete link.dataset.seCompactCount;
            if (link.title !== accessible) link.title = accessible;
            if (link.getAttribute('aria-label') !== accessible) link.setAttribute('aria-label', accessible);
        }
    }


    // Unified header: move existing controls, never clone native event targets.
    let unifiedHeader = null;
    function updateUnifiedHeader() {
        const enabled = !popoutMode && settings.modernIcons && settings.modernLayout;
        if (!enabled) {
            if (unifiedHeader) {
                unifiedHeader.destroy();
                unifiedHeader = null;
            }
            return;
        }
        if (unifiedHeader) { unifiedHeader.labels(); unifiedHeader.reflow(); return; }
        const navbar = document.querySelector('#navbar');
        const tabs = document.querySelector('#navtabs');
        const account = document.querySelector('#toplinks');
        const search = document.querySelector('#globalsearch');
        const form = document.querySelector('#navbar_search');
        const field = form?.querySelector('input.textbox');
        const shortcuts = tabs?.querySelector(':scope > ul.floatcontainer');
        const advanced = search && [...search.querySelectorAll('a')].find(a => /^(?:Avanceret søgning|Advanced Search)$/i.test(a.textContent.trim()) || /search\.php(?:\?do=process)?$/.test(a.getAttribute('href') || ''));
        if (!navbar || !tabs || !account || !search || !form || !field || !advanced || !shortcuts || !navbar.contains(tabs) || !navbar.contains(search) || account.contains(navbar)) return;
        const moves = [];
        function move(node, parent) {
            const marker = document.createComment('se-header-original');
            node.before(marker); moves.push([node, marker]); parent.append(node);
        }
        const shell = document.createElement('div'); shell.id = 'se-unified-shell';
        navbar.append(shell);
        move(tabs, shell); move(account, shell); move(search, shell);
        move(advanced, search);
        const svg = path => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
        const makeButton = (id, path) => { const b = document.createElement('button'); b.type='button'; b.id=id; b.innerHTML=svg(path); return b; };
        const toggle = makeButton('se-header-search-toggle','<circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/>');
        const chevron = makeButton('se-header-context-toggle','<path d="m6 9 6 6 6-6"/>');
        const advancedIcon = document.createElement('span'); advancedIcon.className='se-header-advanced-icon'; advancedIcon.innerHTML=svg('<circle cx="9" cy="9" r="6"/><path d="m13.5 13.5 7 7M6 7h6M6 11h6M8 5.5v3M10 9.5v3"/>');
        advanced.prepend(advancedIcon); advanced.classList.add('se-header-advanced');
        const oldTitle = advanced.getAttribute('title'), oldAria = advanced.getAttribute('aria-label');
        const oldShortcutId = shortcuts.getAttribute('id'); if (!oldShortcutId) shortcuts.id='se-header-shortcuts';
        chevron.setAttribute('aria-controls',shortcuts.id); toggle.setAttribute('aria-controls',form.id);
        shell.append(chevron); search.insertBefore(toggle,form);
        const nativeSubmit = form.querySelector('input.searchbutton');
        let frame = 0;
        let wasNarrow = false;
        function reflow() {
            if (frame) cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                frame = 0;
                if (!shell.isConnected) return;
                const css = getComputedStyle(shell);
                const available = shell.clientWidth - parseFloat(css.paddingLeft) - parseFloat(css.paddingRight);
                // Measure intrinsic widths without disturbing the live menu or its handlers.
                shell.classList.add('se-header-measuring');
                const shortcutWidth = shortcuts.getBoundingClientRect().width;
                const accountWidth = account.getBoundingClientRect().width;
                const primaryWidth = [...tabs.querySelectorAll(':scope > li')].reduce((n, el) => n + el.getBoundingClientRect().width, 0) + 4;
                shell.classList.remove('se-header-measuring');
                const stacked = primaryWidth + accountWidth + 16 > available;
                const narrow = stacked || shortcutWidth + 80 > available;
                shell.classList.toggle('se-header-stacked', stacked);
                shell.classList.toggle('se-header-narrow', narrow);
                const open = shell.classList.contains('se-search-open');
                const expandedWidth = 72 + Math.min(230, window.innerWidth * .4);
                shell.classList.toggle('se-header-search-row', open && (narrow ? stacked && primaryWidth + expandedWidth + 38 > available : shortcutWidth + expandedWidth + 12 > available));
                if (narrow !== wasNarrow) { wasNarrow = narrow; setContext(false); }
                else chevron.setAttribute('aria-expanded', String(!narrow || shell.classList.contains('se-context-open')));
            });
        }
        function setSearch(open, focus=false) {
            shell.classList.toggle('se-search-open',open);
            toggle.setAttribute('aria-expanded',String(open));
            if (focus) (open?field:toggle).focus();
            labels(); reflow();
        }
        function setContext(open) { shell.classList.toggle('se-context-open',open); chevron.setAttribute('aria-expanded',String(!wasNarrow || open)); }
        function labels() {
            const da=settings.fixTranslations && danishInterface();
            for (const [el,label] of [[toggle,da?'Søg':'Search'],[chevron,da?'Vis genveje':'Show shortcuts'],[advanced,da?'Avanceret søgning':'Advanced Search']]) { el.title=label; el.setAttribute('aria-label',label); }
        }
        function outside(e){ if (!search.contains(e.target) && shell.classList.contains('se-search-open')) setSearch(false); }
        function escape(e){ if(e.key==='Escape' && shell.classList.contains('se-search-open') && search.contains(document.activeElement)) { e.stopPropagation(); setSearch(false,true); } }
        toggle.addEventListener('click',()=>{
            if (!shell.classList.contains('se-search-open')) { setSearch(true,true); return; }
            if (!field.value.trim()) { setSearch(false,true); return; }
            if (nativeSubmit) form.requestSubmit(nativeSubmit); else form.requestSubmit();
        });
        chevron.addEventListener('click',()=>setContext(!shell.classList.contains('se-context-open')));
        document.addEventListener('pointerdown',outside); document.addEventListener('keydown',escape);
        window.addEventListener('resize',reflow);
        const resizeObserver = new ResizeObserver(reflow);
        resizeObserver.observe(shell);
        const style=document.createElement('style'); style.id='se-unified-header-css'; style.textContent=`
html.se-unified-header #navbar {height:auto!important; min-height:0!important; padding:0!important; margin:0!important; overflow:visible!important; top:auto!important;}
html.se-unified-header #header {height:auto!important; min-height:0!important; padding:0!important; margin:0!important;}
html.se-unified-header #header:not(:has(#se-unified-shell)) {line-height:0!important;}
html.se-unified-header #se-unified-shell {display:grid; grid-template-columns:max-content max-content minmax(0,1fr) max-content; gap:3px 4px; align-items:center; padding:4px 10px; box-sizing:border-box; position:relative; overflow:visible;}
html.se-unified-header #navtabs {display:contents!important;}
html.se-unified-header #navtabs::before, html.se-unified-header #navtabs::after {content:none!important;}
html.se-unified-header #navtabs > li {grid-row:1; margin:0!important; align-self:center;}
html.se-unified-header #navtabs > #vbtab_whatsnew {grid-column:2;}
html.se-unified-header #navtabs > #vbtab_forum {grid-column:1;}
html.se-unified-header #toplinks {grid-row:1; grid-column:3/5; justify-self:end; position:relative!important; inset:auto!important; width:auto!important; height:auto!important; margin:0!important; padding:0!important; float:none!important;}
html.se-unified-header #toplinks > ul.isuser {left:0!important; top:auto!important; width:auto!important; float:none!important; margin:0!important; padding:0!important; gap:3px!important; align-items:center!important;}
html.se-unified-header #toplinks > ul.isuser > li {position:relative!important; inset:auto!important; padding:0!important; height:auto!important; line-height:normal!important; display:flex!important; align-items:center!important;}
html.se-unified-header #navtabs > ul.floatcontainer {grid-row:2; grid-column:1/4; display:flex!important; flex-wrap:nowrap; align-items:center; gap:2px 6px; position:relative!important; inset:auto!important; width:auto!important; height:auto!important; margin:0!important; padding:0!important; float:none!important; border:0!important; background:transparent!important;}
html.se-unified-header #navtabs > ul.floatcontainer > li {float:none!important; position:relative; margin:0!important; flex:none; white-space:nowrap;}
html.se-unified-header #globalsearch {grid-row:2; grid-column:4; display:flex!important; align-items:center; justify-self:end; justify-content:flex-end; position:relative!important; inset:auto!important; width:auto!important; height:auto!important; margin:0!important; padding:0!important; float:none!important; gap:3px; flex-wrap:nowrap!important; min-width:0!important;}
html.se-unified-header #globalsearch > :not(#navbar_search):not(#se-header-search-toggle):not(.se-header-advanced) {display:none!important;}
html.se-unified-header #navbar_search {display:none!important; width:min(230px,40vw)!important; flex:0 0 auto!important; box-sizing:border-box!important; margin:0!important; padding:0!important; position:relative!important; inset:auto!important; float:none!important; order:0;}
html.se-unified-header .se-search-open #navbar_search {display:flex!important;}
html.se-unified-header #navbar_search > .buttoncontainer {display:none!important;}
html.se-unified-header #se-header-search-toggle {order:1;}
html.se-unified-header .se-header-advanced {order:2;}
html.se-unified-header :is(#se-header-search-toggle,#se-header-context-toggle,.se-header-advanced) {display:inline-flex!important; align-items:center; justify-content:center; width:30px!important; min-width:30px!important; max-width:30px!important; height:30px!important; flex:0 0 30px!important; box-sizing:border-box; padding:0!important; margin:0!important; background:transparent!important; border:0!important; border-radius:3px; color:var(--se-flat-white)!important; cursor:pointer; position:relative!important; inset:auto!important; float:none!important; transform:none!important; overflow:visible!important;}
html.se-unified-header :is(#se-header-search-toggle,#se-header-context-toggle,.se-header-advanced):is(:hover,:focus-visible) {background:var(--se-flat-tab)!important;}
html.se-unified-header :is(#se-header-search-toggle,#se-header-context-toggle,.se-header-advanced) svg {width:18px;height:18px;display:block;pointer-events:none;}
html.se-unified-header .se-header-advanced {font-size:0!important; line-height:0!important; text-decoration:none!important;}
html.se-unified-header .se-header-advanced-icon {display:inline-flex!important;position:static!important; width:18px!important;height:18px!important; margin:0!important;padding:0!important;pointer-events:none;}
html.se-unified-header #se-header-context-toggle {display:none!important;}
html.se-unified-header .se-header-narrow #se-header-context-toggle {display:inline-flex!important;grid-row:2;grid-column:1/3;justify-self:start;}
html.se-unified-header .se-header-narrow #navtabs > ul.floatcontainer {display:none!important;grid-row:3;grid-column:1/5;flex-wrap:wrap;}
html.se-unified-header .se-header-narrow.se-context-open #navtabs > ul.floatcontainer {display:flex!important;}
html.se-unified-header .se-context-open #se-header-context-toggle svg {transform:rotate(180deg);}
html.se-unified-header .se-header-stacked #toplinks {grid-row:1;grid-column:1/5;}
html.se-unified-header .se-header-stacked #navtabs > li {grid-row:2;}
html.se-unified-header .se-header-stacked #se-header-context-toggle {grid-column:3;}
html.se-unified-header .se-header-search-row #globalsearch {grid-row:4;grid-column:1/5;}
html.se-unified-header .se-header-measuring #navtabs > ul.floatcontainer {display:flex!important;position:absolute!important;visibility:hidden!important;width:max-content!important;max-width:none!important;flex-wrap:nowrap!important;}
html.se-unified-header .se-header-measuring #toplinks {position:absolute!important;visibility:hidden!important;width:max-content!important;max-width:none!important;}
html.se-unified-header .se-header-measuring #toplinks > ul.isuser {flex-wrap:nowrap!important;width:max-content!important;}
@media(max-width:480px){html.se-unified-header #se-unified-shell {padding:4px;gap:3px 1px;} html.se-unified-header #navtabs > li > a.navtab {padding:0 6px!important;} html.se-unified-header #toplinks > ul.isuser {flex-wrap:wrap;} html.se-unified-header .se-header-stacked #globalsearch {grid-row:4;grid-column:1/5;}}
`; document.head.append(style);
        document.documentElement.classList.add('se-unified-header'); labels(); setSearch(false); setContext(false);
        unifiedHeader={labels,reflow,destroy(){ document.documentElement.classList.remove('se-unified-header'); document.removeEventListener('pointerdown',outside); document.removeEventListener('keydown',escape); window.removeEventListener('resize',reflow); resizeObserver.disconnect(); if(frame) cancelAnimationFrame(frame); advancedIcon.remove(); advanced.classList.remove('se-header-advanced'); for(const [a,v] of [['title',oldTitle],['aria-label',oldAria]]) {if(v===null) advanced.removeAttribute(a);else advanced.setAttribute(a,v);} if(oldShortcutId===null) shortcuts.removeAttribute('id'); toggle.remove(); chevron.remove(); for(const [node,marker] of moves.reverse()) marker.replaceWith(node); shell.remove(); style.remove(); scheduleCompactAccountAlignment(); }};
    }

    // Decorative icons for the native account navigation.

    function addNavigationIcons() {
        const navigation = document.querySelector('#toplinks > ul.isuser');
        if (!navigation) return;

        const icons = [
            [':scope > li.popupmenu > a.popupctrl', '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>'],
            [':scope > li:not(.welcomelink) > a[href^="member.php"]', '<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2"/>'],
            [':scope > li > a[href="usercp.php"]:not(.popupctrl)', '<path d="m10 2 4 0 .7 3 2 .9 2.7-1.6 2 3.5-2.2 2.2.2 2.2 2.2 2.2-2 3.5-3-1-1.8 1.1-.6 3H10l-.6-3-1.8-1.1-3 1-2-3.5 2.2-2.2.2-2.2-2.2-2.2 2-3.5 2.7 1.6 2-.9Z"/><circle cx="12" cy="12" r="3"/>'],
            [':scope > #se-settings-nav > a', '<path d="M12 5v14M5 12h14"/>'],
            [':scope > li > a[href^="login.php?do=logout"]', '<path d="M12 2v10M6.3 5.3a9 9 0 1 0 11.4 0"/>']
        ];

        if (!document.getElementById('se-nav-icons-css')) {
            const style = document.createElement('style');
            style.id = 'se-nav-icons-css';
            style.textContent = `
                #toplinks > ul.isuser > li > a > .se-nav-icon {
                    display: none !important;
                }
                html.se-modern-icons #toplinks > ul.isuser > li > a > .se-nav-icon {
                    display: inline-block !important;
                    width: 1em;
                    height: 1em;
                    margin-right: .35em;
                    vertical-align: -.12em;
                    pointer-events: none;
                    color: inherit;
                }
                html.se-compact-account #toplinks {
                    right: 0 !important;
                    margin-right: 0 !important;
                    padding-right: 0 !important;
                }
                html.se-compact-account #toplinks > ul.isuser {
                    margin-right: 0 !important;
                    padding-right: 0 !important;
                    display: flex !important;
                    flex-wrap: wrap;
                    align-items: center;
                    justify-content: flex-end;
                    gap: 3px;
                    position: relative;
                    left: var(--se-account-offset, 0px);
                    float: right !important;
                }
                html.se-compact-account #toplinks > ul.isuser::before,
                html.se-compact-account #toplinks > ul.isuser::after { content: none !important; }
                html.se-compact-account #toplinks > ul.isuser > li {
                    float: none !important;
                    margin: 0 !important;
                }
                html.se-compact-account #toplinks > ul.isuser > li.welcomelink { order: 0; margin-right: 8px !important; }
                html.se-compact-account #toplinks li[data-se-account-order="1"] { order: 1; }
                html.se-compact-account #toplinks li[data-se-account-order="2"] { order: 2; }
                html.se-compact-account #toplinks li[data-se-account-order="3"] { order: 3; }
                html.se-compact-account #toplinks li[data-se-account-order="4"] { order: 4; }
                html.se-compact-account #toplinks li[data-se-account-order="5"] { order: 5; }
                html.se-compact-account #toplinks > ul.isuser > li > a[data-se-compact-account] {
                    position: relative;
                    display: inline-flex !important;
                    align-items: center;
                    justify-content: center;
                    box-sizing: border-box;
                    width: 30px !important;
                    height: 30px !important;
                    padding: 0 !important;
                    margin: 0 !important;
                    font-size: 0 !important;
                    line-height: 0 !important;
                    border: 0 !important;
                    border-radius: 3px;
                    background: transparent !important;
                    color: #fff !important;
                }
                html.se-compact-account #toplinks > ul.isuser > li > a[data-se-compact-account] > :not(.se-nav-icon) {
                    font-size: 0 !important;
                    width: 0 !important;
                    height: 0 !important;
                    overflow: hidden !important;
                    padding: 0 !important;
                    margin: 0 !important;
                }
                html.se-compact-account #toplinks > ul.isuser > li > a[data-se-compact-account] > .se-nav-icon {
                    width: 18px !important;
                    height: 18px !important;
                    margin: 0 !important;
                    flex: none;
                }
                /* Optical centring of the notification bell only. */
                html.se-compact-account #toplinks > ul.isuser > li.popupmenu > a.popupctrl[data-se-compact-account] > .se-nav-icon {
                    transform: translateY(1px);
                }
                html.se-compact-account #toplinks > ul.isuser > li > a[data-se-compact-account]:is(:hover,:focus-visible) {
                    background-color: var(--se-flat-tab, #435d73) !important;
                }
                html.se-compact-account #toplinks > ul.isuser > li > a[data-se-compact-account]:focus-visible {
                    outline: 2px solid currentColor !important;
                    outline-offset: 1px;
                }
                html.se-compact-account #toplinks > ul.isuser > li > a[data-se-compact-account]::before { content: none !important; }
                html.se-compact-account #toplinks > ul.isuser > li > a[data-se-compact-account]::after { content: none !important; }
                html.se-compact-account #toplinks > ul.isuser > li > a[data-se-compact-count]::after {
                    content: attr(data-se-compact-count) !important;
                    position: absolute;
                    top: 0;
                    right: 0;
                    min-width: 13px;
                    height: 13px;
                    padding: 0 2px;
                    box-sizing: border-box;
                    border-radius: 8px;
                    background: #b83d42;
                    color: white;
                    font: bold 10px/13px Arial, sans-serif;
                    text-align: center;
                    pointer-events: none;
                }
            `;
            document.head.appendChild(style);
        }

        for (const [selector, markup] of icons) {
            const link = navigation.querySelector(selector);
            if (!link || link.querySelector('.se-nav-icon')) continue;
            const holder = document.createElement('span');
            holder.innerHTML = `<svg class="se-nav-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${markup}</svg>`;
            link.prepend(holder.firstElementChild);
        }
        // Native notification text can change independently of the settings.
        const observer = new MutationObserver(() => updateCompactAccountNavigation());
        observer.observe(navigation, {childList: true, subtree: true, characterData: true});
    }

    // Message parser


    function parseMessage(element) {
        const raw = element.querySelector(
            SELECTORS.messageRaw
        )?.value ?? '';

        const author = element.querySelector(
            SELECTORS.messageAuthor
        );

        const spans = [...element.querySelectorAll(
            SELECTORS.messageText
        )];

        // Detect message layout.

        const timestampFirst = /^\[\d{1,2}:\d{2}(?::\d{2})?\]$/
            .test(spans[0]?.textContent.trim() ?? '');

        const timestampElement = timestampFirst
            ? spans[0]
            : spans.at(-1);

        const textElement = timestampFirst
            ? spans[1]
            : spans[0];

        // Classify message.

        let type = 'unknown';

        if (/^\/me(?:\s|$)/i.test(raw)) {
            type = 'me';
        } else if (
            !timestampFirst &&
            /^has just (?:replied to|created|started|posted in)\b/i.test(raw)
        ) {
            type = 'announcement';
        } else if (timestampFirst) {
            type = 'shout';
        }

        return {
            id: element.dataset.shoutid,
            instanceId: element.dataset.instanceid,
            userId: author?.dataset.userid ?? null,
            username: author?.textContent.trim() ?? null,
            type: type,
            timestamp: timestampElement?.textContent
                .trim()
                .replace(/[\[\]]/g, '') ?? '',
            text: textElement?.textContent.trim() ?? '',
            raw: raw,
            element: element,
            textElement: textElement
        };
    }


    // Message highlighting

    function normalizeText(value) {
        return String(value ?? '').normalize('NFC').toLocaleLowerCase('da-DK');
    }

    function escapeRegex(value) {
        return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    function createHighlightMatcher(username, config) {
        const name = normalizeText(username).trim();
        const usernamePattern = config.highlightUsername && name
            ? new RegExp(`(?:^|[^\\p{L}\\p{M}\\p{N}_])${escapeRegex(name)}(?=$|[^\\p{L}\\p{M}\\p{N}_])`, 'u')
            : null;
        const keywords = config.highlightKeywords
            ? normalizeText(config.keywords).split(';').map(word => word.trim()).filter(Boolean)
            : [];

        return message => {
            if (name && normalizeText(message.username) === name) return false;
            const text = normalizeText(message.text);
            return Boolean(usernamePattern?.test(text) || keywords.some(word => text.includes(word)));
        };
    }

    function applyHighlights(messages) {
        if (!document.getElementById('se-highlight-css')) {
            const style = document.createElement('style');
            style.id = 'se-highlight-css';
            style.textContent = `
                #dbtech_shoutbox1 .dbtech_vbshout_shout.se-highlight {
                    background: var(--se-highlight-color, #f5d76e) !important;
                }
            `;
            document.head.appendChild(style);
        }
        const color = /^#[0-9a-f]{6}$/i.test(settings.highlightColor)
            ? settings.highlightColor : DEFAULT_SETTINGS.highlightColor;
        document.documentElement.style.setProperty('--se-highlight-color', color);
        const matches = createHighlightMatcher(state.username, settings);
        for (const message of messages) {
            message.element.classList.toggle('se-highlight', matches(message));
        }
    }

    // Message events

    function onInitialMessages(messages) {
        log(`Loaded ${messages.length} initial messages`);
        const frame = messages[0]?.element.closest(SELECTORS.frame);
        if (frame) scheduleNewestEdge(frame);
    }


    function onNewMessage(message) {
        if (message.type === 'unknown') {
            log('Unknown message type', message.id);
        }
    }

    // Unread notifications — local, per tab, no additional polling.
    const unread = {
        count: 0,
        boundary: null,
        separatorCount: 0,
        titleBase: null,
        titleRendered: null,
        icon: null,
        originalIcons: [],
        originalIconUrl: null,
        badgeKey: null,
        image: null,
        marker: null
    };

    function isCountableMessage(message) {
        return ['shout', 'me', 'pm'].includes(message.type) &&
            Boolean(message.username) &&
            normalizeText(message.username) !== normalizeText(state.username);
    }

    function isPageActive() {
        return !document.hidden && document.hasFocus();
    }

    function recordUnread(message) {
        const active = isPageActive();
        const countable = isCountableMessage(message);
        const enabled = Boolean(settings.unreadFavicon || settings.unreadTitle || settings.unreadSeparator);
        if (embeddedPopoutActive || active || !countable || !enabled) return;
        unread.count++;
        if (unread.boundary === null) unread.boundary = Number(message.id);
        unread.separatorCount++;
    }

    function restoreUnreadIcon() {
        if (!unread.icon) return;
        unread.icon.remove();
        unread.icon = null;
        unread.badgeKey = null;
        let restored = false;
        for (const { link, rel } of unread.originalIcons) {
            if (!link.isConnected) continue;
            // Firefox can retain the removed badge until an original icon is
            // explicitly registered again. Reinsert the same native node.
            const parent = link.parentNode;
            const next = link.nextSibling;
            link.remove();
            link.setAttribute('rel', rel);
            parent.insertBefore(link, next);
            restored = true;
        }
        unread.originalIcons = [];
        if (!restored && !document.querySelector('link[rel~="icon" i]') && unread.originalIconUrl) {
            const link = document.createElement('link');
            link.rel = 'icon';
            link.href = unread.originalIconUrl;
            document.head.appendChild(link);
        }
    }

    function renderUnreadIcon() {
        if (!settings.unreadFavicon || !unread.count) {
            restoreUnreadIcon();
            return;
        }
        const imageReady = Boolean(unread.image?.complete && unread.image.naturalWidth);
        const badgeKey = `${unread.count}:${imageReady}`;
        if (unread.icon?.isConnected && unread.badgeKey === badgeKey) return;
        if (unread.icon && !unread.icon.isConnected) restoreUnreadIcon();
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 64;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        if (unread.image?.complete && unread.image.naturalWidth) {
            ctx.drawImage(unread.image, 0, 0, 64, 64);
        } else {
            ctx.fillStyle = '#304969';
            ctx.fillRect(0, 0, 64, 64);
            ctx.fillStyle = '#fff';
            ctx.font = 'bold 42px Arial';
            ctx.fillText('vB', 2, 45);
        }
        const label = unread.count > 99 ? '99+' : String(unread.count);
        const width = label.length === 1 ? 32 : label.length === 2 ? 42 : 54;
        ctx.fillStyle = '#a51f2d';
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(64 - width, 0, width - 1, 33, 7);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fff';
        ctx.font = `bold ${label.length === 3 ? 23 : 27}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, 64 - width / 2, 17);
        let url;
        try { url = canvas.toDataURL('image/png'); } catch { return; }
        if (!unread.icon) {
            unread.originalIcons = [...document.querySelectorAll('link[rel~="icon" i]')]
                .map(link => ({ link, rel: link.getAttribute('rel') }));
            for (const { link } of unread.originalIcons) link.setAttribute('rel', 'se-original-icon');
            unread.icon = document.createElement('link');
            unread.icon.rel = 'icon';
            unread.icon.type = 'image/png';
            unread.icon.sizes = '64x64';
            unread.icon.href = url;
            document.head.appendChild(unread.icon);
        } else {
            unread.icon.href = url;
        }
        unread.badgeKey = badgeKey;
    }

    function updateUnreadIndicators() {
        if (unread.titleBase === null) return;
        // Preserve any native title changes, rather than stacking our prefix.
        if (document.title !== unread.titleRendered) unread.titleBase = document.title;
        const next = settings.unreadTitle && unread.count
            ? `(${unread.count}) ${unread.titleBase}` : unread.titleBase;
        if (document.title !== next) document.title = next;
        unread.titleRendered = next;
        try { renderUnreadIcon(); } catch (error) {
            restoreUnreadIcon();
            report('warn', 'Favicon badge unavailable', error);
        }
    }

    function renderUnreadSeparator() {
        const marker = unread.marker;
        if (!settings.unreadSeparator || unread.boundary === null) {
            marker?.remove();
            return;
        }
        const rows = [...state.messages.values()].filter(m => m.element.isConnected);
        const firstOld = rows.find(m => Number(m.id) < unread.boundary);
        const lastNew = rows.filter(m => Number(m.id) >= unread.boundary).at(-1);
        if (!firstOld && !lastNew) { marker?.remove(); return; }
        if (!unread.marker) {
            unread.marker = document.createElement('div');
            unread.marker.className = 'se-unread-separator';
            unread.marker.setAttribute('role', 'separator');
        }
        const el = unread.marker;
        const text = `${unread.separatorCount} ${unread.separatorCount === 1 ? 'ny besked' : 'nye beskeder'}` +
            (!firstOld ? ' · tidligere beskeder ikke vist' : '');
        if (el.textContent !== text) el.textContent = text;
        // Idempotent placement prevents an observer feedback loop.
        if (firstOld) {
            if (el.nextElementSibling !== firstOld.element) firstOld.element.before(el);
        } else if (lastNew.element.nextElementSibling !== el) lastNew.element.after(el);
    }

    function dismissUnreadSeparator() {
        unread.boundary = null;
        unread.separatorCount = 0;
        unread.marker?.remove();
    }

    function acknowledgeUnread() {
        if (!unread.count && !unread.icon) return;
        unread.count = 0;
        updateUnreadIndicators();
        // The unread boundary remains until the user interacts with Skakten.
    }

    function initialiseUnread(frame) {
        unread.titleBase = document.title;
        unread.titleRendered = document.title;
        const icon = document.querySelector('link[rel~="icon" i]');
        const url = new URL(icon?.href || '/favicon.ico', location.href);
        // Only reuse the forum's own favicon; never fetch third-party assets.
        if (url.origin === location.origin) {
            unread.originalIconUrl = url.href;
            unread.image = new Image();
            unread.image.onload = () => { if (unread.count) updateUnreadIndicators(); };
            unread.image.src = url.href;
        }
        const style = document.createElement('style');
        style.textContent = `
            .se-unread-separator {
                display: flex !important; align-items: center; gap: 8px;
                padding: 5px 8px; color: #a51f2d; font: bold 11px Arial, sans-serif;
                background: transparent; text-align: center;
            }
            .se-unread-separator::before, .se-unread-separator::after {
                content: ''; flex: 1; border-top: 1px solid currentColor;
            }
        `;
        document.head.appendChild(style);
        let activityTimer = null;
        const reconcileActivity = () => {
            if (isPageActive()) acknowledgeUnread();
        };
        const handleActivityChange = () => {
            reconcileActivity();
            // Focus/visibility events can precede the actual focus-state change.
            clearTimeout(activityTimer);
            if (!document.hidden) activityTimer = setTimeout(reconcileActivity, 100);
        };
        document.addEventListener('visibilitychange', handleActivityChange);
        window.addEventListener('focus', handleActivityChange);
        window.addEventListener('blur', handleActivityChange);
        window.addEventListener('pageshow', handleActivityChange);
        document.addEventListener('focusin', handleActivityChange);
        const acknowledgeInteraction = event => {
            if (event.isTrusted && !document.hidden) acknowledgeUnread();
        };
        document.addEventListener('pointerdown', acknowledgeInteraction, true);
        document.addEventListener('keydown', acknowledgeInteraction, true);
        const dismiss = event => {
            if (!isPageActive() || !event.isTrusted) return;
            dismissUnreadSeparator();
        };
        frame.addEventListener('pointerdown', dismiss);
        frame.addEventListener('wheel', dismiss, { passive: true });
        document.querySelector(SELECTORS.editor)?.addEventListener('input', dismiss);
    }

    // Message processing

    function processMessages() {
        const frame = document.querySelector(
            `${SELECTORS.shoutbox} ${SELECTORS.frame}`
        );

        if (!frame) return;

        const elements = frame.querySelectorAll(
            SELECTORS.message
        );

        if (!elements.length) return;

        const messages = [...elements].map(parseMessage);
        // Translate only verified system announcements as chat rows arrive or refresh.
        for (const message of messages) translateChatAnnouncement(message);

        const previousHighestId = state.highestShoutId;

        // Keep current DOM references.

        state.messages = new Map(
            messages.map(message => [message.id, message])
        );

        // Apply to every current row, including rows re-rendered by vBShout.
        applyHighlights(messages);

        // Compare every row with the previous batch, even in newest-first order.
        const newById = new Map();

        for (const message of messages) {
            const id = Number(message.id);

            if (Number.isSafeInteger(id)) {
                if (state.initialised && id > previousHighestId) newById.set(id, message);
                state.highestShoutId = Math.max(
                    state.highestShoutId,
                    id
                );
            }
        }

        // Initial message history.

        if (!state.initialised) {
            state.initialised = true;
            onInitialMessages(messages);
            return;
        }

        // Newly received messages.

        const newMessages = [...newById.values()]
            .sort((a, b) => Number(a.id) - Number(b.id));

        newMessages.forEach(message => {
            onNewMessage(message);
            recordUnread(message);
        });
        // Native refreshes also reconcile focus if the browser missed a focus event.
        if (isPageActive()) acknowledgeUnread();
        if (newMessages.length) updateUnreadIndicators();
        renderUnreadSeparator();
    }

    // Chat observer

    function observeChat(frame) {
        let scheduled = false;

        state.observer = new MutationObserver(() => {
            popoutScrollStates.get(frame)?.schedule();
            if (scheduled) return;

            scheduled = true;

            queueMicrotask(() => {
                scheduled = false;
                processMessages();
            });
        });

        state.observer.observe(frame, {
            childList: true,
            subtree: true,
            characterData: true
        });

        log('Chat observer attached');
    }

    // Chat editor layout — retain all native nodes and handlers.

    const boundEditors = new WeakSet();
    const originalWrap = new WeakMap();

    // Keep the native status image as the authoritative state and click target.
    const visibilityBindings = new WeakMap();

    function enhanceVisibility(controls) {
        const native = controls.querySelector('img[name="dbtech_vbshout_active"]');
        if (!native || visibilityBindings.has(native)) return;

        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'se-visibility';
        const ns = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(ns, 'svg');
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('aria-hidden', 'true');
        svg.setAttribute('fill', 'none');
        svg.setAttribute('stroke', 'currentColor');
        svg.setAttribute('stroke-width', '2');
        svg.setAttribute('stroke-linecap', 'round');
        svg.setAttribute('stroke-linejoin', 'round');
        const path = document.createElementNS(ns, 'path');
        svg.append(path);
        button.append(svg);

        function sync() {
            const file = (native.getAttribute('src') || '').split(/[?#]/)[0].split('/').pop().toLowerCase();
            const invisible = file === 'user-invisible.png' || file === 'user-invisible.gif';
            // This native control is a binary visibility toggle.
            // user-offline.png and user-invisible.png verified on Sidelinien.
            const visible = Boolean(file) && !invisible;
            native.classList.toggle('se-visibility-native', Boolean(file));
            button.hidden = !file;
            if (!file) return;
            path.setAttribute('d', invisible
                ? 'M3 3l18 18 M10.6 10.6a2 2 0 0 0 2.8 2.8 M9 5.4A10.7 10.7 0 0 1 12 5c6 0 10 7 10 7a15 15 0 0 1-3 3.6 M6 6C3.5 8 2 12 2 12s4 7 10 7a10 10 0 0 0 4-.8'
                : 'M2 12S6 5 12 5s10 7 10 7-4 7-10 7S2 12 2 12Z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z');
            button.setAttribute('aria-label', 'Synlig i Skakten');
            button.setAttribute('aria-pressed', String(visible));
            button.title = invisible ? 'Du er usynlig. Klik for at blive synlig.' : 'Du er synlig. Klik for at blive usynlig.';
        }
        button.addEventListener('click', () => native.click());
        // Move original and new control to the far right of the native group.
        controls.append(native, button);
        const observer = new MutationObserver(sync);
        observer.observe(native, { attributes: true, attributeFilter: ['src'] });
        visibilityBindings.set(native, observer);
        sync();
    }

    // Keep the native counter and native menu triggers; only change presentation.
    const styledControls = new WeakSet();

    // Formatting is a local editor operation; native vBShout parses the BBCode.
    const chatFormats = Object.freeze([
        { key: 'b', label: 'Fed', tag: 'b' },
        { key: 'i', label: 'Kursiv', tag: 'i' },
        { key: 'u', label: 'Understreget', tag: 'u' }
    ]);

    function formatChatSelection(editor, tag) {
        if (!editor || editor.disabled || editor.readOnly ||
            typeof editor.selectionStart !== 'number') return false;
        const start = editor.selectionStart;
        const end = editor.selectionEnd;
        const direction = editor.selectionDirection;
        const opening = `[${tag}]`;
        const closing = `[/${tag}]`;
        if (editor.maxLength >= 0 && editor.value.length + opening.length + closing.length > editor.maxLength) return false;
        const selected = editor.value.slice(start, end);
        editor.focus();
        editor.setRangeText(opening + selected + closing, start, end, 'end');
        editor.setSelectionRange(start + opening.length, end + opening.length, direction || 'none');
        editor.dispatchEvent(new Event('input', { bubbles: true }));
        // Older vBShout counters may listen for keyup rather than input.
        editor.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true }));
        return true;
    }

    function extendChatCommands(commands) {
        const menu = commands?.querySelector('ul.popupbody');
        if (!menu || menu.querySelector('[data-se-chat-format]')) return;
        for (const format of chatFormats) {
            const item = document.createElement('li');
            const link = document.createElement('a');
            link.href = '#';
            link.dataset.seChatFormat = format.tag;
            const label = document.createElement('span');
            label.className = 'se-format-label';
            label.textContent = format.label;
            const shortcut = document.createElement('span');
            shortcut.className = 'se-format-shortcut';
            shortcut.textContent = `Ctrl+${format.key.toUpperCase()}`;
            link.append(label, shortcut);
            link.addEventListener('mousedown', event => event.preventDefault());
            link.addEventListener('click', event => {
                event.preventDefault();
                formatChatSelection(document.querySelector(SELECTORS.editor), format.tag);
            });
            item.append(link);
            menu.append(item);
        }
    }

    function enhanceEditorControls(editor, controls, send) {
        let field = editor.parentElement;
        if (!field.classList.contains('se-editor-field')) {
            field = document.createElement('div');
            field.className = 'se-editor-field';
            editor.before(field);
            field.append(editor);
        }
        const counter = controls.querySelector('[name="dbtech_vbshout_remainingchars"]');
        if (counter) {
            const wrapper = counter.parentElement;
            wrapper.classList.add('se-character-counter');
            wrapper.title = 'Resterende tegn';
            field.append(wrapper);
            field.classList.add('se-has-counter');
        }
        const nativeCommands = [...controls.children].find(child =>
            child.querySelector('[name="dbtech_vbshout_setcommand"]'));
        extendChatCommands(nativeCommands);
        if (styledControls.has(controls)) return;
        styledControls.add(controls);
        send.classList.add('se-send');
        function syncSend() {
            const label = send.value === 'Shout' ? 'Send besked' : send.value;
            send.title = label;
            send.setAttribute('aria-label', label);
            send.classList.toggle('se-send-editing', send.value !== 'Shout');
        }
        new MutationObserver(syncSend).observe(send, {attributes:true, attributeFilter:['value']});
        syncSend();

        const commands = [...controls.children].find(child =>
            child.querySelector('[name="dbtech_vbshout_setcommand"]'));
        const commandLink = commands?.querySelector('a.popupctrl');
        if (commandLink) {
            commandLink.classList.add('se-command-trigger');
            commandLink.title = 'Kommandoer';
            commandLink.setAttribute('aria-label', 'Kommandoer');
        }
        const target = controls.querySelector('[name="dbtech_vbshout_target"]');
        const targetLink = target?.querySelector('a.popupctrl');
        if (targetLink) {
            targetLink.classList.add('se-target-trigger');
            function syncTarget() {
                const label = targetLink.textContent.replace(/\s+/g, ' ').trim();
                const everyone = /^(?:To\s+Everyone|Til\s+Alle)\.?$/i.test(label);
                targetLink.classList.toggle('se-target-public', everyone);
                targetLink.title = everyone ? 'Send til alle – vælg modtager' : label;
                targetLink.setAttribute('aria-label', targetLink.title);
            }
            new MutationObserver(syncTarget).observe(targetLink, {childList:true, characterData:true, subtree:true});
            syncTarget();
        }
    }

    // Only the reversed standalone chat needs refresh scroll compensation.
    // Remember a visible message by ID, not its DOM node (vBShout replaces rows).
    const popoutScrollStates = new WeakMap();
    function initialisePopoutScroll(frame) {
        if (!popoutMode || popoutScrollStates.has(frame)) return;
        let snapshot = null, pending = 0;
        const active = () => frame.classList.contains('se-newest-last') &&
            frame.clientHeight > 0 && frame.isConnected;
        const remember = () => {
            if (!active()) { snapshot = null; return; }
            const top = frame.getBoundingClientRect().top + frame.clientTop;
            const offset = frame.scrollTop;
            const atEnd = frame.scrollHeight - frame.clientHeight - offset <= 3;
            const row = !atEnd && [...frame.querySelectorAll(SELECTORS.message)]
                .filter(el => { const r = el.getBoundingClientRect(); return r.bottom > top && r.top < top + frame.clientHeight; })
                .sort((a,b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)[0];
            snapshot = { atEnd, offset, id: row ? row.dataset.shoutid : null,
                relative: row ? row.getBoundingClientRect().top - top : 0 };
        };
        const cancel = () => { if (pending) cancelAnimationFrame(pending); pending = 0; };
        const restore = () => {
            pending = 0;
            if (!active() || !snapshot) return;
            if (snapshot.atEnd) {
                frame.scrollTop = Math.max(0, frame.scrollHeight - frame.clientHeight);
            } else {
                const row = snapshot.id && [...frame.querySelectorAll(SELECTORS.message)]
                    .find(el => el.dataset.shoutid === snapshot.id);
                const top = frame.getBoundingClientRect().top + frame.clientTop;
                frame.scrollTop = row ? frame.scrollTop + row.getBoundingClientRect().top - top - snapshot.relative : snapshot.offset;
            }
            remember();
        };
        const schedule = () => {
            if (active() && snapshot && !pending) pending = requestAnimationFrame(restore);
        };
        // Refresh-driven scroll events must not overwrite the pre-refresh anchor.
        frame.addEventListener('scroll', () => { if (!pending) remember(); }, { passive: true });
        // Explicit reading gestures take precedence over a queued correction.
        for (const type of ['wheel', 'pointerdown', 'touchstart', 'keydown']) {
            frame.addEventListener(type, () => { cancel(); remember(); }, { passive: true });
        }
        popoutScrollStates.set(frame, { schedule, reset: () => { cancel(); remember(); } });
    }

    // A one-shot scroll after initial messages or an explicit order change.
    // Leave native refresh scrolling and subsequent manual scrolling alone.
    let newestEdgeRequest = 0;
    function scheduleNewestEdge(frame) {
        const request = ++newestEdgeRequest;
        const reverse = effectiveChatLayout().messageOrder === 'newest-last';
        requestAnimationFrame(() => requestAnimationFrame(() => {
            if (request !== newestEdgeRequest || !frame.isConnected ||
                frame.classList.contains('se-newest-last') !== reverse ||
                !frame.getClientRects().length || !frame.querySelector(SELECTORS.message)) return;
            frame.scrollTop = reverse ? Math.max(0, frame.scrollHeight - frame.clientHeight) : 0;
            popoutScrollStates.get(frame)?.reset();
        }));
    }

    // Reverse presentation only; keep native DOM order and the unread boundary intact.
    function applyMessageOrder() {
        const frame = document.querySelector(`${SELECTORS.shoutbox} ${SELECTORS.frame}`);
        if (!frame) return;
        const reverse = effectiveChatLayout().messageOrder === 'newest-last';
        const changed = frame.classList.contains('se-newest-last') !== reverse;
        frame.classList.toggle('se-newest-last', reverse);
        if (changed) popoutScrollStates.get(frame)?.reset();
        if (changed && frame.querySelector(SELECTORS.message)) scheduleNewestEdge(frame);
    }

    function applyEditorLayout() {
        const editor = document.querySelector(SELECTORS.editor);
        if (!editor) return;

        const left = editor.closest('ul.dbtech_shoutarea_left');
        const container = left?.parentElement;
        const frame = document.querySelector(`${SELECTORS.shoutbox} ${SELECTORS.frame}`);
        const chat = container && [...container.children].find(
            child => child !== left && frame && child.contains(frame)
        );
        if (!left || !container || !chat) {
            report('warn', 'Editor layout not recognised; leaving native layout intact');
            return;
        }

        if (!document.getElementById('se-editor-css')) {
            const style = document.createElement('style');
            style.id = 'se-editor-css';
            style.textContent = `
                #dbtech_shoutbox1 .se-newest-last > div[name="dbtech_vbshout_content"] {
                    display: flex !important;
                    flex-direction: column-reverse !important;
                }
                #dbtech_shoutbox1 .se-newest-last > div[name="dbtech_vbshout_content"] > * {
                    flex: 0 0 auto;
                }
                .popupbody a[data-se-chat-format] {
                    display: flex !important; align-items: center; justify-content: space-between;
                    gap: 12px; box-sizing: border-box;
                }
                .popupbody a[data-se-chat-format="b"] .se-format-label { font-weight: bold !important; }
                .popupbody a[data-se-chat-format="i"] .se-format-label { font-style: italic !important; }
                .popupbody a[data-se-chat-format="u"] .se-format-label { text-decoration: underline !important; }
                .popupbody a[data-se-chat-format] .se-format-shortcut {
                    font-weight: normal !important; font-style: normal !important;
                    text-decoration: none !important; opacity: .7; white-space: nowrap;
                }
                #dbtech_shoutbox1 .se-visibility-native { display: none !important; }
                #dbtech_shoutbox1 .se-visibility[hidden] { display: none !important; }
                #dbtech_shoutbox1 .se-visibility {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    width: var(--se-control-size, 30px);
                    height: var(--se-control-size, 30px);
                    box-sizing: border-box;
                    vertical-align: middle;
                    margin-left: .5em;
                    padding: .2em;
                    border: 1px solid #8797aa;
                    border-radius: 3px;
                    background: transparent;
                    color: inherit;
                    font: inherit;
                    cursor: pointer;
                    white-space: nowrap;
                }
                #dbtech_shoutbox1 .se-visibility svg { width: 18px; height: 18px; flex: none; }
                #dbtech_shoutbox1 .se-character-counter {
                    display: inline-block;
                    min-width: 6ch;
                    text-align: center;
                    font-variant-numeric: tabular-nums;
                    margin-right: .4em;
                    vertical-align: middle;
                    white-space: nowrap;
                }
                #dbtech_shoutbox1 .se-visibility:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
                #dbtech_shoutbox1 .se-editor-layout {
                    display: flex !important;
                    flex-direction: column !important;
                    align-items: stretch !important;
                    gap: 6px;
                    width: 100% !important;
                    box-sizing: border-box;
                }
                #dbtech_shoutbox1 .se-editor-layout > .se-editor-column,
                #dbtech_shoutbox1 .se-editor-layout > .se-chat-column {
                    float: none !important;
                    width: 100% !important;
                    min-width: 0 !important;
                    max-width: none !important;
                    box-sizing: border-box;
                    margin-left: 0 !important;
                    margin-right: 0 !important;
                    flex: 0 0 auto;
                }
                #dbtech_shoutbox1 .se-editor-column { order: 0; }
                #dbtech_shoutbox1 .se-chat-column { order: 1; }
                #dbtech_shoutbox1 .se-editor-bottom > .se-editor-column { order: 2; }
                #dbtech_shoutbox1 .se-editor-column > li {
                    height: auto !important;
                    display: flex !important;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 8px;
                    overflow: visible !important;
                }
                #dbtech_shoutbox1 .se-editor-column > li > .se-editor-controls {
                    float: none !important;
                    display: flex !important;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 6px;
                    flex: 0 1 auto;
                    padding-right: 0 !important;
                    max-width: 100%;
                    white-space: normal !important;
                }
                #dbtech_shoutbox1 .se-editor-column > li > #dbtech_vbshout_editor1 {
                    flex: 1 1 240px;
                    width: 0 !important;
                    min-width: 0 !important;
                    max-width: 100%;
                }
                #dbtech_shoutbox1 #dbtech_vbshout_editor1 {
                    display: block !important;
                    float: none !important;
                    width: 100% !important;
                    box-sizing: border-box;
                    height: 6em !important;
                    min-height: 0 !important;
                    resize: vertical;
                    white-space: pre-wrap !important;
                    overflow-y: auto !important;
                }
                #dbtech_shoutbox1 #dbtech_vbshout_editor1.se-single-line {
                    height: var(--se-control-size) !important;
                    max-height: var(--se-control-size) !important;
                    line-height: 1.4 !important;
                    padding: .3em .45em !important;
                    white-space: pre !important;
                    overflow-x: auto !important;
                    overflow-y: hidden !important;
                    resize: none !important;
                    border-radius: 3px !important;
                }

                #dbtech_shoutbox1 .se-editor-field {
                    position: relative; flex: 1 1 240px; min-width: 0; max-width: 100%;
                }
                #dbtech_shoutbox1 .se-editor-field.se-has-counter #dbtech_vbshout_editor1 {
                    padding-right: 7ch !important;
                }
                #dbtech_shoutbox1 .se-editor-field .se-character-counter {
                    position: absolute; right: .6em; top: 6px; margin: 0;
                    min-width: 0; opacity: .58; font-size: .85em;
                    pointer-events: none; line-height: 1.4;
                }
                #dbtech_shoutbox1 .se-editor-field:focus-within .se-character-counter { opacity: .8; }
                #dbtech_shoutbox1 .se-editor-column > li {
                    --se-control-size: 30px;
                    --se-icon-size: 18px;
                }
                #dbtech_shoutbox1 .se-editor-controls {
                    --se-control-border: #8797aa;
                    --se-control-primary: #304969;
                }
                #dbtech_shoutbox1 .se-editor-controls .se-visibility,
                #dbtech_shoutbox1 .se-editor-controls .se-send,
                #dbtech_shoutbox1 .se-editor-controls .se-command-trigger,
                #dbtech_shoutbox1 .se-editor-controls .se-target-trigger {
                    box-sizing: border-box; display: inline-flex !important;
                    align-items: center; justify-content: center;
                    height: var(--se-control-size) !important;
                    min-height: var(--se-control-size) !important;
                    max-height: var(--se-control-size) !important;
                    min-width: var(--se-control-size) !important;
                    border: 1px solid var(--se-control-border) !important;
                    border-radius: 3px !important;
                    padding: 0 !important; margin: 0 !important; vertical-align: middle;
                    background: transparent; color: inherit; text-decoration: none;
                    font: inherit; line-height: 1 !important; cursor: pointer; white-space: nowrap;
                    float: none !important; flex: 0 0 auto;
                    box-shadow: none !important; text-shadow: none !important;
                }
                #dbtech_shoutbox1 .se-editor-controls .se-visibility[hidden] { display: none !important; }
                #dbtech_shoutbox1 .se-editor-controls .se-send {
                    width: var(--se-control-size); color: transparent !important;
                    text-shadow: none !important; background-color: var(--se-control-primary);
                    border-color: var(--se-control-primary) !important;
                    background-image: url("${SVG_ICONS.chatSend}");
                    background-repeat: no-repeat !important; background-position: center !important;
                    background-size: var(--se-icon-size, 18px) var(--se-icon-size, 18px) !important;
                }
                #dbtech_shoutbox1 .se-editor-controls .se-send.se-send-editing {
                    width: auto; color: white !important; background-image: none;
                }
                #dbtech_shoutbox1 .se-editor-controls .se-send:disabled { opacity: .5; cursor: default; }
                #dbtech_shoutbox1 .se-editor-controls .se-command-trigger,
                #dbtech_shoutbox1 .se-editor-controls .se-target-trigger.se-target-public {
                    font-size: 0 !important; width: var(--se-control-size); height: var(--se-control-size);
                }
                #dbtech_shoutbox1 .se-editor-controls .se-command-trigger::before,
                #dbtech_shoutbox1 .se-editor-controls .se-target-trigger::before {
                    content: ''; display: inline-block; flex: none; width: var(--se-icon-size); height: var(--se-icon-size);
                    background: currentColor;
                    mask: url("${SVG_ICONS.chatCommand}") center / contain no-repeat;
                }
                #dbtech_shoutbox1 .se-editor-controls .se-target-trigger::before {
                    mask-image: url("${SVG_ICONS.chatPrivateTarget}"); margin-right: .25em;
                }
                #dbtech_shoutbox1 .se-editor-controls .se-target-trigger.se-target-public::before {
                    mask-image: url("${SVG_ICONS.chatPublicTarget}");
                }
                /* Native menu wrappers must not introduce their own line-box alignment. */
                #dbtech_shoutbox1 .se-editor-controls > .popupmenu {
                    display: inline-flex !important;
                    align-items: center;
                    flex: 0 0 auto;
                    float: none !important;
                    margin: 0 !important;
                    padding: 0 !important;
                }
                #dbtech_shoutbox1 .se-editor-controls :is(.se-command-trigger, .se-target-trigger) {
                    background-image: none !important;
                }
                #dbtech_shoutbox1 .se-editor-controls :is(.se-visibility, .se-send:not(.se-send-editing), .se-command-trigger, .se-target-trigger.se-target-public) {
                    width: var(--se-control-size) !important;
                    max-width: var(--se-control-size) !important;
                }
                #dbtech_shoutbox1 .se-editor-controls .se-target-trigger.se-target-public::before { margin: 0 !important; }
                #dbtech_shoutbox1 .se-editor-controls .se-target-trigger:not(.se-target-public) { padding: 0 .4em !important; }
                #dbtech_shoutbox1 .se-editor-controls .se-target-trigger.se-target-public * { font-size: 0 !important; }
                #dbtech_shoutbox1 .se-editor-controls .se-command-trigger:focus-visible,
                #dbtech_shoutbox1 .se-editor-controls .se-target-trigger:focus-visible,
                #dbtech_shoutbox1 .se-editor-controls .se-send:focus-visible { outline: 2px solid #8797aa; outline-offset: 2px; }
            `;
            document.head.appendChild(style);
        }
        container.classList.add('se-editor-layout');
        left.classList.add('se-editor-column');
        chat.classList.add('se-chat-column');
        container.classList.toggle('se-editor-bottom', effectiveChatLayout().inputPosition === 'bottom');
        editor.classList.toggle('se-single-line', settings.singleLineInput);

        // Move the existing control group, not a copy, within the same form.
        const form = editor.closest(SELECTORS.form);
        const send = form?.querySelector(`${SELECTORS.sendButton}[data-instanceid="1"]`);
        const controls = send?.parentElement;
        const editorRow = editor.closest('ul.dbtech_shoutarea_left > li');
        if (controls && editorRow && controls !== editorRow &&
            controls.querySelector('[name="dbtech_vbshout_active"]') &&
            controls.querySelector('[name="dbtech_vbshout_target"]')) {
            controls.classList.add('se-editor-controls');
            if (controls.parentElement !== editorRow) {
                editorRow.appendChild(controls);
            }
            enhanceVisibility(controls);
            enhanceEditorControls(editor, controls, send);
        }

        if (!originalWrap.has(editor)) {
            originalWrap.set(editor, editor.getAttribute('wrap'));
        }
        if (settings.singleLineInput) {
            editor.setAttribute('wrap', 'off');
        } else {
            const wrap = originalWrap.get(editor);
            if (wrap === null) editor.removeAttribute('wrap');
            else editor.setAttribute('wrap', wrap);
        }

        if (!boundEditors.has(editor)) {
            boundEditors.add(editor);
            editor.addEventListener('paste', event => {
                if (!settings.singleLineInput || !event.clipboardData) return;
                const text = event.clipboardData.getData('text/plain');
                if (!/[\r\n]/.test(text)) return;
                event.preventDefault();
                editor.setRangeText(text.replace(/\r\n|[\r\n]/g, ' '),
                    editor.selectionStart, editor.selectionEnd, 'end');
                editor.dispatchEvent(new Event('input', { bubbles: true }));
            });
            editor.addEventListener('keydown', event => {
                if (event.isComposing || event.keyCode === 229) return;
                if (event.ctrlKey && !event.altKey && !event.shiftKey && !event.metaKey) {
                    const format = chatFormats.find(item => item.key === event.key.toLowerCase());
                    if (format && !editor.disabled && !editor.readOnly) {
                        event.preventDefault();
                        event.stopImmediatePropagation();
                        if (!event.repeat) formatChatSelection(editor, format.tag);
                        return;
                    }
                }
                if (event.key !== 'Enter') return;
                if (!settings.singleLineInput) {
                    // Preserve the textarea's default newline, not native Enter-to-send.
                    event.stopImmediatePropagation();
                    return;
                }
                const button = editor.closest(SELECTORS.form)?.querySelector(
                    `${SELECTORS.sendButton}[data-instanceid="1"]`
                );
                if (!button || button.disabled) return;
                event.preventDefault();
                event.stopImmediatePropagation();
                if (!event.repeat && editor.value.trim()) button.click();
            }, true);
            editor.addEventListener('keypress', event => {
                if (!settings.singleLineInput && event.key === 'Enter' && !event.isComposing) {
                    event.stopImmediatePropagation();
                }
            }, true);
        }
        log('Editor layout:', effectiveChatLayout().inputPosition, settings.singleLineInput ? 'single-line' : 'multiline');
    }

    // Pop-out presentation: keep the native form and its handlers in place.
    const popoutMode = new URLSearchParams(location.search).get('skakt-popout') === '1';
    let popupWindow = null;
    let embeddedPopoutActive = false;
    const POPOUT_LEASE = 'skakt-enhanced-dev.popout.lease';
    const POPOUT_FOCUS = 'skakt-enhanced-dev.popout.focus';
    const POPOUT_TTL = 120000;
    const popupId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    let embeddedBox = null;
    let directPopupId = null;

    function readPopoutLease() {
        try {
            const lease = JSON.parse(localStorage.getItem(POPOUT_LEASE) || 'null');
            return lease && lease.expires > Date.now() ? lease : null;
        } catch { return null; }
    }

    function writePopoutLease(id, pending = false) {
        try {
            localStorage.setItem(POPOUT_LEASE, JSON.stringify({
                id, pending, expires: Date.now() + (pending ? 15000 : POPOUT_TTL)
            }));
        } catch { /* Direct window reference remains available. */ }
    }

    function releasePopoutLease(id) {
        try {
            if (readPopoutLease()?.id === id) localStorage.removeItem(POPOUT_LEASE);
        } catch { /* Storage may be unavailable. */ }
    }

    function updatePopoutButton() {
        const button = document.getElementById('se-popout-button');
        if (!button || popoutMode) return;
        button.hidden = false;
        button.title = embeddedPopoutActive ? 'Vis Skakten i separat vindue' : 'Åbn Skakten i separat vindue';
        button.setAttribute('aria-label', button.title);
    }

    function setEmbeddedPopoutActive(active) {
        if (popoutMode || !embeddedBox || active === embeddedPopoutActive) return;
        embeddedPopoutActive = active;
        if (chatRefresh) {
            chatRefresh.last = null;
            chatRefresh.acceptAfter = performance.now();
            applyChatRefreshSettings();
        }
        // Local collapse only: do not change vBulletin's shared collapse cookie.
        embeddedBox.classList.toggle('se-embedded-popout', active);
        updatePopoutButton();
        if (active) {
            unread.count = 0;
            dismissUnreadSeparator();
            updateUnreadIndicators();
        } else {
            // The embedded frame was hidden; a scroll while hidden has no usable extent.
            // Read the latest preferences in case the lease event preceded the settings event.
            settings = loadSettings();
            onSettingsChanged();
            const frame = embeddedBox.querySelector(SELECTORS.frame);
            if (frame) scheduleNewestEdge(frame);
        }
    }

    function syncEmbeddedPopout() {
        if (popoutMode) return;
        if (popupWindow?.closed) {
            popupWindow = null;
            releasePopoutLease(directPopupId || popupId);
            directPopupId = null;
        } else if (popupWindow) {
            try { directPopupId = popupWindow.__seDevPopoutId || directPopupId; } catch { /* cross-origin navigation */ }
        }
        setEmbeddedPopoutActive(Boolean(popupWindow || readPopoutLease()));
    }

    function initialisePopupLease() {
        window.__seDevPopoutId = popupId;
        const renew = () => writePopoutLease(popupId);
        renew();
        let timer = setInterval(renew, 10000);
        window.addEventListener('focus', renew);
        window.addEventListener('storage', event => {
            if (event.key === POPOUT_FOCUS) {
                try { window.focus(); } catch { /* Browser may refuse focus. */ }
            }
        });
        window.addEventListener('pagehide', () => {
            clearInterval(timer);
            releasePopoutLease(popupId);
        });
        window.addEventListener('pageshow', event => {
            if (event.persisted) { renew(); timer = setInterval(renew, 10000); }
        });
    }

    // Native polling stays entirely owned by vBShout. The clock is an estimate
    // anchored to observed shoutbox network activity, not an additional poller.
    let chatRefresh = null;
    function applyChatRefreshSettings() {
        if (!chatRefresh) return;
        const r = chatRefresh;
        const page = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
        try {
            const options = page.vBShout?.instanceOptions?.[r.instance];
            if (options && Number(options.refresh) > 0) {
                if (r.original === undefined) r.original = options.refresh;
                if (!detectSkaktTweaker()) {
                    const desired = settings.refreshInterval === 'native' ? r.original : Number(settings.refreshInterval);
                    if (Number(options.refresh) !== Number(desired)) options.refresh = desired;
                }
                const next = Number(options.refresh);
                if (r.seconds !== next) { r.seconds = next; r.last = null; }
            }
        } catch (error) { /* sandbox or native implementation unavailable */ }
        r.indicator.hidden = !settings.refreshIndicator || (!popoutMode && embeddedPopoutActive);
        paintChatRefresh();
    }

    function paintChatRefresh() {
        const r = chatRefresh;
        if (!r || r.indicator.hidden) return;
        const elapsed = r.last === null ? null : Math.max(0, (performance.now() - r.last) / 1000);
        const remaining = elapsed === null || !r.seconds ? null : Math.max(0, r.seconds - elapsed);
        const text = remaining === null || remaining === 0 ? '–' : String(Math.ceil(remaining));
        const title = !r.seconds ? 'Opdateringsinterval ikke tilgængeligt' : remaining === null || remaining === 0
            ? 'Afventer aktivitet i Skakten · interval ' + r.seconds + ' sek.'
            : 'Ca. ' + text + ' sek. til næste opdatering';
        if (r.number.textContent !== text) r.number.textContent = text;
        r.ring.setAttribute('stroke-dasharray', ((remaining || 0) / (r.seconds || 1) * 56.55).toFixed(2) + ' 56.55');
        if (r.indicator.title !== title) r.indicator.title = title;
    }

    function initialiseChatRefresh(frame) {
        const header = frame.closest(SELECTORS.form)?.querySelector('.blockhead');
        if (!header || chatRefresh) return;
        const indicator = document.createElement('span');
        indicator.className = 'se-refresh-indicator';
        indicator.innerHTML = `<svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-opacity=".3" stroke-width="1.8"/><circle class="se-refresh-ring" cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8" transform="rotate(-90 12 12)"/><text x="12" y="15.5" fill="currentColor" text-anchor="middle" font-size="10">–</text></svg>`;
        const style = document.createElement('style');
        style.textContent = `.se-refresh-indicator {position:absolute;right:58px;top:50%;transform:translateY(-50%);display:inline-flex;align-items:center;color:inherit;line-height:1;} body.se-popout .se-refresh-indicator {right:34px;} .se-refresh-indicator[hidden]{display:none!important;}`;
        document.head.append(style);
        header.append(indicator);
        chatRefresh = { instance: frame.dataset.instanceid || '1', indicator, ring: indicator.querySelector('.se-refresh-ring'), number: indicator.querySelector('text'), original: undefined, seconds: null, last: null, acceptAfter: !popoutMode && embeddedPopoutActive ? performance.now() : 0 };
        applyChatRefreshSettings();
        // Observe actual completed same-origin vBShout requests, including idle
        // refreshes with no DOM changes. Resource timing cannot distinguish
        // every action or prove success, hence the deliberately estimated UI.
        try {
            const observer = new PerformanceObserver(list => {
                for (const entry of list.getEntries()) {
                    const url = new URL(entry.name, location.href);
                    if (url.origin !== location.origin || !/\/vbshout\.php$/i.test(url.pathname) || !['xmlhttprequest','fetch'].includes(entry.initiatorType)) continue;
                    applyChatRefreshSettings();
                    const completedAt = entry.responseEnd || performance.now();
                    if ((!popoutMode && embeddedPopoutActive) || completedAt < chatRefresh.acceptAfter) continue;
                    chatRefresh.last = Math.max(chatRefresh.last || 0, completedAt);
                }
                paintChatRefresh();
            });
            observer.observe({type:'resource', buffered:true});
        } catch { /* No timing API: show waiting rather than an invented countdown. */ }
        setInterval(() => { if (!document.hidden) { applyChatRefreshSettings(); } }, 250);
    }

    // The native header menu only exposes an inaccessible archive.
    function simplifyChatHeader(frame) {
        const header = frame.closest(SELECTORS.form)?.querySelector('.blockhead');
        const menu = header?.querySelector(':scope > .popupmenu');
        const trigger = menu?.querySelector(':scope > a.popupctrl');
        if (!trigger) return;

        const title = document.createElement('span');
        title.className = 'se-chat-title';
        title.textContent = trigger.textContent.trim() + ' · DEV';
        menu.replaceWith(title);
    }

    function initialisePopout(frame) {
        const box = frame.closest(SELECTORS.shoutbox);
        const form = box?.closest(SELECTORS.form);
        const header = form?.querySelector('.blockhead');
        if (!header) return;
        const style = document.createElement('style');
        style.textContent = `
            .se-window-button { display:inline-flex; align-items:center; justify-content:center; width:24px; height:24px; padding:3px; border:0; background:transparent; color:inherit; cursor:pointer; position:absolute; right:30px; top:50%; transform:translateY(-50%); }
            .se-window-button[hidden] { display:none !important; }
            .se-window-button svg { width:16px; height:16px; }
            .se-window-button:focus-visible { outline:2px solid currentColor; }
            .se-popout-path { width:100% !important; max-width:none !important; min-width:0 !important; margin:0 !important; padding:0 !important; float:none !important; box-sizing:border-box !important; }
            .se-popout-hidden, .se-embedded-popout { display:none !important; }
            html.se-popout-root, body.se-popout { overflow:hidden !important; width:100% !important; height:100% !important; min-height:0 !important; min-width:0 !important; margin:0 !important; box-sizing:border-box !important; }
            body.se-popout { padding:6px !important; }
            body.se-popout .se-popout-path { min-height:0 !important; height:auto !important; }
            body.se-popout :is(#footer, .footer, #footer_select, #footer_links, #footer_time, #footer_copyright, #footer_morecopyright) { display:none !important; }
            body.se-popout form[name="dbtech_vbshout_form"] > .collapse { padding-bottom:0 !important; }
            body.se-popout #dbtech_shoutbox1 .dbtech_vbshout_frame { box-sizing:border-box !important; overflow-y:auto !important; overscroll-behavior:contain; }
            body.se-popout #dbtech_shoutbox1 .dbtech_vbshout_frame.se-newest-last { overflow-anchor:none; }
            body.se-popout .se-window-button { right:6px; }
            body.se-popout #collapse_dbtech_shoutbox1 { display:none !important; }
            body.se-popout #dbtech_shoutbox1 { display:block !important; }
        `;
        document.head.appendChild(style);
        header.style.position = 'relative';
        const button = document.createElement('button');
        button.type = 'button'; button.id = 'se-popout-button'; button.className = 'se-window-button';
        button.title = popoutMode ? 'Indstillinger' : 'Åbn Skakten i separat vindue';
        button.setAttribute('aria-label', button.title);
        button.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${popoutMode ? '<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2" fill="currentColor"/><circle cx="16" cy="12" r="2" fill="currentColor"/><circle cx="10" cy="18" r="2" fill="currentColor"/>' : '<path d="M13 5h6v6m0-6-9 9M10 5H5v14h14v-5"/>'}</svg>`;
        header.appendChild(button);
        updatePopoutButton();
        button.addEventListener('click', () => {
            if (popoutMode) { createSettingsDialog('chat').openSettings(); return; }
            if (popupWindow && !popupWindow.closed) { popupWindow.focus(); return; }
            if (readPopoutLease()) {
                // A popup opened by a different forum tab can receive a focus request.
                try { localStorage.setItem(POPOUT_FOCUS, `${Date.now()}-${Math.random()}`); } catch { /* ignored */ }
                syncEmbeddedPopout();
                return;
            }
            const url = new URL('/forums/forum.php', location.origin);
            url.searchParams.set('skakt-popout', '1');
            writePopoutLease(popupId, true);
            popupWindow = window.open(url.href, 'skakt-enhanced-dev-popout', 'popup=yes,width=650,height=850,resizable=yes,scrollbars=yes');
            if (!popupWindow) {
                releasePopoutLease(popupId);
                alert('Tillad pop op-vinduer for at åbne Skakten separat.');
            } else {
                setEmbeddedPopoutActive(true);
                popupWindow.focus();
            }
        });
        if (!popoutMode) {
            embeddedBox = box;
            syncEmbeddedPopout();
            window.addEventListener('storage', event => {
                if (event.key === POPOUT_LEASE || event.key === null) syncEmbeddedPopout();
            });
            window.addEventListener('focus', syncEmbeddedPopout);
            document.addEventListener('visibilitychange', syncEmbeddedPopout);
            setInterval(syncEmbeddedPopout, 1000);
            return;
        }
        initialisePopupLease();
        document.title = 'Skakten – Sidelinien+ DEV';
        document.documentElement.classList.add('se-popout-root');
        document.body.classList.add('se-popout');
        window.scrollTo(0, 0);
        for (let node = form; node && node !== document.body; node = node.parentElement) {
            node.classList.add('se-popout-path');
            for (const sibling of node.parentElement.children) {
                if (sibling !== node && !['SCRIPT','STYLE','LINK','DIALOG'].includes(sibling.tagName)) sibling.classList.add('se-popout-hidden');
            }
        }
        initialisePopoutScroll(frame);
        // Calculate from actual chrome/editor heights, retaining native scrolling.
        let pending = false;
        const resize = () => {
            pending = false;
            const overhead = form.getBoundingClientRect().height - frame.getBoundingClientRect().height;
            const top = form.getBoundingClientRect().top + window.scrollY;
            const bottomInset = parseFloat(getComputedStyle(document.body).paddingBottom) || 0;
            const height = Math.max(32, Math.floor(document.documentElement.clientHeight - top - overhead - bottomInset));
            if (frame.style.getPropertyValue('height') !== `${height}px`) {
                popoutScrollStates.get(frame)?.schedule();
                frame.style.setProperty('height', `${height}px`, 'important');
            }
        };
        const schedule = () => { if (!pending) { pending = true; requestAnimationFrame(resize); } };
        window.addEventListener('resize', schedule);
        const observer = new ResizeObserver(schedule);
        observer.observe(form);
        schedule();
    }

    // Native post previews. Retrieval and rendering are independent of hover activation.
    let closePostPreview = () => {};

    function classifyPostPreview(raw) {
        try {
            const url = new URL(raw, location.href);
            if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.port !== location.port) return null;
            const aliases = ['sidelinien.dk', 'www.sidelinien.dk'];
            if (url.hostname !== location.hostname && !(aliases.includes(url.hostname) && aliases.includes(location.hostname))) return null;
            if (!/^\/(?:forums\/)?showthread\.php$/i.test(url.pathname)) return null;
            // Construct a read-only request, never forward arbitrary action parameters.
            const fragment = /^#post(\d+)$/.exec(url.hash)?.[1];
            const p = url.searchParams.get('p');
            const t = url.searchParams.get('t');
            const slug = /^\?(\d+)(?:-[^&]*)?(?:&|$)/.exec(url.search)?.[1];
            const id = fragment || (/^\d+$/.test(p || '') ? p : null);
            const thread = /^\d+$/.test(t || '') ? t : slug;
            if (!id && !thread) return null;
            const request = new URL(url.pathname, location.origin);
            if (id) request.searchParams.set('p', id);
            else {
                request.searchParams.set('t', thread);
                const page = url.searchParams.get('page');
                if (/^[1-9]\d*$/.test(page || '')) request.searchParams.set('page', page);
            }
            // The preview footer may only navigate to the same validated target.
            const href = id ? `${request.href}#post${id}` : request.href;
            return { request: request.href, postId: id, href };
        } catch { return null; }
    }

    function decodePostPreview(bytes, contentType = '', pageCharset = document.characterSet) {
        const data = new Uint8Array(bytes);
        // BOM takes precedence, then HTTP charset, then the HTML declaration.
        if (data[0] === 0xef && data[1] === 0xbb && data[2] === 0xbf) return new TextDecoder('utf-8').decode(data);
        if (data[0] === 0xff && data[1] === 0xfe) return new TextDecoder('utf-16le').decode(data);
        if (data[0] === 0xfe && data[1] === 0xff) return new TextDecoder('utf-16be').decode(data);
        const charset = value => /charset\s*=\s*["']?([\w.-]+)/i.exec(value)?.[1];
        const head = new TextDecoder('windows-1252').decode(data.subarray(0, 8192));
        const meta = [...head.matchAll(/<meta\b[^>]*>/gi)].map(m => charset(m[0])).find(Boolean);
        const declared = charset(contentType) || meta;
        if (declared) {
            try { return new TextDecoder(declared, {fatal:true}).decode(data); } catch { /* incorrect or unsupported declaration */ }
        }
        try { return new TextDecoder('utf-8', {fatal:true}).decode(data); } catch { /* legacy encoding */ }
        try { return new TextDecoder(pageCharset, {fatal:true}).decode(data); } catch { return new TextDecoder('windows-1252').decode(data); }
    }

    function extractPostPreview(html, target) {
        // A template is inert: remote images, scripts and iframes are never activated.
        const template = document.createElement('template');
        template.innerHTML = html;
        const root = template.content;
        const message = target.postId ? root.querySelector(`#post_message_${target.postId}`) : root.querySelector('#posts [id^="post_message_"]');
        if (!message) {
            log('Preview target missing', 'page contains posts', Boolean(root.querySelector('#posts [id^="post_message_"]')));
            throw new Error('Indlægget kunne ikke findes.');
        }
        const post = message.closest('.postbit, .postbitlegacy, .postcontainer, li[id^="post_"]') || message.parentElement;
        const text = (node) => node?.textContent.trim().replace(/\s+/g, ' ') || '';
        const title = (text(root.querySelector('#pagetitle .threadtitle, #pagetitle h1, h1.threadtitle')) || text(post.querySelector('.posttitle')) || 'Forumindlæg').replace(/^(?:Emner|Thread|Tråd):\s*/i, '');
        const author = text(post.querySelector('.userinfo .username, .userinfo_noavatar .username, a.username, .username_container .username'));
        const date = text(post.querySelector('.posthead .date, .posthead .postdate, .postdate'));
        const number = text(post.querySelector('.postcounter'));
        // Rebuild only basic formatting; omit all attributes, executable content and remote media.
        const allowed = new Set(['P','DIV','SPAN','BR','B','STRONG','I','EM','U','S','STRIKE','BLOCKQUOTE','UL','OL','LI','PRE','CODE','HR','SMALL','SUB','SUP','H2','H3','H4']);
        const blocked = new Set(['SCRIPT','STYLE','IFRAME','OBJECT','EMBED','FORM','INPUT','BUTTON','VIDEO','AUDIO','SVG','MATH','TEMPLATE','NOSCRIPT','LINK','META','BASE']);
        function clean(node, parent, depth = 0) {
            if (depth > 80) return;
            if (node.nodeType === 3) { parent.append(document.createTextNode(node.nodeValue)); return; }
            if (node.nodeType !== 1 || blocked.has(node.tagName)) return;
            // Native vBulletin quotes use a div wrapper rather than a semantic blockquote.
            if (node.matches('.bbcode_quote, .quote_container') && !node.matches('.bbcode_quote > .quote_container')) {
                const quote = document.createElement('blockquote');
                const attribution = node.querySelector('.bbcode_postedby, .quoteauthor');
                const content = node.querySelector('.bbcode_quote .message, .quote_container .message, .quotecontent, .quote_content, .message');
                if (attribution && content) {
                    const heading = document.createElement('div'); heading.className = 'se-post-preview-quote-author';
                    heading.textContent = text(attribution).replace(/\s*(?:Se meddelelser|View Post)\s*$/i, '');
                    quote.append(heading);
                    for (const n of content.childNodes) clean(n, quote, depth + 1);
                } else {
                    for (const n of node.childNodes) clean(n, quote, depth + 1);
                }
                parent.append(quote); return;
            }
            if (node.tagName === 'IMG') { parent.append(document.createTextNode(node.getAttribute('alt') || '[Billede]')); return; }
            const child = allowed.has(node.tagName) ? document.createElement(node.tagName.toLowerCase()) : parent;
            if (child !== parent) parent.append(child);
            for (const n of node.childNodes) clean(n, child, depth + 1);
        }
        const body = document.createElement('div');
        body.className = 'se-post-preview-content';
        const content = message.querySelector('.postcontent') || message;
        for (const child of content.childNodes) clean(child, body);
        return { title, author, date, number, body };
    }

    function initialisePostPreviews() {
        const style = document.createElement('style');
        style.textContent = `
#se-post-preview { position:fixed; z-index:99990; box-sizing:border-box; width:440px; max-width:calc(100vw - 16px); max-height:calc(100vh - 16px); display:flex; flex-direction:column; background:var(--se-flat-panel,#fff); color:var(--se-flat-text,#303942); border:1px solid var(--se-flat-border,#b9c4cf); font:12px/1.5 Arial,sans-serif; overflow:hidden; text-align:left; }
#se-post-preview[hidden] {display:none!important;}
#se-post-preview .se-post-preview-title {background:var(--se-flat-blue,#536f86);color:var(--se-flat-white,#fff);font-weight:bold;padding:8px 10px;overflow-wrap:anywhere;}
#se-post-preview .se-post-preview-meta {background:var(--se-flat-muted,#f0f2f4);padding:6px 10px;white-space:pre-wrap;overflow-wrap:anywhere;}
#se-post-preview .se-post-preview-content {padding:10px;overflow:auto;min-height:0;max-height:55vh;overflow-wrap:anywhere;white-space:normal;}
#se-post-preview .se-post-preview-content blockquote {margin:6px 0;padding:6px 10px;border-left:2px solid var(--se-flat-border,#b9c4cf);background:var(--se-flat-muted,#f0f2f4);}
#se-post-preview .se-post-preview-quote-author {font-weight:bold;font-style:normal;margin-bottom:4px;}
#se-post-preview .se-post-preview-content pre {white-space:pre-wrap;}
#se-post-preview .se-post-preview-footer {padding:6px 10px;border-top:1px solid var(--se-flat-border,#b9c4cf);text-align:right;}
#se-post-preview a {color:var(--se-flat-link,#426780);}
`;
        document.head.append(style);
        const panel = document.createElement('aside');
        panel.id = 'se-post-preview'; panel.hidden = true;
        panel.setAttribute('aria-label', 'Forhåndsvisning af forumindlæg');
        document.body.append(panel);
        let source = null, anchor = null, showTimer, hideTimer, controller, sequence = 0, originalTooltip = null;
        const cache = new Map();
        const enabled = () => settings.previewPosts && !detectSkaktTweaker();
        const findLink = node => node instanceof Element ? node.closest(`${SELECTORS.shoutbox} ${SELECTORS.message} ${SELECTORS.messageText} a[href]`) : null;
        function bindAnchor(link) {
            if (anchor && originalTooltip !== null && anchor.getAttribute('title') === '') anchor.setAttribute('title', originalTooltip);
            anchor = link;
            originalTooltip = link?.getAttribute('title') ?? null;
            if (originalTooltip !== null) link.setAttribute('title', '');
        }
        function close() {
            clearTimeout(showTimer); clearTimeout(hideTimer); ++sequence;
            controller?.abort(); controller = null;
            bindAnchor(null);
            source = null;
            panel.hidden = true; panel.replaceChildren();
        }
        closePostPreview = close;
        function position() {
            if (!source || panel.hidden) return;
            // Keep the last reading position when a refresh moves or removes the row.
            if (anchor?.isConnected && !source.displaced) source.rect = anchor.getBoundingClientRect();
            const rect = source.rect;
            const margin = 8, gap = 2;
            const vw = document.documentElement.clientWidth, vh = document.documentElement.clientHeight;
            const clamp = (n, low, high) => Math.max(low, Math.min(n, high));
            // Measure natural height afresh after loading or resizing.
            panel.style.maxHeight = `${Math.max(0, vh - 2 * margin)}px`;
            panel.style.width = '440px';
            const w = panel.offsetWidth, h = panel.offsetHeight;
            const below = vh - margin - rect.bottom - gap;
            const above = rect.top - margin - gap;
            const right = vw - margin - rect.right - gap;
            const left = rect.left - margin - gap;
            let x, y;
            if (below >= h || above >= h || Math.max(below, above) >= 160 || Math.max(right, left) < 220) {
                const useBelow = below >= h || (above < h && below >= above);
                const available = useBelow ? below : above;
                if (available < 100) { close(); return; }
                panel.style.maxHeight = `${Math.floor(available)}px`;
                x = clamp(rect.left, margin, vw - w - margin);
                y = useBelow ? rect.bottom + gap : rect.top - gap - panel.offsetHeight;
            } else {
                const useRight = right >= left;
                panel.style.width = `${Math.min(440, Math.floor(useRight ? right : left))}px`;
                x = useRight ? rect.right + gap : rect.left - gap - panel.offsetWidth;
                y = clamp(rect.top, margin, vh - panel.offsetHeight - margin);
            }
            panel.style.left = `${clamp(x, margin, vw - panel.offsetWidth - margin)}px`;
            panel.style.top = `${clamp(y, margin, vh - panel.offsetHeight - margin)}px`;
        }
        function draw(target, data, message) {
            panel.replaceChildren();
            const title = document.createElement('div'); title.className = 'se-post-preview-title'; title.textContent = data?.title || 'Forumindlæg';
            panel.append(title);
            if (data) {
                const meta = document.createElement('div'); meta.className = 'se-post-preview-meta';
                meta.textContent = [data.author, [data.date, data.number].filter(Boolean).join(' · ')].filter(Boolean).join('\n');
                if (meta.textContent) panel.append(meta);
                panel.append(data.body.cloneNode(true));
            } else {
                const body = document.createElement('div'); body.className = 'se-post-preview-content'; body.textContent = message; panel.append(body);
            }
            const footer = document.createElement('div'); footer.className = 'se-post-preview-footer';
            const link = document.createElement('a'); link.href = target.href; link.textContent = 'Gå til indlæg'; link.target = '_blank'; link.rel = 'noopener noreferrer'; footer.append(link); panel.append(footer);
            panel.hidden = false; position();
        }
        async function open() {
            if (!enabled() || !anchor?.isConnected) { close(); return; }
            const { target } = source;
            source.rect = anchor.getBoundingClientRect();
            const current = ++sequence;
            const cached = cache.get(target.request);
            if (cached && Date.now() - cached.time < 120000) { draw(target, cached.data); return; }
            draw(target, null, 'Indlæser indlæg…');
            if (current !== sequence) return;
            const requestController = new AbortController(); controller = requestController;
            const timeout = setTimeout(() => requestController.abort(), 10000);
            let stage = 'fetch';
            try {
                const response = await fetch(target.request, { mode:'same-origin', credentials:'same-origin', signal:requestController.signal });
                if (current !== sequence) return;
                stage = 'response';
                log('Preview response', response.status, 'redirected', response.redirected);
                if (!response.ok || new URL(response.url).origin !== location.origin) throw new Error('Indlægget kunne ikke indlæses.');
                stage = 'read/decode';
                const html = decodePostPreview(await response.arrayBuffer(), response.headers.get('content-type') || '');
                if (current !== sequence) return;
                stage = 'extract';
                const data = extractPostPreview(html, target);
                stage = 'render';
                if (current !== sequence || !enabled()) return;
                cache.delete(target.request); cache.set(target.request, {time:Date.now(), data});
                while (cache.size > 20) cache.delete(cache.keys().next().value);
                draw(target, data);
            } catch {
                if (current !== sequence || !enabled()) return;
                log('Preview failed', requestController.signal.aborted ? 'timeout' : stage);
                draw(target, null, 'Indlægget kunne ikke indlæses.');
            } finally { clearTimeout(timeout); if (controller === requestController) controller = null; }
        }
        function schedule(link) {
            if (!enabled() || !link) return;
            const target = classifyPostPreview(link.href);
            if (!target) return;
            clearTimeout(hideTimer);
            if (anchor === link) return;
            close();
            source = { shoutId: link.closest(SELECTORS.message).dataset.shoutid, target };
            bindAnchor(link);
            showTimer = setTimeout(open, 500);
        }
        function leave() { if (panel.hidden) { close(); return; } clearTimeout(hideTimer); hideTimer = setTimeout(close, 250); }
        document.addEventListener('pointerover', event => {
            if (event.pointerType === 'touch' || source?.displaced) return;
            const link = findLink(event.target);
            if (link && !link.contains(event.relatedTarget)) schedule(link);
        });
        // A refresh can put another link under a stationary pointer without a real exit.
        document.addEventListener('pointermove', event => {
            if (!source?.displaced || event.pointerType === 'touch') return;
            source.displaced = false;
            if (panel.contains(event.target) || anchor?.contains(event.target)) {
                clearTimeout(hideTimer);
                return;
            }
            leave();
            schedule(findLink(event.target));
        });
        document.addEventListener('pointerout', event => {
            if (event.pointerType === 'touch' || (source?.displaced && event.relatedTarget)) return;
            const link = findLink(event.target);
            if (link === anchor && link && !link.contains(event.relatedTarget) && !panel.contains(event.relatedTarget)) leave();
        });
        panel.addEventListener('pointerenter', () => clearTimeout(hideTimer));
        panel.addEventListener('pointerleave', event => { if (!anchor?.contains(event.relatedTarget)) leave(); });
        document.addEventListener('keydown', event => { if (event.key === 'Escape' && source) close(); });
        window.addEventListener('resize', position);
        const chat = document.querySelector(SELECTORS.shoutbox);
        // Native refresh and the reversed popout can both adjust the frame scroll.
        document.addEventListener('scroll', event => {
            if (!source || panel.contains(event.target)) return;
            if (chat?.contains(event.target) && event.target.matches(SELECTORS.frame)) return;
            close();
        }, true);
        chat?.addEventListener('wheel', () => { if (source) close(); }, { passive: true });
        const observer = new MutationObserver(() => {
            if (!source) return;
            if (!enabled()) { close(); return; }
            if (anchor?.isConnected) return;
            if (anchor) source.displaced = true;
            const links = chat.querySelectorAll(`${SELECTORS.message} ${SELECTORS.messageText} a[href]`);
            const replacement = Array.from(links).find(link =>
                link.closest(SELECTORS.message).dataset.shoutid === source.shoutId &&
                classifyPostPreview(link.href)?.request === source.target.request);
            bindAnchor(replacement || null);
        });
        if (chat) observer.observe(chat, {childList:true, subtree:true});
    }

    // Initialisation

    function initialise(frame) {
        log(`Initialising v${APP.version}`);

        state.username = document.querySelector(
            SELECTORS.currentUser
        )?.textContent.trim() ?? null;

        log('Current user detected:', Boolean(state.username));

        try {
            applyEditorLayout();
        } catch (error) {
            report('error', 'Editor layout failed', error);
        }
        simplifyChatHeader(frame);
        try { initialisePopout(frame); } catch (error) { report('warn', 'Pop-out layout failed', error); }
        applyMessageOrder();
        initialiseUnread(frame);
        initialiseChatRefresh(frame);
        observeChat(frame);
        initialisePostPreviews();
        processMessages();
        applyTranslations();

        log('Initialisation complete.');
    }

    // Wait for vBShout

    function waitForShoutbox() {
        const findFrame = () => document.querySelector(
            `${SELECTORS.shoutbox} ${SELECTORS.frame}`
        );

        const frame = findFrame();

        if (frame) {
            initialise(frame);
            return;
        }

        const observer = new MutationObserver(() => {
            const frame = findFrame();

            if (frame) {
                observer.disconnect();
                initialise(frame);
            }
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });

        setTimeout(() => {
            observer.disconnect();
        }, 15000);
    }

    function start() {
        if (document.getElementById('se-settings-css')) {
            console.warn('[Sidelinien+ DEV] Sidelinien+ kører allerede. Udviklingsversionen starter ikke.');
            return;
        }
        log(`Starting v${APP.version}`);
        try {
            addSettingsStyles();
            addSettingsNavigation();
            addNavigationIcons();
            applyForumSettings();
        } catch (error) {
            report('error', 'Settings initialisation failed', error);
        }
        window.addEventListener('storage', event => {
            if (event.key === STORAGE_KEY) { settings = loadSettings(); onSettingsChanged(); }
        });
        observeTranslations();
        waitForShoutbox();
    }

    start();

})();

/*
MIT License

Copyright (c) 2026 Klaus Rafn Hansen

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

This licence covers the Sidelinien+ software only. All third-party club
crests are excluded. See THIRD-PARTY-NOTICES.md for third-party terms.

# Third-party notices

## Club crests

The Danish club crests served through Footmap and the Universitatea Craiova crest come from FMG Standard Logos Megapack. They are displayed for fixture identification and excluded from the Sidelinien+ MIT licence. Redistribution rights have not been independently verified. Sidelinien+ has no official affiliation with the clubs. Rights holders can contact the maintainer through [GitHub Issues](https://github.com/AgnosticCrayonEater/sidelinien-plus/issues). Legitimate removal requests will be addressed promptly.

## SVG icons

These precautionary credits cover possible sources of embedded or modified geometry. The source of individual drawings remains uncertain.

### [Feather 4.29.2](https://raw.githubusercontent.com/feathericons/feather/v4.29.2/LICENSE)

The MIT License (MIT)

Copyright (c) 2013-2023 Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

### [Lucide 0.468.0](https://raw.githubusercontent.com/lucide-icons/lucide/0.468.0/LICENSE)

ISC License

Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

### [Tabler Icons 3.24.0](https://raw.githubusercontent.com/tabler/tabler-icons/v3.24.0/LICENSE)

MIT License

Copyright (c) 2020-2024 Paweł Kuna

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
