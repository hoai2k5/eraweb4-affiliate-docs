// @ts-check
import { themes as prismThemes } from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Eraweb4 Affiliate Docs',
  tagline: 'Đặc tả và hướng dẫn Affiliate trên Eraweb 4',
  favicon: 'img/favicon.ico',
  future: { v4: true },
  url: 'https://hoai2k5.github.io',
  baseUrl: '/eraweb4-affiliate-docs/',
  organizationName: 'hoai2k5',
  projectName: 'eraweb4-affiliate-docs',
  onBrokenLinks: 'throw',
  i18n: { defaultLocale: 'vi', locales: ['vi'] },
  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: { sidebarPath: './sidebars.js' },
        blog: false,
        theme: { customCss: './src/css/custom.css' },
      }),
    ],
  ],
  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: { respectPrefersColorScheme: true },
      navbar: {
        title: 'Eraweb4 Affiliate',
        logo: { alt: 'Eraweb', src: 'img/logo.svg' },
        items: [
          { type: 'docSidebar', sidebarId: 'tutorialSidebar', position: 'left', label: 'Tài liệu' },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Tài liệu',
            items: [
              { label: 'Tổng quan', to: '/docs/tong-quan' },
              { label: 'Affiliate cho website', to: '/docs/website/quy-tac-nghiep-vu' },
              { label: 'Affiliate SaaS', to: '/docs/saas/tong-quan-kien-truc' },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} ERA GROUP. Built with Docusaurus.`,
      },
      prism: { theme: prismThemes.github, darkTheme: prismThemes.dracula },
    }),
};

export default config;
