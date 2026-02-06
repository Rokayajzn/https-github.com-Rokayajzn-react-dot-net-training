
import React, { useEffect, useState } from "react";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  TextField,
  CircularProgress,
  Button,
  Box,
  Container,
  InputAdornment
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { ThemeProvider } from '@mui/material/styles';

import { fetchWeatherData } from "../Api_response";
import clearSkyBackground from "../images/clear-sky.jpg";

function WeatherDashboard() {
  const [city, setCity] = useState("London");
  const [loading, setLoading] = useState(false);
  const [weather, setWeather] = useState(null);
  const [isError, setIsError] = useState(false);

  const handleSearch = async (searchCity) => {
    if (!searchCity.trim()) return;
    setLoading(true);
    setIsError(false);
    try {
      const data = await fetchWeatherData(searchCity);
      setWeather(data);
    } catch (error) {
      console.error(error);
      setIsError(true);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!city) return;
    handleSearch(city);
    const interval = setInterval(() => {
      console.log("Auto-refreshing weather data for:", city);
      handleSearch(city);
    }, 3 * 60 * 1000); // 3 minutes
    return () => clearInterval(interval);
  }, [city]);

  return (
    <Box
    
      sx={{
        bgcolor: 'transparent',
        backgroundImage: ` url(${clearSkyBackground})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '100vh',
         width: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
           p: { xs: 2, sm: 4 }, // responsive padding
      
       
       
      }}
    >
    <Container maxWidth="sm">
  <Grid container spacing={4} justifyContent="center">
    
    {/* TextField */}
    <Grid item xs={12}>
      <TextField
        fullWidth
         size="medium"  
        label="Enter City Name"
        variant="outlined"
      
        value={city}

        onChange={(e) => setCity(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon color="action" />
            </InputAdornment>
          ),
        }}
        sx={{
          backgroundColor: "rgba(255, 255, 255, 0.95)",
          borderRadius: 3,
          boxShadow: 2,
          "& .MuiInputLabel-root": { color: "rgba(0, 0, 0, 0.6)" },
          "& .MuiInputLabel-root.Mui-focused": { color: "#121980ff" },
          "& .MuiOutlinedInput-root": {
            "& fieldset": { borderColor: "rgba(0, 0, 0, 0.23)" },
            "&:hover fieldset": { borderColor: "#1976d2" },
            "&.Mui-focused fieldset": { borderColor: "#1976d2" },
            "& .MuiOutlinedInput-input": { color: "#000" },
          },
        }}
        InputLabelProps={{
          sx: { fontSize: '1.2rem', fontWeight: 'bold' }
        }}
      />
    </Grid>

    {/* Button */}
    <Grid item xs={12}>
      <Button
   
     
        variant="contained"
        fullWidth
        sx={{
          background: "linear-gradient(45deg, #2196f3, #21cbf3)",
          fontWeight: "bold",
          borderRadius: 3,
          height:56,
          py: 1.5,
          "&:hover": {
            background: "linear-gradient(45deg, #1976d2, #0d47a1)",
          },
        }}
          onClick={() => handleSearch(city)} 
      >
        Search
      </Button>
    </Grid>

    {/* Weather Card */}
    <Grid item xs={12}>
      <Card
        sx={{
          borderRadius: 4,
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
          backdropFilter: "blur(10px)",
          background: "rgba(255, 255, 255, 0.15)",
          color: "#fff",
          textAlign: "center",
              p: { xs: 2, sm: 3 }, // responsive padding
        }}
      >
        <CardContent className="text-center">
          {loading ? (
            <CircularProgress color="inherit" />
          ) : isError ? (
            <Box sx={{ p: 2, borderRadius: 2, bgcolor: "rgba(255,0,0,0.2)" }}>
              <Typography color="error" variant="body1">
                ❌ Failed to fetch weather data. Try again.
              </Typography>
            </Box>
          ) : weather ? (
            <>
              <Typography variant="h5" gutterBottom>
                {weather.location.name}, {weather.location.country}
              </Typography>
              <Typography variant="body1">
                Temperature: {weather.current.temp_c} °C
              </Typography>
              <Typography variant="body1">
                State: {weather.current.condition.text}
              </Typography>
              <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                <img
                  className="mx-auto mt-4"
                  src={weather.current.condition.icon}
                  alt="weather icon"
                />
              </Box>
            </>
          ) : (
            <Typography variant="body1">Enter a city to see weather info</Typography>
          )}
        </CardContent>
      </Card>
    </Grid>

  </Grid>
</Container>

    </Box>
  );
}

export default WeatherDashboard;
