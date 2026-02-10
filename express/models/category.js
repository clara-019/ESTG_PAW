const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
    name:{
        type: String,
        required:true,
        unique: true,
        trim: true
    },
    deleted: {
        type: Boolean,
        required: true,
        default: false,
        unique: true,
    }
});

module.exports = mongoose.model('Category',categorySchema);