import React from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchGitHubUser, fetchGitHubUserRepos } from "../Api/githubApi";
import {
  Card,
  CardHeader,
  TextField,
  Button,
  CircularProgress,
  CardContent,
  Box,
  Avatar,
  Typography,
  List,
  ListItem,
  ListItemText,
  Divider,
} from "@mui/material";
import "../ListItems.css";
import backgroundImage from "../images/background-card.jpg"; // adjust the path as needed



function GitHubProfile({ username }) {


  // لو ما فيه username نرجع رسالة
  if (!username) return <div>Enter a username to search.</div>;

  // 🔹 استعلام بيانات المستخدم
  const {
    data: user,
    error: userError,
      isLoading, 
      isFetching,
   
  } = useQuery({
    
    queryKey: ["user", username],
    queryFn: () => fetchGitHubUser(username),
    enabled: !!username,
    select: (result) => result.data, // 🟢 يرجع فقط userData
  });

  // 🔹 استعلام المستودعات
  const {
    data: repos,
    error: reposError,
     isFetching: reposFetching,
  } = useQuery({
    queryKey: ["repos", username],
    queryFn: () => fetchGitHubUserRepos(username),
    enabled: !!username,
    select: (res) => res.data, // استخراج المصفوفة
  });
  //update user name on search 


//  if (isLoading) {
//     // ⏳ أول تحميل
//     return (
//       <Box display="flex" justifyContent="center" alignItems="center" height="200px">
//         <CircularProgress />
//         <Typography sx={{ ml: 2 }}>Loading user profile...</Typography>
//       </Box>
//     );
//   }

//   if (error) {
//     return <p style={{ color: "red" }}>Error: {error.message}</p>;
//   }


  // // ✅ حالات التحميل
  // if (userLoading || reposLoading) return <div>Loading...</div>;

  // // ⚠️ حالات الخطأ
  // if (userError || reposError)
  //   return <div>Error: {userError?.message || reposError?.message}</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-2">
      {/* Profile Card */}
      {/* <Box sx={{ p: 4, maxWidth: 600, margin: "auto" }}>
    <Box sx={{ display: "flex", gap: 2, mb: 4 }}>
      <TextField
        fullWidth
        label="GitHub Username"
        variant="outlined"
        value={inputUsernameusername}
        onChange={(e) => setInputUsername(e.target.value)}
      />
      <Button variant="contained" onClick={handleSearch}>Search</Button>
       <GitHubProfile username={username} />
    </Box>
  </Box> */}
   {/* 🔄 لو في refetch يظهر سبينر صغير بالزاوية */}
      {isFetching && (
        <CircularProgress
          size={26}
          sx={{ position: "absolute", top: 20,  color:"red"
            
          }}
        />
      )}

      <Card
        sx={{
          width: "100%", // take full width of the grid column
          padding: 0,
          backgroundColor: "#dce0e5ff",
          borderRadius: 3,
          boxShadow: "0 4px 12px rgba(198, 197, 197, 0.1)",
          position: "relative",
          overflow: "visible",
        }}
      >
        {/* Header */}
        <Box
          sx={{
            height: 150,
            backgroundImage: `url(${backgroundImage})`,
            borderTopLeftRadius: 12,
            borderTopRightRadius: 12,
            backgroundSize: "cover",
            position: "relative",
            width: "100%", // span entire card width
          }}
        ></Box>

        {/* Floating Avatar */}
        <Avatar
          src={user?.avatar_url}
          alt={user?.name}
          sx={{
            width: 100,
            height: 100,
            border: "3px solid white",
            borderRadius: "50%",
            position: "absolute",
            top: 100, // adjust so half overlaps header, half content
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 2,
            backgroundColor: "#fff",
          }}
        />

        <Typography
          variant="h6"
          sx={{
            paddingTop: 7,
            fontWeight: "bold",
            color: "#651b1bff", // use black if background is light
            marginTop: 1,
            textAlign: "center",
          }}
        >
          {user?.name || user?.login}
        </Typography>

        <Typography
          variant="body2"
          sx={{
            position: "absolute",
            bottom: 16,
            left: 16,
            color: "#e0e0e0",
            fontStyle: "italic",
          }}
        >
          {user?.location || "No location available"}
        </Typography>

        {/* Card Content */}
        <CardContent sx={{ display: "flex", justifyContent: "space-around", marginTop: 5 }}>
          {/* Followers */}
          <Box sx={{ textAlign: "center" }}>
            <Typography variant="body2" color="text.secondary">
              Followers
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: "bold", marginTop: 0.5 }}>
              {user?.followers}
            </Typography>
          </Box>

          {/* Following */}
          <Box sx={{ textAlign: "center" }}>
            <Typography variant="body2" color="text.secondary">
              Following
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: "bold", marginTop: 0.5 }}>
              {user?.following}
            </Typography>
          </Box>
        </CardContent>
      </Card>.

.`  `      {/* Repositories Card */}
      <Card>
        <CardContent>
          <Typography variant="h6">Repositories</Typography>
          <List>
            {repos?.map((repo) => (
              <React.Fragment key={repo.id}>
                <ListItem className="repo-card"
                  onClick={() => setSelectedRepo(repo.id)}
                  sx={{
                    "&:hover": { backgroundColor: "#c94e4eff" },
                  }}>
                  <ListItemText
                    primary={repo.name}
                    secondary={repo.description || "No description"}
                    primaryTypographyProps={{
                      fontWeight: "bold",   // 🔹 make name bold
                      fontSize: "1rem",     // optional: adjust size
                    }}
                    secondaryTypographyProps={{
                      fontSize: "0.875rem", // optional: slightly smaller
                      color: "text.secondary",
                    }}
                  />
                </ListItem>
                <Divider component="li" />
              </React.Fragment>
            ))}
          </List>
        </CardContent>
      </Card>

      {/* Search Form */}

    </div>


  );
}

export default GitHubProfile;
