// Header.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { useState, useEffect } from 'react';
import { Header } from './header';

const meta: Meta<typeof Header> = {
  title: 'Components/Header',
  component: Header,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="size-full bg-neutral-600 h-screen items-center justify-center flex gap-4 p-4 container mx-auto">
        {Story()}
      </div>
    ),
  ]
};

export default meta;
type Story = StoryObj<typeof Header>;

export const Desktop: Story = {
  parameters: {
    viewport: {
      defaultViewport: 'desktop',
    },
  },
  render: () => <Header />,
};

export const MobileClosedMenu: Story = {
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
  },
  render: () => <Header />,
};

export const MobileOpenMenu: Story = {
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
  },
  render: () => {
    return <HeaderWithOpenedMenu />;
  },
};

const HeaderWithOpenedMenu = () => {
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (clicked) return;
      const btn = document.querySelector('button.lg\\:hidden');
      if (btn) {
        (btn as HTMLButtonElement).click();
        setClicked(true);
      }
    }, 300);

    return () => clearInterval(interval);
  }, [clicked]);

  return <Header />;
};
