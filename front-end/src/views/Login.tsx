import React, { useState } from "react";
import { Link } from "react-router-dom";
import Input from "../components/input/Input.tsx";
import * as validator from '../util/Validator.ts';
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Cookies from 'js-cookie';

function Login(): JSX.Element {

    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setpassword] = useState('');
    const [errorMsg, setErrorMsg] = useState('');

    const handleInput = (e: { target: { value: any; }; }, type: any): void => {
        switch (type) {
            case 'email':
                setEmail(e.target.value)
                break;
            case 'password':
                setpassword(e.target.value)
                break;
        }
    }

    const handleLogin = (): void => {

        let isvalidinput = true;
        let errorMsg = '';

        if (!validator.validateEmail(email)) {
            isvalidinput = false;
            errorMsg = " Your account email is incorrect.";
        }
        if (!validator.validatePassword(password)) {
            isvalidinput = false;
            errorMsg = "Your account password is incorrect.";
            console.log(errorMsg)
        }
        if (isvalidinput) {

            console.log("a------------------" + email);
            console.log("a------------------" + password);

            const headers = { 'Content-Type': 'application/json' }
            let body = {
                email: email,
                password: password
            }
            axios.post("http://localhost:8097/user/auth", body, { headers: headers })
                .then(r => {

                    console.log("r.data.data.accessToken------------------" + r.data.data.accessToken);

                    Cookies.set("token", r.data.data.accessToken)

                    //
                    window.localStorage.setItem('sign-in-token', r.data.accessToken);
                    window.location.reload();
                    //

                    navigate("/home")

                })
                .catch(e => {
                    console.error("----- Error details:", {
                        message: e.message,
                        response: e.response?.data,
                        status: e.response?.status,
                        request: e.request
                    });
                })
        } else {
            setErrorMsg(errorMsg);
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
                            <h2 className="text-3xl font-bold text-white mb-2">Log In</h2>
                            <p className="text-gray-400">Vehicle Management System</p>
                        </div>

                        <div style={{height: '410px', width: '500px', marginLeft: '30px'}} className="w-full max-w-sm p-4 bg-white border border-gray-200 rounded-lg shadow-sm sm:p-6 md:p-8 dark:bg-gray-800 dark:border-gray-700">
                            <div className="space-y-6">
                                <div>
                                    <Input
                                        type="email"
                                        name="email"
                                        label="Email"
                                        placeholder="Enter your email"
                                        optional={false}
                                        callBack={handleInput}
                                    />
                                </div>
                                <div>
                                    <Input
                                        type="password"
                                        name="password"
                                        label="Password"
                                        placeholder="Enter your password"
                                        optional={false}
                                        callBack={handleInput}
                                        className="bg-slate-700/50 border-slate-600 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500/20 rounded-xl"
                                    />
                                </div>
                                {errorMsg && (
                                    <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3">
                                        <p className="text-sm text-red-400 font-medium">{errorMsg}</p>
                                    </div>
                                )}

                                <button
                                    style={{marginTop: '30px'}}
                                    onClick={handleLogin}
                                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                                >
                                    Log In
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
                                        Don't have an account?{' '}
                                        <Link
                                            to="/signup"
                                            className="text-blue-400 hover:text-blue-300 font-semibold transition-colors duration-200 hover:underline"
                                        >
                                            Sign up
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

export default Login
