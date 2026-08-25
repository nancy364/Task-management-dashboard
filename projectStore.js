import { create } from "zustand";

export const useProjectStore = create((set) => ({
  projects: [
    {
      id: 1,
      name: "Website Redesign",
      description: "Redesign the company website.",
      progress: 75,
      tasks: 12,
    },
    {
      id: 2,
      name: "Mobile App",
      description: "Build the new mobile application.",
      progress: 50,
      tasks: 8,
    },
    {
      id: 3,
      name: "Marketing Campaign",
      description: "Plan and launch the next campaign.",
      progress: 30,
      tasks: 6,
    },
  ],

  addProject: (project) =>
    set((state) => ({
      projects: [
        ...state.projects,
        {
          ...project,
          id: Date.now(),
          progress: 0,
          tasks: 0,
        },
      ],
    })),

  deleteProject: (id) =>
    set((state) => ({
      projects: state.projects.filter(
        (project) => project.id !== id
      ),
    })),
}));