import React, { useEffect, useState, useRef } from "react";
import {
  Box,
  Card,
  Typography,
  Button,
  Grid,
  Radio,
  RadioGroup,
  FormControlLabel,
  AppBar,
  Toolbar
} from "@mui/material";
import { useNavigate, useParams, useLocation } from "react-router-dom";

export default function TestPage() {

  const navigate = useNavigate();
  const { mockTestId } = useParams();
  const location = useLocation();

  const [testName, setTestName] = useState("");
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [review, setReview] = useState({});
  const [time, setTime] = useState(20 * 60);
  const [loading, setLoading] = useState(true);

  const submitCalled = useRef(false);
  const answersRef = useRef({});
  const questionsRef = useRef([]);
  const startTimeRef = useRef(null);

  useEffect(() => {

    if (!location.state?.fromDashboard) {
      navigate("/studentDashboard");
    }

  }, []);

  useEffect(() => {

    const fetchQuestions = async () => {
      try {

        const res = await fetch(
          `http://localhost:5000/api/test/mock-tests/${mockTestId}/questions`
        );

        const data = await res.json();

        setTestName(data.test_name);
        setQuestions(data.questions);
        questionsRef.current = data.questions;

        startTimeRef.current = Date.now();

        setLoading(false);
      } catch (err) {
        console.error("Failed to load questions", err);
      }
    };

    fetchQuestions();

  }, [mockTestId]);


  useEffect(() => {

    const timer = setInterval(() => {
      setTime((t) => {
        if (t <= 1) {
          clearInterval(timer);
          if (!submitCalled.current) {
            submitTest();
          }
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(timer);

  }, []);

  useEffect(() => {

    const handleBeforeUnload = (e) => {

      if (!submitCalled.current) {
        e.preventDefault();
        e.returnValue = "";
      }

    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };

  }, []);

  useEffect(() => {

    const handlePopState = () => {

      if (!submitCalled.current) {

        const confirmExit = window.confirm(
          "If you exit this test it will be submitted. Continue?"
        );

        if (confirmExit) {

          submitTest();

        } else {

          window.history.pushState(null, "", window.location.pathname);

        }

      }

    };

    window.history.pushState(null, "", window.location.pathname);
    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };

  }, []);


  const submitTest = async () => {

    if (submitCalled.current) return;
    submitCalled.current = true;

    const confirm = window.confirm(`Are you sure you want to submit the test?`);
    if (!confirm) return;

    try {
      const token = localStorage.getItem("token");
      const time_taken = Math.floor(
        (Date.now() - startTimeRef.current) / 1000
      );

      const formattedAnswers = questionsRef.current.map((q, index) => ({
        question_id: q.id,
        selected_option_id: answersRef.current[index] ?? null
      }));

      const res = await fetch(
        `http://localhost:5000/api/test/mock-tests/${mockTestId}/submit`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
          },
          body: JSON.stringify({
            answers: formattedAnswers,
            time_taken
          })
        }
      );

      const result = await res.json();

      if (!res.ok && result.error?.includes("Duplicate entry")) {

        navigate("/already-attempted", {
          state: {
            mockTestId: mockTestId,

          }
        });

        return;
      }

      navigate("/scoreboard", {
        state: {
          score: result.score,
          total: result.total,
          time_taken: result.time_taken,
          mockTestId,
        }
      });

    } catch (err) {

      console.error("Submission failed", err);

    }

  };


  const getColor = (i) => {
    if (review[i]) return "#ff9800";
    if (answers[i] !== undefined) return "#4caf50";
    return "rgba(255,255,255,0.3)";
  };

  const minutes = String(Math.floor(time / 60)).padStart(2, "0");
  const seconds = String(time % 60).padStart(2, "0");

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          width: "100vw",
          overflow: "hidden",
          background: "radial-gradient(circle at top, #0f3c4c 0%, #081f29 70%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        <Typography color="white" variant="h5">
          Loading Questions...
        </Typography>
      </Box>
    );
  }

  const q = questions[current];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw",
        overflow: "hidden",
        background: "radial-gradient(circle at top, #0f3c4c 0%, #081f29 70%)",
        pt: "140px",
        px: 4,
        pb: 6
      }}
    >

      <AppBar position="fixed" sx={{ background: "rgb(255, 242, 254)" }}>
        <Toolbar>
          <Typography
            variant="h6"
            sx={{ flexGrow: 1, fontWeight: "bold", color: "rgb(4,4,4)" }}
          >
            The Learning Portal
          </Typography>
        </Toolbar>
      </AppBar>

      <Box sx={{ width: "700px", mx: "auto" }}>
        <Typography variant="h3" fontWeight="bold" color="white" mb={4}>
          {testName}
        </Typography>
      </Box>



      <Grid container spacing={5} justifyContent="center">


        <Grid item xs={12} md={9}>
          <Card
            sx={{
              width: "800px",
              mx: "auto",
              p: 7,
              mb: 4,
              borderRadius: 4,
              backgroundColor: "rgba(255,255,255,0.08)",
              boxShadow: "0 20px 40px rgba(0,0,0,0.45)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between"
            }}
          >

            <Typography variant="h4" fontWeight="bold" color="white" mb={2}>
              Q{current + 1}. {q.question_text}
            </Typography>

            <RadioGroup
              value={answers[current] ?? ""}
              onChange={(e) => {
                const updated = {
                  ...answers,
                  [current]: Number(e.target.value)
                };

                setAnswers(updated);
                answersRef.current = updated;
              }}
            >

              {q.options.map((opt) => (

                <FormControlLabel
                  key={opt.id}
                  value={opt.id}
                  control={
                    <Radio
                      sx={{
                        color: "white",
                        "&.Mui-checked": { color: "#00c6a7" }
                      }}
                    />
                  }
                  label={
                    <Typography color="white" variant="h6">
                      {opt.option_text}
                    </Typography>
                  }
                />

              ))}

            </RadioGroup>

            <Box sx={{ display: "flex", justifyContent: "space-between", mt: 6 }}>

              <Button
                variant="outlined"
                sx={{ color: "white", borderColor: "white" }}
                disabled={current === 0}
                onClick={() => setCurrent(current - 1)}
              >
                Previous
              </Button>
              <Box>
                <Button
                  variant="outlined"
                  sx={{ color: "white", borderColor: "white" }}
                  onClick={() => {
                    const updated = { ...answers };
                    delete updated[current];

                    setAnswers(updated);
                    answersRef.current = updated;
                  }}
                >
                  clear
                </Button>

                <Button
                  variant="outlined"
                  sx={{ color: "white", borderColor: "white", ml: 3 }}
                  onClick={() =>
                    setReview({ ...review, [current]: !review[current] })
                  }
                >
                  {review[current] ? "Unmark Review" : "Mark for Review"}
                </Button>

              </Box>

              {current === questions.length - 1 ? (

                <Button
                  variant="contained"
                  sx={{
                    background:
                      "linear-gradient(90deg, #00c6a7, #0456a3)"
                  }}
                  onClick={submitTest}
                >
                  Submit
                </Button>

              ) : (

                <Button
                  variant="contained"
                  sx={{
                    background:
                      "linear-gradient(90deg, #00c6a7, #0456a3)"
                  }}
                  onClick={() => setCurrent(current + 1)}
                >
                  Next
                </Button>

              )}

            </Box>

          </Card>
        </Grid>


        <Grid item xs={12} md={3}>

          <Typography fontWeight={700} mb={2} color="white">
            Question Status
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              gap: 1,
              maxWidth: 280
            }}
          >

            {questions.map((_, i) => (

              <Box
                key={i}
                onClick={() => setCurrent(i)}
                sx={{
                  cursor: "pointer",
                  width: 45,
                  height: 45,
                  bgcolor: getColor(i),
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  borderRadius: 1,
                  color: "white",
                  userSelect: "none"
                }}
              >
                {i + 1}
              </Box>

            ))}

          </Box>

          <Card
            sx={{
              mt: 4,
              p: 3,
              textAlign: "center",
              backgroundColor: "rgba(255,255,255,0.08)",
              borderRadius: 3
            }}
          >

            <Typography color="white" variant="h6" mb={1}>
              Time Remaining
            </Typography>

            <Typography variant="h4" fontWeight="bold" sx={{ color: "#ff5252" }}>
              ⏱ {minutes}:{seconds}
            </Typography>

          </Card>

        </Grid>

      </Grid>

    </Box>
  );
}