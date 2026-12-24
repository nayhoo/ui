import { Box } from "@/components/box";
import { IconButton } from "@/components/icon-button";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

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

const meta = {
  title: "Components/IconButton",
  component: IconButton,
  args: {
    children: <RightArrowIcon />,
    "aria-label": "Next",
  },
  play: async ({ canvasElement }) => {
    const buttons = canvasElement.querySelectorAll("button");
    await expect(buttons.length).toBeGreaterThan(0);
  },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {};

const variants = ["bordered", "ghost"] as const;

export const Variants = () => (
  <Box align="center" display="flex" gap="2" wrap="wrap">
    {variants.map((variant) => (
      <IconButton key={variant} aria-label="Next" variant={variant}>
        <RightArrowIcon />
      </IconButton>
    ))}
  </Box>
);

export const Disabled = () => (
  <Box align="center" display="flex" gap="2" wrap="wrap">
    {variants.map((variant) => (
      <IconButton key={variant} aria-label="Next" disabled variant={variant}>
        <RightArrowIcon />
      </IconButton>
    ))}
  </Box>
);

export const Loading = () => (
  <Box align="center" display="flex" gap="2" wrap="wrap">
    {variants.map((variant) => (
      <IconButton key={variant} aria-label="Next" loading variant={variant}>
        <RightArrowIcon />
      </IconButton>
    ))}
  </Box>
);

const sizes = ["1", "2", "3"] as const;

export const Sizes = () => (
  <Box align="center" display="flex" gap="2" wrap="wrap">
    {sizes.map((size) => (
      <IconButton key={size} aria-label="Next" size={size}>
        <RightArrowIcon />
      </IconButton>
    ))}
  </Box>
);

export const Round = () => (
  <Box align="center" display="flex" gap="2" wrap="wrap">
    {variants.map((variant) => (
      <IconButton key={variant} aria-label="Next" round variant={variant}>
        <RightArrowIcon />
      </IconButton>
    ))}
  </Box>
);
