import { useEffect, useState } from 'react';
import './App.scss';
import type { CityWeather } from './types/CityWeather';
import data from "../src/data/data.json";
import Navbar from './components/Navbar/Navbar';
import Search from './components/Search/Search';
import Main from './components/Main/Main';

export interface Chosen {
  temperature: string;
  wind: string;
  precipitation: string;
}

function App() {
    const [weatherCity, setWeatherCity] = useState<CityWeather>()
    const [selectedCity, setSelectedCity] = useState("Berlin");
    const [err, setErr] = useState("")
    const [loading, setLoading] = useState<boolean>(false);
    const [keyword, setKeyword] = useState("")
    const [activeHourlyDay, setActiveHourlyDay] = useState<string>("");
    const [chosen, setChosen] = useState<Chosen>({
        temperature: "Celsius (C)", wind: "km/h", precipitation: "Millimeters (mm)"
    })
    
    useEffect(() => {
        setLoading(true)
        setTimeout(() => {
            setLoading(false)
            setWeatherCity(data.filter(city => city.city === selectedCity)[0])
            setActiveHourlyDay("Tuesday")
        }, 2000);
        
    }, [selectedCity])
    console.log(err);
    console.log(selectedCity);
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if(keyword.length <= 3) {
            setErr("You should enter at least 3 characters");
            return;
        }
        setKeyword("")

    }
    return (
        <>
            <header>
                <Navbar chosen={chosen} setChosen={setChosen} />
            </header>
            <main>
                <Search keyword={keyword} handleSubmit={handleSubmit} setKeyword={setKeyword} setSelectedCity={setSelectedCity}/>
                <Main weatherCity={weatherCity} loading={loading} chosen={chosen} activeHourlyDay={activeHourlyDay} setActiveHourlyDay={setActiveHourlyDay}/>
            </main>
        </>
    )
}

export default App
