"use client";

import { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Avatar from "@/components/ui/Avatar";
import { contacts } from "@/lib/data";

interface CallLog {
  id: string;
  contactId: string;
  type: "voice" | "video";
  direction: "incoming" | "outgoing" | "missed";
  timestamp: Date;
  duration?: number; // seconds
}

const callLogs: CallLog[] = [
  { id: "c1", contactId: "1", type: "voice", direction: "incoming", timestamp: new Date(Date.now() - 1000 * 60 * 30), duration: 125 },
  { id: "c2", contactId: "2", type: "video", direction: "outgoing", timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), duration: 342 },
  { id: "c3", contactId: "3", type: "voice", direction: "missed", timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5) },
  { id: "c4", contactId: "5", type: "voice", direction: "incoming", timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), duration: 60 },
  { id: "c5", contactId: "8", type: "video", direction: "missed", timestamp: new Date(Date.now() - 1000 * 60 * 60 * 26) },
  { id: "c6", contactId: "7", type: "voice", direction: "outgoing", timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48), duration: 215 },
];

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function formatCallTime(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const hours = diff / (1000 * 60 * 60);
  if (hours < 24) {
    return date.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
  } else if (hours < 48) {
    return "Hôm qua";
  }
  return date.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit" });
}

function IncomingArrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="#25D366">
      <path d="M20 5.41L18.59 4 7 15.59V9H5v10h10v-2H8.41z" />
    </svg>
  );
}

function OutgoingArrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--text-secondary)">
      <path d="M4 18.59L5.41 20 17 8.41V15h2V5H9v2h6.59z" />
    </svg>
  );
}

function MissedArrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="#ef4444">
      <path d="M20 5.41L18.59 4 7 15.59V9H5v10h10v-2H8.41z" />
    </svg>
  );
}

function PhoneCallIcon({ type }: { type: "voice" | "video" }) {
  if (type === "video") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z" />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
    </svg>
  );
}

