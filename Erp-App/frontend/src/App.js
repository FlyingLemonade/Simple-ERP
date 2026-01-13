import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import LoginPage from "./ui/views/LoginPage";

function App() {
  return (
    <Router>
      <div className="container">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
