import React, { useCallback, useContext, useEffect, useState } from 'react'
import { CountryCode } from '../../../Data/CountriesCode'
import useDebounce from '../../../CustomHooks/useDebouncing'
import { toast } from 'react-toastify';
import TogoContext from '../../../../Context/TogoContext';

const PhnNumCountryCode = () => {
    const { host, setcafdStatus, setphoneNum, setcountryCode } = useContext(TogoContext);
    const [phnNmData, setphnNmData] = useState({ countryCode: "+880", inputPhNmFour: "", inputPhNmSeven: "", fourValidity: "", sevenValidity: "" });
    const [manualNumber, setmanualNum] = useState(false);
    const [placeholder, setplaceholder] = useState();
    const minLFour = 4;
    const minLSeven = 7;
    const url = `${host}/register/checkNumber`;
    const handleOnChange = (e) => {
        setphnNmData({ ...phnNmData, [e.target.name]: e.target.value });
    };
    const shortEntryPhNmbr = useDebounce(phnNmData.inputPhNmFour, 900);
    const longEnteryPhNmbr = useDebounce(phnNmData.inputPhNmSeven, 900);
    const handleCheckLabel = (e) => {
        const isChecked = e.target.checked;
        setmanualNum(isChecked);
        if (isChecked) {
            setplaceholder("Number with contry code");
            setphnNmData(prev => ({ ...prev, inputPhNmFour: "", fourValidity: "" }));
        } else {
            setphnNmData(prev => ({ ...prev, inputPhNmSeven: "", sevenValidity: "" }));
        }
    };
    const numberLengthCheck = useCallback(() => {
        const matchCC = CountryCode.find(cc => cc.code === phnNmData.countryCode);
        const get_nml = matchCC ? matchCC.nml : "";
        const matchInput = get_nml ? get_nml === phnNmData.inputPhNmFour.length : false;
        return matchInput;
    }, [phnNmData.countryCode, phnNmData.inputPhNmFour.length]);

    const fetchNumber = useCallback(async () => {
        try {
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(
                    manualNumber ? { phnNumber: "+" + phnNmData.inputPhNmSeven } :
                        { numCountryCode: phnNmData.countryCode, phnNumber: phnNmData.inputPhNmFour })
            })
            if (response.status === 302) {
                toast.info("Number already exits");
                manualNumber ? setphnNmData(prev => ({ ...prev, sevenValidity: "is-invalid" })) :
                    setphnNmData(prev => ({ ...prev, fourValidity: "is-invalid" }));
                setcafdStatus(prev => ({ ...prev, phNmbr: "false" }));
            } else if (response.ok) {
                manualNumber ? setphnNmData(prev => ({ ...prev, sevenValidity: "is-valid" })) :
                    setphnNmData(prev => ({ ...prev, fourValidity: "is-valid" }));
                setcafdStatus(prev => ({ ...prev, phNmbr: "true" }));
                if (manualNumber) {
                    const data = await response.json();
                    setcountryCode(data.nationalCode);
                    setphoneNum(data.nationalNumber);
                } else {
                    setcountryCode(phnNmData.countryCode);
                    setphoneNum(phnNmData.inputPhNmFour);
                }
            } else {
                toast.info("Try after 10 min!");
            }
        } catch (error) {
            toast.error("Something wrong! Try after 5 min.");
        }

    }, [phnNmData.inputPhNmFour,
        url, manualNumber, phnNmData.inputPhNmSeven,
    phnNmData.countryCode, setcafdStatus,
        setcountryCode, setphoneNum
    ]);
    const validityCheck = useCallback(() => {
        if (manualNumber === false) {
            const checking = numberLengthCheck();
            if (checking) {
                fetchNumber();
            } else {
                if (phnNmData.inputPhNmFour === "") {
                    setphnNmData(prev => ({ ...prev, fourValidity: "" }));
                    setcafdStatus(prev => ({ ...prev, phNmbr: "false" }));
                } else {
                    setphnNmData(prev => ({ ...prev, fourValidity: "is-invalid" }));
                    setcafdStatus(prev => ({ ...prev, phNmbr: "false" }));
                }
            }
        } else {
            const lengthInputSeven = phnNmData.inputPhNmSeven.length;
            if (phnNmData.inputPhNmSeven === "") {
                setphnNmData(prev => ({ ...prev, sevenValidity: "" }));
                setcafdStatus(prev => ({ ...prev, phNmbr: "false" }));
            } else if (lengthInputSeven >= 1 && lengthInputSeven < minLSeven) {
                setphnNmData(prev => ({ ...prev, sevenValidity: "is-invalid" }));
                setcafdStatus(prev => ({ ...prev, phNmbr: "false" }));
            } else {
                fetchNumber();
            }
        }

    }, [fetchNumber, numberLengthCheck, setcafdStatus, phnNmData.inputPhNmFour, phnNmData.inputPhNmSeven, manualNumber]);
    useEffect(() => {
        validityCheck();
    }, [shortEntryPhNmbr, longEnteryPhNmbr, validityCheck]);

    return (
        <div className="row">
            <div className="col-3">
                <label htmlFor="inputNumber" className="form-label">Country</label>
                <select
                    className='form-select'
                    aria-label='Default select'
                    name='countryCode'
                    disabled={manualNumber === true}
                    value={phnNmData.countryCode}
                    onChange={handleOnChange}
                >
                    {CountryCode
                        .sort((a, b) => a.name.localeCompare(b.name))
                        .map((country) => (
                            <option
                                key={country.iso} value={country.code}
                            >
                                {country.code} ({country.iso}) - {country.name}
                            </option>
                        ))
                    }
                </select>
            </div>
            <div className="col-9">
                <label htmlFor="FORM_ELEMENT" className="form-label">Phone number</label>
                <input
                    type="number"
                    className={`form-control ${phnNmData.fourValidity}`}
                    name="inputPhNmFour"
                    disabled={manualNumber === true}
                    value={phnNmData.inputPhNmFour}
                    onChange={handleOnChange}
                    minLength={minLFour}
                    placeholder="13********"
                    autoComplete='new-number'
                />
                <small className='text-muted' id='min_length'>
                    At least 4 number.
                </small>
            </div>
            <div className='col-12 mt-3'>
                <div className="form-check">
                    <input className="form-check-input" onChange={handleCheckLabel} value={false} type="checkbox" id="flexCheckIndeterminate" />
                    <label className="form-check-label" htmlFor="flexCheckIndeterminate">
                        Didn't see my country?
                    </label>
                </div>
                {manualNumber === true ?
                    <input
                        placeholder={placeholder}
                        className={`form-control ${phnNmData.sevenValidity}`}
                        type='number'
                        id='manualNumberInput'
                        name='inputPhNmSeven'
                        minLength={minLSeven}
                        maxLength={17}
                        value={phnNmData.inputPhNmSeven || ""}
                        onChange={handleOnChange}
                    /> : <input
                        className='form-control'
                        id='manualNumberInput' value={phnNmData.inputPhNmSeven || ""} disabled />}
                <small className='text-muted' id='min_length'>
                    At least 7 Number.
                </small>

            </div>

        </div>
    )
}

export default PhnNumCountryCode
