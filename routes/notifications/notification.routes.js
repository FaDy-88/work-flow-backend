const router = require("express").Router();
const c = require("../../controllers/notifications/notification.controller");
const { protect } = require("../../middleware/auth.middleware");
const { validateObjectId } = require("../../middleware/validate.middleware");

router.use(protect);
router.param("id", validateObjectId);

router.get("/", c.list);
router.patch("/read-all", c.markAllRead);
router.patch("/:id/read", c.markRead);

module.exports = router;
