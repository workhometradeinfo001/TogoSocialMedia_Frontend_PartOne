import React from 'react'

const Education = () => {
  return (
    <div className='row'>
      <h5 className='col-12 text-start'>
        University
      </h5>
      <div className='row'>
        <div className='col-11 d-flex'>
          <i className="fa-solid fa-building-columns mt-1"></i>
          <p className='ms-1'>
            University of Brahmanbaria
          </p>
        </div>
        <button className='col-1 btn btn-light'>
          <i className="fa-regular fa-pen-to-square"></i>
        </button>
        <hr className='mt-3' />
      </div>
      <h5 className='col-12 text-start'>
        School
      </h5>
      <div className='row'>
        <div className='col-11 d-flex'>
          <i className="fa-solid fa-school mt-1"></i>
          <p className='ms-1'>
            Brahmanbaria High School
          </p>
        </div>
        <button className='col-1 btn btn-light'>
          <i className="fa-regular fa-pen-to-square"></i>
        </button>
      </div>
    </div>
  )
}

export default Education
