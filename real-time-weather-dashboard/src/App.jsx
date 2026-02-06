import { useState } from 'react';
import WeatherCard from './Dashborads/weather'; // اسم Component كبير
import { Box } from "@mui/material";
import WeatherDashboard from './Dashborads/WeatherDashboard';

function App() {
  return (
    <Box
      sx={{
        minHeight: "100vh", // طول الشاشة
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
 // خلفية متدرجة
        padding: 3,
      }}
    >
      <WeatherDashboard /> {/* Component يستخدم حرف كبير */}
    </Box>
  );
}

export default App;
