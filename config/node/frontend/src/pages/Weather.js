import React, { useState, useEffect } from 'react';
import axios from "axios";

function Weather() {
    const [danePogodowe, setDanePogodowe] = useState([]);
    useEffect(()=>{
        const getData=()=>{
            axios.get('https://danepubliczne.imgw.pl/api/data/synop')
            .then(response => setDanePogodowe(response.data))
        }
        getData()
    }, [])

    return <div>
        <h1>Dane pogodowe</h1>
        {
            danePogodowe.map((item) => {
                return <p>{item.stacja}</p>
            }
        )}
    </div>
}

export default Weather;

// TODO przerobic obsluge tak zeby byl stosowany pojedynczy cardComponent MUI
// zawierajacy szczegolowe dane z naszego endpointu wraz z mozliwoscia wyszukiwania stacji z listy po jej nazwie