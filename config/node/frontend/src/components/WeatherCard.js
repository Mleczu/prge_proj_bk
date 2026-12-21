import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';

export default function WeatherCard({cisnienie, data_pomiaru, godzina_pomiaru, id_stacji, kierunek_wiatru, predkosc_wiatru, stacja, suma_opadu, temperatura, wilgotnosc_wzgledna}) {
  return (
    <Box sx={{ width: '100%', height: '100%' }}>
      <Card
          variant="outlined"
          sx={{ height: '100%' }}
          cisnienie={cisnienie}
          data_pomiaru={data_pomiaru}
          godzina_pomiaru={godzina_pomiaru}
          id_stacji={id_stacji}
          kierunek_wiatru={kierunek_wiatru}
          predkosc_wiatru={predkosc_wiatru}
          stacja={stacja}
          suma_opadu={suma_opadu}
          temperatura={temperatura}
          wilgotnosc_wzgledna={wilgotnosc_wzgledna}
      >
          <CardContent>
              <Typography variant={"h6"} component={"div"}>
                  Stacja {stacja}
              </Typography>
              <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}>
                  Temperatura: {temperatura || "Brak danych"} *C
              </Typography>
              <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}>
                  Ciśnienie: {cisnienie || "Brak danych"} hPa
              </Typography>
              <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}>
                  Wiatr: {kierunek_wiatru || "Brak danych"}* {predkosc_wiatru ? ("predkosc " + predkosc_wiatru + " m/s") : ""}
              </Typography>
              <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}>
                  Suma opadu: {suma_opadu || "Brak danych"}
              </Typography>
              <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}>
                  Wilgotność względna: {wilgotnosc_wzgledna || "Brak danych"} %
              </Typography>
              <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}>
                  Data pomiaru: {data_pomiaru || "Brak danych"} {godzina_pomiaru ? ("godz " + godzina_pomiaru) : ""}
              </Typography>
          </CardContent>
      </Card>
    </Box>
  );
}
