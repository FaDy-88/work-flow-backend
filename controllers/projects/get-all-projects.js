const { searchRegex } = require("../../utils/query");
const Project = require("../../model/project.model");
const sendResponse = require("../../utils/response");

const getAllProjects = async (req, res, next) => {
  try {
    const { status, priority, search } = req.query;
    const filter = {};

    if (req.user.role === "Employee") filter.members = req.user._id;
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (search) {
      filter.$or = [
        { name: { $regex: searchRegex(search) || /(?:)/ } },
        { description: { $regex: searchRegex(search) || /(?:)/ } },
      ];
    }

    const projects = await Project.find(filter)
      .sort({ createdAt: -1 })
      .populate("manager", "name email jobTitle")
      .populate("members", "name email jobTitle");

    return sendResponse(res, 200, "Projects fetched successfully", projects);
  } catch (err) {
    next(err);
  }
};

module.exports = getAllProjects;
