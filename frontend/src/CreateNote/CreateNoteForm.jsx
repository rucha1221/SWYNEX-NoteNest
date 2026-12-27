import "./CreateNoteForm.css";
import { Box, TextField, Button } from "@mui/material";
import AddCircleIcon from '@mui/icons-material/AddCircle';
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateNoteForm() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState(
        {
            title: "",
            content: ""
        }
    );

    const handleChange = (event) => {
        setFormData((data) => {
            return { ...data, [event.target.name]: event.target.value };
        })
    }

    const handleSubmit = async (event) => {
        try {
            event.preventDefault();
            setLoading(true);

            const result = await axios.post(
                `${import.meta.env.VITE_API_URL}/notes`,
                formData,
                {
                    withCredentials: true
                }
            );

            alert("Note created successfully!");
            navigate("/notes");
        }
        catch (error) {
            console.log(error.response?.data);

            alert(error.response?.data?.message || "Note Creation Failed!");
        }
        finally {
            setLoading(false);
        }
    }

    return (
        <div>
            <h1 className="title"><AddCircleIcon className="create-icon" /> Create New Note</h1>

            <div className="create-container">
                <Box component="form" className="create-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Title</label>
                        <TextField placeholder="Enter note title" size="small" name="title" value={formData.title} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Content</label>
                        <TextField
                            placeholder="Write your note here..."
                            multiline
                            rows={3}
                            fullWidth
                            name="content"
                            value={formData.content}
                            onChange={handleChange}
                            size="small"
                            required
                        />
                    </div>

                    <Button variant="contained" disabled={loading} type="submit" className="signup-btn" style={{ marginTop: "20px" }}>
                        {
                            loading ? "Creating Note..." : "Create Note"
                        }
                    </Button>
                </Box>
            </div>
        </div>
    )
}