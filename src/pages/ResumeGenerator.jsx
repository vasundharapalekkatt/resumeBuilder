import React from 'react'
import { FcDocument } from "react-icons/fc";
import { RiFileDownloadFill } from "react-icons/ri";
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';
const ResumeGenerator = () => {
  return (
    <div>
      <section style={{marginTop:'180px'}} className='text-center'>
        <h2>Create a job-winning Resume in minutes</h2>
      </section>
      <section className='row mt-5 p-5 d-flex justify-content-center align-items-center'>
        <div className="col-4 text-center p-5 m-5  rounded shadow">
          <h2><FcDocument className='mb-4'/></h2>
          <h3>Add your information</h3>
          <h5>Add pre-written examples to each section</h5>
          <h3 className='mt-5'>Step 1</h3>
        </div>
        <div className="col-4 text-center p-5 m-5  rounded shadow">
          <h2><RiFileDownloadFill className='mb-4'/></h2>
          <h3>Add your information</h3>
          <h5>Add pre-written examples to each section</h5>
          <h3 className='mt-5'>Step 1</h3>
        </div>
      </section>
      <Link to={'/Form'}>
       <Button
        sx={{backgroundColor:'rgb(40, 123, 123)',color:'white',marginLeft:'670px',marginBottom:'50px'}} >
        Let's Start
       </Button>
      </Link>
     
    </div>
  )
}

export default ResumeGenerator