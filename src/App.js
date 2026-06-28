import {BrowserRouter,Routes,Route, Navigate} from 'react-router-dom';
import {AuthProvider,useAuth} from './context/AuthContext';
import ShortUrlCard from './components/ShortUrlCard';
import UrlForm from './components/UrlForm';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';




//const ProtectedRoute =({children})=>{
  //const {user,loading} =useAuth();
  //if (loading) return <div>Loading...</div>
  ///return user? children:<Navigate to='/login'/>
//}

function App() {
  return (
    
      <BrowserRouter> 
      <AuthProvider>  
    <Routes>
      
        <Route path="/home" element={<Home/>}/>
       
        <Route path='/shorturl' element={<ShortUrlCard/>}></Route>
    
        <Route path='/urlform' element={<UrlForm/>}></Route>
       
        
        <Route path="/register" element={<Register/>}></Route>
        <Route path="/login" element={<Login/>}></Route>
        
    </Routes>
          </AuthProvider>    
    </BrowserRouter>


    
  
  
  )
}

export default App;
