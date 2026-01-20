    const express = require("express")
    const app = express();
    require("dotenv").config();
    
    
    const { Schema, default: mongoose } = require("mongoose")
    
    const { userRouter} = require("./routes/user")
    const {courseRouter} = require("./routes/course")
    const {adminRouter} = require("./routes/admin")
    app.use(express.json());


    app.use("/admin" , adminRouter)
    app.use("/user", userRouter);
    app.use("/course", courseRouter);

async function main(){
    await mongoose.connect(process.env.MONGO_URI)
    const PORT = process.env.PORT || 3000
    app.listen(PORT, () => console.log(`Listening on port ${PORT}`))
}
main()