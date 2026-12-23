const { TASK_POPULATE, findTaskOrFail } = require("../../services/task.service");
const ApiError = require("../../utils/ApiError");
const sendResponse = require("../../utils/response");
const updateProjectProgress = require("./update-progress");

// The assignee can only change the status and tick checklist items.
const updateMyTask = async (req, res) => {
  const task = await findTaskOrFail(req.params.id);
  if (String(task.assignee) !== req.user.id) {
    throw new ApiError(403, "You can only update your own tasks.");
  }

  const { status, completedItems } = req.body;
  if (status !== undefined) task.status = status;
  if (completedItems !== undefined) {
    task.checklist.forEach((item) => {
      item.completed = completedItems.includes(item.id);
    });
  }

  await task.save();
  await updateProjectProgress(task.project);
  await task.populate(TASK_POPULATE);

  return sendResponse(res, 200, "Task updated successfully", task);
};

module.exports = updateMyTask;
