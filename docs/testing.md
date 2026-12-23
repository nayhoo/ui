<!-- https://vitest.dev/guide/browser/component-testing -->

1. Critical User Paths → Always test these
2. Error Handling → Test failure scenarios
3. Edge Cases → Empty data, extreme values
4. Accessibility → Screen readers, keyboard nav
5. Performance → Large datasets, animations

Storybook play tests -> `src/stories/*.stories.tsx`

```ts
import { expect, userEvent, within } from "storybook/test";

export const Sandbox: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    await userEvent.click(button);
    await expect(button).toBeEnabled();
  },
};
```

Run Storybook stories as Vitest browser tests with:

```bash
pnpm --filter @nayhoo/ui test
pnpm --filter @nayhoo/ui test:coverage
```
