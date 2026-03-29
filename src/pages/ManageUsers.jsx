import { useEffect, useState } from "react";
import { Box, Typography, Grid, Card, TextField, Button, Stack } from "@mui/material";
import axios from "axios";
import Header from "../components/Header";
import { useLocation } from "react-router-dom";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const token = localStorage.getItem("token");

  const location = useLocation();
  const role = location.state?.role || "student";

  useEffect(() => {
    fetchUsers("");
  }, [role]);

  const fetchUsers = async (value = search) => {
    const res = await axios.get(
      `http://localhost:5000/api/admin/users-by-role?role=${role}&search=${value}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setUsers(res.data);
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    if (value === "") {
      fetchUsers("");
    }
  };

  const updateStatus = async (id, status) => {
    const confirm = window.confirm(`Are you sure you want to ${status}?`);
    if (!confirm) return;

    await axios.put(
      `http://localhost:5000/api/admin/update-status/${id}`,
      { status },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    fetchUsers();
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw",
        background: "radial-gradient(circle at top, #0f3c4c 0%, #081f29 70%)",
        display: "flex",
        justifyContent: "center",
        paddingTop: "150px",
        px: 3
      }}
    >
      <Header />

      <Box sx={{ width: "100%", maxWidth: 1200 }}>
        <Typography
          variant="h3"
          fontWeight="bold"
          color="white"
          textAlign="center"
          mb={4}
        >
          Manage {role === "student" ? "Students" : "Teachers"}
        </Typography>

        <Card sx={{ p: 4, mb: 5, borderRadius: 4, backgroundColor: "rgba(255,255,255,0.08)" }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
            <TextField
              label="Name / Registration ID"
              fullWidth
              value={search}
              onChange={handleSearchChange}
              sx={{ background: "white", borderRadius: 1 }}
            />

            <Button variant="contained" onClick={() => fetchUsers()}>
              Search
            </Button>
          </Stack>
        </Card>

        {users.length === 0 && (
          <Typography color="white" fontSize="28px" fontWeight="bold" textAlign="center">
            No {role === "student" ? "students" : "teachers"} found
          </Typography>
        )}

        <Grid container spacing={4}>
          {users.map((user) => (
            <Grid item xs={12} md={6} key={user.id}>
              <Card sx={{ p: 4, borderRadius: 4, backgroundColor: "rgba(255,255,255,0.08)" }}>
                <Typography color="pink" fontWeight="bold" fontSize="24px">
                  {user.name}
                </Typography>

                <Typography color="white" fontSize="20px" mt={2} mb={1}>
                  {user.email}
                </Typography>

                <Typography color="white" fontSize="20px" mb={2}>
                  #{user.registrationId}
                </Typography>

                {user.status === "Pending" && (
                  <Stack direction="row" spacing={2}>
                    <Button fullWidth color="success" variant="contained" onClick={() => updateStatus(user.id, "Approved")}>
                      Approve
                    </Button>

                    <Button fullWidth color="error" variant="contained" onClick={() => updateStatus(user.id, "Blocked")}>
                      Deny
                    </Button>
                  </Stack>
                )}

                {user.status === "Approved" && (
                  <Button fullWidth color="error" variant="contained" onClick={() => updateStatus(user.id, "Blocked")}>
                    Block
                  </Button>
                )}

                {user.status === "Blocked" && (
                  <>
                    <Typography color="orange" mb= {2}>User blocked</Typography>
                    <Button fullWidth color="success" variant="contained" onClick={() => updateStatus(user.id, "Approved")}>
                      Approve
                    </Button>
                  </>
                )}
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}