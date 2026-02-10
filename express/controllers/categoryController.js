const Category = require("../models/category");
const Dish = require("../models/dish");
var categoryController ={};

categoryController.getCategories = async function(){
    return await Category.find({deleted: false});
};

categoryController.get = async function (categoryId){
    return await Category.findById(categoryId);
};

categoryController.getByName = async function (name){
    return await Category.findOne({name: name, deleted: false});
};

categoryController.save = async function ( tempCategory){
    tempCategory.deleted = false;
    const category = new Category(tempCategory);
    return await category.save();

};

categoryController.remove = async function(categoryId){
    // 1. Busca a categoria padrão "Others"
    const defaultCategory = await Category.findOne({ name: "Other", deleted: false });
    if(!defaultCategory) {
      throw new Error("Not Found");
    }

    await Dish.updateMany(
      { category: categoryId },
      { $set: { category: defaultCategory._id } }
    );

    // 3. Marca a categoria como deletada (soft delete)
    return await Category.findOneAndUpdate(
      { _id: categoryId, deleted: false },
      { $set: { deleted: true } },
      { new: true }
    );
};

categoryController.update = async function (category,categoryId){
    return await Category.findByIdAndUpdate(
categoryId,
{$set:{name:category.name} },
{$new:true }
);
};

module.exports = categoryController;