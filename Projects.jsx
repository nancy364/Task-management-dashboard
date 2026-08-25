import { Plus, FolderKanban, Trash2, X } from "lucide-react";
import { useState } from "react";
import { useProjectStore } from "../store/projectStore";

const Projects = () => {
  const { projects, addProject, deleteProject } =
    useProjectStore();

  const [showModal, setShowModal] = useState(false);

  const [newProject, setNewProject] = useState({
    name: "",
    description: "",
  });

  const handleAddProject = (e) => {
    e.preventDefault();

    if (!newProject.name || !newProject.description) return;

    addProject(newProject);

    setNewProject({
      name: "",
      description: "",
    });

    setShowModal(false);
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">
            Projects
          </h2>

          <p className="text-slate-500 mt-2">
            Manage all your projects in one place.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-lg hover:bg-indigo-700"
        >
          <Plus size={18} />
          New Project
        </button>
      </div>

      {/* Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-indigo-50 rounded-lg">
                  <FolderKanban
                    className="text-indigo-600"
                    size={22}
                  />
                </div>

                <h3 className="font-semibold text-lg text-slate-800">
                  {project.name}
                </h3>
              </div>

              <button
                onClick={() => deleteProject(project.id)}
                className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
              >
                <Trash2 size={18} />
              </button>
            </div>

            <p className="text-sm text-slate-500 mt-4">
              {project.description}
            </p>

            <div className="flex justify-between text-sm mt-6">
              <span className="text-slate-500">
                Progress
              </span>

              <span className="font-semibold">
                {project.progress}%
              </span>
            </div>

            <div className="w-full bg-slate-200 rounded-full h-2 mt-2">
              <div
                className="bg-indigo-600 h-2 rounded-full"
                style={{
                  width: `${project.progress}%`,
                }}
              />
            </div>

            <p className="text-sm text-slate-500 mt-4">
              {project.tasks} tasks
            </p>
          </div>
        ))}
      </div>

      {/* New Project Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-slate-800">
                Create New Project
              </h3>

              <button
                onClick={() => setShowModal(false)}
                className="text-slate-500 hover:text-slate-800"
              >
                <X size={22} />
              </button>
            </div>

            <form
              onSubmit={handleAddProject}
              className="space-y-4"
            >
              <div>
                <label className="text-sm font-medium text-slate-700">
                  Project Name
                </label>

                <input
                  type="text"
                  value={newProject.name}
                  onChange={(e) =>
                    setNewProject({
                      ...newProject,
                      name: e.target.value,
                    })
                  }
                  placeholder="Enter project name"
                  className="w-full mt-1 border border-slate-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">
                  Description
                </label>

                <textarea
                  value={newProject.description}
                  onChange={(e) =>
                    setNewProject({
                      ...newProject,
                      description: e.target.value,
                    })
                  }
                  placeholder="Enter project description"
                  rows="3"
                  className="w-full mt-1 border border-slate-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 text-white py-2.5 rounded-lg font-medium hover:bg-indigo-700"
              >
                Add Project
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;