import Header from "../../layout/Header.tsx";
import Footer from "../../layout/footer.tsx";
import FormDropdown from "../../components/dropdown/FormDropdown.tsx";
import FormInput from "../../components/input/FormInput.tsx";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from 'sweetalert2';
import Cookies from "js-cookie";
import axios from "axios";
import Dropdown from "../../components/dropdown/Dropdown.tsx";

function AddDriver(): JSX.Element {

    const navigate = useNavigate();
    const location = useLocation();

    let rider = location?.state?.rider;

    const [riderName, setriderName] = useState<string>(rider ? rider.riderName : "");
    const [riderNIC, setriderNIC] = useState<string>(rider ? rider.riderNIC : "");
    const [riderAddress, setriderAddress] = useState<string>(rider ? rider.riderAddress : "");
    const [riderPhoneNumber, setriderPhoneNumber] = useState<string>(rider ? rider.riderPhoneNumber : "");
    const [riderEmail, setriderEmail] = useState<string>(rider ? rider.riderEmail : "");
    const [riderGender, setSelectedriderGender] = useState<string>(rider ? rider.riderGender : " ");
    const [riderVehicleType, setriderVehicleType] = useState<string>(rider ? rider.riderVehicleType : "");
    const [riderAccountHolderName, setriderAccountHolderName] = useState<string>(rider ? rider.riderAccountHolderName : "Name");
    const [riderAccountNumber, setriderAccountNumber] = useState<string>(rider ? rider.riderAccountNumber : "Name");
    const [riderBranchName, setSelectedriderBranchName] = useState<string>(rider ? rider.riderBranchName : "Name");
    const [riderBankName, setriderBankName] = useState<string>(rider ? rider.riderBankName : "Name");

    const handleRiderName = (e: any, type: string) => {
        setriderName(e.target.value);
    }

    const handleRidernic = (e: any, type: string) => {
        setriderNIC(e.target.value);
    }
    const handleRiderAddress = (e: any, type: string) => {
        setriderAddress(e.target.value);
    }
    const handleRiderPhoneNumber = (e: any, type: string) => {
        setriderPhoneNumber(e.target.value);
    }
    const handleRiderEmail = (e: any, type: string) => {
        setriderEmail(e.target.value);
    }

    const handleSelectGender = (selectedOption: string): void => {
        setSelectedriderGender(selectedOption);
    }
    const handleVehicleType= (selectedOption: string): void => {
        setriderVehicleType(selectedOption);
    }
    const handleAccountHolderName = (e: any, type: string) => {
        setriderAccountHolderName(e.target.value);
    }
    const handleAccountNumber = (e: any, type: string) => {
        setriderAccountNumber(e.target.value);
    }
    const handleBranchName = (e: any, type: string) => {
        setSelectedriderBranchName(e.target.value);
    }

    const handleBankNameSelection = (selectedOption: string): void => {
        setriderBankName(selectedOption);
    };

    const submitDetails = () => {
        const headers = {
            'Content-Type': 'application/json',
        }

        let body = rider ? {
            id: rider._id,
            riderName:riderName,
            riderNIC: riderNIC,
            riderAddress: riderAddress,
            riderPhoneNumber: riderPhoneNumber,
            riderEmail: riderEmail,
            riderGender: riderGender,
            riderVehicleType: riderVehicleType,
            riderAccountHolderName: riderAccountHolderName,
            riderAccountNumber: riderAccountNumber,
            riderBranchName: riderBranchName,
            riderBankName: riderBankName,
        } : {
            riderName:riderName,
            riderNIC: riderNIC,
            riderAddress: riderAddress,
            riderPhoneNumber: riderPhoneNumber,
            riderEmail: riderEmail,
            riderGender: riderGender,
            riderVehicleType: riderVehicleType,
            riderAccountHolderName: riderAccountHolderName,
            riderAccountNumber: riderAccountNumber,
            riderBranchName: riderBranchName,
            riderBankName: riderBankName,
        }

        if (rider) {
            axios.put("http://localhost:8097/rider/editRider", body, { headers: headers })
                .then(r => {
                    Swal.fire({
                        icon: "success",
                        title: "Success!",
                        text: "Rider Details updaed successfully!",
                        confirmButtonColor: "#9333ea",
                        background: "#374151",
                        color: "#ffffff"
                    });
                    navigate('/driver');
                })
                .catch(e => {
                    Swal.fire({
                        icon: "error",
                        title: "Sorry!",
                        text: "Something went wrong",
                        confirmButtonColor: "#9333ea",
                        background: "#374151",
                        color: "#ffffff"
                    });
                })
        } else {
            axios.post("http://localhost:8097/rider/addRider", body, { headers: headers })
                .then(r => {
                    Swal.fire({
                        icon: "success",
                        title: "Success!",
                        text: "Rider Details saved successfully!",
                        confirmButtonColor: "#9333ea",
                        background: "#374151",
                        color: "#ffffff"
                    });
                    navigate('/driver');
                })
                .catch(e => {
                    Swal.fire({
                        icon: "error",
                        title: "Sorry!",
                        text: "Something went wrong",
                        confirmButtonColor: "#9333ea",
                        background: "#374151",
                        color: "#ffffff"
                    });
                })
        }
    }

    return (
        <div>
            <Header />
            <div
                className='flex justify-between items-center  p-5'>
                <h1 className="m-1 text-xl font-bold text-gray-600">{rider ? "Update Details" : "New Rider"}</h1>
            </div>
            <section
                style={{marginLeft: '278px'}}
                className={'grid grid-rows-1 grid-flow-col gap-3'}>

                <div className="flex">
                    <div style={{height: '670px'}} className="w-full max-w-sm p-4 bg-white border border-gray-200 rounded-lg shadow-sm sm:p-6 md:p-8 dark:bg-gray-800 dark:border-gray-700">
                        <h5 className="text-xl font-medium text-gray-900 dark:text-white mb-6">Driver Details</h5>
                        <form>
                            <div>
                                <FormInput
                                    type={'riderName'}
                                    name="riderName"
                                    label="Driver Name"
                                    placeholder="Driver Name"
                                    optional={false}
                                    callBack={handleRiderName}
                                    value={riderName}
                                />
                                <FormInput
                                    type={'riderNIC'}
                                    name="riderNIC"
                                    label="Driver NIC"
                                    placeholder="Driver NIC"
                                    optional={false}
                                    callBack={handleRidernic}
                                    value={riderNIC}
                                />
                                <FormInput
                                    type={'riderAddress'}
                                    name="riderAddress"
                                    label="Driver Address"
                                    placeholder="Driver Address"
                                    optional={false}
                                    callBack={handleRiderAddress}
                                    value={riderAddress}
                                />
                                <FormInput
                                    type={'riderPhoneNumber'}
                                    name="riderPhoneNumber"
                                    label="Driver PhoneNumber  "
                                    placeholder="Driver PhoneNumber  "
                                    optional={false}
                                    callBack={handleRiderPhoneNumber}
                                    value={riderPhoneNumber}
                                />
                                <FormInput
                                    type={'riderEmail'}
                                    name="riderEmail"
                                    label="Driver Email"
                                    placeholder="Driver Email"
                                    optional={false}
                                    callBack={handleRiderEmail}
                                    value={riderEmail}
                                />
                                <FormDropdown
                                    options={['Male', 'Female']}
                                    label={"Gender"}
                                    onSelect={handleSelectGender}
                                    value={riderGender}
                                />
                                  <FormDropdown
                                    options={['Bick', 'Car','Lorry']}
                                    label={"Vehicle Type"}
                                    onSelect={handleVehicleType}
                                    value={riderVehicleType}
                                />
                            </div>
                        </form>
                    </div>
                    <button className='text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 px-10 py-2 rounded-lg m-2 absolute right-5' onClick={submitDetails}>{rider ? "Update Details" : "Save Details"}</button>
                </div>
            </section>
        </div>
    )
}
export default AddDriver
