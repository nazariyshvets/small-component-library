import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Input, type InputProps } from '../components/Input.tsx';

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['text', 'password', 'number'],
    },
    clearable: {
      control: 'boolean',
    },
    placeholder: {
      control: 'text',
    },
  },
};
export default meta;

type Story = StoryObj<typeof Input>;

// Utility wrapper for controlled input state
const Template = (args: InputProps) => {
  const [value, setValue] = useState('');
  return <Input {...args} value={value} onChange={setValue} />;
};

export const Text: Story = {
  render: Template,
  args: {
    type: 'text',
    placeholder: 'Enter text',
    clearable: true,
  },
};

export const Password: Story = {
  render: Template,
  args: {
    type: 'password',
    placeholder: 'Enter password',
    clearable: true,
  },
};

export const Number: Story = {
  render: Template,
  args: {
    type: 'number',
    placeholder: 'Enter number',
    clearable: false,
  },
};
