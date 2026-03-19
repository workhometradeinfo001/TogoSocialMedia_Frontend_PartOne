import React, { useContext, useRef, useState } from 'react'
import NewPassword from './UpdatePassFolder/NewPassword'
import ConfirmNewPass from './UpdatePassFolder/ConfirmNewPass'
import SubmitButton from './UpdatePassFolder/SubmitButton'
import Heading from './UpdatePassFolder/Heading'
import { Link, useNavigate } from 'react-router-dom'
import TogoContext from '../../../../Context/TogoContext'
import { toast } from 'react-toastify'

const UpdatePassword = (props) => {
    const { setprogress } = props;
    const { host, emailForUpdatePass } = useContext(TogoContext);
    const storePassword = useRef("");
    const storeConfirmPass = useRef("");
    const [isValid, setisValid] = useState(true);
    const navigate = useNavigate();
    const endPoint_UpdatePass = "/forgetpass/update-pass";
    const urlUpdPass = `${host}${endPoint_UpdatePass}`;
    const handlePass = (newData) => {
        storePassword.current = newData;
        checkValidity();
    };
    const handleConPass = (newData) => {
        storeConfirmPass.current = newData;
        checkValidity();
    };
    const checkValidity = () => {
        const passLen = storePassword.current.length;
        const conPassLen = storeConfirmPass.current.length;
        const match = passLen >= 8 && conPassLen >= 8 &&
            storePassword.current === storeConfirmPass.current;
        setisValid(match ? false : true);
    }
    const handleClickFun = async (e) => {
        e.preventDefault();
        setprogress(50);
        try {
            const response = await fetch(urlUpdPass, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email: emailForUpdatePass.current, password: storePassword.current })
            })
            if (response.status === 200) {
                navigate("/");
                toast.success("Password Update Successful.");
                setprogress(100);
            } else {
                setprogress(100);
                toast.info("Check information!");
            }
        } catch (error) {
            toast.error("Try after 5 min.");
            setprogress(100);
        }
    };
    return (
        <div className="container">
            <div className="row min-vh-100 align-items-center justify-content-center">
                <div className="col-12 col-md-8 col-lg-5">
                    <div className="card border-0 shadow-lg">
                        <div className="card-body p-5">
                            <Heading
                                headingOne={"Secure Account"}
                                paragraph={"Please enter your new credentials below."}
                            />
                            <form id="pwForm" className="needs-validation" noValidate>
                                <NewPassword
                                    label={"New Password"}
                                    headingFive={"At least 8 characters."}
                                    onSendData={handlePass}
                                />
                                <ConfirmNewPass onSendData={handleConPass} />
                                <SubmitButton textButton={isValid ? "Not Match!" : "Update Password"}
                                    handleOnClick={handleClickFun}
                                    btnDisable={isValid}
                                />
                            </form>

                            <div className="text-center mt-4">
                                <Link to="/" className="text-decoration-none small text-secondary">Back to Login</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default UpdatePassword
