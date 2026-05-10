import { create } from "zustand";
import { persist } from "zustand/middleware";
import { v4 as uuidv4 } from "uuid";
import type { Task, Status, Priority } from "@/types";

interface TaskStore {
  tasks: Task[];
  _hasHydrated: boolean;
  addTask: (title: string, description: string, priority: Priority, status: Status) => void;
  updateTask: (id: string, updates: { title: string; description: string; priority: Priority; status: Status }) => void;
  updateTaskStatus: (id: string, status: Status) => void;
  deleteTask: (id: string) => void;
  reorderTasks: (tasks: Task[]) => void;
}

export const useTaskStore = create<TaskStore>()(
  persist(
    (set) => ({
      _hasHydrated: false,
      tasks: [
        {
          id: uuidv4(),
          title: "プロジェクトのセットアップ",
          description: "Next.js + TypeScript + Tailwind CSS の環境構築",
          priority: "high",
          status: "done",
          createdAt: new Date().toISOString(),
        },
        {
          id: uuidv4(),
          title: "Kanban ボードの実装",
          description: "ドラッグ&ドロップ対応のカンバンボードを作る",
          priority: "high",
          status: "in-progress",
          createdAt: new Date().toISOString(),
        },
        {
          id: uuidv4(),
          title: "テストを書く",
          description: "Vitest + Testing Library でユニットテストを追加する",
          priority: "medium",
          status: "todo",
          createdAt: new Date().toISOString(),
        },
      ],
      addTask: (title, description, priority, status) =>
        set((state) => ({
          tasks: [
            ...state.tasks,
            {
              id: uuidv4(),
              title,
              description,
              priority,
              status,
              createdAt: new Date().toISOString(),
            },
          ],
        })),
      updateTask: (id, updates) =>
        set((state) => ({
          tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...updates } : t)),
        })),
      updateTaskStatus: (id, status) =>
        set((state) => ({
          tasks: state.tasks.map((t) => (t.id === id ? { ...t, status } : t)),
        })),
      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((t) => t.id !== id),
        })),
      reorderTasks: (tasks) => set({ tasks }),
    }),
    {
      name: "taskflow-store",
      onRehydrateStorage: () => (state) => {
        if (state) state._hasHydrated = true;
      },
    }
  )
);
