import Sidebar from "@/components/layout/Sidebar";
import ConversationList from "@/components/layout/ConversationList";

export default function Home() {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="w-80 flex-shrink-0">
        <ConversationList />
      </div>
      {/* Welcome panel */}
      <main className="flex-1 flex flex-col items-center justify-center gap-4" style={{ backgroundColor: "var(--bg-chat)" }}>
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center"
          style={{ backgroundColor: "var(--green-darker)" }}
        >
          <svg width="40" height="40" viewBox="0 0 24 24" fill="#25D366">
            <path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.37 5.06L2 22l5.05-1.35A9.94 9.94 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.61 0-3.12-.44-4.42-1.2l-.32-.19-3 .8.82-2.93-.2-.33A7.96 7.96 0 014 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8z" />
          </svg>
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-light mb-2" style={{ color: "var(--text-primary)" }}>
            ChatApp Web
          </h2>
          <p className="text-sm max-w-sm text-center" style={{ color: "var(--text-secondary)" }}>
            Nhắn tin và gọi điện miễn phí với bạn bè và gia đình.
            Chọn một cuộc trò chuyện để bắt đầu.
          </p>
        </div>
        <div
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm"
          style={{ backgroundColor: "var(--bg-message-in)", color: "var(--text-secondary)" }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
          </svg>
          Tin nhắn được mã hóa đầu cuối
        </div>
      </main>
    </div>
  );
}
