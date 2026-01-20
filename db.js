const mongoose = require("mongoose")
const { Schema } = mongoose
const ObjectId = Schema.Types.ObjectId




const userSchema = new Schema({
    firstName : String,
    LastName : String,
    email : String,
    password : String
})

const adminSchema = new Schema({
    firstName : String,
    LastName : String,
    email : String,
    password : String
})

const courseSchema = new Schema({
    title : String,
    description : String,
    price : Number,
    imageURL : String,
    creatorId : ObjectId
})

const purchaseSchema = new Schema({
    courseId : ObjectId,
    userId : ObjectId
})


const userModel = mongoose.model("users", userSchema);
const adminModel = mongoose.model("admin", adminSchema);
const courseModel = mongoose.model("courses", courseSchema);
const purchaseModel = mongoose.model("purchases", purchaseSchema);


module.exports = {
    userModel,
    adminModel,
    courseModel,
    purchaseModel
}