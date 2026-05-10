import { describe, it, expect, beforeEach } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useTaskStore } from "@/store/useTaskStore";

// localStorage をモック
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] ?? null,
    setItem: (key: string, value: string) => { store[key] = value; },
    removeItem: (key: string) => { delete store[key]; },
    clear: () => { store = {}; },
  };
})();
Object.defineProperty(window, "localStorage", { value: localStorageMock });

describe("useTaskStore", () => {
  beforeEach(() => {
    localStorageMock.clear();
    useTaskStore.setState({ tasks: [] });
  });

  it("タスクを追加できる", () => {
    const { result } = renderHook(() => useTaskStore());

    act(() => {
      result.current.addTask("テストタスク", "説明文", "high", "todo");
    });

    expect(result.current.tasks).toHaveLength(1);
    expect(result.current.tasks[0].title).toBe("テストタスク");
    expect(result.current.tasks[0].priority).toBe("high");
    expect(result.current.tasks[0].status).toBe("todo");
  });

  it("タスクのステータスを更新できる", () => {
    const { result } = renderHook(() => useTaskStore());

    act(() => {
      result.current.addTask("タスク", "", "medium", "todo");
    });

    const id = result.current.tasks[0].id;

    act(() => {
      result.current.updateTaskStatus(id, "done");
    });

    expect(result.current.tasks[0].status).toBe("done");
  });

  it("タスクを削除できる", () => {
    const { result } = renderHook(() => useTaskStore());

    act(() => {
      result.current.addTask("消えるタスク", "", "low", "todo");
    });

    const id = result.current.tasks[0].id;

    act(() => {
      result.current.deleteTask(id);
    });

    expect(result.current.tasks).toHaveLength(0);
  });

  it("存在しないIDのタスクを削除してもエラーにならない", () => {
    const { result } = renderHook(() => useTaskStore());

    act(() => {
      result.current.addTask("タスク", "", "low", "todo");
    });

    act(() => {
      result.current.deleteTask("non-existent-id");
    });

    expect(result.current.tasks).toHaveLength(1);
  });

  it("複数タスクを追加してステータスでフィルタできる", () => {
    const { result } = renderHook(() => useTaskStore());

    act(() => {
      result.current.addTask("A", "", "high", "todo");
      result.current.addTask("B", "", "medium", "in-progress");
      result.current.addTask("C", "", "low", "done");
    });

    const todos = result.current.tasks.filter((t) => t.status === "todo");
    const done = result.current.tasks.filter((t) => t.status === "done");

    expect(todos).toHaveLength(1);
    expect(done).toHaveLength(1);
    expect(todos[0].title).toBe("A");
  });
});
