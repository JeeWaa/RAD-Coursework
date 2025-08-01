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

function AddEmployee(): JSX.Element {

    const navigate = useNavigate();
    const location = useLocation();

    let customer = location?.state?.customer;

    const [bussinessName, setbussinessName] = useState<string>(customer ? customer.bussinessName : "");
    const [bussinessUsername, setUsername] = useState<string>(customer ? customer.bussinessUsername : "");
    const [bussinessEmail, setemail] = useState<string>(customer ? customer.bussinessEmail : "");
    const [bussinessAddress, setaddress] = useState<string>(customer ? customer.bussinessAddress : "");
    const [bussinessPhoneNumber, setphoneNumber] = useState<string>(customer ? customer.bussinessPhoneNumber : "");
    const [sealItems, setSelectedSealItem] = useState<string>(customer ? customer.sealItems : "");
    const [accountHolderName, setaccountHolderName] = useState<string>(customer ? customer.accountHolderName : "Name");
    const [accountNumber, setaccountNumber] = useState<string>(customer ? customer.accountNumber : "Name");
    const [branchName, setbranchName] = useState<string>(customer ? customer.branchName : "Name");
    const [bankName, setSelectedBankName] = useState<string>(customer ? customer.bankName : "Name");
    const [pickUpAddress, setpickUpAddress] = useState<string>(customer ? customer.pickUpAddress : "Name");
    const [pickUpPhoneNumber, setpickUpPhoneNumber] = useState<string>(customer ? customer.pickUpPhoneNumber : "Name");
    const [activeStatus, setSelectedsetActiveStatus] = useState<string>(customer ? customer.activeStatus : "");

    const handleInput = (e: any, type: string) => {
        switch (type) {
            case 'bussinessName':
                setbussinessName(e.target.value)
                break;
            case 'bussinessUsername':
                setUsername(e.target.value)
                break;
            case 'bussinessEmail':
                setemail(e.target.value)
                break;
            case 'bussinessAddress':
                setaddress(e.target.value)
                break;
            case 'bussinessPhoneNumber':
                setphoneNumber(e.target.value)
                break;
            case 'accountHolderName':
                setaccountHolderName(e.target.value)
                break;
            case 'accountNumber':
                setaccountNumber(e.target.value)
                break;
            case 'branchName':
                setbranchName(e.target.value)
                break;
            case 'pickUpAddress':
                setpickUpAddress(e.target.value)
                break;
            case 'pickUpPhoneNumber':
                setpickUpPhoneNumber(e.target.value)
                break;
            case 'activeStatus':
                setpickUpPhoneNumber(e.target.value)
                break;
            case 'sealItems':
                setpickUpPhoneNumber(e.target.value)
                break;
        }
    }

    const handleSealItemsSelection = (selectedOption: string): void => {
        setSelectedSealItem(selectedOption);
    };

    const handleBankNameSelection = (selectedOption: string): void => {
        setSelectedBankName(selectedOption);
    };

    const handleActiveStatus = (selectedOption: string): void => {
        setSelectedsetActiveStatus(selectedOption);

        if (activeStatus === 'Active') {

            axios.post('http://localhost:8097/customer/send-email', {
                to: bussinessEmail,
                subject: 'Activated',
                text: 'Dear customer, your account is now active. Thank you for choosing our service.',
            })
                .then((response) => {
                    console.log('Email sent successfully', response.data);
                })
                .catch((error) => {
                    console.error('Failed to send email', error);
                });
        }
    };

    const submitDetails = () => {
        const headers = {
            'Content-Type': 'application/json',
        }

        let body = customer ? {
            id: customer._id,
            bussinessName: bussinessName,
            bussinessUsername: bussinessUsername,
            bussinessEmail: bussinessEmail,
            bussinessAddress: bussinessAddress,
            bussinessPhoneNumber: bussinessPhoneNumber,
            sealItems: sealItems,
            accountHolderName: accountHolderName,
            accountNumber: accountNumber,
            branchName: branchName,
            bankName: bankName,
            pickUpAddress: pickUpAddress,
            pickUpPhoneNumber: pickUpPhoneNumber,
            activeStatus: activeStatus
        } : {
            bussinessName: bussinessName,
            bussinessUsername: bussinessUsername,
            bussinessEmail: bussinessEmail,
            bussinessAddress: bussinessAddress,
            bussinessPhoneNumber: bussinessPhoneNumber,
            sealItems: sealItems,
            accountHolderName: accountHolderName,
            accountNumber: accountNumber,
            branchName: branchName,
            bankName: bankName,
            pickUpAddress: pickUpAddress,
            pickUpPhoneNumber: pickUpPhoneNumber,
            activeStatus: activeStatus
        }

        if (customer) {
            axios.put("http://localhost:8097/customer/editCustomer", body, { headers: headers })
                .then(r => {
                    Swal.fire({
                        icon: "success",
                        title: "Success!",
                        text: "Customer Details updated successfully!",
                        confirmButtonColor: "#9333ea",
                        background: "#374151",
                        color: "#ffffff"
                    });
                    navigate('/employee');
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
            axios.post("http://localhost:8097/customer/addCustomer", body, { headers: headers })
                .then(r => {
                    Swal.fire({
                        icon: "success",
                        title: "Success!",
                        text: "Customer Details saved successfully!",
                        confirmButtonColor: "#9333ea",
                        background: "#374151",
                        color: "#ffffff"
                    });
                    navigate('/employee');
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
            <div className='flex justify-between items-center  p-5'>
                <h1 className="m-1 text-xl font-bold text-gray-600">{customer ? "Update Details" : "New Customer"}</h1>

            </div>
            <section className={'grid grid-rows-1 grid-flow-col gap-3'} style={{marginLeft: '270px'}}>
                <div className="flex">
                    <div style={{height: '510px'}} className="w-full max-w-sm p-4 bg-white border border-gray-200 rounded-lg shadow-sm sm:p-6 md:p-8 dark:bg-gray-800 dark:border-gray-700">
                        <h5 className="text-xl font-medium text-gray-900 dark:text-white mb-6">Employee Details</h5>
                        <form className="space-y-6">
                            <div>
                                <FormInput
                                    type={'bussinessName'}
                                    name="bussinessName"
                                    label="Employer Name"
                                    placeholder="Employer Name"
                                    optional={false}
                                    callBack={handleInput}
                                    value={bussinessName}
                                />
                                <FormInput
                                    type={'bussinessUsername'}
                                    name="bussinessUsername"
                                    label="Employer Username"
                                    placeholder="Employer Username"
                                    optional={false}
                                    callBack={handleInput}
                                    value={bussinessUsername}
                                />
                                <FormInput
                                    type={'bussinessEmail'}
                                    name="bussinessEmail"
                                    label="Email"
                                    placeholder="Email"
                                    optional={false}
                                    callBack={handleInput}
                                    value={bussinessEmail}
                                />
                                <FormInput
                                    type={'bussinessAddress'}
                                    name="bussinessAddress"
                                    label="Address  "
                                    placeholder="Address  "
                                    optional={false}
                                    callBack={handleInput}
                                    value={bussinessAddress}
                                />
                                <FormInput
                                    type={'bussinessPhoneNumber'}
                                    name="bussinessPhoneNumber"
                                    label="Phone Number"
                                    placeholder="Phone Number"
                                    optional={false}
                                    callBack={handleInput}
                                    value={bussinessPhoneNumber}
                                />
                            </div>
                        </form>
                    </div>

                    <div style={{height: '280px', marginLeft: '10px', marginRight: '10px'}} className="w-full max-w-sm p-4 bg-white border border-gray-200 rounded-lg shadow-sm sm:p-6 md:p-8 dark:bg-gray-800 dark:border-gray-700">
                        <h5 className="text-xl font-medium text-gray-900 dark:text-white mb-6">Select Status</h5>
                        <form>
                            <div>
                                <div>
                                    <FormDropdown
                                        options={['New', 'Old']}
                                        label={"Type"}
                                        onSelect={handleSealItemsSelection}
                                        value={sealItems}
                                    />
                                    <Dropdown
                                        options={['Active', 'Non-Active']}
                                        onSelect={handleActiveStatus}
                                        color={activeStatus === 'Active' ? 'text-green-500 border-green-500 bg-green-100' : 'text-red-500 border-red-500 bg-red-100'}
                                        value={activeStatus}
                                    />
                                </div>
                            </div>
                        </form>
                    </div>

                    <button
                        className='text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 px-10 py-2 rounded-lg m-2 absolute right-5' onClick={submitDetails}>{customer ? "Update Details" : "Save Details"}</button>
                </div>
            </section>

        </div>
    )
}
export default AddEmployee
