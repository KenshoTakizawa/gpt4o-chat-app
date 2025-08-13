import React from 'react';
import { User, Bot } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { MessageType } from '@/types/chat';
import clsx from 'clsx';

interface MessageProps {
  message: MessageType;
  isLoading?: boolean;
}

const Message: React.FC<MessageProps> = ({ message, isLoading }) => {
  const isUser = message.role === 'user';

  return (
    <div
      className={clsx(
        'group px-4 py-6 hover:bg-opacity-50 transition-colors',
        isUser ? 'bg-chat-user' : 'bg-chat-assistant'
      )}
    >
      <div className="max-w-3xl mx-auto flex gap-4">
        {/* アイコン */}
        <div className="flex-shrink-0">
          <div
            className={clsx(
              'w-8 h-8 rounded-sm flex items-center justify-center',
              isUser ? 'bg-purple-600' : 'bg-green-600'
            )}
          >
            {isUser ? <User size={20} /> : <Bot size={20} />}
          </div>
        </div>

        {/* メッセージ内容 */}
        <div className="flex-1 overflow-hidden">
          <div className="font-semibold mb-1">
            {isUser ? 'You' : 'GPT-4o'}
          </div>
          
          {isLoading ? (
            <div className="flex items-center gap-1">
              <span className="inline-block w-2 h-2 bg-chat-text rounded-full animate-typing"></span>
              <span className="inline-block w-2 h-2 bg-chat-text rounded-full animate-typing" style={{ animationDelay: '0.2s' }}></span>
              <span className="inline-block w-2 h-2 bg-chat-text rounded-full animate-typing" style={{ animationDelay: '0.4s' }}></span>
            </div>
          ) : (
            <div className="markdown-body">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  code({ className, children, ...props }: any) {
                    const match = /language-(\w+)/.exec(className || '');
                    const inline = !match;
                    return !inline ? (
                      <SyntaxHighlighter
                        style={vscDarkPlus as any}
                        language={match[1]}
                        PreTag="div"
                      >
                        {String(children).replace(/\n$/, '')}
                      </SyntaxHighlighter>
                    ) : (
                      <code className={className} {...props}>
                        {children}
                      </code>
                    );
                  },
                }}
              >
                {message.content}
              </ReactMarkdown>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Message;
