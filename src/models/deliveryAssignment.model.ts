// import mongoose from "mongoose";

// interface IDeliveryAssignment{
//     _id?:mongoose.Types.ObjectId
//     order:mongoose.Types.ObjectId
//     broadcastedTo:mongoose.Types.ObjectId[]
//     assignedTo:mongoose.Types.ObjectId
//     status:"broadcasted" | "assigned" | "completed"
//     aacceptedAt:Date
//     createdAt?:Date
//     updatedAt?:Date
// }

// const deliveryAssignmentSchema = new mongoose.Schema<IDeliveryAssignment>({
//     order:{
//         type:mongoose.Types.ObjectId,
//         ref:"Order"
//     },
//     broadcastedTo:[
//         {
//         type:mongoose.Types.ObjectId,
//         ref:"User"
//         }
//     ],
//     assignedTo:{
//         type:mongoose.Types.ObjectId,
//         ref:"User"
//     },
//     status:{
//         type:String,
//         enum:["broadcasted" , "assigned"  ,"completed"],
//         default:"broadcasted"
//     },
//     aacceptedAt:{
//         type:Date
//     },
// },{timestamps:true})


// const DeliveryAssignment = mongoose.models.DeliveryAssignment || mongoose.model("DeliveryAssignment" , deliveryAssignmentSchema)

// export default DeliveryAssignment;

import mongoose from "mongoose";

interface IDeliveryAssignment {
  _id?: mongoose.Types.ObjectId;
  order: mongoose.Types.ObjectId;
  broadcastedTo: mongoose.Types.ObjectId[];
  assignedTo: mongoose.Types.ObjectId;
  status: "broadcasted" | "assigned" | "completed";
  acceptedAt: Date; // ✅ FIX 5: typo "aacceptedAt" → "acceptedAt"
  createdAt?: Date;
  updatedAt?: Date;
}

const deliveryAssignmentSchema = new mongoose.Schema<IDeliveryAssignment>(
  {
    order: {
      type: mongoose.Types.ObjectId,
      ref: "Order",
    },
    broadcastedTo: [
      {
        type: mongoose.Types.ObjectId,
        ref: "User",
      },
    ],
    assignedTo: {
      type: mongoose.Types.ObjectId,
      ref: "User",
    },
    status: {
      type: String,
      enum: ["broadcasted", "assigned", "completed"],
      default: "broadcasted",
    },
    acceptedAt: { // ✅ FIX 5: typo "aacceptedAt" → "acceptedAt"
      type: Date,
    },
  },
  { timestamps: true }
);

const DeliveryAssignment =
  mongoose.models.DeliveryAssignment ||
  mongoose.model("DeliveryAssignment", deliveryAssignmentSchema);

export default DeliveryAssignment;