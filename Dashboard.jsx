import {
  CheckCircle2,
  Clock3,
  ListTodo,
  FolderKanban,
  BarChart3,
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { useTaskStore } from "../store/taskStore";

const Dashboard = () => {
  const { tasks } = useTaskStore();

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const completionRate =
    totalTasks > 0
      ? Math.round((completedTasks / totalTasks) * 100)
      : 0;

  const stats = [
    {
      title: "Total Tasks",
      value: totalTasks,
      icon: ListTodo,
      description: "All assigned tasks",
    },
    {
      title: "Completed",
      value: completedTasks,
      icon: CheckCircle2,
      description: "Tasks completed",
    },
    {
      title: "In Progress",
      value: inProgressTasks,
      icon: Clock3,
      description: "Currently working",
    },
    {
      title: "Pending",
      value: pendingTasks,
      icon: FolderKanban,
      description: "Waiting to start",
    },
  ];

  const chartData = [
    {
      name: "Pending",
      tasks: pendingTasks,
    },
    {
      name: "In Progress",
      tasks: inProgressTasks,
    },
    {
      name: "Completed",
      tasks: completedTasks,
    },
  ];

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">
            Dashboard
          </h2>

          <p className="text-slate-500 mt-2">
            Welcome back! Here's an overview of your work.
          </p>
        </div>

        <div className="bg-white border border-slate-200 px-4 py-3 rounded-xl">
          <p className="text-xs text-slate-500">
            Completion Rate
          </p>

          <p className="text-xl font-bold text-indigo-600">
            {completionRate}%
          </p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 hover:shadow-md transition"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    {stat.title}
                  </p>

                  <h3 className="text-3xl font-bold text-slate-800 mt-2">
                    {stat.value}
                  </h3>

                  <p className="text-xs text-slate-400 mt-2">
                    {stat.description}
                  </p>
                </div>

                <div className="p-3 bg-indigo-50 rounded-xl">
                  <Icon
                    size={23}
                    className="text-indigo-600"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Analytics */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-indigo-50 rounded-lg">
              <BarChart3
                size={20}
                className="text-indigo-600"
              />
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-800">
                Task Overview
              </h3>

              <p className="text-sm text-slate-500">
                Current task distribution
              </p>
            </div>
          </div>

          <div className="w-full h-72">
            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="name" />

                <YAxis allowDecimals={false} />

                <Tooltip />

                <Bar
                  dataKey="tasks"
                  fill="#4f46e5"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Summary */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <h3 className="text-xl font-semibold text-slate-800">
            Task Summary
          </h3>

          <div className="mt-6 space-y-6">
            <div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">
                  Completed
                </span>

                <span className="font-semibold">
                  {completedTasks}/{totalTasks}
                </span>
              </div>

              <div className="w-full bg-slate-200 h-2 rounded-full mt-2">
                <div
                  className="bg-green-500 h-2 rounded-full"
                  style={{
                    width: `${completionRate}%`,
                  }}
                />
              </div>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">
                In Progress
              </span>

              <span className="font-semibold text-yellow-600">
                {inProgressTasks}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">
                Pending
              </span>

              <span className="font-semibold text-slate-600">
                {pendingTasks}
              </span>
            </div>

            <div className="flex justify-between pt-4 border-t">
              <span className="font-medium text-slate-700">
                Total
              </span>

              <span className="font-bold text-indigo-600">
                {totalTasks}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Tasks */}
      <div className="mt-8 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold text-slate-800">
            Recent Tasks
          </h3>

          <span className="text-sm text-slate-400">
            Latest 5
          </span>
        </div>

        <div className="mt-5 space-y-3">
          {tasks.length === 0 ? (
            <p className="text-slate-500 text-sm">
              No tasks available yet.
            </p>
          ) : (
            tasks.slice(-5).map((task) => (
              <div
                key={task.id}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b last:border-b-0 pb-3"
              >
                <span className="text-slate-700 font-medium">
                  {task.title}
                </span>

                <span className="text-sm bg-slate-100 text-slate-700 px-3 py-1 rounded-full w-fit">
                  {task.status}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;