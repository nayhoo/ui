import { Box } from "@/components/box";
import { Heading } from "@/components/heading";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

const meta = {
  title: "Components/Heading",
  component: Heading,
  args: {
    children: "Heading",
  },
  play: async ({ canvasElement }) => {
    const headings = canvasElement.querySelectorAll("h1,h2,h3,h4,h5,h6");
    await expect(headings.length).toBeGreaterThan(0);
  },
} satisfies Meta<typeof Heading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {};

const tags = ["h1", "h2", "h3", "h4", "h5", "h6"] as const;

export const Sizes = () => (
  <Box align="baseline" display="flex" gap="2" wrap="wrap">
    {tags.map((tag) => (
      <Heading key={tag} as={tag}>
        {tag} Heading
      </Heading>
    ))}
  </Box>
);

const weights = ["regular", "medium", "bold"] as const;

export const Weights = () => (
  <Box align="center" display="flex" gap="2" wrap="wrap">
    {weights.map((weight) => (
      <Heading key={weight} weight={weight}>
        {weight}
      </Heading>
    ))}
  </Box>
);

/** Use the `styleAs` prop to change the heading style. This prop is purely cosmetic and does not change the semantics. */
export const StyleAs = () => (
  <Box align="baseline" display="flex" gap="2" wrap="wrap">
    {tags.map((tag) => (
      <Heading key={tag} styleAs={tag}>
        h1 Heading
      </Heading>
    ))}
  </Box>
);
