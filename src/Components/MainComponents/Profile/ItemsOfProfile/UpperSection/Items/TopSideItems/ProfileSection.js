import React from 'react'

const ProfileSection = () => {
    return (
        <div className='container'>
            <div className='row mt-3'>
                <div className='col-6 d-flex'>
                    <div className="card p-3  border-0 " >
                        <img className="card-img-top position-relative rounded-3 overflow-hidden"
                            style={{ width: "150px", height: "150px", background: "#d3cece" }}
                            src="..." alt='Profile' />
                        <div className="card-body position-absolute p-1" style={{ bottom: "2px", left: "5px" }} >
                            <a href="/" className="btn" style={{ background: "#DDD" }}>
                                <i className="fa-solid fa-camera"></i>
                            </a>
                        </div>
                    </div>
                    <div className='mt-3'>
                        <p className='mb-0 mt-0 fs-3'>User Name</p>
                        <p className='mb-0 mt-0 fw-bold'>Count of Friends</p>
                        <p className='mb-0 mt-3 fst-italic'>Short Description</p>
                        <p className='mb-0 mt-0'>Location City</p>
                    </div>
                </div>
                <div className='col-6 mt-3'>
                    <div className='d-flex justify-content-end'>
                        <p className='me-2'>
                            User Id:
                        </p>
                        <p>
                            454545427744
                        </p>
                    </div>
                    <div className='d-flex justify-content-end'>
                        <p>
                            email@example.com
                        </p>
                    </div>
                    <div className='d-flex justify-content-end'>
                        <p>Token:</p>
                        <p className='fw-bold ms-2'>20000</p>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default ProfileSection
