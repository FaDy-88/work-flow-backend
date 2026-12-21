const { z, objectId } = require("../common");
const fields = require("./task.fields");

const checklistItem = z.object({
  _id: objectId.optional(),
  text: z.string().trim().min(1),
  completed: z.boolean(),
});

module.exports = z.object(fields).partial().extend({
  checklist: z.array(checklistItem).optional(),
});