import { Box } from "@/components/box";
import { Heading } from "@/components/heading";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Heading",
  component: Heading,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    children: "Heading",
  },
} satisfies Meta<typeof Heading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {};

const tags = ["h1", "h2", "h3", "h4", "h5", "h6"] as const;

export const Sizes = () => (
  <Box align="baseline" display="flex" gap="2">
    {tags.map((tag) => (
      <Heading key={tag} as={tag}>
        {tag} Heading
      </Heading>
    ))}
  </Box>
);

const weights = ["regular", "medium", "bold"] as const;

export const Weights = () => (
  <Box display="flex" gap="2">
    {weights.map((weight) => (
      <Heading
        key={weight}
        style={{ textTransform: "capitalize" }}
        weight={weight}
      >
        {weight}
      </Heading>
    ))}
  </Box>
);

/** Use the `styleAs` prop to change the heading style. This prop is purely cosmetic and does not change the semantics. */
export const StyleAs = () => (
  <Box align="baseline" display="flex" gap="2">
    {tags.map((tag) => (
      <Heading key={tag} styleAs={tag}>
        h1 Heading
      </Heading>
    ))}
  </Box>
);
