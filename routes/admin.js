

const express = require("express");
const {adminModel, courseModel} = require("../db")
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const {adminMiddleware} = require('../middleware/admin')
const adminRouter = express.Router();
const {JWT_ADMIN_PASSWORD} = require("../config")


    adminRouter.post("/signup", async function(req , res){
        const {firstName , LastName , email , password} = req.body;

        const hashedPass = await bcrypt.hash(password,5);
        await adminModel.create({
            firstName,
            LastName,
            email,
            password :hashedPass
        })

        res.json({
            message : "Signed Up Successfully"
        })
    })
    adminRouter.post("/signin", async function(req , res){
            const {email , password} = req.body;

            const admin = await adminModel.findOne({
                email: email,

            })
            if(!admin){
                 return res.status(403).send({
            message: "Incorrect credentials"
                });
             }
             const isPasswordCorrect = await bcrypt.compare(password, admin.password);

             if (!isPasswordCorrect) {
                 return res.status(403).send({
                     message: "Incorrect credentials"
                 });
             }

            if(admin){
                const token = jwt.sign({
                    id : admin._id
                }, JWT_ADMIN_PASSWORD);

                res.send({
                    token: token
                })
            }
            else{
                res.status(403).send({
                    message : "Incorrect credentials"
                })
            }


    })
    adminRouter.post("/createCourse" , adminMiddleware, async function(req, res){
        const adminId  = req.userId;

        const { title , description , price , imageURL , creatorId} = req.body;

        const course = await courseModel.create({
            title,
            description,
            price ,
            imageURL ,
            creatorId : adminId
        })
        res.json({
            message : "Course created successfully",
            courseId : course._id
        })

    })
    adminRouter.put("/updateCourse" , adminMiddleware , async function(req, res){
        const adminId   = req.userId;
        const { title , description , price , imageURL , courseId} = req.body;

        const course =  await courseModel.updateOne({
            _id : courseId,
            creatorId : adminId
        },{
            title,
            description,
            price ,
            imageURL 
        })

        res.json({
            message: "Course updated Succesfully",
            courseId : course._id
        })
    })
    adminRouter.get("/course/bulk" , adminMiddleware, async function(req, res){
            const adminId   = req.userId;

            const courses = await courseModel.find({
                creatorId : adminId
            })
            res.json({
                messgae : "Your courses",
                courses
            })

        })






module.exports = {
    adminRouter
}