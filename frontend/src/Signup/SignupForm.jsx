import "./Signup.css";
import { Box, TextField, Button, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';

export default function SignupForm() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState(
        {
            email: "",
            username: "",
            password: ""
        }
    );

    const [loading, setLoading] = useState(false);

    const handleChange = (event) => {
        setFormData((data) => {
            return { ...data, [event.target.name]: event.target.value }
        })
    }

    const handleSubmit = async (event) => {
        event.preventDefault();
        setLoading(true);

        try {
            const result = await axios.post(
                `${import.meta.env.VITE_API_URL}/signup`,
                formData,
                {
                    withCredentials: true
                }
            );

            setFormData({
                email: "",
                username: "",
                password: ""
            });

            alert("Account created successfully!");
            navigate("/notes");
        }
        catch (err) {
            console.log(err.response?.data);

            alert(err.response?.data?.message || "Signup Failed!");
        }
        finally {
            setLoading(false);
        }
    }

    return (
        <div>
            <h1 className="signup-title">Create Account</h1>

            <p className="signup-subtitle">
                Start organizing your thoughts with NoteNest.
            </p>

            <div className="signup-container">
                <Box component="form" className="signup-form" onSubmit={handleSubmit} autoComplete="off">

                    <div className="form-group">
                        <label>Email</label>
                        <TextField placeholder="Enter your email" type="email" fullWidth size="small" name="email" value={formData.email} onChange={handleChange} autoComplete="off" required />
                    </div>

                    <div className="form-group">
                        <label>Username</label>
                        <TextField placeholder="Enter your username" fullWidth size="small" name="username" value={formData.username} onChange={handleChange} autoComplete="off" required />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <TextField placeholder="Create a password" type="password" name="password" value={formData.password} onChange={handleChange} fullWidth size="small" autoComplete="new-password" required />
                    </div>

                    <Button variant="contained" disabled={loading} type="submit" className="signup-btn" fullWidth style={{ marginTop: "10px" }}>
                        {loading ? "Creating Account..." : "Create Account"}
                    </Button>

                </Box>
            </div>

            <p className="signup-footer">
                Already have an account?
                <span onClick={() => navigate("/login")}> Login</span>
            </p>
        </div>
    )
}