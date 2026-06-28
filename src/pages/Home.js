import React, { useState,useEffect  } from 'react' ;
import {useAuth} from '../context/AuthContext';
import { useNavigate,Link} from 'react-router-dom';
import {toast,ToastContainer } from 'react-toastify';
import UrlForm from '../components/UrlForm';
import ShortUrlCard from '../components/ShortUrlCard';
import PublicLayout from '../components/PublicLayout';
import api from '../api';

const Home = () => {

    const [loading,setLoading]=useState(false);
    const [data,setData]=useState(null);
    const [error,setError]=useState('');
    const navigate=useNavigate();

    const {user,logout,loading:authLoading} =useAuth();
    
    const handleUrlSubmit=async(url)=>{
        setLoading(true);

        setError('');
        setData(null);
        if(!user){
          toast.error('please login first');
          setError('please login first');
          navigate('/register');
          setLoading(false);
          return;
        }

        try{
            const res = await api.post('/create/',{original_url:url});
            setData(res.data);
            toast.success('URL Shortened!');
            setError('');}
          catch(err){
            console.log('full error response:',err.response);
            const status = err.response?.status;
            const msg =err.response?.data?.detail ||
                    err.response?.data?.original_url?.[0]||`Error:${status}`;
            // const msg=err.response?.data?.error || 'Something went wrong';
            setError(msg);
            toast.error(`Error ${status}:msg`);


          }finally{
            setLoading(false);
          }
    };
    if (authLoading) return <div>Loading....</div>;
  return (
      <PublicLayout>

      <ToastContainer position="top-center" autoClose={2000}/>
      <div style={{maxWidth:'600px',margin:'50px auto',textAlign:'center'}}>
        <h1>URL Shortner</h1>
       {user ? (
        <>
          <p className='text-success mb-4'> <b>Welcome,{user}! </b>paste your long url Below</p>
          <UrlForm onSubmit={handleUrlSubmit} loading={loading}/>
          {error && <p style={{color:'red',marginTop:'15px'}}>{error}</p>}
          {data && <ShortUrlCard data={data}/>}
          <button onClick={()=>{
            logout();
            toast.info('logged out');
          }}>logout</button>
        </>
       ):(
        <>
        <p>Welcome to URL Shortner App</p>
        <div>
          <b>Login to create short URL's</b> <br/>
          <Link to='/login'  className='btn btn-primary mt-3 me-2'>Login</Link>
          <Link to='/register' className='btn btn-outline-primary mt-3'>Register</Link>
        </div>
        </>
       )}
      
    </div>
  </PublicLayout>


    
  )
}

export default Home;


