import React, {useEffect, useState} from "react";
import Home from './views/Home.tsx';
import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom";
import Login from './views/Login.tsx';
import Signup from './views/Signup.tsx';
import ManageBranch from "./views/ManageBranch.tsx";
import ManageEmployee from "./views/ManageEmployee.tsx";
import ManageOrder from "./views/ManageOrder.tsx";
import ManageDriver from "./views/ManageDriver.tsx";
import AddBranch from "./views/otherPages/AddBranch.tsx";
import AddEmployee from "./views/otherPages/AddEmployee.tsx"
import AddDriver from "./views/otherPages/AddDriver.tsx";
import AddOrder from "./views/otherPages/AddOrder.tsx";

const App: React.FC = () => {

    const token = window.localStorage.getItem('sign-in-token');

    useEffect(() => {
        if (token) {
            setLogin(true);
        }
    }, []);

    const [getLogin, setLogin] = useState(false);

    return (
        <>
            <BrowserRouter>
                {!getLogin ?
                    <Routes>
                        {/*<Route path="*" element={<Navigate to={"/signup"}/>}/>*/}

                        <Route path="/" element={<Login />} />
                        <Route path="/signup" element={<Signup />} />
                    </Routes>
                    :
                    <Routes>
                        <Route path="/" element={<Navigate to="/home" replace />} />

                        <Route path="/home" element={<Home />} />
                        <Route path="/branch" element={<ManageBranch/>} />
                        <Route path="/employee" element={<ManageEmployee/>} />
                        <Route path="/driver" element={<ManageDriver/>} />
                        <Route path="/order" element={<ManageOrder/>} />

                        <Route path="/addBranch" element={<AddBranch/>} />
                        <Route path="/addEmployee" element={<AddEmployee/>} />
                        <Route path="/addDriver" element={<AddDriver/>} />
                        <Route path="/addOrder" element={<AddOrder/>} />

                        <Route path="*" element={<Navigate to="/home" replace />} />
                    </Routes>
                }
            </BrowserRouter>
        </>
    );
}

export default App
