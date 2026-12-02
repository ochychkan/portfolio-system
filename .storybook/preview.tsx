import { definePreview } from '@storybook/nextjs-vite';
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import { bodyFont, displayFont } from '../src/app/fonts';
import '../src/app/globals.css';

// Як у layout.tsx: змінні шрифтів вішаються на <html>.
// Так вони діють і в історіях, і на сторінках документації.
document.documentElement.classList.add(displayFont.variable, bodyFont.variable);

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  decorators: [
    (Story) => (
      <div className="bg-canvas p-6 font-body text-body text-ink">
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
});
