import { Feather } from "lucide-react";
import "../Landing/Header.css";
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { useNavigate,Link } from "react-router-dom";
import axios from "axios";

export default function Header() {
    const navigate = useNavigate();

    const handleLogout = async () =>{
        try{
            const result = await axios.post(
                `${import.meta.env.VITE_API_URL}/logout`,
                {},
                {
                    withCredentials: true
                }
            )

            alert("Logged out Successfully");
            navigate("/login");
        }
        catch(err){
            console.log(err.response?.data);

            alert(err.response?.data?.message || "Logout Failed!");
        }
    }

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
                    <Button variant="text" className="login-btn" onClick={handleLogout}>Logout</Button>
                </Stack>
            </div>
        </div>
    )
}