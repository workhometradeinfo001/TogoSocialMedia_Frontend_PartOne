import { useContext, useState, useMemo } from "react";
import { Link } from "react-router-dom"
import TogoContext from "../Context/TogoContext";
import { toast } from "react-toastify";
import SubmitVerificationCode from "./MainComponents/CreateAccountComp/ForgetPassword/SubmitVerificationCode";

const ForgetPassword = (props) => {
    const { setprogress } = props;
    const { host, emailForUpdatePass } = useContext(TogoContext);
    const [emailInput, setemailInput] = useState("");
    const [d_control, setd_control] = useState(true);
    const [validity, setvalidity] = useState("");
    const emailMemo = useMemo(()=> emailInput, [emailInput]);
    const regex_email = useMemo(() => /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, []);
    const end_point = "/forgetpass/emailValidation";
    const end_pointVerifyCode = "/forgetpass/code/verify-code";
    const url = `${host}${end_point}`;
    const urlCodeVerify = `${host}${end_pointVerifyCode}`;
    const handleOnChange = (e) => {
        const newValue = e.target.value;
        setemailInput(newValue);
        const checkEmail = regex_email.test(newValue);
        if (newValue === "") {
            setvalidity("");
        } else if (checkEmail) {
            setvalidity("is-valid");
            emailForUpdatePass.current = newValue;
        } else {
            setvalidity("is-invalid");
        }
    }
    const handleResetPass = async (e) => {
        e.preventDefault();
        setprogress(30);
        try {
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email: emailInput })
            })
            setprogress(60);
            if (response.ok) {
                setd_control(false);
                setprogress(100);
            } else {
                toast.info("Enter a Valid email!");
                setprogress(100);
            }
        } catch (error) {
            toast.error("Try after 10 min.");
            setprogress(100);
        }
    }
    return (
        <>
            <div className={`container-fluid ${d_control ? "d-block" : "d-none"}`}>
                <div className="row justify-content-center align-items-center min-vh-100">
                    <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5">
                        <div className="card shadow-lg border-0 rounded-4">
                            <div className="card-header bg-primary text-white text-center py-4 border-0">
                                <div className="mb-3">
                                    <i className="fas fa-lock fa-3x"></i>
                                </div>
                                <h3 className="mb-2 fw-bold">Forgot Password?</h3>
                                <p className="mb-0 text-white-50">Enter your email to reset your password</p>
                            </div>
                            <div className="card-body p-4 p-md-5">
                                <form onSubmit={handleResetPass}>
                                    <div className="mb-4">
                                        <label htmlFor="email" className="form-label fw-semibold">
                                            Email Address <span className="text-danger">*</span>
                                        </label>
                                        <div className="input-group input-group-lg p-2">
                                            <input
                                                type="email"
                                                className={`form-control ${validity}`}
                                                id="email"
                                                name="emailInput"
                                                value={emailInput}
                                                onChange={handleOnChange}
                                                placeholder="Enter your email address"
                                                required
                                            />
                                        </div>
                                        <div className="form-text">
                                            <i className="fas fa-shield-alt text-success me-1"></i>
                                            Your information is safe and secure
                                        </div>
                                    </div>
                                    <div className="d-grid gap-2 mb-3">
                                        <button type="submit" className="btn btn-primary btn-lg fw-semibold">
                                            <i className="fas fa-paper-plane me-2"></i>Send Reset Link
                                        </button>
                                    </div>
                                    <div className="row align-items-center my-4">
                                        <div className="col"><hr className="border-secondary" /></div>
                                        <div className="col-auto text-muted">OR</div>
                                        <div className="col"><hr className="border-secondary" /></div>
                                    </div>
                                    <div className="text-center">
                                        <Link to="/" className="btn btn-outline-secondary w-100">
                                            <i className="fas fa-arrow-left me-2"></i>Back to Login
                                        </Link>
                                    </div>
                                </form>

                            </div>
                            <div className="card-footer bg-light text-center py-3 border-0">
                                <small className="text-muted">
                                    Need more help?
                                    <a href="/" className="text-decoration-none fw-semibold"> Contact Support</a>
                                </small>
                            </div>

                        </div>
                        <div className="card mt-4 bg-white bg-opacity-25 border-0">
                            <div className="card-body p-3">
                                <div className="row g-3 text-white">
                                    <div className="col-12 col-md-4 text-center">
                                        <i className="fas fa-clock fa-2x mb-2 d-block"></i>
                                        <small className="fw-semibold">Quick Response</small>
                                        <div><small>Within 5 minutes</small></div>
                                    </div>
                                    <div className="col-12 col-md-4 text-center">
                                        <i className="fas fa-lock fa-2x mb-2 d-block"></i>
                                        <small className="fw-semibold">Secure Process</small>
                                        <div><small>256-bit encryption</small></div>
                                    </div>
                                    <div className="col-12 col-md-4 text-center">
                                        <i className="fas fa-headset fa-2x mb-2 d-block"></i>
                                        <small className="fw-semibold">24/7 Support</small>
                                        <div><small>Always here to help</small></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            <SubmitVerificationCode
                validity={validity}
                email={emailMemo}
                url={url}
                urlCodeVerify={urlCodeVerify}
                setprogress={setprogress}
                userInput={""}
                displayControl={d_control ? "d-none" : "d-block"}
            />
        </>

    )
}

export default ForgetPassword