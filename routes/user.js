const express = require("express")
const {userModel, purchaseModel, courseModel} = require("../db")
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const {JWT_USER_PASSWORD} = require("../config");
const { userMiddleware } = require("../middleware/user");

 const userRouter = express.Router();


    userRouter.post("/signup", async function(req , res){
        const {firstName , LastName , email , password} = req.body;

        const hashedPass = await bcrypt.hash(password,5);
        await userModel.create({
            firstName,
            LastName,
            email,
            password :hashedPass
        })

        res.json({
            message : "Signed Up Successfully"
        })
    })
     userRouter.post("/signin", async function(req , res){
            const {email , password} = req.body;

            const user = await userModel.findOne({
                email: email,

            })
            if(!user){
                 return res.status(403).send({
            message: "Incorrect credentials"
                });
             }
             const isPasswordCorrect = await bcrypt.compare(password, user.password);

             if (!isPasswordCorrect) {
                 return res.status(403).send({
                     message: "Incorrect credentials"
                 });
             }

            if(user){
                const token = jwt.sign({
                    id : user._id
                }, JWT_USER_PASSWORD);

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
     userRouter.get("/purchases", userMiddleware, async function(req , res){
        const userId = req.userId;
        const purchases = await purchaseModel.find({
            userId
        })
        const courseData = await courseModel.find({
            _id : {$in : purchases.map( x =>x.courseId)}
        })
        res.json({
            purchases,
            courseData
        })
     })

module.exports = {
    userRouter 
}