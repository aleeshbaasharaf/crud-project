import React, { use, useEffect, useState } from 'react'
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Button from 'react-bootstrap/Button';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import OffcanvasBody from 'react-bootstrap/esm/OffcanvasBody';

function EditForm() {
  const[name,setname]=useState("")
    const[age,Setage]=useState("")
    const[Designation,setDesignation]=useState("")
    const[Salary,SetSalary]=useState("")
    const navigate=useNavigate()
  const{id}=useParams()
  const getEmployeedetails=async()=>{
    console.log(id, "iddddddddddddd");
    
    try{
      const reqress=await axios.get(`http://localhost:5000/getEmpDetails/${id}`);
      console.log(reqress.data.details.name);
      setname(reqress.data.details.name)
      Setage(reqress.data.details.age)
      setDesignation(reqress.data.details.designation)
      SetSalary(reqress.data.details.salary)
    }
    catch(e){
      console.log(e);
    }
  }
    useEffect(()=>{getEmployeedetails()},[]);
    const updateEmp=async(e)=>{
      e.preventDefault()
      const body={name,age,Designation,Salary}
      try{
       
        const res=await axios.put(`http://localhost:5000/updateEmp/${id}`,body)
        console.log(res);
         alert("update successfully")
        Navigate('/')
            }
            catch(e)
            {
              console.log(e)
            }
          }
    
  
  return (

    
    <div>
        <Form className=" mt-5 w-50 m-auto" onSubmit={updateEmp}>
            <Row>
        <Form.Label column lg={2}>
          NAME
        </Form.Label>
        <Col>
          <Form.Control type="text" placeholder="NAME OF THE EMPLOYEE" value={name}onChange={(e)=>setname(e.target.value)}/>
        </Col>
      </Row>
         <Row>
        <Form.Label column lg={2}>
          AGE
        </Form.Label>
        <Col>
          <Form.Control type="text" placeholder="AGE" value={age}onChange={(e)=>Setage(e.target.value)}/>
        </Col>
      </Row>
         <Row>
        <Form.Label column lg={2}>
          DESIGNATION
        </Form.Label>
        <Col>
          <Form.Control type="text" placeholder="DESIGNATION"value={Designation}onChange={(e)=>setDesignation(e.target.value)} />
        </Col>
      </Row>
      <Row>
        <Form.Label column lg={2}>
          SALARY
        </Form.Label>
        <Col>
          <Form.Control type="text" placeholder="SALARY"value={Salary}onChange={(e)=>SetSalary(e.target.value)} />
        </Col>
      </Row>
      <div className="d-flex justify-content-center">
        <Button variant="success"type='submit'>SAVE</Button>
        </div>
    
        </Form>
      
    </div>
  )
}

export default EditForm
