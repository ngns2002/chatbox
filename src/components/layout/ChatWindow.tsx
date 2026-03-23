"use client";

import { useState, useRef, useEffect } from "react";
import Avatar from "@/components/ui/Avatar";
import { contacts, formatTime, type Message, type Conversation } from "@/lib/data";

function BackArrow() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
    </svg>
  );
}

function VideoIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
    </svg>
  );
}

function AttachIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16.5 6v11.5c0 2.21-1.79 4-4 4s-4-1.79-4-4V5c0-1.38 1.12-2.5 2.5-2.5s2.5 1.12 2.5 2.5v10.5c0 .55-.45 1-1 1s-1-.45-1-1V6H10v9.5c0 1.38 1.12 2.5 2.5 2.5s2.5-1.12 2.5-2.5V5c0-2.21-1.79-4-4-4S7 2.79 7 5v12.5c0 3.04 2.46 5.5 5.5 5.5s5.5-2.46 5.5-5.5V6h-1.5z" />
    </svg>
  );
}

function EmojiIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
    </svg>
  );
}

function MicIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm-1-9c0-.55.45-1 1-1s1 .45 1 1v6c0 .55-.45 1-1 1s-1-.45-1-1V5zm6 6c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
    </svg>
  );
}

function CheckDouble() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="#53bdeb">
      <path d="M18 7l-1.41-1.41-6.34 6.34 1.41 1.41L18 7zm4.24-1.41L11.66 16.17 7.48 12l-1.41 1.41L11.66 19l12-12-1.42-1.41zM.41 13.41L6 19l1.41-1.41L1.83 12 .41 13.41z" />
    </svg>
  );
}

function CheckSingle() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--text-secondary)">
      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
    </svg>
  );
}

interface MessageBubbleProps {
  message: Message;
  isFromMe: boolean;
}

// Deterministic waveform heights to avoid impure Math.random during render
const WAVEFORM_HEIGHTS = [8, 12, 6, 14, 10, 5, 16, 8, 12, 7, 15, 9, 6, 13, 8, 11, 5, 14, 9, 7];

function VoiceMessageBubble({ duration, isFromMe }: { duration: number; isFromMe: boolean }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="flex items-center gap-2 min-w-[160px]">
      <button
        className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: isFromMe ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.1)" }}
        onClick={() => setPlaying(!playing)}
      >
        {playing ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
            <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
      </button>
      <div className="flex-1">
        <div className="flex items-center gap-0.5 h-4">
          {WAVEFORM_HEIGHTS.map((h, i) => (
            <div
              key={i}
              className="w-0.5 rounded-full"
              style={{
                height: `${h}px`,
                backgroundColor: isFromMe ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.5)",
              }}
            />
          ))}
        </div>
      </div>
      <span className="text-xs flex-shrink-0" style={{ color: "rgba(255,255,255,0.7)" }}>
        0:{duration.toString().padStart(2, "0")}
      </span>
    </div>
  );
}

function MessageBubble({ message, isFromMe }: MessageBubbleProps) {
  return (
    <div className={`flex ${isFromMe ? "justify-end" : "justify-start"} mb-1`}>
      <div
        className="max-w-[65%] rounded-lg px-3 py-2 shadow-sm relative"
        style={{
          backgroundColor: isFromMe ? "var(--bg-message-out)" : "var(--bg-message-in)",
          borderRadius: isFromMe ? "12px 2px 12px 12px" : "2px 12px 12px 12px",
        }}
      >
        {message.type === "voice" ? (
          <VoiceMessageBubble duration={message.duration || 5} isFromMe={isFromMe} />
        ) : message.type === "image" ? (
          <div className="w-48 h-36 rounded-md bg-gray-600 flex items-center justify-center mb-1">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="rgba(255,255,255,0.4)">
              <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
            </svg>
          </div>
        ) : (
          <p className="text-sm leading-relaxed pr-10" style={{ color: "var(--text-primary)" }}>
            {message.text}
          </p>
        )}

        {/* Time + status */}
        <div className="flex items-center gap-1 justify-end mt-1">
          <span className="text-[10px]" style={{ color: "rgba(255,255,255,0.5)" }}>
            {formatTime(message.timestamp)}
          </span>
          {isFromMe && (
            message.status === "read" ? <CheckDouble /> : <CheckSingle />
          )}
        </div>
      </div>
    </div>
  );
}

interface ChatWindowProps {
  conversation: Conversation;
}

