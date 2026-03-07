import connectDb from "@/lib/db";
import User from "@/models/user.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest) {
    try {
        await connectDb()
        const { userId , location} = await req.json()
         if(!userId || !location){
            return NextResponse.json(
            {message:"User or location not Found"},
            {status:400}
        )
        }
        const user = await User.findByIdAndUpdate(userId, {location},{new:true})

        if(!user){
            return NextResponse.json(
            {message:"User not Found"},
            {status:400}
        )
        }

        return NextResponse.json(
            {message:"Location Updated"},
            {status:200}
        )
    } catch (error) {
        return NextResponse.json(
            {message:`Loaction API Error ${error}`},
            {status:500}
        )
    }
}