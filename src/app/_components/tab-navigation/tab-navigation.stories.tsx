import { Meta, StoryObj } from "@storybook/react";
import TabNavigation from "./tab-navigation";


const meta: Meta<typeof TabNavigation> = {
  title: 'Components/TabNavigation',
  component: TabNavigation,
  // tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="size-full items-center justify-center flex gap-4 p-4 container mx-auto">
        {Story()}
      </div>
    ),
  ]
};

export default meta;


type Story = StoryObj<typeof TabNavigation>;

export const Tabs: Story = {
  render: () => (
    <div className="container">

      <TabNavigation
        tabList={[
          "پیتزا",
          "برگر"
        ]}
        tabPanel={
          [
            [
              {
                id: 1,
                name: "پیتزا مارگاریتا",
                primary_image: "https://picsum.photos/seed/picsum/500/500",
                price: 21000,
                description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
              },
              {
                id: 2,
                name: "پیتزا پپرونی",
                primary_image: "https://picsum.photos/id/237/500/500",
                price: 219000,
                description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
              },
              {
                id: 3,
                name: "پیتزا مارگاریتا",
                primary_image: "https://picsum.photos/id/238/500/500",
                price: 21000,
                description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
              },
              {
                id: 4,
                name: "پیتزا پپرونی",
                primary_image: "https://picsum.photos/id/239/500/500",
                price: 219000,
                description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
              },
            ],
            [
              {
                id: 5,
                name: "برگر کلاسیک",
                primary_image: "https://picsum.photos/id/230/500/500",
                price: 210004,
                description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
              },
              {
                id: 6,
                name: "برگر ویژه",
                primary_image: "https://picsum.photos/id/231/500/500",
                price: 210500,
                description: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
              },
            ],
          ]
        }
      />
    </div>
  ),
};