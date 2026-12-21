const User = require("../model/user.model");
const Notification = require("../model/notification.model");

// filter: who gets it. The person who did the action is skipped.
const notify = async (filter, actorId, data) => {
  try {
    const users = await User.find({
      $and: [filter, { _id: { $ne: actorId }, status: { $ne: "Inactive" } }],
    }).select("_id");
    await Notification.insertMany(users.map((u) => ({ ...data, user: u._id })));
  } catch (err) {
    console.error("Notification failed:", err.message);
  }
};

module.exports = notify;
