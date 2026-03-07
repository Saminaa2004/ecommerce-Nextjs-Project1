import { auth } from "@/auth";
import connectDb from "@/lib/db";
import uploadOnCloudinary from "@/lib/cloudinary";
import Grocery from "@/models/grocery.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        await connectDb();
        const session = await auth();
        if(session?.user?.role !== "admin") {
            return NextResponse.json(
                { message: "Unauthorized - You are not the Admin." }, 
                { status: 401 });
        }
        const formData = await req.formData();
        const name = formData.get("name") as string;
        const category = formData.get("category") as string;
        const price = formData.get("price") as string;
        const unit = formData.get("unit") as string;
        const file = formData.get("image") as Blob;
        let imageUrl
        if(file){
            imageUrl = await uploadOnCloudinary(file);
        }   

        const grocery = await Grocery.create({
            name,
            category,
            price,
            unit,
            image: imageUrl
        })

          return NextResponse.json(
                grocery, 
                { status: 201 });
    } catch (error) {
         console.error("DETAILED ERROR:", error)  // <-- yeh add karo
          return NextResponse.json(
    { message: "Error creating grocery item", error: String(error) },
    { status: 500 }
  );
    }
}