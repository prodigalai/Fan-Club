import { create } from 'zustand';

export interface Comment {
  id: string;
  userId: string;
  username: string;
  avatar: string;
  text: string;
  timestamp: Date;
}

export interface Post {
  id: string;
  userId: string;
  username: string;
  avatar: string;
  timestamp: Date;
  content: string;
  likes: number;
  liked: boolean;
  comments: Comment[];
  commentCount: number;
  isLocked?: boolean;
  price?: string;
}

// ... existing code ...

const mockPosts: Post[] = [
  {
    id: '1',
    userId: 'user1',
    username: 'Alex Chen',
    avatar: '/creator-1.jpg',
    timestamp: new Date(Date.now() - 3600000),
    content: 'Just finished an amazing photoshoot! Check out the new gallery on my profile.',
    likes: 245,
    liked: false,
    comments: [
      {
        id: 'c1',
        userId: 'user2',
        username: 'Jordan Lee',
        avatar: '/creator-2.jpg',
        text: 'Amazing work! Love the composition.',
        timestamp: new Date(Date.now() - 1800000),
      },
    ],
    commentCount: 12,
  },
  {
    id: '2',
    userId: 'user2',
    username: 'Jordan Lee',
    avatar: '/creator-2.jpg',
    timestamp: new Date(Date.now() - 7200000),
    content: 'New beat dropped! Link in bio. This one is fire 🔥. Pay to unlock the full high-quality music video!',
    likes: 189,
    liked: false,
    comments: [],
    commentCount: 8,
    isLocked: true,
    price: '15.00',
  },
  {
    id: '3',
    userId: 'user3',
    username: 'Maya Patel',
    avatar: '/creator-3.jpg',
    timestamp: new Date(Date.now() - 10800000),
    content: 'Streaming live in 2 hours! Come hang out with the community.',
    likes: 356,
    liked: false,
    comments: [],
    commentCount: 24,
  },
];

export interface Notification {
  id: string;
  type: 'like' | 'comment' | 'tip';
  username: string;
  avatar: string;
  message: string;
  timestamp: Date;
  read: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: Date;
}

export interface Chat {
  id: string;
  userId: string;
  username: string;
  avatar: string;
  lastMessage: string;
  lastMessageTime: Date;
  unread: boolean;
  messages: Message[];
}

interface Store {
  posts: Post[];
  notifications: Notification[];
  chats: Chat[];
  walletBalance: number;
  addPost: (content: string) => void;
  toggleLike: (postId: string) => void;
  addComment: (postId: string, text: string) => void;
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp'>) => void;
  markNotificationAsRead: (notificationId: string) => void;
  sendMessage: (chatId: string, text: string) => void;
  addTip: (amount: number) => void;
  getUnreadNotifications: () => number;
}


const mockChats: Chat[] = [
  {
    id: 'chat1',
    userId: 'user1',
    username: 'Alex Chen',
    avatar: '/creator-1.jpg',
    lastMessage: 'That photo shoot was incredible!',
    lastMessageTime: new Date(Date.now() - 300000),
    unread: true,
    messages: [
      {
        id: 'm1',
        senderId: 'user1',
        text: 'Hey! How are you?',
        timestamp: new Date(Date.now() - 3600000),
      },
      {
        id: 'm2',
        senderId: 'current',
        text: 'Good! Just working on new content.',
        timestamp: new Date(Date.now() - 1800000),
      },
      {
        id: 'm3',
        senderId: 'user1',
        text: 'That photo shoot was incredible!',
        timestamp: new Date(Date.now() - 300000),
      },
    ],
  },
  {
    id: 'chat2',
    userId: 'user2',
    username: 'Jordan Lee',
    avatar: '/creator-2.jpg',
    lastMessage: 'Love the new direction!',
    lastMessageTime: new Date(Date.now() - 1200000),
    unread: false,
    messages: [
      {
        id: 'm4',
        senderId: 'user2',
        text: 'What do you think of the new beat?',
        timestamp: new Date(Date.now() - 2400000),
      },
      {
        id: 'm5',
        senderId: 'current',
        text: 'It goes hard! Really digging it.',
        timestamp: new Date(Date.now() - 1200000),
      },
    ],
  },
];

export const useStore = create<Store>((set, get) => ({
  posts: mockPosts,
  notifications: [
    {
      id: 'n1',
      type: 'like',
      username: 'Alex Chen',
      avatar: '/creator-1.jpg',
      message: 'liked your post',
      timestamp: new Date(Date.now() - 3600000),
      read: false,
    },
    {
      id: 'n2',
      type: 'comment',
      username: 'Jordan Lee',
      avatar: '/creator-2.jpg',
      message: 'commented: "Amazing work! Love the composition."',
      timestamp: new Date(Date.now() - 1800000),
      read: false,
    },
    {
      id: 'n3',
      type: 'tip',
      username: 'Maya Patel',
      avatar: '/creator-3.jpg',
      message: 'sent you a $50 tip',
      timestamp: new Date(Date.now() - 7200000),
      read: true,
    },
    {
      id: 'n4',
      type: 'like',
      username: 'Sam Wilson',
      avatar: '/creator-4.jpg',
      message: 'liked your post',
      timestamp: new Date(Date.now() - 86400000),
      read: true,
    },
  ],
  chats: mockChats,
  walletBalance: 1250.50,

  addPost: (content: string) =>
    set((state) => ({
      posts: [
        {
          id: Date.now().toString(),
          userId: 'current',
          username: 'John Doe',
          avatar: '/placeholder-user.jpg',
          timestamp: new Date(),
          content,
          likes: 0,
          liked: false,
          comments: [],
          commentCount: 0,
        },
        ...state.posts,
      ],
    })),

  toggleLike: (postId: string) =>
    set((state) => ({
      posts: state.posts.map((post) =>
        post.id === postId
          ? {
            ...post,
            liked: !post.liked,
            likes: post.liked ? post.likes - 1 : post.likes + 1,
          }
          : post
      ),
    })),

  addComment: (postId: string, text: string) =>
    set((state) => ({
      posts: state.posts.map((post) =>
        post.id === postId
          ? {
            ...post,
            comments: [
              ...post.comments,
              {
                id: Date.now().toString(),
                userId: 'current',
                username: 'John Doe',
                avatar: '/placeholder-user.jpg',
                text,
                timestamp: new Date(),
              },
            ],
            commentCount: post.commentCount + 1,
          }
          : post
      ),
    })),

  addNotification: (notification: Omit<Notification, 'id' | 'timestamp'>) =>
    set((state) => ({
      notifications: [
        {
          ...notification,
          id: Date.now().toString(),
          timestamp: new Date(),
        },
        ...state.notifications,
      ],
    })),

  markNotificationAsRead: (notificationId: string) =>
    set((state) => ({
      notifications: state.notifications.map((notif) =>
        notif.id === notificationId ? { ...notif, read: true } : notif
      ),
    })),

  sendMessage: (chatId: string, text: string) =>
    set((state) => ({
      chats: state.chats.map((chat) =>
        chat.id === chatId
          ? {
            ...chat,
            lastMessage: text,
            lastMessageTime: new Date(),
            messages: [
              ...chat.messages,
              {
                id: Date.now().toString(),
                senderId: 'current',
                text,
                timestamp: new Date(),
              },
            ],
          }
          : chat
      ),
    })),

  addTip: (amount: number) =>
    set((state) => ({
      walletBalance: state.walletBalance + amount,
    })),

  getUnreadNotifications: () => {
    const state = get();
    return state.notifications.filter((n) => !n.read).length;
  },
}));
