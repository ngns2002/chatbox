# Active Context: Next.js Starter Template

## Current State

**App Status**: ✅ ChatApp - Ứng dụng nhắn tin & gọi điện (WhatsApp clone)

Ứng dụng nhắn tin web đầy đủ tính năng với giao diện tối, màu chủ đạo xanh lá (#25D366), xây dựng với Next.js 16 + TypeScript + Tailwind CSS 4.

## Recently Completed

- [x] Base Next.js 16 setup with App Router
- [x] TypeScript configuration with strict mode
- [x] Tailwind CSS 4 integration
- [x] ESLint configuration
- [x] Memory bank documentation
- [x] Recipe system for common features
- [x] ChatApp - WhatsApp-like web app với đầy đủ 5 tính năng chính
  - [x] Trang chủ: Danh sách cuộc trò chuyện (ghim, tắt thông báo, tin nhắn chưa đọc)
  - [x] Giao diện chat: Tin nhắn văn bản, hình ảnh, tin nhắn thoại, trạng thái đọc
  - [x] Cuộc gọi: Lịch sử cuộc gọi, gọi thoại/video, modal gọi đang diễn ra
  - [x] Nhóm: Danh sách nhóm, tạo nhóm mới, quản lý thành viên
  - [x] Trạng thái: Stories 24h, xem/đăng trạng thái văn bản màu sắc
  - [x] Cài đặt: Hồ sơ, thông báo toggle, quyền riêng tư, giao diện

## Current Structure

| File/Directory | Purpose | Status |
|----------------|---------|--------|
| `src/app/page.tsx` | Trang chủ - danh sách chat | ✅ Done |
| `src/app/chat/[id]/page.tsx` | Giao diện chat từng cuộc trò chuyện | ✅ Done |
| `src/app/calls/page.tsx` | Trang cuộc gọi + modal gọi | ✅ Done |
| `src/app/groups/page.tsx` | Trang nhóm + tạo nhóm | ✅ Done |
| `src/app/status/page.tsx` | Trang trạng thái (Stories) | ✅ Done |
| `src/app/settings/page.tsx` | Trang cài đặt đầy đủ | ✅ Done |
| `src/components/layout/Sidebar.tsx` | Navigation sidebar dọc | ✅ Done |
| `src/components/layout/ConversationList.tsx` | Danh sách cuộc trò chuyện | ✅ Done |
| `src/components/layout/ChatWindow.tsx` | Cửa sổ chat chính | ✅ Done |
| `src/components/ui/Avatar.tsx` | Avatar component với màu random | ✅ Done |
| `src/components/ui/StatusBadge.tsx` | Badge trạng thái online/offline | ✅ Done |
| `src/lib/data.ts` | Mock data + types + helpers | ✅ Done |
| `src/app/globals.css` | CSS variables theme xanh lá | ✅ Done |

## Current Focus

The template is ready. Next steps depend on user requirements:

1. What type of application to build
2. What features are needed
3. Design/branding preferences

## Quick Start Guide

### To add a new page:

Create a file at `src/app/[route]/page.tsx`:
```tsx
export default function NewPage() {
  return <div>New page content</div>;
}
```

### To add components:

Create `src/components/` directory and add components:
```tsx
// src/components/ui/Button.tsx
export function Button({ children }: { children: React.ReactNode }) {
  return <button className="px-4 py-2 bg-blue-600 text-white rounded">{children}</button>;
}
```

### To add a database:

Follow `.kilocode/recipes/add-database.md`

### To add API routes:

Create `src/app/api/[route]/route.ts`:
```tsx
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "Hello" });
}
```

## Available Recipes

| Recipe | File | Use Case |
|--------|------|----------|
| Add Database | `.kilocode/recipes/add-database.md` | Data persistence with Drizzle + SQLite |

## Pending Improvements

- [ ] Add more recipes (auth, email, etc.)
- [ ] Add example components
- [ ] Add testing setup recipe

## Session History

| Date | Changes |
|------|---------|
| Initial | Template created with base setup |
| 2026-03-23 | Built full ChatApp (WhatsApp clone): 5 pages, chat UI, calls, groups, status, settings |
