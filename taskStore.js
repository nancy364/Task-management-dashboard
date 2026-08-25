import { create } from "zustand";

export const useTaskStore = create((set) => ({
  tasks: [
    {
      id: 1,
      title: "Design dashboard UI",
      project: "Website Redesign",
      priority: "High",
      status: "In Progress",
    },
    {
      id: 2,
      title: "Create login page",
      project: "Mobile App",
      priority: "Medium",
      status: "Pending",
    },
    {
      id: 3,
      title: "Setup authentication",
      project: "Website Redesign",
      priority: "High",
      status: "Completed",
    },
    {
      id: 4,
      title: "Create project API",
      project: "Mobile App",
      priority: "Low",
      status: "Pending",
    },
  ],

  addTask: (task) =>
    set((state) => ({
      tasks: [
        ...state.tasks,
        {
          ...task,
          id: Date.now(),
        },
      ],
    })),

  deleteTask: (id) =>
    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== id),
    })),
  updateTaskStatus: (id, status) =>
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id ? { ...task, status } : task
      ),
    })),
}));
