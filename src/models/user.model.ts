// import mongoose from "mongoose";

// interface Iuser{
//     id?:mongoose.Types.ObjectId,
//     name:string,
//     email:string,
//     password?:string,
//     mobile?:string,
//     role:"user" | "dileveryBoy" | "admin",
//     image?:string
//     location?: {
//         type: {
//             type: StringConstructor;
//             enum: string[];
//             default: string;
//         };
//         coordinates: {
//             type: NumberConstructor[];
//             default: number[];
//         };
//     },
//     socketId:string | null,
//     isOnline:boolean

// }

// const userSchema = new mongoose.Schema<Iuser>({
//     name:{
//         type:String,
//         require:true
//     },
//     email:{
//         type:String,
//         unique:true,
//         require:true
//     },
//     password:{
//         type:String,
//         require:false
//     },
//     mobile: {
//         type:String,
//         require:false
//     },
//     role:{
//         type:String,
//         enum:["user","deliveryBoy","admin"],
//         default:"user",
//         require:true
//     },
//     image:{
//         type:String
//     },
//     location:{
//         type:{
//             type:String,
//             enum:["point"],
//             default:"point"
//         },
//         coordinates:{
//             type:[Number],
//             default:[0,0]
//         }
//     },
//     socketId:{
//         type:String,
//         default:null
//     },
//     isOnline:{
//        type:Boolean,
//         default:false 
//     }
// }, {timestamps:true})

// userSchema.index({location:"2dsphere"})

// const User = mongoose.models.User || mongoose.model('User' , userSchema)

// export default User;



import mongoose from "mongoose";

interface Iuser {
  id?: mongoose.Types.ObjectId;
  name: string;
  email: string;
  password?: string;
  mobile?: string;
  role: "user" | "deliveryBoy" | "admin"; // ✅ FIX 2: fixed typo "dileveryBoy" → "deliveryBoy"
  image?: string;
  location?: {
    type: string;
    coordinates: number[];
  };
  socketId: string | null;
  isOnline: boolean;
}

const userSchema = new mongoose.Schema<Iuser>(
  {
    name: {
      type: String,
      required: true, // ✅ FIX 4: "require" → "required" (correct Mongoose option)
    },
    email: {
      type: String,
      unique: true,
      required: true, // ✅ FIX 4: "require" → "required"
    },
    password: {
      type: String,
      required: false,
    },
    mobile: {
      type: String,
      required: false,
    },
    role: {
      type: String,
      enum: ["user", "deliveryBoy", "admin"], // ✅ FIX 2: fixed typo "dileveryBoy" → "deliveryBoy"
      default: "user",
      required: true,
    },
    image: {
      type: String,
    },
    location: {
      type: {
        type: String,
        enum: ["Point"], // ✅ FIX 3: "point" → "Point" (GeoJSON requires capital P)
        default: "Point",
      },
      coordinates: {
        type: [Number],
        default: [0, 0],
      },
    },
    socketId: {
      type: String,
      default: null,
    },
    isOnline: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

userSchema.index({ location: "2dsphere" });

const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;