function ActiveCallModal({ contact, type, onEnd }: { contact: typeof contacts[0]; type: "voice" | "video"; onEnd: () => void }) {
  const [muted, setMuted] = useState(false);
  const [speakerOn, setSpeakerOn] = useState(false);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: "rgba(0,0,0,0.85)" }}>
      <div
        className="w-80 rounded-2xl overflow-hidden flex flex-col items-center py-8 gap-6"
        style={{ backgroundColor: "var(--bg-sidebar)" }}
      >
        {/* Contact info */}
        <div className="flex flex-col items-center gap-3">
          <Avatar initials={contact.avatar} size="lg" />
          <div className="text-center">
            <p className="font-semibold text-lg" style={{ color: "var(--text-primary)" }}>{contact.name}</p>
            <p className="text-sm animate-pulse" style={{ color: "var(--green-primary)" }}>
              {type === "video" ? "Đang gọi video..." : "Đang gọi..."}
            </p>
          </div>
        </div>

        {/* Video preview placeholder */}
        {type === "video" && (
          <div className="w-full h-36 mx-4 rounded-xl flex items-center justify-center" style={{ backgroundColor: "var(--bg-chat)" }}>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Camera đang khởi động...</p>
          </div>
        )}

        {/* Controls */}
        <div className="flex items-center gap-6">
          <button
            className="w-12 h-12 rounded-full flex items-center justify-center transition-colors"
            style={{ backgroundColor: muted ? "#ef4444" : "var(--bg-chat)", color: "white" }}
            onClick={() => setMuted(!muted)}
            title={muted ? "Bỏ tắt tiếng" : "Tắt tiếng"}
          >
            {muted ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 11h-1.7c0 .74-.16 1.43-.43 2.05l1.23 1.23c.56-.98.9-2.09.9-3.28zm-4.02.17c0-.06.02-.11.02-.17V5c0-1.66-1.34-3-3-3S9 3.34 9 5v.18l5.98 5.99zM4.27 3L3 4.27l6.01 6.01V11c0 1.66 1.33 3 2.99 3 .22 0 .44-.03.65-.08l1.66 1.66c-.71.33-1.5.52-2.31.52-2.76 0-5.3-2.1-5.3-5.1H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c.91-.13 1.77-.45 2.54-.9L19.73 21 21 19.73 4.27 3z" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm-1-9c0-.55.45-1 1-1s1 .45 1 1v6c0 .55-.45 1-1 1s-1-.45-1-1V5zm6 6c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
              </svg>
            )}
          </button>

          <button
            className="w-14 h-14 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "#ef4444" }}
            onClick={onEnd}
            title="Kết thúc cuộc gọi"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
              <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z" />
            </svg>
          </button>

          <button
            className="w-12 h-12 rounded-full flex items-center justify-center transition-colors"
            style={{ backgroundColor: speakerOn ? "var(--green-primary)" : "var(--bg-chat)", color: "white" }}
            onClick={() => setSpeakerOn(!speakerOn)}
            title="Loa ngoài"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CallsPage() {
  const [activeCall, setActiveCall] = useState<{ contact: typeof contacts[0]; type: "voice" | "video" } | null>(null);

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />

      {/* Call logs panel */}
      <div className="w-80 flex-shrink-0 flex flex-col" style={{ backgroundColor: "var(--bg-sidebar)", borderRight: "1px solid var(--border-color)" }}>
        <div className="px-4 py-4 flex items-center justify-between" style={{ borderBottom: "1px solid var(--border-color)" }}>
          <h1 className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>Cuộc gọi</h1>
          <button className="p-2 rounded-full hover:opacity-70" style={{ color: "var(--text-secondary)" }} title="Cuộc gọi mới">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {callLogs.map((log) => {
            const contact = contacts.find((c) => c.id === log.contactId);
            if (!contact) return null;
            return (
              <div
                key={log.id}
                className="flex items-center gap-3 px-4 py-3 hover:opacity-80 cursor-pointer transition-opacity"
                onClick={() => setActiveCall({ contact, type: log.type })}
              >
                <Avatar initials={contact.avatar} size="md" online={contact.status === "online"} />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm" style={{ color: "var(--text-primary)" }}>{contact.name}</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    {log.direction === "incoming" ? <IncomingArrow /> :
                      log.direction === "outgoing" ? <OutgoingArrow /> :
                      <MissedArrow />}
                    <span className="text-xs" style={{ color: log.direction === "missed" ? "#ef4444" : "var(--text-secondary)" }}>
                      {log.direction === "incoming" ? "Cuộc gọi đến" :
                        log.direction === "outgoing" ? "Cuộc gọi đi" :
                        "Cuộc gọi nhỡ"} • {log.type === "video" ? "Video" : "Thoại"}
                    </span>
                    {log.duration && (
                      <span className="text-xs" style={{ color: "var(--text-secondary)" }}>
                        • {formatDuration(log.duration)}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className="text-xs" style={{ color: "var(--text-secondary)" }}>
                    {formatCallTime(log.timestamp)}
                  </span>
                  <button
                    className="p-1.5 rounded-full hover:opacity-70"
                    style={{ color: "var(--green-primary)" }}
                    onClick={(e) => { e.stopPropagation(); setActiveCall({ contact, type: log.type }); }}
                  >
                    <PhoneCallIcon type={log.type} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main content */}
      <main className="flex-1 flex flex-col items-center justify-center gap-4" style={{ backgroundColor: "var(--bg-chat)" }}>
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center"
          style={{ backgroundColor: "var(--green-darker)" }}
        >
          <svg width="40" height="40" viewBox="0 0 24 24" fill="#25D366">
            <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
          </svg>
        </div>
        <div className="text-center">
          <h2 className="text-xl font-light mb-2" style={{ color: "var(--text-primary)" }}>Cuộc gọi miễn phí</h2>
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            Gọi thoại và video chất lượng cao qua Internet
          </p>
        </div>

        {/* Quick call buttons */}
        <div className="flex gap-4 mt-2">
          {contacts.slice(0, 4).map((contact) => (
            <button
              key={contact.id}
              className="flex flex-col items-center gap-2 p-3 rounded-xl hover:opacity-80 transition-opacity"
              style={{ backgroundColor: "var(--bg-message-in)" }}
              onClick={() => setActiveCall({ contact, type: "voice" })}
            >
              <Avatar initials={contact.avatar} size="md" online={contact.status === "online"} />
              <span className="text-xs" style={{ color: "var(--text-primary)" }}>
                {contact.name.split(" ").pop()}
              </span>
            </button>
          ))}
        </div>
      </main>

      {/* Active call modal */}
      {activeCall && (
        <ActiveCallModal
          contact={activeCall.contact}
          type={activeCall.type}
          onEnd={() => setActiveCall(null)}
        />
      )}
    </div>
  );
}
