import React, { useState, useEffect } from 'react';
import axios from "axios";
import WeatherCard from "../components/WeatherCard";
import {TextField} from "@mui/material";

function Weather() {
    const [danePogodowe, setDanePogodowe] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    const filteredData = danePogodowe.filter(station => station.stacja.toLowerCase().includes(searchTerm.toLowerCase()));

    useEffect(()=>{
        const getData=()=>{
            axios.get('https://danepubliczne.imgw.pl/api/data/synop')
            .then(response => setDanePogodowe(response.data))
        }
        getData()
    }, [])

    return <div className={"weather"}>
        <h1 className={"weather__title"}>Dane pogodowe</h1>

        <TextField
            className={"weather__search"}
            id={"filled-basic"}
            label={"Szukaj stacji"}
            variant="filled"
            size="small"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
        />

        <div className={"weather__listbox"}>
            {
                (filteredData?.length >= 1 ? filteredData : danePogodowe).map(item =>
                    <WeatherCard
                        key={item.id_stacji}
                        cisnienie={item.cisnienie}
                        data_pomiaru={item.data_pomiaru}
                        godzina_pomiaru={item.godzina_pomiaru}
                        id_stacji={item.id_stacji}
                        kierunek_wiatru={item.kierunek_wiatru}
                        predkosc_wiatru={item.predkosc_wiatru}
                        stacja={item.stacja}
                        suma_opadu={item.suma_opadu}
                        temperatura={item.temperatura}
                        wilgotnosc_wzgledna={item.wilgotnosc_wzgledna}
                    />
                )
            }
        </div>
    </div>
}

export default Weather;

// TODO przerobic obsluge tak zeby byl stosowany pojedynczy cardComponent MUI
// zawierajacy szczegolowe dane z naszego endpointu wraz z mozliwoscia wyszukiwania stacji z listy po jej nazwie
