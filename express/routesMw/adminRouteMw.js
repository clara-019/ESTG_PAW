const userController = require("../controllers/userController");
const restaurantController = require("../controllers/restaurantController");
const categoryController = require("../controllers/categoryController");

var adminRouteMw = {}

adminRouteMw.dashbord = async function (req, res) {
  try {
    res.render("../views/adminMenu", { 
      admins: await userController.getAdmins(), 
      title: "Admin",
      isWorker: false,
      isRestaurant: false,
      homePath: "/admin" 
    });
  } catch (err) {
    console.log(err);
    res.status(404).render("../views/error", { message: err });
  }
};

adminRouteMw.getValidateRes = async function (req, res) {
  try {
    res.render("../views/validateRes", {
      admins: await userController.getAdmins(),
      restaurants: await restaurantController.getAllInvalid(),
      title: "Validate Restaurants",
      isWorker: false,
      isRestaurant: false,
      homePath: "/admin",
    });
  } catch (err) {
    console.log(err);
    res.status(404).render("../views/error", { message: err });
  }
};

adminRouteMw.validateRes = async function (req, res) {
  try {
    await restaurantController.setAsValid(req.params.id);
    res.redirect("/admin/validate");
  } catch (err) {
    console.log(err);
    res.status(404).render("../views/error", { message: err });
  }
};

adminRouteMw.createCategory = async function (req, res) {
  res.render("../views/Category/createCategory", 
    {title: "Create Category"})

};

adminRouteMw.saveCategory = async function (req, res) {
  try{
    await categoryController.save(req.body);
    res.redirect("/admin/categories");
  }catch (err) {
    console.log(err);
    res.status(400).render("../views/error", { message: err });
  }
};

adminRouteMw.removeCategory = async function (req, res) {
  try {
    await categoryController.remove(req.params.id);
    res.redirect("/admin/categories");
  } catch (err) {
    console.log(err);
    res.status(404).render("../views/error", { message: err });
  }
}

adminRouteMw.editCategories = async function (req, res) {
  try {
    const category = await categoryController.get(req.params.id);
    res.render("../views/Category/editCategory", { category, title: "Edit Category" });
  } catch (err) {
    console.log(err);
    res.status(404).render("../views/error", { message: err });
  }
};

adminRouteMw.updateCategory = async function (req, res) {
  try {
    await categoryController.update(req.body, req.params.id);
    res.redirect("/admin/categories");
  } catch (err) {
    console.log(err);
    res.status(404).render("../views/error", { message: err });
  }
};

adminRouteMw.listCategories = async function (req, res) {
  try {
    const categories = await categoryController.getCategories();
    res.render("../views/Category/category", {
      title: "Categories",
      categories
    });
  } catch (err) {
    res.status(500).render("../views/error", { message: err });
  }
};


module.exports = adminRouteMw;
