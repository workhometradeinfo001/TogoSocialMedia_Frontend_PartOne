import React from 'react'

const LeftSideItem = () => {
    return (
        <div className="col-lg-5 col-md-12 d-none d-lg-flex account-left-panel">
            <div className="p-5 text-white d-flex flex-column justify-content-center align-items-start h-100">
                <h1 className="display-4 fw-bold mb-3 panel-title">Start Your Journey.</h1>
                <p className="lead fst-italic">
                    "The best way to predict the future is to create it."
                </p>
                <hr className="w-50 my-4 border-light" />
                <p>
                    Access exclusive features and personalized content by registering today.
                </p>
            </div>
        </div>
    )
}

export default LeftSideItem
