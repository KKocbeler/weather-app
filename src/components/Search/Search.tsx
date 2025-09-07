import React, { useState } from "react";
import "./Search.scss";

interface TypeProps {
    handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    keyword: string;
    setKeyword: React.Dispatch<React.SetStateAction<string>>;
    setSelectedCity: React.Dispatch<React.SetStateAction<string>>;
}

const SearchedCities = [
    {name: "London", path: "/london"},
    {name: "Istanbul", path: "/istanbul"},
    {name: "Paris", path: "/paris"},
    {name: "Madrid", path: "/madrid"},
]

const Search = ({handleSubmit, keyword, setKeyword, setSelectedCity}: TypeProps) => {
    const [isChoseCity, setIsChoseCity] = useState(false);
    return (
        <section className='search'>
            <h2>How's the sky looking today?</h2>
            <form action="" onSubmit={handleSubmit}>
                <div className="input-box">
                    <input type="text" id='place' placeholder='Search for a place...' value={keyword} onClick={() => setIsChoseCity(!isChoseCity)} onChange={(e) => setKeyword(e.target.value)}/>
                    <label htmlFor="place"></label>
                    <img src="assets/images/icon-search.svg" alt="" />
                </div>
                <button type='submit' aria-label='Search button'>Search</button>
            </form>
            <ul className={`search-dropdown ${isChoseCity ? "show" : ""}`}>
                {
                    SearchedCities.map(city => (
                        <li onClick={() => setIsChoseCity(false)}>
                            <span onClick={() => setSelectedCity(city.name)}>{city.name}</span>
                        </li>
                    ))
                }

            </ul>
        </section>
    )
}

export default Search