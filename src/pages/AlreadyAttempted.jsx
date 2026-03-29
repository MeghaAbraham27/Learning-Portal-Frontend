import React, { useEffect } from "react";
import { Box, Card, Typography, Button, AppBar, Toolbar } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";

export default function AlreadyAttempted() {

    const navigate = useNavigate();
    const location = useLocation();

    const { mockTestId} = location.state || {};

    useEffect(() => {

        if (!location.state) {
            navigate("/StudentDashboard");
        }

    }, []);

    return (

        <Box
            sx={{
                height: "100vh",
                width: "100vw",
                background: "radial-gradient(circle at top, #0f3c4c 0%, #081f29 70%)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                overflow: "hidden"
            }}
        >

            <AppBar position="fixed" sx={{ background: "rgb(255, 242, 254)" }}>
                <Toolbar>
                    <Typography
                        variant="h6"
                        sx={{ flexGrow: 1, fontWeight: "bold", color: "black" }}
                    >
                        The Learning Portal
                    </Typography>
                </Toolbar>
            </AppBar>

            <Card
                sx={{
                    width: 500,
                    p: 5,
                    textAlign: "center",
                    borderRadius: 4,
                    backgroundColor: "rgba(255,255,255,0.08)",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.45)"
                }}
            >

                <Typography
                    variant="h4"
                    fontWeight="bold"
                    color="white"
                    mb={3}
                >
                    Test Already Attempted
                </Typography>

                <Typography color="white" mb={4}>
                    You have already attempted this mock test.
                    Please view your previous score and results.
                </Typography>

                <Button
                    variant="contained"
                    sx={{
                        background: "linear-gradient(90deg, #00c6a7, #0456a3)"
                    }}
                    onClick={() =>
                        navigate("/scoreboard", {
                            state: { mockTestId }
                        })
          }
        >
                View Previous Score
            </Button>

        </Card>

    </Box >

  );
}