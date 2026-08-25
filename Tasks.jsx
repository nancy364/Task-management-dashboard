import { useState } from "react";
import {
  Plus,
  Circle,
  Clock,
  CheckCircle2,
  X,
  Trash2,
} from "lucide-react";

import { useTaskStore } from "../store/taskStore";

const Tasks = () => {
  const { tasks, addTask, deleteTask, updateTaskStatus } =
    useTaskStore();

  const [showModal, setShowModal] = useState(false);

  const [newTask, setNewTask] = useState({
    title: "",
    project: "",
    priority: "Medium",
  });

  const getStatusIcon = (status) => {
    if (status === "Completed") {
      return <CheckCircle2 size={18} className="text-green-600" />;
    }

    if (status === "In Progress") {
      return <Clock size={18} className="text-yellow-600" />;
    }

    return <Circle size={18} className="text-slate-400" />;
  };

  const handleAddTask = (e) => {
    e.preventDefault();

    if (!newTask.title || !newTask.project) return;

    addTask({
      ...newTask,
      status: "Pending",
    });

    setNewTask({
      title: "",
      project: "",
      priority: "Medium",
    });

    setShowModal(false);
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">
            Tasks
          </h2>

          <p className="text-slate-500 mt-2">
            Track and manage your tasks.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-lg hover:bg-indigo-700"
        >
          <Plus size={18} />
          New Task
        </button>
      </div>

      {/* Task List */}
      <div className="mt-8 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {tasks.map((task, index) => (
          <div
            key={task.id}
            className={`p-5 flex items-center justify-between ${
              index !== tasks.length - 1
                ? "border-b border-slate-200"
                : ""
            }`}
          >
            <div className="flex items-center gap-4">
              {getStatusIcon(task.status)}

              <div>
                <h3 className="font-semibold text-slate-800">
                  {task.title}
                </h3>

                <p className="text-sm text-slate-500 mt-1">
                  {task.project}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-sm text-slate-500">
                {task.priority}
              </span>

              <select
                value={task.status}
                onChange={(e) =>
                  updateTaskStatus(task.id, e.target.value)
                }
                className="text-sm bg-slate-100 text-slate-700 px-3 py-2 rounded-lg outline-none"
              >
                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>

              <button
                onClick={() => deleteTask(task.id)}
                className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                title="Delete task"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* New Task Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-slate-800">
                Create New Task
              </h3>

              <button
                onClick={() => setShowModal(false)}
                className="text-slate-500 hover:text-slate-800"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleAddTask} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700">
                  Task Title
                </label>

                <input
                  type="text"
                  value={newTask.title}
                  onChange={(e) =>
                    setNewTask({
                      ...newTask,
                      title: e.target.value,
                    })
                  }
                  placeholder="Enter task title"
                  className="w-full mt-1 border border-slate-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">
                  Project
                </label>

                <input
                  type="text"
                  value={newTask.project}
                  onChange={(e) =>
                    setNewTask({
                      ...newTask,
                      project: e.target.value,
                    })
                  }
                  placeholder="Enter project name"
                  className="w-full mt-1 border border-slate-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">
                  Priority
                </label>

                <select
                  value={newTask.priority}
                  onChange={(e) =>
                    setNewTask({
                      ...newTask,
                      priority: e.target.value,
                    })
                  }
                  className="w-full mt-1 border border-slate-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 text-white py-2.5 rounded-lg font-medium hover:bg-indigo-700"
              >
                Add Task
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tasks;