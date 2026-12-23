const { z } = require("../common");

module.exports = z.object({
  text: z.string().trim().min(1, "Comment is required.").max(1000),
});
