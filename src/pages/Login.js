import React,{useState} from 'react'
import PublicLayout from '../components/PublicLayout';
import {toast,ToastContainer}  from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {useNavigate} from 'react-router-dom';
import {FaSignInAlt,FaUserPlus} from "react-icons/fa"
import {AuthProvider,useAuth} from '../context/AuthContext';
import api from '../api';



const Login = () =>{
    const [form,setForm]= useState
    ({
       username:'',
       password:'',
     });
    const navigate= useNavigate();
    const [error,setError]=useState('');
    const {login,user} =useAuth();
    if (user){
        navigate('/home');
        return null;
    }
    const handleChange=(e)=>{
       setForm({...form,[e.target.name]:e.target.value})
    };
    const handleSubmit =async (e)=>{
        e.preventDefault();
        setError('');
        
        try{
            await login(form.username, form.password);
            toast.success('Login successful');
            navigate('/home');
        }
        catch(err){
            setError('Invalid Username or password');
            toast.error("Error connecting to server");
        }
    };

    return (
    <div>
            <PublicLayout>
            <ToastContainer position="top-center" autoClose={2000}/>
        <div className="container py-5">
            <div className="row">
                <div className="col-md-6 p-4">
                <h3 className="text-center text-primary mb"><FaSignInAlt className="me-2"/>User Login </h3>
                <form className="card p-4 shadow" onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label className="form-label">Enter Username</label>
                      <input name="username" type="text" className="form-control" value={form.username}
                       onChange={handleChange} placeholder="enter email " required/>
                    </div>
                    <div className="mb-3">
                      <label className="form-label">enter password</label>
                      <input name="password" type="password" className="form-control" value={form.password}
                       onChange={handleChange} placeholder="enter password" required/>
                     </div>
                    <div className="d-flex justify-content-between">
                    <button className="btn btn-primary"> <FaSignInAlt className="me-2"/>Login</button>
                    {error && <p style={{color:'red'}}>{error}</p>}
                    <button className="btn btn-outline-secondary" onClick={()=>navigate('/register_user')}> <FaUserPlus className="me-2"/>Sign Up</button>
                    </div>
                 </form>
                </div>
                <div className="col-md-6 d-flex align-items-center justify-content-center">
                    <div className="p-4 text-center">
                        <img src="/images/sign_up.png" alt=" " className="img-fluid" style={{maxHeight:'600px'}}/>
                        <h5 className="mt-5">Login is secure ,free,fast</h5>
                        <p className="text-muted">join our small food family and enjoy delicious food delivered to your door!..</p>
                    </div>

                </div>
            </div>

        </div>

        </PublicLayout>
    </div>
    )
}
export default Login;
