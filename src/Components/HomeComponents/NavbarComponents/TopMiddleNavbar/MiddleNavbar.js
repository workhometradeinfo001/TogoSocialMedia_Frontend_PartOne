import React, { useContext, useEffect, useState } from 'react'
import MiddleNavbarContext from '../../../../Context/TopMiddleNavbarContext/MiddleNavbarContext';

const TopMiddleNavbar = (props) => {
    const {
        linkOne,
        linkTwo,
        linkThree,
        linkFour,
        classNameAttrDiv,
        classNameAttrLink
    } = props;
    const { setactiveProfRef } = useContext(MiddleNavbarContext);
    const [activeProf, setactiveProf] = useState("hzbrl");
    const handleClick = (e, tabName) => {
        e.preventDefault();
        setactiveProf(tabName);
        setactiveProfRef(tabName);
    };
    useEffect(()=>{
        setactiveProfRef(activeProf);
    });
    return (
        <div className='mx-auto'>
            <div className='row'>
                <div className={classNameAttrDiv}>
                    <a href='/' onClick={(e) => handleClick(e, "hzbrl")}
                        className={`${classNameAttrLink} ${activeProf === "hzbrl" ? "active text-dark fw-bold" : "text-muted"}`}
                    >{linkOne}</a>
                </div>
                <div className={classNameAttrDiv}>
                    <a href='/' onClick={(e) => handleClick(e, "reels")}
                        className={`${classNameAttrLink} ${activeProf === "reels" ? "active text-dark fw-bold" : "text-muted"}`}
                    >{linkTwo}</a>
                </div>
                <div className={classNameAttrDiv}>
                    <a href='/' onClick={(e) => handleClick(e, "market")}
                        className={`${classNameAttrLink} ${activeProf === "market" ? "active text-dark fw-bold" : "text-muted"}`
                        }>{linkThree}</a>
                </div>
                <div className={classNameAttrDiv}>
                    <a href='/' onClick={(e) => handleClick(e, "work")}
                        className={`${classNameAttrLink} ${activeProf === "work" ? "active text-dark fw-bold" : "text-muted"}`}>
                        {linkFour}</a>
                </div>
            </div>
        </div>
    )
}

export default TopMiddleNavbar
