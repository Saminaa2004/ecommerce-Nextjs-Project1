'use client'
import { AppDispatch } from '@/app/redux/store'
import { setUserData } from '@/app/redux/userSlice'
import axios from 'axios'
import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'

const useGetMe = () => {
    const dispatch = useDispatch<AppDispatch>()
 useEffect(()=>{
    const getMe = async() =>{
        try {
            const result = await axios.get("/api/me")
            // console.log(result)
            dispatch(setUserData(result.data))
        } catch (error) {
            console.log(error)
        }
    }
    getMe()
 },[])
}

export default useGetMe
