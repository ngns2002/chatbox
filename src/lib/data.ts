export interface Message {
  id: string;
  senderId: string;
  text?: string;
  type: "text" | "image" | "voice" | "video" | "document";
  timestamp: Date;
  status: "sent" | "delivered" | "read";
  imageUrl?: string;
  duration?: number; // for voice messages in seconds
}

export interface Contact {
  id: string;
  name: string;
  avatar: string;
  status: "online" | "offline" | "away";
  lastSeen?: string;
  about?: string;
  phone?: string;
}

export interface Conversation {
  id: string;
  contactId: string;
  messages: Message[];
  unreadCount: number;
  isPinned?: boolean;
  isMuted?: boolean;
  isGroup?: boolean;
  groupName?: string;
  groupMembers?: string[];
}

export const currentUser: Contact = {
  id: "me",
  name: "Nguyễn Văn An",
  avatar: "NV",
  status: "online",
  about: "Đang sử dụng ChatApp",
  phone: "+84 901 234 567",
};

export const contacts: Contact[] = [
  {
    id: "1",
    name: "Trần Thị Bình",
    avatar: "TB",
    status: "online",
    about: "Hãy nhắn tin cho mình! 😊",
    phone: "+84 912 345 678",
  },
  {
    id: "2",
    name: "Lê Văn Cường",
    avatar: "LC",
    status: "online",
    lastSeen: "2 phút trước",
    about: "Bận - Chỉ nhận cuộc gọi khẩn",
    phone: "+84 923 456 789",
  },
  {
    id: "3",
    name: "Phạm Thị Dung",
    avatar: "PD",
    status: "offline",
    lastSeen: "1 giờ trước",
    about: "Sống từng ngày một",
    phone: "+84 934 567 890",
  },
  {
    id: "4",
    name: "Hoàng Văn Đức",
    avatar: "HĐ",
    status: "away",
    lastSeen: "30 phút trước",
    about: "Đang học bài",
    phone: "+84 945 678 901",
  },
  {
    id: "5",
    name: "Ngô Thị Em",
    avatar: "NE",
    status: "online",
    about: "Yêu cuộc sống 🌟",
    phone: "+84 956 789 012",
  },
  {
    id: "6",
    name: "Nhóm Dự Án Alpha",
    avatar: "DA",
    status: "online",
    about: "Nhóm làm việc",
  },
  {
    id: "7",
    name: "Đặng Văn Giang",
    avatar: "DG",
    status: "offline",
    lastSeen: "3 giờ trước",
    about: "Kỹ sư phần mềm",
    phone: "+84 967 890 123",
  },
  {
    id: "8",
    name: "Bùi Thị Hoa",
    avatar: "BH",
    status: "online",
    about: "Thiết kế UI/UX 🎨",
    phone: "+84 978 901 234",
  },
];

export const conversations: Conversation[] = [
  {
    id: "conv1",
    contactId: "1",
    unreadCount: 3,
    isPinned: true,
    messages: [
      {
        id: "m1",
        senderId: "1",
        text: "Chào bạn! Hôm nay có kế hoạch gì không?",
        type: "text",
        timestamp: new Date(Date.now() - 1000 * 60 * 5),
        status: "read",
      },
      {
        id: "m2",
        senderId: "me",
        text: "Chào! Mình đang rảnh, bạn có muốn gặp không?",
        type: "text",
        timestamp: new Date(Date.now() - 1000 * 60 * 4),
        status: "read",
      },
      {
        id: "m3",
        senderId: "1",
        text: "Oke! Mình đến chỗ bạn lúc 3h chiều nhé 🙂",
        type: "text",
        timestamp: new Date(Date.now() - 1000 * 60 * 2),
        status: "delivered",
      },
    ],
  },
  {
    id: "conv2",
    contactId: "2",
    unreadCount: 0,
    messages: [
      {
        id: "m4",
        senderId: "me",
        text: "Bạn có thể gọi điện cho mình không?",
        type: "text",
        timestamp: new Date(Date.now() - 1000 * 60 * 60),
        status: "read",
      },
      {
        id: "m5",
        senderId: "2",
        text: "Để mình gọi lại sau nhé!",
        type: "text",
        timestamp: new Date(Date.now() - 1000 * 60 * 55),
        status: "read",
      },
    ],
  },
  {
    id: "conv3",
    contactId: "6",
    unreadCount: 5,
    isGroup: true,
    groupName: "Nhóm Dự Án Alpha",
    groupMembers: ["1", "2", "3", "me"],
    messages: [
      {
        id: "m6",
        senderId: "1",
        text: "Nhớ hoàn thành task trước thứ 6 mọi người nhé!",
        type: "text",
        timestamp: new Date(Date.now() - 1000 * 60 * 30),
        status: "delivered",
      },
    ],
  },
  {
    id: "conv4",
    contactId: "3",
    unreadCount: 0,
    isMuted: true,
    messages: [
      {
        id: "m7",
        senderId: "3",
        text: "Cảm ơn bạn nhiều nha! 💖",
        type: "text",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
        status: "read",
      },
    ],
  },
  {
    id: "conv5",
    contactId: "5",
    unreadCount: 1,
    messages: [
      {
        id: "m8",
        senderId: "5",
        text: "Bạn ơi, bạn có rảnh không?",
        type: "text",
        timestamp: new Date(Date.now() - 1000 * 60 * 15),
        status: "delivered",
      },
    ],
  },
  {
    id: "conv6",
    contactId: "8",
    unreadCount: 0,
    messages: [
      {
        id: "m9",
        senderId: "me",
        text: "Design mới trông rất đẹp đó!",
        type: "text",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
        status: "read",
      },
    ],
  },
];

export function getContact(id: string): Contact | undefined {
  return contacts.find((c) => c.id === id);
}

export function getConversation(id: string): Conversation | undefined {
  return conversations.find((c) => c.id === id);
}

export function formatTime(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const hours = diff / (1000 * 60 * 60);

  if (hours < 24) {
    return date.toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  } else if (hours < 48) {
    return "Hôm qua";
  } else {
    return date.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit" });
  }
}
