const router = require("express").Router();
const dashboard = require("../../controllers/dashboard");
const extra = require("../../controllers/dashboard/extra.controller");
const { protect } = require("../../middleware/auth.middleware");
const authorize = require("../../middleware/authorize.middleware");

router.use(protect);

router.get(
  "/manager",
  authorize("dashboard:manager"),
  dashboard.getManagerDashboard,
);
router.get("/employee", authorize("dashboard:employee"), extra.employee);
router.get("/admin", authorize("dashboard:admin"), extra.admin);

module.exports = router;
