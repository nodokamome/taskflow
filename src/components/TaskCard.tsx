"use client";

import { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Task } from "@/types";
import { useTaskStore } from "@/store/useTaskStore";
import { EditTaskModal } from "./EditTaskModal";
import { DeleteConfirmModal } from "./DeleteConfirmModal";

const priorityConfig = {
  high: { label: "高", className: "bg-red-100 text-red-700" },
  medium: { label: "中", className: "bg-yellow-100 text-yellow-700" },
  low: { label: "低", className: "bg-green-100 text-green-700" },
} as const;

interface Props {
  task: Task;
}

export function TaskCard({ task }: Props) {
  const deleteTask = useTaskStore((s) => s.deleteTask);
  const [showEdit, setShowEdit] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  const p = priorityConfig[task.priority];

  return (
    <>
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      suppressHydrationWarning
      className="group cursor-grab rounded-xl border border-gray-200 bg-white p-4 shadow-sm hover:shadow-md active:cursor-grabbing"
    >
      <div className="flex items-start justify-between gap-2">
        <p className="flex-1 text-sm font-semibold text-gray-800 leading-snug">
          {task.title}
        </p>
        <div className="flex shrink-0 items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowEdit(true);
              }}
              onPointerDown={(e) => e.stopPropagation()}
              className="rounded p-0.5 text-gray-300 hover:text-indigo-400"
              aria-label="タスクを編集"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536M9 13l6.586-6.586a2 2 0 112.828 2.828L11.828 15.828A2 2 0 0110 16H8v-2a2 2 0 01.586-1.414L9 13z" />
              </svg>
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setConfirmDelete(true);
              }}
              onPointerDown={(e) => e.stopPropagation()}
              className="rounded p-0.5 text-gray-300 hover:text-red-400"
              aria-label="タスクを削除"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
      </div>
      {task.description && (
        <p className="mt-1.5 text-xs text-gray-500 line-clamp-2">
          {task.description}
        </p>
      )}
      <div className="mt-3 flex items-center justify-between">
        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${p.className}`}>
          {p.label}
        </span>
        <span className="text-xs text-gray-400">
          {new Date(task.createdAt).toLocaleDateString("ja-JP", {
            month: "short",
            day: "numeric",
          })}
        </span>
      </div>
    </div>
    {showEdit && <EditTaskModal task={task} onClose={() => setShowEdit(false)} />}
    {confirmDelete && (
      <DeleteConfirmModal
        title={task.title}
        onConfirm={() => deleteTask(task.id)}
        onCancel={() => setConfirmDelete(false)}
      />
    )}
  </>
  );
}
