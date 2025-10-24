import React, { useState } from 'react'
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { FaHistory } from "react-icons/fa";
import { IoIosDownload } from "react-icons/io";
import { RiFileEditFill } from "react-icons/ri";
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import Divider from '@mui/material/Divider';
import Edit from './Edit';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { addResumeHistoryAPI } from '../services/allAPIs';


const Preview = ({formData,setFormData}) => {
  console.log(formData);
      const{personalDetails,education,experience,skills,summary}=formData
      const[resumeId,setResumeId]=useState("")
      const [downloadStatus,setDownloadStatus]=useState(false)
      // to get status of updation from edit
      const [updateDate,setUpdateData]=useState(false)

  const downloadPdf= async()=>{
    const input=document.getElementById("result") //to get the document
    const canvas =await html2canvas(input,{scale:2}) //convert selected html element to canvas
    const image = canvas.toDataURL("image/png") //convert canvas to image URL
    // create pdf 
    const pdf =new jsPDF('p',"mm",'a4')
    const pdfWidth=pdf.internal.pageSize.getWidth()
    const pdfHeight=(canvas.height*pdfWidth)/canvas.width

    pdf.addImage(image,"PNG",0,0,pdfWidth,pdfHeight)
    pdf.save("resume1")

    try{
      const result= await addResumeHistoryAPI(formData)
      console.log(result);
      setResumeId(result.data.id)
      setDownloadStatus(true)

    }catch(err){
      console.log(err);
      
    }
  }    

  const handleUpdateData=(data)=>{
    setUpdateData(data)
  }

  return (
    <div>
      {downloadStatus?(
        <Stack
        direction="row"
        spacing={2}
        sx={{
          justifyContent: "flex-end",
          alignItems: "center",
        }}
      >
        <Edit resumeId={resumeId} onUpdate={handleUpdateData}/>
        <Link href='./history'>
        <Button><FaHistory className='fs-4' /></Button>
        </Link>
        <Button onClick={downloadPdf}><IoIosDownload className='fs-4' /></Button>
      </Stack>):(
        <Stack
        direction="row"
        spacing={2}
        sx={{
          justifyContent: "flex-end",
          alignItems: "center",
        }}
      >
        <Button onClick={downloadPdf}><IoIosDownload className='fs-4' /></Button>
      </Stack>
      )
        }
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          '& > :not(style)': {
            m: 1,
            width: 700,
            marginTop: 4,
            padding: 5,
            borderRadius: 2
          },
        }}
      >
        <Paper elevation={3} className='text-center' id="result">

          {updateDate?
          <Typography variant="h4" align='center' component='h2'>
            {updateDate.personalDetails.name}
          </Typography>
          :
          <Typography variant="h4" align='center' component='h2'>
            {formData.personalDetails.name}
          </Typography>
          }

          {updateDate?
          <Typography variant="subtitle1" color='#00b0ff' align='center' component='h2'>
            {updateDate.personalDetails.jobTitle}
          </Typography>
          :
          <Typography variant="subtitle1" color='#00b0ff' align='center' component='h2'>
            {formData.personalDetails.jobTitle}
          </Typography>
          }

          {updateDate?
          <Typography variant="body1" align='center'>
            {updateDate.personalDetails.email} | {updateDate.personalDetails.phoneNumber} | {updateDate.personalDetails.location}
          </Typography>
          :
          <Typography variant="body1" align='center'>
            {formData.personalDetails.email} | {formData.personalDetails.phoneNumber} | {formData.personalDetails.location}
          </Typography>
          }

          {updateDate?
            <Typography variant="body2" align='center' mb={3}>
            <Link href={updateDate.personalDetails.github} target="_blank" className='me-2'>Github</Link>
            <Link href={updateDate.personalDetails.linkedIn} target="_blank" className='me-2'>LinkedIn</Link>
            <Link href={updateDate.personalDetails.portfolio} target="_blank" className='me-2'>Portfolio</Link>
          </Typography>
          :
          <Typography variant="body2" align='center' mb={3}>
            <Link href={formData.personalDetails.github} target="_blank" className='me-2'>Github</Link>
            <Link href={formData.personalDetails.linkedIn} target="_blank" className='me-2'>LinkedIn</Link>
            <Link href={formData.personalDetails.portfolio} target="_blank" className='me-2'>Portfolio</Link>
          </Typography>
          }

          {/* summary */}

          <Divider className='mt-4'>Summary</Divider>
          {updateDate?
            <Typography mb={3} align='center'>
             {updateDate.summary}
          </Typography>
          :
          <Typography mb={3} align='center'>
             {formData.summary}
          </Typography>
          }

          {/* Education */}

          <Divider>Education</Divider>
          {updateDate?
            <Typography variant='h6' align='center'>
            {updateDate.education.course}
          </Typography>
          :
          <Typography variant='h6' align='center'>
            {formData.education.course}
          </Typography>
          }

          {updateDate?
            <Typography>
            {updateDate.education.college} | {updateDate.education.university} | {updateDate.education.year}
            </Typography>
            :
            <Typography>
            {formData.education.college} | {formData.education.university} | {formData.education.year}
            </Typography>
            }

          {/* Professional Experience */}

          <Divider>Professional Experience</Divider>
         { updateDate?
          <Typography variant='h6' align='center'>
            {updateDate.experience.jobRole}
          </Typography>
          :
          <Typography variant='h6' align='center'>
            {formData.experience.jobRole}
          </Typography>
          }

          {updateDate?
            <Typography>
            {updateDate.experience.company} | {updateDate.experience.location} | {updateDate.experience.duration}
            </Typography>
            :
            <Typography>
            {formData.experience.company} | {formData.experience.location} | {formData.experience.duration}
            </Typography>
            }

          {/* Skills */}

          <Divider>Skills</Divider>
          {updateDate?
            <Stack direction={"row"} justifyContent={"space-evenly"} sx={{flexWrap:'wrap'}}>
            {
               updateDate?.skills.length>0 ? updateDate?.skills.map((item,index)=>(
               <Button key={index} variant='conatined' className='m-2'>{item}</Button>
               )):"" 
            }
          </Stack>
          :
          <Stack direction={"row"} justifyContent={"space-evenly"} sx={{flexWrap:'wrap'}}>
            {
               skills.length>0 ? skills.map((item,index)=>(
               <Button key={index} variant='conatined' className='m-2'>{item}</Button>
               )):"" 
            }
          </Stack>
          }
        </Paper>
      </Box>
    </div>
  )
}

export default Preview