"use client";

import { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Avatar from "@/components/ui/Avatar";
import { contacts } from "@/lib/data";

interface StatusItem {
  id: string;
  contactId: string;
  type: "image" | "text";
  content: string;
  bgColor?: string;
  timestamp: Date;
  viewed: boolean;
}

const statusItems: StatusItem[] = [
  {
    id: "s1",
    contactId: "1",
    type: "text",
    content: "Hôm nay thật tuyệt vời! 🌟",
    bgColor: "#128C7E",
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    viewed: false,
  },
  {
    id: "s2",
    contactId: "2",
    type: "text",
    content: "Đang làm việc chăm chỉ 💪",
    bgColor: "#075E54",
    timestamp: new Date(Date.now() - 1000 * 60 * 60),
    viewed: true,
  },
  {
    id: "s3",
    contactId: "5",
    type: "text",
    content: "Yêu cuộc sống mỗi ngày 💖",
    bgColor: "#E01E5A",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    viewed: false,
  },
  {
    id: "s4",
    contactId: "8",
    type: "text",
    content: "Thiết kế mới sắp ra mắt! 🎨",
    bgColor: "#2EB67D",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
    viewed: true,
  },
];

function timeAgo(date: Date): string {
  const diff = Date.now() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 60) return `${minutes} phút trước`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} giờ trước`;
  return "Hôm qua";
}

const bgColors = [
  "#128C7E", "#075E54", "#25D366", "#2EB67D",
  "#E01E5A", "#ECB22E", "#36C5F0", "#34B7F1",
];

function AddStatusModal({ onClose }: { onClose: () => void }) {
  const [text, setText] = useState("");
  const [selectedColor, setSelectedColor] = useState(bgColors[0]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: "rgba(0,0,0,0.7)" }}>
      <div className="w-96 rounded-2xl overflow-hidden" style={{ backgroundColor: "var(--bg-sidebar)" }}>
        <div className="px-4 py-4 flex items-center gap-3" style={{ borderBottom: "1px solid var(--border-color)" }}>
          <button onClick={onClose} style={{ color: "var(--text-secondary)" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
            </svg>
          </button>
          <h2 className="font-semibold" style={{ color: "var(--text-primary)" }}>Thêm trạng thái văn bản</h2>
        </div>

        {/* Preview */}
        <div
          className="h-52 flex items-center justify-center mx-4 mt-4 rounded-xl"
          style={{ backgroundColor: selectedColor }}
        >
          <p className="text-white text-xl font-medium text-center px-6">
            {text || "Nhập nội dung trạng thái..."}
          </p>
        </div>

        {/* Color picker */}
        <div className="flex gap-2 justify-center px-4 py-3">
          {bgColors.map((color) => (
            <button
              key={color}
              className="w-7 h-7 rounded-full transition-transform hover:scale-110"
              style={{
                backgroundColor: color,
                border: selectedColor === color ? "3px solid white" : "3px solid transparent",
              }}
              onClick={() => setSelectedColor(color)}
            />
          ))}
        </div>

        {/* Text input */}
        <div className="px-4 pb-4">
          <textarea
            rows={2}
            placeholder="Nhập trạng thái của bạn..."
            className="w-full bg-transparent text-sm outline-none resize-none p-3 rounded-lg"
            style={{ color: "var(--text-primary)", backgroundColor: "var(--bg-chat)", border: "1px solid var(--border-color)" }}
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <div className="flex justify-end mt-3">
            <button
              className="px-5 py-2 rounded-full font-medium text-sm"
              style={{ backgroundColor: text.trim() ? "var(--green-primary)" : "var(--border-color)", color: "white" }}
              disabled={!text.trim()}
              onClick={onClose}
            >
              Đăng trạng thái
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusViewer({ status, contact, onClose }: { status: StatusItem; contact: typeof contacts[0]; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: "rgba(0,0,0,0.9)" }}>
      <div className="w-80 h-[520px] rounded-2xl overflow-hidden relative flex flex-col" style={{ backgroundColor: status.bgColor || "#128C7E" }}>
        {/* Progress bar */}
        <div className="px-3 pt-3">
          <div className="h-0.5 rounded-full overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.3)" }}>
            <div className="h-full bg-white rounded-full" style={{ width: "60%", transition: "width 5s linear" }} />
          </div>
        </div>

        {/* Header */}
        <div className="flex items-center gap-2 px-3 py-3">
          <Avatar initials={contact.avatar} size="sm" />
          <div className="flex-1">
            <p className="text-white text-sm font-medium">{contact.name}</p>
            <p className="text-white/70 text-xs">{timeAgo(status.timestamp)}</p>
          </div>
          <button className="text-white/80 hover:text-white" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 flex items-center justify-center px-6">
          <p className="text-white text-2xl font-medium text-center">{status.content}</p>
        </div>

        {/* Reply bar */}
        <div className="px-3 pb-4">
          <div className="flex items-center gap-2 px-3 py-2 rounded-full" style={{ backgroundColor: "rgba(255,255,255,0.2)" }}>
            <input
              type="text"
              placeholder="Trả lời trạng thái..."
              className="bg-transparent text-white text-sm outline-none flex-1 placeholder:text-white/60"
            />
            <button>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function StatusPage() {
  const [showAdd, setShowAdd] = useState(false);
  const [viewingStatus, setViewingStatus] = useState<{ status: StatusItem; contact: typeof contacts[0] } | null>(null);

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />

      <div className="w-80 flex-shrink-0 flex flex-col" style={{ backgroundColor: "var(--bg-sidebar)", borderRight: "1px solid var(--border-color)" }}>
        <div className="px-4 py-4" style={{ borderBottom: "1px solid var(--border-color)" }}>
          <h1 className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>Trạng thái</h1>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* My status */}
          <div className="px-4 pt-4 pb-2">
            <p className="text-xs uppercase font-semibold tracking-wider mb-2" style={{ color: "var(--text-secondary)" }}>Trạng thái của tôi</p>
            <button
              className="w-full flex items-center gap-3 hover:opacity-80 transition-opacity"
              onClick={() => setShowAdd(true)}
            >
              <div className="relative">
                <Avatar initials="NV" size="md" />
                <div
                  className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full flex items-center justify-center border-2"
                  style={{ backgroundColor: "var(--green-primary)", borderColor: "var(--bg-sidebar)" }}
                >
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="white">
                    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
                  </svg>
                </div>
              </div>
              <div className="text-left">
                <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>Thêm trạng thái</p>
                <p className="text-xs" style={{ color: "var(--text-secondary)" }}>Chia sẻ khoảnh khắc của bạn</p>
              </div>
            </button>
          </div>

          {/* Unviewed */}
          <div className="px-4 pt-4 pb-2">
            <p className="text-xs uppercase font-semibold tracking-wider mb-2" style={{ color: "var(--text-secondary)" }}>Chưa xem</p>
            {statusItems.filter((s) => !s.viewed).map((status) => {
              const contact = contacts.find((c) => c.id === status.contactId);
              if (!contact) return null;
              return (
                <button
                  key={status.id}
                  className="w-full flex items-center gap-3 py-2 hover:opacity-80 transition-opacity"
                  onClick={() => setViewingStatus({ status, contact })}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center p-0.5"
                    style={{ border: "2px solid var(--green-primary)" }}
                  >
                    <Avatar initials={contact.avatar} size="sm" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{contact.name}</p>
                    <p className="text-xs" style={{ color: "var(--text-secondary)" }}>{timeAgo(status.timestamp)}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Viewed */}
          <div className="px-4 pt-2 pb-4">
            <p className="text-xs uppercase font-semibold tracking-wider mb-2" style={{ color: "var(--text-secondary)" }}>Đã xem</p>
            {statusItems.filter((s) => s.viewed).map((status) => {
              const contact = contacts.find((c) => c.id === status.contactId);
              if (!contact) return null;
              return (
                <button
                  key={status.id}
                  className="w-full flex items-center gap-3 py-2 hover:opacity-80 transition-opacity"
                  onClick={() => setViewingStatus({ status, contact })}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center p-0.5"
                    style={{ border: "2px solid var(--text-secondary)" }}
                  >
                    <Avatar initials={contact.avatar} size="sm" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>{contact.name}</p>
                    <p className="text-xs" style={{ color: "var(--text-secondary)" }}>{timeAgo(status.timestamp)}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main area */}
      <main className="flex-1 flex flex-col items-center justify-center gap-4" style={{ backgroundColor: "var(--bg-chat)" }}>
        <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ backgroundColor: "var(--green-darker)" }}>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="#25D366">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />
          </svg>
        </div>
        <div className="text-center">
          <h2 className="text-xl font-light mb-2" style={{ color: "var(--text-primary)" }}>Trạng thái</h2>
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            Chia sẻ hình ảnh, video hoặc tin nhắn văn bản<br />sẽ biến mất sau 24 giờ
          </p>
        </div>
        <button
          className="px-5 py-2.5 rounded-full font-medium text-sm"
          style={{ backgroundColor: "var(--green-primary)", color: "white" }}
          onClick={() => setShowAdd(true)}
        >
          + Thêm trạng thái
        </button>
      </main>

      {showAdd && <AddStatusModal onClose={() => setShowAdd(false)} />}
      {viewingStatus && (
        <StatusViewer
          status={viewingStatus.status}
          contact={viewingStatus.contact}
          onClose={() => setViewingStatus(null)}
        />
      )}
    </div>
  );
}
