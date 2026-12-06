import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';
import { inject } from '@vercel/analytics';

if (!window.location.hostname.endsWith('.github.io')) {
  inject();
}

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Modern8-bits',
    brandImage: './modern8-bits.svg',
    fontBase: '"Space Grotesk", sans-serif',
  }),
});
