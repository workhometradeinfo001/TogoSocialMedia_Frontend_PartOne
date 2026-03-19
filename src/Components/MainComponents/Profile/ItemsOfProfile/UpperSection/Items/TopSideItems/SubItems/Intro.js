import React from 'react'

const Intro = () => {
  return (
    <div className='row'>
      <div className='col-12'>
        <h5 className='text-start ps-0'>
          Short Bio
        </h5>
        <div className='row ps-0'>
          <p className='col-11 mb-0 text-start'>
            simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy.
          </p>
          <button className='col-1 btn btn-light rounded-3'>
            <i className="fa-regular fa-pen-to-square"></i>
          </button>
        </div>
        <hr className='mt-3'/>
      </div>
      <div className='col-12'>
        <h5 className='text-start ps-0'>
          Pinned Location
        </h5>
        <div className='row ps-0'> 
          <p className='col-11 mb-0 text-start'>
            Brahmanbaria-sadar, BD.
          </p>
          <button className='col-1 btn btn-light rounded-3'>
            <i className="fa-regular fa-pen-to-square"></i>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Intro