export default function ChatWindow({ conversation }: ChatWindowProps) {
  const [messageText, setMessageText] = useState("");
  const [messages, setMessages] = useState<Message[]>(conversation.messages);
  const [recording, setRecording] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const contact = contacts.find((c) => c.id === conversation.contactId);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!messageText.trim()) return;
    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      senderId: "me",
      text: messageText,
      type: "text",
      timestamp: new Date(),
      status: "sent",
    };
    setMessages((prev) => [...prev, newMsg]);
    setMessageText("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const sendVoiceMessage = () => {
    setRecording(false);
    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      senderId: "me",
      type: "voice",
      timestamp: new Date(),
      status: "sent",
      duration: Math.floor(Math.random() * 20) + 3,
    };
    setMessages((prev) => [...prev, newMsg]);
  };

  if (!contact) return null;

  const displayName = conversation.isGroup ? conversation.groupName : contact.name;
  const subtitle = contact.status === "online" ? "Đang hoạt động" :
    contact.status === "away" ? "Vắng mặt" :
    contact.lastSeen ? `Truy cập lần cuối ${contact.lastSeen}` : "Ngoại tuyến";

  return (
    <div className="flex flex-col h-full" style={{ backgroundColor: "var(--bg-chat)" }}>
      {/* Header */}
      <div
        className="flex items-center gap-3 px-4 py-3"
        style={{ backgroundColor: "var(--bg-sidebar)", borderBottom: "1px solid var(--border-color)" }}
      >
        <Avatar
          initials={contact.avatar}
          size="md"
          online={contact.status === "online"}
        />
        <div className="flex-1 min-w-0">
          <p className="font-medium text-sm" style={{ color: "var(--text-primary)" }}>{displayName}</p>
          <p className="text-xs" style={{ color: contact.status === "online" ? "var(--green-primary)" : "var(--text-secondary)" }}>
            {subtitle}
          </p>
        </div>
        <div className="flex items-center gap-1">
          <button
            className="p-2 rounded-full hover:opacity-70 transition-opacity"
            style={{ color: "var(--text-secondary)" }}
            title="Cuộc gọi thoại"
          >
            <PhoneIcon />
          </button>
          <button
            className="p-2 rounded-full hover:opacity-70 transition-opacity"
            style={{ color: "var(--text-secondary)" }}
            title="Cuộc gọi video"
          >
            <VideoIcon />
          </button>
          <button
            className="p-2 rounded-full hover:opacity-70 transition-opacity"
            style={{ color: "var(--text-secondary)" }}
            title="Thông tin liên hệ"
          >
            <InfoIcon />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {/* Date separator */}
        <div className="flex items-center justify-center mb-4">
          <span
            className="px-3 py-1 rounded-full text-xs"
            style={{ backgroundColor: "var(--bg-message-in)", color: "var(--text-secondary)" }}
          >
            Hôm nay
          </span>
        </div>

        {messages.map((msg) => (
          <MessageBubble
            key={msg.id}
            message={msg}
            isFromMe={msg.senderId === "me"}
          />
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input bar */}
      <div
        className="px-4 py-3 flex items-end gap-2"
        style={{ backgroundColor: "var(--bg-sidebar)", borderTop: "1px solid var(--border-color)" }}
      >
        <button
          className="p-2 rounded-full hover:opacity-70 transition-opacity flex-shrink-0"
          style={{ color: "var(--text-secondary)" }}
        >
          <EmojiIcon />
        </button>
        <button
          className="p-2 rounded-full hover:opacity-70 transition-opacity flex-shrink-0"
          style={{ color: "var(--text-secondary)" }}
          title="Đính kèm tệp"
        >
          <AttachIcon />
        </button>

        <div
          className="flex-1 flex items-end rounded-lg px-3 py-2"
          style={{ backgroundColor: "var(--bg-chat)" }}
        >
          <textarea
            rows={1}
            className="flex-1 bg-transparent text-sm outline-none resize-none max-h-32"
            style={{ color: "var(--text-primary)" }}
            placeholder="Nhập tin nhắn..."
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </div>

        {messageText.trim() ? (
          <button
            className="p-2.5 rounded-full flex-shrink-0 transition-all"
            style={{ backgroundColor: "var(--green-primary)", color: "white" }}
            onClick={sendMessage}
          >
            <SendIcon />
          </button>
        ) : recording ? (
          <button
            className="p-2.5 rounded-full flex-shrink-0 animate-pulse"
            style={{ backgroundColor: "#ef4444", color: "white" }}
            onClick={sendVoiceMessage}
            title="Dừng ghi âm"
          >
            <MicIcon />
          </button>
        ) : (
          <button
            className="p-2.5 rounded-full flex-shrink-0 hover:opacity-80 transition-opacity"
            style={{ backgroundColor: "var(--green-primary)", color: "white" }}
            onMouseDown={() => setRecording(true)}
            onMouseUp={sendVoiceMessage}
            onMouseLeave={() => setRecording(false)}
            title="Giữ để ghi âm"
          >
            <MicIcon />
          </button>
        )}
      </div>
    </div>
  );
}
