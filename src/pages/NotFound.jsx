import { Box, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";

export default function NotFound() {

  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw",
        background: "radial-gradient(circle at top, #0f3c4c 0%, #081f29 70%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        px: 4
      }}
    >

      <Header />

      <Box
        sx={{
          textAlign: "center",
          mt: "120px"
        }}
      >

        <Typography
          variant="h1"
          sx={{
            fontSize: "120px",
            fontWeight: "bold",
            color: "white",
            mb: 2
          }}
        >
          404
        </Typography>

        <Typography
          variant="h4"
          sx={{
            color: "white",
            mb: 2
          }}
        >
          Page Not Found!!
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: "rgba(255,255,255,0.7)",
            mb: 4
          }}
        >
          The page you are looking for does not exist or has been moved.
        </Typography>

        <Button
          variant="contained"
          sx={{
            background: "linear-gradient(90deg, #00c6a7, #0456a3)",
            fontWeight: "bold",
            fontSize: "16px",
            px: 4,
            py: 1.5,
            borderRadius: "10px"
          }}
          onClick={() => navigate("/")}
        >
          Go to Home
        </Button>

      </Box>

    </Box>
  );
}