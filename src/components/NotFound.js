import { Link } from "react-router-dom";

const NotFound = () => {
    return ( 
        <div className="not-found">
            <h2>Error</h2>
            <p>The Given Page is Not Found</p>
            <p>Check Your URL and Try again</p>
            <Link to="/">Return to valid page.Click here</Link>
        </div>
        
     );
}
 
export default NotFound;