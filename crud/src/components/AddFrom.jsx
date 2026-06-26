import React, { use, useState } from 'react'
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Button from 'react-bootstrap/Button';
import axios from "axios"
import { useNavigate } from 'react-router-dom';


function AddFrom() {
  const[name,setname]=useState("")
  const[age,Setage]=useState("")
  const[Designation,setDesignation]=useState("")
  const[Salary,SetSalary]=useState("")
  const Navigate=useNavigate();
  console.log(name,age,Designation,Salary)  



  const AddEmployee=async(e)=>{
    e.preventDefault()
    const body={name,age,Designation,Salary}
    try{
      const result=await axios.post("http://localhost:5000/addemp",body)
      console.log(result)
      alert("Eemployee registered succesfully");
      Navigate("/")

    }
    catch(e){
      console.log(e.response)
      alert(e.response.data.message)
    }
  }
  return (
    <div>
      <Form className=" mt-5 w-50 m-auto"onSubmit={AddEmployee}>
            <Row>
        <Form.Label column lg={2}>
          NAME
        </Form.Label>
        <Col>
          <Form.Control type="text" placeholder="NAME OF THE EMPLOYEE" onChange={((e)=>setname(e.target.value))}/>
        </Col>
      </Row>
         <Row>
        <Form.Label column lg={2}>
          AGE
        </Form.Label>
        <Col>
          <Form.Control type="text" placeholder="AGE"onChange={((e)=>Setage(e.target.value))} />
        </Col>
      </Row>
         <Row>
        <Form.Label column lg={2}>
          DESIGNATION
        </Form.Label>
        <Col>
          <Form.Control type="text" placeholder="DESIGNATION"onChange={((e)=>setDesignation(e.target.value))} />
        </Col>
      </Row>
      <Row>
        <Form.Label column lg={2}>
          SALARY
        </Form.Label>
        <Col>
          <Form.Control type="text" placeholder="SALARY"onChange={((e)=>SetSalary(e.target.value))} />
        </Col>
      </Row>
      <div className="d-flex justify-content-center">
        <Button variant="success"type='submit'>SAVE</Button>
        </div>
    
        </Form>
     </div>
     
  )
}

export default AddFrom
