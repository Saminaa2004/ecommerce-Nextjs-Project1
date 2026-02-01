import mongoose from "mongoose";

interface Iuser{
    id?:mongoose.Types.ObjectId,
    name:string,
    email:string,
    password?:string,
    mobile?:string,
    role:"user" | "dileveyBoy" | "admin",
    image?:string
}

const userSchema = new mongoose.Schema<Iuser>({
    name:{
        type:String,
        require:true
    },
    email:{
        type:String,
        unique:true,
        require:true
    },
    password:{
        type:String,
        require:false
    },
    role:{
        type:String,
        enum:["user","deliveryBoy","admin"],
        default:"user",
        require:true
    },
    image:{
        type:String
    }
}, {timestamps:true})

const User = mongoose.models.User || mongoose.model('User' , userSchema)

export default User;