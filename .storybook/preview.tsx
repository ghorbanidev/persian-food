import type { Preview } from '@storybook/react'
import "../src/app/globals.css";

const preview: Preview = {
  globalTypes: {
    direction: {
      name: 'Direction',
      description: 'Text direction',
      defaultValue: 'rtl',
      toolbar: {
        icon: 'globe',
        items: [
          { value: 'rtl', title: 'RTL' },
          { value: 'ltr', title: 'LTR' },
        ],
        showName: true,
      },
    },
    
    theme: {
      name: 'Theme',
      description: 'Global theme for components',
      defaultValue: 'light',
      toolbar: {
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        showName: true,
      },
    },
  },

  decorators: [
    (Story, context) => {
      const dir = context.globals.direction || 'rtl';
      const theme = context.globals.theme || 'light';

      return (
        <div
          dir={dir}
          className = {`min-h-screen transition-colors ${theme === 'dark' ? 'dark bg-black text-white' : 'bg-gray-400 text-black'}`}
        >
          <Story />
        </div>
      );
    },
  ],

  parameters: {
    layout: 'fullscreen',
  },
};

export default preview;