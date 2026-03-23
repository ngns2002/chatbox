"use client";

import { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Avatar from "@/components/ui/Avatar";
import { currentUser } from "@/lib/data";

interface SettingSection {
  id: string;
  icon: React.ReactNode;
  label: string;
  description?: string;
}

function ProfileIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" /></svg>;
}
function NotificationIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" /></svg>;
}
function PrivacyIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z" /></svg>;
}
function StorageIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20 6h-2.18c.07-.44.18-.88.18-1.36C18 2.53 15.48 1 12 1S6 2.53 6 4.64c0 .48.1.92.18 1.36H4c-1.1 0-2 .9-2 2v3c0 1.1.9 2 2 2h.5l1.5 9h12l1.5-9H20c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-8-3c2.69 0 4 .84 4 1.64S15.69 6.28 12 6.28 8 5.44 8 4.64 9.31 3 12 3zm0 17.28l-1.27-7.64A7.94 7.94 0 0012 13c.44 0 .87-.04 1.27-.11L12 20.28z" /></svg>;
}
function AppearanceIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm3-4C8.67 8 8 7.33 8 6.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 9.5 8zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 5 14.5 5s1.5.67 1.5 1.5S15.33 8 14.5 8zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 9 17.5 9s1.5.67 1.5 1.5S18.33 12 17.5 12z" /></svg>;
}
function HelpIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z" /></svg>;
}
function LogoutIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z" /></svg>;
}
function ChevronRight() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" /></svg>;
}

