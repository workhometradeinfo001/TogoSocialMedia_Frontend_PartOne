import React from 'react'
import ProfileSection from './TopSideItems/ProfileSection'
import Navigation from './TopSideItems/Navigation'

const TopSide = () => {
  return (
    <>
    <div className='container position-relative'>
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300' viewBox='0 0 300 300'%3E%3Crect width='100%25' height='100%25' fill='%23dee2e6'/%3E%3Ctext x='50%25' y='50%25' fill='%236c757d' dy='.3em' font-family='Arial' font-size='20' text-anchor='middle'%3ENo Cover Available%3C/text%3E%3C/svg%3E"
        className="img-thumbnail w-100"
        style={{ height: "400px", objectFit: "cover" }}
        alt="Default Cover" />
      <div className="dropdown position-absolute" style={{ bottom: "15px", right: "30px" }}>
        <a className="btn btn-white dropdown-toggle" href="/" role="button" id="dropdownMenuLink" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
          Edit Cover Photo
        </a>
        <div className="dropdown-menu pb-0 pt-0 mt-1" style={{width: "200px"}} aria-labelledby="dropdownMenuButton">
          <a className="dropdown-item p-2" href="/"><i className="fa-solid fa-up-long me-2"></i>Upload</a>
          <a className="dropdown-item p-2" href="/"><i className="fa-brands fa-creative-commons-sa me-2"></i>Auto create</a>
          <hr className='m-0' />
          <a className="dropdown-item p-2" href="/"> <i className="fa-solid fa-trash me-1"></i> Remove</a>
        </div>
      </div>
    </div>
    <ProfileSection/>
    <hr className='mt-3'/>
    <Navigation/>
    </>
  )
}

export default TopSide

