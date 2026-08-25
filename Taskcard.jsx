const TaskCard = ({ task }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-semibold text-slate-800">
            {task.title}
          </h3>

          <p className="text-sm text-slate-500 mt-1">
            {task.project}
          </p>
        </div>

        <span className="text-xs bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full">
          {task.priority}
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-sm text-slate-500">
          {task.status}
        </span>

        <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-semibold">
          N
        </div>
      </div>
    </div>
  );
};

export default TaskCard;