export interface MessageType {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
}

export interface ConversationType {
  id: string;
  title: string;
  messages: MessageType[];
  createdAt: Date;
  updatedAt: Date;
}

export interface UserType {
  id: string;
  name: string;
  preferences?: {
    language?: string;
    timezone?: string;
  };
  conversationStyle?: {
    formality?: 'formal' | 'casual';
    responseLength?: 'brief' | 'moderate' | 'detailed';
  };
}
