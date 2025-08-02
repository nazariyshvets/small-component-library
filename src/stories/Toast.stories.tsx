import type { Meta, StoryObj, Decorator } from '@storybook/react-vite';

import { ToastProvider } from '../contexts/toast/ToastProvider.tsx';
import { useToast } from '../contexts/toast/useToast.ts';
import { type ToastConfig } from '../types/toast.ts';

const meta: Meta = {
  title: 'Components/Toast',
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj;

const ToastDemo = ({ type, duration, closable }: ToastConfig) => {
  const { showToast } = useToast();

  return (
    <div className='p-4'>
      <button
        onClick={() => showToast(`This is a ${type} toast!`, { type, duration, closable })}
        className='rounded bg-blue-500 px-4 py-2 text-white'
      >
        Show {type} Toast
      </button>
    </div>
  );
};

// Wrap each story in the ToastProvider
const WithProvider: Decorator = (StoryFn) => (
  <ToastProvider>
    <StoryFn />
  </ToastProvider>
);

export const Default: Story = {
  render: (args) => <ToastDemo {...args} />,
  decorators: [WithProvider],
  args: {
    type: 'default',
    duration: 3000,
    closable: false,
  },
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['default', 'success', 'error', 'info'],
    },
    duration: {
      control: { type: 'number' },
    },
    closable: {
      control: { type: 'boolean' },
    },
  },
};

export const ClosableSuccess: Story = {
  render: () => (
    <ToastProvider>
      <ToastDemo type='success' duration={5000} closable />
    </ToastProvider>
  ),
};
