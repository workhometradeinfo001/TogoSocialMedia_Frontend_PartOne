import React, { useState } from 'react'
import Intro from './SubItems/Intro';
import Work from './SubItems/Work';
import Contact from './SubItems/Contact';
import Education from './SubItems/Education';
import Details from './SubItems/Details';

const Information = (props) => {
    const {
        linkStyle, listStyle,
        linkOne, linkTwo,
        linkThree, linkFour,
        linkFive
    } = props;
    const [activeProflie, setactiveProfile] = useState("intro");
    const handleOnClick = (e, tabName)=>{
        e.preventDefault();
        setactiveProfile(tabName);
    }
    return (
        <div className='container mb-2'>
            <div className='row'>
                <div className='col-3 ps-0'>
                    <ul className='nav nav-pills flex-column align-items-start'>
                        <li className={listStyle}>
                            <a href='/' onClick={(e)=> handleOnClick(e, "intro")} 
                            className={`${linkStyle} ${activeProflie === "intro" && "active"}`}>
                                {linkOne}
                            </a>
                        </li>

                        <li className={listStyle}>
                            <a href='/' onClick={(e)=> handleOnClick(e, "details")} 
                            className={`${linkStyle} ${activeProflie === "details" && "active"}`}>
                                {linkTwo}
                            </a>
                        </li>

                        <li className={listStyle}>
                            <a href='/' onClick={(e)=> handleOnClick(e, "education")} 
                            className={`${linkStyle} ${activeProflie === "education" && "active"}`}>
                                {linkThree}
                            </a>
                        </li>

                        <li className={listStyle}>
                            <a href='/' onClick={(e)=> handleOnClick(e, "work")} 
                            className={`${linkStyle} ${activeProflie === "work" && "active"}`}>
                                {linkFour}
                            </a>
                        </li>

                        <li className={listStyle}>
                            <a href='/' onClick={(e)=> handleOnClick(e, "contact")} 
                            className={`${linkStyle} ${activeProflie === "contact" && "active"}`}>
                                {linkFive}
                            </a>
                        </li>
                    </ul>
                </div>
                <div className='col-9 border-start border-1'>
                    {activeProflie === "intro" && <Intro/>}
                    {activeProflie === "details" && <Details/>}
                    {activeProflie === "education" && <Education/>}
                    {activeProflie === "work" && <Work/>}
                    {activeProflie === "contact" && <Contact/>}
                </div>
            </div>
        </div>
    )
}

export default Information
