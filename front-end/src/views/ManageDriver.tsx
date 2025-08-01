import Dropdown from '../components/dropdown/Dropdown';
import React, { useState, useEffect } from 'react';
import Header from "../layout/Header.tsx";
import Footer from "../layout/footer";
import { Link, useNavigate } from "react-router-dom";
import Swal, { SweetAlertResult, SweetAlertOptions } from 'sweetalert2';
import Cookies from "js-cookie";
import axios from "axios";

interface Data {
    id: number,
    riderName: string,
    riderNIC: string,
    riderAddress: string,
    riderPhoneNumber: string,
    riderEmail: string,
    status: string
}

const ManageDriver = (): JSX.Element => {

    const navigate = useNavigate();

    const [data, setData] = useState<Data[]>([]);

    useEffect(() => {
        getRiderDetails();
    }, []);

    const getRiderDetails = () => {
        const headers = {
            'Content-Type': 'application/json',
        }
        axios.get("http://localhost:8097/rider/riderList", { headers: headers })
            .then(r => {
                console.log(r.data.data);
                setData(r.data.data);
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

    const handleDeleteButton = (r: any) => {
        Swal.fire({
            icon: "question",
            title: "Are you sure to delete this ?",
            showCancelButton: true,
            confirmButtonText: "Yes",
            customClass: {
                confirmButton: 'bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded ml-2',
            },
            confirmButtonColor: "#9333ea",
            background: "#374151",
            color: "#ffffff"
        }).then((result) => {
            if (result.isConfirmed) {
                let id = r._id;
                const headers = {
                    'Content-Type': 'application/json',
                }

                axios.delete(`http://localhost:8097/rider/${id}`, { headers: headers })
                    .then(r => {
                        Swal.fire({
                            icon: "success",
                            title: "Success!",
                            text: "Rider deleted successfully!",
                            confirmButtonColor: "#9333ea",
                            background: "#374151",
                            color: "#ffffff"
                        });
                        getRiderDetails();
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
        });
    }
    return (

        <div>
            <Header />
            <div className='flex justify-between items-center p-5' style={{marginTop: '70px'}}>
                {/* Page Title */}
                <h1 className="m-1 text-xl font-bold text-gray-600">Driver</h1>

                {/* Add New rider Button - if you want to add new one click this button */}
                <button className='text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 px-10 py-2 rounded-lg m-2 absolute right-5'>
                    <Link to={'/addDriver'}> Add New Driver</Link>
                </button>
            </div>

            {/* view table */}
            <div className='mx-[85px] h-300 m-auto bg-white' style={{marginLeft: '278px', width: '79%', backgroundColor: '#111827'}}>
                <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
                    <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                        <thead
                            className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-6 py-3">
                                Name
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Address
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Email
                            </th>
                            <th scope="col" className="px-6 py-3">
                                NIC
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Contact No
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Action
                            </th>
                        </tr>
                        </thead>
                        <tbody>
                        {
                            data.map((r: Data, index: number) => {
                                return <tr className="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700 border-gray-200">

                                    <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">{r.riderName}</td>
                                    <td className="px-6 py-4">{r.riderAddress}</td>
                                    <td className="px-6 py-4">{r.riderEmail}</td>
                                    <td className="px-6 py-4">{r.riderNIC}</td>
                                    <td className="px-6 py-4">{r.riderPhoneNumber}</td>

                                    <td className="px-6 py-4">
                                        <button className="font-medium text-blue-600 dark:text-blue-500 hover:underline"
                                                onClick={() => navigate('/addDriver', {state: {rider: r}})}>Edit
                                        </button>
                                        <button style={{marginRight: '-50px'}}
                                                onClick={() => handleDeleteButton(r)}
                                                className="font-medium text-red-600 hover:text-red-700 ml-8"> Delete
                                        </button>
                                    </td>
                                </tr>
                            })
                        }
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default ManageDriver
