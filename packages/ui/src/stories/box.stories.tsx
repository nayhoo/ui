import { Box } from "@/components/box";
import { Text } from "@/components/text";
import type { Meta, StoryObj } from "@storybook/react-vite";

const parentStyle = {
  outline: "1px solid #0000ff",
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
} satisfies Meta<typeof Box>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sandbox: Story = {};

const childStyle = {
  outline: "1px solid #ff0000",
};

/** For layout first design, want control over whitespace.  */
export const Grid = () => {
  return (
    <Box columns="3" display="grid" gap="2" style={parentStyle}>
      <Box style={childStyle}>
        <Text>Wrecker</Text>
      </Box>
      <Box style={childStyle}>
        <Text>Yumyucker</Text>
      </Box>
      <Box style={childStyle}>
        <Text>The Fawn</Text>
      </Box>
    </Box>
  );
};

/** For content first design, aligning items in a row or column, simple layouts. */
export const Flex = () => {
  return (
    <Box display="flex" gap="2" style={parentStyle}>
      <Box style={childStyle}>
        <Text>Wrecker</Text>
      </Box>
      <Box style={childStyle}>
        <Text>Yumyucker</Text>
      </Box>
      <Box style={childStyle}>
        <Text>The Fawn</Text>
      </Box>
    </Box>
  );
};
