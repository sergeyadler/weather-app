import React from 'react';

const Weather = ({data,lastUpdated,error}) => {
    if (error) return <p className="error">{error}</p>;
    if (!data) return <p className="infoWeath">Введите город и нажмите кнопку.</p>;

    const {
        name,
        sys,
        weather,
        main,
        wind,
        clouds
    } = data;
    return (
        <div className="infoWeath">
            <h3>
                {name}{sys?.country ? `, ${sys.country}` : ''}
            </h3>
            <p>{weather?.[0]?.description ?? '—'}</p>

            <ul style={{ listStyle: 'none', paddingLeft: 0, lineHeight: 1.8 }}>
                <li><b>Температура:</b> {Math.round(main?.temp)}°C (ощущается {Math.round(main?.feels_like)}°C)</li>
                <li><b>Влажность:</b> {main?.humidity}%</li>
                <li><b>Давление:</b> {main?.pressure} hPa</li>
                <li><b>Ветер:</b> {wind?.speed?.toFixed?.(1)} м/с</li>
                <li><b>Облачность:</b> {clouds?.all}%</li>
            </ul>

            {lastUpdated && (
                <small>Обновлено: {new Date(lastUpdated).toLocaleTimeString()}</small>
            )}
        </div>
    );
};

export default Weather;