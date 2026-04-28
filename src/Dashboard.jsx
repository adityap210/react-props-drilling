import React from 'react'
import Profile from './Profile'

const Dashboard = ({user,message}) => {
  return (
    <div>
      <Profile user = {user} message= {message} />
    </div>
  )
}

export default Dashboard
