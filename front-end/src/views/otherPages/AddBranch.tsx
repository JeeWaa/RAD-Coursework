import Header from "../../layout/Header.tsx";
import Footer from "../../layout/footer.tsx";
import FormInput from "../../components/input/FormInput.tsx";
import Swal from 'sweetalert2';
import { useLocation, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import axios from "axios";
import { useState } from "react";

function AddBranch(): JSX.Element {

    const navigate = useNavigate();
    const location = useLocation();

    let branch = location?.state?.branch;

    const [branchName, setbranchName] = useState<string>(branch ? branch.branchName : "");
    const [branchAddress, setbranchAddress] = useState<string>(branch ? branch.branchAddress : "");
    const [branchPhoneNumber, setbranchPhoneNumber] = useState<string>(branch ? branch.branchPhoneNumber : "");
    const [branchEmail, setbranchEmail] = useState<string>(branch ? branch.branchEmail : "");

    const handleInput = (e: any, type: string) => {
        switch (type) {
            case 'branchName':
                setbranchName(e.target.value)
                break;
            case 'branchAddress':
                setbranchAddress(e.target.value)
                break;
            case 'branchPhoneNumber':
                setbranchPhoneNumber(e.target.value)
                break;
            case 'branchEmail':
                setbranchEmail(e.target.value)
                break;
        }
    }

    const submitDetails = () => {
        const headers = {
            'Content-Type': 'application/json',
        }

        let body = branch ? {
            id: branch._id,
            branchName: branchName,
            branchAddress: branchAddress,
            branchPhoneNumber: branchPhoneNumber,
            branchEmail: branchEmail
        } : {
            branchName: branchName,
            branchAddress: branchAddress,
            branchPhoneNumber: branchPhoneNumber,
            branchEmail: branchEmail
        }

        if (branch) {
            axios.put("http://localhost:8097/branch/editBranch", body, { headers: headers })
                .then(r => {
                    Swal.fire({
                        icon: "success",
                        title: "Success!",
                        text: "Branch Details updated successfully!",
                        confirmButtonColor: "#9333ea",
                        background: "#374151",
                        color: "#ffffff"
                    });
                    navigate('/branch');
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
            axios.post("http://localhost:8097/branch/addBranch", body, { headers: headers })
                .then(r => {

                    Swal.fire({
                        icon: "success",
                        title: "Success!",
                        text: "Branch Details saved successfully!",
                        confirmButtonColor: "#9333ea",
                        background: "#374151",
                        color: "#ffffff"
                    });

                    navigate('/branch');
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
        <>
            <div>
                <Header/>
                <div
                    style={{marginLeft: '278px', marginTop: '70px'}}
                    className="w-full max-w-sm p-4 bg-white border border-gray-200 rounded-lg shadow-sm sm:p-6 md:p-8 dark:bg-gray-800 dark:border-gray-700">
                    <form className="space-y-6">
                        <h5 className="text-xl font-medium text-gray-900 dark:text-white">Branch Management</h5>
                        <div>
                            <FormInput
                                type={'branchName'}
                                name="branchName"
                                label="Branch Name"
                                placeholder="Branch Name"
                                optional={false}
                                callBack={handleInput}
                                value={branchName}
                            />
                            <FormInput
                                type={'branchAddress'}
                                name="branchAddress"
                                label="branch Address"
                                placeholder="Address"
                                optional={false}
                                callBack={handleInput}
                                value={branchAddress}
                            />
                            <FormInput
                                type={'branchPhoneNumber'}
                                name="branchPhoneNumber"
                                label="Contact Number"
                                placeholder="Contact Number"
                                optional={false}
                                callBack={handleInput}
                                value={branchPhoneNumber}
                            />
                            <FormInput
                                type={'branchEmail'}
                                name="branchEmail"
                                label="Branch Email"
                                placeholder="Email"
                                optional={false}
                                callBack={handleInput}
                                value={branchEmail}
                            />
                        </div>
                    </form>
                    <button
                        onClick={submitDetails}
                        className="mt-10 w-full text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                        {branch ? "Update Details" : "Save Details"}
                    </button>
                </div>
            </div>
        </>
    )
}

export default AddBranch
