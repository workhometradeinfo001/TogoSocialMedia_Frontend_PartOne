import React from 'react'

const Contact = () => {
  return (
    <div className='row'>
      <div className='col-12'>
        <h5 className='col-12 text-start ps-0'>
          Social Media
        </h5>
        <div className='row'>
          <div className='col-11 d-flex'>
            <i className="fa-solid fa-image-portrait mt-1"></i>
            <p className='ms-1'>
              No social media.
            </p>
          </div>
          <button className='col-1 btn btn-light'>
            <i className="fa-regular fa-pen-to-square"></i>
          </button>
        <hr className='mt-3'/>
        </div>
      </div>
      <div className='col-12'>
        <h5 className='col-12 text-start ps-0'>
          Phone Number
        </h5>
        <div className='row'>
          <div className='col-11 d-flex'>
            <i className="fa-solid fa-phone mt-1"></i>
            <p className='ms-1'>
              +88017........
            </p>
          </div>
          <button className='col-1 btn btn-light'>
            <i className="fa-regular fa-pen-to-square"></i>
          </button>
        <hr className='mt-3'/>
        </div>
      </div>
      <div className='col-12'>
        <h5 className='col-12 text-start ps-0'>
          Email
        </h5>
        <div className='row'>
          <div className='col-11 d-flex'>
            <i className="fa-solid fa-envelope mt-1"></i>
            <p className='ms-1'>
              email@example.com
            </p>
          </div>
          <button className='col-1 btn btn-light'>
            <i className="fa-regular fa-pen-to-square"></i>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Contact
