const express = require("express");
const router = express.Router();
const adminRouteMw = require("../routesMw/adminRouteMw");
const routeAutorizationController = require("../controllers/routeAutorizationController");
//PRECISA DE MIDDLEWARE DE VALIDAÇÃO DE ADMIN

router.get(
  "/",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isAdmin,
  adminRouteMw.dashbord
);

router.get(
  "/validate",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isAdmin,
  adminRouteMw.getValidateRes
);

router.get(
  "/validate/:id",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isAdmin,
  adminRouteMw.validateRes
);
router.get(
  "/categories",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isAdmin,
 adminRouteMw.listCategories
 );

router.get(
  "/categories/create",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isAdmin,
  adminRouteMw.createCategory
);


router.get("/categories",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isAdmin,
 adminRouteMw.listCategories
);

router.post("/categories/save",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isAdmin,
  adminRouteMw.saveCategory
);

router.get("/categories/:id/edit",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isAdmin,
  adminRouteMw.editCategories
);

router.post("/categories/:id/update",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isAdmin,
  adminRouteMw.updateCategory
);

router.put("/categories/:id",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isAdmin,
  adminRouteMw.updateCategory
);

router.post("/categories/:id/remove",
  routeAutorizationController.verifyTokenAndRole,
  routeAutorizationController.isAdmin,
  adminRouteMw.removeCategory
);

module.exports = router;
