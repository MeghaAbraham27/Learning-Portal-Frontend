import React, { useEffect, useState } from "react";
import {
    Box,
    Typography,
    Card,
    AppBar,
    Toolbar
} from "@mui/material";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import Header from "../components/Header";

export default function ViewResults() {

    const location = useLocation();

    const { score, total, time_taken } = location.state || { score: 0, total: 0, time_taken: 0 };

    const percentage = total ? Math.round((score / total) * 100) : 0;

    const { mockTestId } = useParams();

    const [questions, setQuestions] = useState([]);

    const navigate = useNavigate();


    useEffect(() => {

        if (!location.state) {
            navigate("/StudentDashboard");
        }

    }, []);

    useEffect(() => {

        const fetchResults = async () => {
            const token = localStorage.getItem("token");
            const res = await fetch(
                `http://localhost:5000/api/test/mock-tests/${mockTestId}/results`,
                {
                    headers: {
                        "Authorization": `Bearer ${token}`,
                        "Content-Type": "application/json"
                    }
                }
            );

            const data = await res.json();

            setQuestions(data);

        };

        fetchResults();

    }, [mockTestId]);

    const minutes = Math.floor(time_taken / 60);
    const seconds = time_taken % 60;

    return (
        <Box
            sx={{
                minHeight: "100vh",
                width: "100vw",
                background: "radial-gradient(circle at top, #0f3c4c 0%, #081f29 70%)",
                pt: "140px",
                px: 4,
                pb: 6
            }}
        >

            <Header />

            <Typography
                variant="h2"
                fontWeight="bold"
                color="white"
                textAlign="center"
                mb={4}
            >
                Test Review
            </Typography>

            <Card
                sx={{
                    width: "700px",
                    mx: "auto",
                    p: 4,
                    mb: 4,
                    borderRadius: 4,
                    backgroundColor: "rgba(255,255,255,0.08)",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.45)",
                    textAlign: "center"
                }}
            >

                <Typography variant="h4" fontWeight="bold" color="white">
                    Your Score
                </Typography>

                <Typography
                    variant="h2"
                    sx={{ color: "#00c6a7", fontWeight: "bold" }}
                >
                    {score} / {total}
                </Typography>

                <Typography variant="h6" color="white">
                    Percentage: {percentage}%
                </Typography>

                <Typography color="#00c6a7" variant="h5" mt={2} >
                    Completed in {minutes} min {seconds} sec
                </Typography>

            </Card>

            {questions.map((q, index) => (

                <Card
                    key={q.question_id}
                    sx={{
                        width: "800px",
                        mx: "auto",
                        p: 6,
                        mb: 3,
                        borderRadius: 4,
                        backgroundColor: "rgba(255,255,255,0.08)",
                        boxShadow: "0 20px 40px rgba(0,0,0,0.45)"
                    }}
                >

                    <Typography
                        variant="h5"
                        fontWeight="bold"
                        color="white"
                        mb={2}
                    >
                        Q{index + 1}. {q.question_text}
                    </Typography>

                    {q.options.map((opt) => {

                        const isSelected = opt.option_id === q.selected_option_id;
                        const isCorrect = Boolean(opt.is_correct);

                        let color = "white";

                        if (isCorrect) color = "#4caf50";
                        if (isSelected && !isCorrect) color = "#f44336";

                        return (
                            <Typography
                                key={opt.option_id}
                                variant="h6"
                                sx={{
                                    color,
                                    mb: 1,
                                    fontWeight: isSelected ? "bold" : "normal"
                                }}
                            >
                                {opt.option_text}

                                {isSelected && " (Your Answer)"}

                                {isCorrect && " ✔ Correct"}

                            </Typography>
                        );

                    })}
                    <Typography
                        variant="h5"
                        fontWeight="bold"
                        color="pink"
                        mt={4}
                    >
                        {q.explanation}
                    </Typography>

                </Card>

            ))}

        </Box>
    );
}