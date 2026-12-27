import "./EditNoteForm.css";
import "../CreateNote/CreateNoteForm.css";
import { Box, TextField, Button } from "@mui/material";
import EditIcon from '@mui/icons-material/Edit';
import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function EditNoteForm() {
    const {id} = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState(
        {
            title: "",
            content: ""
        }
    );

    useEffect(()=>{
        const fetchData = async () =>{
            try{
                const result = await axios.get(
                    `${import.meta.env.VITE_API_URL}/notes/${id}`,
                    {
                        withCredentials: true
                    }
                );

                console.log("Fetched Note:", result.data);

                setFormData((data)=>{
                    return {...data, title: result.data.title, content: result.data.content};
                })
            }
            catch(err){
                console.log(err.response?.data);

                alert(err.response?.data?.message || "Failed to fetch the note data!");
            }
        }
        fetchData();
    },[id])

    const handleChange = (event) => {
        setFormData((data) => {
            return { ...data, [event.target.name]: event.target.value };
        })
    }

    const handleSubmit = async (event) => {
        try {
            event.preventDefault();
            setLoading(true);

            const result = await axios.put(
                `${import.meta.env.VITE_API_URL}/notes/${id}`,
                formData,
                {
                    withCredentials: true
                }
            );

            alert("Note updated successfully!");
            navigate("/notes");
        }
        catch (err) {
            console.log(err.response?.data);

            alert(err.response?.data?.message || "Updation Failed!");
        }
        finally {
            setLoading(false);
        }
    }

    return (
        <div>
            <h1 className="title"><EditIcon className="create-icon" /> Edit Note</h1>

            <div className="create-container">
                <Box component="form" className="create-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Title</label>
                        <TextField placeholder="Enter note title" name="title" value={formData.title} onChange={handleChange} size="small" required />
                    </div>

                    <div className="form-group">
                        <label>Content</label>
                        <TextField
                            placeholder="Write your note here..."
                            multiline
                            name="content"
                            value={formData.content}
                            onChange={handleChange}
                            rows={3}
                            fullWidth
                            size="small"
                            required
                        />
                    </div>

                    <Button variant="contained" disabled={loading} type="submit" className="signup-btn" style={{ marginTop: "20px" }}>
                        {loading ? "Updating Note..." : "Update Note"}
                    </Button>
                </Box>
            </div>
        </div>
    )
}