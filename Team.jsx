import { Mail, UserPlus } from "lucide-react";

const Team = () => {
  const members = [
    {
      name: "Nancy Jha",
      role: "Project Manager",
      email: "nancy@example.com",
    },
    {
      name: "Aarav Sharma",
      role: "Frontend Developer",
      email: "aarav@example.com",
    },
    {
      name: "Priya Verma",
      role: "UI/UX Designer",
      email: "priya@example.com",
    },
    {
      name: "Rahul Singh",
      role: "Backend Developer",
      email: "rahul@example.com",
    },
  ];

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">
            Team
          </h2>

          <p className="text-slate-500 mt-2">
            Manage your team members and collaborators.
          </p>
        </div>

        <button className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-lg hover:bg-indigo-700">
          <UserPlus size={18} />
          Add Member
        </button>
      </div>

      {/* Team Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
        {members.map((member) => (
          <div
            key={member.email}
            className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm text-center"
          >
            <div className="w-16 h-16 mx-auto rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 text-xl font-bold">
              {member.name.charAt(0)}
            </div>

            <h3 className="font-semibold text-lg text-slate-800 mt-4">
              {member.name}
            </h3>

            <p className="text-sm text-indigo-600 mt-1">
              {member.role}
            </p>

            <div className="flex items-center justify-center gap-2 text-sm text-slate-500 mt-4">
              <Mail size={16} />
              {member.email}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Team;