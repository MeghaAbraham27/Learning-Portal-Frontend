import { useNavigate } from "react-router-dom";
import { Box, Card, Typography, Button, Grid,AppBar,
  Toolbar } from "@mui/material";
import Header from "../components/Header";

export default function StudentModule() {
  const navigate = useNavigate();

  return (
    <Box
        sx={{
        minHeight: "100vh",
        width: "100vw",
        background:
         "radial-gradient(circle at top, #0f3c4c 0%, #081f29 70%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "top",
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
          Hey Student 👋
        </Typography>

        <Typography
          textAlign="center"
          sx={{ color: "rgba(255,255,255,0.75)", mb: 6 ,fontSize: "24px"}}
        >
          Choose your preparation track
        </Typography>

        <Grid container spacing={5} justifyContent="center" mt={"100px"}>
        
          <Grid item xs={12} md={6}>
            <Card
              sx={{
                p: 5,
                borderRadius: 4,
                backgroundColor: "rgba(255,255,255,0.08)",
                boxShadow: "0 20px 40px rgba(0,0,0,0.45)",
                textAlign: "center",
              }}
            >
              <Typography  variant="h4"
              fontWeight="bold"
              color="white"
              gutterBottom
            >
                GATE Preparation
              </Typography>

              <Typography
                sx={{ color: "rgba(255,255,255,0.75)", mb: 4 }}
              >
                 Crack GATE with test series designed for excellence
              </Typography>

              <Button
                fullWidth
                size="large"
                variant="contained"
                sx={{
                        background: "linear-gradient(90deg, #00c6a7, #0456a3)", fontSize: "15px", fontWeight: "bold",
                        borderRadius: "10px"
                      }}
                onClick={() => navigate("/GateDashboard")}
              >
                Explore GATE
              </Button>
            </Card>
          </Grid>

          
          <Grid item xs={12} md={6}>
            <Card
              sx={{
                p: 5,
                borderRadius: 4,
                backgroundColor: "rgba(255,255,255,0.08)",
                boxShadow: "0 20px 40px rgba(0,0,0,0.45)",
                textAlign: "center",
              }}
            >
              <Typography variant="h4"
              fontWeight="bold"
              color="white"
              gutterBottom>
                CCW Preparation
              </Typography>

              <Typography
                sx={{ color: "rgba(255,255,255,0.75)", mb: 4 }}
              >
                Exam preparation for CCW exams with test series
              </Typography>

              <Button
                fullWidth
                size="large"
                variant="contained"
                sx={{
                        background: "linear-gradient(90deg, #00c6a7, #0456a3)", fontSize: "15px", fontWeight: "bold",
                        borderRadius: "10px"
                      }}
                onClick={() => navigate("/CCWDashboard")}
              >
                Explore CCW
              </Button>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}
