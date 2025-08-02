import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

import { type MenuItem } from '../types/sidebarMenu.ts';

type SidebarMenuProps = {
  isOpen: boolean;
  onClose: () => void;
  menu: MenuItem[];
};

export const SidebarMenu = ({ isOpen, onClose, menu }: SidebarMenuProps) => {
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});

  const toggleExpand = (label: string) => {
    setExpandedItems((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className='bg-opacity-50 fixed inset-0 z-40 bg-black'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Sidebar */}
          <motion.div
            className='fixed top-0 right-0 z-50 h-full w-80 overflow-y-auto bg-white p-4 shadow-lg'
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <h2 className='mb-4 text-xl font-semibold'>Menu</h2>
            <ul className='space-y-2'>
              {menu.map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => item.children && toggleExpand(item.label)}
                    className='flex w-full items-center justify-between rounded px-2 py-1 text-left hover:bg-gray-100'
                  >
                    {item.label}
                    {item.children &&
                      (expandedItems[item.label] ? (
                        <ChevronUp size={16} />
                      ) : (
                        <ChevronDown size={16} />
                      ))}
                  </button>

                  {item.children && expandedItems[item.label] && (
                    <ul className='mt-1 ml-4 space-y-1'>
                      {item.children.map((sub) => (
                        <li key={sub.label} className='rounded px-2 py-1 hover:bg-gray-100'>
                          {sub.label}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
