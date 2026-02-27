import React from 'react'
import { useNavigate, useRouteError } from 'react-router-dom'

const Error = () => {

    const myError = useRouteError();
    const myNavigate = useNavigate();

  return (
    <div className='job-details'>
        <h3>An Error Occured</h3>
        <p>{myError.message}</p>
        <button onClick={()=>myNavigate('/')}>Go to Homepage</button>
    </div>
  )
}

export default Error