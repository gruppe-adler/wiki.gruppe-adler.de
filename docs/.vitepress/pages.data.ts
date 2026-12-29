import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DOCS_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export const CATEGORIES: Array<[string, string]> = [
    ['Bastelstube', '/bastelstube/'],
    ['Infrastruktur', '/infrastruktur/'],
    ['Organisatorisches', '/organisatorisches/'],
    ['Taktik', '/taktik/']
];

export interface WikiPage {
    title: string;
    link: string;
}

/** All pages of a category. The README always comes first. */
export function getPages(directory: string): WikiPage[] {
    const dir = path.join(DOCS_ROOT, directory);

    const files = fs.readdirSync(dir).filter(file => file.endsWith('.md') && file !== 'README.md');

    return ['README.md', ...files].map(file => {
        const heading = fs.readFileSync(path.join(dir, file), 'utf-8').match(/^# (.+)$/m)?.[1];

        return {
            title: heading?.trim() ?? 'Seite ohne Name',
            link: file === 'README.md' ? directory : `${directory}${file.slice(0, -3)}.html`
        };
    });
}

// Everything below is for the /wiki-index page (https://vitepress.dev/guide/data-loading)
declare const data: WikiPage[];
export { data };

const withoutEmoji = (title: string) => title.replace(/^[^\p{L}\p{N}]+/u, '');

export default {
    watch: ['../*/*.md'],
    load: () =>
        CATEGORIES.flatMap(([, directory]) => getPages(directory)).sort((a, b) =>
            withoutEmoji(a.title).localeCompare(withoutEmoji(b.title))
        )
};
