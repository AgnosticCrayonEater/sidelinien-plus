'use strict';

const { mkdirSync, readFileSync, renameSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');
const { Script } = require('node:vm');

const root = join(__dirname, '..');
const repo = 'AgnosticCrayonEater/sidelinien-plus';
const stableURL = `https://github.com/${repo}/releases/latest/download/sidelinien-plus.user.js`;
const filename = 'sidelinien-plus-dev.user.js';
const devURL = `https://raw.githubusercontent.com/${repo}/dev-dist/${filename}`;

function field(source, key) {
    const matches = [...source.matchAll(new RegExp(`^// @${key} +(.+)$`, 'gm'))];
    if (matches.length !== 1) throw Error(`Expected one @${key}`);
    return matches[0][1].trim();
}

function checkStable(source) {
    const version = field(source, 'version');
    if (!/^0\.\d+\.\d+$/.test(version) ||
        field(source, 'name') !== 'Sidelinien+' ||
        field(source, 'namespace') !== 'https://sidelinien.dk/' ||
        field(source, 'updateURL') !== stableURL || field(source, 'downloadURL') !== stableURL ||
        !source.includes(`name: 'Sidelinien+',\n        version: '${version}'`) ||
        /Sidelinien\+ DEV|sidelinien-plus-dev|skakt-enhanced-dev|\/dev-dist\//.test(source)) {
        throw Error('Expected the stable userscript identity, version and release URLs');
    }
    return version;
}

function buildDev(source, revision) {
    const base = checkStable(source);
    if (!/^[1-9]\d*$/.test(revision) || !Number.isSafeInteger(Number(revision))) {
        throw Error('Use a positive integer DEV revision without leading zeros');
    }
    const version = `${base}-dev.${revision}`;
    // Limit substitutions to the executable and metadata. Preserve notices verbatim.
    const end = source.indexOf('\n/*\nMIT License');
    if (end < 0) throw Error('Missing standalone notices');
    let body = source.slice(0, end);
    function replace(from, to, count = 1) {
        if (body.split(from).length !== count + 1) throw Error(`Review DEV substitution for ${from}`);
        body = body.replaceAll(from, () => to);
    }
    replace('Sidelinien+', 'Sidelinien+ DEV', 9);
    replace(field(source, 'description'), 'Udviklingsversion til test af Sidelinien og Skakten');
    replace('// @namespace    https://sidelinien.dk/', '// @namespace    https://sidelinien.dk/dev/');
    replace(stableURL, devURL, 2);
    replace(base, version, 2);
    replace('skakt-enhanced.', 'skakt-enhanced-dev.', 3);
    replace('sidelinien-plus.debug', 'sidelinien-plus-dev.debug');
    replace('sidelinien-plus.matches.v1', 'sidelinien-plus-dev.matches.v1');
    replace('skakt-enhanced-popout', 'skakt-enhanced-dev-popout');
    replace('__sePopoutId', '__seDevPopoutId', 2);
    replace("'Skakten – Sidelinien'", "'Skakten – Sidelinien+ DEV'");
    replace('title.textContent = trigger.textContent.trim();',
        "title.textContent = trigger.textContent.trim() + ' · DEV';");
    // Best effort when an existing installation has already initialised this document.
    replace('    function start() {', `    function start() {
        if (document.getElementById('se-settings-css')) {
            console.warn('[Sidelinien+ DEV] Sidelinien+ kører allerede. Udviklingsversionen starter ikke.');
            return;
        }`);
    const output = body + source.slice(end);
    new Script(output, { filename });
    return output;
}

if (require.main === module) {
    const source = readFileSync(join(root, 'sidelinien-plus.user.js'), 'utf8');
    const [arg, ...extra] = process.argv.slice(2);
    if (!arg || extra.length) throw Error('Usage: node scripts/build-dev.js <revision> | --check-stable');
    if (arg === '--check-stable') {
        console.log('Stable metadata verified', checkStable(source));
    } else {
        const output = buildDev(source, arg);
        const dir = join(root, 'dist');
        mkdirSync(dir, { recursive: true });
        const temp = join(dir, `.${filename}.${process.pid}`);
        writeFileSync(temp, output, { flag: 'wx' });
        renameSync(temp, join(dir, filename));
        console.log(field(output, 'name'), field(output, 'version'), '-> dist/' + filename);
    }
}

module.exports = { buildDev, checkStable };
