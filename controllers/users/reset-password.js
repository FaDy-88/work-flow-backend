const crypto = require("crypto");
const User = require("../../model/user.model");
const ApiError = require("../../utils/ApiError");
const sendResponse = require("../../utils/response");

const resetPassword = async (req, res) => {
  if (req.params.id === req.user.id) {
    throw new ApiError(400, "Change your own password from Settings.");
  }
  const user = await User.findById(req.params.id);
  if (!user) throw new ApiError(404, "Employee not found.");

  const temporaryPassword = crypto.randomBytes(9).toString("base64url");
  user.password = temporaryPassword; // hashed by the model, old sessions expire
  await user.save();

  return sendResponse(res, 200, "Password reset.", null, { temporaryPassword });
};

module.exports = resetPassword;
