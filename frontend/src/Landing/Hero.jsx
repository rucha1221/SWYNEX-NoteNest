import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import Button from '@mui/material/Button';
import "./Hero.css";
import { useNavigate } from 'react-router-dom';

export default function Hero() {
    const navigate = useNavigate();

    return (
        <div>
            <div className="hero">
                <div className='leftSide'>
                    <div className='pill'>
                        <AutoAwesomeIcon
                            sx={{
                                fontSize: 30,
                                color: "#7651D6"
                            }}
                        />
                        <h4>Your Personal Notes Companion</h4>
                    </div>
                    <h1>Capture Ideas,<br />Organize your <span className='pill-part'>Thoughts</span></h1>

                    <h2 className='light-text'>
                        NoteNest helps you take Notes, stay organized,
                        <br />and never miss an important idea again.
                    </h2>

                    <Button variant="contained" size='large' className="start-btn" onClick={() => navigate("/signup")}>
                        Get Started
                    </Button>
                </div>

                <div className="rightside">
                    <img src="/note.png" alt="NoteNest dashboard preview"></img>
                </div>
            </div>
        </div>
    )
}