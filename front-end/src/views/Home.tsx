import React, { useEffect, useState } from "react";
import Card from '../components/card/Card.tsx';
import axios from 'axios';
import { GoogleMap, useLoadScript } from '@react-google-maps/api';
import SkeletonText from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
import Header from "../layout/Header.tsx";
import Footer from "../layout/footer";

interface Data {
    title: string;
    count: number|string;
}

const containerStyle = {
    width: '1000px',
    height: '400px'
};

const center = {
    lat: -3.745,
    lng: -38.523
};
function Home(): JSX.Element {

    const [branchData, setBranchData] = useState<Data[]>([]);
    const [employerData, setEmployerData] = useState<Data[]>([]);
    const [driverData, setDriverData] = useState<Data[]>([]);

    useEffect(() => {
        getCustomerCount();
        getBranchCount();
        getRiderCount();
    }, []);

    const getCustomerCount = () => {
        const headers = {
            'Content-Type': 'application/json',
        };

        return axios.get('http://localhost:8097/customer/count', { headers: headers })
            .then(response => {
                setEmployerData(response.data.data);
                console.log(response.data.data);
            })
            .catch(error => {
                console.error(error);
            });
    };

    const getBranchCount = () => {
        const headers = {
            'Content-Type': 'application/json',
        };

        return axios.get('http://localhost:8097/branch/count', { headers: headers })
            .then(response => {
                setBranchData(response.data.data);
                console.log(response.data.data);
            })
            .catch(error => {
                console.error(error);
            });
    };

    const getRiderCount = () => {
        const headers = {
            'Content-Type': 'application/json',
        };

        return axios.get('http://localhost:8097/rider/count', { headers: headers })
            .then(response => {
                setDriverData(response.data.data);
                console.log(response.data.data);
            })
            .catch(error => {
                console.error(error);
            });
    };

    //Google Map
    const { isLoaded, loadError } = useLoadScript({
        googleMapsApiKey: "AIzaSyC6NVB9RG-YofCGa_eKw8nPXe1TXZWnJGQ"
    });

    if (loadError) {
        return <div>Error loading Google Maps API: {loadError.message}</div>;
    }

    if (!isLoaded) {
        return <SkeletonText />;
    }

    return (
        <section>
            <Header />
            <div>
                <h1 className="m-5 text-xl font-bold text-gray-600">Home</h1>
            </div>
            <div style={{marginTop: '-10px', marginLeft: '256px', color: 'white', height: '400px'}}>
                <div className={'grid 2xl:grid-cols-5 xl:grid-cols-3 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 w-fit relative m-auto'}>
                    <Card title="Branch"
                          count={branchData} />
                    <Card title="Employer"
                          count={employerData} />
                    <Card title="Driver"
                          count={driverData} />
                </div>
            </div>
        </section>
    );
}

export default Home
