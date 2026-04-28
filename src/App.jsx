import React from 'react'
import Dashboard from './Dashboard'

const App = () => {

   const user = {
    name : 'A',
    age:22,
    role:'Software developer',
    skills:['HTML','CSS','JavaScript','React','Backend']
   }

   const showMessage = ()=>{
    alert(`Keep going  ${user.name}` )
   }

  return (
    <div>
      <Dashboard user = {user} message= {showMessage} />
    </div>
  )
}

export default App
