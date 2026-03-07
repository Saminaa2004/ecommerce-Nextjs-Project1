// import connectDb from "@/lib/db";
// import DeliveryAssignment from "@/models/deliveryAssignment.model";
// import Order from "@/models/order.model";
// import User from "@/models/user.model";
// import { NextRequest, NextResponse } from "next/server";

// export async function POST(
//   req: NextRequest,
//   { params }: { params: { orderId: string } }
// ) {
//   try {
//     await connectDb();

//     const { orderId } = params;
//     const { status } = await req.json();

//     const order = await Order.findById(orderId).populate("user");

//     if (!order) {
//       return NextResponse.json(
//         { message: "Order not found" },
//         { status: 400 }
//       );
//     }

//     order.status = status;

//     let deliveryBoyPayload: any[] = [];

//     // 🚚 When order goes out for delivery
//     if (status === "out of delivery" && !order.assignment) {
//       const { latitude, longitude } = order.address;

//       // 🔎 Find nearby delivery boys (within 10km)
//       const nearByDeliveryBoy = await User.find({
//         role: "deliveryBoy",
//         location: {
//           $near: {
//             $geometry: {
//               type: "Point",
//               coordinates: [Number(longitude), Number(latitude)], // GeoJSON format
//             },
//             $maxDistance: 10000, // 10km
//           },
//         },
//       });

//       const nearByIds = nearByDeliveryBoy.map((b) => b._id);

//       // 🚫 Find busy delivery boys
//       const busyIds = await DeliveryAssignment.find({
//         assignedTo: { $in: nearByIds },
//         status: { $nin: ["broadcasted", "completed"] },
//       }).distinct("assignedTo");

//       const busyIdSet = new Set(busyIds.map((b) => String(b)));

//       // ✅ Filter available delivery boys
//       const availableDeliveryBoys = nearByDeliveryBoy.filter(
//         (b) => !busyIdSet.has(String(b._id))
//       );

//       const candidates = availableDeliveryBoys.map((b) => b._id);

//       if (candidates.length === 0) {
//         await order.save();
//         return NextResponse.json(
//           { message: "No delivery boys available" },
//           { status: 200 }
//         );
//       }

//       // 📢 Create broadcast assignment
//       const deliveryAssignment = await DeliveryAssignment.create({
//         order: order._id,
//         broadcastedTo: candidates,
//         status: "broadcasted",
//       });

//       order.assignment = deliveryAssignment._id;

//       // 📦 Payload to send via socket or frontend
//       deliveryBoyPayload = availableDeliveryBoys.map((b) => ({
//         id: b._id,
//         name: b.name,
//         mobile: b.mobile,
//         latitude: b.location.coordinates[1],
//         longitude: b.location.coordinates[0],
//       }));

//       await deliveryAssignment.populate("order");
//     }

//     await order.save();
//     await order.populate("user");

//     return NextResponse.json(
//       {
//         assignment: order.assignment,
//         availableBoys: deliveryBoyPayload,
//       },
//       { status: 200 }
//     );
//   } catch (error) {
//     return NextResponse.json(
//       { message: `Update status error: ${error}` },
//       { status: 500 }
//     );
//   }
// }


import connectDb from "@/lib/db";
import DeliveryAssignment from "@/models/deliveryAssignment.model";
import Order from "@/models/order.model";
import User from "@/models/user.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ orderId: string }> } // ✅ FIX 1: params is a Promise in Next.js 15
) {
  try {
    await connectDb();

    const { orderId } = await params; // ✅ FIX 1: await params to extract orderId
    const { status } = await req.json();

    const order = await Order.findById(orderId).populate("user");

    if (!order) {
      return NextResponse.json(
        { message: "Order not found" },
        { status: 400 }
      );
    }

    order.status = status;

    let deliveryBoyPayload: any[] = [];

    // 🚚 When order goes out for delivery
    if (status === "out of delivery" && !order.assignment) {
      const { latitude, longitude } = order.address;

      // 🔎 Find nearby delivery boys (within 10km)
      const nearByDeliveryBoy = await User.find({
        role: "deliveryBoy", // ✅ FIX 2: matches corrected enum in user.model.ts
        location: {
          $near: {
            $geometry: {
              type: "Point", // ✅ FIX 3: capital "Point" — GeoJSON standard (was lowercase "point" in schema)
              coordinates: [Number(longitude), Number(latitude)],
            },
            $maxDistance: 10000,
          },
        },
      });

      const nearByIds = nearByDeliveryBoy.map((b) => b._id);

      // 🚫 Find busy delivery boys
      const busyIds = await DeliveryAssignment.find({
        assignedTo: { $in: nearByIds },
        status: { $nin: ["broadcasted", "completed"] },
      }).distinct("assignedTo");

      const busyIdSet = new Set(busyIds.map((b) => String(b)));

      // ✅ Filter available delivery boys
      const availableDeliveryBoys = nearByDeliveryBoy.filter(
        (b) => !busyIdSet.has(String(b._id))
      );

      const candidates = availableDeliveryBoys.map((b) => b._id);

      if (candidates.length === 0) {
        await order.save();
        return NextResponse.json(
          { message: "No delivery boys available" },
          { status: 200 }
        );
      }

      // 📢 Create broadcast assignment
      const deliveryAssignment = await DeliveryAssignment.create({
        order: order._id,
        broadcastedTo: candidates,
        status: "broadcasted",
      });

      order.assignment = deliveryAssignment._id;

      // 📦 Payload to send via socket or frontend
      deliveryBoyPayload = availableDeliveryBoys.map((b) => ({
        id: b._id,
        name: b.name,
        mobile: b.mobile,
        latitude: b.location.coordinates[1],
        longitude: b.location.coordinates[0],
      }));

      await deliveryAssignment.populate("order");
    }

    await order.save();
    await order.populate("user");

    return NextResponse.json(
      {
        assignment: order.assignment,
        availableBoys: deliveryBoyPayload,
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: `Update status error: ${error}` },
      { status: 500 }
    );
  }
}