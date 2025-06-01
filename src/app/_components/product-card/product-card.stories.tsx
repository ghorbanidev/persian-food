import { Meta, StoryObj } from "@storybook/react";
import { ProductCard } from "./product-card";


const meta: Meta<typeof ProductCard> = {
  title: 'Components/ProductCard',
  component: ProductCard,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="size-full items-center justify-center flex gap-4 p-4 container mx-auto">
        {Story()}
      </div>
    ),
  ]
};

export default meta;


type Story = StoryObj<typeof ProductCard>;

export const Tabs: Story = {
  render: () => (
    <ProductCard
      product={{
        id: 1,
        name: "پیتزا مارگاریتا",
        primary_image: "https://picsum.photos/id/234/500/500",
        price: 21000,
        description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
      }} />
  ),
};