import React,{useState} from 'react'
import PublicLayout from '../components/PublicLayout';
import { AuthProvider } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import {toast,ToastContainer}  from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import api from '../api';



const ChangePassword = () =>{
    const [oldpass,setOldpass]=useState('');
    const [newpass,setNewpass]=useState('');
    const [confirmpass,setConfirmpass]=useState('');
    const [loading,setLoading]=useState(false);
    const navigate =useNavigate();
    const handleSubmit =async(e)=>{
      e.preventDefault();
      if (newpass!==confirmpass){
        toast.error('new password and confirm password are not same');
        return;
      }
      setLoading(true);
      try{
        await api.get('/csrf/');
        const res =await api.post('/change_password/',{
          old_password:oldpass,
          new_password:newpass
        });
        toast.success(res.data.success);
        //window.location.href='/login';
        navigate('/login');
      }catch(err){
        const errorMsg=err.response?.data?.error ||'something is wrong';
        toast.error(errorMsg);
        console.log(err)
      }finally{
        setLoading(false);
      }
    }

    return(
            <PublicLayout>
                <ToastContainer position="top-center" autoClose={2000}/>
                <div className="container py-5">
                            <h3 className="text-center text-primary me-2">
                           <i className="fas fa-key me-2"></i>Change Password</h3>
                          <form onSubmit={handleSubmit} className="card p-4 shadow-sm border-0">
                   <div className="row">
                       <div className=" mb-3">
                       <label className="ms-1">Current Password</label>
                       <input type="password"className="form-control" value={oldpass}   onChange={(e)=>setOldpass(e.target.value)}
                       placeholder="Enter Current Password" required/>
                       </div>
                       <div className=" mb-3">
                          <label className="ms-1">New Password</label>
                          <input type="password" className="form-control"  value={newpass} onChange={(e)=>setNewpass(e.target.value)}
                          placeholder="Enter New Password" required/>
                       </div>

                    <div className="col-md-6 mb-3">
                       <label className="ms-1"> confirm new password</label>
                       <input type="password" className="form-control"   value={confirmpass}  onChange={(e)=>setConfirmpass(e.target.value)} required/>
                   </div>
              </div>
                  <button type="submit" className="btn btn-primary mt-3" disabled={loading}><i className="fas  fa-check-circle me-2">
                    </i> {loading ?'changing...':'Change Password'} </button>
           </form>
</div>
</PublicLayout>
     )

}
export default ChangePassword;
