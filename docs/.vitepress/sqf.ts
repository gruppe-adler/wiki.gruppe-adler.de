import Prism from 'prismjs';
import 'prismjs/components/prism-sqf.js';
import type { LanguageInput } from 'shiki';

// Shiki has no grammar for SQF, so we build one from the word lists of Prism.
const tokens = Prism.languages.sqf as unknown as Record<string, RegExp & { pattern?: RegExp }>;
const source = (name: string) => `(?i)${(tokens[name].pattern ?? tokens[name]).source}`;

export const sqf: LanguageInput = {
    name: 'sqf',
    scopeName: 'source.sqf',
    repository: {},
    patterns: [
        { name: 'comment.line.sqf', match: '//.*$' },
        { name: 'comment.block.sqf', begin: '/\\*', end: '\\*/' },
        { name: 'string.quoted.double.sqf', begin: '"', end: '"' },
        { name: 'string.quoted.single.sqf', begin: "'", end: "'" },
        { name: 'keyword.control.directive.sqf', match: '^\\s*#[A-Za-z]\\w*' },
        { name: 'keyword.control.sqf', match: source('keyword') },
        { name: 'variable.language.sqf', match: source('magic-variable') },
        { name: 'constant.language.sqf', match: source('boolean') },
        { name: 'support.function.sqf', match: source('function') },
        { name: 'constant.numeric.sqf', match: source('number') },
        { name: 'keyword.operator.sqf', match: source('operator') }
    ]
};
