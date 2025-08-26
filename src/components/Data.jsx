import React, {useCallback, useEffect, useRef, useState} from 'react';
import {baseUrl} from "../constants.jsx";
import CityInput from "./CityInput.jsx";
import Weather from "./Weather.jsx";

const Data = () => {
    const [city, setCity] = useState('Berlin');     // дефолтный город
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState(null);
    const [error, setError] = useState('');
    const [lastUpdated, setLastUpdated] = useState(null);
    const timerRef = useRef(null);

    const fetchData = useCallback(async (q) => {
        if (!q) return;
        setLoading(true);
        setError('');

        try {
            const apiKey = '182b53ff8f2c6f8ccf8c399167a29fdd';
            const url = `${baseUrl}?q=${encodeURIComponent(q)}&appid=${apiKey}&units=metric&lang=ru`;
            const response = await fetch(url);
            const data = await response.json();
            setData(data);
            setLastUpdated(Date.now());
        } catch (e) {
            setError(e.message || 'Unknown error');
            setData(null);
        } finally {
            setLoading(false);
        }
    }, []);


    useEffect(() => {
        fetchData(city);
        clearInterval(timerRef.current);
        timerRef.current = setInterval(() => fetchData(city), 1000 * 60 * 5);

        return () => clearInterval(timerRef.current);
    }, [city, fetchData]);

    return (
        <div>
            <CityInput onSubmit={setCity} loading={loading}/>
            <Weather data={data} lastUpdated={lastUpdated} error={error}/>
        </div>
    );
};

export default Data;
