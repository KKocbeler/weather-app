import React, { useState } from 'react'
import type { CityWeather } from '../../types/CityWeather'
import type { Chosen } from '../../App';
import "./Main.scss";

interface PropsType {
    weatherCity: CityWeather | undefined;
    loading: boolean;
    chosen: Chosen;
    activeHourlyDay: string;
    setActiveHourlyDay: React.Dispatch<React.SetStateAction<string>>
}

const Main = ({weatherCity, loading, chosen, activeHourlyDay, setActiveHourlyDay}: PropsType) => {
    const [isHourlyOpen, setIsHourlyOpen] = useState(false);
    const handleActiveDay = (day: string) => {
        setIsHourlyOpen(false);
        setActiveHourlyDay(day)
    }
    const convertTemperature = (temp: number | undefined) => {
        if(temp === undefined) return "-";
        if(chosen.temperature === "Celsius (C)") {
            return temp
        } else {
            return ((temp * 9) / 5 + 32).toFixed(0)
        }
    }
    const convertPrecipitation = (length: number | undefined) => {
        if(length === undefined) return "-";
        if(chosen.precipitation === "Millimeters (mm)") {
            return `${length} mm`;
        } else {
            return `${(length / 25.4).toFixed(1)} in`
        }
    }
    const convertSpeed = (wind: number | undefined) => {
        if(wind === undefined) return;
        if(chosen.wind === "km/h") {
            return `${wind} km/h`
        } else {
            return `${(wind / 1.6).toFixed(0)} mph`
        }
    }
  return (
    <div className='city-weather'>
        <div className='city-weather__left'>
            <div className="city-name">
                {
                    loading 
                        ?
                        <div className="loading-img">
                            <img src="/assets/images/icon-loading.svg" alt="loading image" />
                        </div>
                        : <>
                        <picture className="city-bg-image">
                            <source media="(max-width: 500px)" srcSet="/assets/images/bg-today-small.svg" />
                            <img src="/assets/images/bg-today-large.svg" alt="Main background image" />
                        </picture>
                        <div className="city-name__body">
                            <div className="body-left">
                                <p className='place'>{weatherCity?.city}, {weatherCity?.country}</p>
                                <p className='date'>Tuesday, Aug 5, 2025</p>
                            </div>
                            <div className="body-right">
                                <img src={`assets/images/${weatherCity?.dailyForecast[0].icon}`} alt="" />
                                <span><i>{convertTemperature(weatherCity?.dailyForecast[0].average)}°</i></span>
                            </div>
                        </div>
                    </>
                }

            </div>
            <div className="weather__details">
                <ul>
                    <li>
                        <div>
                            <h4>Feels Like</h4>
                            {
                                loading ? <>_</> : <p>{convertTemperature(weatherCity?.feelslike)}</p>
                            }
                        </div>
                    </li>
                    <li>
                        <div>
                            <h4>Humidity</h4>
                            {
                                loading ? <>_</> : <p>46%</p>
                            }
                        </div>
                    </li>
                    <li>
                        <div>
                            <h4>Wind</h4>
                            {
                                loading ? <>_</> : <p>{convertSpeed(weatherCity?.wind)}</p>
                            }
                        </div>
                    </li>
                    <li>
                        <div>
                            <h4>Precipitation</h4>
                            {
                                loading ? <>_</> : <p>{convertPrecipitation(weatherCity?.precipitation)}</p>
                            }
                        </div>
                    </li>
                </ul>
            </div>
            <section className="daily-forecast">
                <h3>Daily forecast</h3>
                <ul className="daily-forecast-list">
                    {
                        loading ? (
                            Array.from({ length: 7 }).map((_, i) => (
                                <li key={i}></li>
                            ))
                        ) : (                          
                        weatherCity?.dailyForecast.map(day => (
                            <li key={day.day}>
                                {
                                    loading
                                        ? null
                                        : (
                                            <section>
                                                <h4>{day.day.slice(0, 3)}</h4>
                                                <img src={`assets/images/${day.icon}`} alt={day.icon} loading='lazy'/>
                                                <div className="day-night">
                                                    <span className='day'>{convertTemperature(day.dayTemp)}°</span>
                                                    <span className='night'>{convertTemperature(day.nightTemp)}°</span>
                                                </div>
                                            </section>
                                        )
                                }
                            </li>
                        )))
                    }
                </ul>
            </section>
        </div>
        <div className='city-weather__right'>
            <div className="header">
                <h3>Hourly forecast</h3>
                <div className='hourly-dropdown'>
                    <div className="hourly-chosen" onClick={() => setIsHourlyOpen(!isHourlyOpen)}>
                        {
                            activeHourlyDay ? (
                                <span>{activeHourlyDay}</span>
                            ) : (
                                <span>_</span>
                            )
                        }
                        <img src="/assets/images/icon-dropdown.svg" alt="units icon" />
                    </div>
                    <ul className={`hourly-dropdown-menu ${isHourlyOpen ? "show" : ""}`}>
                        {
                            weatherCity?.dailyForecast.map(item => (
                                <li key={item.day} onClick={() => handleActiveDay(item.day)}>{item.day}</li>
                            ))
                        }
                    </ul>
                </div>
            </div>
            <ul className='hourly-temp'>
                {
                    loading ? (
                        Array.from({ length: 8 }).map((_, i) => (
                            <li key={i}></li>
                        ))
                    ) : (
                        (() => {
                            const chosenDay = weatherCity?.dailyForecast.find(
                                (item) => item.day === activeHourlyDay
                            );

                            return chosenDay?.hours.map((hour, index) => (
                                <li key={index}>
                                    <div className="hour-left">
                                        <img src={`/assets/images/${hour.icon}`} alt={hour.icon} />
                                        <span>{hour.time} PM</span>
                                    </div>
                                    <div className="hour-temp">
                                        <span>{convertTemperature(hour.temp)}°</span>
                                    </div>
                                </li>
                            ));
                        })()
                    )
                }
            </ul>
        </div>
    </div>
  )
}

export default Main