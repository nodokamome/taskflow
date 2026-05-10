"use client";

import { useState } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import type { Status, Task } from "@/types";
import { useTaskStore } from "@/store/useTaskStore";
import { Column } from "./Column";
import { TaskCard } from "./TaskCard";
import { AddTaskModal } from "./AddTaskModal";

const COLUMNS: Status[] = ["todo", "in-progress", "done"];

export function KanbanBoard() {
  const { tasks, updateTaskStatus, reorderTasks, _hasHydrated } = useTaskStore();
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [showModal, setShowModal] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  );

  const tasksByStatus = (status: Status) =>
    tasks.filter((t) => t.status === status);

  const handleDragOver = (event: DragOverEvent) => {
    const { over } = event;
    if (!over) return;

    const overStatus = COLUMNS.includes(over.id as Status)
      ? (over.id as Status)
      : tasks.find((t) => t.id === over.id)?.status;

    if (!overStatus || !activeTask) return;
    if (activeTask.status !== overStatus) {
      updateTaskStatus(activeTask.id, overStatus);
      setActiveTask((prev) => prev ? { ...prev, status: overStatus } : prev);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveTask(null);
    if (!over || active.id === over.id) return;

    const activeIndex = tasks.findIndex((t) => t.id === active.id);
    const overIndex = tasks.findIndex((t) => t.id === over.id);
    if (activeIndex !== -1 && overIndex !== -1) {
      reorderTasks(arrayMove(tasks, activeIndex, overIndex));
    }
  };

  const totalDone = tasks.filter((t) => t.status === "done").length;
  const progress = tasks.length > 0 ? Math.round((totalDone / tasks.length) * 100) : 0;

  if (!_hasHydrated) {
    return (
      <div className="min-h-screen bg-linear-to-br from-slate-100 to-indigo-50">
        <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
          <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
            <div>
              <div className="h-7 w-28 rounded bg-gray-200 animate-pulse" />
              <div className="mt-1 h-3 w-20 rounded bg-gray-100 animate-pulse" />
            </div>
            <div className="h-9 w-28 rounded-xl bg-gray-200 animate-pulse" />
          </div>
          <div className="h-1 bg-gray-100" />
        </header>
        <main className="mx-auto max-w-6xl px-6 py-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-2xl border-2 border-gray-200 bg-gray-50 p-4 space-y-3">
                <div className="h-5 w-24 rounded bg-gray-200 animate-pulse" />
                {[0, 1].map((j) => (
                  <div key={j} className="rounded-xl border border-gray-200 bg-white p-4 space-y-2">
                    <div className="h-4 w-3/4 rounded bg-gray-200 animate-pulse" />
                    <div className="h-3 w-1/2 rounded bg-gray-100 animate-pulse" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-100 to-indigo-50">
      {/* ヘッダー */}
      <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-indigo-600">TaskFlow</h1>
            <p className="text-xs text-gray-500 mt-0.5">
              {tasks.length} タスク &mdash; {progress}% 完了
            </p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 transition-colors"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            タスクを追加
          </button>
        </div>
        {/* プログレスバー */}
        <div className="h-1 bg-gray-100">
          <div
            className="h-full bg-indigo-500 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      {/* カンバン */}
      <main className="mx-auto max-w-6xl px-6 py-8">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={(e) => {
            const task = tasks.find((t) => t.id === e.active.id);
            if (task) setActiveTask(task);
          }}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {COLUMNS.map((status) => (
              <Column key={status} id={status} tasks={tasksByStatus(status)} />
            ))}
          </div>

          <DragOverlay>
            {activeTask && (
              <div className="rotate-2 scale-105">
                <TaskCard task={activeTask} />
              </div>
            )}
          </DragOverlay>
        </DndContext>
      </main>

      {showModal && <AddTaskModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
