import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type DefaultTheme } from 'vitepress';
import { generateSW } from 'workbox-build';
import { CATEGORIES, getPages } from './pages.data';
import { DOCS_BRANCH, DOCS_DIR, REPO_URL } from './repo';
import { sqf } from './sqf';

const DOCS_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const GA_ID = 'G-3NYJQ9NKJL';

export default defineConfig({
    title: 'Wiki - Gruppe Adler',
    description:
        'Hier dokumentieren wir alles, was keiner liest, aber nicht verloren gehen soll. Unter anderem findest du Anleitung zu Missionsbau, Taktik und Infrastruktur.',
    lang: 'de',
    head: [
        ['link', { rel: 'manifest', href: '/manifest.webmanifest' }],
        ['meta', { name: 'theme-color', content: '#000000' }],
        ['script', { async: '', src: `https://www.googletagmanager.com/gtag/js?id=${GA_ID}` }],
        [
            'script',
            {},
            `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`
        ]
    ],
    rewrites: {
        'README.md': 'index.md',
        ':dir/README.md': ':dir/index.md'
    },
    lastUpdated: true,
    router: { prefetchLinks: false },

    markdown: {
        languages: [sqf],
        container: {
            tipLabel: 'TIPP',
            warningLabel: 'AUFGEPASST',
            dangerLabel: 'ACHTUNG'
        }
    },

    themeConfig: {
        nav: CATEGORIES.map(([text, link]) => ({ text, link, activeMatch: `^${link}` })),
        sidebar: getSidebar(),
        outline: { level: 2, label: 'Auf dieser Seite' },
        editLink: {
            pattern: `${REPO_URL}/edit/${DOCS_BRANCH}/${DOCS_DIR}/:path`,
            text: 'Diese Seite bearbeiten'
        },
        lastUpdated: { text: 'Zuletzt geändert', formatOptions: { dateStyle: 'short', timeStyle: 'short', forceLocale: true } },
        docFooter: { prev: 'Vorherige Seite', next: 'Nächste Seite' },
        socialLinks: [{ icon: 'github', link: REPO_URL }],
        sidebarMenuLabel: 'Menü',
        returnToTopLabel: 'Nach oben',
        darkModeSwitchLabel: 'Design',
        lightModeSwitchTitle: 'Zum hellen Design wechseln',
        darkModeSwitchTitle: 'Zum dunklen Design wechseln',
        search: {
            provider: 'local',
            options: {
                translations: {
                    button: { buttonText: 'Suchen', buttonAriaLabel: 'Suchen' },
                    modal: {
                        displayDetails: 'Details anzeigen',
                        resetButtonTitle: 'Suche zurücksetzen',
                        backButtonTitle: 'Suche schließen',
                        noResultsText: 'Keine Ergebnisse für',
                        footer: {
                            selectText: 'auswählen',
                            navigateText: 'navigieren',
                            closeText: 'schließen'
                        }
                    }
                }
            }
        }
    },

    transformPageData: pageData => ({ contributors: getContributors(pageData.filePath) }),

    // Must stay at /service-worker.js: browsers of returning visitors look for updates of the wiki at this URL.
    buildEnd: async ({ outDir }) => {
        await generateSW({
            globDirectory: outDir,
            globPatterns: ['**/*.{js,css,svg,woff,woff2}', 'index.html', '404.html'],
            swDest: path.join(outDir, 'service-worker.js'),
            cleanupOutdatedCaches: true,
            clientsClaim: true,
            sourcemap: false
        });
    }
});

function getSidebar(): DefaultTheme.SidebarMulti {
    const sidebar: DefaultTheme.SidebarMulti = {};

    for (const [text, directory] of CATEGORIES) {
        const [readme, ...pages] = getPages(directory);

        sidebar[directory] = [
            {
                text,
                items: [
                    { text: '❔ Einleitung', link: readme.link },
                    ...pages.map(({ title, link }) => ({ text: title, link }))
                ]
            }
        ];
    }

    return sidebar;
}

/** Names of everyone who committed to the file, most commits first */
function getContributors(filePath: string): string[] {
    const output = execFileSync('git', ['shortlog', '-ns', 'HEAD', '--', filePath], {
        cwd: DOCS_ROOT,
        encoding: 'utf-8'
    });

    return output
        .split('\n')
        .filter(Boolean)
        .map(line => line.split('\t')[1]);
}
