import type { Meta, StoryObj } from '@storybook/react';

import { SwiperSlider } from './swipper-slider';

const meta: Meta<typeof SwiperSlider> = {
  title: 'Components/Slider',
  component: SwiperSlider,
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
type Story = StoryObj<typeof SwiperSlider>;

export const Slider: Story = {
  render: () => <SwiperSlider />,
};
