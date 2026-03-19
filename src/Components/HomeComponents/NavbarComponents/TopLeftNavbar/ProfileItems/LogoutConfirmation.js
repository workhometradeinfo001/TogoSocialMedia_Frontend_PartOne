import React, { useContext } from 'react'
import TogoContext from '../../../../../Context/TogoContext'
import { useNavigate } from 'react-router-dom';

const LogoutConfirmation = () => {
    const context = useContext(TogoContext);
    const {setconfLogout} = context;
    const navigate = useNavigate();
    const handleCancel = (e)=>{
        e.preventDefault();
        setconfLogout(false);
    }
    const handleConfirm = (e)=>{
        e.preventDefault();
        setconfLogout(false);
        localStorage.removeItem("access_token");
        navigate("/");
    }
    return (
        <>
            <div className='container mt-5 sticky-top d-flex align-items-center justify-content-center'>
                <div className='card text-center p-3 w-25'>
                    <p>
                        Are you sure?
                    </p>
                    <div className='card-body d-flex justify-content-between'>
                        <button onClick={handleConfirm} className='btn btn-success mb-0'>Confirm</button>
                        <button onClick={handleCancel} className='btn btn-info mb-0'>Cancel</button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default LogoutConfirmation
