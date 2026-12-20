import { Feather } from "lucide-react";
import "./Header.css";
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { useNavigate,Link } from "react-router-dom";

export default function Header() {
    const navigate = useNavigate();

    return (
        <div className="header">
            <div className="logo">
                <Feather size={28} color="#7651D6" />
                <Link to="/" className="logo-link">
                    <h1>NoteNest</h1>
                </Link>
            </div>

            <div className="menus">
                <Stack spacing={4} direction="row">
                    <Button variant="text" className="login-btn" onClick={() => navigate("/login")}>Login</Button>
                    <Button variant="contained" className="signup-btn" onClick={() => navigate("/signup")}>Signup</Button>
                </Stack>
            </div>
        </div>
    )
}