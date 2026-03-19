import React, { useState } from 'react'
import Information from './Information';
import Post from './Post';
import Friends from './Friends';
import Payment from './Payment';

const Navigation = () => {
    const [activeProf, setactiveProf] = useState("info");
    const handleClick = (e, tabName) => {
        e.preventDefault();
        setactiveProf(tabName);
    }
    return (
        <div className="card text-center mb-3">
            <div className="card-header">
                <ul className="nav nav-tabs card-header-tabs">
                    <li className="nav-item">
                        <a className={`nav-link ${activeProf === "info" ? "active" : ""}`} 
                        onClick={(e) => handleClick(e, "info")} 
                        href="/">Info</a>
                    </li>
                    <li className="nav-item">
                        <a className={`nav-link ${activeProf === "post" ? "active" : ""}`} 
                        onClick={(e) => handleClick(e, "post")} 
                        href="/">Post</a>
                    </li>
                    <li className="nav-item">
                        <a className={`nav-link ${activeProf === "fnds" ? "active" : ""}`} 
                        onClick={(e) => handleClick(e, "fnds")} 
                        href="/">Friends</a>
                    </li>
                    <li className="nav-item">
                        <a className={`nav-link ${activeProf === "payment" ? "active" : ""}`} 
                        onClick={(e) => handleClick(e, "payment")} 
                        href="/">Payment</a>
                    </li>
                </ul>
            </div>
            <div className="card-body">
                {activeProf === "info" && <Information
                    linkStyle={`nav-link sidebar-link p-2 text-start p-0 me-1`}
                    listStyle={`nav-item w-100 m-2 ms-0 `}
                    linkOne={`Intro`}
                    linkTwo={`Details`}
                    linkThree={`Education`}
                    linkFour={`Work`}
                    linkFive={`Contact`}
                />}
                {activeProf === "post" && <Post />}
                {activeProf === "fnds" && <Friends />}
                {activeProf === "payment" && <Payment />}
            </div>
        </div>
    )
}

export default Navigation
