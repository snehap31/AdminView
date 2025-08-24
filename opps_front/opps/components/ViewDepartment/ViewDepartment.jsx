import React, { useState } from 'react'
import Box from '@mui/material/Box';
import {
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper
} from "@mui/material";
import axios from 'axios';
import { useNavigate } from 'react-router-dom'

const ViewDepartment = () => {
    const navigate = useNavigate();
    const[form,setform]=useState( {department :''})
    const[students,setStudents]=useState([]);
    let print =()=>{
        axios.get(`http://localhost:8081/view/${form.department}`).then((res)=>{
            if(res.data)
            {
                alert("sucess")
                setStudents(res.data);
            }
            else
            {
                alert("API failed")
            }
        }).catch((err)=>console.log(err))
    }
    let updateValue= (e)=>{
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
                          label="Department"
                          name="department"
                          value={form.department}
                          onChange={updateValue}
                        />
                        </div>
        </Box>
        <Button variant="contained" onClick={print}>Submit</Button>
        </center>
         {students.length > 0 && (
        <TableContainer component={Paper} style={{ marginTop: "20px" }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><b>ID</b></TableCell>
                <TableCell><b>Name</b></TableCell>
                <TableCell><b>Department</b></TableCell>
                <TableCell><b>Year of Passing</b></TableCell>
                <TableCell><b>Email</b></TableCell>
                <TableCell><b>Phone</b></TableCell>
                <TableCell><b>Company</b></TableCell>
                <TableCell><b>Package</b></TableCell>
                <TableCell><b>Status</b></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {students.map((s) => (
                <TableRow key={s.studentID}>
                  <TableCell>{s.studentID}</TableCell>
                  <TableCell>{s.studentName}</TableCell>
                  <TableCell>{s.department}</TableCell>
                  <TableCell>{s.year_of_Passing}</TableCell>
                  <TableCell>{s.email}</TableCell>
                  <TableCell>{s.phone_Number}</TableCell>
                  <TableCell>{s.company_Placed}</TableCell>
                  <TableCell>{s.packageValue}</TableCell>
                  <TableCell>{s.placement_Status}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </>
  )
}

export default ViewDepartment