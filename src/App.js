import logo from './logo.svg';
import './App.css';
import Navbar from './component/Navbar';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import LeaveDetails from './component/LeaveDetails';
import ComplianceComponent from './pages/Responsibility';
import KnowDetails from './component/KnowDetails';
import AnotherStateCheck from './pages/AnotherStateCheck';
function App() {
  
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/leave" element={<LeaveDetails/>}/>
        <Route path="/responsibility" element={<ComplianceComponent/>}/>
        <Route path="/needtoknow" element={<KnowDetails/>}/>
        <Route path="/anotherstate" element={<AnotherStateCheck/>}/>

      </Routes>
    </Router>
  );
}

export default App;
