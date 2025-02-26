//import logo from './logo.svg';
import './App.css';
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom';
import LoginPage from './pages/LoginPage.js';
//import CreateAccount from './pages/CreateAccount.js';
//import Home from './pages/Home.js';
import NotFound from './components/NotFound.js';
//import Test from './components/Test.js';
//import User from './components/profile/User.js';
function App() {
  return (
    <>
     
        <Router>
          <Routes>
              <Route element={<NotFound/>} path='*' />
              <Route element={<LoginPage/>} path='/' />
              
          </Routes>
        </Router>
    
    </>
  );
}

export default App;
