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

export const Card: Story = {
  render: () => (
    <ProductCard
      product={{
        id: 1,
        name: "پیتزا مارگاریتا",
        slug: "pizza-margherita",
        category: "فست فود",
        category_id: 10,
        primary_image: "https://picsum.photos/id/234/500/500",
        status_value: 1,
        status: "available",
        price: 21000,
        quantity: 50,
        qty: 1,
        description:
          "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
        is_sale: true,
        sale_price: 18000,
        date_on_sale_from: "1403-01-01",
        date_on_sale_from_gregorian: "2024-03-20T00:00:00Z",
        date_on_sale_to: "1403-02-01",
        date_on_sale_to_gregorian: "2024-04-20T00:00:00Z",
        images: [
          {
            id: 1,
            product_id: 1,
            image: "https://picsum.photos/id/235/500/500",
          },
          {
            id: 2,
            product_id: 1,
            image: "https://picsum.photos/id/236/500/500",
          },
        ],
      }} />
  ),
};