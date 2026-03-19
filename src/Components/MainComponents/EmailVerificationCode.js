import { useCallback, useContext, useState } from 'react'
import { toast } from "react-toastify"
// import useTabStatus from "../CustomHooks/useTabStatus"
import TogoContext from '../../Context/TogoContext'
import { useNavigate } from 'react-router-dom';

const EmailVerificationCode = (props) => {
    const { setprogress } = props;
    const context = useContext(TogoContext);
    const { objCreateUser, host, transferData } = context;
    const [jwtToken, setjwtToken] = useState("");
    const nagivate = useNavigate();
    const [verifycode, setverifycode] = useState({ verificationCode: "" });
    const endpointResentCode = "/register/confirm-verification-code";
    const endpointMatchCode = "/register/submit-code";
    const endpointCreateUser = "/register/create-account";
    const endpointDeleteCode = "/register/delete-code";
    const urlResentCode = `${host}${endpointResentCode}`;
    const urlMatchCode = `${host}${endpointMatchCode}`;
    const urlCreateAccount = `${host}${endpointCreateUser}`;
    const urlDeleteCode = `${host}${endpointDeleteCode}`;
    const getEmailFromObj = objCreateUser.email;
    const handleOnChange = (e) => {
        setverifycode({ ...verifycode, [e.target.name]: e.target.value })
    }
    const verifyCode = verifycode.verificationCode;

    const handeResendCode = async (e) => {
        e.preventDefault();
        setprogress(50);
        const response = await fetch(urlResentCode, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email: getEmailFromObj })
        })
        if (response.status === 201) {
            setprogress(100);
            toast.success("Code sent successfully");
        }

    }
    const handleDeleteCode = useCallback(async () => {
        const response = await fetch(urlDeleteCode, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email: objCreateUser.email })
        })
        if (response.status === 200) {
            setprogress(100);
            nagivate("/");
            toast.success("Account create successful.");
            transferData(jwtToken);
        } else {
            toast.error("Something Worng!");
            setprogress(100);
        }
    }, [objCreateUser, urlDeleteCode, nagivate, setprogress, transferData, jwtToken]);
    const handleCreateAccount = useCallback(async () => {
        try {
            const response = await fetch(urlCreateAccount, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(objCreateUser)
            })
            if (response.status === 201) {
                handleDeleteCode();
                setjwtToken(await response.text());
            } else {
                toast.info("Please, Try after 5 min.");
                setprogress(100);
            }
        } catch (error) {
            toast.error("Please, try again later!");
        }
    }, [urlCreateAccount, objCreateUser, handleDeleteCode, setprogress]);
    const handleSubmitCode = useCallback(async (e) => {
        e.preventDefault();
        setprogress(50);
        const payload = {
            email: objCreateUser.email,
            code: verifyCode
        }
        try {
            const response = await fetch(urlMatchCode, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            })
            if (response.status === 302) {
                handleCreateAccount();
            } else {
                toast.error("Code not match?");
                setprogress(100);
            }
        } catch (error) {
            toast.error("Something wrong! Try again later.");
        }
    }, [urlMatchCode, verifyCode, handleCreateAccount, objCreateUser, setprogress])

    return (
        <div className='bg-light'>
            <div className="container py-5">
                <div className="row justify-content-center">

                    <div className="col-md-6 col-lg-5 p-4 bg-white rounded shadow">

                        <h2 className="text-center mb-4 text-primary">🔐 Verify Your Email</h2>

                        <p className="text-center text-secondary mb-4">
                            A verification code has been sent to your email. Please enter it below.
                        </p>

                        <form>
                            <div className="mb-3">
                                <label htmlFor="verificationCode" className="form-label visually-hidden">Verification Code</label>
                                <input type="text"
                                    className="form-control form-control-lg text-center"
                                    id="verificationCode"
                                    placeholder="Enter verification code"
                                    aria-describedby="codeHelp"
                                    required
                                    name="verificationCode"
                                    value={verifycode.verificationCode}
                                    onChange={handleOnChange}
                                />
                            </div>

                            <div id="codeHelp" className="form-text text-center mb-4">
                                Didn't receive the code? Check your spam folder or
                                <button href="#" onClick={handeResendCode} className="link-secondary text-decoration-underline ms-1 border-0 btn-light">Resend Code</button>.
                            </div>

                            <div className="d-grid gap-2">
                                <button onClick={handleSubmitCode} type="submit" className="btn btn-success btn-lg">Submit Code</button>
                            </div>
                        </form>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default EmailVerificationCode
