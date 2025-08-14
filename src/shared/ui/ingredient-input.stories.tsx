import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { IngredientInput } from './ingredient-input';

const meta: Meta<typeof IngredientInput> = {
  title: 'UI/IngredientInput',
  component: IngredientInput,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    value: { control: 'text' },
    isAnalyzing: { control: 'boolean' },
  },
  args: {
    onChange: fn(),
    onAnalyze: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    value: '',
    isAnalyzing: false,
  },
};

export const WithText: Story = {
  args: {
    value: '麵粉、水、酵母、大豆油、花生粉',
    isAnalyzing: false,
  },
};

export const Analyzing: Story = {
  args: {
    value: '麵粉、水、酵母、大豆油、花生粉',
    isAnalyzing: true,
  },
};
