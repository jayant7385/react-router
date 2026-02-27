import React from 'react'
import { useNavigate } from 'react-router-dom'

function NotFound() {
    let homeNav = useNavigate()
  return (
    <div>
      <h1>404 | Page Not Found</h1>
      <button onClick={()=>homeNav('/')}>Go To Home</button>
    </div>
  )
}

export default NotFound