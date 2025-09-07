import React, { useState } from 'react'
import type { Chosen } from '../../App';
import "./Navbar.scss";

interface TypeProps {
    chosen: Chosen;
    setChosen: React.Dispatch<React.SetStateAction<Chosen>>
}

const Navbar = ({chosen, setChosen}: TypeProps) => {
    const [isUnitOpen, setIsUnitOpen] = useState<boolean>(false);
    const units: {key: "temperature" | "wind" | "precipitation", title: string, listItem: string[]}[] = [
        {key: "temperature", title: "Temperature", listItem: ["Celsius (C)", "Fahrenheit (F)"]},
        {key: "wind", title: "Wind Speed", listItem: ["km/h", "mph"]},
        {key: "precipitation", title: "Precipitation", listItem: ["Millimeters (mm)", "Inches (in)"]},
    ];
  return (
    <nav>
        <div className="nav-logo">
        <img src="/assets/images/logo.svg" alt="Logo" />
        </div>
        <div className="dropdown">
        <div className="units" onClick={() => setIsUnitOpen(!isUnitOpen)}>
            <img src="/assets/images/icon-units.svg" alt="units icon" />
            <span>Units</span>
            <img src="/assets/images/icon-dropdown.svg" alt="units icon" />
        </div>
        <div className={`dropdown__menu ${isUnitOpen ? "show" : ""}`}>
            <h3>Switch to Imperial</h3>
            <ul className="main-list">
                {
                    units.map(unit => (
                        <li key={unit.title}>
                            <h4 className='title'>{unit.title}</h4>
                            <ul className='sub-list'>
                                {unit.listItem.map((item, index) => (
                                    <li key={index}
                                        onClick={() => setChosen(prev => ({...prev, [unit.key]: item}))}
                                        className={chosen[unit.key] === item ? "active" : ""}
                                    >
                                        <span>{item}</span>
                                        {
                                            chosen[unit.key] === item && (
                                                <img src="/assets/images/icon-checkmark.svg" alt="checkmark" />
                                            )
                                        }
                                    </li>
                                ))}
                            </ul>
                        </li>
                    ))
                }
            </ul>
        </div>
        </div>
    </nav>
  )
}

export default Navbar