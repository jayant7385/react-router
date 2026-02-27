import React from 'react'
import { useLoaderData } from 'react-router-dom'
// import { useParams } from 'react-router-dom'

function JobsDetails() {
    // let {id} = useParams()
    let currJobDetails = useLoaderData();

  return (
    <div className='job-details'>
        {/* <h1>ID is: {id}</h1> */}
        <p><b>Job Title:</b>{currJobDetails.title}</p>
        <p><b>Salary:</b>{currJobDetails.salary}</p>
        <p><b>Location:</b>{currJobDetails.location}</p>
        <p><b>Description:</b>Lorem ipsum dolor sit amet consectetur, adipisicing elit. A quae saepe magni est blanditiis perferendis aspernatur unde modi dicta eligendi.</p>
        <button>Apply Now</button>
    </div>
  )
}

export default JobsDetails

export const jobsDetailsLoader = async ({params})=> {
    const {id} = params;
    const resp = await fetch("http://localhost:5000/jobs/"+id);
    
    if(!resp.ok){
        throw Error("Could not found job details")
    }
    
    return resp.json()
}