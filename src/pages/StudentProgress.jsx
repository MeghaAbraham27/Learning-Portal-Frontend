import {
    Box,
    Typography,
    Card,
    Grid,
    Chip,
    Button
} from "@mui/material";

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid
} from "recharts";

import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Header from "../components/Header";

export default function StudentProgress() {

    const navigate = useNavigate();

    const [data, setData] = useState([]);
    const [summary, setSummary] = useState({
        attempted_tests: 0,
        total_tests: 0
    });

    const fetchProgress = async () => {
        const res = await fetch("http://localhost:5000/api/test/student/progress", {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        });
        const result = await res.json();
        setData(result);
    };

    const fetchSummary = async () => {
        const res = await fetch("http://localhost:5000/api/test/student/progress/summary", {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        });
        const result = await res.json();
        setSummary(result);
    };

    useEffect(() => {
        fetchProgress();
        fetchSummary();
    }, []);

    const getTimeTaken = (time_taken) => {
        const minutes = Math.floor(time_taken / 60);
        const seconds = time_taken % 60;
        return `${minutes} min ${seconds} sec`;
    }

    return (
        <Box
            sx={{
                minHeight: "100vh",
                width: "100vw",
                background: "radial-gradient(circle at top, #0f3c4c 0%, #081f29 70%)",
                display: "flex",
                justifyContent: "center",
                paddingTop: "140px",
                paddingBottom: "70px",
                px: 4,
            }}
        >

            <Header />

            <Box sx={{ maxWidth: "1400px", width: "100%" }}>

                <Typography
                    variant="h3"
                    fontWeight="bold"
                    color="white"
                    mb={2}
                    textAlign="center"
                >
                    Your Progress
                </Typography>

                <Typography
                    variant="h5"
                    color="#00e5ff"
                    textAlign="center"
                    mb={5}
                    fontWeight="bold"
                >
                    {summary.attempted_tests} / {summary.total_tests} Tests Attempted
                </Typography>

                <Card
                    sx={{
                        p: 4,
                        mb: 6,
                        borderRadius: 4,
                        background: "rgba(255,255,255,0.08)",
                        boxShadow: "0 20px 40px rgba(0,0,0,0.45)"
                    }}
                >

                    <Typography
                        variant="h5"
                        fontWeight="bold"
                        color="white"
                        mb={3}
                    >
                        Performance Graph
                    </Typography>

                    <ResponsiveContainer width="100%" height={350}>
                        <LineChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#888" />
                            <XAxis dataKey="test_name" stroke="#fff" />
                            <YAxis stroke="#fff" domain={[0, 100]} />
                            <Tooltip />
                            <Line
                                type="monotone"
                                dataKey="percentage"
                                stroke="#00e5ff"
                                strokeWidth={3}
                            />
                        </LineChart>
                    </ResponsiveContainer>

                </Card>

                <Grid container spacing={4} justifyContent="center">

                    {data.map((test) => (

                        <Grid item key={test.test_id}>

                            <Card
                                sx={{
                                    p: 4,
                                    width: "380px",
                                    minHeight: "420px",
                                    display: "flex",
                                    flexDirection: "column",
                                    justifyContent: "space-between",
                                    borderRadius: 4,
                                    background: "rgba(255,255,255,0.08)",
                                    boxShadow: "0 20px 40px rgba(0,0,0,0.45)",
                                    transition: "0.3s",
                                    "&:hover": {
                                        transform: "scale(1.02)"
                                    }
                                }}
                            >

                                <Box>

                                    <Typography variant="h5" fontWeight="bold" color="white" mb={2}>
                                        {test.test_name}
                                    </Typography>

                                    <Typography color="#ccc" fontSize={18}>
                                        Score: <b style={{ color: "#00e5ff" }}>
                                            {test.score}/{test.total}
                                        </b>
                                    </Typography>

                                    <Typography color="#ccc" fontSize={18} mb={1}>
                                        Percentage: <b style={{ color: "#00e5ff" }}>
                                            {test.percentage}%
                                        </b>
                                    </Typography>

                                    <Box sx={{ height: 10, background: "#333", borderRadius: 5, mb: 2 }}>
                                        <Box
                                            sx={{
                                                width: `${test.percentage}%`,
                                                height: "100%",
                                                borderRadius: 5,
                                                background:
                                                    test.percentage >= 50
                                                        ? "linear-gradient(90deg,#00c853,#64dd17)"
                                                        : "linear-gradient(90deg,#ff3d00,#ff1744)"
                                            }}
                                        />
                                    </Box>

                                    <Chip
                                        label={test.status}
                                        sx={{
                                            mb: 2,
                                            fontWeight: "bold",
                                            background:
                                                test.status === "PASS"
                                                    ? "#2e7d32"
                                                    : "#d32f2f",
                                            color: "white"
                                        }}
                                    />

                                    <Typography color="#ccc" fontSize={16}>
                                        Completed At:
                                    </Typography>

                                    <Typography color="white" fontSize={17} mb={1}>
                                        {test.completed_at}
                                    </Typography>

                                    <Typography color="#ccc" fontSize={16}>
                                        Time Taken:
                                    </Typography>

                                    <Typography color="white" fontSize={17} mb={2}>
                                        {getTimeTaken(test.time_taken)}
                                    </Typography>

                                    <Typography color="#ccc" fontSize={16}>
                                        Teacher Comment:
                                    </Typography>

                                    <Typography
                                        color="#00e5ff"
                                        fontSize={17}
                                        fontWeight="bold"
                                        sx={{
                                            whiteSpace: "pre-line",
                                            wordBreak: "break-word",
                                            minHeight: "60px"
                                        }}
                                    >
                                        {test.comment}
                                    </Typography>

                                </Box>

                                <Button
                                    variant="contained"
                                    fullWidth
                                    sx={{
                                        mt: 3,
                                        fontWeight: "bold",
                                        background: "linear-gradient(90deg,#00c6a7,#0456a3)"
                                    }}
                                    onClick={() => navigate(`/view-results/${test.test_id}`, {
                                        state: {
                                            score: test.score,
                                            total: test.total,
                                            time_taken: test.time_taken,
                                        }
                                    })}
                                >
                                    View Detailed Answers
                                </Button>

                            </Card>

                        </Grid>

                    ))}

                </Grid>

            </Box>

        </Box>
    );
}