import { Meta, StoryObj } from "@storybook/react";
import { Button } from "./button";

const meta: Meta<typeof Button> = {
    title: 'Components/Button',
    component: Button,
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


type Story = StoryObj<typeof Button>;

export const BrandColors: Story = {
    render: () => (
        <>
            <Button>Default</Button>
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button isLink={true}>Link</Button>
        </>
    ),
};


export const StateColors: Story = {
    render: () => (
        <>
            <Button variant="success">Success</Button>
            <Button variant="info">Info</Button>
            <Button variant="warning">Warning</Button>
            <Button variant="error">Error</Button>
        </>
    ),
};

export const OutlineButtons: Story = {
    render: () => (
        <>
            <Button>Default</Button>
            <Button isOutline variant="primary">
                Primary
            </Button>
            <Button isOutline variant="secondary">
                Secondary
            </Button>
        </>
    ),
};

export const OutlineStateButtons: Story = {
    render: () => (
        <>
            <Button isOutline variant="success">
                Success
            </Button>
            <Button isOutline variant="info">
                Info
            </Button>
            <Button isOutline variant="warning">
                Warning
            </Button>
            <Button isOutline variant="error">
                Error
            </Button>
        </>
    ),
};


export const ButtonSizes: Story = {
    render: () => (
        <>
            <Button variant="primary" size="tiny">
                Tiny
            </Button>
            <Button variant="primary" size="small">
                Small
            </Button>
            <Button variant="primary" size="normal">
                Normal
            </Button>
            <Button variant="primary" size="large">
                Large
            </Button>
        </>
    ),
};

export const WideButton: Story = {
    render: () => (
        <>
            <Button variant="primary" shape="wide">
                Wide Button
            </Button>
        </>
    ),
};

export const FullButton: Story = {
    render: () => (
        <>
            <Button variant="primary" shape="full">
                Full Button
            </Button>
        </>
    ),
};

export const circleButton: Story = {
    render: () => (
        <>
            <Button variant="primary" shape="circle">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                </svg>
            </Button>
        </>
    ),
};

export const SqureButtons: Story = {
    render: () => (
        <>
            <Button variant="primary" size="tiny" shape="square">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M6 18L18 6M6 6l12 12"
                    ></path>
                </svg>
            </Button>
            <Button variant="primary" size="small" shape="square">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M6 18L18 6M6 6l12 12"
                    ></path>
                </svg>
            </Button>
            <Button variant="primary" size="normal" shape="square">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M6 18L18 6M6 6l12 12"
                    ></path>
                </svg>
            </Button>
            <Button variant="primary" size="large" shape="square">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M6 18L18 6M6 6l12 12"
                    ></path>
                </svg>
            </Button>
        </>
    ),
};

export const DisabledButton: Story = {
    render: () => (
        <>
            <Button variant="error" disabled>
                Disabled Button
            </Button>
        </>
    ),
};

export const IconButton: Story = {
    render: () => (
        <>
            <Button variant="primary">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                </svg>
                Submit
            </Button>
            <Button variant="primary">
                Submit
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                </svg>
            </Button>
        </>
    ),
};

// export const ButtonWithLoading: Story = {
//     render: () => (
//         <>
//             <Button variant="neutral" isLoading={true} loadingText="Loading">
//             </Button>
//             <Button variant="neutral" isLoading={true} loadingType={"ring"} loadingText="Loading">
//             </Button>
//             <Button variant="primary" isLoading={true} loadingText="Loading">
//             </Button>
//             <Button variant="accent" isOutline isLoading={true} loadingType={"ring"} loadingText="Loading">
//             </Button>
//         </>
//     ),
// };

