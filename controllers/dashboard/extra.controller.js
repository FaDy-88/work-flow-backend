const User = require("../../model/user.model");
const Project = require("../../model/project.model");
const Task = require("../../model/task.model");
const Leave = require("../../model/leave.model");
const Announcement = require("../../model/announcement.model");
const sendResponse = require("../../utils/response");
const { DAY, startOfWeek, startOfMonth } = require("../../utils/dates");

const ago = (date) => {
  const min = Math.floor((Date.now() - date) / 60000);
  if (min < 60) return `${min} minutes ago`;
  if (min < 1440) return `${Math.floor(min / 60)} hours ago`;
  return `${Math.floor(min / 1440)} days ago`;
};

const toAnnouncement = (a) => ({ id: a.id, announce: a.title, time: ago(a.createdAt) });
const between = (from, to) => ({ $gte: from, $lt: to });

exports.employee = async (req, res) => {
  const me = req.user;
  const week = startOfWeek();
  const month = startOfMonth(0);
  const nextMonth = startOfMonth(1);
  const mine = { assignee: me._id };
  const open = { ...mine, status: { $ne: "Completed" } };

  const [projects, tasks, announcements, ...counts] = await Promise.all([
    Project.find({ members: me._id }).limit(5),
    Task.find(mine).sort({ createdAt: -1 }).limit(5).populate("project", "name"),
    Announcement.find({ department: { $in: ["All", me.department] } })
      .sort({ createdAt: -1 })
      .limit(3),
    Task.countDocuments(open),
    Task.countDocuments({ ...open, dueDate: between(month, nextMonth) }),
    Task.countDocuments({ ...mine, status: "In Progress" }),
    Task.countDocuments({ ...mine, completedAt: between(month, nextMonth) }),
    Task.countDocuments({ ...mine, completedAt: between(startOfMonth(-1), month) }),
    Task.countDocuments({
      ...open,
      dueDate: between(week, new Date(week.getTime() + 7 * DAY)),
    }),
  ]);

  const [openTasks, tasksDueThisMonth, inProgress, completedTasksThisMonth,
    completedTasksLastMonth, tasksThisWeek] = counts;

  const leaves = ["annual", "sick", "emergency"].map((key) => {
    const { total, used } = me.leaveBalance[key];
    const name = `${key[0].toUpperCase()}${key.slice(1)} Leave`;
    return { id: key, name, total, days: total - used };
  });

  sendResponse(res, 200, "Dashboard loaded.", {
    employeeName: me.name,
    openTasks,
    tasksDueThisMonth,
    inProgress,
    completedTasksThisMonth,
    completedTasksLastMonth,
    tasksThisWeek,
    leaves,
    leaveBalance: leaves[0].days,
    projects: projects.map((p) => ({ id: p.id, name: p.name, progress: p.progress })),
    tasks: tasks.map((t) => ({
      id: t.id,
      name: t.title,
      status: t.status,
      project: t.project?.name,
    })),
    announcements: announcements.map(toAnnouncement),
  });
};

exports.admin = async (req, res) => {
  const month = startOfMonth(0);
  const active = { status: { $ne: "Inactive" } };
  const notDone = { status: { $ne: "Completed" } };

  const [totalEmployees, employeesThisMonth, activeProjects, projectsThisMonth,
    openTasks, overdue, pending, leaves, announcements, departments, newUsers] =
    await Promise.all([
      User.countDocuments(active),
      User.countDocuments({ ...active, createdAt: { $gte: month } }),
      Project.countDocuments({ status: "Active" }),
      Project.countDocuments({ createdAt: { $gte: month } }),
      Task.countDocuments(notDone),
      Task.countDocuments({ ...notDone, dueDate: { $lt: new Date() } }),
      Leave.countDocuments({ status: "Pending" }),
      Leave.find().sort({ createdAt: -1 }).limit(5).populate("employee", "name"),
      Announcement.find().sort({ createdAt: -1 }).limit(3),
      User.aggregate([
        { $match: active },
        { $group: { _id: "$department", num: { $sum: 1 } } },
      ]),
      User.find(active).sort({ createdAt: -1 }).limit(4),
    ]);

  const leaveRequests = leaves.map((l) => ({
    id: l.id,
    Name: l.employee?.name ?? "Unknown",
    type: `${l.type} Leave`,
    time: ago(l.createdAt),
    status: l.status,
  }));

  sendResponse(res, 200, "Dashboard loaded.", {
    adminName: req.user.name,
    totalEmployees,
    employeesThisMonth,
    activeProjects,
    projectsThisMonth,
    openTasks,
    overdue,
    leaveRequestsNum: pending,
    leaveRequests,
    LeaveRequest: leaveRequests,
    announcements: announcements.map(toAnnouncement),
    departments: departments.map((d) => ({
      id: d._id || "none",
      Name: d._id || "Unassigned",
      num: d.num,
      percentage: Math.round((d.num / totalEmployees) * 100),
    })),
    activities: newUsers.map((u) => ({
      id: u.id,
      name: u.name,
      action: "New employee added to the system",
      time: ago(u.createdAt),
    })),
  });
};