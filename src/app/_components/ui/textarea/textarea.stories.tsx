import type { Meta, StoryObj } from "@storybook/react";
import { Textarea } from "./textarea";

const meta: Meta<typeof Textarea> = {
  title: "Components/Form/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  argTypes: {
    label: { control: "text" },
    size: { control: "radio", options: ["tiny", "small", "normal", "large"] },
    variant: {
      control: "radio",
      options: ["flat", "bordered", "underlined", "faded"],
    },
    error: { control: "boolean" },
    disabled: { control: "boolean" },
    direction: { control: "radio", options: ["ltr", "rtl"] },
    helperText: { control: "text" },
    errorMessage: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof Textarea>;

export const Default: Story = {
  args: {
    label: "پیام",
    size: "normal",
    variant: "flat",
    direction: "rtl",
  },
};

export const WithHelperText: Story = {
  args: {
    label: "توضیحات",
    helperText: "بین ۲۰ تا ۵۰۰ کاراکتر وارد کن.",
  },
};

export const ErrorState: Story = {
  args: {
    label: "نظر",
    error: true,
    errorMessage: "این فیلد الزامی است.",
  },
};

export const Disabled: Story = {
  args: {
    label: "بیوگرافی",
    disabled: true,
  },
};
