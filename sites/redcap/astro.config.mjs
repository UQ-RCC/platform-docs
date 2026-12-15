// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://docs.redcap.rcc.uq.edu.au',
  integrations: [
    starlight({
      title: 'UQ REDCap',
      locales: { root: { label: 'English', lang: 'en-AU' } },
      editLink: { baseUrl: 'https://github.com/UQ-RCC/platform-docs/edit/main/sites/redcap/' },
      customCss: ['../../shared/styles/theme.css', '../../shared/styles/navbar.css'],
      head: [{ tag: 'meta', attrs: { name: 'theme-color', content: '#51247A' } }],
      components: {
        SocialIcons: './src/components/NavLinks.astro',
        ThemeSelect: '../../shared/components/ThemeSelect.astro',
      },
      sidebar: [
        { label: 'Overview', slug: 'overview' },
        { label: 'REDCap updates', slug: 'redcap-updates' },

        { label: 'Guides', items: [
//
          { label: 'Getting Started', items: [
            { label: 'Access Eligibility',     slug: 'guides/getting-started/new-account'},
            { label: 'Project Planning',       slug: 'guides/getting-started/project-planning'},
            { label: 'Data Management Plan',   slug: 'guides/getting-started/data-management-plan'},
            { label: 'Creating User Accounts', slug: 'guides/getting-started/creating-user-accounts'}
          ]}
        ]}



      ]
    }),
  ],
});
