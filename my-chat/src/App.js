import './App.css';
import {BrowserRouter as Router,Routes,Route,Navigate} from 'react-router-dom';
import RefreshHandler from './components/RefreshHandler.js';
import LoginPage from './pages/LoginPage.js';
import SettingsPage from './pages/Settings.js';
import Chat from './pages/Chat.js';
import NotFound from './components/NotFound.js';
import Profile from './pages/Profile.js';
import { useEffect } from 'react';
import {Toaster} from 'react-hot-toast';
import {Loader} from 'lucide-react';
import { useAuthStore } from './store/useAuthStore'; // Import your store

console.log("App.js rendering...");

// App.js or index.js


function App() {
  const { authUser, checkAuth, isCheckingAuth, onlineUsers } = useAuthStore();

  console.log({ onlineUsers });

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (isCheckingAuth && !authUser)
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
        <Loader className="size-10 animate-spin" />
      </div>
    );

    return (

      <>
      <div>
        <Router>
        <Routes>
          <Route path="/" element={<Navigate to='/login'/>} />
          <Route path="/login" element={ <LoginPage/>}/>
          <Route path="*" element={<NotFound/>}/>
          <Route path='/profile'   element={authUser ? <Profile/> : <Navigate to={'/login'}/>}/>
          <Route path='/chat'    element={authUser? <Chat/> : <Navigate to={'/login'}/>}/>
          <Route path='/settings' element={authUser ? < SettingsPage/> : <Navigate to={'/login'}/>}/>
        </Routes>
      </Router>
  
      <Toaster/>
      </div>
      </>
    );
}

export default App;









/*
//import logo from './logo.svg';
import './App.css';
import {BrowserRouter as Router,Routes,Route,Navigate} from 'react-router-dom';
import RefreshHandler from './components/RefreshHandler.js';
import LoginPage from './pages/LoginPage.js';
import SettingsPage from './pages/Settings.js';
//import CreateAccount from './pages/CreateAccount.js';
//import Home from './pages/Home.js';
import Chat from './pages/Chat.js';
import NotFound from './components/NotFound.js';
import Profile from './pages/Profile.js';
import { useState } from 'react';
import {Toa} from 'react-hot-toast';

//import Test from './components/Test.js';
//import User from './components/profile/User.js';
//import AuthProvider from './components/AuthContext.js';

console.log("App.js rendering...");

function App() {

  const [isAuthenticated ,setIsAuthenticated] = useState(false);

  const PrivateRoute = ({element})=>{
    return isAuthenticated ? element : <Navigate to='/login'/>
  }
 
    return (
        <Router>
        <RefreshHandler setIsAuthenticated={setIsAuthenticated}/>
        <Routes>
          <Route path="/" element={<Navigate to='/login'/>} />
          <Route path="/login" element={ <LoginPage/>}/>
          <Route path="*" element={<NotFound/>}/>
          <Route path='/profile' element = {<PrivateRoute element={<Profile/>}/>}/>
          <Route path='/chat' element={<PrivateRoute element={<Chat/>}/>}/>
          <Route path='/settings' element={<SettingsPage/>}/>
        </Routes>
        
      </Router>
    );
}

export default App;
*/