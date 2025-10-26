import React, { useEffect } from 'react'
import './App.css';
import './StudentTable.css';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Update from './Update';

const StudentTable = () => {
  const [student,setStudent] = useState([]);

useEffect(()=>{
   getUser();
},[])

 let getUser = async() =>{
  const url = "http://localhost:8000/students";
  let response = await fetch(url);
  response= await response.json();
  setStudent(response);

 }


 let deleteStudent = (id) =>{
  fetch(`http://localhost:8000/students/${id}`,{
     method:'DELETE',
         }).then((result) =>{
result.json().then((resp)=>{
console.log(resp);
alert("data has been DELETED");
  getUser();
})
  })
 }
  return (
    <>
    <div className='container'>
      <h1>Student Record</h1>
      <Link to = "/createstudent" >
      <button className='AddNewStudent'>Add new Student</button>
      </Link>
    </div>
    <div className='table-content'>
        <table>
            <thead>
                <tr>
                    
                    <th>ID</th>
                    <th>NAME</th>
                    <th>PLACE</th>
                    <th>PHONE</th>
                    <th>ACTIONS</th>

                </tr>
            </thead>
            <tbody>
              { student && student.map((item,index) =>(
                <tr key = {index}>
                    <td >{item.id}</td>
                     <td>{item.name}</td>
                      <td>{item.place}</td>
                       <td>{item.phone}</td>
                       <td>
                       <button onClick={() => deleteStudent(item.id)}>Delete</button>
                       <Link to = "/Update">
                        <button >update</button>
                        </Link>
                       </td>
                </tr>
))}
            </tbody>
        </table>
    </div>
    </>
  )
}

export default StudentTable



