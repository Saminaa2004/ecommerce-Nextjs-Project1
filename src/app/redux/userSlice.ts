import { createSlice } from "@reduxjs/toolkit";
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

interface IuserSlice{
    userData:Iuser | null
}

const initialState:IuserSlice = {
    userData : null
}

const userSlice = createSlice({
    name:"user",
    initialState,
    // reducers are like function that help to change the data in the store (writeup the logic in this reducers)
    reducers:{
        setUserData:(state,action)=>{
            state.userData=action.payload
        }
    }
})

export const {setUserData} = userSlice.actions
export default userSlice.reducer