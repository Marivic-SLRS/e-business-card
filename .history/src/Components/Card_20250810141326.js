import React from 'react'
import '../Assets/Card.css'
import { userInfo } from './Content'
import { useContext } from 'react'

function Card() {

  const { fullname, position, company, contact, address, showCard} = useContext(use)









  return (
    <div className='card-container'>
      <h3>eBusiness Card</h3>

      <div className='card'>
            <div className='info'>
                
            </div>
            <div className='image'>

            </div>
      </div>

    </div>
  )
}

export default Card