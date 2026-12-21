const mongoose = require("mongoose");
const jsonOptions = require("./json.options");

const notificationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    to: { type: String, default: "" },
    read: { type: Boolean, default: false },
  },
  { timestamps: true },
);

notificationSchema.index({ user: 1, createdAt: -1 });
notificationSchema.set("toJSON", jsonOptions());

module.exports = mongoose.model("Notification", notificationSchema);
