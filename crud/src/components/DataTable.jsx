import React, { useEffect, useState } from 'react'
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import { Link } from 'react-router-dom';
import axios from 'axios';

function DataTable() {
  const[allEmp,setallEmp]=useState([])
  const getEmployee=async()=>
    {
      try{
        const reqres=await axios.get("http://localhost:5000/getEmp")
        // console.log(reqres.data.Employee)
        setallEmp(reqres.data.Employee)
        
      }
      catch(e)
      {
        console.log(e.response)
      }
  }
  // getEmployee();
  useEffect(()=>{getEmployee()},[]);
  console.log(allEmp);
const deletemployee=async(id)=>{
  try{
    console.log("hit")
    const res=await axios.delete(`http://localhost:5000/deleteEmp/${id}`)
    console.log(res)
    alert("Employee delete successfully");
    getEmployee();
  }
  catch(e)
  {
    Console.log(e)
  }
  
}

  return (

    <div>
        <Table striped bordered hover>
      <thead>
        <tr>
          <th>SI NO</th>
          <th> NAME</th>
          <th>AGE</th>
          <th>DESIGNATION</th>
          <th>SALARY</th>
        </tr>
      </thead>
      <tbody>{allEmp.map((emp,index)=>(
        <tr key={emp._id}>
          <td>{index+1}</td>
          <td>{emp.name}</td>
          <td>{emp.age}</td>
          <td>{emp.designation}</td>
          <td>{emp.salary}</td>
          <td><Button as={Link} to={`/edit/${emp._id}`} variant="primary">EDIT</Button></td>
          <td><Button variant="danger" onClick={()=>deletemployee(emp._id)}>DELETE</Button></td>
        </tr>
      ))}
        {/* <tr>
          <td>2</td>
          <td>adil</td>
          <td>22</td>
          <td>Mern stack</td>
          <td>50000</td>
          <td> <Button as={Link} to='/edit' variant="primary">EDIT</Button></td>
          <td><Button variant="danger">DELETE</Button></td>
        </tr> */}
        <tr>
          {/* <td>3</td>
          <td colSpan={2}></td>
          <td></td> */}
        </tr>
      </tbody>
    </Table> 
      
    </div>
  )
}

export default DataTable
