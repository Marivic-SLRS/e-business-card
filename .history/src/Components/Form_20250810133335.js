import React from 'react'
import '../Assets/Form.css';

function Form() {
  return (
    <div className='left-container'>
        <form>
            <h3>Information Form</h3>

            <label>Full Name:
              <input type='text' />
            </label><br/>

            <label>Position:
              <input type='text' />
            </label><br/>

            <label>Company:
              <input type='text' />
            </label><br/>

             <label>Contact #:
              <input type='text' />
            </label><br/>

            <label > Address:
              <input type='text' />
            </label><br/>



          <button>Create e-Business card</button>


        </form>
    </div>
  )
}

export default Form