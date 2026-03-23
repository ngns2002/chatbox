"use client";

import { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Avatar from "@/components/ui/Avatar";
import { contacts } from "@/lib/data";

interface Group {
  id: string;
  name: string;
  description: string;
  members: string[];
  avatar: string;
  createdAt: Date;
  lastActivity: Date;
}

const groups: Group[] = [
  {
    id: "g1",
    name: "Nhóm Dự Án Alpha",
    description: "Nhóm làm việc dự án phát triển ứng dụng",
    members: ["1", "2", "3", "me"],
    avatar: "DA",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30),
    lastActivity: new Date(Date.now() - 1000 * 60 * 30),
  },
  {
    id: "g2",
    name: "Gia Đình Hạnh Phúc",
    description: "Nhóm gia đình yêu thương",
    members: ["3", "4", "me"],
    avatar: "GĐ",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 180),
    lastActivity: new Date(Date.now() - 1000 * 60 * 60 * 2),
  },
  {
    id: "g3",
    name: "Bạn Bè Đại Học",
    description: "Hội bạn thân từ thời sinh viên",
    members: ["1", "5", "7", "8", "me"],
    avatar: "BB",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 365),
    lastActivity: new Date(Date.now() - 1000 * 60 * 60 * 24),
  },
];

function CreateGroupModal({ onClose }: { onClose: () => void }) {
  const [groupName, setGroupName] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [step, setStep] = useState(1);

  const toggleMember = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: "rgba(0,0,0,0.7)" }}>
      <div className="w-96 rounded-2xl overflow-hidden" style={{ backgroundColor: "var(--bg-sidebar)" }}>
        {/* Header */}
        <div className="px-4 py-4 flex items-center gap-3" style={{ borderBottom: "1px solid var(--border-color)" }}>
          <button onClick={onClose} className="p-1 rounded-full hover:opacity-70" style={{ color: "var(--text-secondary)" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
            </svg>
          </button>
          <h2 className="font-semibold" style={{ color: "var(--text-primary)" }}>
            {step === 1 ? "Thêm thành viên" : "Đặt tên nhóm"}
          </h2>
        </div>

        {step === 1 ? (
          <>
            {/* Member selection */}
            <div className="p-3">
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg mb-3" style={{ backgroundColor: "var(--bg-chat)" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--text-secondary)">
                  <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
                </svg>
                <input
                  type="text"
                  placeholder="Tìm kiếm liên lạc..."
                  className="bg-transparent text-sm outline-none flex-1"
                  style={{ color: "var(--text-primary)" }}
                />
              </div>

              {selected.length > 0 && (
                <div className="flex gap-2 flex-wrap mb-3">
                  {selected.map((id) => {
                    const c = contacts.find((x) => x.id === id);
                    if (!c) return null;
                    return (
                      <div key={id} className="flex items-center gap-1 px-2 py-1 rounded-full text-xs" style={{ backgroundColor: "var(--green-darker)", color: "var(--green-primary)" }}>
                        {c.name.split(" ").pop()}
                        <button onClick={() => toggleMember(id)}>✕</button>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="max-h-64 overflow-y-auto">
                {contacts.filter((c) => c.id !== "me" && !c.id.includes("6")).map((contact) => (
                  <button
                    key={contact.id}
                    className="w-full flex items-center gap-3 px-2 py-2 rounded-lg hover:opacity-80 transition-opacity"
                    onClick={() => toggleMember(contact.id)}
                  >
                    <div
                      className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                      style={{
                        borderColor: selected.includes(contact.id) ? "var(--green-primary)" : "var(--text-secondary)",
                        backgroundColor: selected.includes(contact.id) ? "var(--green-primary)" : "transparent",
                      }}
                    >
                      {selected.includes(contact.id) && (
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
                          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                        </svg>
                      )}
                    </div>
                    <Avatar initials={contact.avatar} size="sm" />
                    <div className="text-left">
                      <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{contact.name}</p>
                      <p className="text-xs" style={{ color: "var(--text-secondary)" }}>{contact.about}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 flex justify-end">
              <button
                className="px-5 py-2 rounded-full font-medium text-sm transition-opacity hover:opacity-80"
                style={{ backgroundColor: selected.length > 0 ? "var(--green-primary)" : "var(--border-color)", color: "white" }}
                disabled={selected.length === 0}
                onClick={() => setStep(2)}
              >
                Tiếp theo →
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Group name */}
            <div className="p-6 flex flex-col items-center gap-4">
              <div className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold" style={{ backgroundColor: "var(--green-darker)", color: "var(--green-primary)" }}>
                {groupName ? groupName[0].toUpperCase() : "?"}
              </div>
              <input
                type="text"
                placeholder="Tên nhóm"
                className="w-full bg-transparent text-center text-lg outline-none pb-2"
                style={{ color: "var(--text-primary)", borderBottom: "2px solid var(--green-primary)" }}
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
                autoFocus
              />
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                {selected.length + 1} thành viên
              </p>
            </div>
            <div className="p-4 flex gap-3 justify-end">
              <button
                className="px-4 py-2 rounded-full text-sm"
                style={{ color: "var(--text-secondary)" }}
                onClick={() => setStep(1)}
              >
                ← Quay lại
              </button>
              <button
                className="px-5 py-2 rounded-full font-medium text-sm"
                style={{ backgroundColor: groupName.trim() ? "var(--green-primary)" : "var(--border-color)", color: "white" }}
                disabled={!groupName.trim()}
                onClick={onClose}
              >
                Tạo nhóm
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function GroupsPage() {
  const [showCreate, setShowCreate] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />

      {/* Groups list */}
      <div className="w-80 flex-shrink-0 flex flex-col" style={{ backgroundColor: "var(--bg-sidebar)", borderRight: "1px solid var(--border-color)" }}>
        <div className="px-4 py-4 flex items-center justify-between" style={{ borderBottom: "1px solid var(--border-color)" }}>
          <h1 className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>Nhóm</h1>
          <button
            className="p-2 rounded-full hover:opacity-70"
            style={{ color: "var(--text-secondary)" }}
            onClick={() => setShowCreate(true)}
            title="Tạo nhóm mới"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {groups.map((group) => (
            <button
              key={group.id}
              className="w-full flex items-center gap-3 px-4 py-3 hover:opacity-80 transition-opacity text-left"
              style={{ backgroundColor: selectedGroup?.id === group.id ? "var(--bg-chat)" : "transparent" }}
              onClick={() => setSelectedGroup(group)}
            >
              <Avatar initials={group.avatar} size="md" />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm" style={{ color: "var(--text-primary)" }}>{group.name}</p>
                <p className="text-xs truncate" style={{ color: "var(--text-secondary)" }}>
                  {group.members.length} thành viên • {group.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Group detail / main */}
      <main className="flex-1" style={{ backgroundColor: "var(--bg-chat)" }}>
        {selectedGroup ? (
          <div className="flex flex-col h-full">
            {/* Group header */}
            <div className="px-6 py-4 flex items-center gap-4" style={{ borderBottom: "1px solid var(--border-color)", backgroundColor: "var(--bg-sidebar)" }}>
              <Avatar initials={selectedGroup.avatar} size="lg" />
              <div className="flex-1">
                <h2 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>{selectedGroup.name}</h2>
                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{selectedGroup.description}</p>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 rounded-lg text-sm font-medium" style={{ backgroundColor: "var(--green-primary)", color: "white" }}>
                  Nhắn tin
                </button>
                <button className="px-4 py-2 rounded-lg text-sm font-medium" style={{ backgroundColor: "var(--bg-message-in)", color: "var(--text-primary)" }}>
                  Gọi nhóm
                </button>
              </div>
            </div>

            {/* Members list */}
            <div className="p-6">
              <h3 className="text-sm font-semibold mb-4 uppercase tracking-wider" style={{ color: "var(--text-secondary)" }}>
                Thành viên ({selectedGroup.members.length})
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {selectedGroup.members.map((memberId) => {
                  const member = memberId === "me"
                    ? { id: "me", name: "Tôi (Nguyễn Văn An)", avatar: "NV", status: "online" as const, about: "Admin nhóm" }
                    : contacts.find((c) => c.id === memberId);
                  if (!member) return null;
                  return (
                    <div key={memberId} className="flex items-center gap-3 p-3 rounded-xl" style={{ backgroundColor: "var(--bg-message-in)" }}>
                      <Avatar initials={member.avatar} size="sm" online={member.status === "online"} />
                      <div className="min-w-0">
                        <p className="text-sm font-medium truncate" style={{ color: "var(--text-primary)" }}>{member.name}</p>
                        <p className="text-xs truncate" style={{ color: "var(--text-secondary)" }}>{member.about}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full gap-4">
            <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ backgroundColor: "var(--green-darker)" }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="#25D366">
                <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
              </svg>
            </div>
            <div className="text-center">
              <h2 className="text-xl font-light mb-2" style={{ color: "var(--text-primary)" }}>Nhóm trò chuyện</h2>
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Chọn nhóm để xem chi tiết hoặc tạo nhóm mới</p>
            </div>
            <button
              className="px-5 py-2.5 rounded-full font-medium text-sm"
              style={{ backgroundColor: "var(--green-primary)", color: "white" }}
              onClick={() => setShowCreate(true)}
            >
              + Tạo nhóm mới
            </button>
          </div>
        )}
      </main>

      {showCreate && <CreateGroupModal onClose={() => setShowCreate(false)} />}
    </div>
  );
}
