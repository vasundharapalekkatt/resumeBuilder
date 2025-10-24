import React, { useEffect, useState } from 'react'
import Button from '@mui/material/Button';
import { FaHistory } from "react-icons/fa";
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import Divider from '@mui/material/Divider';
import { FaTrash } from "react-icons/fa";
import { deleteHistoryAPI, getHistoryAPI } from '../services/allAPIs';
import { Row } from 'react-bootstrap';

const History = () => {
  const[history,setHistory]=useState([])

  const getHistory=async()=>{
    const result=await getHistoryAPI()
    console.log(result);
    setHistory(result.data)
  }
  console.log(history);

 const deleteHistory=async(id)=>{
    const result=await deleteHistoryAPI(id)
    console.log(result);
    getHistory()
    
  }
  useEffect(()=>{
    getHistory()
  },[])
  
 
  return (
    <div>
        <Typography variant='h5' align='center' my={3}>
          Resume Download History
        </Typography>

        <Stack direction={'row'}>
          {history.length>0?(
            history.map((item)=>(
                <Paper elevation={3} className='text-center m-5 p-5' sx={{width:'300px',height:'400px'}}>
            <Typography  align='center' color='red' className='text-end' onClick={()=>deleteHistory(item?.id)}>
              <FaTrash />
              </Typography>
  
            <Typography variant="h4" align='center' component='h2'>
              {item?.personalData?.name}
            </Typography>
  
            <Typography variant="subtitle1" color='#00b0ff' align='center' component='h2'>
              {item?.experience?.jobRole}
            </Typography>
  
            <Typography variant="body1" align='center'>
              {item?.personalData?.email} | {item?.personalData?.phone} | {item?.personalData?.location}
            </Typography>
  
            <Typography variant="body2" align='center' mb={3}>
              <Link href="#" className='me-2'>Github</Link>
              <Link href="#" className='me-2'>LinkedIn</Link>
              <Link href="#" className='me-2'>Portfolio</Link>
            </Typography>
  
            {/* summary */}
  
            <Divider className='mt-4'>Summary</Divider>
            <Typography mb={3} align='center'>
               I am a Passionate Professional Full Stack Developer
            </Typography>
  
          </Paper>
            ))
          ):(
            <p>No History</p>
          )
            
          }
        </Stack>
    </div>
  )
}

export default History