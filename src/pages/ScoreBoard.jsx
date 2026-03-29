import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  Button,
  AppBar,
  Toolbar
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../components/Header";

export default function ScoreBoard() {

  const navigate = useNavigate();
  const location = useLocation();
  const { score: navScore, total: navTotal, time_taken: navTime, mockTestId } = location.state || {};

  const [score, setScore] = useState(navScore);
  const [total, setTotal] = useState(navTotal);


  const [timeTaken, setTimeTaken] = useState(navTime);

  const percentage = total ? Math.round((score / total) * 100) : 0;

  const passed = percentage >= 40;

  useEffect(() => {

    if (!location.state) {
      navigate("/StudentDashboard");
    }
    if (score === undefined) {

      const fetchPreviousScore = async () => {
        const token = localStorage.getItem("token");
        const res = await fetch(
          `http://localhost:5000/api/test/mock-tests/${mockTestId}/attempt`,
          {
            headers: {
              "Authorization": `Bearer ${token}`,
              "Content-Type": "application/json"
            }
          }
        );

        const data = await res.json();

        setScore(data.score);
        setTotal(data.total);
        setTimeTaken(data.time_taken);

      };

      fetchPreviousScore();

    }

  }, []);

  const minutes = Math.floor(timeTaken / 60);
  const seconds = timeTaken % 60;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw",
        background: "radial-gradient(circle at top, #0f3c4c 0%, #081f29 70%)",
        pt: "140px",
        px: 4
      }}
    >

      <Header />

      <Typography
        variant="h2"
        fontWeight="bold"
        color="white"
        textAlign="center"
        mb={5}
      >
        Test Result
      </Typography>

      <Card
        sx={{
          width: "500px",
          mx: "auto",
          p: 5,
          borderRadius: 4,
          backgroundColor: "rgba(255,255,255,0.08)",
          boxShadow: "0 20px 40px rgba(0,0,0,0.45)",
          textAlign: "center"
        }}
      >

        <Typography variant="h4" fontWeight="bold" color="white" mb={3}>
          Your Score
        </Typography>

        <Typography
          variant="h2"
          fontWeight="bold"
          sx={{ color: "#00c6a7", mb: 2 }}
        >
          {score} / {total}
        </Typography>

        <Typography variant="h5" color="white" mb={2}>
          Percentage: {percentage}%
        </Typography>

        <Typography color="white" variant="h6" mt={2} mb={4}>
          Completed in {minutes} min {seconds} sec
        </Typography>

        <Typography
          variant="h5"
          fontWeight="bold"
          sx={{
            color: passed ? "#4caf50" : "#f44336",
            mb: 4
          }}
        >
          {passed ? "PASSED 🎉" : "FAILED"}
        </Typography>

        <Box sx={{ display: "flex", justifyContent: "center", gap: 2 }}>

          <Button
            variant="contained"
            sx={{
              background: "linear-gradient(90deg, #00c6a7, #0456a3)"
            }}
            onClick={() => navigate("/studentDashboard")}
          >
            Go to Dashboard
          </Button>

          <Button
            variant="outlined"
            sx={{ color: "white", borderColor: "white" }}
            onClick={() => navigate(`/view-results/${mockTestId}`, {
              state: {
                score: score,
                total: total,
                time_taken: timeTaken,
              }
            })}
          >
            View Detailed Answers
          </Button>

        </Box>

      </Card>

    </Box>
  );
}