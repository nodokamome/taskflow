"use client";

import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import type { Task, Status } from "@/types";
import { TaskCard } from "./TaskCard";

const columnConfig: Record<Status, { label: string; accent: string; dot: string }> = {
  todo: {
    label: "Todo",
    accent: "border-gray-300",
    dot: "bg-gray-400",
  },
  "in-progress": {
    label: "In Progress",
    accent: "border-indigo-400",
    dot: "bg-indigo-500",
  },
  done: {
    label: "Done",
    accent: "border-emerald-400",
    dot: "bg-emerald-500",
  },
};

interface Props {
  id: Status;
  tasks: Task[];
}

export function Column({ id, tasks }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id });
  const config = columnConfig[id];

  return (
    <div
      className={`flex flex-col rounded-2xl border-2 bg-gray-50 transition-colors ${
        isOver ? "border-indigo-400 bg-indigo-50" : config.accent
      }`}
    >
      {/* ヘッダー */}
      <div className="flex items-center gap-2 px-4 py-3">
        <span className={`h-2.5 w-2.5 rounded-full ${config.dot}`} />
        <h2 className="font-semibold text-gray-700">{config.label}</h2>
        <span className="ml-auto rounded-full bg-gray-200 px-2 py-0.5 text-xs font-medium text-gray-600">
          {tasks.length}
        </span>
      </div>

      {/* タスクリスト */}
      <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
        <div
          ref={setNodeRef}
          className="flex flex-1 flex-col gap-3 p-3 min-h-50"
        >
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
          {tasks.length === 0 && (
            <div className="flex flex-1 items-center justify-center rounded-xl border-2 border-dashed border-gray-200 py-8 text-xs text-gray-400">
              ここにドロップ
            </div>
          )}
        </div>
      </SortableContext>
    </div>
  );
}
