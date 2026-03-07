// import mongoose from "mongoose";

// export interface IOrder{
//     _id?:mongoose.Types.ObjectId,
//     user:mongoose.Types.ObjectId,
//     item:[
//         {
//             grocery:mongoose.Types.ObjectId,
//             quantity:number,
//             name: string,
//             category: string,
//             unit: string,
//             price: string,
//             image: string,
//     }
//     ],
//     isPaid:boolean,
//     totalAmount:number
//     paymentMethod:"cod" | "online",
//     address:{
//         fullname:string,
//         mobile:string,
//         city:string,
//         state:string,
//         pincode:string,
//         fullAddress:string,
//         latitude:number,
//         longitude:number,
//     },
//     assignment?:mongoose.Types.ObjectId,
//     assignedDeliveryBoy?:mongoose.Types.ObjectId,
//     status:"pending"|"out of delivery"|"deliverd"
//     createdAt?: Date
//     updatedAt?: Date
// }

// const orderSchema = new mongoose.Schema<IOrder>({

//     user:{
//         type:mongoose.Types.ObjectId,
//         ref:"User",
//         required:true
//     },
//     item:[
//         {
//             grocery:{
//                 type: mongoose.Types.ObjectId,
//                 ref:"Grocery",
//                 required:true
//             },
//             quantity:Number,
//             name: String,
//             category: String,
//             unit: String,
//             price: String,
//             image: String,
//         }
//     ],
//     assignedDeliveryBoy:{
//         type:mongoose.Types.ObjectId,
//         ref:"User"
//     },
//     assignment:{
//         type:mongoose.Types.ObjectId,
//         ref:"DeliveryAssignment",
//         default:null
//     },
//     isPaid:{
//         type:Boolean,
//         default:false
//     },
//     paymentMethod:{
//         type: String,
//         enum:["cod" , "online"],
//         default:"cod"
//     },
//     totalAmount:Number,
//     address:{
//         fullname:String,
//         mobile:String,
//         city:String,
//         state:String,
//         pincode:String,
//         fullAddress:String,
//         latitude:Number,
//         longitude:Number,
//     },
//     status:{
//         type:String,
//         enum:["pending","out of delivery","deliverd"],
//         default:"pending"
//     }

// },{timestamps:true})

// const Order = mongoose.models.Order || mongoose.model("Order",orderSchema)
// export default Order



import mongoose from "mongoose";

export interface IOrder {
  _id?: mongoose.Types.ObjectId;
  user: mongoose.Types.ObjectId;
  item: [  // ✅ NOTE: kept as "item" (singular) — matches your DB schema
    {
      grocery: mongoose.Types.ObjectId;
      quantity: number;
      name: string;
      category: string;
      unit: string;
      price: string;
      image: string;
    }
  ];
  isPaid: boolean;
  totalAmount: number;
  paymentMethod: "cod" | "online";
  address: {
    fullname: string;
    mobile: string;
    city: string;
    state: string;
    pincode: string;
    fullAddress: string;
    latitude: number;
    longitude: number;
  };
  assignment?: mongoose.Types.ObjectId;
  assignedDeliveryBoy?: mongoose.Types.ObjectId;
  status: "pending" | "out of delivery" | "deliverd";
  createdAt?: Date;
  updatedAt?: Date;
}

const orderSchema = new mongoose.Schema<IOrder>(
  {
    user: {
      type: mongoose.Types.ObjectId,
      ref: "User",
      required: true, // ✅ FIX 4: "require" → "required"
    },
    item: [
      {
        grocery: {
          type: mongoose.Types.ObjectId,
          ref: "Grocery",
          required: true, // ✅ FIX 4: "require" → "required"
        },
        quantity: Number,
        name: String,
        category: String,
        unit: String,
        price: String,
        image: String,
      },
    ],
    assignedDeliveryBoy: {
      type: mongoose.Types.ObjectId,
      ref: "User",
    },
    assignment: {
      type: mongoose.Types.ObjectId,
      ref: "DeliveryAssignment",
      default: null,
    },
    isPaid: {
      type: Boolean,
      default: false,
    },
    paymentMethod: {
      type: String,
      enum: ["cod", "online"],
      default: "cod",
    },
    totalAmount: Number,
    address: {
      fullname: String,
      mobile: String,
      city: String,
      state: String,
      pincode: String,
      fullAddress: String,
      latitude: Number,
      longitude: Number,
    },
    status: {
      type: String,
      enum: ["pending", "out of delivery", "deliverd"],
      default: "pending",
    },
  },
  { timestamps: true }
);

const Order = mongoose.models.Order || mongoose.model("Order", orderSchema);
export default Order;