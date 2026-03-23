"use client";

import { useState } from "react";
import Link from "next/link";
import Avatar from "@/components/ui/Avatar";
import { conversations, contacts, formatTime, type Conversation } from "@/lib/data";

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
    </svg>
  );
}

function NewChatIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.17L4 17.17V4h16v12zm-7-7H9v2h4v4h2v-4h4v-2h-4V5h-2v4z" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16,12V4H17V2H7V4H8V12L6,14V16H11.2V22H12.8V16H18V14L16,12Z" />
    </svg>
  );
}

function MuteIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
    </svg>
  );
}

function CheckIcon({ double = false }: { double?: boolean }) {
  if (double) {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="#53bdeb">
        <path d="M18 7l-1.41-1.41-6.34 6.34 1.41 1.41L18 7zm4.24-1.41L11.66 16.17 7.48 12l-1.41 1.41L11.66 19l12-12-1.42-1.41zM.41 13.41L6 19l1.41-1.41L1.83 12 .41 13.41z" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--text-secondary)">
      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
    </svg>
  );
}

interface ConversationItemProps {
  conversation: Conversation;
  isSelected?: boolean;
}

function ConversationItem({ conversation, isSelected }: ConversationItemProps) {
  const contact = contacts.find((c) => c.id === conversation.contactId);
  if (!contact) return null;

  const lastMessage = conversation.messages[conversation.messages.length - 1];
  const isFromMe = lastMessage.senderId === "me";

  return (
    <Link href={`/chat/${conversation.id}`}>
      <div
        className="flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors duration-100 hover:opacity-90"
        style={{
          backgroundColor: isSelected ? "var(--bg-chat)" : "transparent",
        }}
      >
        <Avatar
          initials={conversation.isGroup ? (contact.avatar || "G") : contact.avatar}
          size="md"
          online={contact.status === "online"}
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1 min-w-0">
              {conversation.isPinned && (
                <span style={{ color: "var(--text-secondary)" }}>
                  <PinIcon />
                </span>
              )}
              <span className="font-medium text-sm truncate" style={{ color: "var(--text-primary)" }}>
                {conversation.isGroup ? conversation.groupName : contact.name}
              </span>
            </div>
            <span className="text-xs flex-shrink-0" style={{ color: conversation.unreadCount > 0 ? "var(--green-primary)" : "var(--text-secondary)" }}>
              {formatTime(lastMessage.timestamp)}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 mt-0.5">
            <div className="flex items-center gap-1 min-w-0 flex-1">
              {isFromMe && <CheckIcon double={lastMessage.status === "read"} />}
              {conversation.isMuted && (
                <span style={{ color: "var(--text-secondary)" }}>
                  <MuteIcon />
                </span>
              )}
              <span className="text-sm truncate" style={{ color: "var(--text-secondary)" }}>
                {lastMessage.type === "voice" ? "🎤 Tin nhắn thoại" :
                  lastMessage.type === "image" ? "📷 Hình ảnh" :
                  lastMessage.type === "video" ? "🎥 Video" :
                  lastMessage.type === "document" ? "📄 Tài liệu" :
                  lastMessage.text}
              </span>
            </div>
            {conversation.unreadCount > 0 && (
              <span
                className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                style={{ backgroundColor: "var(--green-primary)" }}
              >
                {conversation.unreadCount}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function ConversationList() {
  const [search, setSearch] = useState("");

  const filtered = conversations.filter((conv) => {
    const contact = contacts.find((c) => c.id === conv.contactId);
    const name = conv.isGroup ? conv.groupName : contact?.name;
    return name?.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="flex flex-col h-full" style={{ backgroundColor: "var(--bg-sidebar)", borderRight: "1px solid var(--border-color)" }}>
      {/* Header */}
      <div className="px-4 py-4 flex items-center justify-between" style={{ borderBottom: "1px solid var(--border-color)" }}>
        <h1 className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>Trò chuyện</h1>
        <button
          className="p-2 rounded-full transition-colors hover:opacity-70"
          style={{ color: "var(--text-secondary)" }}
          title="Cuộc trò chuyện mới"
        >
          <NewChatIcon />
        </button>
      </div>

      {/* Search */}
      <div className="px-3 py-2">
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ backgroundColor: "var(--bg-chat)" }}>
          <span style={{ color: "var(--text-secondary)" }}>
            <SearchIcon />
          </span>
          <input
            type="text"
            placeholder="Tìm kiếm hoặc bắt đầu cuộc trò chuyện..."
            className="bg-transparent text-sm outline-none flex-1"
            style={{ color: "var(--text-primary)" }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Pinned label */}
      {filtered.some((c) => c.isPinned) && (
        <div className="px-4 py-1">
          <span className="text-[11px] uppercase font-semibold tracking-wider" style={{ color: "var(--text-secondary)" }}>
            Đã ghim
          </span>
        </div>
      )}

      {/* Conversations */}
      <div className="flex-1 overflow-y-auto">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-40 gap-2">
            <span style={{ color: "var(--text-secondary)" }}>Không tìm thấy cuộc trò chuyện</span>
          </div>
        ) : (
          <>
            {filtered.filter((c) => c.isPinned).map((conv) => (
              <ConversationItem key={conv.id} conversation={conv} />
            ))}
            {filtered.filter((c) => !c.isPinned).length > 0 && filtered.some((c) => c.isPinned) && (
              <div className="px-4 py-1">
                <span className="text-[11px] uppercase font-semibold tracking-wider" style={{ color: "var(--text-secondary)" }}>
                  Tất cả
                </span>
              </div>
            )}
            {filtered.filter((c) => !c.isPinned).map((conv) => (
              <ConversationItem key={conv.id} conversation={conv} />
            ))}
          </>
        )}
      </div>
    </div>
  );
}
