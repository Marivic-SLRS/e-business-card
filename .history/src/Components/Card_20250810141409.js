import React from 'react'
import '../Assets/Card.css'
import { userInfo } from './Content'
import { useContext } from 'react'

function Card() {

  const { fullname, position, company, contact, address, showCard} = useContext(userInfo);


  return (
    <div className='card-container'>
      {if (showcard) {



      }}
      <h3>eBusiness Card</h3>

    

    </div>
  )
}

export default Card