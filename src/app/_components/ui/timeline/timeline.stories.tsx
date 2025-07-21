import type { Meta, StoryObj } from "@storybook/react"
import { Timeline } from "./timeline"
import { TimelineData } from "./types/timeline-data.type"


const meta: Meta<typeof Timeline> = {
    title: "Components/Timeline",
    component: Timeline,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="size-full h-screen items-center justify-center flex  container mx-auto">
                {Story()}
            </div>
        ),
    ]
}

export default meta
type Story = StoryObj<typeof Timeline>

const sampleEvents: TimelineData[] = [
    {
        date: "سال 1395",
        title: "تأسیس Persian Food",
        description: "شروع کار با یک فست فود کوچک در تهران و ارائه بهترین ساندویچ‌های سنتی.",
    },
    {
        date: "سال 1398",
        title: "افتتاح اولین شعبه دوم",
        description: "ورود به دنیای سفارش آنلاین و گسترش خدمات رسانی.",
    },
    {
        date: "سال 1401",
        title: "برند محبوب ایرانی",
        description: "Persian Food به‌عنوان یکی از ۱۰ برند محبوب فست‌فود در ایران انتخاب شد.",
    },
]

export const Default: Story = {
    args: {
        events: sampleEvents,
    },
}
