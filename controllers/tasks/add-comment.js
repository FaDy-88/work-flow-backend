const { TASK_POPULATE, findTaskOrFail } = require("../../services/task.service");
const notify = require("../../services/notify.service");
const ApiError = require("../../utils/ApiError");
const sendResponse = require("../../utils/response");

const addComment = async (req, res) => {
  const task = await findTaskOrFail(req.params.id);
  if (req.user.role === "Employee" && String(task.assignee) !== req.user.id) {
    throw new ApiError(403, "You do not have permission to comment on this task.");
  }

  task.comments.push({ user: req.user._id, text: req.body.text });
  await task.save();

  await notify({ _id: { $in: [task.assignee, task.createdBy] } }, req.user._id, {
    title: `${req.user.name} commented on “${task.title}”`,
    to: `/tasks/${task.code}`,
  });

  await task.populate(TASK_POPULATE);
  return sendResponse(res, 201, "Comment added", task);
};

module.exports = addComment;
