import { Meta, StoryObj } from "@storybook/react";
import { Input } from "./input";

const meta: Meta<typeof Input> = {
  title: 'Components/Form/Input',
  component: Input,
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


type Story = StoryObj<typeof Input>;

export const Default: Story = {
  render: () => (
    <>
      <Input />
    </>
  ),
};


export const InputWidthLabel: Story = {
  render: () => (
    <>
      <Input label="Name" />
    </>
  ),
};

export const InputWithDescription: Story = {
  render: () => (
    <>
      <Input label="Email" helperText="Please enter your email address." />
    </>
  ),
};

export const InputVariants: Story = {
  render: () => (
    <>
      <Input label="Name" variant="bordered" />
      <Input label="Email" variant="faded" />
      <Input label="Password" variant="flat" />
      <Input label="Address" variant="underlined" />
    </>
  ),
};


export const InputDirection: Story = {
  render: () => (
    <>
      <div className="flex flex-col gap-2 w-full">
        <Input label="نام و نام خانوادگی" variant="flat" direction="rtl" />
        <Input label="Email" variant="faded" direction="ltr" />
      </div>

    </>
  ),
};

export const InputDisabled: Story = {
  render: () => (
    <>
      <Input label="Name" variant="bordered" disabled />
    </>
  ),
};

export const InputError: Story = {
  render: () => (
    <>
      <Input label="Name" variant="bordered" error errorMessage="This is Error Message" />
    </>
  ),
};

export const InputSize: Story = {
  render: () => (
    <>
      <div className="flex flex-col gap-2 w-full">
        <Input label="Name" variant="bordered" size="large" />
        <Input label="Name" variant="bordered" size="normal" />
        <Input label="Name" variant="bordered" size="small" />
        <Input label="Name" variant="bordered" size="tiny" />
      </div>
    </>
  ),
};

