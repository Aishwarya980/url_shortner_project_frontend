import React,{useState,useEffect} from 'react'
import PublicLayout from '../components/PublicLayout';
import {toast,ToastContainer}  from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate} from 'react-router-dom';
import api from '../api';
import {useAuth} from '../context/AuthContext';

const Register = () =>{
    const [form,setForm]= useState
    ({ username:'',
       password:'',
       confirmPassword:''       
    });
    const { login }=useAuth();
    const { setUser }= useAuth();
    const navigate=useNavigate();
    useEffect(()=>{
        api.get('/csrf/').catch(err => console.log('CSRF error:',err));
    },[])
    
    const handleSubmit =async (e)=>{
        e.preventDefault();
        
        if(form.password!==form.confirmPassword){
            toast.error('Password and confirm password do not match');
            return;
        }
         try{
            const res=await api.post('/register/',{
                username:form.username,
                password:form.password
            }) ;         
            toast.success('Registeration successful..')
            // await login(form.username,form.password);
            setUser(res.data.username);

            navigate('/home');
         }
         catch(err){
            if (err.response?.data?.username){
                toast.error('username already exists')
            }
            else{
                toast.error("Registeration failed.Try again");
            }
         }
            
    };



    return(
        <PublicLayout>
            <ToastContainer position="top-center" autoClose={2000}/>
        <div className="container py-5">
            <div className="row shadow-lg rounded-4">
                <div className="col-md-6 p-4">
                <h3 className="text-center text-primary mb"><i className="fas fa-user-plus me-2"></i>Register Page</h3>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label className="form-label">Enter user name</label>
                      <input  type="text" className="form-control" value={form.username}
                      placeholder="enter username name" onChange={e=>setForm({...form,username:e.target.value})} required/>
                    </div>
                    
                     <div className="mb-3">
                      <label className="form-label">enter password</label>
                      <input  className="form-control" value={form.password}
                       onChange={e=>setForm({...form,password:e.target.value})} placeholder="enter password" required/>
                    </div>
                     <div className="mb-3">
                      <label className="form-label">repeat password</label>
                      <input  type="password" className="form-control" value={form.confirmPassword}
                       onChange={e=>setForm({...form,confirmPassword:e.target.value})}placeholder="Repeat Password" required/>
                    </div>
                    <button className="btn btn-primary w-100">
                    <i className="fas fa-user-check me-2"></i>Submit</button>
                </form>
                </div>
                
            </div>

        </div>

        </PublicLayout>

    )
}
export default Register;
