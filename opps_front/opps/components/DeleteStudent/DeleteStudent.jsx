import React, { useState } from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'
const DeleteStudent = () => {
    const navigate = useNavigate();
    const [form,setform]=useState({
        studentID:''
    })
    let print =()=>{
        axios.delete(`http://localhost:8081/delete/${form.studentID}`).then(
            (res)=>{
                if(res.data)
                {
                    alert("deleted successfully")
                    navigate('/home')
                }
                else
                {
                    alert("Error")
                    setform({
                        studentID:''
                    })
                }
            }
        ).catch((err)=>{console.log(err)})   
    }
    let updateValue =(e)=>{
            setform({...form,[e.target.name]:e.target.value})
        }
  return (
    <>
    <center>
        <h1>Delete</h1>
    <Box
      component="form"
      sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
      <div>
        <TextField
          required
          className="outlined-required"
          label="StudentID"
          name="studentID"
          value={form.studentID}
          onChange={updateValue}
        />
        </div>
        </Box>
        <Button variant="contained" onClick={print}>Submit</Button>
        </center>
    </>
  )
}

export default DeleteStudent