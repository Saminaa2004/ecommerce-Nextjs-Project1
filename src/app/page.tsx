import { auth } from '@/auth'
import connectDb from '@/lib/db'
import User from '@/models/user.model'
import { redirect } from 'next/navigation'
import EditMobileandUser from '@/components/EditMobileandUser'
import React from 'react'
import Nav from '@/components/Nav'
import { stringify } from 'querystring'
import UserDashboard from '@/components/UserDashboard'
import AdminDashboard from '@/components/AdminDashboard'
import DeliveryBoyDashboard from '@/components/DeliveryBoyDashboard'
import GeoUpdater from '@/components/GeoUpdater'

const Home = async () => {
  await connectDb()
  const session = await auth()
  console.log(session)
  const user = await User.findById(session?.user?.id)
  if(!user){
    redirect("/login")
  }

  const inComplete = !user.mobile || !user.role || (!user.mobile && user.role == "user")

  if(inComplete){
    return <EditMobileandUser/>
  }

  const plainUser = JSON.parse(JSON.stringify(user))
  //  console.log(plainUser)
  //   console.log(user)
  return (
    <>
      <Nav user={plainUser}/>
      <GeoUpdater userId={plainUser._id}  />

      {
        user.role == "user" ? (
          <UserDashboard />
        ) : user.role == "admin" ? (
          <AdminDashboard />
        ) : <DeliveryBoyDashboard />
      }
    </>
  )
}

export default Home
