import { useState } from 'react';
import type { Meta, StoryFn } from '@storybook/react-vite';

import { SidebarMenu } from '../components/SidebarMenu.tsx';
import { type MenuItem } from '../types/sidebarMenu.ts';

export default {
  title: 'Components/SidebarMenu',
  component: SidebarMenu,
} as Meta<typeof SidebarMenu>;

const oneLevelMenu: MenuItem[] = [{ label: 'Home' }, { label: 'About' }, { label: 'Contact' }];

const twoLevelMenu: MenuItem[] = [
  {
    label: 'Dashboard',
  },
  {
    label: 'Projects',
    children: [{ label: 'Personal' }, { label: 'Work' }],
  },
  {
    label: 'Settings',
    children: [{ label: 'Profile' }, { label: 'Account' }],
  },
];

// Wrapper to control open/close in Storybook
const Template: StoryFn<typeof SidebarMenu> = (args) => {
  const [open, setOpen] = useState(true);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className='mb-2 rounded bg-blue-600 px-4 py-2 text-white'
      >
        Open Sidebar
      </button>
      <SidebarMenu {...args} isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
};

export const OneLevelMenu = Template.bind({});
OneLevelMenu.args = {
  menu: oneLevelMenu,
};

export const TwoLevelMenu = Template.bind({});
TwoLevelMenu.args = {
  menu: twoLevelMenu,
};

export const InitiallyClosed: StoryFn<typeof SidebarMenu> = (args) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className='mb-2 rounded bg-green-600 px-4 py-2 text-white'
      >
        Open Sidebar
      </button>
      <SidebarMenu {...args} isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
};
InitiallyClosed.args = {
  menu: twoLevelMenu,
};
InitiallyClosed.storyName = 'Initially Closed';
