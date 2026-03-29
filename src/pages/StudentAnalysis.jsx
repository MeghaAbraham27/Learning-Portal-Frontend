import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField
} from "@mui/material";

import { useEffect, useState } from "react";
import Header from "../components/Header";

export default function StudentAnalysis() {

  const [data, setData] = useState([]);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [remark, setRemark] = useState("");

  const fetchAnalysis = async () => {

    const token = localStorage.getItem("token");

    const res = await fetch(
      "http://localhost:5000/api/test/student-analysis",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const result = await res.json();
    setData(result);

  };

  useEffect(() => {
    fetchAnalysis();
  }, []);

  const formatTime = (seconds) => {

    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return `${mins}m ${secs}s`;

  };

  const handleOpen = (row) => {
    setSelected(row);
    setRemark("");
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const submitRemark = async () => {

    const token = localStorage.getItem("token");

    await fetch("http://localhost:5000/api/test/update-remark", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        user_id: selected.user_id,
        mock_test_id: selected.mock_test_id,
        remark
      })
    });

    setOpen(false);
    fetchAnalysis();

  };

  return (

    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw",
        background: "radial-gradient(circle at top, #0f3c4c 0%, #081f29 70%)",
        display: "flex",
        justifyContent: "center",
        px: 6,
        pt: "120px"
      }}
    >

      <Header />

      <Box sx={{ maxWidth: "1400px", width: "100%" }}>

        <Typography variant="h4" fontWeight="bold" color="white" mb={4}>
          Student Analysis
        </Typography>

        <TableContainer
          component={Paper}
          sx={{
            background: "rgba(255,255,255,0.1)",
            backdropFilter: "blur(12px)",
            borderRadius: 3,
            overflow: "hidden"
          }}
        >

          <Table>

            <TableHead>

              <TableRow>
                <TableCell sx={headerStyle}>Test Title</TableCell>
                <TableCell sx={headerStyle}>Student</TableCell>
                <TableCell sx={headerStyle}>Score</TableCell>
                <TableCell sx={headerStyle}>Percentage</TableCell>
                <TableCell sx={headerStyle}>Status</TableCell>
                <TableCell sx={headerStyle}>Submitted Time</TableCell>
                <TableCell sx={headerStyle}>Time Taken</TableCell>
                <TableCell sx={headerStyle}>Remarks</TableCell>
              </TableRow>

            </TableHead>

            <TableBody>

              {data.map((row, i) => (

                <TableRow
                  key={i}
                  sx={{
                    "&:hover": {
                      background: "rgba(255,255,255,0.08)"
                    }
                  }}
                >

                  <TableCell sx={cellStyle}>{row.test_name}</TableCell>
                  <TableCell sx={cellStyle}>{row.student_name}</TableCell>

                  <TableCell sx={cellStyle}>
                    {row.score}/{row.total_questions}
                  </TableCell>

                  <TableCell sx={cellStyle}>
                    {row.percentage}%
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={row.status}
                      sx={{
                        background:
                          row.status === "PASS"
                            ? "#2e7d32"
                            : "#d32f2f",
                        color: "white",
                        fontWeight: "bold"
                      }}
                    />
                  </TableCell>

                  <TableCell sx={cellStyle}>
                    {new Date(row.submitted_at).toLocaleString()}
                  </TableCell>

                  <TableCell sx={cellStyle}>
                    {formatTime(row.time_taken)}
                  </TableCell>

                  <TableCell>
                    {row.remark ? (
                      <Typography
                        sx={{
                          color: "#00e5ff",
                          maxWidth: "200px",
                          whiteSpace: "pre-wrap",
                          wordBreak: "break-word"
                        }}
                      >
                        {row.remark}
                      </Typography>
                    ) : (
                      <Button
                        variant="contained"
                        size="small"
                        onClick={() => handleOpen(row)}
                        sx={{
                          background: "linear-gradient(90deg,#00c6a7,#0456a3)",
                          fontWeight: "bold"
                        }}
                      >
                        Add Remarks
                      </Button>
                    )}
                  </TableCell>

                </TableRow>

              ))}

            </TableBody>

          </Table>

        </TableContainer>

      </Box>

      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="sm"
      >

        <DialogTitle
          sx={{
            fontWeight: "bold",
            background: "#0f3c4c",
            color: "white"
          }}
        >
          Add Remark
        </DialogTitle>

        <DialogContent
          sx={{
            background: "#081f29"
          }}
        >

          <TextField
            multiline
            rows={5}
            fullWidth
            placeholder="Enter remarks for the student..."
            value={remark}
            onChange={(e) => setRemark(e.target.value)}
            sx={{
              mt: 2,
              background: "white",
              borderRadius: 1
            }}
          />

        </DialogContent>

        <DialogActions
          sx={{
            background: "#081f29",
            pb: 2,
            pr: 3
          }}
        >

          <Button onClick={handleClose} sx={{ color: "#ccc" }}>
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={submitRemark}
            sx={{
              background: "linear-gradient(90deg,#00c6a7,#0456a3)",
              fontWeight: "bold"
            }}
          >
            Submit
          </Button>

        </DialogActions>

      </Dialog>

    </Box>

  );
}

const headerStyle = {
  color: "#00e5ff",
  fontWeight: "bold",
  fontSize: 16
};

const cellStyle = {
  color: "white",
  fontSize: 15
};