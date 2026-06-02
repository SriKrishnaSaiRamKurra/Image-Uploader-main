import axios from "axios";
import { useNavigate } from "react-router-dom";
const CreatePost=()=>{
    const navigate=useNavigate();
    const handleSubmit=async(e)=>{
        e.preventDefault();
        const formData= new FormData(e.target);
        axios.post("http://localhost:3000/create-image",formData).then(()=>{
            navigate('/feed');
        })
    }
    return (
        <section className="create-post-section panel">
            <div className="panel-header">
                <p className="panel-kicker">Quick upload</p>
                <h2>Create a new post</h2>
                <p className="panel-subtitle">Share an image with a clean caption in one step.</p>
            </div>

            <form className="upload-form" onSubmit={handleSubmit}>
                <div className="field-group">
                    <label htmlFor="image">Image</label>
                    <input id="image" type="file" name="image" accept="image/*" required />
                </div>

                <div className="field-group">
                    <label htmlFor="caption">Caption</label>
                    <input id="caption" type="text" name="caption" placeholder="Enter caption" required />
                </div>

                <button type="submit">Publish Post</button>
            </form>
        </section>
    )
}
export default CreatePost;