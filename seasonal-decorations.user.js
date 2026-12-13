// ==UserScript==
// @name         Seasonal Decorations
// @namespace    https://seasonal-decorations.userscript/
// @version      2.0
// @description  Adds a winter scene to any site you choose: falling snow that piles up, a grumpy snow shoveler, Santa's sleigh, and holiday touches from many traditions
// @author       HaArD
// @license      Public Domain
// @homepageURL  https://github.com/HaArD2000/seasonal
// @supportURL   https://github.com/HaArD2000/seasonal/issues
// @updateURL    https://raw.githubusercontent.com/HaArD2000/seasonal/main/seasonal-decorations.user.js
// @downloadURL  https://raw.githubusercontent.com/HaArD2000/seasonal/main/seasonal-decorations.user.js
// @icon         data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0xMiAtMTIgMjQgMjQiPjxnIHRyYW5zZm9ybT0icm90YXRlKDApIj48cGF0aCBkPSJNMCwwVi0xMC41TTAsLTRMLTMsLTdNMCwtNEwzLC03TTAsLTcuNUwtMiwtOS41TTAsLTcuNUwyLC05LjUiIHN0cm9rZT0iIzNhN2JkNSIgc3Ryb2tlLXdpZHRoPSIxLjgiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgZmlsbD0ibm9uZSIvPjwvZz48ZyB0cmFuc2Zvcm09InJvdGF0ZSg2MCkiPjxwYXRoIGQ9Ik0wLDBWLTEwLjVNMCwtNEwtMywtN00wLC00TDMsLTdNMCwtNy41TC0yLC05LjVNMCwtNy41TDIsLTkuNSIgc3Ryb2tlPSIjM2E3YmQ1IiBzdHJva2Utd2lkdGg9IjEuOCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBmaWxsPSJub25lIi8+PC9nPjxnIHRyYW5zZm9ybT0icm90YXRlKDEyMCkiPjxwYXRoIGQ9Ik0wLDBWLTEwLjVNMCwtNEwtMywtN00wLC00TDMsLTdNMCwtNy41TC0yLC05LjVNMCwtNy41TDIsLTkuNSIgc3Ryb2tlPSIjM2E3YmQ1IiBzdHJva2Utd2lkdGg9IjEuOCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBmaWxsPSJub25lIi8+PC9nPjxnIHRyYW5zZm9ybT0icm90YXRlKDE4MCkiPjxwYXRoIGQ9Ik0wLDBWLTEwLjVNMCwtNEwtMywtN00wLC00TDMsLTdNMCwtNy41TC0yLC05LjVNMCwtNy41TDIsLTkuNSIgc3Ryb2tlPSIjM2E3YmQ1IiBzdHJva2Utd2lkdGg9IjEuOCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBmaWxsPSJub25lIi8+PC9nPjxnIHRyYW5zZm9ybT0icm90YXRlKDI0MCkiPjxwYXRoIGQ9Ik0wLDBWLTEwLjVNMCwtNEwtMywtN00wLC00TDMsLTdNMCwtNy41TC0yLC05LjVNMCwtNy41TDIsLTkuNSIgc3Ryb2tlPSIjM2E3YmQ1IiBzdHJva2Utd2lkdGg9IjEuOCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBmaWxsPSJub25lIi8+PC9nPjxnIHRyYW5zZm9ybT0icm90YXRlKDMwMCkiPjxwYXRoIGQ9Ik0wLDBWLTEwLjVNMCwtNEwtMywtN00wLC00TDMsLTdNMCwtNy41TC0yLC05LjVNMCwtNy41TDIsLTkuNSIgc3Ryb2tlPSIjM2E3YmQ1IiBzdHJva2Utd2lkdGg9IjEuOCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBmaWxsPSJub25lIi8+PC9nPjwvc3ZnPg==
// Nothing runs until you choose your sites. Add them in your script manager, not in this file,
// or the next update will erase them. In Tampermonkey: this script's Settings tab > User matches.
// In Violentmonkey: this script's Settings tab, where you can add your own @match rules. Example: https://www.example.org/*
// @match        https://example.com/*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    // =====================================================================
    // === CONFIGURATION ===
    // =====================================================================
    const CONFIG = {
        // --- General ---
        previewDate: '', // Preview any date and time, e.g. '2026-12-31 23:59:40'. Leave '' to use the real date.
        contentWidthRatio: 0.5, // Share of the screen width used by the site's main column. Decorations use the sides.
        sideItemMaxWidth: 220, // Largest width (px) of a decoration in the side areas
        sideItemOpacity: 0.7, // Side decorations and the snowman are see-through, and hop to the other side when the mouse comes near
        topGarlands: true, // Allow full-width holiday garlands along the top of the screen

        // --- Seasons (MM-DD) ---
        snowSeasonStart: '11-01', // Snow, shoveler, wind, frost and snowman run between these dates
        snowSeasonEnd: '02-29',

        // --- Snow ---
        maxAccumHeightRatio: 0.02, // Max pile height as % of viewport
        snowIntervalMs: 200, // Time between flakes
        maxActiveFlakes: 100, // Limit falling flakes
        groundResolution: 6, // px per accumulation column
        minSize: 10, // px
        maxSize: 20, // px
        minSpeed: 1.0, // px per frame (at 60 fps)
        maxSpeed: 3.0, // px per frame (at 60 fps)
        pileStepRatio: 0.6, // How much a landed flake raises the pile (x its size)

        // --- Weather and scenery ---
        windEnabled: true, // Occasional gusts that blow the snow sideways
        northernLightsEnabled: true, // Occasional faint northern lights during snow season
        frostEnabled: true, // Frost creeps in from the corners when the snow pile is high
        snowmanEnabled: true, // A snowman builds himself while snow is on the ground. Scrolling melts him away.
        snowmanStartMinutes: 3, // Minutes of snow on the ground before the first snowball appears (carries over between pages)
        snowmanStageSeconds: 20, // Once started, seconds between each new part of the snowman
        decorReturnMs: 1500, // After scrolling stops, wait this long before the decorations fade back in

        // --- Snow shoveler --- (his gags are surprises and have no settings)
        shovelEnabled: true,
        shovelTriggerRatio: 0.8, // Start shoveling when total snow reaches this % of max
        shovelStopEveryRatio: 0.15, // Stop to grumble every X% of screen width
        shovelHeight: 90, // px tall
        shovelSpeed: 1.0, // Overall speed multiplier (2.0 = twice as fast)
        shovelStepPx: 5, // px moved per walking frame
        shovelFrameMs: 75, // Time per walking frame (lower = faster walk)
        shovelTossEvery: 16, // Toss the snow every N walking frames
        shovelGrumbleMs: 2200, // How long each grumble stop lasts
        shovelCurses: ['#@$%!', '&%*@#!', '$#!*%', '@#$&!!', '*grumble*', '%$#@&*!', '#$%@ snow!'],

        // --- Santa ---
        christmasSantaEnabled: true, // Full sack from christmasSantaStart to Dec 24, then empty and tired until christmasSantaEnd
        christmasSantaStart: '12-01',
        christmasSantaEnd: '01-05',
        orthodoxSantaEnabled: true, // Extra flights with a full sack on January 6-7 for Orthodox Christmas
        santaPresents: true, // Santa sometimes drops a present into the snow
        santaMinIntervalSec: 60, // Random wait between flights (min)...
        santaMaxIntervalSec: 180, // ...and max
        santaMinScale: 0.45, // Smallest (farthest away) size...
        santaMaxScale: 1.1, // ...and largest (closest) size
        santaBaseWidth: 260, // px wide at scale 1.0
        santaSpeed: 1.0, // Speed multiplier
        santaMaxAltitudeRatio: 0.45, // Flight path stays in the top X% of the screen
        santaSparkles: true, // Sparkle trail behind the sleigh

        // --- Holidays and observances (each can be turned off) ---
        hanukkahEnabled: true, // Menorah with one more candle each night (dates worked out automatically)
        kwanzaaEnabled: true, // Kinara with one more candle each day, December 26 to January 1
        diwaliEnabled: true, // Diyas, rangoli and a marigold garland for the 5-day festival, fireworks on the main day
        diwaliDates: { 2026: '11-08', 2027: '10-29', 2028: '10-17', 2029: '11-05', 2030: '10-26' }, // Main day each year (add more as needed)
        ramadanEnabled: true, // Crescent moon and lanterns during Ramadan, plus Eid al-Fitr (dates worked out automatically)
        bodhiDayEnabled: true, // Bodhi tree with lights and a leaf garland on December 8
        lunarNewYearEnabled: true, // Lanterns, the Fu sign, firecrackers on day 1 and a lion dance for 15 days
        lunarNewYearDates: { 2026: '02-17', 2027: '02-06', 2028: '01-26', 2029: '02-13', 2030: '02-03', 2031: '01-23', 2032: '02-11', 2033: '01-31', 2034: '02-19', 2035: '02-08' },
        winterSolsticeEnabled: true, // A full day of strong northern lights on the longest night
        winterSolsticeDate: '12-21',
        newYearsEnabled: true, // Fireworks all day on December 31 and January 1, with a countdown at midnight

        debug: false
    };

    // =====================================================================
    // === SMALL HELPERS ===
    // =====================================================================
    const pick = arr => arr[Math.floor(Math.random() * arr.length)];
    const rand = (a, b) => a + Math.random() * (b - a);
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    function mulberry32(a) {
        return function () {
            a |= 0; a = a + 0x6D2B79F5 | 0;
            let t = Math.imul(a ^ a >>> 15, 1 | a);
            t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
            return ((t ^ t >>> 14) >>> 0) / 4294967296;
        };
    }

    // --- Dates ---
    const previewBase = (() => {
        const m = /^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?$/.exec((CONFIG.previewDate || '').trim());
        if (!m) return null;
        return new Date(+m[1], m[2] - 1, +m[3], +(m[4] || 12), +(m[5] || 0), +(m[6] || 0)).getTime();
    })();
    const loadedAt = Date.now();
    const nowDate = () => new Date(previewBase !== null ? previewBase + (Date.now() - loadedAt) : Date.now());
    const md = d => (d.getMonth() + 1) * 100 + d.getDate();
    const parseMD = s => { const [m, d] = String(s).split('-').map(Number); return m * 100 + d; };
    const inMD = (d, a, b) => { const x = md(d), s = parseMD(a), e = parseMD(b); return s <= e ? (x >= s && x <= e) : (x >= s || x <= e); };
    const addDays = (d, n) => { const t = new Date(d.getTime()); t.setDate(t.getDate() + n); return t; };
    const dayDiff = (a, b) => Math.round((new Date(a.getFullYear(), a.getMonth(), a.getDate()) - new Date(b.getFullYear(), b.getMonth(), b.getDate())) / 86400000);
    const dateFromMD = (y, s) => { const [m, d] = String(s).split('-').map(Number); return new Date(y, m - 1, d); };
    // Hebrew and Islamic days begin at sunset, so evenings count as the next day
    const eveningShift = d => (d.getHours() >= 17 ? addDays(d, 1) : d);
    function calParts(fmt, d) {
        const o = {};
        try { for (const p of fmt.formatToParts(d)) o[p.type] = p.value; } catch (e) { /* calendar not supported */ }
        return o;
    }
    let HEBREW = null, ISLAMIC = null, CHINESE = null;
    try { HEBREW = new Intl.DateTimeFormat('en-u-ca-hebrew', { month: 'long', day: 'numeric' }); } catch (e) { /* ignore */ }
    try { ISLAMIC = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { month: 'numeric', day: 'numeric' }); } catch (e) { /* ignore */ }
    try { CHINESE = new Intl.DateTimeFormat('en-u-ca-chinese', { month: 'numeric', day: 'numeric' }); } catch (e) { /* ignore */ }

    function hanukkahNight(d) {
        if (!HEBREW) return 0;
        const a = eveningShift(d);
        for (let k = 0; k < 8; k++) {
            const p = calParts(HEBREW, addDays(a, -k));
            if (p.month === 'Kislev' && +p.day === 25) return k + 1;
        }
        return 0;
    }
    function lunarNewYearStart(y) {
        if (CONFIG.lunarNewYearDates[y]) return dateFromMD(y, CONFIG.lunarNewYearDates[y]);
        if (!CHINESE) return null;
        for (let t = new Date(y, 0, 20); t < new Date(y, 1, 22); t = addDays(t, 1)) {
            const p = calParts(CHINESE, t);
            if (p.month === '1' && p.day === '1') return t;
        }
        return null;
    }
    const ZODIAC = ['Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'];

    // =====================================================================
    // === DRAWING HELPERS (everything is SVG drawn in code) ===
    // =====================================================================
    const OL = '#0f141c', RED = '#c9302c', GOLD = '#e8b33c', WHITE = '#fff';
    const f1 = n => (+n).toFixed(1);
    const L = (a, b, c, w) => `<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
    const P = (p, c, w) => `<polyline points="${p.map(q => f1(q[0]) + ',' + f1(q[1])).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
    const T = (p, c, w, ow = 1.8) => P(p, OL, w + ow) + P(p, c, w);
    const C = (x, y, r, c, o = 0) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${c}"${o ? ` stroke="${OL}" stroke-width="${o}"` : ''}/>`;
    const glow = (x, y, r, col = '#ffd25a') => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#wsg_${col.slice(1)})"/>`;
    function svgDoc(viewBox, body) {
        const cols = new Set();
        body.replace(/url\(#wsg_([0-9a-fA-F]{6})\)/g, (m, c) => { cols.add(c); return m; });
        const defs = cols.size ? `<defs>${[...cols].map(c => `<radialGradient id="wsg_${c}"><stop offset="0" stop-color="#${c}" stop-opacity="0.6"/><stop offset="0.45" stop-color="#${c}" stop-opacity="0.22"/><stop offset="1" stop-color="#${c}" stop-opacity="0"/></radialGradient>`).join('')}</defs>` : '';
        return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${defs}${body}</svg>`;
    }
    function star5(cx, cy, r, fill, o = 0) {
        const pts = [];
        for (let i = 0; i < 10; i++) {
            const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
            pts.push(f1(cx + Math.cos(a) * rr) + ',' + f1(cy + Math.sin(a) * rr));
        }
        return `<polygon points="${pts.join(' ')}" fill="${fill}"${o ? ` stroke="${OL}" stroke-width="${o}"` : ''} stroke-linejoin="round"/>`;
    }
    const flame = (x, y, s, fr) => {
        const h = fr ? 9 : 10.5, w = fr ? 3.6 : 3.1, lean = fr ? 0.8 : -0.6;
        return glow(x, y - 2 * s, 11 * s, '#ffcf5a') +
            `<path d="M${f1(x + lean * s)},${f1(y - h * s)} Q${f1(x + w * s)},${f1(y - 2 * s)} ${f1(x)},${f1(y + 2 * s)} Q${f1(x - w * s)},${f1(y - 2 * s)} ${f1(x + lean * s)},${f1(y - h * s)} Z" fill="#ffb12b"/>` +
            `<path d="M${f1(x + lean * 0.5 * s)},${f1(y - h * 0.55 * s)} Q${f1(x + 1.6 * s)},${f1(y - 0.5 * s)} ${f1(x)},${f1(y + 1.5 * s)} Q${f1(x - 1.6 * s)},${f1(y - 0.5 * s)} ${f1(x + lean * 0.5 * s)},${f1(y - h * 0.55 * s)} Z" fill="#fff2a8"/>`;
    };
    const quadPt = (p0, p1, p2, t) => [(1 - t) * (1 - t) * p0[0] + 2 * t * (1 - t) * p1[0] + t * t * p2[0], (1 - t) * (1 - t) * p0[1] + 2 * t * (1 - t) * p1[1] + t * t * p2[1]];

    // --- Snowflakes ---
    function flakeSVG(t) {
        const st = 'stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"';
        let arm = '';
        if (t === 0) arm = `<path d="M0,0V-10M0,-7L-2.6,-9.6M0,-7L2.6,-9.6" ${st}/>`;
        if (t === 1) arm = `<path d="M0,0V-10.5M0,-4L-3,-7M0,-4L3,-7M0,-7.5L-2,-9.5M0,-7.5L2,-9.5" ${st}/>`;
        if (t === 2) arm = `<path d="M0,-3V-8.5" ${st}/><circle cx="0" cy="-10" r="1.5" fill="#fff"/>`;
        if (t === 3) arm = `<path d="M0,0V-10.5M0,-4.5L-2,-6.5L0,-8.5L2,-6.5Z" ${st}/>`;
        let s = '';
        for (let i = 0; i < 6; i++) s += `<g transform="rotate(${i * 60})">${arm}</g>`;
        if (t === 2) {
            const hex = [0, 1, 2, 3, 4, 5].map(i => { const a = i * Math.PI / 3; return f1(3.2 * Math.sin(a)) + ',' + f1(-3.2 * Math.cos(a)); }).join(' ');
            s += `<polygon points="${hex}" ${st}/>`;
        }
        return svgDoc('-12 -12 24 24', s);
    }

    // --- People (the shoveler and his neighbour) ---
    const SK = '#f1c7a5';
    const PAL_SHOVELER = { jk: '#2f6fb3', jkd: '#24578d', pn: '#3a3f4a', pnd: '#2a2e36', hat: RED, hatRib: '#a82724', scarf: RED, mitt: RED, mittD: '#a82724', zip: '#1f4f82' };
    const PAL_NEIGHBOUR = { jk: '#3f8f4e', jkd: '#2f6d3b', pn: '#4a4033', pnd: '#3a3228', hat: '#6b7280', hatRib: '#545b66', scarf: '#e0b93a', mitt: '#333', mittD: '#222', zip: '#2a5e35' };

    function drawShovel(A, B) {
        const dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy);
        const ux = dx / l, uy = dy / l, px = -uy, py = ux;
        const q = (s, t) => [B[0] + ux * s + px * t, B[1] + uy * s + py * t];
        const blade = [q(0, -3), q(0, 3), q(10, 5), q(10, -5)];
        return T([A, B], '#b07a42', 2.4) +
            T([[A[0] - px * 2.2, A[1] - py * 2.2], [A[0] + px * 2.2, A[1] + py * 2.2]], '#222', 1.8) +
            `<polygon points="${blade.map(p => f1(p[0]) + ',' + f1(p[1])).join(' ')}" fill="#a9b4bf" stroke="${OL}" stroke-width="1" stroke-linejoin="round"/>` +
            L(q(1.5, 0), q(9, 0), '#8693a0', 1);
    }
    const drawBoot = (f, front, dark) => `<ellipse cx="${f1(front ? f[0] : f[0] + 2)}" cy="${f1(f[1] - 1.6)}" rx="${front ? 3.2 : 4.4}" ry="2.5" fill="${dark ? '#432b19' : '#5a3b24'}" stroke="${OL}" stroke-width="0.9"/>`;
    const drawMitt = (h, c, r = 2.8) => C(h[0], h[1], r, c, 1);
    function drawToque(x, y, pal, front) {
        return `<path d="M${x - 6.6},${y - 2.6} Q${x - 6.6},${y - 11.5} ${x},${y - 12} Q${x + 6.6},${y - 11.5} ${x + 6.6},${y - 2.6} Z" fill="${pal.hat}" stroke="${OL}" stroke-width="0.9"/>` +
            L([x - 3, y - 10], [x - 3.6, y - 4], pal.hatRib, 0.9) + L([x, y - 11.5], [x, y - 4], pal.hatRib, 0.9) + L([x + 3, y - 10], [x + 3.6, y - 4], pal.hatRib, 0.9) +
            `<rect x="${x - 7}" y="${y - 4.8}" width="14" height="2.8" rx="1.2" fill="#eef2f6" stroke="${OL}" stroke-width="0.8"/>` +
            C(front ? x : x - 2.4, y - 12.4, 2.4, '#eef2f6', 1);
    }
    const looseToque = (x, y, rot, pal = PAL_SHOVELER) => `<g transform="rotate(${rot} ${x} ${y})">${drawToque(x, y, pal, true)}</g>`;
    function drawMug(x, y, phase) {
        const steam = phase
            ? `M${x - 1},${y - 5} q1.6,-2 0,-4 q-1.6,-2 0,-4 M${x + 1.8},${y - 5} q-1.6,-2 0,-4 q1.6,-2 0,-4`
            : `M${x - 1},${y - 5} q-1.6,-2 0,-4 q1.6,-2 0,-4 M${x + 1.8},${y - 5} q1.6,-2 0,-4 q-1.6,-2 0,-4`;
        return `<path d="${steam}" stroke="#fff" stroke-opacity="0.75" stroke-width="1" fill="none" stroke-linecap="round"/>` +
            `<path d="M${x + 3},${y - 2} q3.2,0 3.2,2.3 q0,2.3 -3.2,2.3" stroke="${OL}" stroke-width="1.6" fill="none"/>` +
            `<rect x="${x - 3}" y="${y - 3.5}" width="6" height="7.5" rx="1.2" fill="#e9e2d0" stroke="${OL}" stroke-width="0.8"/>` +
            `<rect x="${x - 3}" y="${y - 0.5}" width="6" height="1.6" fill="${RED}"/>` +
            `<ellipse cx="${x}" cy="${y - 3.3}" rx="2.6" ry="0.8" fill="#6b3a1e"/>`;
    }
    function drawPresent(cx, cy, sz, col = '#2e8b57', rib = GOLD) {
        const h = sz / 2;
        return `<rect x="${f1(cx - h)}" y="${f1(cy - h * 0.6)}" width="${f1(sz)}" height="${f1(sz * 0.8)}" fill="${col}" stroke="${OL}" stroke-width="0.9"/>` +
            `<rect x="${f1(cx - h - 1)}" y="${f1(cy - h * 0.85)}" width="${f1(sz + 2)}" height="${f1(sz * 0.28)}" fill="${col}" stroke="${OL}" stroke-width="0.9"/>` +
            `<rect x="${f1(cx - sz * 0.09)}" y="${f1(cy - h * 0.85)}" width="${f1(sz * 0.18)}" height="${f1(sz * 0.925)}" fill="${rib}"/>` +
            `<ellipse cx="${f1(cx - sz * 0.18)}" cy="${f1(cy - h * 1.05)}" rx="${f1(sz * 0.2)}" ry="${f1(sz * 0.12)}" fill="none" stroke="${rib}" stroke-width="${f1(sz * 0.08)}"/>` +
            `<ellipse cx="${f1(cx + sz * 0.18)}" cy="${f1(cy - h * 1.05)}" rx="${f1(sz * 0.2)}" ry="${f1(sz * 0.12)}" fill="none" stroke="${rib}" stroke-width="${f1(sz * 0.08)}"/>`;
    }

    function drawHead(h, front, mood, pal, hat, steam, glasses) {
        const [x, y] = h, BR = '#3a2a20';
        let s = `<circle cx="${x}" cy="${y}" r="6.4" fill="${SK}" stroke="${OL}" stroke-width="1"/>`;
        if (front) {
            if (mood === 'happy' || mood === 'calm') {
                s += `<path d="M${x - 3.3},${y + 1} Q${x - 2.3},${y - 0.4} ${x - 1.3},${y + 1} M${x + 1.3},${y + 1} Q${x + 2.3},${y - 0.4} ${x + 3.3},${y + 1}" stroke="#2a2a2a" stroke-width="0.9" fill="none" stroke-linecap="round"/>`;
                s += `<path d="M${x - 2.4},${y + 3.4} Q${x},${y + 5.8} ${x + 2.4},${y + 3.4}" fill="none" stroke="${BR}" stroke-width="1.1" stroke-linecap="round"/>`;
            } else if (mood === 'surprised') {
                s += C(x - 2.3, y + 0.6, 1.2, '#2a2a2a') + C(x + 2.3, y + 0.6, 1.2, '#2a2a2a') +
                    L([x - 3.8, y - 2], [x - 1, y - 2.4], BR, 1.1) + L([x + 3.8, y - 2], [x + 1, y - 2.4], BR, 1.1) +
                    `<ellipse cx="${x}" cy="${y + 4}" rx="1.3" ry="1.6" fill="#5a2222"/>`;
            } else if (mood === 'envy') {
                s += C(x - 1.4, y + 0.7, 0.9, '#2a2a2a') + C(x + 3, y + 0.7, 0.9, '#2a2a2a') +
                    L([x - 3.8, y - 0.8], [x - 1, y - 0.8], BR, 1.2) + L([x + 3.8, y - 0.8], [x + 1, y - 0.8], BR, 1.2) +
                    L([x - 1.8, y + 4.2], [x + 2, y + 4.4], BR, 1.1);
            } else {
                s += C(x - 2.3, y + 0.8, 0.9, '#2a2a2a') + C(x + 2.3, y + 0.8, 0.9, '#2a2a2a') +
                    L([x - 4, y - 1.2], [x - 1, y], BR, 1.3) + L([x + 4, y - 1.2], [x + 1, y], BR, 1.3) +
                    `<path d="M${x - 2},${y + 4.6} Q${x},${y + 3.4} ${x + 2},${y + 4.6}" fill="none" stroke="${BR}" stroke-width="1.1" stroke-linecap="round"/>`;
            }
            s += C(x - 3.6, y + 2.8, 1.2, '#e88f8f') + C(x + 3.6, y + 2.8, 1.2, '#e88f8f') + C(x, y + 2, 1.2, '#e3a184');
        } else {
            s += C(x - 1.6, y + 1, 1.5, '#e3ad88');
            if (mood === 'dizzy') s += L([x + 2, y - 0.8], [x + 4, y + 1.2], '#2a2a2a', 0.9) + L([x + 4, y - 0.8], [x + 2, y + 1.2], '#2a2a2a', 0.9);
            else if (mood === 'ouch') s += P([[x + 2, y - 0.6], [x + 3.8, y + 0.4], [x + 2, y + 1.2]], '#2a2a2a', 0.9);
            else s += C(x + 3, y + 0.3, 0.9, '#2a2a2a') + L([x + 1.8, y - 1.4], [x + 4.2, y - 1.1], BR, 1.1);
            if (glasses) s += `<rect x="${x + 1}" y="${y - 1.2}" width="4.6" height="2.8" rx="1" fill="#111"/>` + L([x - 1.5, y - 0.2], [x + 1, y - 0.2], '#111', 0.8);
            s += C(x + 2.8, y + 3, 1.2, '#e88f8f') + C(x + 6.3, y + 1.6, 1.4, '#e3a184');
            s += mood === 'ouch' || mood === 'dizzy' ? `<ellipse cx="${x + 4}" cy="${y + 4.4}" rx="1" ry="1.2" fill="#5a2222"/>` : L([x + 3.2, y + 4.6], [x + 5, y + 4.4], BR, 1);
        }
        s += hat ? drawToque(x, y, pal, front)
            : `<path d="M${x - 6.3},${y - 0.5} Q${x - 6.6},${y - 7.8} ${x},${y - 8} Q${x + 6.6},${y - 7.8} ${x + 6.3},${y - 0.5} Q${x + 4},${y - 4.4} ${x + 1},${y - 4} Q${x - 2},${y - 5} ${x - 6.3},${y - 0.5} Z" fill="#6b4425" stroke="${OL}" stroke-width="0.8"/>`;
        s += front
            ? T([[x - 4.2, y + 7.6], [x + 4.2, y + 7.6]], pal.scarf, 3.4) + T([[x + 2.4, y + 8], [x + 3, y + 15]], pal.scarf, 2.8)
            : T([[x - 3.6, y + 7.6], [x + 3.6, y + 7.6]], pal.scarf, 3.4) + T([[x - 3, y + 8], [x - 8, y + 10.5], [x - 10.5, y + 14]], pal.scarf, 2.8);
        if (steam) {
            s += L([x + 8, y - 8], [x + 10.5, y - 10.5], '#ff6b5e', 1.3) + L([x + 9, y - 5.5], [x + 12, y - 6], '#ff6b5e', 1.3) + L([x + 6.5, y - 10], [x + 7, y - 13], '#ff6b5e', 1.3);
        }
        return s;
    }

    function personBody(f, pal = PAL_SHOVELER) {
        const fr = !!f.front;
        let s = '';
        s += T([f.hip, f.k1, f.f1], fr ? pal.pn : pal.pnd, 6.2) + drawBoot(f.f1, fr, !fr) + T([f.hip, f.k2, f.f2], pal.pn, 6.2) + drawBoot(f.f2, fr);
        if (!fr) s += T([f.sh, f.e1, f.h1], pal.jkd, 5.4);
        if (fr && f.A) s += drawShovel(f.A, f.B);
        s += T([f.sh, f.hip], pal.jk, 14);
        s += fr ? L([f.sh[0], f.sh[1] + 2], [f.hip[0], f.hip[1] + 5], pal.zip, 1) : L([f.hip[0] - 1, f.hip[1] + 1], [f.hip[0] + 4.5, f.hip[1] + 1], pal.zip, 1.2);
        if (!fr && f.A) s += drawShovel(f.A, f.B);
        if (!fr) s += drawMitt(f.h1, pal.mittD);
        if (fr) {
            s += T([f.sh, f.e1, f.h1], pal.jk, 5.4);
            if (f.mug) s += drawMug(f.mug[0], f.mug[1], f.steamPhase || 0);
            s += drawMitt(f.h1, pal.mitt, f.steam ? 3.3 : 2.8);
        }
        s += T([f.sh, f.e2, f.h2], pal.jk, 5.4) + drawMitt(f.h2, pal.mitt);
        s += drawHead(f.head, fr, f.mood || (fr ? 'angry' : ''), pal, !f.noHat, f.steam, f.glasses);
        if (f.present) s += drawPresent(f.present[0], f.present[1], 13, '#2e8b57');
        (f.snow || []).forEach(c => { s += C(c[0], c[1], c[2], WHITE); });
        if (f.xform) s = `<g transform="${f.xform}">${s}</g>`;
        if (f.loose) s = drawShovel(f.loose.A, f.loose.B) + s;
        if (f.extra) s += f.extra;
        return s;
    }
    const SHOVELER_VB = { x: -56, y: -14, w: 176, h: 86 };
    const shovelerSVG = f => svgDoc(`${SHOVELER_VB.x} ${SHOVELER_VB.y} ${SHOVELER_VB.w} ${SHOVELER_VB.h}`, personBody(f));

    // Shoveler poses (feet on y = 70, he faces right)
    const P_BASE = { hip: [20, 46], sh: [21, 29], head: [22, 17] };
    const P_PUSH = { ...P_BASE, A: [27, 30], B: [45, 62], e1: [25, 36], h1: [30.6, 36.4], e2: [29, 42], h2: [35.1, 44.4] };
    const LEGS_A = { k1: [15, 58], f1: [10, 70], k2: [26, 58], f2: [30, 70] };
    const LEGS_B = { k1: [18, 58], f1: [15, 70], k2: [25, 56], f2: [24, 66] };
    const PUSH_PILE = [[53, 68, 2.5], [56.5, 67.5, 2.4], [54.5, 65, 2.6], [58.5, 68.5, 2.2]];
    const P_FRONT = { hip: [24, 46], sh: [24, 29], head: [24, 17], k1: [21, 58], f1: [18, 70], k2: [28, 58], f2: [31, 70], A: [46, 26], B: [46, 58], e2: [37, 33], h2: [45, 31], front: 1 };
    const dizzy = ph => (ph ? [[-5, 50], [5, 50], [-1, 55]] : [[-8, 53], [0, 48], [8, 53]]).map(p => star5(p[0], p[1], 2.6, '#ffd23f', 0.5)).join('');
    const P_LYING = { hip: [20, 46], sh: [21, 29], head: [22, 17], k1: [31, 43], f1: [40, 36], k2: [33, 40], f2: [44, 31], e1: [28, 32], h1: [34, 26], e2: [27, 36], h2: [35, 38], xform: 'translate(8,20) rotate(-90 20 46)', loose: { A: [36, 64], B: [52, 66] }, mood: 'dizzy' };
    const P_PICKUP = { hip: [20, 52], sh: [16, 37], head: [12, 27], k1: [14, 61], f1: [10, 70], k2: [27, 61], f2: [30, 70], e1: [8, 46], h1: [-2, 63], e2: [22, 46], h2: [28, 52], A: [24, 40], B: [40, 62], noHat: true, extra: looseToque(-3, 73, -8) };
    const POSES = {
        walk: [0, 1, 2, 3].map(i => ({ ...P_PUSH, ...(i % 2 ? LEGS_B : LEGS_A), snow: PUSH_PILE.slice(0, i + 1) })),
        toss: [
            { hip: [20, 49], sh: [23, 33], head: [25, 21], k1: [13, 59], f1: [10, 70], k2: [28, 60], f2: [31, 70], A: [29, 36], B: [44, 62], e1: [28, 40], h1: [31.3, 39.9], e2: [31, 46], h2: [35, 46.4], snow: [[47, 65, 3], [50, 63.5, 2.5]] },
            { ...P_BASE, ...LEGS_A, A: [26, 40], B: [44, 40], e1: [25, 37], h1: [30, 40], e2: [30, 38], h2: [36, 40], snow: [[48.5, 35.5, 3], [52, 36.5, 2.5]] },
            { hip: [20, 46], sh: [19, 29], head: [19, 17], ...LEGS_A, A: [26, 44], B: [40, 26], e1: [23, 37], h1: [28.8, 40.4], e2: [26, 32], h2: [33, 35], snow: [[43.5, 21, 3], [46.5, 18.5, 2.5]] },
            { hip: [20, 46], sh: [23, 29], head: [24, 17], k1: [15, 58], f1: [10, 70], k2: [27, 57], f2: [32, 70], A: [28, 38], B: [42, 22], e1: [27, 35], h1: [31.5, 34], e2: [30, 30], h2: [35.7, 29.2], snow: [[52, 10, 2.5], [57, 16, 2], [49, 4, 2], [60, 7, 2.4], [54, 22, 1.8]] },
            { ...P_PUSH, ...LEGS_A, snow: [[58, 44, 2], [61, 54, 2.2], [55, 58, 1.8]] }
        ],
        lean: [{ ...P_FRONT, e1: [13, 38], h1: [17, 46] }],
        fist: [{ ...P_FRONT, e1: [13, 23], h1: [11, 13], steam: 1 }, { ...P_FRONT, e1: [16, 21], h1: [17, 10], steam: 1 }],
        slip: [
            { ...P_PUSH, k1: [26, 58], f1: [34, 67], k2: [30, 57], f2: [39, 63], xform: 'rotate(-22 36 70)', mood: 'ouch' },
            { hip: [20, 46], sh: [21, 29], head: [22, 17], k1: [31, 43], f1: [42, 41], k2: [32, 39], f2: [43, 35], e1: [14, 22], h1: [10, 13], e2: [27, 20], h2: [31, 11], xform: 'translate(4,20) rotate(-55 20 46)', loose: { A: [44, 6], B: [58, -2] }, mood: 'ouch' }
        ],
        lying: [{ ...P_LYING, extra: dizzy(0) }, { ...P_LYING, extra: dizzy(1) }],
        sit: [{ hip: [20, 62], sh: [18, 45], head: [18, 33], k1: [30, 57], f1: [40, 68], k2: [31, 58], f2: [42, 69], e1: [12, 54], h1: [9, 66], e2: [25, 40], h2: [21, 32], loose: { A: [46, 64], B: [60, 66] }, mood: 'ouch' }],
        hit: [{ ...P_PUSH, ...LEGS_A, noHat: true, xform: 'rotate(-8 20 70)', mood: 'ouch', extra: looseToque(6, 8, -50) + C(29, 11, 1.6, WHITE) + C(31, 15, 1.2, WHITE) + C(27, 7, 1.1, WHITE) + C(32, 9, 0.9, WHITE) }],
        fistNoHat: [
            { ...P_FRONT, e1: [13, 23], h1: [11, 13], steam: 1, noHat: true, extra: looseToque(-8, 72, -12) },
            { ...P_FRONT, e1: [16, 21], h1: [17, 10], steam: 1, noHat: true, extra: looseToque(-8, 72, -12) }
        ],
        pickup: [P_PICKUP],
        startled: [{ ...P_FRONT, e1: [15, 20], h1: [12, 11], e2: [33, 20], h2: [36, 11], mood: 'surprised' }],
        stomp: [
            { ...P_FRONT, noHat: true, steam: 1, e1: [16, 38], h1: [15, 47], e2: [32, 38], h2: [33, 47], k2: [30, 55], f2: [33, 61], extra: looseToque(24, 73, 6) },
            { ...P_FRONT, noHat: true, steam: 1, e1: [16, 38], h1: [15, 47], e2: [32, 38], h2: [33, 47], k1: [18, 55], f1: [15, 61], extra: looseToque(24, 73, 6) }
        ],
        envy: [{ ...P_FRONT, e1: [13, 38], h1: [17, 46], mood: 'envy' }],
        happy: [
            { ...P_FRONT, e1: [16, 20], h1: [19, 9], e2: [32, 20], h2: [29, 9], mood: 'happy', present: [24, 2] },
            { ...P_FRONT, e1: [16, 20], h1: [19, 9], e2: [32, 20], h2: [29, 9], mood: 'happy', present: [24, 2], xform: 'translate(0,-3)' }
        ],
        clap: [
            { ...P_FRONT, e1: [17, 36], h1: [22, 30], e2: [31, 36], h2: [26, 30], mood: 'happy' },
            { ...P_FRONT, e1: [16, 36], h1: [18, 31], e2: [32, 36], h2: [30, 31], mood: 'happy' }
        ],
        cocoa: [
            { ...P_FRONT, e1: [15, 38], h1: [19, 37], mug: [20, 33], mood: 'calm', steamPhase: 0 },
            { ...P_FRONT, e1: [15, 38], h1: [19, 37], mug: [20, 33], mood: 'calm', steamPhase: 1 },
            { ...P_FRONT, e1: [14, 31], h1: [19, 23], mug: [21, 21], mood: 'calm', steamPhase: 0 }
        ]
    };

    // --- Street traffic: snowplow, snowblower neighbour, lion dance ---
    function plowSVG(fr) {
        let s = '';
        const spray = fr ? [[166, 56, 5], [173, 47, 4], [160, 43, 3.5], [176, 37, 3]] : [[169, 58, 5], [163, 46, 4], [177, 44, 3.5], [170, 33, 3]];
        spray.forEach(c => { s += C(c[0], c[1], c[2], WHITE, 0.6); });
        s += `<rect x="14" y="58" width="130" height="10" fill="#2b2b2b" stroke="${OL}" stroke-width="1"/>`;
        s += `<path d="M18,58 L22,26 L98,26 L96,58 Z" fill="#f08a24" stroke="${OL}" stroke-width="1.2"/>` + L([40, 28], [40, 56], '#c86a12', 1.4) + L([60, 28], [60, 56], '#c86a12', 1.4) + L([80, 28], [80, 56], '#c86a12', 1.4);
        s += `<path d="M100,58 L100,28 Q100,22 106,22 L124,22 Q130,22 132,30 L138,44 L140,58 Z" fill="#f5a031" stroke="${OL}" stroke-width="1.2"/>`;
        s += `<path d="M106,27 L124,27 L131,42 L106,42 Z" fill="#9fd0ef" stroke="${OL}" stroke-width="0.8"/>`;
        if (fr) s += glow(115, 18, 16, '#ffd04a');
        s += `<rect x="111" y="15" width="8" height="6" rx="1.5" fill="${fr ? '#ffcc33' : '#a8741a'}" stroke="${OL}" stroke-width="0.8"/>`;
        s += T([[96, 24], [96, 10]], '#777', 2.4) + (fr ? C(94, 6, 2.4, '#bbb') + C(90, 2, 1.8, '#ccc') : C(97, 5, 2.2, '#bbb'));
        s += T([[138, 52], [150, 54]], '#333', 3);
        s += `<path d="M148,40 L162,46 L166,78 L150,74 Z" fill="#ffd23f" stroke="${OL}" stroke-width="1.2"/>` + L([151, 50], [163, 70], '#222', 2) + L([152, 62], [158, 74], '#222', 2);
        [40, 72, 118].forEach(x => {
            s += C(x, 72, 11, '#1d1d1d', 1) + C(x, 72, 4, '#888', 0.6);
            const a = fr ? 0.5 : 0;
            s += L([x + Math.cos(a) * 7, 72 + Math.sin(a) * 7], [x - Math.cos(a) * 7, 72 - Math.sin(a) * 7], '#555', 1.2);
        });
        return svgDoc('0 0 182 84', s);
    }
    function blowerSVG(fr) {
        let s = '';
        const legs = fr ? LEGS_B : LEGS_A;
        const pose = { hip: [22, 46], sh: [24, 29], head: [25, 17], ...legs, e1: [30, 36], h1: [37, 40], e2: [32, 38], h2: [39, 42], glasses: true };
        s += T([[37, 40], [60, 58]], '#555', 2.2) + T([[39, 42], [61, 60]], '#444', 2);
        s += personBody(pose, PAL_NEIGHBOUR);
        s += `<path d="M56,70 L56,54 Q56,50 60,50 L84,50 Q88,50 90,54 L92,70 Z" fill="#d23b2f" stroke="${OL}" stroke-width="1.1"/>`;
        s += `<path d="M90,52 L101,52 L103,70 L90,70 Z" fill="#9aa3ad" stroke="${OL}" stroke-width="1"/>` + L([93, 56], [100, 66], '#555', 1.2) + L([93, 62], [99, 56], '#555', 1.2);
        s += C(64, 68, 4.5, '#222', 0.8) + T([[78, 50], [80, 40], [86, 32]], '#c0392b', 3.5);
        const plume = fr ? [[90, 28, 3], [96, 22, 2.6], [103, 18, 2.3], [110, 16, 2], [116, 18, 1.8]] : [[89, 26, 2.6], [95, 19, 2.8], [102, 14, 2.2], [109, 12, 2], [115, 14, 1.6]];
        plume.forEach(c => { s += C(c[0], c[1], c[2], WHITE, 0.5); });
        s += C(106, 68, 3, WHITE, 0.5) + C(109, 64, 2.4, WHITE, 0.5);
        return svgDoc('-12 -14 132 86', s);
    }
    function lionSVG(fr) {
        let s = '';
        const by = fr ? -2 : 0;
        const leg = (x, a) => T([[x, 54], [x + a, 67], [x + a * 0.4, 79]], '#f2c230', 5) + `<ellipse cx="${f1(x + a * 0.4 + 2)}" cy="80" rx="4" ry="2.2" fill="#222"/>`;
        s += leg(34, fr ? 5 : -4) + leg(46, fr ? -4 : 5) + leg(104, fr ? -5 : 4) + leg(116, fr ? 4 : -5);
        s += C(13, 44 + by, 5, '#ffd23f', 0.8) + C(9, 40 + by, 3.5, WHITE, 0.6);
        s += `<path d="M16,${46 + by} Q22,${24 + by} 60,${26 + by} Q96,${24 + by} 112,${32 + by} L114,60 Q64,66 18,60 Z" fill="#e23b2b" stroke="${OL}" stroke-width="1.2"/>`;
        for (let r = 0; r < 3; r++) for (let x = 26 + r * 6; x < 104; x += 12) s += `<path d="M${x},${34 + r * 8 + by} q6,6 12,0" fill="none" stroke="${GOLD}" stroke-width="1.4"/>`;
        for (let x = 20; x < 112; x += 6) s += L([x, 60], [x + 1, 66], x % 12 ? WHITE : GOLD, 2);
        const hy = by + (fr ? -1 : 1);
        s += `<path d="M108,${22 + hy} Q110,${6 + hy} 128,${6 + hy} Q148,${6 + hy} 152,${22 + hy} Q156,${42 + hy} 146,${52 + hy} L112,${52 + hy} Q104,${40 + hy} 108,${22 + hy} Z" fill="#e23b2b" stroke="${OL}" stroke-width="1.3"/>`;
        s += `<path d="M110,${20 + hy} Q128,${10 + hy} 150,${20 + hy}" fill="none" stroke="${WHITE}" stroke-width="4" stroke-linecap="round"/>`;
        s += `<path d="M110,${50 + hy} Q128,${58 + hy} 148,${50 + hy}" fill="none" stroke="${WHITE}" stroke-width="5" stroke-linecap="round"/>`;
        s += C(124, 26 + hy, 6, WHITE, 1) + C(140, 26 + hy, 6, WHITE, 1) + C(126, 27 + hy, 3, '#111') + C(142, 27 + hy, 3, '#111');
        s += C(132, 14 + hy, 3, '#cfd8e3', 0.8) + `<path d="M130,${6 + hy} L132,${-2 + hy} L134,${6 + hy} Z" fill="${GOLD}" stroke="${OL}" stroke-width="0.8"/>`;
        s += fr ? `<path d="M120,${40 + hy} Q132,${50 + hy} 146,${40 + hy} Q132,${44 + hy} 120,${40 + hy} Z" fill="#7a1010" stroke="${OL}" stroke-width="0.8"/>` + L([124, 41 + hy], [142, 41 + hy], WHITE, 1.4)
            : `<path d="M120,${40 + hy} Q132,${43 + hy} 146,${40 + hy}" fill="none" stroke="${OL}" stroke-width="1.2"/>`;
        s += C(117, 36 + hy, 2.4, GOLD, 0.6) + C(148, 36 + hy, 2.4, GOLD, 0.6);
        return svgDoc('0 -6 160 90', s);
    }

    // --- Santa ---
    const DEER_NEAR = { B: '#8b5a2b', BD: '#6e4521', BL: '#c49a6c', AN: '#d9b77e', AF: '#b8955f', TAIL: '#f3ead8' };
    const DEER_FAR = { B: '#6f4520', BD: '#553417', BL: '#9e7a55', AN: '#b8955f', AF: '#97784a', TAIL: '#cfc6b4' };
    const TS = (p, c, w) => T(p, c, w, 1.6);
    function drawReindeer(x, y, fr, rudolph, c) {
        let s = '';
        s += fr
            ? TS([[x + 7, y + 3], [x + 9, y + 8], [x + 6, y + 11]], c.BD, 2.4) + TS([[x - 7, y + 3], [x - 5, y + 8], [x - 8, y + 11]], c.BD, 2.4)
            : TS([[x + 7, y + 3], [x + 15, y + 9]], c.BD, 2.4) + TS([[x - 7, y + 3], [x - 16, y + 8]], c.BD, 2.4);
        s += TS([[x + 16.5, y - 14], [x + 16, y - 20], [x + 13, y - 23]], c.AF, 1.6) + TS([[x + 16, y - 20], [x + 19, y - 23]], c.AF, 1.6);
        s += C(x - 12.3, y - 2.5, 2.2, c.TAIL, 0.8);
        s += `<ellipse cx="${x}" cy="${y}" rx="12.5" ry="6.2" fill="${c.B}" stroke="${OL}" stroke-width="1"/><ellipse cx="${x + 1}" cy="${y + 2.6}" rx="8" ry="2.6" fill="${c.BL}"/>`;
        s += TS([[x + 8, y - 2], [x + 14, y - 9]], c.B, 5.5);
        s += `<ellipse cx="${x + 13.6}" cy="${y - 14}" rx="2.6" ry="1.2" fill="${c.BD}" stroke="${OL}" stroke-width="0.7" transform="rotate(-35 ${x + 13.6} ${y - 14})"/>`;
        s += `<ellipse cx="${x + 17}" cy="${y - 11}" rx="5.2" ry="3.4" fill="${c.B}" stroke="${OL}" stroke-width="1" transform="rotate(14 ${x + 17} ${y - 11})"/>`;
        s += C(x + 17.6, y - 12.3, 0.8, '#1a120c');
        s += TS([[x + 15, y - 14], [x + 14, y - 21], [x + 10.5, y - 24]], c.AN, 1.7) + TS([[x + 14, y - 21], [x + 17.5, y - 24.5]], c.AN, 1.7) + TS([[x + 14.5, y - 17.5], [x + 11.8, y - 19]], c.AN, 1.4);
        s += rudolph ? `<circle cx="${x + 22}" cy="${y - 9.6}" r="5.2" fill="#ff3b30" opacity="0.3"/>` + C(x + 22, y - 9.6, 1.9, '#ff3b30', 0.7) : C(x + 21.9, y - 9.7, 1.3, '#2a1a10');
        s += TS([[x + 9.6, y - 6.6], [x + 12.6, y - 2.4]], RED, 2.2) + C(x + 12.6, y - 1.4, 1.4, GOLD, 0.7);
        s += fr
            ? TS([[x + 8, y + 4], [x + 11, y + 8.5], [x + 8, y + 12]], c.B, 2.6) + TS([[x - 8, y + 4], [x - 6, y + 9], [x - 9.5, y + 12]], c.B, 2.6) + C(x + 8, y + 12, 1.1, '#2a1a10') + C(x - 9.5, y + 12, 1.1, '#2a1a10')
            : TS([[x + 8, y + 4], [x + 17, y + 8.5]], c.B, 2.6) + TS([[x - 8, y + 4], [x - 17.5, y + 7]], c.B, 2.6) + C(x + 17, y + 8.5, 1.1, '#2a1a10') + C(x - 17.5, y + 7, 1.1, '#2a1a10');
        return s;
    }
    function santaSVG(fr, tired) {
        const PAIRS = [[96, 32], [128, 30], [160, 32], [192, 30]], RUD = [226, 28];
        let s = '';
        PAIRS.forEach(([x, y]) => { s += P([[56, 10], [x + 15, y - 8]], '#4a2f15', 0.8); });
        PAIRS.forEach(([x, y]) => { s += P([[56, 10], [x + 11, y - 4]], '#5a3a1a', 0.9); });
        s += P([[56, 10], [RUD[0] + 11, RUD[1] - 4]], '#5a3a1a', 0.9) + P([[67, 34], [RUD[0] + 8, RUD[1] + 1]], '#5a3a1a', 1.3);
        PAIRS.forEach(([x, y], i) => { s += drawReindeer(x + 4, y - 4, fr ^ (i % 2), false, DEER_FAR); });
        if (tired) {
            s += `<path d="M6,22 Q3,15 11,14 Q18,13 23,16 Q27,19 24,22 Z" fill="#8a5a2b" stroke="${OL}" stroke-width="1"/>` + P([[10, 17], [14, 18], [19, 16]], '#6b4422', 0.8);
        } else {
            s += `<path d="M6,22 Q2,8 12,4 Q16,1 20,4 Q28,10 24,22 Z" fill="#8a5a2b" stroke="${OL}" stroke-width="1"/>`;
            s += `<rect x="9" y="-3" width="7" height="7" fill="#3f9a4a" stroke="${OL}" stroke-width="0.8"/>` + P([[12.5, -3], [12.5, 4]], GOLD, 1.2) + P([[9, 0.5], [16, 0.5]], GOLD, 1.2);
            const cane = [[20, 4], [20, -3], [21, -5.5], [23.5, -6], [25, -4]];
            s += P(cane, OL, 3.2) + P(cane, WHITE, 2) + `<polyline points="20,4 20,-3 21,-5.5 23.5,-6 25,-4" fill="none" stroke="${RED}" stroke-width="2" stroke-dasharray="1.6 1.6"/>`;
        }
        const hy = tired ? 2 : 0;
        s += `<ellipse cx="38" cy="20" rx="9.5" ry="10" fill="${RED}" stroke="${OL}" stroke-width="1"/>`;
        s += `<g transform="translate(0,${hy})">`;
        s += C(41, 6, 5.5, '#f1c7a5', 1);
        s += `<path d="M35.8,7 Q36,15.5 42,16.5 Q48,15.5 47.5,7 Q46,10.5 42,11 Q37.5,10.5 35.8,7 Z" fill="#fff" stroke="${OL}" stroke-width="0.8"/><ellipse cx="44.6" cy="9.2" rx="2.6" ry="1.2" fill="#fff" stroke="${OL}" stroke-width="0.6"/>`;
        s += (tired ? `<path d="M42.4,4.8 Q43.6,5.8 44.8,4.8" stroke="#2a2a2a" stroke-width="0.8" fill="none"/>` : C(43.6, 4.6, 0.8, '#2a2a2a')) + C(44, 7.4, 1, '#e88f8f') + C(46.4, 6.6, 1.3, '#e3a184');
        s += `<path d="M35.5,0 Q37,-9 45,-7 Q46.5,-3 47,0 Z" fill="${RED}" stroke="${OL}" stroke-width="0.9"/>` + TS([[38, -7], [33, -8.5], [29.5, -4.5]], RED, 3) + C(29.5, -4, 2.2, '#fff', 0.8);
        s += `<rect x="34.5" y="-1" width="13.5" height="3" rx="1.3" fill="#fff" stroke="${OL}" stroke-width="0.8"/>`;
        s += `</g>`;
        if (tired) s += `<text x="50" y="-4" font-family="Arial,sans-serif" font-size="6" font-weight="bold" fill="#dfe8f2">z</text><text x="54" y="-9" font-family="Arial,sans-serif" font-size="8" font-weight="bold" fill="#dfe8f2">Z</text>`;
        s += TS([[40, 15], [48, 13], [55, 10]], RED, 4.5) + C(53, 11.2, 1.8, '#fff', 0.6) + C(56, 10, 2.3, '#2a2a2a', 0.7);
        s += `<path d="M6,46 Q0,16 16,14 Q24,14 24,24 L58,24 Q70,24 68,36 L64,46 Q62,49 57,49 L12,49 Q6,49 6,46 Z" fill="${RED}" stroke="${OL}" stroke-width="1.2"/>`;
        s += P([[10, 21], [13, 17.5], [18, 17.5]], GOLD, 1.8) + P([[25, 27.5], [60, 27.5]], GOLD, 1.8) + `<circle cx="40" cy="38" r="4" fill="none" stroke="${GOLD}" stroke-width="1.5"/>` + P([[30, 38], [36, 38]], GOLD, 1.5) + P([[44, 38], [50, 38]], GOLD, 1.5);
        s += TS([[14, 49], [14, 55]], GOLD, 1.8) + TS([[52, 49], [52, 55]], GOLD, 1.8) + TS([[2, 55], [62, 55], [68, 53], [72, 47]], GOLD, 2.4);
        PAIRS.forEach(([x, y], i) => { s += drawReindeer(x, y, fr ^ (i % 2), false, DEER_NEAR); });
        s += drawReindeer(RUD[0], RUD[1], fr, true, DEER_NEAR);
        return svgDoc('0 -16 252 76', s);
    }
    const SANTA_ASPECT = 76 / 252;
    const PRESENT_COLOURS = [['#2e8b57', GOLD], ['#c9302c', '#f4f7fb'], ['#3d6fd6', '#ffd23f'], ['#8e44ad', '#f4f7fb']];
    const presentSVG = i => svgDoc('0 0 20 20', drawPresent(10, 11.5, 15, PRESENT_COLOURS[i][0], PRESENT_COLOURS[i][1]));

    // --- Scenery: frost and snowman ---
    function frostSVG() {
        const r = mulberry32(7);
        let s = '<defs><radialGradient id="wsfg" cx="0" cy="0" r="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".6" stop-color="#e8f4ff" stop-opacity=".15"/><stop offset="1" stop-color="#e8f4ff" stop-opacity="0"/></radialGradient></defs><rect width="200" height="200" fill="url(#wsfg)"/>';
        for (let i = 0; i < 7; i++) {
            const a = (i + 0.5) / 7 * Math.PI / 2 + (r() - 0.5) * 0.15, len = 90 + r() * 70, segs = 8;
            let x = 0, y = 0, d = 'M0,0';
            for (let k = 1; k <= segs; k++) {
                const t = k / segs, ang = a + (r() - 0.5) * 0.25;
                x += Math.cos(ang) * len / segs; y += Math.sin(ang) * len / segs;
                d += ` L${f1(x)},${f1(y)}`;
                const twig = (1 - t) * 12 + 3;
                s += `<path d="M${f1(x)},${f1(y)} l${f1(Math.cos(ang + 0.7) * twig)},${f1(Math.sin(ang + 0.7) * twig)} M${f1(x)},${f1(y)} l${f1(Math.cos(ang - 0.7) * twig)},${f1(Math.sin(ang - 0.7) * twig)}" stroke="#fff" stroke-opacity="${f1(0.3 + 0.4 * (1 - t))}" stroke-width="0.9" fill="none" stroke-linecap="round"/>`;
            }
            s += `<path d="${d}" stroke="#fff" stroke-opacity="0.65" stroke-width="1.3" fill="none" stroke-linecap="round"/>`;
        }
        for (let i = 0; i < 55; i++) {
            const dist = Math.abs(r() + r() - 1) * 150, a = r() * Math.PI / 2, x = Math.cos(a) * dist, y = Math.sin(a) * dist;
            const sz = 2 + r() * 4 * (1 - dist / 170), op = f1(0.25 + 0.6 * (1 - dist / 160));
            let p = '';
            for (let k = 0; k < 3; k++) { const g = k * Math.PI / 3 + r(); p += `M${f1(x - Math.cos(g) * sz)},${f1(y - Math.sin(g) * sz)} L${f1(x + Math.cos(g) * sz)},${f1(y + Math.sin(g) * sz)} `; }
            s += `<path d="${p}" stroke="#fff" stroke-opacity="${op}" stroke-width="0.8"/>`;
        }
        return svgDoc('0 0 200 200', s);
    }
    function snowmanSVG(stage) {
        const SN = '#f4f7fb', ED = '#9fb0c4';
        let s = `<ellipse cx="50" cy="127" rx="44" ry="6" fill="#eef3f9"/>`;
        if (stage >= 1) s += `<circle cx="50" cy="100" r="27" fill="${SN}" stroke="${ED}" stroke-width="1.2"/><path d="M30,110 Q50,126 70,110" stroke="#dbe4ee" stroke-width="3" fill="none"/>`;
        if (stage >= 2) s += `<circle cx="50" cy="62" r="19" fill="${SN}" stroke="${ED}" stroke-width="1.2"/>`;
        if (stage >= 3) s += `<circle cx="50" cy="33" r="13" fill="${SN}" stroke="${ED}" stroke-width="1.2"/>`;
        if (stage >= 4) {
            s += C(45, 30, 1.8, '#222') + C(55, 30, 1.8, '#222') + `<path d="M50,33 L64,35.5 L50,37 Z" fill="#f08a24" stroke="${OL}" stroke-width="0.6"/>`;
            [[44, 39.5], [46.8, 41], [50, 41.6], [53.2, 41], [56, 39.5]].forEach(p => { s += C(p[0], p[1], 1, '#222'); });
        }
        if (stage >= 5) s += T([[34, 58], [14, 44]], '#6b4425', 1.8, 0.8) + T([[19, 47], [16, 40]], '#6b4425', 1.4, 0.6) + T([[66, 58], [86, 46]], '#6b4425', 1.8, 0.8) + T([[81, 49], [86, 41]], '#6b4425', 1.4, 0.6);
        if (stage >= 6) {
            s += T([[38, 46], [62, 46]], '#2e7d32', 5, 1) + L([42, 44], [42, 48], RED, 2) + L([50, 44], [50, 48], RED, 2) + L([58, 44], [58, 48], RED, 2);
            s += T([[56, 47], [60, 60]], '#2e7d32', 4, 1);
            [55, 63, 71].forEach(y => { s += C(50, y, 1.8, '#222'); });
        }
        if (stage >= 7) s += `<rect x="34" y="19" width="32" height="4" rx="1" fill="#1d1d1d" stroke="${OL}" stroke-width="0.6"/><rect x="39" y="1" width="22" height="19" fill="#1d1d1d" stroke="${OL}" stroke-width="0.6"/><rect x="39" y="14" width="22" height="4" fill="${RED}"/>`;
        return svgDoc('0 0 100 132', s);
    }

    // --- Holiday displays for the side areas ---
    function menorahSVG(n, fr) {
        const G = '#d4af37';
        let s = `<path d="M70,160 L130,160 L118,142 L82,142 Z" fill="${G}" stroke="${OL}" stroke-width="1.2"/>`;
        for (let k = 4; k >= 1; k--) {
            const depth = 14 + k * 16;
            const d = `M${100 - 20 * k},66 Q${100 - 20 * k},${66 + depth} 100,${66 + depth} Q${100 + 20 * k},${66 + depth} ${100 + 20 * k},66`;
            s += `<path d="${d}" fill="none" stroke="${OL}" stroke-width="6.4"/><path d="${d}" fill="none" stroke="${G}" stroke-width="4.6"/>`;
        }
        s += T([[100, 48], [100, 142]], G, 5.5);
        const xs = [20, 40, 60, 80, 120, 140, 160, 180];
        xs.forEach(x => { s += `<rect x="${x - 6}" y="60" width="12" height="7" rx="1.5" fill="${G}" stroke="${OL}" stroke-width="1"/>`; });
        s += `<rect x="94" y="42" width="12" height="7" rx="1.5" fill="${G}" stroke="${OL}" stroke-width="1"/>`;
        xs.forEach((x, i) => {
            if (i < 8 - n) return;
            s += `<rect x="${x - 3.5}" y="38" width="7" height="22" fill="${i % 2 ? '#f2f4f8' : '#4a7bd8'}" stroke="${OL}" stroke-width="0.8"/>` + flame(x, 33, 1, (fr + i) % 2);
        });
        s += `<rect x="96.5" y="20" width="7" height="22" fill="#f2f4f8" stroke="${OL}" stroke-width="0.8"/>` + flame(100, 15, 1, fr);
        return svgDoc('0 0 200 165', s);
    }
    function kinaraSVG(n, fr) {
        let s = '';
        const bands = ['#2e7d32', '#111', GOLD, RED];
        s += `<rect x="8" y="146" width="204" height="22" fill="${RED}" stroke="${OL}" stroke-width="1"/>`;
        for (let x = 8, i = 0; x < 212; x += 12, i++) s += `<rect x="${x}" y="146" width="6" height="22" fill="${bands[i % 4]}"/>`;
        s += `<rect x="8" y="146" width="204" height="22" fill="none" stroke="${OL}" stroke-width="1"/>`;
        s += `<rect x="16" y="120" width="160" height="12" rx="2" fill="#7a4a24" stroke="${OL}" stroke-width="1.2"/><rect x="22" y="132" width="10" height="14" fill="#6a3e1c" stroke="${OL}" stroke-width="1"/><rect x="160" y="132" width="10" height="14" fill="#6a3e1c" stroke="${OL}" stroke-width="1"/>`;
        const xs = [32, 56, 80, 96, 112, 136, 160];
        const cols = ['#c62828', '#c62828', '#c62828', '#151515', '#2e7d32', '#2e7d32', '#2e7d32'];
        const order = [3, 0, 6, 1, 5, 2, 4]; // black first, then outer red, outer green, moving inward
        const lit = new Set(order.slice(0, n));
        xs.forEach((x, i) => {
            const top = i === 3 ? 96 : 104;
            s += `<rect x="${x - 5}" y="${top}" width="10" height="${120 - top}" fill="#7a4a24" stroke="${OL}" stroke-width="1"/>`;
            s += `<rect x="${x - 4}" y="${top - 30}" width="8" height="30" fill="${cols[i]}" stroke="${OL}" stroke-width="0.8"/>`;
            if (lit.has(i)) s += flame(x, top - 35, 1, (fr + i) % 2);
        });
        s += `<g transform="rotate(-80 46 156)"><ellipse cx="46" cy="156" rx="4.5" ry="13" fill="#f2c14e" stroke="${OL}" stroke-width="0.8"/><path d="M43,167 Q38,173 46,177 Q50,173 49,167 Z" fill="#7cb342" stroke="${OL}" stroke-width="0.6"/></g>`;
        s += `<g transform="rotate(-100 70 158)"><ellipse cx="70" cy="158" rx="4.5" ry="13" fill="#f5cd63" stroke="${OL}" stroke-width="0.8"/><path d="M67,169 Q62,175 70,179 Q74,175 73,169 Z" fill="#8bc34a" stroke="${OL}" stroke-width="0.6"/></g>`;
        s += `<path d="M184,128 Q196,148 208,128 Z" fill="${GOLD}" stroke="${OL}" stroke-width="1"/><rect x="194" y="139" width="4" height="15" fill="${GOLD}" stroke="${OL}" stroke-width="0.8"/><ellipse cx="196" cy="156" rx="9" ry="3" fill="${GOLD}" stroke="${OL}" stroke-width="0.8"/>`;
        return svgDoc('0 0 220 180', s);
    }
    function diwaliSVG(fr) {
        let s = '<g transform="translate(100,108) scale(1,0.42)">';
        s += C(0, 0, 72, '#7b2c8f');
        for (let i = 0; i < 12; i++) s += `<ellipse cx="0" cy="-55" rx="10" ry="17" fill="#ff6f3c" transform="rotate(${i * 30})"/>`;
        for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12; s += C(Math.cos(a) * 66, Math.sin(a) * 66, 3, WHITE); }
        s += C(0, 0, 44, '#ffd23f');
        for (let i = 0; i < 8; i++) s += `<ellipse cx="0" cy="-31" rx="7" ry="12" fill="#e0245e" transform="rotate(${i * 45 + 22.5})"/>`;
        s += C(0, 0, 21, '#2e9e6e') + C(0, 0, 11, WHITE) + C(0, 0, 5, '#ff6f3c') + '</g>';
        [[42, 102], [96, 114], [150, 102]].forEach(([x0, y0], i) => {
            const x = 0, y = 0;
            s += `<g transform="translate(${x0},${y0}) scale(1.25)">`;
            s += `<path d="M${x + 12},${y - 3} L${x + 20},${y - 6} L${x + 14},${y + 1} Z" fill="#c8642b" stroke="${OL}" stroke-width="0.9"/>`;
            s += `<path d="M${x - 15},${y - 2} Q${x},${y + 14} ${x + 15},${y - 2} Z" fill="#c8642b" stroke="${OL}" stroke-width="1"/>`;
            s += `<ellipse cx="${x}" cy="${y - 2}" rx="15" ry="3.5" fill="#e07b3c" stroke="${OL}" stroke-width="0.9"/><ellipse cx="${x}" cy="${y - 2}" rx="11" ry="2.2" fill="#5a2d0c"/>`;
            s += `<path d="M${x - 8},${y + 3} q4,3 8,0 q4,3 8,0" stroke="#f2b134" stroke-width="1" fill="none"/>`;
            s += flame(x + 17, y - 9, 0.9, (fr + i) % 2) + '</g>';
        });
        return svgDoc('0 55 200 95', s);
    }
    function ramadanSVG(fr, eid) {
        let s = `<defs><mask id="wsmoon"><rect x="0" y="0" width="180" height="230" fill="#fff"/><circle cx="74" cy="46" r="28" fill="#000"/></mask></defs>`;
        s += glow(60, 54, fr ? 56 : 50, '#ffd77a');
        s += `<circle cx="60" cy="54" r="34" fill="#f6c94c" stroke="${OL}" stroke-width="1.2" mask="url(#wsmoon)"/>`;
        s += star5(102, 40, 9, '#f6c94c', 1) + star5(26, 112, 4, '#f6e2a0') + star5(88, 100, 3, '#f6e2a0');
        s += L([130, 0], [130, 66], GOLD, 1.4);
        s += glow(130, 112, fr ? 50 : 44, '#ffcf5a');
        s += C(130, 68, 3, 'none').replace('fill="none"', `fill="none" stroke="${GOLD}" stroke-width="1.6"`);
        s += `<path d="M116,84 Q130,64 144,84 Z" fill="${GOLD}" stroke="${OL}" stroke-width="1"/>`;
        s += `<polygon points="114,84 146,84 150,106 146,142 114,142 110,106" fill="#6b4a1a" stroke="${OL}" stroke-width="1.2"/>`;
        s += `<polygon points="118,88 128,88 127,138 118,138 115,106" fill="#2bb3a3" opacity="0.9"/><polygon points="130,88 130,88 132,88 132,138 128,138 128,88" fill="#ffe08a"/><polygon points="132,88 142,88 145,106 142,138 133,138" fill="#e24a3b" opacity="0.9"/>`;
        s += `<ellipse cx="130" cy="112" rx="6" ry="16" fill="#fff6c8" opacity="${fr ? 0.9 : 0.7}"/>`;
        s += L([110, 106], [150, 106], GOLD, 1.4);
        s += `<polygon points="114,142 146,142 130,162" fill="${GOLD}" stroke="${OL}" stroke-width="1"/>` + C(130, 166, 3, GOLD, 0.8);
        if (eid) s += `<text x="90" y="212" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="20" font-style="italic" fill="#f6c94c" stroke="${OL}" stroke-width="0.4">Eid Mubarak</text>`;
        return svgDoc(`0 0 180 ${eid ? 225 : 175}`, s);
    }
    const bodhiLeaf = (x, y, sc, rot, col) => `<path transform="translate(${f1(x)},${f1(y)}) rotate(${f1(rot)}) scale(${f1(sc)})" d="M0,-4 C-2,-9 -10,-8 -9,-1 C-8,4 -3,7 0,14 C3,7 8,4 9,-1 C10,-8 2,-9 0,-4 Z" fill="${col}" stroke="${OL}" stroke-width="0.7"/>`;
    function bodhiSVG(fr) {
        const r = mulberry32(42);
        let s = `<ellipse cx="100" cy="190" rx="62" ry="8" fill="#eef3f9"/>`;
        s += `<path d="M90,190 Q96,150 86,118 Q100,126 102,104 Q106,128 116,116 Q106,150 112,190 Z" fill="#7a5230" stroke="${OL}" stroke-width="1.2"/>`;
        s += T([[90, 124], [66, 96]], '#7a5230', 4, 1.2) + T([[110, 120], [138, 92]], '#7a5230', 4, 1.2);
        const greens = ['#3d8b3d', '#2f7a34', '#5aa04a', '#47944a'];
        const leaves = [];
        for (let i = 0; i < 60; i++) {
            const a = r() * Math.PI * 2, d = Math.sqrt(r());
            leaves.push([100 + Math.cos(a) * d * 74, 78 + Math.sin(a) * d * 52, r() * 360]);
        }
        leaves.forEach(l => { s += bodhiLeaf(l[0], l[1], 0.95, l[2], greens[Math.floor(l[2]) % 4]); });
        const lc = ['#ff5a5a', '#ffd23f', '#5ac8ff', '#b07cff', '#5cdf7a'];
        for (let i = 0; i < 26; i++) {
            const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 0.9, x = 100 + Math.cos(a) * d * 72, y = 78 + Math.sin(a) * d * 50;
            const col = lc[i % 5];
            if ((i + fr) % 2) s += glow(x, y, 8, col);
            s += C(x, y, 2.6, col, 0.5);
        }
        return svgDoc('0 0 200 200', s);
    }
    function lnySVG(animal) {
        let s = L([80, 0], [80, 28], GOLD, 1.6) + C(80, 30, 4, GOLD, 0.8);
        s += `<g transform="rotate(45 80 82)"><rect x="48" y="50" width="64" height="64" fill="#d7261e" stroke="${OL}" stroke-width="1.2"/><rect x="53" y="55" width="54" height="54" fill="none" stroke="#ffd23f" stroke-width="2"/></g>`;
        s += `<text x="80" y="82" font-size="44" font-family="'Microsoft YaHei','PingFang SC','Noto Sans CJK SC','Noto Serif CJK SC','SimSun',serif" fill="#ffd23f" text-anchor="middle" dominant-baseline="central" transform="rotate(180 80 82)">福</text>`;
        s += C(80, 130, 4, GOLD, 0.8) + `<path d="M74,134 L86,134 L90,172 L70,172 Z" fill="#d7261e" stroke="${OL}" stroke-width="0.9"/>`;
        for (let x = 72; x <= 88; x += 3) s += L([x, 140], [x + (x - 80) * 0.15, 171], '#a81510', 0.8);
        s += `<rect x="73" y="134" width="14" height="4" fill="#ffd23f"/>`;
        s += `<text x="80" y="198" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="15" fill="#ffd23f" stroke="${OL}" stroke-width="0.3">Year of the ${animal}</text>`;
        return svgDoc('0 0 160 210', s);
    }

    // --- Garland tiles (repeated along the top of the screen) ---
    function garlandSVG(kind) {
        let s = '', vb;
        if (kind === 'ramadan') {
            vb = '0 0 180 80';
            s += `<path d="M0,4 Q90,34 180,4" fill="none" stroke="${GOLD}" stroke-width="1.6"/>`;
            s += L([90, 19], [90, 32], GOLD, 1) + glow(90, 46, 20, '#ffcf5a') + `<path d="M84,34 L96,34 L90,29 Z" fill="${GOLD}" stroke="${OL}" stroke-width="0.7"/>`;
            s += `<rect x="83" y="34" width="14" height="22" rx="2" fill="#f2b134" stroke="${OL}" stroke-width="0.9"/>` + L([90, 34], [90, 56], '#8a5a14', 0.8) + `<path d="M83,56 L97,56 L90,63 Z" fill="${GOLD}" stroke="${OL}" stroke-width="0.7"/>`;
            [[40, 14.3], [140, 14.3]].forEach(([x, y]) => { s += L([x, y], [x, y + 10], GOLD, 0.9) + star5(x, y + 15, 5, '#f6c94c', 0.6); });
        } else if (kind === 'diwali') {
            vb = '0 0 160 46';
            s += `<path d="M0,4 Q80,30 160,4" fill="none" stroke="#2e7d32" stroke-width="1.4"/>`;
            for (let i = 0; i <= 12; i++) { const [x, y] = quadPt([0, 4], [80, 30], [160, 4], i / 12); s += C(x, y, 4.4, i % 2 ? '#ffd23f' : '#ff9f1c', 0.6) + C(x, y, 1.4, '#e07b00'); }
            s += L([80, 17], [80, 26], GOLD, 0.8) + glow(80, 30, 9, '#ffcf5a') + C(80, 30, 2.4, '#fff2a8', 0.5);
        } else if (kind === 'bodhi') {
            vb = '0 0 160 46';
            s += `<path d="M0,4 Q80,30 160,4" fill="none" stroke="#5a3a1a" stroke-width="1.2"/>`;
            [0.15, 0.5, 0.85].forEach(t => { const [x, y] = quadPt([0, 4], [80, 30], [160, 4], t); s += bodhiLeaf(x, y + 6, 0.8, 0, '#3d8b3d'); });
            [[0.32, '#ffd23f'], [0.68, '#5ac8ff']].forEach(([t, c]) => { const [x, y] = quadPt([0, 4], [80, 30], [160, 4], t); s += glow(x, y + 3, 8, c) + C(x, y + 3, 2.4, c, 0.5); });
        } else {
            vb = '0 0 170 90';
            s += `<path d="M0,4 Q85,30 170,4" fill="none" stroke="#b71c1c" stroke-width="1.8"/>` + L([85, 17], [85, 27], GOLD, 1);
            s += `<ellipse cx="85" cy="44" rx="17" ry="15" fill="#d7261e" stroke="${OL}" stroke-width="1"/>`;
            s += `<ellipse cx="85" cy="44" rx="8" ry="15" fill="none" stroke="#ffd23f" stroke-width="0.9"/>` + L([85, 29], [85, 59], '#ffd23f', 0.9);
            s += `<rect x="77" y="27" width="16" height="4" rx="1" fill="#ffd23f" stroke="${OL}" stroke-width="0.7"/><rect x="77" y="57" width="16" height="4" rx="1" fill="#ffd23f" stroke="${OL}" stroke-width="0.7"/>`;
            for (let x = 80; x <= 90; x += 2.5) s += L([x, 61], [x, 80], x === 85 ? '#ffd23f' : '#d7261e', 1.1);
        }
        return svgDoc(vb, s);
    }
    const GARLAND_SIZE = { ramadan: [180, 80], diwali: [160, 46], bodhi: [160, 46], lny: [170, 90] };

    // =====================================================================
    // === IMAGES: built once, used as <img> (or inline SVG if the site blocks that) ===
    // =====================================================================
    const makeAsset = svg => ({ svg, url: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg), node: null });
    const assetCache = new Map();
    const asset = (key, build) => { if (!assetCache.has(key)) assetCache.set(key, makeAsset(build())); return assetCache.get(key); };
    const poseAssets = name => POSES[name].map((p, i) => asset(`pose-${name}-${i}`, () => shovelerSVG(p)));
    const FLAKES = [0, 1, 2, 3].map(t => asset('flake' + t, () => flakeSVG(t)));

    let gfxMode = 'img';
    function assetNode(a) {
        if (!a.node) {
            const doc = new DOMParser().parseFromString(a.svg, 'image/svg+xml');
            a.node = document.importNode(doc.documentElement, true);
        }
        return a.node.cloneNode(true);
    }
    function makeGraphic(a, className) {
        let el;
        if (gfxMode === 'img') {
            el = document.createElement('img');
            el.alt = '';
            el.draggable = false;
            el.src = a.url;
        } else {
            el = document.createElement('div');
            el.appendChild(assetNode(a));
        }
        el.className = 'ws-gfx ' + (className || '');
        el._asset = a;
        return el;
    }
    function setGraphic(el, a) {
        if (el._asset === a) return;
        el._asset = a;
        if (gfxMode === 'img') el.src = a.url;
        else el.replaceChildren(assetNode(a));
    }

    // =====================================================================
    // === PAGE SETUP ===
    // =====================================================================
    const style = document.createElement('style');
    style.textContent = `
        .ws-gfx { display: block !important; pointer-events: none !important; user-select: none; border: 0 !important; margin: 0 !important; padding: 0 !important; max-width: none !important; max-height: none !important; background: transparent !important; box-shadow: none !important; }
        .ws-gfx > svg { width: 100%; height: 100%; display: block; overflow: visible; }
        .ws-snowflake { position: fixed !important; top: 0; left: 0; z-index: 9999; will-change: transform; }
        .ws-flake-piece { position: absolute !important; }
        .ws-shoveler { position: fixed !important; bottom: 0; left: 0; z-index: 10000; display: none !important; }
        .ws-shoveler.ws-on { display: block !important; }
        .ws-curse { position: fixed; z-index: 10004; display: none; background: #fff; color: #1c2432; font: bold 13px/1.2 Consolas, "Courier New", monospace; padding: 3px 8px; border-radius: 10px; white-space: nowrap; pointer-events: none; box-shadow: 0 1px 3px rgba(0,0,0,0.4); }
        .ws-curse::after { content: ''; position: absolute; left: 14px; bottom: -5px; border-width: 5px 5px 0; border-style: solid; border-color: #fff transparent transparent; }
        .ws-santa { position: fixed; top: 0; left: 0; pointer-events: none; will-change: transform; }
        .ws-sparkle { position: fixed; width: 3px; height: 3px; border-radius: 50%; background: #ffe08a; pointer-events: none; transition: opacity 0.9s linear, transform 0.9s linear; }
        .ws-present { position: fixed !important; top: 0; left: 0; z-index: 9999; }
        .ws-lane { position: fixed !important; bottom: 0; left: 0; z-index: 10002; will-change: transform; }
        .ws-snowball { position: fixed; top: 0; left: 0; z-index: 10003; border-radius: 50%; background: #f4f7fb; border: 1px solid #0f141c; pointer-events: none; }
        .ws-snowman { position: fixed !important; bottom: 0; z-index: 10001; opacity: 0; transition: left 0.6s ease, opacity 1.2s ease; }
        .ws-side { position: fixed !important; z-index: 9998; opacity: 0; transition: left 0.6s ease, top 0.6s ease, width 0.6s ease, height 0.6s ease, opacity 1.2s ease; }
        .ws-garland { position: fixed; left: 0; width: 100%; display: flex; overflow: hidden; pointer-events: none; z-index: 9997; opacity: 0; transition: opacity 1.2s ease; }
        .ws-garland > .ws-gfx { animation: wsGlow 3.2s ease-in-out infinite alternate; }
        .ws-garland > .ws-gfx { flex: none; }
        @keyframes wsGlow { from { filter: brightness(0.8); } to { filter: brightness(1.1); } }
        .ws-frost { position: fixed !important; width: 30vmin; height: 30vmin; z-index: 10006; opacity: 0; transition: opacity 4s ease; }
        .ws-fw { position: fixed; left: 0; top: 0; width: 100%; height: 100%; pointer-events: none; z-index: 9996; }
        .ws-banner { position: fixed; left: 50%; top: 38%; transform: translate(-50%, -50%); font: bold 12vmin/1.1 "Segoe UI", Arial, sans-serif; color: #fff; text-align: center; white-space: nowrap; text-shadow: 0 0 18px rgba(255,210,80,0.9), 0 0 4px #000; pointer-events: none; z-index: 10007; display: none; }
        .ws-aurora { position: fixed; left: 0; top: 0; width: 100%; height: 45vh; pointer-events: none; z-index: 9995; opacity: 0; transition: opacity 6s ease; overflow: hidden; mix-blend-mode: screen; }
        .ws-aurora > div { position: absolute; top: -20%; bottom: -20%; left: -50%; right: -50%; will-change: transform; }
        .ws-aurora .ws-a1 { filter: blur(18px); background: radial-gradient(ellipse 28% 42% at 20% 42%, rgba(70,255,170,0.55), transparent 70%), radial-gradient(ellipse 24% 36% at 52% 30%, rgba(60,220,140,0.45), transparent 70%), radial-gradient(ellipse 30% 45% at 82% 46%, rgba(90,255,190,0.5), transparent 70%); animation: wsAur1 38s ease-in-out infinite alternate; }
        .ws-aurora .ws-a2 { filter: blur(22px); background: radial-gradient(ellipse 26% 30% at 34% 24%, rgba(170,90,255,0.45), transparent 70%), radial-gradient(ellipse 22% 28% at 72% 18%, rgba(255,90,200,0.3), transparent 70%); animation: wsAur2 52s ease-in-out infinite alternate; }
        .ws-aurora .ws-a3 { filter: blur(5px); background: repeating-linear-gradient(90deg, rgba(120,255,200,0) 0 26px, rgba(120,255,200,0.07) 32px, rgba(120,255,200,0) 44px); -webkit-mask-image: linear-gradient(to bottom, transparent, #000 30%, transparent 92%); mask-image: linear-gradient(to bottom, transparent, #000 30%, transparent 92%); animation: wsAur3 26s ease-in-out infinite alternate; }
        @keyframes wsAur1 { from { transform: translateX(-8%) scaleY(1); } to { transform: translateX(8%) scaleY(1.15); } }
        @keyframes wsAur2 { from { transform: translateX(10%); } to { transform: translateX(-10%); } }
        @keyframes wsAur3 { from { transform: translateX(-4%) skewX(-8deg); } to { transform: translateX(4%) skewX(8deg); } }
    `;
    document.head.appendChild(style);

    const state = { snowSeason: false, santaMode: null };
    let maxAccum = window.innerHeight * CONFIG.maxAccumHeightRatio;

    const accumulation = document.createElement('div');
    Object.assign(accumulation.style, { position: 'fixed', bottom: '0', left: '0', width: '100%', height: `${maxAccum + CONFIG.maxSize}px`, pointerEvents: 'none', zIndex: '9998', overflow: 'hidden' });
    document.body.appendChild(accumulation);

    let ground = [], piecesByCol = [], landedPresents = [];
    function resetGround() {
        const cols = Math.ceil(window.innerWidth / CONFIG.groundResolution);
        ground = new Array(cols).fill(0);
        piecesByCol = Array.from({ length: cols }, () => []);
        landedPresents = [];
        accumulation.replaceChildren();
    }
    resetGround();
    const gutterWidth = () => Math.max(0, window.innerWidth * (1 - CONFIG.contentWidthRatio) / 2);

    function accumulationRatio() {
        if (!ground.length || !maxAccum) return 0;
        let sum = 0;
        for (const h of ground) sum += h;
        return sum / (ground.length * maxAccum);
    }

    // =====================================================================
    // === SNOWFALL AND WIND ===
    // =====================================================================
    const flakes = [];
    const wind = { v: 0, target: 0 };

    function addPiece(el, x, col, size, rot) {
        const bottom = ground[col];
        ground[col] = Math.min(maxAccum, ground[col] + size * CONFIG.pileStepRatio);
        el.className = 'ws-gfx ws-flake-piece';
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        el.style.left = `${x}px`;
        el.style.bottom = `${bottom}px`;
        el.style.transform = `rotate(${rot}deg)`;
        accumulation.appendChild(el);
        piecesByCol[col].push(el);
    }
    function fillColumn(col) {
        if (col < 0 || col >= ground.length) return;
        while (ground[col] < maxAccum) {
            const size = rand(15, 20);
            addPiece(makeGraphic(pick(FLAKES)), col * CONFIG.groundResolution + rand(-2, 2), col, size, rand(0, 360));
        }
    }
    function clearColumns(first, last) {
        first = Math.max(0, first);
        last = Math.min(ground.length - 1, last);
        for (let c = first; c <= last; c++) {
            ground[c] = 0;
            for (const el of piecesByCol[c]) el.remove();
            piecesByCol[c].length = 0;
        }
        let found = false;
        landedPresents = landedPresents.filter(p => {
            if (p.col >= first && p.col <= last) { p.el.remove(); found = true; return false; }
            return true;
        });
        return found;
    }

    function spawnFlake() {
        if (document.hidden || !state.snowSeason || flakes.length >= CONFIG.maxActiveFlakes) return;
        const size = rand(CONFIG.minSize, CONFIG.maxSize);
        const x = Math.random() * window.innerWidth;
        const el = makeGraphic(pick(FLAKES), 'ws-snowflake');
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        el.style.transform = `translate(${x}px, ${-size}px)`;
        document.body.appendChild(el);
        flakes.push({ el, x, y: -size, size, speed: rand(CONFIG.minSpeed, CONFIG.maxSpeed) });
    }

    function updateFlakes(dt) {
        const vh = window.innerHeight, vw = window.innerWidth;
        wind.v += (wind.target - wind.v) * Math.min(1, 0.02 * dt);
        for (let i = flakes.length - 1; i >= 0; i--) {
            const f = flakes[i];
            f.y += f.speed * dt;
            if (wind.v) {
                f.x += wind.v * dt * (0.5 + 0.5 * f.size / CONFIG.maxSize);
                if (f.x > vw) f.x -= vw + f.size;
                else if (f.x < -f.size) f.x += vw + f.size;
            }
            const col = clamp(Math.floor(f.x / CONFIG.groundResolution), 0, ground.length - 1);
            if (f.y + f.size >= vh - (ground[col] || 0)) {
                if (ground[col] < maxAccum) {
                    addPiece(f.el, f.x, col, f.size, f.y * 2);
                    maybeStartShoveler();
                } else {
                    f.el.remove();
                }
                flakes.splice(i, 1);
            } else {
                f.el.style.transform = `translate(${f.x}px, ${f.y}px) rotate(${f.y * 2}deg)`;
            }
        }
    }

    function windLoop() {
        setTimeout(() => {
            if (CONFIG.windEnabled && state.snowSeason && !document.hidden) {
                wind.target = (Math.random() < 0.5 ? -1 : 1) * rand(1.2, 2.8);
                setTimeout(() => { wind.target = 0; }, rand(4000, 8000));
            }
            windLoop();
        }, rand(45000, 150000));
    }

    // =====================================================================
    // === STREET TRAFFIC (plow, neighbour, lion dance) ===
    // =====================================================================
    const lane = { obj: null };
    const LANE_KINDS = {
        plow: { frames: () => [0, 1].map(i => asset('plow' + i, () => plowSVG(i))), aspect: 182 / 84, h: () => CONFIG.shovelHeight * 1.6, speed: 10, frameMs: 180 },
        blower: { frames: () => [0, 1].map(i => asset('blower' + i, () => blowerSVG(i))), aspect: 132 / 86, h: () => CONFIG.shovelHeight * 86 / 72, speed: 4.5, frameMs: 140 },
        lion: { frames: () => [0, 1].map(i => asset('lion' + i, () => lionSVG(i))), aspect: 160 / 90, h: () => CONFIG.shovelHeight * 1.2, speed: 2.4, frameMs: 230 }
    };
    function laneStart(kind, dir, hooks = {}) {
        if (lane.obj) return false;
        const k = LANE_KINDS[kind], frames = k.frames(), h = k.h(), w = h * k.aspect;
        const el = makeGraphic(frames[0], 'ws-lane');
        el.style.width = `${w}px`;
        el.style.height = `${h}px`;
        document.body.appendChild(el);
        lane.obj = { kind, el, dir, w, h, frames, fi: 0, lastSwap: performance.now(), frameMs: k.frameMs, speed: k.speed, x: dir > 0 ? -w : window.innerWidth, prevCol: null, passed: false, ...hooks };
        el.style.transform = `translateX(${lane.obj.x}px) scaleX(${dir})`;
        return true;
    }
    function updateLane(now, dt) {
        const o = lane.obj;
        if (!o) return;
        o.x += o.speed * o.dir * dt;
        const front = o.dir > 0 ? o.x + o.w * 0.92 : o.x + o.w * 0.08;
        if (o.onCol) {
            const c = Math.floor(front / CONFIG.groundResolution);
            if (o.prevCol === null) o.prevCol = o.dir > 0 ? Math.min(c, -1) : Math.max(c, ground.length);
            const step = o.dir > 0 ? 1 : -1;
            for (let col = o.prevCol + step; o.dir > 0 ? col <= c : col >= c; col += step) if (col >= 0 && col < ground.length) o.onCol(col);
            o.prevCol = c;
        }
        if (o.onPass && !o.passed && shovel.active) {
            const sx = shovel.x + BODY_X;
            if ((o.dir > 0 && front >= sx) || (o.dir < 0 && front <= sx)) { o.passed = true; o.onPass(); }
        }
        if (now - o.lastSwap >= o.frameMs) { o.fi ^= 1; setGraphic(o.el, o.frames[o.fi]); o.lastSwap = now; }
        o.el.style.transform = `translateX(${o.x}px) scaleX(${o.dir})`;
        if ((o.dir > 0 && o.x > window.innerWidth) || (o.dir < 0 && o.x < -o.w)) { o.el.remove(); lane.obj = null; }
    }
    // Is the lane object still between the shoveler and the far side?
    const laneStillNear = () => {
        const o = lane.obj;
        if (!o) return false;
        const sx = shovel.x + BODY_X;
        return o.dir > 0 ? o.x < sx + 30 : o.x + o.w > sx - 30;
    };

    // =====================================================================
    // === SNOW SHOVELER ===
    // =====================================================================
    const SHOVEL_SCALE = CONFIG.shovelHeight / 72;
    const BLADE_TIP = 52 * SHOVEL_SCALE;
    const BODY_X = 22 * SHOVEL_SCALE;
    const curse = () => pick(CONFIG.shovelCurses);
    const longCurse = (n = 3) => [...CONFIG.shovelCurses].sort(() => Math.random() - 0.5).slice(0, n).join(' ');

    let shovelerEl = null;
    const curseEl = document.createElement('div');
    curseEl.className = 'ws-curse';
    document.body.appendChild(curseEl);

    const shovel = { active: false, timer: null, x: 0, state: 'push', frame: 0, pushes: 0, nextStop: 0, clearedCol: -1, seq: null, seqI: 0, seqT: 0, gags: [], cooldownUntil: 0, pendingHit: false };

    function maybeStartShoveler() {
        if (!CONFIG.shovelEnabled || shovel.active || document.hidden || !shovelerEl || !state.snowSeason) return;
        if (performance.now() < shovel.cooldownUntil) return;
        if (accumulationRatio() >= CONFIG.shovelTriggerRatio) startShoveler();
    }
    function planGags() {
        const g = [];
        if (Math.random() < 0.22) g.push({ type: 'cocoa' });
        if (Math.random() < 0.2) g.push({ type: 'slip', at: rand(0.2, 0.8) });
        if (Math.random() < 0.18) g.push({ type: 'snowball', at: rand(0.15, 0.85) });
        if (Math.random() < 0.13) g.push({ type: 'plow', at: rand(0.45, 0.7) });
        if (Math.random() < 0.13) g.push({ type: 'blower', at: rand(0.2, 0.7) });
        g.sort(() => Math.random() - 0.5);
        return g.slice(0, 2);
    }
    function startShoveler() {
        shovel.active = true;
        shovel.x = -64 * SHOVEL_SCALE;
        shovel.state = 'push';
        shovel.frame = 0;
        shovel.pushes = 0;
        shovel.clearedCol = -1;
        shovel.pendingHit = false;
        shovel.nextStop = window.innerWidth * CONFIG.shovelStopEveryRatio;
        shovel.gags = planGags();
        shovelerEl.classList.add('ws-on');
        shovelTick();
    }
    function stopShoveler() {
        clearTimeout(shovel.timer);
        shovel.timer = null;
        shovel.active = false;
        shovel.state = 'push';
        shovel.seq = null;
        shovel.cooldownUntil = performance.now() + 20000;
        if (shovelerEl) shovelerEl.classList.remove('ws-on');
        curseEl.style.display = 'none';
    }
    function drawShoveler(a) {
        setGraphic(shovelerEl, a);
        shovelerEl.style.transform = `translateX(${shovel.x + SHOVELER_VB.x * SHOVEL_SCALE}px)`;
    }
    function showBubble(text) {
        if (!text) { curseEl.style.display = 'none'; return; }
        if (curseEl.textContent !== text) curseEl.textContent = text;
        curseEl.style.left = `${shovel.x + 10 * SHOVEL_SCALE}px`;
        curseEl.style.bottom = `${CONFIG.shovelHeight + 8}px`;
        curseEl.style.display = 'block';
    }
    function playSeq(steps) {
        shovel.state = 'seq';
        shovel.seq = steps;
        shovel.seqI = 0;
        shovel.seqT = 0;
        shovel.frame = 0;
    }
    function clearSnowUpTo(px) {
        const last = Math.min(ground.length - 1, Math.floor(px / CONFIG.groundResolution));
        const first = shovel.clearedCol + 1;
        if (last < first) return false;
        const found = clearColumns(first, last);
        shovel.clearedCol = last;
        return found;
    }

    // --- Gags ---
    const SEQ = {
        grumble: () => [{ frames: Math.random() < 0.5 ? poseAssets('lean') : poseAssets('fist'), frameMs: 320, ms: CONFIG.shovelGrumbleMs, bubble: curse() }],
        toss: () => [{ frames: poseAssets('toss'), frameMs: 190, ms: 950 }],
        cocoa: () => [
            { frames: poseAssets('cocoa').slice(0, 2), frameMs: 450, ms: 1800 },
            { frames: [poseAssets('cocoa')[2]], frameMs: 300, ms: 1200 },
            { frames: poseAssets('cocoa').slice(0, 2), frameMs: 450, ms: 2400, bubble: pick(['Ahh...', 'Mmm, cocoa.', 'Ahh, that hits the spot.']) }
        ],
        slip: () => [
            { frames: [poseAssets('slip')[0]], frameMs: 200, ms: 200 },
            { frames: [poseAssets('slip')[1]], frameMs: 260, ms: 260 },
            { frames: poseAssets('lying'), frameMs: 300, ms: 2100 },
            { frames: poseAssets('sit'), frameMs: 300, ms: 1200 },
            { frames: poseAssets('fist'), frameMs: 300, ms: 3200, bubble: longCurse(3) }
        ],
        hit: () => [
            { frames: poseAssets('hit'), frameMs: 380, ms: 380 },
            { frames: poseAssets('fistNoHat'), frameMs: 300, ms: 2700, bubble: longCurse(2) },
            { frames: poseAssets('pickup'), frameMs: 450, ms: 450 }
        ],
        plowRage: () => [
            { frames: poseAssets('startled'), frameMs: 150, until: () => !laneStillNear(), minMs: 300 },
            { frames: poseAssets('stomp'), frameMs: 260, ms: 3600, bubble: longCurse(4) },
            { frames: poseAssets('pickup'), frameMs: 450, ms: 450 }
        ],
        envy: () => [
            { frames: poseAssets('envy'), frameMs: 250, until: () => !laneStillNear(), minMs: 800, bubble: '...' },
            { frames: poseAssets('envy'), frameMs: 300, ms: 2600, bubble: pick(['Must be nice. #@$%!', 'Show-off... &%*@!', '*envious grumbling*', 'Rich neighbours... $#!*']) }
        ],
        happy: () => [{ frames: poseAssets('happy'), frameMs: 240, ms: 2400, bubble: pick(['Woohoo!', 'A present!', 'Best day ever!']) }],
        clap: () => [{ frames: poseAssets('clap'), frameMs: 260, until: () => !lane.obj, minMs: 1000 }]
    };

    function throwSnowball() {
        const ball = document.createElement('div');
        ball.className = 'ws-snowball';
        const size = 9 * SHOVEL_SCALE;
        ball.style.width = ball.style.height = `${size}px`;
        document.body.appendChild(ball);
        const vw = window.innerWidth, vh = window.innerHeight, travel = 650;
        const ahead = travel / CONFIG.shovelFrameMs * CONFIG.shovelStepPx * (CONFIG.shovelSpeed || 1);
        const x1 = shovel.x + ahead + 26 * SHOVEL_SCALE, y1 = vh - 58 * SHOVEL_SCALE;
        const x0 = vw + 20, y0 = vh - 120 * SHOVEL_SCALE;
        const anim = ball.animate([
            { transform: `translate(${x0}px, ${y0}px)` },
            { transform: `translate(${(x0 + x1) / 2}px, ${Math.min(y0, y1) - 60}px)` },
            { transform: `translate(${x1}px, ${y1}px)` }
        ], { duration: travel, easing: 'linear' });
        anim.onfinish = () => { ball.remove(); shovel.pendingHit = true; };
    }

    function triggerGag(g) {
        g.done = true;
        if (g.type === 'slip') playSeq(SEQ.slip());
        else if (g.type === 'snowball') throwSnowball();
        else if (g.type === 'plow') {
            laneStart('plow', 1, { onCol: fillColumn, onPass: () => playSeq(SEQ.plowRage()) });
        } else if (g.type === 'blower') {
            if (laneStart('blower', -1, { onCol: col => clearColumns(col, col) })) playSeq(SEQ.envy());
        }
    }

    function shovelTick() {
        shovel.timer = null;
        if (!shovel.active) return;
        const w = window.innerWidth;
        const speed = CONFIG.shovelSpeed > 0 ? CONFIG.shovelSpeed : 1;
        let delay = CONFIG.shovelFrameMs;

        if (shovel.state === 'push') {
            if (shovel.pendingHit) {
                shovel.pendingHit = false;
                playSeq(SEQ.hit());
                return shovelTick();
            }
            const walk = poseAssets('walk');
            drawShoveler(walk[shovel.frame % walk.length]);
            showBubble(null);
            shovel.frame++;
            shovel.pushes++;
            shovel.x += CONFIG.shovelStepPx;
            if (clearSnowUpTo(shovel.x + BLADE_TIP)) playSeq(SEQ.happy());

            if (shovel.x > w) { stopShoveler(); return; }
            if (shovel.state === 'push') {
                const gag = shovel.gags.find(g => !g.done && g.at !== undefined && shovel.x >= g.at * w);
                const needsLane = gag && (gag.type === 'plow' || gag.type === 'blower');
                if (gag && !(needsLane && lane.obj)) {
                    triggerGag(gag);
                } else if (gag) {
                    gag.done = true;
                } else if (shovel.x + BODY_X >= shovel.nextStop && shovel.nextStop < w * 0.95) {
                    const cocoa = shovel.gags.find(g => !g.done && g.type === 'cocoa');
                    if (cocoa && shovel.nextStop >= w * 0.4) { cocoa.done = true; playSeq(SEQ.cocoa()); } else playSeq(SEQ.grumble());
                    shovel.nextStop += w * CONFIG.shovelStopEveryRatio;
                } else if (shovel.pushes % CONFIG.shovelTossEvery === 0) {
                    playSeq(SEQ.toss());
                }
            }
        } else {
            const st = shovel.seq[shovel.seqI];
            drawShoveler(st.frames[shovel.frame % st.frames.length]);
            showBubble(st.bubble || null);
            delay = st.frameMs || 250;
            shovel.frame++;
            shovel.seqT += delay;
            const done = st.until ? (shovel.seqT >= (st.minMs || 0) && st.until()) || shovel.seqT > 25000 : shovel.seqT >= st.ms;
            if (done) {
                shovel.seqI++;
                shovel.seqT = 0;
                shovel.frame = 0;
                if (shovel.seqI >= shovel.seq.length) { shovel.state = 'push'; shovel.seq = null; showBubble(null); }
            }
        }
        if (!document.hidden) shovel.timer = setTimeout(shovelTick, delay / speed);
    }

    // =====================================================================
    // === SANTA AND PRESENTS ===
    // =====================================================================
    const santa = { flight: null, timer: null, sparkles: 0 };
    const fallingPresents = [];

    function scheduleSanta() {
        clearTimeout(santa.timer);
        santa.timer = null;
        if (!state.santaMode || document.hidden || santa.flight) return;
        const min = Math.max(1, CONFIG.santaMinIntervalSec), max = Math.max(min, CONFIG.santaMaxIntervalSec);
        santa.timer = setTimeout(() => { santa.timer = null; if (!document.hidden) launchSanta(); }, rand(min, max) * 1000);
    }
    function launchSanta() {
        if (!state.santaMode) return;
        const tired = state.santaMode === 'tired';
        const vw = window.innerWidth, vh = window.innerHeight;
        const minS = CONFIG.santaMinScale, maxS = Math.max(minS, CONFIG.santaMaxScale);
        const scale = rand(minS, maxS);
        const depth = maxS > minS ? (scale - minS) / (maxS - minS) : 1;
        const w = CONFIG.santaBaseWidth * scale, h = w * SANTA_ASPECT, dir = Math.random() < 0.5 ? 1 : -1;
        const frames = [0, 1].map(i => asset(`santa${i}${tired ? 't' : ''}`, () => santaSVG(i, tired)));
        const wrap = document.createElement('div');
        wrap.className = 'ws-santa';
        wrap.style.opacity = String(0.55 + 0.45 * depth);
        wrap.style.zIndex = depth > 0.5 ? '10003' : '9997';
        const gfx = makeGraphic(frames[0]);
        gfx.style.width = `${w}px`;
        gfx.style.height = `${h}px`;
        gfx.style.transform = `scaleX(${dir})`;
        wrap.appendChild(gfx);
        document.body.appendChild(wrap);
        const maxY = Math.max(4, vh * CONFIG.santaMaxAltitudeRatio - h);
        santa.flight = {
            wrap, gfx, frames, dir, w, h, scale, tired,
            x: dir > 0 ? -w : vw,
            y0: rand(4, maxY),
            slope: (Math.random() - 0.5) * 0.12,
            v: (0.8 + 1.7 * scale) * rand(0.85, 1.15) * (CONFIG.santaSpeed > 0 ? CONFIG.santaSpeed : 1) * (tired ? 0.65 : 1),
            dist: 0, frame: 0, lastSwap: performance.now(), lastSpark: 0,
            dropAt: !tired && CONFIG.santaPresents && state.snowSeason && Math.random() < 0.6 ? rand(0.2, 0.8) * vw : null
        };
    }
    function spawnSparkle(x, y, z) {
        const d = document.createElement('div');
        d.className = 'ws-sparkle';
        d.style.left = `${x}px`;
        d.style.top = `${y}px`;
        d.style.zIndex = z;
        document.body.appendChild(d);
        santa.sparkles++;
        const drift = wind.v * 40;
        requestAnimationFrame(() => { d.style.opacity = '0'; d.style.transform = `translate(${drift}px, 12px)`; });
        setTimeout(() => { d.remove(); santa.sparkles--; }, 950);
    }
    function dropPresent(x, y, scale) {
        const i = Math.floor(Math.random() * PRESENT_COLOURS.length);
        const size = 10 + 10 * scale;
        const el = makeGraphic(asset('present' + i, () => presentSVG(i)), 'ws-present');
        el.style.width = el.style.height = `${size}px`;
        document.body.appendChild(el);
        fallingPresents.push({ el, x, y, vy: 0, rot: 0, vr: rand(-3, 3), size });
    }
    function updatePresents(dt) {
        const vh = window.innerHeight;
        for (let i = fallingPresents.length - 1; i >= 0; i--) {
            const p = fallingPresents[i];
            p.vy = Math.min(p.vy + 0.06 * dt, 5);
            p.y += p.vy * dt;
            p.x += wind.v * 0.4 * dt;
            p.rot += p.vr * dt;
            const col = clamp(Math.floor((p.x + p.size / 2) / CONFIG.groundResolution), 0, ground.length - 1);
            if (p.y + p.size >= vh - (ground[col] || 0)) {
                p.el.className = 'ws-gfx ws-flake-piece';
                p.el.style.left = `${p.x}px`;
                p.el.style.bottom = `${Math.max(0, (ground[col] || 0) - 3)}px`;
                p.el.style.transform = `rotate(${rand(-12, 12)}deg)`;
                accumulation.appendChild(p.el);
                landedPresents.push({ el: p.el, col });
                fallingPresents.splice(i, 1);
            } else {
                p.el.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${p.rot}deg)`;
            }
        }
    }
    function updateSanta(now, dt) {
        const f = santa.flight;
        if (!f) return;
        f.x += f.v * f.dir * dt;
        f.dist += f.v * dt;
        let y = f.y0 + f.slope * f.dist + Math.sin(f.dist / 40) * 5 * f.scale;
        y = clamp(y, -f.h * 0.3, window.innerHeight * 0.6);
        f.wrap.style.transform = `translate(${f.x}px, ${y}px)`;
        if (now - f.lastSwap >= (f.tired ? 220 : 150)) { f.frame ^= 1; setGraphic(f.gfx, f.frames[f.frame]); f.lastSwap = now; }
        const rearX = f.dir > 0 ? f.x + 4 * f.scale : f.x + f.w - 4 * f.scale;
        if (CONFIG.santaSparkles && now - f.lastSpark >= (f.tired ? 180 : 70) && santa.sparkles < 40) {
            f.lastSpark = now;
            spawnSparkle(rearX, y + f.h * 0.9 + Math.random() * 4, f.wrap.style.zIndex);
        }
        if (f.dropAt !== null && ((f.dir > 0 && rearX >= f.dropAt) || (f.dir < 0 && rearX <= f.dropAt))) {
            f.dropAt = null;
            dropPresent(rearX, y + f.h * 0.3, f.scale);
        }
        if ((f.dir > 0 && f.x > window.innerWidth) || (f.dir < 0 && f.x < -f.w)) {
            f.wrap.remove();
            santa.flight = null;
            scheduleSanta();
        }
    }

    // =====================================================================
    // === FIREWORKS (canvas, only active on fireworks days) ===
    // =====================================================================
    const FW_PALETTES = {
        nye: ['#ff4d4d', '#ffd23f', '#4dd2ff', '#b07cff', '#5cdf7a', '#ffffff'],
        diwali: ['#ffb703', '#fb8500', '#ff006e', '#ffd60a', '#f72585'],
        lny: ['#ff2d2d', '#ffd23f', '#ff7b00']
    };
    const fw = { canvas: null, ctx: null, rockets: [], parts: [], modes: {}, timer: null, dirty: false };
    function fwEnsure() {
        if (fw.canvas) return;
        fw.canvas = document.createElement('canvas');
        fw.canvas.className = 'ws-fw';
        document.body.appendChild(fw.canvas);
        fw.ctx = fw.canvas.getContext('2d');
        fwResize();
    }
    function fwResize() { if (fw.canvas) { fw.canvas.width = window.innerWidth; fw.canvas.height = window.innerHeight; } }
    function fwX() {
        const g = gutterWidth(), vw = window.innerWidth;
        if (g > 80 && Math.random() < 0.7) return Math.random() < 0.5 ? rand(10, g - 10) : rand(vw - g + 10, vw - 10);
        return rand(10, vw - 10);
    }
    function fwRocket(palette) {
        fwEnsure();
        const vh = window.innerHeight;
        fw.rockets.push({ x: fwX(), y: vh, vx: rand(-0.4, 0.4), vy: -rand(8, 11) * Math.max(0.7, vh / 1000), targetY: vh * rand(0.1, 0.4), palette });
    }
    function fwBurst(x, y, palette, count = 90, speed = 4, life = 80) {
        fwEnsure();
        if (fw.parts.length > 2000) return;
        const c1 = pick(palette), c2 = Math.random() < 0.4 ? pick(palette) : c1;
        for (let i = 0; i < count; i++) {
            const a = Math.random() * Math.PI * 2, s = speed * rand(0.35, 1.1);
            fw.parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life, max: life, color: i % 2 ? c1 : c2 });
        }
    }
    function fwCrackers() {
        const vw = window.innerWidth, g = gutterWidth();
        const x = g > 80 ? (Math.random() < 0.5 ? rand(20, g - 20) : rand(vw - g + 20, vw - 20)) : rand(20, vw - 20);
        const y = window.innerHeight * rand(0.55, 0.85);
        for (let i = 0; i < 12; i++) setTimeout(() => fwBurst(x + rand(-12, 12), y + i * 5, FW_PALETTES.lny, 16, 2.2, 22), i * 85 + rand(0, 50));
    }
    function fwStep(dt) {
        if (!fw.ctx) return;
        const ctx = fw.ctx;
        if (!fw.rockets.length && !fw.parts.length) {
            if (fw.dirty) { ctx.clearRect(0, 0, fw.canvas.width, fw.canvas.height); fw.dirty = false; }
            return;
        }
        fw.dirty = true;
        ctx.clearRect(0, 0, fw.canvas.width, fw.canvas.height);
        ctx.globalCompositeOperation = 'lighter';
        for (let i = fw.rockets.length - 1; i >= 0; i--) {
            const r = fw.rockets[i];
            r.x += r.vx * dt; r.y += r.vy * dt; r.vy += 0.05 * dt;
            ctx.globalAlpha = 1;
            ctx.fillStyle = '#ffe9a8';
            ctx.fillRect(r.x - 1, r.y, 2.5, 9);
            ctx.globalAlpha = 0.35;
            ctx.fillRect(r.x - 1, r.y + 9, 2, 10);
            if (r.y <= r.targetY || r.vy >= -1.5) { fwBurst(r.x, r.y, r.palette); fw.rockets.splice(i, 1); }
        }
        for (let i = fw.parts.length - 1; i >= 0; i--) {
            const p = fw.parts[i];
            const drag = Math.pow(0.985, dt);
            p.vx *= drag; p.vy = p.vy * drag + 0.045 * dt;
            p.x += p.vx * dt; p.y += p.vy * dt;
            p.life -= dt;
            if (p.life <= 0) { fw.parts.splice(i, 1); continue; }
            const al = Math.min(1, p.life / p.max * 1.4);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = al * 0.25;
            ctx.fillRect(p.x - 2.5, p.y - 2.5, 6, 6);
            ctx.globalAlpha = al;
            ctx.fillRect(p.x - 1, p.y - 1, 3, 3);
        }
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'source-over';
    }
    function fwSetMode(name, on) {
        if (on) { if (!fw.modes[name]) fw.modes[name] = { next: performance.now() + rand(500, 3000) }; }
        else delete fw.modes[name];
        if (Object.keys(fw.modes).length && !fw.timer) fw.timer = setInterval(fwSchedule, 250);
        if (!Object.keys(fw.modes).length && fw.timer) { clearInterval(fw.timer); fw.timer = null; }
    }
    function fwSchedule() {
        if (document.hidden) return;
        const now = performance.now();
        for (const [name, m] of Object.entries(fw.modes)) {
            if (now < m.next) continue;
            if (name === 'nye') { fwRocket(FW_PALETTES.nye); m.next = now + rand(900, 2600); }
            else if (name === 'diwali') { fwRocket(FW_PALETTES.diwali); m.next = now + rand(1800, 4500); }
            else if (name === 'lny') { if (Math.random() < 0.6) fwCrackers(); else fwRocket(FW_PALETTES.lny); m.next = now + rand(5000, 11000); }
        }
    }

    // =====================================================================
    // === NORTHERN LIGHTS, FROST, SNOWMAN, NEW YEAR BANNER ===
    // =====================================================================
    const aurora = document.createElement('div');
    aurora.className = 'ws-aurora';
    aurora.innerHTML = '<div class="ws-a1"></div><div class="ws-a2"></div><div class="ws-a3"></div>';
    const auroraState = { strong: false, weakUntil: 0 };
    function applyAurora() {
        const level = auroraState.strong ? 0.9 : (performance.now() < auroraState.weakUntil ? 0.45 : 0);
        if (level && !aurora.isConnected) document.body.appendChild(aurora);
        requestAnimationFrame(() => { aurora.style.opacity = String(level); });
    }
    function auroraLoop() {
        setTimeout(() => {
            if (CONFIG.northernLightsEnabled && state.snowSeason && !document.hidden) {
                auroraState.weakUntil = performance.now() + rand(80000, 120000);
                applyAurora();
                setTimeout(applyAurora, 125000);
            }
            auroraLoop();
        }, rand(6, 18) * 60000);
    }

    const frostEls = [];
    function ensureFrost() {
        if (frostEls.length) return;
        const a = asset('frost', frostSVG);
        const corners = [
            { top: '0', left: '0', t: 'none' },
            { top: '0', right: '0', t: 'scaleX(-1)' },
            { bottom: '0', left: '0', t: 'scaleY(-1)' },
            { bottom: '0', right: '0', t: 'scale(-1,-1)' }
        ];
        corners.forEach(c => {
            const el = makeGraphic(a, 'ws-frost');
            ['top', 'left', 'right', 'bottom'].forEach(k => { if (c[k] !== undefined) el.style[k] = c[k]; });
            el.style.transform = c.t;
            document.body.appendChild(el);
            frostEls.push(el);
        });
    }
    function updateFrost() {
        if (!CONFIG.frostEnabled) return;
        const target = state.snowSeason ? clamp((accumulationRatio() - 0.55) / 0.3, 0, 1) * 0.85 : 0;
        if (target > 0) ensureFrost();
        frostEls.forEach(el => { el.style.opacity = target.toFixed(2); });
    }

    const SNOWMAN_KEY = 'winterSceneSnowman';
    const snowman = { p: 0, stage: 0, el: null, season: null, lastSave: 0, side: 'right', dodged: 0 };
    const seasonId = d => (d.getMonth() >= 6 ? d.getFullYear() : d.getFullYear() - 1);
    function loadSnowman() {
        snowman.season = seasonId(nowDate());
        try {
            const o = JSON.parse(localStorage.getItem(SNOWMAN_KEY) || 'null');
            if (o && o.season === snowman.season) snowman.p = +o.p || 0;
        } catch (e) { /* storage blocked */ }
    }
    function saveSnowman() {
        try { localStorage.setItem(SNOWMAN_KEY, JSON.stringify({ p: Math.round(snowman.p), season: snowman.season })); } catch (e) { /* storage blocked */ }
    }
    function layoutSnowman() {
        if (!snowman.el) return;
        const g = gutterWidth(), h = clamp(g * 0.55, 90, 150), w = h * 100 / 132;
        snowman.el.style.width = `${w}px`;
        snowman.el.style.height = `${h}px`;
        const fits = g >= w + 20;
        snowman.el.style.left = `${snowman.side === 'right' ? (fits ? window.innerWidth - g / 2 - w / 2 : window.innerWidth - w - 10) : (fits ? g / 2 - w / 2 : 10)}px`;
    }
    function updateSnowman() {
        if (!CONFIG.snowmanEnabled) return;
        const sid = seasonId(nowDate());
        if (sid !== snowman.season) { snowman.season = sid; snowman.p = 0; }
        if (state.snowSeason && !document.hidden && accumulationRatio() > 0.35) snowman.p += 1;
        const startSec = CONFIG.snowmanStartMinutes * 60;
        const stage = state.snowSeason && snowman.p >= startSec ? Math.min(7, 1 + Math.floor((snowman.p - startSec) / Math.max(1, CONFIG.snowmanStageSeconds))) : 0;
        if (stage !== snowman.stage) {
            snowman.stage = stage;
            if (!stage) meltSnowman();
            else {
                const a = asset('snowman' + stage, () => snowmanSVG(stage));
                if (!snowman.el) { snowman.el = makeGraphic(a, 'ws-snowman'); document.body.appendChild(snowman.el); } else setGraphic(snowman.el, a);
                layoutSnowman();
                layoutSides();
                fadeDecorIn();
            }
        }
        if (Date.now() - snowman.lastSave > 10000) { snowman.lastSave = Date.now(); saveSnowman(); }
    }

    const banner = document.createElement('div');
    banner.className = 'ws-banner';
    let newYearBarrageDone = false;
    function updateNewYear() {
        if (!holidays.newyear) { banner.style.display = 'none'; return; }
        const d = nowDate();
        let text = '';
        if (d.getMonth() === 11 && d.getDate() === 31 && d.getHours() === 23 && d.getMinutes() === 59 && d.getSeconds() >= 50) text = String(60 - d.getSeconds());
        else if (d.getMonth() === 0 && d.getDate() === 1 && d.getHours() === 0 && d.getMinutes() === 0) {
            text = `Happy New Year ${d.getFullYear()}!`;
            if (!newYearBarrageDone) {
                newYearBarrageDone = true;
                for (let i = 0; i < 26; i++) setTimeout(() => fwRocket(FW_PALETTES.nye), i * 230);
            }
        }
        if (text) {
            if (!banner.isConnected) document.body.appendChild(banner);
            banner.textContent = text;
            banner.style.display = 'block';
        } else banner.style.display = 'none';
    }

    // --- Fading: decorations fade in, fade out while scrolling, and fade back in afterwards ---
    const decor = { visible: true, timer: null };
    function applyDecorOpacity() {
        const v = decor.visible ? CONFIG.sideItemOpacity : 0;
        sideItems.forEach(it => { it.el.style.opacity = String(v); });
        garlands.forEach(gl => { gl.el.style.opacity = decor.visible ? '1' : '0'; });
        if (snowman.el) snowman.el.style.opacity = String(v);
    }
    // New elements start transparent; set the target on the next frame so the change animates
    const fadeDecorIn = () => requestAnimationFrame(() => requestAnimationFrame(applyDecorOpacity));
    function meltSnowman() {
        if (snowman.el) {
            const el = snowman.el;
            el.style.opacity = '0';
            setTimeout(() => el.remove(), 1300);
            snowman.el = null;
        }
        snowman.stage = 0;
        layoutSides();
    }
    function hideDecorWhileScrolling() {
        if (decor.visible) { decor.visible = false; applyDecorOpacity(); }
        if (snowman.el || snowman.p) { snowman.p = 0; meltSnowman(); saveSnowman(); }
        clearTimeout(decor.timer);
        decor.timer = setTimeout(() => { decor.visible = true; applyDecorOpacity(); }, CONFIG.decorReturnMs);
    }

    // =====================================================================
    // === SIDE DECORATIONS AND GARLANDS ===
    // =====================================================================
    const sideItems = [];
    const garlands = [];
    function addSideItem(id, side, frames, aspect, order) {
        const counts = { left: 0, right: 0 };
        sideItems.forEach(it => { counts[it.side]++; });
        const other = side === 'left' ? 'right' : 'left';
        if (counts[side] > counts[other]) side = other;
        const el = makeGraphic(frames[0], 'ws-side');
        document.body.appendChild(el);
        sideItems.push({ id, side, frames, aspect, order, el, fi: 0 });
        layoutSides();
        fadeDecorIn();
    }
    function removeSideItems(id) {
        for (let i = sideItems.length - 1; i >= 0; i--) if (sideItems[i].id === id) { const el = sideItems[i].el; el.style.opacity = '0'; setTimeout(() => el.remove(), 1300); sideItems.splice(i, 1); }
        layoutSides();
    }
    function layoutSides() {
        const g = gutterWidth(), vh = window.innerHeight, vw = window.innerWidth;
        const show = g >= 110;
        const baseW = Math.min(CONFIG.sideItemMaxWidth, g * 0.72);
        ['left', 'right'].forEach(side => {
            const items = sideItems.filter(it => it.side === side).sort((a, b) => a.order - b.order);
            if (!items.length) return;
            const top = vh * 0.14;
            const reserve = side === snowman.side && snowman.el ? parseFloat(snowman.el.style.height) + 30 : maxAccum + 30;
            const avail = vh - reserve - top, gap = 24;
            const total = items.reduce((s, it) => s + baseW * it.aspect, 0) + gap * (items.length - 1);
            const k = total > avail ? avail / total : 1;
            let y = top;
            items.forEach(it => {
                const w = baseW * k, h = w * it.aspect;
                it.el.style.display = show ? 'block' : 'none';
                it.el.style.width = `${w}px`;
                it.el.style.height = `${h}px`;
                it.el.style.left = `${side === 'left' ? (g - w) / 2 : vw - g + (g - w) / 2}px`;
                it.el.style.top = `${y}px`;
                y += h + gap * k;
            });
        });
    }
    function addGarland(id, kind) {
        if (!CONFIG.topGarlands) return;
        const el = document.createElement('div');
        el.className = 'ws-garland';
        document.body.appendChild(el);
        garlands.push({ id, kind, el });
        layoutGarlands();
        fadeDecorIn();
    }
    function removeGarlands(id) {
        for (let i = garlands.length - 1; i >= 0; i--) if (garlands[i].id === id) { const el = garlands[i].el; el.style.opacity = '0'; setTimeout(() => el.remove(), 1300); garlands.splice(i, 1); }
        layoutGarlands();
    }
    function layoutGarlands() {
        let top = 0;
        garlands.forEach(gl => {
            const [tw, th] = GARLAND_SIZE[gl.kind], k = 0.62, w = tw * k, h = th * k;
            const a = asset('garland-' + gl.kind, () => garlandSVG(gl.kind));
            const need = Math.ceil(window.innerWidth / w) + 1;
            if (gl.el.childElementCount !== need || gl.w !== w) {
                gl.el.replaceChildren();
                for (let i = 0; i < need; i++) {
                    const t = makeGraphic(a);
                    t.style.width = `${w}px`;
                    t.style.height = `${h}px`;
                    gl.el.appendChild(t);
                }
                gl.w = w;
            }
            gl.el.style.top = `${top}px`;
            gl.el.style.height = `${h}px`;
            top += h * 0.55;
        });
    }
    // Move a side decoration (or the snowman) to the other side when the mouse comes near it
    const nearMouse = (el, x, y) => {
        const r = el.getBoundingClientRect();
        return x >= r.left - 16 && x <= r.right + 16 && y >= r.top - 16 && y <= r.bottom + 16;
    };
    function dodgeMouse(x, y) {
        const now = performance.now();
        let moved = false;
        sideItems.forEach(it => {
            if (!decor.visible || it.el.style.display === 'none' || now - (it.dodged || 0) < 800) return;
            if (nearMouse(it.el, x, y)) { it.side = it.side === 'left' ? 'right' : 'left'; it.dodged = now; moved = true; }
        });
        if (snowman.el && now - snowman.dodged > 800 && nearMouse(snowman.el, x, y)) {
            snowman.side = snowman.side === 'left' ? 'right' : 'left';
            snowman.dodged = now;
            layoutSnowman();
            moved = true;
        }
        if (moved) layoutSides();
    }
    let mousePending = false, mouseX = 0, mouseY = 0;
    document.addEventListener('mousemove', e => {
        mouseX = e.clientX; mouseY = e.clientY;
        if (mousePending || (!sideItems.length && !snowman.el)) return;
        mousePending = true;
        requestAnimationFrame(() => { mousePending = false; dodgeMouse(mouseX, mouseY); });
    }, { passive: true });

    function animateDecorations() {
        sideItems.forEach(it => {
            if (it.frames.length > 1) { it.fi = (it.fi + 1) % it.frames.length; setGraphic(it.el, it.frames[it.fi]); }
        });
    }

    // =====================================================================
    // === HOLIDAY CALENDAR ===
    // =====================================================================
    const holidays = {}; // active holidays and their data
    let lionTimer = null;
    function lionLoop(first) {
        clearTimeout(lionTimer);
        lionTimer = setTimeout(() => {
            if (!holidays.lny) return;
            if (!document.hidden && !lane.obj) {
                laneStart('lion', Math.random() < 0.5 ? 1 : -1);
                if (shovel.active && shovel.state === 'push') playSeq(SEQ.clap());
                lionLoop(false);
            } else {
                lionTimer = setTimeout(() => lionLoop(true), 15000);
            }
        }, first ? rand(15000, 40000) : rand(180000, 360000));
    }

    const HOLIDAY = {
        hanukkah: {
            mount: d => addSideItem('hanukkah', 'left', [0, 1].map(fr => asset(`menorah${d.n}-${fr}`, () => menorahSVG(d.n, fr))), 165 / 200, 1),
            unmount: () => removeSideItems('hanukkah')
        },
        kwanzaa: {
            mount: d => addSideItem('kwanzaa', 'left', [0, 1].map(fr => asset(`kinara${d.n}-${fr}`, () => kinaraSVG(d.n, fr))), 180 / 220, 2),
            unmount: () => removeSideItems('kwanzaa')
        },
        bodhi: {
            mount: () => { addSideItem('bodhi', 'left', [0, 1].map(fr => asset('bodhi' + fr, () => bodhiSVG(fr))), 1, 3); addGarland('bodhi', 'bodhi'); },
            unmount: () => { removeSideItems('bodhi'); removeGarlands('bodhi'); }
        },
        diwali: {
            mount: d => { addSideItem('diwali', 'right', [0, 1].map(fr => asset('diwali' + fr, () => diwaliSVG(fr))), 95 / 200, 1); addGarland('diwali', 'diwali'); fwSetMode('diwali', d.main); },
            unmount: () => { removeSideItems('diwali'); removeGarlands('diwali'); fwSetMode('diwali', false); }
        },
        ramadan: {
            mount: d => { addSideItem('ramadan', 'right', [0, 1].map(fr => asset(`ramadan${fr}${d.eid ? 'e' : ''}`, () => ramadanSVG(fr, d.eid))), (d.eid ? 225 : 175) / 180, 2); addGarland('ramadan', 'ramadan'); },
            unmount: () => { removeSideItems('ramadan'); removeGarlands('ramadan'); }
        },
        lny: {
            mount: d => { addSideItem('lny', 'right', [asset('lny' + d.animal, () => lnySVG(d.animal))], 210 / 160, 3); addGarland('lny', 'lny'); fwSetMode('lny', d.day === 1); lionLoop(true); },
            unmount: () => { removeSideItems('lny'); removeGarlands('lny'); fwSetMode('lny', false); clearTimeout(lionTimer); }
        },
        solstice: {
            mount: () => { auroraState.strong = true; applyAurora(); },
            unmount: () => { auroraState.strong = false; applyAurora(); }
        },
        newyear: {
            mount: () => fwSetMode('nye', true),
            unmount: () => { fwSetMode('nye', false); banner.style.display = 'none'; }
        }
    };

    function holidayCheck() {
        const d = nowDate();
        const want = {};
        if (CONFIG.hanukkahEnabled) { const n = hanukkahNight(d); if (n) want.hanukkah = { n }; }
        if (CONFIG.kwanzaaEnabled && inMD(d, '12-26', '01-01')) want.kwanzaa = { n: d.getMonth() === 11 ? d.getDate() - 25 : 6 + d.getDate() };
        if (CONFIG.diwaliEnabled && CONFIG.diwaliDates[d.getFullYear()]) {
            const diff = dayDiff(d, dateFromMD(d.getFullYear(), CONFIG.diwaliDates[d.getFullYear()]));
            if (Math.abs(diff) <= 2) want.diwali = { main: diff === 0 };
        }
        if (CONFIG.ramadanEnabled && ISLAMIC) {
            const p = calParts(ISLAMIC, eveningShift(d)), m = +p.month, day = +p.day;
            if (m === 9) want.ramadan = { eid: false };
            else if (m === 10 && day <= 3) want.ramadan = { eid: true };
        }
        if (CONFIG.bodhiDayEnabled && md(d) === 1208) want.bodhi = {};
        if (CONFIG.lunarNewYearEnabled) {
            const start = lunarNewYearStart(d.getFullYear());
            if (start) {
                const diff = dayDiff(d, start);
                if (diff >= 0 && diff <= 14) want.lny = { day: diff + 1, animal: ZODIAC[((d.getFullYear() - 4) % 12 + 12) % 12] };
            }
        }
        if (CONFIG.winterSolsticeEnabled && md(d) === parseMD(CONFIG.winterSolsticeDate)) want.solstice = {};
        if (CONFIG.newYearsEnabled && (md(d) === 1231 || md(d) === 101)) want.newyear = {};

        for (const key of Object.keys(HOLIDAY)) {
            const was = holidays[key], now = want[key];
            if (was && (!now || JSON.stringify(was) !== JSON.stringify(now))) { HOLIDAY[key].unmount(); delete holidays[key]; }
            if (now && !holidays[key]) { holidays[key] = now; HOLIDAY[key].mount(now); }
        }

        state.snowSeason = inMD(d, CONFIG.snowSeasonStart, CONFIG.snowSeasonEnd);
        let mode = null;
        if (CONFIG.christmasSantaEnabled) {
            if (inMD(d, CONFIG.christmasSantaStart, '12-24')) mode = 'full';
            else if (inMD(d, '12-25', CONFIG.christmasSantaEnd)) mode = 'tired';
        }
        if (!mode && CONFIG.orthodoxSantaEnabled && inMD(d, '01-06', '01-07')) mode = 'full';
        state.santaMode = mode;
        if (!mode) { clearTimeout(santa.timer); santa.timer = null; }
        else if (!santa.flight && !santa.timer) scheduleSanta();
    }

    // =====================================================================
    // === MAIN LOOP AND EVENTS ===
    // =====================================================================
    let lastTime = performance.now();
    function loop(now) {
        const dt = Math.min(Math.max(now - lastTime, 0), 50) / 16.667; // 1 at 60 fps
        lastTime = now;
        updateFlakes(dt);
        updateSanta(now, dt);
        updatePresents(dt);
        updateLane(now, dt);
        fwStep(dt);
        requestAnimationFrame(loop);
    }

    function clearAccumulation() {
        stopShoveler();
        ground.fill(0);
        piecesByCol.forEach(list => { list.length = 0; });
        landedPresents = [];
        accumulation.replaceChildren();
    }

    function start(mode) {
        gfxMode = mode;
        shovelerEl = makeGraphic(poseAssets('walk')[0], 'ws-shoveler');
        shovelerEl.style.width = `${SHOVELER_VB.w * SHOVEL_SCALE}px`;
        shovelerEl.style.height = `${SHOVELER_VB.h * SHOVEL_SCALE}px`;
        document.body.appendChild(shovelerEl);

        window.addEventListener('scroll', () => { clearAccumulation(); hideDecorWhileScrolling(); }, { passive: true });
        window.addEventListener('resize', () => {
            stopShoveler();
            maxAccum = window.innerHeight * CONFIG.maxAccumHeightRatio;
            accumulation.style.height = `${maxAccum + CONFIG.maxSize}px`;
            resetGround();
            fwResize();
            layoutSnowman();
            layoutSides();
            layoutGarlands();
        });
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                clearTimeout(shovel.timer); shovel.timer = null;
                clearTimeout(santa.timer); santa.timer = null;
                saveSnowman();
            } else {
                lastTime = performance.now();
                holidayCheck();
                if (shovel.active && !shovel.timer) shovel.timer = setTimeout(shovelTick, 50);
                if (!santa.flight && !santa.timer) scheduleSanta();
            }
        });
        window.addEventListener('pagehide', saveSnowman);

        loadSnowman();
        holidayCheck();
        setInterval(holidayCheck, 20000);
        setInterval(() => { updateSnowman(); updateFrost(); updateNewYear(); }, 1000);
        setInterval(animateDecorations, 450);
        setInterval(spawnFlake, CONFIG.snowIntervalMs);
        windLoop();
        auroraLoop();
        requestAnimationFrame(loop);

        if (CONFIG.debug) {
            window.__winterScene = {
                CONFIG, state, holidays, shovel, fillColumn, ground: () => ground, lane, POSES, holidayCheck, startShoveler, playSeq, SEQ, triggerGag, laneStart, launchSanta, dropPresent,
                fwRocket, fwCrackers, applyAurora, auroraState, snowman,
                sheet: () => ({
                    poses: Object.keys(POSES).flatMap(n => POSES[n].map((p, i) => [`${n} ${i + 1}`, shovelerSVG(p)])),
                    traffic: [['plow', plowSVG(0)], ['plow 2', plowSVG(1)], ['blower', blowerSVG(0)], ['blower 2', blowerSVG(1)], ['lion', lionSVG(0)], ['lion 2', lionSVG(1)]],
                    santa: [['santa', santaSVG(0, false)], ['tired', santaSVG(1, true)], ...PRESENT_COLOURS.map((c, i) => ['present', presentSVG(i)])],
                    decor: [['menorah 3', menorahSVG(3, 0)], ['menorah 8', menorahSVG(8, 1)], ['kinara 1', kinaraSVG(1, 0)], ['kinara 4', kinaraSVG(4, 0)], ['kinara 7', kinaraSVG(7, 1)], ['diwali', diwaliSVG(0)], ['ramadan', ramadanSVG(1, false)], ['eid', ramadanSVG(0, true)], ['bodhi', bodhiSVG(0)], ['lny', lnySVG('Goat')], ['frost', frostSVG()], ...[1, 2, 3, 4, 5, 6, 7].map(s => ['snowman ' + s, snowmanSVG(s)])],
                    garlands: Object.keys(GARLAND_SIZE).map(k => [k, garlandSVG(k)])
                })
            };
        }
    }

    // Check whether the site allows data: images; fall back to inline SVG if not
    let started = false;
    const begin = mode => { if (!started) { started = true; start(mode); } };
    const probe = new Image();
    probe.onload = () => begin('img');
    probe.onerror = () => begin('inline');
    probe.src = FLAKES[0].url;
    setTimeout(() => begin('img'), 3000);
})();
