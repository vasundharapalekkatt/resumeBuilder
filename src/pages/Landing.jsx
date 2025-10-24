import React from 'react'
import './Landing.css'
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div>
      <section id='bg1'>
        <div className='row'>
          <div className="col-4"></div>
          <div className="col-4 text-center mt-5 box border rounded py-5 text-white">
            <h3>Designed to get Hired</h3>
            <h4>your skills,your story,your next job -all</h4>
            <h4>in one</h4>
            <Link to={'/resumeGenerator'}><Button sx={{backgroundColor:'rgb(40, 123, 123)',}} className='text-white mt-3'>Make Your Resume</Button></Link>
          </div>
          <div className="col-4"></div>
        </div>
      </section>
      <section>
        <h1 className='text-center mt-5'>Tools</h1>
        <div className="row p-5">
          <div className="col-6 mt-5 mb-5">
            <h4>Resume</h4>
            <p>Create unlimited new resumes and easily edit them afterwards.</p>
            <h4>Cover Letters</h4>
            <p>Easily write professional cover letters.</p>
            <h4>Jobs</h4>
            <p>Automatically receive new and relevant job postings.</p>
            <h4>Applications</h4>
            <p>Effortlessly manage and track your job applications in an organized manner.</p>
          </div>
          <div className="col-6">
            <img className='resume' style={{marginLeft:'200px'}} src="https://content-management-files.canva.com/cdn-cgi/image/f=auto,q=70/7d532a91-38dd-448a-8c7f-52bc9d076965/02_featureblock_resumes2.jpg" alt="resume" />
          </div>
        </div>
      </section>
      <section id='bg1'>
      </section>
      <section>
        <h1 className='text-center mt-5'>Testimonials</h1>
        <div className='row p-5'>
          <div className="col-6 mt-5 mb-5">
            <h4>Trusted by professionals worldwide.</h4><br />
            <p>At LiveCareer, we don't just help you create résumés — we help you land the job. Whether you're a seasoned professional or just starting out, our tools are designed to get results.</p>
            <p>In fact, users who used LiveCareer reported getting hired an average of 48 days faster.</p>
            <p>Join thousands of job-seekers who’ve fast-tracked their careers with a résumé that truly stands out.</p>
          </div>
          <div className="col-6">
            <div className="row">
              <div className="col-3"><img src="https://static.vecteezy.com/system/resources/previews/029/271/062/non_2x/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg" alt="" style={{height:'100px',width:'100px'}}/></div>

              <div className="col-3"><img src="https://static.vecteezy.com/system/resources/previews/029/271/062/non_2x/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg" alt="" style={{height:'100px',width:'100px'}}/></div>

              <div className="col-3"><img src="https://static.vecteezy.com/system/resources/previews/029/271/062/non_2x/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg" alt="" style={{height:'100px',width:'100px'}}/></div>

              <div className="col-3"><img src="https://static.vecteezy.com/system/resources/previews/029/271/062/non_2x/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg" alt="" style={{height:'100px',width:'100px'}}/></div>
            </div>

            <div className="row">
              <div className="col-3"><img src="https://static.vecteezy.com/system/resources/previews/029/271/062/non_2x/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg" alt="" style={{height:'100px',width:'100px'}}/></div>

              <div className="col-3"><img src="https://static.vecteezy.com/system/resources/previews/029/271/062/non_2x/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg" alt="" style={{height:'100px',width:'100px'}}/></div>

              <div className="col-3"><img src="https://static.vecteezy.com/system/resources/previews/029/271/062/non_2x/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg" alt="" style={{height:'100px',width:'100px'}}/></div>

              <div className="col-3"><img src="https://static.vecteezy.com/system/resources/previews/029/271/062/non_2x/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg" alt="" style={{height:'100px',width:'100px'}}/></div>
            </div>

            <div className="row">
              <div className="col-3"><img src="https://static.vecteezy.com/system/resources/previews/029/271/062/non_2x/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg" alt="" style={{height:'100px',width:'100px'}}/></div>

              <div className="col-3"><img src="https://static.vecteezy.com/system/resources/previews/029/271/062/non_2x/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg" alt="" style={{height:'100px',width:'100px'}}/></div>

              <div className="col-3"><img src="https://static.vecteezy.com/system/resources/previews/029/271/062/non_2x/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg" alt="" style={{height:'100px',width:'100px'}}/></div>

              <div className="col-3"><img src="https://static.vecteezy.com/system/resources/previews/029/271/062/non_2x/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg" alt="" style={{height:'100px',width:'100px'}}/></div>
            </div>

            <div className="row">
              <div className="col-3"><img src="https://static.vecteezy.com/system/resources/previews/029/271/062/non_2x/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg" alt="" style={{height:'100px',width:'100px'}}/></div>

              <div className="col-3"><img src="https://static.vecteezy.com/system/resources/previews/029/271/062/non_2x/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg" alt="" style={{height:'100px',width:'100px'}}/></div>

              <div className="col-3"><img src="https://static.vecteezy.com/system/resources/previews/029/271/062/non_2x/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg" alt="" style={{height:'100px',width:'100px'}}/></div>

              <div className="col-3"><img src="https://static.vecteezy.com/system/resources/previews/029/271/062/non_2x/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg" alt="" style={{height:'100px',width:'100px'}}/></div>
            </div>

          </div>
        </div>
        
      </section>
    </div>
  )
}

export default Landing