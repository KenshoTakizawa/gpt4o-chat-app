import React, { useState, useCallback } from 'react';
import MessageList from '@/components/chat/MessageList';
import MessageInput from '@/components/chat/MessageInput';
import ErrorNotification, { NotificationType } from '@/components/common/ErrorNotification';
import { MessageType } from '@/types/chat';
import { chatAPI, handleAPIError } from '@/utils/api';

const ChatPage: React.FC = () => {
  const [messages, setMessages] = useState<MessageType[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [notification, setNotification] = useState<{
    type: NotificationType;
    message: string;
  } | null>(null);
  const [conversationId] = useState('default-conversation'); // TODO: 動的に管理

  const handleSendMessage = useCallback(async (content: string) => {
    // ユーザーメッセージを追加
    const userMessage: MessageType = {
      id: `user-${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // APIにメッセージを送信
      const response = await chatAPI.sendMessage(conversationId, content);
      
      // アシスタントの応答を追加
      const assistantMessage: MessageType = {
        id: response.id,
        role: 'assistant',
        content: response.content,
        timestamp: new Date(response.timestamp),
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      // エラーハンドリング
      const errorMessage = handleAPIError(error);
      setNotification({
        type: 'error',
        message: errorMessage,
      });
      
      // エラーメッセージを削除（ユーザーメッセージ）
      setMessages((prev) => prev.filter((msg) => msg.id !== userMessage.id));
    } finally {
      setIsLoading(false);
    }
  }, [conversationId]);

  return (
    <div className="flex flex-col h-full">
      {/* メッセージリスト */}
      <MessageList messages={messages} isLoading={isLoading} />
      
      {/* メッセージ入力 */}
      <MessageInput onSendMessage={handleSendMessage} disabled={isLoading} />
      
      {/* 通知 */}
      {notification && (
        <ErrorNotification
          type={notification.type}
          message={notification.message}
          onClose={() => setNotification(null)}
        />
      )}
    </div>
  );
};

export default ChatPage;
