import React, { useState } from 'react';

const UrlForm =({onSubmit,loading})=> {
    const [url,setUrl]=useState('');
    const handleSubmit=(e)=>{
        e.preventDefault();
        onSubmit(url);
        setUrl('');
    };

  return (
    <div>
        <form onSubmit={handleSubmit}>
            <input type="url" 
                   value={url} onChange={(e)=>setUrl(e.target.value)}
                   placeholder='enter url' required style={{padding:'12px',width:'400px',
                   marginRight:'10px',borderRadius:'4px',border:'1px solid #ccc'}}
            />
            <button type='submit'
                disabled={loading}
                style={{padding:'12px 20px',cursor:'pointer'}}>
            {loading ?'shortening...':'Shorten'}
            </button>


        </form>
      
    </div>
  );
}
export default UrlForm;
