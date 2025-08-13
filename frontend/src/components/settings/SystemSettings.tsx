import React, { useState } from 'react';
import { X, Download, Settings as SettingsIcon, Key, Moon, Sun } from 'lucide-react';

interface SystemSettingsProps {
  isOpen: boolean;
  onClose: () => void;
}

const SystemSettings: React.FC<SystemSettingsProps> = ({ isOpen, onClose }) => {
  const [apiKey, setApiKey] = useState('');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [exportFormat, setExportFormat] = useState<'json' | 'markdown'>('json');

  const handleExport = () => {
    // TODO: エクスポート処理
    console.log('Exporting conversations in format:', exportFormat);
  };

  const handleSaveApiKey = () => {
    // TODO: APIキー保存処理
    console.log('Saving API key');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-chat-sidebar rounded-lg max-w-2xl w-full max-h-[90vh] overflow-hidden">
        {/* ヘッダー */}
        <div className="flex items-center justify-between p-6 border-b border-chat-border">
          <div className="flex items-center gap-3">
            <SettingsIcon size={24} />
            <h2 className="text-xl font-semibold">システム設定</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-chat-hover rounded-md transition-colors"
            aria-label="Close settings"
          >
            <X size={20} />
          </button>
        </div>

        {/* 設定内容 */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)] custom-scrollbar">
          {/* APIキー設定 */}
          <div className="mb-8">
            <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
              <Key size={20} />
              APIキー設定
            </h3>
            <div className="space-y-4">
              <div>
                <label htmlFor="apiKey" className="block text-sm font-medium mb-2">
                  OpenAI APIキー
                </label>
                <div className="flex gap-2">
                  <input
                    type="password"
                    id="apiKey"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    className="flex-1 px-3 py-2 bg-chat-hover border border-chat-border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="sk-..."
                  />
                  <button
                    onClick={handleSaveApiKey}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors"
                  >
                    保存
                  </button>
                </div>
                <p className="text-xs text-chat-text-secondary mt-2">
                  APIキーは暗号化されてローカルに保存されます
                </p>
              </div>
            </div>
          </div>

          {/* テーマ設定 */}
          <div className="mb-8">
            <h3 className="text-lg font-medium mb-4">テーマ設定</h3>
            <div className="flex gap-4">
              <button
                onClick={() => setTheme('dark')}
                className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
                  theme === 'dark'
                    ? 'bg-blue-600 text-white'
                    : 'bg-chat-hover hover:bg-opacity-80'
                }`}
              >
                <Moon size={16} />
                ダークモード
              </button>
              <button
                onClick={() => setTheme('light')}
                className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
                  theme === 'light'
                    ? 'bg-blue-600 text-white'
                    : 'bg-chat-hover hover:bg-opacity-80'
                }`}
              >
                <Sun size={16} />
                ライトモード
              </button>
            </div>
          </div>

          {/* エクスポート設定 */}
          <div className="mb-8">
            <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
              <Download size={20} />
              会話エクスポート
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  エクスポート形式
                </label>
                <select
                  value={exportFormat}
                  onChange={(e) => setExportFormat(e.target.value as 'json' | 'markdown')}
                  className="w-full px-3 py-2 bg-chat-hover border border-chat-border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="json">JSON形式</option>
                  <option value="markdown">Markdown形式</option>
                </select>
              </div>
              <button
                onClick={handleExport}
                className="w-full px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md transition-colors flex items-center justify-center gap-2"
              >
                <Download size={16} />
                会話をエクスポート
              </button>
            </div>
          </div>

          {/* その他の設定 */}
          <div className="mb-8">
            <h3 className="text-lg font-medium mb-4">その他の設定</h3>
            <div className="space-y-4">
              <label className="flex items-center justify-between p-3 bg-chat-hover rounded-md cursor-pointer hover:bg-opacity-80 transition-colors">
                <span className="text-sm">自動スクロール</span>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 text-blue-600 bg-chat-hover border-chat-border rounded focus:ring-blue-500"
                />
              </label>
              <label className="flex items-center justify-between p-3 bg-chat-hover rounded-md cursor-pointer hover:bg-opacity-80 transition-colors">
                <span className="text-sm">送信時にサウンドを再生</span>
                <input
                  type="checkbox"
                  className="w-4 h-4 text-blue-600 bg-chat-hover border-chat-border rounded focus:ring-blue-500"
                />
              </label>
              <label className="flex items-center justify-between p-3 bg-chat-hover rounded-md cursor-pointer hover:bg-opacity-80 transition-colors">
                <span className="text-sm">コードのシンタックスハイライト</span>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 text-blue-600 bg-chat-hover border-chat-border rounded focus:ring-blue-500"
                />
              </label>
            </div>
          </div>

          {/* バージョン情報 */}
          <div className="pt-4 border-t border-chat-border">
            <div className="text-xs text-chat-text-secondary">
              <p>GPT-4o Chat App v1.0.0</p>
              <p>© 2024 All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemSettings;
