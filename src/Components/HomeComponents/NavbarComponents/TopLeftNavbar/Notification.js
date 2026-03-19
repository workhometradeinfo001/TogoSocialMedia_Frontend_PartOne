import React from 'react'

const Notification = () => {
    return (
        <div className="dropdown show">
            <a className="dropdown-toggle" href="/" role="button" id="dropdownMenuLink" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                <i className="fa-regular fa-bell fab-pointer fa-xl ms-3"></i>
            </a>
            <div className="dropdown-menu mt-3" aria-labelledby="dropdownMenuLink">
                <a className="dropdown-item" href="/">Action</a>
                <a className="dropdown-item" href="/">Another action</a>
                <a className="dropdown-item" href="/">Something else here</a>
            </div>
        </div>
    )
}

export default Notification
