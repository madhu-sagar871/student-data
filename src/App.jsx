import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import CreateStudent from './CreateStudent';
import StudentTable from './StudentTable';
import EditStudent from './EditStudent';
import Update from './Update';

const App = () => {
  return (
   <BrowserRouter>
   <Routes>
     <Route
              path = '/' element = {<StudentTable/>}>

    </Route>
    <Route
              path = '/createstudent' element = {<CreateStudent/>}>

    </Route>
    <Route
              path = '/Update/:studentid' element = {<Update/>}>

    </Route>
    
   </Routes>
   </BrowserRouter>
  )
}

export default App