import {
  Box,
  Typography,
  Grid,
  Card,
  Button,
  Stack,
  AppBar,
  Toolbar
} from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";

export default function GATEDashboard() {

  const [mockTests, setMockTests] = useState([]);
  const [pyqTests, setPyqTests] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {

    const fetchTests = async () => {

      try {
        const token = localStorage.getItem("token");
        const res = await fetch(
          `http://localhost:5000/api/test/mock-tests/GATE`,
          {
            headers: {
              "Authorization": `Bearer ${token}`,
              "Content-Type": "application/json"
            }
          }
        );

        const data = await res.json();

        setMockTests(data.MOCK || []);
        setPyqTests(data.PYQ || []);

      } catch (err) {
        console.error("Failed to load tests", err);
      }

    };

    fetchTests();

  }, []);

  const openScoreboard = (test) => {

    navigate("/scoreboard", {
      state: {
        score: test.score,
        total: test.total,
        time_taken: test.time_taken,
        mockTestId: test.id,
      }
    });

  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw",
        background:
          "radial-gradient(circle at top, #0f3c4c 0%, #081f29 70%)",
        display: "flex",
        justifyContent: "center",
        px: 6,
        pt: "120px"
      }}
    >
      <Header />

      <Box sx={{ width: "100%", maxWidth: 1400 }}>

        <Box sx={{ mb: 6, mt: 4 }}>
          <Typography
            variant="h2"
            fontWeight="bold"
            color="white"
            gutterBottom
          >
            Crack GATE
          </Typography>

          <Typography
            variant="h5"
            sx={{ color: "rgba(255,255,255,0.75)", mb: 4 }}
          >
            Track your preparation & attempt mock tests
          </Typography>
        </Box>

        <Grid container spacing={10} justifyContent="left">

          {mockTests.length > 0 && (
            <Grid item xs={12} md={4}>
              <Card
                sx={{
                  p: 4,
                  borderRadius: 4,
                  backgroundColor: "rgba(255,255,255,0.08)",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.45)"
                }}
              >

                <Typography
                  variant="h6"
                  color="white"
                  mb={3}
                  fontSize={25}
                  fontWeight="bold"
                >
                  Mock Tests
                </Typography>

                <Stack spacing={2}>
                  {mockTests.map((test) => (

                    <Box
                      key={test.id}
                      sx={{
                        minWidth: "360px",
                        backgroundColor: "#ffffff",
                        borderRadius: 2,
                        px: 2.5,
                        py: 2,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center"
                      }}
                    >

                      <Typography fontWeight={500} fontSize={20}>
                        {test.test_name}
                      </Typography>

                      {test.attempted ? (

                        <Button
                          variant="contained"
                          size="medium"
                          sx={{
                            background: "#4caf50",
                            fontSize: "15px",
                            fontWeight: "bold",
                            borderRadius: "10px"
                          }}
                          onClick={() => openScoreboard(test)}
                        >
                          View Score
                        </Button>

                      ) : (

                        <Button
                          variant="contained"
                          size="medium"
                          sx={{
                            background:
                              "linear-gradient(90deg, #00c6a7, #0456a3)",
                            fontSize: "15px",
                            fontWeight: "bold",
                            borderRadius: "10px"
                          }}
                          onClick={() => {
                            const confirm = window.confirm(`Are you sure you start the test?`);
                            if (!confirm) return;

                            navigate(`/test/${test.id}`, {
                              state: { fromDashboard: true }
                            })
                          }}
                        >
                          Start
                        </Button>

                      )}

                    </Box>

                  ))}
                </Stack>

              </Card>
            </Grid>
          )}

          {pyqTests.length > 0 && (
            <Grid item xs={12} md={4}>
              <Card
                sx={{
                  p: 4,
                  borderRadius: 4,
                  backgroundColor: "rgba(255,255,255,0.08)",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.45)"
                }}
              >

                <Typography
                  variant="h6"
                  color="white"
                  mb={3}
                  fontSize={25}
                  fontWeight="bold"
                >
                  Previous Year Papers
                </Typography>

                <Stack spacing={2}>
                  {pyqTests.map((test) => (

                    <Box
                      key={test.id}
                      sx={{
                        minWidth: "360px",
                        backgroundColor: "#ffffff",
                        borderRadius: 2,
                        px: 2.5,
                        py: 2,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center"
                      }}
                    >

                      <Typography fontWeight={500} fontSize={20}>
                        {test.test_name}
                      </Typography>

                      {test.attempted ? (

                        <Button
                          variant="contained"
                          size="medium"
                          sx={{
                            background: "#4caf50",
                            fontSize: "15px",
                            fontWeight: "bold",
                            borderRadius: "10px"
                          }}
                          onClick={() => openScoreboard(test)}
                        >
                          View Score
                        </Button>

                      ) : (

                        <Button
                          variant="contained"
                          size="medium"
                          sx={{
                            background:
                              "linear-gradient(90deg, #00c6a7, #0456a3)",
                            fontSize: "15px",
                            fontWeight: "bold",
                            borderRadius: "10px"
                          }}
                          onClick={() => {
                            const confirm = window.confirm(`Are you sure you start the test?`);
                            if (!confirm) return;

                            navigate(`/test/${test.id}`, {
                              state: { fromDashboard: true }
                            })
                          }}
                        >
                          Start
                        </Button>

                      )}

                    </Box>

                  ))}
                </Stack>

              </Card>
            </Grid>
          )}

        </Grid>

      </Box>

    </Box>
  );
}