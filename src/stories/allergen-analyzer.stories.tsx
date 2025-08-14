import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import AllergenAnalyzer from '@/features/analyzer/components/allergen-analyzer';

const meta = {
  title: 'Analyzer/AllergenAnalyzer',
  component: AllergenAnalyzer,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof AllergenAnalyzer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
  args: {},
};

export const WithSample: Story = {
  args: {},
  render: (args) => (
    <div style={{ maxWidth: 900 }}>
      <AllergenAnalyzer {...args} />
    </div>
  ),
};
