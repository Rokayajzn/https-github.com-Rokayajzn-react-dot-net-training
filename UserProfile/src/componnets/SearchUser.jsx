import { useState } from "react";
import { Box, TextField, Button } from "@mui/material";
import GitHubProfile from "./GitUserProfile";

export default function GitHubSearch() {
  const [inputUsername, setInputUsername] = useState(""); // what user types
  const [username, setUsername] = useState("");           // triggers search

  const handleSearch = () => {
    if (inputUsername.trim() !== "") {
      setUsername(inputUsername.trim());
    }
  };

  return (
    <Box sx={{ p: 4, maxWidth: 600, margin: "auto" }}>
      <Box sx={{ display: "flex", gap: 2, mb: 4,  }}>
        <TextField
          fullWidth
          label="GitHub Username"
          value={inputUsername} 
          onChange={(e) => setInputUsername(e.target.value)}
            sx={{
    "& .MuiOutlinedInput-root": {
      "& fieldset": {
        borderColor: "#e0d9daff",      // 🔹 اللون الافتراضي
      },
      "&:hover fieldset": {
        borderColor: "#d65062ff",  // 🔹 عند الـ hover
      },
      "&.Mui-focused fieldset": {
        borderColor: "#d65062ff",     // 🔹 عند الـ focus
      },
    },
       "& .MuiInputLabel-root": {
            color: "#4a4a4a", // default label color
          },
          "& .MuiInputLabel-root.Mui-focused": {
            color: "#d65062ff", // label color when focused
          },
  }}
        />
        <Button variant="contained"  size="medium "onClick={handleSearch}
          sx={{
    backgroundColor: "#d65062ff", // الأزرق
    "&:hover": { backgroundColor: "#e29696ff" }, // أغمق عند الهوفر
    color: "#fff", // لون النص
  }}
        
        
        
        >
          Search
        </Button>
      </Box>

      {/* Render profile only if username exists */}
      {username && <GitHubProfile username={username} />}
    </Box>
  );
}
