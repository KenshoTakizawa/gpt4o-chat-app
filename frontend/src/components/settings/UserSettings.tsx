import React, { useState } from 'react';
import { X, Save, User } from 'lucide-react';
import clsx from 'clsx';

interface UserSettingsProps {
  isOpen: boolean;
  onClose: () => void;
}

const UserSettings: React.FC<UserSettingsProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    interests: '',
    personality: '',
    preferences: {
      language: 'ja',
      timezone: 'Asia/Tokyo',
    },
    conversationStyle: {
      formality: 'casual' as 'formal' | 'casual',
      responseLength: 'moderate' as 'brief' | 'moderate' | 'detailed',
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: 保存処理
    console.log('Saving user settings:', formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-chat-sidebar rounded-lg max-w-2xl w-full max-h-[90vh] overflow-hidden">
        {/* ヘッダー */}
        <div className="flex items-center justify-between p-6 border-b border-chat-border">
          <div className="flex items-center gap-3">
            <User size={24} />
            <h2 className="text-xl font-semibold">ユーザー設定</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-chat-hover rounded-md transition-colors"
            aria-label="Close settings"
          >
            <X size={20} />
          </button>
        </div>

        {/* フォーム */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto max-h-[calc(90vh-140px)] custom-scrollbar">
          {/* 基本情報 */}
          <div className="mb-6">
            <h3 className="text-lg font-medium mb-4">基本情報</h3>
            <div className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  名前
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 bg-chat-hover border border-chat-border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="あなたの名前"
                />
              </div>
            </div>
          </div>

          {/* 興味・関心事 */}
          <div className="mb-6">
            <h3 className="text-lg font-medium mb-4">興味・関心事</h3>
            <textarea
              value={formData.interests}
              onChange={(e) => setFormData({ ...formData, interests: e.target.value })}
              className="w-full px-3 py-2 bg-chat-hover border border-chat-border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
              placeholder="プログラミング、読書、旅行など..."
            />
          </div>

          {/* 性格・特徴 */}
          <div className="mb-6">
            <h3 className="text-lg font-medium mb-4">性格・特徴</h3>
            <textarea
              value={formData.personality}
              onChange={(e) => setFormData({ ...formData, personality: e.target.value })}
              className="w-full px-3 py-2 bg-chat-hover border border-chat-border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
              placeholder="好奇心旺盛、論理的思考が得意など..."
            />
          </div>

          {/* 会話スタイル */}
          <div className="mb-6">
            <h3 className="text-lg font-medium mb-4">会話スタイル</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  話し方
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="formality"
                      value="formal"
                      checked={formData.conversationStyle.formality === 'formal'}
                      onChange={(e) => setFormData({
                        ...formData,
                        conversationStyle: { ...formData.conversationStyle, formality: e.target.value as 'formal' | 'casual' }
                      })}
                      className="mr-2"
                    />
                    敬語
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="formality"
                      value="casual"
                      checked={formData.conversationStyle.formality === 'casual'}
                      onChange={(e) => setFormData({
                        ...formData,
                        conversationStyle: { ...formData.conversationStyle, formality: e.target.value as 'formal' | 'casual' }
                      })}
                      className="mr-2"
                    />
                    タメ口
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  返答の詳しさ
                </label>
                <select
                  value={formData.conversationStyle.responseLength}
                  onChange={(e) => setFormData({
                    ...formData,
                    conversationStyle: { ...formData.conversationStyle, responseLength: e.target.value as 'brief' | 'moderate' | 'detailed' }
                  })}
                  className="w-full px-3 py-2 bg-chat-hover border border-chat-border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="brief">簡潔</option>
                  <option value="moderate">標準</option>
                  <option value="detailed">詳細</option>
                </select>
              </div>
            </div>
          </div>

          {/* 言語設定 */}
          <div className="mb-6">
            <h3 className="text-lg font-medium mb-4">言語設定</h3>
            <div className="space-y-4">
              <div>
                <label htmlFor="language" className="block text-sm font-medium mb-2">
                  言語
                </label>
                <select
                  id="language"
                  value={formData.preferences.language}
                  onChange={(e) => setFormData({
                    ...formData,
                    preferences: { ...formData.preferences, language: e.target.value }
                  })}
                  className="w-full px-3 py-2 bg-chat-hover border border-chat-border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="ja">日本語</option>
                  <option value="en">English</option>
                </select>
              </div>
            </div>
          </div>

          {/* ボタン */}
          <div className="flex justify-end gap-3 pt-4 border-t border-chat-border">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-chat-hover hover:bg-opacity-80 rounded-md transition-colors"
            >
              キャンセル
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors flex items-center gap-2"
            >
              <Save size={16} />
              保存
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserSettings;
