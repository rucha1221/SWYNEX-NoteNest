import "./Login.css";
import { Box, TextField, Button, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useState } from "react";

export default function LoginForm() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState(
        {
            username: "",
            password: ""
        }
    );

    const handleChange = (event) => {
        setFormData((data) => {
            return { ...data, [event.target.name]: event.target.value }
        })
    }

    const handleSubmit = async (event) => {
        try {

            event.preventDefault();
            setLoading(true);

            const result = await axios.post(
                `${import.meta.env.VITE_API_URL}/login`,
                formData,
                {
                    withCredentials: true
                }
            )

            setFormData({
                username: "",
                password: ""
            });

            alert("Logged in successfully!");
            navigate("/notes");
        }
        catch (error) {
            console.log(error.response?.data);

            alert(error.response?.data?.message || "Login Failed!")
        }
        finally {
            setLoading(false);
        }
    }

    return (
        <div>
            <h1 className="signup-title" style={{ marginTop: "60px" }}>Login</h1>

            <div className="signup-container" style={{ marginTop: "30px" }}>
                <Box component="form" className="signup-form" onSubmit={handleSubmit} autoComplete="off">

                    <div className="form-group">
                        <label>Username</label>
                        <TextField placeholder="Enter your username" fullWidth size="small" autoComplete="off" name="username" value={formData.username} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <TextField placeholder="Enter your password" type="password" autoComplete="new-password" fullWidth name="password" value={formData.password} onChange={handleChange} size="small" required />
                    </div>

                    <Button variant="contained" type="submit" disabled={loading} className="signup-btn" fullWidth style={{ marginTop: "10px" }}>
                        {loading ? "Logging in..." : "Login"}
                    </Button>

                </Box>
            </div>

            <p className="signup-footer">
                Don't have an account?
                <span onClick={() => navigate("/signup")}> Signup</span>
            </p>
        </div>
    )
}