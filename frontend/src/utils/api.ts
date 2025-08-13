import axios, { AxiosError } from 'axios';

// APIクライアントの作成
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// リクエストインターセプター
apiClient.interceptors.request.use(
  (config) => {
    // APIキーをヘッダーに追加（必要に応じて）
    const apiKey = localStorage.getItem('openai_api_key');
    if (apiKey) {
      config.headers['X-API-Key'] = apiKey;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// レスポンスインターセプター
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error: AxiosError) => {
    // エラーハンドリング
    if (error.response) {
      // サーバーからのエラーレスポンス
      switch (error.response.status) {
        case 401:
          // 認証エラー
          console.error('Authentication error');
          break;
        case 429:
          // レート制限
          console.error('Rate limit exceeded');
          break;
        case 500:
          // サーバーエラー
          console.error('Server error');
          break;
      }
    } else if (error.request) {
      // ネットワークエラー
      console.error('Network error');
    }
    return Promise.reject(error);
  }
);

// API関数
export const chatAPI = {
  // メッセージ送信
  sendMessage: async (conversationId: string, message: string) => {
    const response = await apiClient.post('/chat/messages', {
      conversationId,
      message,
    });
    return response.data;
  },

  // 会話一覧取得
  getConversations: async () => {
    const response = await apiClient.get('/chat/conversations');
    return response.data;
  },

  // 会話詳細取得
  getConversation: async (conversationId: string) => {
    const response = await apiClient.get(`/chat/conversations/${conversationId}`);
    return response.data;
  },

  // 新規会話作成
  createConversation: async (title?: string) => {
    const response = await apiClient.post('/chat/conversations', { title });
    return response.data;
  },

  // 会話削除
  deleteConversation: async (conversationId: string) => {
    const response = await apiClient.delete(`/chat/conversations/${conversationId}`);
    return response.data;
  },

  // ユーザー設定取得
  getUserSettings: async () => {
    const response = await apiClient.get('/user/settings');
    return response.data;
  },

  // ユーザー設定更新
  updateUserSettings: async (settings: any) => {
    const response = await apiClient.put('/user/settings', settings);
    return response.data;
  },

  // 会話エクスポート
  exportConversations: async (format: 'json' | 'markdown') => {
    const response = await apiClient.get('/chat/export', {
      params: { format },
      responseType: 'blob',
    });
    return response.data;
  },
};

// エラーハンドリングユーティリティ
export const handleAPIError = (error: any): string => {
  if (axios.isAxiosError(error)) {
    if (error.response) {
      // サーバーからのエラーメッセージ
      const message = error.response.data?.message || error.response.data?.error;
      if (message) return message;

      // ステータスコードに基づくメッセージ
      switch (error.response.status) {
        case 400:
          return '不正なリクエストです。';
        case 401:
          return '認証が必要です。APIキーを確認してください。';
        case 403:
          return 'アクセスが拒否されました。';
        case 404:
          return 'リソースが見つかりません。';
        case 429:
          return 'リクエストが多すぎます。しばらく待ってから再試行してください。';
        case 500:
          return 'サーバーエラーが発生しました。';
        default:
          return `エラーが発生しました。(${error.response.status})`;
      }
    } else if (error.request) {
      return 'ネットワークエラーが発生しました。接続を確認してください。';
    }
  }
  return 'エラーが発生しました。';
};

export default apiClient;
