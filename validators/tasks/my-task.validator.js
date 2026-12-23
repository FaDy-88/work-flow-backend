const { z, objectId } = require("../common");
const { TASK_STATUSES } = require("../../config/constants");

module.exports = z.object({
  status: z.enum(TASK_STATUSES).optional(),
  completedItems: z.array(objectId).optional(),
});
