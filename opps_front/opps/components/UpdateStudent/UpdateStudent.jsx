import React, { useState } from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'

const UpdateStudent = () => {
    const navigate = useNavigate();
    const[form,setform]=useState({
    studentID:'',
    studentName:'',
    department:'',
    year_of_Passing:0,
    email: '',
    phone_Number:'',
    company_Placed:'',
    packageValue:0,
    placement_Status:''
    })
    let print = ()=>{
        axios.put("http://localhost:8081/update",form).then(
            (res)=>{
                if(res.data)
                {
                    alert("Sucess");
                    navigate('/home');
                }
                else
                {
                    alert("Error")
                    setform({
                        studentID:'',
    studentName:'',
    department:'',
    year_of_Passing:0,
    email: '',
    phone_Number:'',
    company_Placed:'',
    packageValue:0,
    placement_Status:''
                    })
                }
            }
        ).catch((err)=>{console.log(err)})
    }
    let updateValue=(e)=>{
        setform({...form,[e.target.name]:e.target.value})
    }
  return (
    <>
    <center>
            <h1>Update</h1>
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
              label="StudentId"
              name="studentID"
              value={form.studentID}
              onChange={updateValue}
            />
            </div>
          <div>
            <TextField
              required
              className="outlined-required"
              label="StudentName"
              name="studentName"
              value={form.studentName}
              onChange={updateValue}
            />
            </div>
            <div>
            <TextField
              required
              className="outlined-required"
              label="Department"
              name="department"
              value={form.department}
              onChange={updateValue}
            />
            </div>
            <div>
            <TextField
              required
              className="outlined-required"
              label="ear_of_Passing"
              name="year_of_Passing"
              value={form.year_of_Passing}
              onChange={updateValue}
            />
            </div>
            <div>
            <TextField
              required
              className="outlined-required"
              label="Email"
              name="email"
              type='email'
              value={form.email}
              onChange={updateValue}
            />
            </div>
            <div>
            <TextField
              required
              className="outlined-required"
              label="Phone_Number"
              name="phone_Number"
              type='tel'
              value={form.phone_Number}
              onChange={updateValue}
            />
            </div>
            <div>
            <TextField
              required
              className="outlined-required"
              label="Company_Placed"
              name="company_Placed"
              value={form.company_Placed}
              onChange={updateValue}
            />
            </div>
            <div>
            <TextField
              required
              className="outlined-required"
              label="Package"
              name="packageValue"
              value={form.packageValue}
              onChange={updateValue}
            />
            </div>
            <div>
            <TextField
              required
              className="outlined-required"
              label="PlacementStatus"
              name="placement_Status"
              value={form.placement_Status}
              onChange={updateValue}
            />
            </div>
            </Box>
            <Button variant="contained" onClick={print}>Submit</Button>
            </center>
    </>
  )
}

export default UpdateStudent