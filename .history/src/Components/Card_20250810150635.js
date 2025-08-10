import React from 'react'
import '../Assets/Card.css'
import { userInfo } from './Content'
import { useContext } from 'react'

function Card() {

  const { userInformation, showCard} = useContext(userInfo);

  return (
    <div className='card-container'>
      <h3>eBusiness Card</h3>
      
      {showCard ?  
        
        <div className='card'>
              <div className='info'>
                {userInformation.fullname}<br/>
                {userInformation.position}<br/>
                {userInformation.company}<br/>
                {userInformation.contact}<br/>
                {userInformation.address}<br/>

                  
              </div>
              <div className='image'>
                {userInformation.dp && (
                  <img
                    src={userInformation.dp}
                    alt="Profile"
                    style={{
                      width: "80px",
                      height: "80px",
                      objectFit: "cover",
                      borderRadius: "50%"
                    }}
                  />
                  
                  
               
                )}
              </div>
        </div>

        :

         <p className='message'>Fill up the form</p>

      }
    </div>
  )
}


export default Card