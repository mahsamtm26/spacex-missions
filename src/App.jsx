import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css'
import Missions from "./pages/Missions";
import MissionDetails from "./pages/MissionDetails";

function App() {

  return (
     <Router>
      <Routes>
        <Route path="/" element={<Missions />} />
        <Route path="/mission/:id" element={<MissionDetails />} />
      </Routes>
    </Router>
  )
}

export default App
