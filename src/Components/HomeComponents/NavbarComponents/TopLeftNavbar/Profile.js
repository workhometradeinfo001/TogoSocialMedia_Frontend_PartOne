import React, { useContext, useState } from 'react'
import logo from '../../../../img/logo512.png'
import TogoContext from '../../../../Context/TogoContext';
import { Link } from 'react-router-dom';
const Profile = () => {
    const context = useContext(TogoContext);
    const { setconfLogout } = context;
    const [hover, setHover] = useState(false);
    const [hoverTwo, setHoverTwo] = useState(false);
    const cardStyle = {
        backgroundColor: hover ? '#f9f9f9ff' : '#ffffffff',
        color: hover ? "#000" : "#212529bf",
        transition: 'background-color 0.2s'
    };
    const cardStyleTwo = {
        backgroundColor: hoverTwo ? '#f9f9f9ff' : '#ffffffff',
        cursor: 'pointer',
        transition: 'background-color 0.2s'
    };
    const handleLogout = (e) => {
        e.preventDefault();
        setconfLogout(true);
    }
    return (
        <div className="dropdown">
            <a className="dropdown-toggle active" href="/" role="button" id="dropdownMenuLink" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                <i className="fa-regular fa-user fab-pointer fa-xl ms-3"></i>
            </a>
            <div className="dropdown-menu mt-3 p-2" aria-labelledby="dropdownMenuLink" style={{ width: "350px" }}>
                <div className="card" alt="Profile" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} style={cardStyle}>
                    <div className='d-flex flex-row align-items-center'>
                        <img src={logo} className="card-img-top ms-2" alt="..." style={{ width: "50px", height: "50px" }} />
                        <p className="w-100 ms-1 mt-1 mb-0">Profile Name</p>
                    </div>
                    <hr className='ms-3 me-3 mt-1' />
                    <p className='ms-3 mt-0 mb-0'>id: 212022dfasdfdas</p>
                    <div className='ms-3 mt-0 mb-0 d-flex'>Status: <p className='text-success ms-2 mb-0 mt-0'>Active</p></div>
                    <button className='btn btn-primary d-flex align-items-center justify-content-center m-3'>
                        <i className="fa-solid fa-user"></i>
                        <Link to="/full-profile">
                            <p className='mb-0 ms-2 me-2 text-white'>See all profile</p>
                        </Link>
                    </button>
                </div>
                <div className='dropdown-item d-flex align-items-center justify-content-between mt-3 p-3 fab-pointer'>
                    <i className="fa-solid fa-gear fa-xl"></i>
                    <p className='mb-0 flex-grow-1 ms-2 text-start'>Settings & Privacy</p>
                    <i className="fa-solid fa-right-to-bracket"></i>
                </div>
                <div className='dropdown-item d-flex align-items-center justify-content-between mb-3 p-3 fab-pointer'>
                    <i className="fa-solid fa-circle-question fa-xl"></i>
                    <p className='mb-0 flex-grow-1 ms-2 text-start'>Help & Support</p>
                    <i className="fa-solid fa-right-to-bracket"></i>
                </div>
                <hr />
                <div onClick={handleLogout} className='card' onMouseEnter={() => setHoverTwo(true)} onMouseLeave={() => setHoverTwo(false)} style={cardStyleTwo}>
                    <p className='text-center mb-0 p-2'>
                        Logout
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Profile
