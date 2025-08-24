import React from 'react'
import Button from '@mui/material/Button';
import { useNavigate } from 'react-router-dom';
const Home = () => {
    const navigate = useNavigate();
  return (
    <>
    <Button variant="contained" onClick={()=>navigate('/add')}>Add Student</Button>
    <Button variant="contained" onClick={()=>navigate('/update')}>Update Student</Button>
    <Button variant="contained" onClick={()=>navigate('/delete')}>Delete Student</Button>
    <Button variant="contained" onClick={()=>navigate('/view/department')}>View Students By department</Button>
    </>
  )
}

export default Home