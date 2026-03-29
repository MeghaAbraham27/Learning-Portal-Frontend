import {
    Box,
    Typography,
    TextField,
    Button,
    Card,
    Grid,
    MenuItem,
    IconButton,
    CircularProgress
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";

import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

import Header from "../components/Header";

export default function ManageQuestions() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [testName, setTestName] = useState("");
    const [description, setDescription] = useState("");
    const [subject, setSubject] = useState("");
    const [examType, setExamType] = useState("");

    const [isValid, setIsValid] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const [questions, setQuestions] = useState([
        {
            question_text: "",
            explanation: "",
            options: [
                { text: "", is_correct: false },
                { text: "", is_correct: false },
                { text: "", is_correct: false },
                { text: "", is_correct: false }
            ]
        }
    ]);

    const addQuestion = () => {
        setQuestions([
            ...questions,
            {
                question_text: "",
                explanation: "",
                options: [
                    { text: "", is_correct: false },
                    { text: "", is_correct: false },
                    { text: "", is_correct: false },
                    { text: "", is_correct: false }
                ]
            }
        ]);
    };

    const deleteQuestion = (index) => {
        const updated = questions.filter((_, i) => i !== index);
        setQuestions(updated);
    };

    const updateQuestionText = (index, value) => {
        const updated = [...questions];
        updated[index].question_text = value;
        setQuestions(updated);
    };

    const updateExplanation = (index, value) => {
        const updated = [...questions];
        updated[index].explanation = value;
        setQuestions(updated);
    };

    const updateOption = (qIndex, optIndex, value) => {
        const updated = [...questions];
        updated[qIndex].options[optIndex].text = value;
        setQuestions(updated);
    };

    const setCorrectAnswer = (qIndex, optIndex) => {
        const updated = [...questions];
        updated[qIndex].options.forEach((opt, i) => {
            opt.is_correct = i === optIndex;
        });
        setQuestions(updated);
    };

    useEffect(() => {

        if (!id) return;

        const loadTest = async () => {
            setIsLoading(true);
            const res = await fetch(`http://localhost:5000/api/test/mock-test/full/${id}`);
            const data = await res.json();

            setTestName(data.test.test_name);
            setDescription(data.test.description);
            setSubject(data.test.subject);
            setExamType(data.test.exam_type);
            const formatted = data.questions.map(q => ({
                question_text: q.question_text,
                explanation: q.explanation,
                options: q.options.map(o => ({
                    text: o.text,
                    is_correct: o.is_correct
                }))
            }));

            setQuestions(formatted);
            setIsLoading(false);
        };

        loadTest();

    }, [id]);

    useEffect(() => {

        if (!testName || !description || !subject || !examType) {
            setIsValid(false);
            return;
        }

        for (const q of questions) {

            if (!q.question_text || !q.explanation) {
                setIsValid(false);
                return;
            }

            let correctFound = false;

            for (const opt of q.options) {

                if (!opt.text) {
                    setIsValid(false);
                    return;
                }

                if (opt.is_correct) correctFound = true;

            }

            if (!correctFound) {
                setIsValid(false);
                return;
            }

        }

        setIsValid(true);

    }, [testName, description, subject, examType, questions]);

    const submitTest = async () => {
        const token = localStorage.getItem("token");
        const url = id
            ? `http://localhost:5000/api/test/mock-test/full/${id}`
            : "http://localhost:5000/api/test/mock-tests/full";

        const method = id ? "PUT" : "POST";

        await fetch(url, {
            method,
            headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
            body: JSON.stringify({
                test_name: testName,
                description,
                subject,
                exam_type: examType,
                questions
            })
        });

        navigate("/MockTestsTable");

    };

    if (isLoading) {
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
                <Typography color="white" variant="h4">
                    Loading Questions...
                </Typography>
            </Box>
        );
    }

    return (

        <Box
            sx={{
                minHeight: "100vh",
                width: "100vw",
                background: "radial-gradient(circle at top, #0f3c4c 0%, #081f29 70%)",
                pt: "120px",
                px: 4,
                pb: 8
            }}
        >

            <Header />

            <Box sx={{ maxWidth: 1100, mx: "auto" }}>

                <Typography
                    variant="h3"
                    fontWeight="bold"
                    color="white"
                    mb={6}
                    textAlign="center"
                >
                    {id ? "Edit Mock Test" : "Create Mock Test"}
                </Typography>

                <Card
                    sx={{
                        p: 5,
                        mb: 6,
                        borderRadius: 4,
                        backgroundColor: "rgba(255,255,255,0.08)",
                        boxShadow: "0 20px 40px rgba(0,0,0,0.45)"
                    }}
                >

                    <Grid container spacing={4}>

                        <Grid item xs={12}>
                            <TextField
                                placeholder="Mock Test Name"
                                fullWidth
                                value={testName}
                                onChange={(e) => setTestName(e.target.value)}
                                InputProps={{ style: { fontSize: 18 } }}
                                sx={{ background: "white", borderRadius: 1 }}
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <TextField
                                placeholder="Description"
                                fullWidth
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                InputProps={{ style: { fontSize: 18 } }}
                                sx={{ background: "white", borderRadius: 1 }}
                            />
                        </Grid>

                        <Grid item xs={6}>
                            <TextField
                                select
                                value={subject}
                                onChange={(e) => setSubject(e.target.value)}
                                fullWidth
                                sx={{ background: "white", borderRadius: 1 }}
                                SelectProps={{
                                    displayEmpty: true,
                                    renderValue: (selected) => {
                                        if (!selected) {
                                            return <span style={{ color: "#888" }}>Choose Subject</span>;
                                        }
                                        return selected;
                                    }
                                }}
                            >
                                <MenuItem value="" disabled>
                                    Choose Subject
                                </MenuItem>
                                <MenuItem value="CCW">CCW</MenuItem>
                                <MenuItem value="GATE">GATE</MenuItem>
                            </TextField>
                        </Grid>

                        <Grid item xs={6}>
                            <TextField
                                select
                                value={examType}
                                onChange={(e) => setExamType(e.target.value)}
                                fullWidth
                                sx={{ background: "white", borderRadius: 1 }}
                                SelectProps={{
                                    displayEmpty: true,
                                    renderValue: (selected) => {
                                        if (!selected) {
                                            return <span style={{ color: "#888" }}>Choose Exam Type</span>;
                                        }
                                        return selected;
                                    }
                                }}
                            >
                                <MenuItem value="" disabled>
                                    Choose Exam Type
                                </MenuItem>
                                <MenuItem value="MOCK">MOCK</MenuItem>
                                <MenuItem value="PYQ">PYQ</MenuItem>
                            </TextField>
                        </Grid>

                    </Grid>

                </Card>

                {questions.map((q, qIndex) => (

                    <Card
                        key={qIndex}
                        sx={{
                            p: 5,
                            mb: 5,
                            borderRadius: 4,
                            backgroundColor: "rgba(255,255,255,0.08)",
                            boxShadow: "0 20px 40px rgba(0,0,0,0.45)"
                        }}
                    >

                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                mb: 3
                            }}
                        >

                            <Typography
                                fontWeight="bold"
                                fontSize={22}
                                color="white"
                            >
                                Question {qIndex + 1}
                            </Typography>

                            {questions.length > 1 && (
                                <IconButton
                                    onClick={() => deleteQuestion(qIndex)}
                                    sx={{ color: "#ff5252" }}
                                >
                                    <DeleteIcon />
                                </IconButton>
                            )}

                        </Box>

                        <TextField
                            placeholder="Enter Question"
                            fullWidth
                            value={q.question_text}
                            onChange={(e) =>
                                updateQuestionText(qIndex, e.target.value)
                            }
                            sx={{ mb: 3, background: "white", borderRadius: 1 }}
                            InputProps={{ style: { fontSize: 18 } }}
                        />

                        <TextField
                            placeholder="Explanation"
                            fullWidth
                            value={q.explanation}
                            onChange={(e) =>
                                updateExplanation(qIndex, e.target.value)
                            }
                            sx={{ mb: 4, background: "white", borderRadius: 1 }}
                            InputProps={{ style: { fontSize: 18 } }}
                        />

                        {q.options.map((opt, optIndex) => (

                            <Grid container spacing={2} key={optIndex} mb={2}>

                                <Grid item xs={9}>
                                    <TextField
                                        placeholder={`Option ${optIndex + 1}`}
                                        fullWidth
                                        value={opt.text}
                                        onChange={(e) =>
                                            updateOption(qIndex, optIndex, e.target.value)
                                        }
                                        sx={{
                                            background: opt.is_correct
                                                ? "#e8f5e9"
                                                : "white",
                                            borderRadius: 1
                                        }}
                                        InputProps={{ style: { fontSize: 18 } }}
                                    />
                                </Grid>

                                <Grid item xs={3}>
                                    <Button
                                        variant={opt.is_correct ? "contained" : "outlined"}
                                        fullWidth
                                        sx={{
                                            height: "56px",
                                            fontWeight: "bold",
                                            background: opt.is_correct
                                                ? "#2e7d32"
                                                : "transparent",
                                            borderColor: "#2e7d32",
                                            color: opt.is_correct ? "white" : "#2e7d32"
                                        }}
                                        onClick={() =>
                                            setCorrectAnswer(qIndex, optIndex)
                                        }
                                    >
                                        {opt.is_correct ? "Correct ✓" : "Mark Correct"}
                                    </Button>
                                </Grid>

                            </Grid>

                        ))}

                    </Card>

                ))}

                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        gap: 4
                    }}
                >

                    <Button
                        variant="outlined"
                        startIcon={<AddIcon />}
                        onClick={addQuestion}
                        sx={{
                            borderColor: "white",
                            color: "white",
                            fontWeight: "bold",
                            fontSize: 16
                        }}
                    >
                        Add Question
                    </Button>

                    <Button
                        variant="contained"
                        disabled={!isValid}
                        onClick={submitTest}
                        sx={{
                            px: 6,
                            fontSize: 17,
                            fontWeight: "bold",
                            background: isValid
                                ? "linear-gradient(90deg,#ff7a18,#ff3d00)"
                                : "#555",
                            color: "white"
                        }}
                    >
                        {id ? "Update Test" : "Create Test"}
                    </Button>

                </Box>

            </Box>

        </Box>

    );

}