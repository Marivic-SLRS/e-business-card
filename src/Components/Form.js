import React from 'react'
import '../Assets/Form.css';
import { userInfo } from './Content';
import { useContext } from 'react';

function Form() {


  const { userInformation, setuserInformation,showCard, setShowCard} = useContext(userInfo);


  const Handle = (e) => {
    e.preventDefault();
    if(!userInformation.fullname || !userInformation.position || !userInformation.company || !userInformation.contact || !userInformation.address || !userInformation.dp){
      alert("Fill up all the inputs!")
    } else{
      setShowCard(true);
      console.log(showCard);

    }
  
  }
 
  return (
    <div className='left-container'>
        <form>
            <h3>Information Form</h3>

            <label>Full Name:
              <input type='text' 
                name='fullname'
                onChange={e => setuserInformation({...userInformation, fullname:e.target.value})}
                required/>
            </label>

            <label>Position:
              <input type='text' 
              name='position'
              onChange={ e => setuserInformation({...userInformation, position:e.target.value})}
              required/>
            </label>

            <label>Company:
              <input type='text' 
              name='company'
              onChange={ e => setuserInformation({...userInformation, company:e.target.value})}
              required/>
            </label>

             <label>Contact #:
              <input type='number'
              name='contact' 
              onChange={e => setuserInformation({...userInformation, contact:e.target.value})}
              required/>
            </label>

            <label > Address:
              <input type='text' 
              name='address'
              onChange={e => setuserInformation({...userInformation, address:e.target.value})}
              required/>
            </label>

            <label > Profile Picture:
              <input type='file' accept='image/png' name='dp'
              onChange={e => {
                const file = e.target.files[0];
                if (file) {
                  setuserInformation({
                    ...userInformation,
                    dp: URL.createObjectURL(file) 
                  });
                }
              }}
              />
            </label>



          <button onClick={Handle}>Create eBusiness Card</button>


        </form>
    </div>
  )
}

export default Form