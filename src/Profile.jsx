import React from 'react'
import UserInfo from './UserInfo'

const Profile = ({user,message}) => {
  return (
    <div>
      <UserInfo user = {user} message= {message}/>
    </div>
  )
}

export default Profile
