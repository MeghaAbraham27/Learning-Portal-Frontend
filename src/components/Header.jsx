import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import SchoolIcon from "@mui/icons-material/School";
import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Header() {

  const navigate = useNavigate();
  const location = useLocation();
  const [isStudent, setIsStudent] = useState(false);
  const [name, setName] = useState("");

  useEffect(() => {
    const role = localStorage.getItem("role");
    const username = localStorage.getItem("name");
    setIsStudent(role == "student");
    setName(username);
  }, []);

  const handleLogout = () => {
    const confirm = window.confirm(`Are you sure you want to Logout?`);
    if (!confirm) return;
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("name");
    navigate("/login");
  };

  return (
    <AppBar position="fixed" sx={{ background: "rgb(255, 242, 254)" }}>
      <Toolbar>

         <Box sx={{ display: "flex", alignItems: "center", flexGrow: 1 }}>
          <SchoolIcon sx={{ mr: 1, color: "rgb(4,4,4)", fontSize: "25px" }} />
          <Typography
            variant="h6"
            sx={{ fontWeight: "bold", color: "rgb(4,4,4)", fontSize: "23px" }}
          >
            The Learning Portal
          </Typography>
        </Box>

        <Typography
          sx={{ color: "darkblue", mr: 3, fontSize: "25px" }}
        >
          {name}
        </Typography>

        {isStudent && location.pathname !== "/StudentProgress" && <Button
          color="inherit"
          variant="outlined"
          sx={{
            ml: 2,
            borderColor: "#000000ff",
            color: "green",
            fontSize: "16px",
            fontWeight: "bold"
          }}
          onClick={() => navigate("/StudentProgress")}
        >
          View Progress
        </Button>
        }

        {isStudent && location.pathname === "/StudentProgress" && <Button
          color="inherit"
          variant="outlined"
          sx={{
            ml: 2,
            borderColor: "#000000ff",
            color: "green",
            fontSize: "16px",
            fontWeight: "bold"
          }}
          onClick={() => navigate("/StudentDashboard")}
        >
          View Dashboard
        </Button>
        }

        <Button
          color="inherit"
          variant="outlined"
          sx={{
            ml: 2,
            borderColor: "#000000ff",
            color: "rgb(183, 55, 55)",
            fontSize: "16px",
            fontWeight: "bold"
          }}
          onClick={handleLogout}
        >
          Logout
        </Button>

      </Toolbar>
    </AppBar>
  );
}