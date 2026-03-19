import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import TogoContext from "../../../Context/TogoContext";
import FirstName from "./FormItems/FirstName";
import LastName from "./FormItems/LastName";
import Email from "./FormItems/Email";
import Password from "./FormItems/Password";
import PhnNumCountryCode from "./FormItems/PhnNumCountryCode";
import SubmitButton from "./FormItems/SubmitButton";
import CheckBox from "./FormItems/CheckBox";
import LeftSideItem from "./FormItems/LeftSideItem";

const CreateAccount = (props) => {
    const { setprogress } = props;
    const context = useContext(TogoContext);
    const { userAgent, objCreateUser, host } = context;
    const textOfAcceptness = "I accept this ";
    const createAccountKey = "capp";
    const navigate = useNavigate();
    const [checkBoxState, setcheckBoxState] = useState(false);
    const [parseValidity, setparseValidity] = useState("");
    const handleOnCheck = (e) => {
        const isChecked = e.target.checked;
        setcheckBoxState(isChecked);
    }
    const url = `${host}/register/confirm-verification-code`;
    const handleCreateForm = async (e) => {
        e.preventDefault();
        setprogress(50);
        try {
            if (!checkBoxState) {
                toast.info("Please, mark the privacy policy!");
                setparseValidity("is-invalid");
                setprogress(100);
                return;
            }
            setparseValidity("");
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    // Dynamically set the custom header
                    'X-Client-User-Agent': userAgent
                },
                body: JSON.stringify({ email: objCreateUser.email })
            });
            if (response.ok) {
                navigate("/EmailVerificationCode");
                setprogress(100);
            } else {
                let errorBody = {};
                try {
                    errorBody = await response.json();
                } catch (jsonError) {
                    errorBody = { message: response.statusText || "Unknown server error." };
                }
                let errorMessage = `Registration failed: ${errorBody.message || errorBody.error || "Please check your form details."}`;
                console.error(`Error ${response.status}:`, errorBody);
                setprogress(100);
                toast.error(errorMessage);
            }

        } catch (error) {
            console.error("Network Error:", error);
            toast.error(error);
        }
    }

    return (
        <div>
            <div className="container-fluid h-100 p-0">
                <div className="row g-0 h-100">
                    <LeftSideItem />
                    <div className="col-lg-7 col-md-12 d-flex align-items-center justify-content-center p-4 p-md-5 bg-white">

                        <div className="card border-0 w-100 form-card">
                            <div className="card-body p-0">
                                <h2 className="card-title text-center mb-5 fw-bold text-dark">Create New Account</h2>

                                <form className="row g-3" onSubmit={handleCreateForm}>
                                    <div className="col-md-6">
                                        <FirstName />
                                    </div>
                                    <div className="col-md-6">
                                        <LastName />
                                    </div>
                                    <div className="col-12">
                                        <Email />
                                    </div>
                                    <div className="col-12">
                                        <PhnNumCountryCode />
                                    </div>
                                    <div className="col-12 d-flex justify-content-between">
                                        <Password />
                                    </div>
                                    <div className="col-12 mt-4">
                                        <CheckBox
                                            valueOne={textOfAcceptness}
                                            valueTwo={"Privacy Policy"}
                                            location="create_account_pp"
                                            keyValue={createAccountKey}
                                            handleOnChange={handleOnCheck}
                                            checkValidity={parseValidity}
                                        />
                                    </div>
                                    <div className="col-12 mt-4">
                                        <SubmitButton />
                                    </div>
                                </form>

                                <div className="text-center mt-4 pt-3 border-top">
                                    Already a member? <Link to="/" className="text-secondary text-decoration-none fw-bold">Log In</Link>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default CreateAccount;