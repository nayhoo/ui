import { Box } from "@/components/box";
import { Button } from "@/components/button";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

const meta = {
  title: "Components/Button",
  component: Button,
  args: {
    children: "Button",
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: "Button" });

    await userEvent.click(button);
    await expect(button).toBeEnabled();
  },
};

const sentiments = [
  "neutral",
  "brand",
  "positive",
  "caution",
  "negative",
] as const;

const variants = ["solid", "bordered", "ghost"] as const;

export const Flavours = () => (
  <Box columns="3" display="grid" gap="2">
    {sentiments.map((sentiment) =>
      variants.map((variant) => (
        <Button
          key={`${sentiment}-${variant}`}
          sentiment={sentiment}
          variant={variant}
        >
          {sentiment} {variant}
        </Button>
      )),
    )}
  </Box>
);

export const Disabled = () => (
  <Box columns="3" display="grid" gap="2">
    {sentiments.map((sentiment) =>
      variants.map((variant) => (
        <Button
          key={`${sentiment}-${variant}`}
          disabled
          sentiment={sentiment}
          variant={variant}
        >
          {sentiment} {variant}
        </Button>
      )),
    )}
  </Box>
);

export const Loading = () => (
  <Box columns="3" display="grid" gap="2">
    {sentiments.map((sentiment) =>
      variants.map((variant) => (
        <Button
          key={`${sentiment}-${variant}`}
          loading
          sentiment={sentiment}
          variant={variant}
        >
          Loading
        </Button>
      )),
    )}
  </Box>
);

const sizes = ["1", "2", "3"] as const;

export const Sizes = () => (
  <Box align="center" display="flex" gap="2" wrap="wrap">
    {sizes.map((size) => (
      <Button key={size} size={size}>
        Size {size}
      </Button>
    ))}
  </Box>
);

export const Round = () => (
  <Box align="center" display="flex" gap="2" wrap="wrap">
    {variants.map((variant) => (
      <Button key={variant} round variant={variant}>
        Button
      </Button>
    ))}
  </Box>
);

export const FullWidth: Story = {
  parameters: {
    layout: "padded",
  },
  args: {
    fullWidth: true,
  },
};

const RightArrowIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 15 15"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z"
      fill="currentColor"
      fillRule="evenodd"
      clipRule="evenodd"
    ></path>
  </svg>
);

export const Icon = () => (
  <Box align="center" display="flex" gap="2" wrap="wrap">
    <Button leftIcon={<RightArrowIcon />}>Left Icon</Button>
    <Button rightIcon={<RightArrowIcon />}>Right Icon</Button>
    <Button loading rightIcon={<RightArrowIcon />}>
      Right Icon (Loading)
    </Button>
  </Box>
);
