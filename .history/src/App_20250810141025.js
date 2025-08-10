import './Assets/App.css';
import Form from './Components/Form';
import Card from './Components/Card';
import Nav from './Components/Nav';
import {userInfo} from './Components/Content.js'
import { useState, useContext } from 'react';

function App() {
  const [userInformation , setuserInformation] = useState({
    fullname: null ,
    position: null , 
    company: null ,
    contact: null ,
    address: null ,
    dp: null
  });

  const [showCard , setShowCard] = useState(false);


  return (
    <>
      <Nav/>
      <div className='container'>
      
      
     <userInfo.Provider value={{fullname:userInformation.fullname , position:userInformation.position ,
       company:userInformation.company, contact:userInformation.contact, address:userInformation.address, showCard}}>
        <Form />
        <Card />
     </userInfo.Provider>
      
     </div>
    </>
   
   
  );
}

export default App;
