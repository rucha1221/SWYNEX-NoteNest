import "./ViewNote.css";
import BookIcon from '@mui/icons-material/Book';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import TocIcon from '@mui/icons-material/Toc';
import InsertInvitationIcon from '@mui/icons-material/InsertInvitation';
import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

export default function ViewPage() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [note, setNote] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchNote = async () => {
            try {
                const result = await axios.get(
                    `${import.meta.env.VITE_API_URL}/notes/${id}`,
                    {
                        withCredentials: true
                    }
                );

                setNote(result.data);
            }
            catch (err) {
                console.log("Error:", err);
                console.log("Response:", err.response?.data);
                console.log("Status:", err.response?.status);

                alert(err.response?.data?.message || "Failed to fetch note!");
            }
            finally {
                setLoading(false);
            }
        }
        fetchNote();
    }, [id])

    const handleEdit = (id) => {
        navigate(`/notes/edit/${id}`);
    }

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm("Do you want to delete this note?");

        if (confirmDelete) {
            try {
                const result = await axios.delete(
                    `${import.meta.env.VITE_API_URL}/notes/${id}`,
                    {
                        withCredentials: true
                    }
                );

                alert("Note deleted successfully!");
                navigate("/notes");
            }
            catch (err) {
                console.log(err.response?.data);

                alert(err.response?.data?.message || "deletion Failed!");
            }
        }
    }

    if (loading) {
        return <p>Loading note...</p>;
    }

    if (!note) {
        return <p>Note not found!</p>;
    }

    return (
        <div className="view-container">
            <div className="title-bar">
                <BookIcon className="book-icon" />
                <h1>{note.title}</h1>

                <EditIcon className="edit-icon" onClick={() => handleEdit(note._id)} />
                <DeleteIcon className="delete-icon" onClick={() => handleDelete(note._id)} />
            </div>

            <div className="content">
                <h1><TocIcon /> Content</h1>
                <p>{note.content}</p>
            </div>

            <div className="date-panel">
                <h4><InsertInvitationIcon /> Created On</h4>
                <p>
                    {new Date(note.createdAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric"
                    })}
                </p>
            </div>
        </div>
    )
}