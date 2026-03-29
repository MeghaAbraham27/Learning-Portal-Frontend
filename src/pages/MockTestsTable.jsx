import {
    Box,
    Typography,
    Button,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    IconButton
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";

export default function MockTestsTable() {

    const [tests, setTests] = useState([]);
    const navigate = useNavigate();

    const fetchTests = async () => {
        const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:5000/api/test/mock-tests", {
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        });
        const data = await res.json();
        setTests(data);

    };

    useEffect(() => {
        fetchTests();
    }, []);

    const deleteTest = async (id) => {

        if (!window.confirm("Are you sure you want to delete this test?")) return;

        await fetch(`http://localhost:5000/api/test/mock-test/${id}`, {
            method: "DELETE"
        });

        fetchTests();

    };

    const handleClick = async (id) => {
        try {
            if (!window.confirm("Are you sure you want to launch this test?")) return;

            const response = await fetch(`http://localhost:5000/api/test/mock-tests/${id}/can-attempt`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                }
            });

            const data = await response.json();
            fetchTests();

        } catch (error) {
            console.error("Error:", error);
        }
    };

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

            <Box sx={{ maxWidth: 1100, mx: "auto" }}>

                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: 4
                    }}
                >

                    <Typography variant="h3" fontWeight="bold" color="white">
                        Mock Tests
                    </Typography>

                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={() => navigate("/ManageQuestions")}
                        sx={{
                            background: "linear-gradient(90deg,#00c6a7,#0456a3)",
                            fontWeight: "bold"
                        }}
                    >
                        Add Mock Test
                    </Button>

                </Box>

                <TableContainer component={Paper}
                    sx={{
                        background: "rgba(255,255,255,0.1)",
                        backdropFilter: "blur(10px)"
                    }}
                >

                    <Table>

                        <TableHead>

                            <TableRow>

                                <TableCell sx={{ color: "white", fontWeight: "bold", fontSize: "25px" }}>Title</TableCell>
                                <TableCell sx={{ color: "white", fontWeight: "bold", fontSize: "25px" }}>Subject</TableCell>
                                <TableCell sx={{ color: "white", fontWeight: "bold", fontSize: "25px" }}>Exam Type</TableCell>
                                <TableCell sx={{ color: "white", fontWeight: "bold", fontSize: "25px" }}>Questions</TableCell>
                                <TableCell sx={{ color: "white", fontWeight: "bold", fontSize: "25px" }}>Actions</TableCell>

                            </TableRow>

                        </TableHead>

                        <TableBody>

                            {tests.map((t) => (
                                <TableRow key={t.id}>

                                    <TableCell sx={{ color: "white", fontSize: "18px" }}>{t.test_name}</TableCell>
                                    <TableCell sx={{ color: "white", fontSize: "18px" }}>{t.subject}</TableCell>
                                    <TableCell sx={{ color: "white", fontSize: "18px" }}>{t.exam_type}</TableCell>
                                    <TableCell sx={{ color: "white", fontSize: "18px" }}>{t.question_count}</TableCell>

                                    {t.can_attempt == 0 ? <TableCell>

                                        <IconButton
                                            onClick={() => navigate(`/ManageQuestions/${t.id}`)}
                                            sx={{ color: "#4caf50" }}
                                        >
                                            <EditIcon />
                                        </IconButton>

                                        <IconButton
                                            onClick={() => deleteTest(t.id)}
                                            sx={{ color: "#f44336" }}
                                        >
                                            <DeleteIcon />
                                        </IconButton>


                                        <Button
                                            variant="contained"
                                            size="medium"
                                            sx={{
                                                background:
                                                    "linear-gradient(90deg, #00c6a7, #0456a3)",
                                                fontSize: "15px",
                                                fontWeight: "bold",
                                                borderRadius: "10px",
                                                marginLeft: "10px"

                                            }}
                                            onClick={() =>
                                                handleClick(t.id)
                                            }
                                        >
                                            Launch
                                        </Button>
                                    </TableCell>

                                        : <TableCell>

                                            <Button
                                                variant="contained"
                                                size="medium"
                                                sx={{
                                                    background:
                                                        "green",
                                                    fontSize: "15px",
                                                    fontWeight: "bold",
                                                    borderRadius: "10px",
                                                    marginLeft: "10px"

                                                }}
                                                onClick={() =>
                                                    null
                                                }
                                            >
                                                Launched
                                            </Button>
                                        </TableCell>}

                                </TableRow>
                            ))}

                        </TableBody>

                    </Table>

                </TableContainer>

            </Box>

        </Box>

    );

}