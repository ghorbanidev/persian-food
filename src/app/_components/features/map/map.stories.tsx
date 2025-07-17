// Map.stories.tsx
import type { Meta, StoryObj } from "@storybook/react";
import MapWrapper from './map-wrapper';

const meta: Meta<typeof MapWrapper> = {
  component: MapWrapper,
  title: "Components/Map",
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="size-full h-screen">
        {Story()}
      </div>
    ),
  ]
};

export default meta;

type Story = StoryObj<typeof MapWrapper>;

export const Default: Story = {
  args: {
    lat: 35.700105,
    lng: 51.400394,
    title: "Persian Food",
    zoom: 14,
  },
};
