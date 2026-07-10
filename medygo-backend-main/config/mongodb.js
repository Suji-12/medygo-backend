import mongoose, { mongo } from "mongoose";

const connectDB = async ( ) => {

    // mongoose.connection.on("connected", () => {
    //     console.log("Database Connected");
    // })
    // await mongoose.connect(`${process.env.MONGODB_URI}/medygo`)
    
    // ----------  We can do in this form also  -----------
    mongoose.connect(`${process.env.MONGODB_URI}/medygo`).then(() => {
        console.log("Database Connected");
    }).catch((err) => {
        console.log(err.message);
    })
}


export default connectDB;