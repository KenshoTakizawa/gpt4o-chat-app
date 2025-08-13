import React from 'react';
import { Menu, Settings, Plus } from 'lucide-react';

interface HeaderProps {
  onToggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ onToggleSidebar }) => {
  return (
    <header className="flex items-center justify-between px-4 py-3 border-b border-chat-border">
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="p-2 hover:bg-chat-hover rounded-md transition-colors md:hidden"
          aria-label="Toggle sidebar"
        >
          <Menu size={20} />
        </button>
        <h1 className="text-lg font-semibold">GPT-4o Chat</h1>
      </div>
      
      <div className="flex items-center gap-2">
        <button
          className="p-2 hover:bg-chat-hover rounded-md transition-colors"
          aria-label="New chat"
        >
          <Plus size={20} />
        </button>
        <button
          className="p-2 hover:bg-chat-hover rounded-md transition-colors"
          aria-label="Settings"
        >
          <Settings size={20} />
        </button>
      </div>
    </header>
  );
};

export default Header;
