import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useFetch from "./useFetch";


const CreateBlog = () => {
    const [title,setTitle] = useState('');
    const [body,setBody] = useState('');
    const [author,setAuthor] = useState("mario");
    const [pending,ispending] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = (e) =>{
        e.preventDefault();
        const blog = {title,body,author};
        ispending(true);

        fetch("http://localhost:8000/blogs",{
            method : "POST",
            headers : {"Content-Type" : "application/json" },
            body : JSON.stringify(blog)
        })
        .then(() =>{
            console.log("New Blog added");
            ispending(false);
            // navigate(-1)
            navigate("/");
        }
            
        
            
        )
        
    }

    return ( 
        <div className="create">
            <h2>Create New Blog</h2>
            <form
            onSubmit={handleSubmit}
            >
                <label>Enter the blog title</label>
                <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                />
                <label>Enter the Blog</label>
                <textarea required 
                value={body}
                onChange={(e) => setBody(e.target.value)}
                />
                <label>Select Blog author</label>
                <select
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                >
                    <option value="mario">mario</option>
                    <option value="palazo">palazo</option>
                </select> 
                {!(pending) && <button>Add Blog</button>}
                {pending && <button disabled>Adding Blog...</button>}
        
            </form>
        </div>
     );
}
 
export default CreateBlog;