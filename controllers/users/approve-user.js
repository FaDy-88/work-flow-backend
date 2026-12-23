const User = require("../../model/user.model");
const ApiError = require("../../utils/ApiError");
const sendResponse = require("../../utils/response");

const approveUser = async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, { approved: true });
  if (!user) throw new ApiError(404, "Employee not found.");
  return sendResponse(res, 200, "Account approved.");
};

module.exports = approveUser;
