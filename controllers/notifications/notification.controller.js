const Notification = require("../../model/notification.model");
const sendResponse = require("../../utils/response");

exports.list = async (req, res) => {
  const items = await Notification.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .limit(30);
  sendResponse(res, 200, "Notifications loaded.", items);
};

exports.markRead = async (req, res) => {
  await Notification.updateOne(
    { _id: req.params.id, user: req.user._id },
    { read: true },
  );
  sendResponse(res, 200, "Marked as read.");
};

exports.markAllRead = async (req, res) => {
  await Notification.updateMany({ user: req.user._id, read: false }, { read: true });
  sendResponse(res, 200, "All marked as read.");
};
