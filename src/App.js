
import './App.css';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
// import About from './components/About';
import Alert from './components/Alert';
import React,{useState} from 'react';

// import {
// BrowserRouter as Router,

// Route,

// Routes

// }from "react-router-dom";


function App() {
const [mode,setMode]=useState("light");
const[btntxt,setbtntxt]=useState("Enable Dark Mode");
const[alert,setAlert]=useState(null);

const showAlert=(message,type)=>{
setAlert({
message:message,
type:type,

})
setTimeout(()=>{
setAlert(null);
},2000);

}

const togglemode=()=>{
  if(mode===`light`){
    setMode(`dark`);
document.body.style.backgroundColor='#042743'
setbtntxt("Enable light Mode")
showAlert("dark mode enabled","success");

  }
  else{
  setMode(`light`)
  document.body.style.backgroundColor="white"
setbtntxt("Enable Dark Mode")
showAlert("Light mode enabled","success");
  }
  
}


  return (
    <>
    {/* <Router> */}
    <Navbar title="Textutils" about="About text here" mode={mode} togglemode={togglemode} btntxt={btntxt} />
<Alert  alert={alert}/>
    {/* <Routes> */}
   {/* <Route  path="/" element={ */}
   
   <TextForm   mode={mode} showAlert={showAlert}/>
   
   {/* }> */}

   {/* </Route> */}
   {/* <Route  path="/about" element={<About/>}>
   </Route> */}
  
  
  
    {/* </Routes>
    </Router> */}
    </>
  );
}

export default App;
