import { useEffect, useState } from "react";
import { Box, Typography, Grid, Card, Button } from "@mui/material";
import axios from "axios";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    students: 0,
    teachers: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    const token = localStorage.getItem("token");

    const res = await axios.get(
      "http://localhost:5000/api/admin/stats",
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    setStats(res.data);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw",
        background: "radial-gradient(circle at top, #0f3c4c 0%, #081f29 70%)",
        display: "flex",
        justifyContent: "center",
        paddingTop: "180px",
        px: 4,
      }}
    >
      <Header />

      <Box sx={{ width: "100%", maxWidth: 1100 }}>
        <Typography
          variant="h2"
          fontWeight="bold"
          color="white"
          textAlign="center"
          mb={2}
        >
          Hey Admin 👋
        </Typography>

        <Typography
          textAlign="center"
          sx={{ color: "rgba(255,255,255,0.75)", mb: 6, fontSize: "24px" }}
        >
          Monitor users, manage access, and control the platform
        </Typography>

        <Grid container spacing={5} justifyContent="center" mt={"100px"}>
          <Grid item xs={12} md={6}>
            <Card sx={{ p: 5, borderRadius: 4, backgroundColor: "rgba(255,255,255,0.08)", textAlign: "center" }}>
              <Typography variant="h4" color="white" fontWeight="bold">
                Students
              </Typography>

              <Typography variant="h3" color="white" mt={2}>
                {stats.students}
              </Typography>


              <Button
                variant="contained"
                size="medium"
                sx={{
                  mt: 3,
                  background:
                    "linear-gradient(90deg, #00c6a7, #0456a3)",
                  fontSize: "15px",
                  fontWeight: "bold",
                  borderRadius: "10px"
                }}
                onClick={() =>
                  navigate("/ManageUsers", { state: { role: "student" } })
                }
              >
                Manage
              </Button>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card sx={{ p: 5, borderRadius: 4, backgroundColor: "rgba(255,255,255,0.08)", textAlign: "center" }}>
              <Typography variant="h4" color="white" fontWeight="bold">
                Teachers
              </Typography>

              <Typography variant="h3" color="white" mt={2}>
                {stats.teachers}
              </Typography>


              <Button
                variant="contained"
                size="medium"
                sx={{
                  mt: 3,
                  background:
                    "linear-gradient(90deg, #00c6a7, #0456a3)",
                  fontSize: "15px",
                  fontWeight: "bold",
                  borderRadius: "10px"
                }}
                onClick={() =>
                  navigate("/ManageUsers", { state: { role: "teacher" } })
                }
              >
                Manage
              </Button>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}