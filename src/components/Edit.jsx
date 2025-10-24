import React, { useEffect } from 'react'
import { RiFileEditFill } from "react-icons/ri";
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import { getAResumeAPI, updateResumeAPI } from '../services/allAPIs';
import Swal from 'sweetalert2'


const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  bgcolor: 'background.paper',
  // border: '2px solid #000',
  boxShadow: 24,
  p: 4,
  overflowY: "auto",
  maxHeight: '80vh'
};

const Edit = ({ resumeId,onUpdate }) => {
  console.log(resumeId);

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [resumeDetails, setResumeDetails] = React.useState({
    personalDetails: {
      name: "",
      jobTitle: "",
      location: "",
      email: "",
      phoneNumber: "",
      github: "",
      linkedIn: "",
      portfolio: ""
    },
    education: {
      course: "",
      college: "",
      university: "",
      year: ""
    },
    experience: {
      jobRole: "",
      company: "",
      location: "",
      duration: ""
    },
    skills: [],
    summary: ""
  })

  // to hold values of skills
  const [inputSkill, setInputSkill] = React.useState("0")

  const getAResume = async () => {
    const result = await getAResumeAPI(resumeId)
    console.log(result);
    setResumeDetails(result.data)

  }
  console.log(resumeDetails);

  const updateResume = async () => {
    const result = await updateResumeAPI(resumeId, resumeDetails)
    console.log(result);
    if (result.status == 200) {
      Swal.fire({
        title: 'Success!',
        text: 'Resume updated successfully',
        icon: 'success',
        confirmButtonText: 'Back'
      })
      handleClose()
      onUpdate(result.data)
    } else {
      Swal.fire({
        title: 'Error!',
        text: 'Error',
        icon: 'Error',
        confirmButtonText: 'Back'
      })
      handleClose()
    }

  }

  const addSkill = (skill) => {
    console.log(skill);
    if (resumeDetails.skills.includes(skill)) {
      alert("Skiill already exist")
    } else {
      setResumeDetails(data => ({ ...data, skills: [...data.skills, skill] }))
    }

  }

  const handleRemoveSkill = (data) => {
    setResumeDetails({ ...resumeDetails, skills: resumeDetails.skills.filter(item => item !== data) })
  }


  useEffect(() => {
    getAResume()
  }, [resumeId])


  return (
    <div>
      <Button onClick={handleOpen}>
        <RiFileEditFill className='fs-4' />
      </Button>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Edit Details
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            <div>
              <h3>Personal Details</h3>
              <div className='d-flex row'>
                <TextField value={resumeDetails?.personalDetails?.name} onChange={e => setResumeDetails({ ...resumeDetails, personalDetails: { ...resumeDetails.personalDetails, name: e.target.value } })} id="standard-name" label="Name" variant="standard" />
                <TextField value={resumeDetails?.personalDetails?.jobTitle} onChange={e => setResumeDetails({ ...resumeDetails, personalDetails: { ...resumeDetails.personalDetails, jobTitle: e.target.value } })} id="standard-job" label="Job-Title" variant="standard" />
                <TextField value={resumeDetails?.personalDetails?.location} onChange={e => setResumeDetails({ ...resumeDetails, personalDetails: { ...resumeDetails.personalDetails, location: e.target.value } })} id="standard-location" label="Location" variant="standard" />
              </div>
            </div>
          </Typography>

          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            <div>
              <h3>Contact Details</h3>
              <div className='d-flex row'>
                <TextField value={resumeDetails?.personalDetails?.email} onChange={e => setResumeDetails({ ...resumeDetails, personalDetails: { ...resumeDetails.personalDetails, email: e.target.value } })} id="standard-email" label="E-mail" variant="standard" />
                <TextField value={resumeDetails?.personalDetails?.phoneNumber} onChange={e => setResumeDetails({ ...resumeDetails, personalDetails: { ...resumeDetails.personalDetails, phoneNumber: e.target.value } })} id="standard-phone" label="Phone Number" variant="standard" />
                <TextField value={resumeDetails?.personalDetails?.github} onChange={e => setResumeDetails({ ...resumeDetails, personalDetails: { ...resumeDetails.personalDetails, github: e.target.value } })} id="standard-github" label="Github Profile Link " variant="standard" />
                <TextField value={resumeDetails?.personalDetails?.linkedIn} onChange={e => setResumeDetails({ ...resumeDetails, personalDetails: { ...resumeDetails.personalDetails, linkedIn: e.target.value } })} id="standard-linkedIn" label="LinkedIn Profile Link" variant="standard" />
                <TextField value={resumeDetails?.personalDetails?.portfolio} onChange={e => setResumeDetails({ ...resumeDetails, personalDetails: { ...resumeDetails.personalDetails, portfolio: e.target.value } })} id="standard-Portfolio" label="Portfolio Link" variant="standard" />
              </div>
            </div>
          </Typography>

          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            <div>
              <h3>Educational Details</h3>
              <div className='d-flex row'>
                <TextField value={resumeDetails?.education?.course} onChange={e => setResumeDetails({ ...resumeDetails, education: { ...resumeDetails.education, course: e.target.value } })} id="standard-course" label="Course" variant="standard" />
                <TextField value={resumeDetails?.education?.college} onChange={e => setResumeDetails({ ...resumeDetails, education: { ...resumeDetails.education, college: e.target.value } })} id="standard-college" label="College" variant="standard" />
                <TextField value={resumeDetails?.education?.university} onChange={e => setResumeDetails({ ...resumeDetails, education: { ...resumeDetails.education, university: e.target.value } })} id="standard-university" label="University" variant="standard" />
                <TextField value={resumeDetails?.education?.year} onChange={e => setResumeDetails({ ...resumeDetails, education: { ...resumeDetails.education, university: e.target.value } })} id="standard-year" label="Year-of-passout" variant="standard" />
              </div>
            </div>
          </Typography>

          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            <div>
              <h3>Professional Details</h3>
              <div className='d-flex row'>
                <TextField value={resumeDetails?.experience?.jobRole} onChange={e => setResumeDetails({ ...resumeDetails, experience: { ...resumeDetails.experience, jobRole: e.target.value } })} id="standard-intern" label="Job or Internship" variant="standard" />
                <TextField value={resumeDetails?.experience?.company} onChange={e => setResumeDetails({ ...resumeDetails, experience: { ...resumeDetails.experience, company: e.target.value } })} id="standard-company" label="Company Name" variant="standard" />
                <TextField value={resumeDetails?.experience?.location} onChange={e => setResumeDetails({ ...resumeDetails, experience: { ...resumeDetails.experience, location: e.target.value } })} id="standard-jlocatioon" label="Location" variant="standard" />
                <TextField value={resumeDetails?.experience?.duration} onChange={e => setResumeDetails({ ...resumeDetails, experience: { ...resumeDetails.experience, duration: e.target.value } })} id="standard-duration" label="Duration" variant="standard" />
              </div>
            </div>
          </Typography>

          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            <div>
              <h3>Skills</h3>
              <Box sx={{ width: '100%' }}>
                <Stack spacing={2}>
                  <TextField onChange={e => setInputSkill(e.target.value)} id="standard-skill" label="Add Skill" variant="standard" />
                  <Button sx={{ maxWidth: '40px' }} onClick={() => addSkill(inputSkill)} variant='text'>Add</Button>
                </Stack>
                <div>
                  <h5>Selected: </h5>
                  {
                    resumeDetails?.skills?.length > 0 ? resumeDetails?.skills?.map((item, index) => (
                      <span key={index} className='btn btn-primary m-2'>{item} <button onClick={() => handleRemoveSkill(item)} className='btn'>x</button></span>
                    )) : ""
                  }
                </div>
              </Box>
            </div>
          </Typography>

          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            <div>
              <h3>Summary</h3>
              <div className='d-flex row p-3'>
                <TextField
                  onChange={e => setResumeDetails({ ...resumeDetails, summary: e.target.value })}
                  value={resumeDetails?.summary}
                  id="standard-multiline-static"
                  label="Write a short summary of Yourself"
                  multiline
                  rows={4}
                  defaultValue="Eg: I am a Passionate Professional Full Stack Developer"
                  variant="standard"
                />
              </div>
            </div>
          </Typography>

          <Button onClick={updateResume}>Update</Button>
        </Box>
      </Modal>
    </div>
  )
}

export default Edit