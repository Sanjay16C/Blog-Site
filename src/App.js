import Navbar from './components/Navbar'
import Home from './components/Home'
import { BrowserRouter as Router, Route, Routes as Switch } from 'react-router-dom';
import CreateBlog from './components/Create';
import BlogDetails from './components/BlogDetails';
import NotFound from './components/NotFound';

function App() {

  return (
      <Router>
      <div className="App">
        <Navbar />
        <div className="content">
              <Switch>
                <Route path="/" element={<Home />} />
                <Route path="/create" element={<CreateBlog/>} />
                <Route path="/blogs/:id" element={<BlogDetails/>} />
                <Route path="*" element={<NotFound/>} />
              </Switch>
        </div>
      </div>
      </Router>
  );
}

export default App;
