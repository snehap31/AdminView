import React, { useState } from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
const Login = () => {
    let navigate = useNavigate();
    const[form,setform]=useState({
        email:'',
        password:'',
    })
    let print= ()=>{
        axios.post("http://localhost:8081/login",form).then((res)=>{
            if(res.data.token)
            {
                alert("Login succesful");
                localStorage.setItem("token",res.data.token)
                navigate('/home')
            }
            else{
                alert("Login failed");
                setform({email:'',password:''})
            }
        }).catch((err)=>{console.log(err)})
    }
    let updateValue=(e)=>{
        setform({...form,[e.target.name]:e.target.value})
    }
  return (
    <>
    <center>
        <h1>Login</h1>
     <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
        <TextField 
        required
        className="filled-basic" 
        label="Email" 
        name='email'
        value={form.email}
        onChange={updateValue}
        variant="filled" /> <br></br>
        <TextField 
        required
        className="filled-basic" 
        label="Password" 
        type='password'
        name='password'
        value={form.password}
        onChange={updateValue}
        variant="filled" />
    </Box>
    <Button variant="contained" onClick={print}>Submit</Button>
    </center>
    </>
  )
}

export default Login