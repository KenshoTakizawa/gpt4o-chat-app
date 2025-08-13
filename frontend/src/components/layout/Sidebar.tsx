import React from 'react';
import { X, Plus, MessageSquare, Trash2 } from 'lucide-react';
import clsx from 'clsx';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  // ダミーの会話履歴データ
  const conversations = [
    { id: '1', title: 'React開発について', date: '2024-01-13' },
    { id: '2', title: 'TypeScriptの型定義', date: '2024-01-12' },
    { id: '3', title: 'AIチャットアプリの設計', date: '2024-01-11' },
  ];

  return (
    <>
      {/* モバイル用オーバーレイ */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* サイドバー */}
      <aside
        className={clsx(
          'fixed md:relative z-50 h-full bg-chat-sidebar transition-transform duration-300',
          'w-64 flex flex-col',
          {
            'translate-x-0': isOpen,
            '-translate-x-full md:translate-x-0': !isOpen,
          }
        )}
      >
        {/* サイドバーヘッダー */}
        <div className="p-4 border-b border-chat-border">
          <div className="flex items-center justify-between">
            <button
              className="flex items-center gap-2 w-full px-3 py-2 bg-chat-hover hover:bg-opacity-80 rounded-md transition-colors"
              aria-label="New chat"
            >
              <Plus size={20} />
              <span>新しいチャット</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-chat-hover rounded-md transition-colors md:hidden"
              aria-label="Close sidebar"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* 会話履歴 */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-2">
          <div className="space-y-1">
            {conversations.map((conversation) => (
              <div
                key={conversation.id}
                className="group flex items-center gap-2 px-3 py-2 hover:bg-chat-hover rounded-md cursor-pointer transition-colors"
              >
                <MessageSquare size={16} className="flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">{conversation.title}</p>
                  <p className="text-xs text-chat-text-secondary">
                    {conversation.date}
                  </p>
                </div>
                <button
                  className="opacity-0 group-hover:opacity-100 p-1 hover:bg-chat-bg rounded transition-all"
                  aria-label="Delete conversation"
                  onClick={(e) => {
                    e.stopPropagation();
                    // TODO: 削除処理
                  }}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* サイドバーフッター */}
        <div className="p-4 border-t border-chat-border">
          <div className="text-xs text-chat-text-secondary text-center">
            GPT-4o Chat App v1.0.0
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
