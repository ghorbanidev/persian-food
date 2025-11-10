import { Meta, StoryObj } from "@storybook/react";
import TabNavigation from "./tab-navigation";
import { ProductType } from "@/types/product.interface";


const meta: Meta<typeof TabNavigation> = {
  title: 'Components/TabNavigation',
  component: TabNavigation,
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


const mockTabs = {
  tabList: ["پیتزا", "برگر"],
  tabPanel: [
    [
      {
        id: 1,
        name: "پیتزا مارگاریتا",
        slug: "pizza-margherita",
        category: "پیتزا",
        category_id: 1,
        primary_image: "https://picsum.photos/seed/pizza1/500/500",
        status_value: 1,
        status: "available",
        price: 210000,
        quantity: 15,
        qty: 1,
        description: "پیتزا مارگاریتا کلاسیک با سس مخصوص و پنیر تازه.",
        is_sale: true,
        sale_price: 189000,
        date_on_sale_from: "2025-11-01",
        date_on_sale_from_gregorian: null,
        date_on_sale_to: "2025-11-10",
        date_on_sale_to_gregorian: null,
        images: [
          { id: 1, product_id: 1, image: "https://picsum.photos/id/1010/500/500" },
          { id: 2, product_id: 1, image: "https://picsum.photos/id/1011/500/500" },
        ],
      },
      {
        id: 2,
        name: "پیتزا پپرونی",
        slug: "pizza-pepperoni",
        category: "پیتزا",
        category_id: 1,
        primary_image: "https://picsum.photos/seed/pizza2/500/500",
        status_value: 1,
        status: "available",
        price: 219000,
        quantity: 12,
        qty: 1,
        description: "پیتزا پپرونی با گوشت دودی و پنیر چدار.",
        is_sale: false,
        sale_price: 0,
        date_on_sale_from: "2025-11-02",
        date_on_sale_from_gregorian: null,
        date_on_sale_to: "2025-11-12",
        date_on_sale_to_gregorian: null,
        images: [
          { id: 3, product_id: 2, image: "https://picsum.photos/id/1012/500/500" },
          { id: 4, product_id: 2, image: "https://picsum.photos/id/1013/500/500" },
        ],
      },
    ],
    [
      {
        id: 3,
        name: "برگر کلاسیک",
        slug: "classic-burger",
        category: "برگر",
        category_id: 2,
        primary_image: "https://picsum.photos/seed/burger1/500/500",
        status_value: 1,
        status: "available",
        price: 210000,
        quantity: 8,
        qty: 1,
        description: "برگر کلاسیک با گوشت گاو و سس مخصوص خانه برگر.",
        is_sale: false,
        sale_price: 0,
        date_on_sale_from: "2025-11-03",
        date_on_sale_from_gregorian: null,
        date_on_sale_to: "2025-11-15",
        date_on_sale_to_gregorian: null,
        images: [
          { id: 5, product_id: 3, image: "https://picsum.photos/id/1020/500/500" },
        ],
      },
      {
        id: 4,
        name: "برگر ویژه",
        slug: "special-burger",
        category: "برگر",
        category_id: 2,
        primary_image: "https://picsum.photos/seed/burger2/500/500",
        status_value: 1,
        status: "available",
        price: 245000,
        quantity: 10,
        qty: 1,
        description: "برگر ویژه با دوبل گوشت و پنیر مخصوص و سس قارچ.",
        is_sale: true,
        sale_price: 229000,
        date_on_sale_from: "2025-11-03",
        date_on_sale_from_gregorian: null,
        date_on_sale_to: "2025-11-20",
        date_on_sale_to_gregorian: null,
        images: [
          { id: 6, product_id: 4, image: "https://picsum.photos/id/1021/500/500" },
        ],
      },
    ],
  ],
} satisfies {
  tabList: string[];
  tabPanel: ProductType[][];
};


type Story = StoryObj<typeof TabNavigation>;

export const Tabs: Story = {
  render: () => (
    <div>
      <TabNavigation
        tabList={mockTabs.tabList}
        tabPanel={mockTabs.tabPanel}
      />
    </div>
  ),
};