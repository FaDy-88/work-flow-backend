const { TASK_POPULATE, findTaskOrFail } = require("../../services/task.service");
const sendResponse = require("../../utils/response");
const ApiError = require("../../utils/ApiError");

const getTask = async (req, res, next) => {
  try {
    const task = await findTaskOrFail(req.params.id);

    // لازم الـ check يبقى قبل populate
    if (req.user.role === "Employee" && String(task.assignee) !== req.user.id) {
      throw new ApiError(403, "You do not have permission to view this task.");
    }

    await task.populate(TASK_POPULATE);

    return sendResponse(res, 200, "Task fetched successfully", task);
  } catch (err) {
    next(err);
  }
};

module.exports = getTask;