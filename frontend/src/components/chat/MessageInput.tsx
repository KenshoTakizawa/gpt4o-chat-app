import React, { useState, useRef, KeyboardEvent } from 'react';
import { Send, Paperclip } from 'lucide-react';
import clsx from 'clsx';

interface MessageInputProps {
  onSendMessage: (message: string) => void;
  disabled?: boolean;
}

const MessageInput: React.FC<MessageInputProps> = ({ onSendMessage, disabled }) => {
  const [message, setMessage] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = () => {
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage('');
      // テキストエリアの高さをリセット
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
    // テキストエリアの高さを自動調整
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  };

  const characterCount = message.length;
  const maxCharacters = 4000;

  return (
    <div className="border-t border-chat-border bg-chat-bg">
      <div className="max-w-4xl mx-auto p-4">
        <div className="relative">
          <textarea
            ref={textareaRef}
            value={message}
            onChange={handleTextareaChange}
            onKeyDown={handleKeyDown}
            placeholder="メッセージを入力..."
            disabled={disabled}
            className={clsx(
              'w-full resize-none rounded-lg bg-chat-hover border border-chat-border',
              'px-4 py-3 pr-12 text-chat-text placeholder-chat-text-secondary',
              'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              'min-h-[52px] max-h-[200px] custom-scrollbar'
            )}
            rows={1}
          />
          
          {/* 送信ボタン */}
          <button
            onClick={handleSubmit}
            disabled={!message.trim() || disabled}
            className={clsx(
              'absolute right-2 bottom-2 p-2 rounded-md transition-all',
              message.trim() && !disabled
                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                : 'bg-chat-hover text-chat-text-secondary cursor-not-allowed'
            )}
            aria-label="Send message"
          >
            <Send size={18} />
          </button>
        </div>
        
        {/* 文字数カウンター */}
        <div className="flex items-center justify-between mt-2 text-xs text-chat-text-secondary">
          <div className="flex items-center gap-2">
            <button
              className="p-1 hover:bg-chat-hover rounded transition-colors"
              aria-label="Attach file"
              disabled={disabled}
            >
              <Paperclip size={16} />
            </button>
            <span>Shift + Enter で改行</span>
          </div>
          <span className={clsx(
            characterCount > maxCharacters * 0.9 && 'text-orange-500',
            characterCount >= maxCharacters && 'text-red-500'
          )}>
            {characterCount} / {maxCharacters}
          </span>
        </div>
      </div>
    </div>
  );
};

export default MessageInput;
