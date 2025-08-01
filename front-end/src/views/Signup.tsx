import { Link } from "react-router-dom";
import Input from "../components/input/Input.tsx";
import React, { useState } from 'react';
import * as validator from '../util/Validator.ts';
import Swal from "sweetalert2";
import axios from "axios";

function Signup(): JSX.Element {
    const [username, setUsername] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [errorMsg, setErrorMsg] = useState('');

    const handleInputs = (e: any, type: string) => {
        switch (type) {
            case 'username':
                setUsername(e.target.value);
                break;
            case 'email':
                setEmail(e.target.value);
                break;
            case 'password':
                setPassword(e.target.value);
                break;
        }
    }

    const validateSubmition = () => {
        if (username && email && password) {
            submitNewUser();
        } else {
            Swal.fire({
                icon: "error",
                title: "Invalid Inputs",
                text: "Please enter valid inputs",
                confirmButtonColor: "#9333ea",
                background: "#374151",
                color: "#ffffff"
            });
        }
    }
    const submitNewUser = () => {
        const headers = { 'Content-Type': 'application/json' }

        let isValidInput = true;
        let errorMsg = '';

        let body = {
            username: username,
            email: email,
            password: password
        }

        if (!validator.validateUsername(username)) {
            isValidInput = false;
            errorMsg = "Your account username is incorrect.";
        }
        if (!validator.validateEmail(email)) {
            isValidInput = false;
            errorMsg = "Your account email is incorrect.";
        }
        if (!validator.validatePassword(password)) {
            isValidInput = false;
            errorMsg = "Your account password is incorrect.";
        }
        if (isValidInput) {
            axios.post("http://localhost:8097/user", body, { headers: headers })

            .then(r => {
                Swal.fire({
                    icon: "success",
                    title: "Success!",
                    text: "User saved successfully!",
                    confirmButtonColor: "#9333ea",
                    background: "#374151",
                    color: "#ffffff"
                });
                console.log(r.data);
            }).catch(err => {
                Swal.fire({
                    icon: "error",
                    title: "Sorry!",
                    text: "Something went wrong",
                    confirmButtonColor: "#9333ea",
                    background: "#374151",
                    color: "#ffffff"
                });
                console.log(err.data);
            })
        } else {
            setErrorMsg(errorMsg)
        }
    }

    return (
        <>
            <section
                style={{height: '440px'}}
                className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex">
                <div
                    className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20 z-10"></div>
                    <img
                        src="src\assets\cover-image.jpg"
                        title="loginPageImage"
                        alt="loginPageImage"
                        className="w-full h-full object-cover"
                    />
                </div>

                <div
                    style={{marginTop: '-40px'}}
                    className="w-full lg:w-1/2 flex items-center justify-center p-8">
                    <div className="w-full max-w-md">
                        <div className="text-center mb-8">
                            <h2 className="text-3xl font-bold text-white mb-2">Sign Up</h2>
                            <p className="text-gray-400">MobileFox Management System</p>
                        </div>

                        <div style={{height: '490px', width: '500px', marginLeft: '30px'}} className="w-full max-w-sm p-4 bg-white border border-gray-200 rounded-lg shadow-sm sm:p-6 md:p-8 dark:bg-gray-800 dark:border-gray-700">
                            <div className="space-y-6">
                                <div>
                                    <Input
                                        type={'username'}
                                        name="username"
                                        label="Username"
                                        placeholder="Enter your email"
                                        optional={false}
                                        callBack={handleInputs}
                                    />
                                </div>
                                <div>
                                    <Input
                                        type={'email'}
                                        name="email"
                                        label="Email"
                                        placeholder="Enter your email"
                                        optional={false}
                                        callBack={handleInputs}
                                    />
                                </div>
                                <div>
                                    <Input
                                        type={'password'}
                                        name="password"
                                        label="Password"
                                        placeholder="Enter your password"
                                        optional={false}
                                        callBack={handleInputs}
                                        className="bg-slate-700/50 border-slate-600 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500/20 rounded-xl"
                                    />
                                </div>

                                <button
                                    style={{marginTop: '30px'}}
                                    onClick={validateSubmition}
                                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                                >
                                    Sign Up
                                </button>

                                <div className="relative my-6">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-slate-600"></div>
                                    </div>
                                    <div className="relative flex justify-center text-sm">
                                        <span className="px-4 bg-slate-800 text-gray-400">or</span>
                                    </div>
                                </div>

                                <div
                                    className="text-center">
                                    <p className="text-gray-400">
                                        Already have an account?{' '}
                                        <Link
                                            to="/"
                                            className="text-blue-400 hover:text-blue-300 font-semibold transition-colors duration-200 hover:underline"
                                        >
                                            Log In
                                        </Link>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Signup;
