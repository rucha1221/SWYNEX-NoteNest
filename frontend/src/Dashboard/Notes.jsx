import { TextField, InputAdornment, IconButton } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import "./Notes.css";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from "@mui/icons-material/Add";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import ClearIcon from "@mui/icons-material/Clear";

export default function Notes() {
    const navigate = useNavigate();
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [input, setInput] = useState("");

    useEffect(() => {
        const fetchNotes = async () => {
            try {
                const result = await axios.get(
                    `${import.meta.env.VITE_API_URL}/notes`,
                    {
                        withCredentials: true
                    }
                );

                setNotes(result.data);
            }
            catch (err) {
                console.log(err);
                alert(err.response?.data?.message || "Failed to fetch notes!");
            }
            finally {
                setLoading(false);
            }
        }

        fetchNotes();
    }, [])

    if (loading) {
        return <p>Loading notes...</p>;
    }

    const handleInput = (event) => {
        setInput(event.target.value);
    }

    const handleEdit = (event, id) => {
        event.stopPropagation();

        navigate(`/notes/edit/${id}`);
    }

    const handleDelete = async (event, id) => {
        event.stopPropagation();

        const confirmDelete = window.confirm("Do you want to delete this note?");

        if (confirmDelete) {
            try {
                await axios.delete(
                    `${import.meta.env.VITE_API_URL}/notes/${id}`,
                    {
                        withCredentials: true
                    }
                );

                setNotes((prevNotes) => prevNotes.filter((note) => note._id != id));

                alert("Note deleted successfully!");
            }
            catch (error) {
                console.log(error.response?.data);
                alert(error.response?.data?.message || "Failed to delete note!");
            }
        }
    }

    const handleSearch = async () => {
        try {
            const result = await axios.get(
                `${import.meta.env.VITE_API_URL}/notes?title=${encodeURIComponent(input)}`,
                {
                    withCredentials: true
                }
            );

            setNotes(result.data);
        }
        catch (err) {
            console.log(err.response?.data);

            alert(err.response?.data?.message || "Search Failed!");
        }
    }

    const handleClear = async () => {
        setInput("");

        const result = await axios.get(
            `${import.meta.env.VITE_API_URL}/notes`,
            { withCredentials: true }
        );

        setNotes(result.data);
    };

    return (
        <div className="container">
            <div className="notes-main">
                <h1>My Notes</h1>
                <form onSubmit={(event) => {
                    event.preventDefault();
                    handleSearch();
                }}>
                    <TextField
                        className="search-box"
                        placeholder="Search notes by title..."
                        size="small"
                        value={input}
                        onChange={handleInput}
                        slotProps={{
                            input: {
                                endAdornment: (
                                    <InputAdornment position="end">
                                        {input.length > 0 && (
                                            <IconButton onClick={handleClear} edge="end" size="small">
                                                <ClearIcon sx={{ color: "#77758b", fontSize: 22 }} />
                                            </IconButton>
                                        )}

                                        <IconButton onClick={handleSearch} edge="end">
                                            <SearchIcon />
                                        </IconButton>
                                    </InputAdornment>
                                )
                            }
                        }}
                    />

                </form>
            </div>

            <div className="notes-grid">
                {
                    notes.length === 0 ? (
                        <p>
                            {input.trim()
                                ? "No matching notes found."
                                : "You haven't created any notes yet."}
                        </p>
                    ) : (
                        notes.map((note) => {
                            return (
                                <div className="note-card" key={note._id} onClick={() => navigate(`/notes/view/${note._id}`)}>
                                    <div className="note-header">
                                        <h3>{note.title}</h3>
                                    </div>

                                    <p className="note-preview">{note.content}</p>

                                    <div className="note-footer">
                                        <span><p>
                                            {new Date(note.createdAt).toLocaleDateString("en-IN", {
                                                day: "2-digit",
                                                month: "short",
                                                year: "numeric"
                                            })}
                                        </p></span>

                                        <div className="note-actions">
                                            <EditIcon onClick={(event) => handleEdit(event, note._id)} />
                                            <DeleteIcon onClick={(event) => handleDelete(event, note._id)} />
                                        </div>
                                    </div>
                                </div>
                            )
                        })
                    )
                }

                <div
                    className="create-note-box"
                    onClick={() => navigate("/notes/create")}
                >
                    <div className="add-icon">
                        <AddIcon />
                    </div>

                    <h3>Create New Note</h3>
                    <p>Capture your thoughts and ideas</p>
                </div>
            </div>

        </div>
    )
}