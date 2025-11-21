"use client";

import { useState } from "react";
import { api } from "~/trpc/react";

export default function TaskList() {
  const [newTask, setNewTask] = useState("");

  // ⬅ FIX: Rename `task` to `tasks` for clarity
  const { data: tasks = [], refetch } = api.task.getAll.useQuery();

  const addTask = api.task.add.useMutation({
    onSuccess: () => {
      setNewTask("");
      refetch();
    },
  });

  const toggleTask = api.task.toggle.useMutation({
    onSuccess: () => refetch(),
  });

  const deleteTask = api.task.delete.useMutation({
    onSuccess: () => refetch(),
  });

  return (
    <div className="bg-raspberry-900 p-4 rounded space-y-2">
      <h3 className="text-xl text-champagne-200 font-bold mb-2">Daily Tasks</h3>

      {/* Add Task */}
      <div className="flex gap-2 mb-2">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="New task"
          className="flex-1 px-2 py-1 rounded"
        />
        <button
          onClick={() => addTask.mutate({ title: newTask })}
          className="bg-green-600 px-3 py-1 rounded hover:bg-green-500"
        >
          Add
        </button>
      </div>

      {/* Task List */}
      <ul className="space-y-1">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="flex items-center justify-between bg-raspberry-900 text-champagne-200 p-2 rounded"
          >
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={(e) =>
                  toggleTask.mutate({
                    id: task.id,
                    completed: e.target.checked,
                  })
                }
              />
              <span
                className={
                  task.completed ? "line-through text-gray-400" : ""
                }
              >
                {task.title}
              </span>
            </label>
            <button
              onClick={() => 
                deleteTask.mutate({ 
                    id: task.id })}
                    className="text-red-500 hover:text-red-400"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}