const settingSections: SettingSection[] = [
  { id: "profile", icon: <ProfileIcon />, label: "Hồ sơ", description: "Tên, ảnh đại diện, giới thiệu" },
  { id: "notifications", icon: <NotificationIcon />, label: "Thông báo", description: "Âm thanh, rung, màn hình" },
  { id: "privacy", icon: <PrivacyIcon />, label: "Quyền riêng tư", description: "Trạng thái đã xem, ảnh hồ sơ" },
  { id: "storage", icon: <StorageIcon />, label: "Dữ liệu & Bộ nhớ", description: "Tải xuống tự động, sử dụng mạng" },
  { id: "appearance", icon: <AppearanceIcon />, label: "Giao diện", description: "Chủ đề, hình nền trò chuyện" },
  { id: "help", icon: <HelpIcon />, label: "Trợ giúp", description: "FAQ, liên hệ hỗ trợ, điều khoản" },
];

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [editingProfile, setEditingProfile] = useState(false);
  const [notifications, setNotifications] = useState({
    messages: true,
    calls: true,
    groups: true,
    sound: true,
    vibration: true,
  });
  const [privacy, setPrivacy] = useState({
    lastSeen: "everyone",
    profilePhoto: "everyone",
    about: "everyone",
    readReceipts: true,
  });

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />

      {/* Settings list */}
      <div className="w-80 flex-shrink-0 flex flex-col" style={{ backgroundColor: "var(--bg-sidebar)", borderRight: "1px solid var(--border-color)" }}>
        <div className="px-4 py-4" style={{ borderBottom: "1px solid var(--border-color)" }}>
          <h1 className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>Cài đặt</h1>
        </div>

        {/* Profile quick view */}
        <button
          className="flex items-center gap-3 px-4 py-4 hover:opacity-80 transition-opacity text-left"
          style={{ borderBottom: "1px solid var(--border-color)", backgroundColor: activeSection === "profile" ? "var(--bg-chat)" : "transparent" }}
          onClick={() => setActiveSection("profile")}
        >
          <Avatar initials={currentUser.avatar} size="lg" online />
          <div>
            <p className="font-semibold" style={{ color: "var(--text-primary)" }}>{currentUser.name}</p>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{currentUser.about}</p>
          </div>
        </button>

        {/* Settings items */}
        <div className="flex-1 overflow-y-auto py-2">
          {settingSections.map((section) => (
            <button
              key={section.id}
              className="w-full flex items-center gap-3 px-4 py-3 hover:opacity-80 transition-opacity text-left"
              style={{ backgroundColor: activeSection === section.id ? "var(--bg-chat)" : "transparent" }}
              onClick={() => setActiveSection(section.id)}
            >
              <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "var(--bg-chat)", color: "var(--green-primary)" }}>
                {section.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{section.label}</p>
                {section.description && (
                  <p className="text-xs truncate" style={{ color: "var(--text-secondary)" }}>{section.description}</p>
                )}
              </div>
              <span style={{ color: "var(--text-secondary)" }}><ChevronRight /></span>
            </button>
          ))}

          {/* Logout */}
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:opacity-80 transition-opacity mt-2">
            <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "rgba(239,68,68,0.1)", color: "#ef4444" }}>
              <LogoutIcon />
            </div>
            <p className="text-sm font-medium" style={{ color: "#ef4444" }}>Đăng xuất</p>
          </button>
        </div>
      </div>

      {/* Settings detail panel */}
      <main className="flex-1 overflow-y-auto" style={{ backgroundColor: "var(--bg-chat)" }}>
        {activeSection === "profile" && (
          <div className="max-w-lg mx-auto py-8 px-6">
            <h2 className="text-xl font-semibold mb-6" style={{ color: "var(--text-primary)" }}>Hồ sơ</h2>

            {/* Avatar */}
            <div className="flex flex-col items-center mb-8">
              <div className="relative">
                <Avatar initials={currentUser.avatar} size="lg" online />
                <button
                  className="absolute inset-0 rounded-full flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
                  style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                    <path d="M12 15.2c-1.77 0-3.2-1.43-3.2-3.2s1.43-3.2 3.2-3.2 3.2 1.43 3.2 3.2-1.43 3.2-3.2 3.2zM9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9z" />
                  </svg>
                </button>
              </div>
              <button className="mt-2 text-sm" style={{ color: "var(--green-primary)" }}>Đổi ảnh đại diện</button>
            </div>

            {/* Fields */}
            {[
              { label: "Tên", value: currentUser.name },
              { label: "Giới thiệu", value: currentUser.about || "" },
              { label: "Số điện thoại", value: currentUser.phone || "" },
            ].map((field) => (
              <div key={field.label} className="mb-4 p-4 rounded-xl" style={{ backgroundColor: "var(--bg-message-in)" }}>
                <p className="text-xs mb-1" style={{ color: "var(--green-primary)" }}>{field.label}</p>
                <div className="flex items-center justify-between">
                  <p className="text-sm" style={{ color: "var(--text-primary)" }}>{field.value}</p>
                  <button style={{ color: "var(--text-secondary)" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeSection === "notifications" && (
          <div className="max-w-lg mx-auto py-8 px-6">
            <h2 className="text-xl font-semibold mb-6" style={{ color: "var(--text-primary)" }}>Thông báo</h2>

            {[
              { key: "messages" as const, label: "Tin nhắn", desc: "Thông báo cho tin nhắn mới" },
              { key: "calls" as const, label: "Cuộc gọi", desc: "Thông báo cho cuộc gọi đến" },
              { key: "groups" as const, label: "Nhóm", desc: "Thông báo cho tin nhắn nhóm" },
              { key: "sound" as const, label: "Âm thanh", desc: "Phát âm thanh cho thông báo" },
              { key: "vibration" as const, label: "Rung", desc: "Rung khi có thông báo" },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between p-4 mb-3 rounded-xl" style={{ backgroundColor: "var(--bg-message-in)" }}>
                <div>
                  <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{item.label}</p>
                  <p className="text-xs" style={{ color: "var(--text-secondary)" }}>{item.desc}</p>
                </div>
                <button
                  className="w-11 h-6 rounded-full transition-colors relative"
                  style={{ backgroundColor: notifications[item.key] ? "var(--green-primary)" : "var(--border-color)" }}
                  onClick={() => setNotifications((prev) => ({ ...prev, [item.key]: !prev[item.key] }))}
                >
                  <span
                    className="absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform"
                    style={{ left: notifications[item.key] ? "calc(100% - 22px)" : "2px" }}
                  />
                </button>
              </div>
            ))}
          </div>
        )}

        {activeSection === "privacy" && (
          <div className="max-w-lg mx-auto py-8 px-6">
            <h2 className="text-xl font-semibold mb-6" style={{ color: "var(--text-primary)" }}>Quyền riêng tư</h2>

            {[
              { key: "lastSeen" as const, label: "Lần truy cập cuối" },
              { key: "profilePhoto" as const, label: "Ảnh hồ sơ" },
              { key: "about" as const, label: "Giới thiệu" },
            ].map((item) => (
              <div key={item.key} className="p-4 mb-3 rounded-xl" style={{ backgroundColor: "var(--bg-message-in)" }}>
                <p className="text-sm font-medium mb-3" style={{ color: "var(--text-primary)" }}>{item.label}</p>
                <div className="flex gap-2">
                  {["everyone", "contacts", "nobody"].map((opt) => (
                    <button
                      key={opt}
                      className="px-3 py-1.5 rounded-full text-xs font-medium transition-colors"
                      style={{
                        backgroundColor: privacy[item.key] === opt ? "var(--green-primary)" : "var(--bg-chat)",
                        color: privacy[item.key] === opt ? "white" : "var(--text-secondary)",
                      }}
                      onClick={() => setPrivacy((prev) => ({ ...prev, [item.key]: opt }))}
                    >
                      {opt === "everyone" ? "Mọi người" : opt === "contacts" ? "Liên lạc" : "Không ai"}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <div className="flex items-center justify-between p-4 rounded-xl" style={{ backgroundColor: "var(--bg-message-in)" }}>
              <div>
                <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>Xác nhận đã đọc</p>
                <p className="text-xs" style={{ color: "var(--text-secondary)" }}>Hiển thị dấu tích xanh khi đọc tin nhắn</p>
              </div>
              <button
                className="w-11 h-6 rounded-full transition-colors relative"
                style={{ backgroundColor: privacy.readReceipts ? "var(--green-primary)" : "var(--border-color)" }}
                onClick={() => setPrivacy((prev) => ({ ...prev, readReceipts: !prev.readReceipts }))}
              >
                <span
                  className="absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform"
                  style={{ left: privacy.readReceipts ? "calc(100% - 22px)" : "2px" }}
                />
              </button>
            </div>
          </div>
        )}

        {activeSection === "appearance" && (
          <div className="max-w-lg mx-auto py-8 px-6">
            <h2 className="text-xl font-semibold mb-6" style={{ color: "var(--text-primary)" }}>Giao diện</h2>
            <div className="p-4 rounded-xl mb-4" style={{ backgroundColor: "var(--bg-message-in)" }}>
              <p className="text-sm font-medium mb-3" style={{ color: "var(--text-primary)" }}>Chủ đề</p>
              <div className="flex gap-3">
                {[
                  { label: "Tối", active: true, bg: "#111b21" },
                  { label: "Sáng", active: false, bg: "#f0f2f5" },
                  { label: "Hệ thống", active: false, bg: "linear-gradient(135deg, #111b21 50%, #f0f2f5 50%)" },
                ].map((theme) => (
                  <button key={theme.label} className="flex flex-col items-center gap-2">
                    <div
                      className="w-16 h-10 rounded-lg border-2"
                      style={{
                        background: theme.bg,
                        borderColor: theme.active ? "var(--green-primary)" : "var(--border-color)",
                      }}
                    />
                    <span className="text-xs" style={{ color: theme.active ? "var(--green-primary)" : "var(--text-secondary)" }}>
                      {theme.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {!activeSection && (
          <div className="flex flex-col items-center justify-center h-full gap-4">
            <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ backgroundColor: "var(--green-darker)" }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="#25D366">
                <path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z" />
              </svg>
            </div>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Chọn mục cài đặt để xem chi tiết</p>
          </div>
        )}
      </main>
    </div>
  );
}
