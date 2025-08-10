import React from 'react'
import '../Assets/Card.css'
import { userInfo } from './Content'
import { useContext } from 'react'

function Card() {

  const { fullname, position, company, contact, address, showCard} = useContext(userInfo);


  return (
    <div className='card-container'>
      <h3>eBusiness Card</h3>
      
      {showCard && 
        <div className='card'>
              <div className='info'>
                {fullname}
                {position}
                {company}
                {contact}
                {address}
                
                  
              </div>
              <div className='image'>

              </div>
        </div>
      }




      <p>Fill up the form</p>









      


    </div>
  )
}

export default Card