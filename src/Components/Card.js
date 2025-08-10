import React, { createElement } from 'react'
import '../Assets/Card.css'
import { userInfo } from './Content'
import { useContext, useRef} from 'react'
import html2canvas from 'html2canvas'

function Card() {

  const { userInformation, showCard} = useContext(userInfo);
  const cardRef = useRef();

  const Down = (e) => {
    e.preventDefault();
    const cardElement = cardRef.current;

    html2canvas(cardElement , {scale :2})
    .then( (canvas) => {
      const link = document.createElement("a");
      link.download = 'eBusinessCard.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    })
    .catch((err) => {
      console.log("Error", err)
    })


  }

  return (
    <div className='card-container'>
      <h3>eBusiness Card</h3>
      
      {showCard ?  
        
        <>
          <div className='card' ref={cardRef}>
              <div className='info'>
                {userInformation.fullname}<br/>
                {userInformation.position}<br/>
                {userInformation.company}<br/>
                {userInformation.contact}<br/>
                {userInformation.address}<br/>   
              </div>
              <div className='image' >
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

          <div className='btn-group'>
            <button onClick={Down}>Download</button>
          </div>
        
        </>

        :

         <p className='message'>Fill up the form</p>

      }
    </div>
  )
}


export default Card