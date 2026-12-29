import type { Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme-without-fonts';
import GitHubLink from './components/GitHubLink.vue';
import LandingPage from './components/LandingPage.vue';
import Layout from './Layout.vue';
import './styles/index.css';

export default {
    extends: DefaultTheme,
    Layout,
    enhanceApp: ({ app, router }) => {
        app.component('GradGitHubLink', GitHubLink);
        app.component('LandingPage', LandingPage);

        if (import.meta.env.SSR) return;

        // Until September 2021 all pages were prefixed with /de/. Make sure old links still work.
        const { pathname, search, hash } = window.location;
        if (pathname.startsWith('/de/')) {
            window.location.replace(pathname.substring('/de'.length) + search + hash);
            return;
        }

        import('./registerNavbar').then(({ registerNavbar }) => registerNavbar(router));
    }
} satisfies Theme;
