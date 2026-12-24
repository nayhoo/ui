import { Avatar } from "@/components/avatar";
import { Badge } from "@/components/badge";
import { Box } from "@/components/box";
import { Text } from "@/components/text";
import nintenPNG from "@/stories/static/ninten.png";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

const parentStyle = {
  outline: "1px solid #036cdb",
};

const meta = {
  title: "Components/Box",
  component: Box,
  args: {
    style: {
      ...parentStyle,
      minHeight: "200px",
      minWidth: "200px",
    },
  },
  play: async ({ canvasElement }) => {
    const box = canvasElement.querySelector("div");
    await expect(box).toBeInTheDocument();
  },
} satisfies Meta<typeof Box>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {};

const childStyle = {
  outline: "1px solid #cc2643",
};

const Children = () => (
  <>
    <Box style={childStyle}>
      <Avatar alt="ninten" fallback="DH" src={nintenPNG} />
    </Box>
    <Box style={childStyle}>
      <Text>Douglas Halloway</Text>
    </Box>
    <Box display="flex" style={childStyle}>
      <Badge>VIP</Badge>
    </Box>
  </>
);

/** For layout first design, want control over whitespace.  */
export const Grid = () => {
  return (
    <Box align="center" columns="3" display="grid" gap="2" style={parentStyle}>
      <Children />
    </Box>
  );
};

/** For content first design, aligning items in a row or column, simple layouts. */
export const Flex = () => {
  return (
    <Box align="center" display="flex" gap="2" style={parentStyle}>
      <Children />
    </Box>
  );
};
