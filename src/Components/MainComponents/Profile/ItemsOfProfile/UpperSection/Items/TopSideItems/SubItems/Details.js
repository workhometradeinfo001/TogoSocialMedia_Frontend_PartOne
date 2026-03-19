import React from 'react'

const Details = () => {
  return (
    <div className='row'>
      <h5 className='col-12 text-start'>
        Location
      </h5>
      <div className='row'>
        <div className='col-11 d-flex'>
          <i className="fa-solid fa-location-dot mt-1"></i>
          <p className='ms-1'>
            Brahmanbaria sadar.
          </p>
        </div>
        <button className='col-1 btn btn-light'>
          <i className="fa-regular fa-pen-to-square"></i>
        </button>
        <hr className='mt-3' />
      </div>
      <h5 className='col-12 text-start'>
        Date Of Birth
      </h5>
      <div className='row'>
        <div className='col-11 d-flex'>
          <i className="fa-solid fa-cake-candles mt-1"></i>
          <p className='ms-1'>
            03/12/2002
          </p>
        </div>
        <button className='col-1 btn btn-light'>
          <i className="fa-regular fa-pen-to-square"></i>
        </button>
        <hr className='mt-3' />
      </div>
      <h5 className='col-12 text-start'>
        Status
      </h5>
      <div className='row'>
        <div className='col-11 d-flex'>
          <i className="fa-solid fa-ankh mt-1"></i>
          <p className='ms-1'>
            Single
          </p>
        </div>
        <button className='col-1 btn btn-light'>
          <i className="fa-regular fa-pen-to-square"></i>
        </button>
        <hr className='mt-3' />
      </div>
      <h5 className='col-12 text-start'>
        Languages
      </h5>
      <div className='row'>
        <div className='col-11 d-flex'>
          <i className="fa-solid fa-language mt-1"></i>
          <p className='ms-1'>
            English, Bengali
          </p>
        </div>
        <button className='col-1 btn btn-light'>
          <i className="fa-regular fa-pen-to-square"></i>
        </button>
      </div>
    </div>
  )
}

export default Details
