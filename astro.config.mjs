import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import lpmlGrammar from '@gesslar/lpml-language-tmgrammar-hl'
import lpcGrammar, { lpcdocGrammar } from '@gesslar/lpc-language-tmgrammar-hl'

export default defineConfig({
  site: 'https://spec.gesslar.dev',
  markdown: {
    shikiConfig: {
      langs: [{ ...lpmlGrammar, name: 'lpml' }, lpcGrammar, lpcdocGrammar],
    },
  },
  integrations: [
    starlight({
      title: 'spec.gesslar.dev',
      favicon: '/img/logo.svg',
      logo: {
        src: './public/img/logo.svg',
      },
      customCss: [
        './src/styles/custom.css',
      ],
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/gesslar/spec.gesslar.dev' },
      ],
      components: {
        Sidebar: './src/overrides/Sidebar.astro',
      },
      routeMiddleware: './src/starlightRouteData.ts',
      sidebar: [
        {
          label: 'LPML',
          items: [{autogenerate: { directory: 'lpml' }}],
        },
        {
          label: 'LPCDoc',
          items: [{autogenerate: { directory: 'lpcdoc' }}],
        },
        {
          label: 'STUPID',
          items: [{autogenerate: { directory: 'stupid' }}],
        },
      ],
    }),
  ],
})
