import React from 'react'

const Message = () => {
    return (
        <div className="dropdown show">
            <a className="dropdown-toggle" href="/" role="button" id="dropdownMenuLink" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                <i className="fa-regular fa-message fab-pointer fa-xl ms-3" aria-label="Message"></i>
            </a>
            <div className="dropdown-menu mt-3" aria-labelledby="dropdownMenuLink">
                <a className="dropdown-item" href="/">Action</a>
                <a className="dropdown-item" href="/">Another action</a>
                <a className="dropdown-item" href="/">Something else here</a>
            </div>
        </div>
    )
}

export default Message
