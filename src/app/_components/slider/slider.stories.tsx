import type { Meta, StoryObj } from '@storybook/react';

import { SwiperSlider } from './swipper-slider';

const meta: Meta<typeof SwiperSlider> = {
  title: 'Components/Slider',
  component: SwiperSlider,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof SwiperSlider>;

export const Slider: Story = {
  render: () => <SwiperSlider />,
};
