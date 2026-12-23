const router = require("express").Router();
const User = require("../../model/user.model");
const sendResponse = require("../../utils/response");
const { protect } = require("../../middleware/auth.middleware");

// Basic contact details that every logged-in user can see
router.get("/", protect, async (req, res) => {
  const users = await User.find({ status: { $ne: "Inactive" } })
    .select("name email phone jobTitle department role avatar.url")
    .sort({ name: 1 });
  sendResponse(res, 200, "Team loaded.", users);
});

module.exports = router;
