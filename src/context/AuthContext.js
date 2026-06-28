import { createContext,useState,useEffect, useContext } from "react";
import api from "../api";

const AuthContext = createContext();
export const AuthProvider =({children})=>{
    const [user,setUser] =useState(null);
    const [loading,setLoading]=useState(true);

    useEffect(() => {
        const checkAuth =async()=>{
            try{
                await api.get('/csrf/');
                const res = await api.get('/check_auth/');
                setUser(res.data.username);
            }
            catch(err){
                setUser(null);
            }finally{
                setLoading(false);
            }
        };
        checkAuth();
    },[]);
    const login =async(username,password) =>{

             const res = await api.post('/login/',{username,password});
             setUser(res.data.username);
             
    };
    // const register =async(username,password) =>{
    //     try{
    //          const res = await api.post('/register/',{username,password});
    //          setUser(res.data);
    //          return {success:true};
    //     }catch(error){
    //         return {success:false,error:error.response?.data?.error};
    //     }
    // };
    const logout=async()=>{
           await api.post('/logout/');
           setUser(null)
        
    };
    return(
        <AuthContext.Provider value={{user,setUser,login,logout,loading}}>
            {children}
        </AuthContext.Provider>
    );
};
export const useAuth=()=>useContext(AuthContext);