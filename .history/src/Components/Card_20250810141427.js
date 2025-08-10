import React from 'react'
import '../Assets/Card.css'
import { userInfo } from './Content'
import { useContext } from 'react'

function Card() {

  const { fullname, position, company, contact, address, showCard} = useContext(userInfo);


  return (
    <div className='card-container'>
      {if (showcard) { }
  <div className='card'>
            <div className='info'>
                
            </div>
            <div className='image'>

            </div>
      </div>


      }}
      <h3>eBusiness Card</h3>

    

    </div>
  )
}

export default Card