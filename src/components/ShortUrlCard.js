import React from 'react';
import {toast} from 'react-toastify';

const ShortUrlCard = ({data}) => {
    if(!data || !data.short_url) return  null;

    const copytoClipboard=()=>{
        navigator.clipboard.writeText(data.short_url);
        toast.success('copied to clipboard');
    };
  return (
    <div style={{marginTop:'30px',padding:'20px',border:'1px solid #ddd',borderRadius:'8px',
             alignItems:'center',justifyContent:'space-between',gap:'10px'
    }}>
        <h3>Short URL :</h3>
        <a href={data.short_url} target='_blank' rel='noreferrer' 
        style={{color:'#007bff',textDecoration:'none',fontWeight:'bold',overflow:'hidden',
            textOverflow:'ellipsis'}}>{data.short_url}</a>
        <button onClick={copytoClipboard} 
        style={{marginLeft:'10px',padding:'5px 10px',
                background:'white',color:'#764ba2',
                border:'none',borderRadius:'8px',cursor:'pointer',
                fontWeight:'bold',whiteSpace:'nowrap'
        }}>
            Copy
        </button> 


        <div style={{marginTop:'20px',textAlign:'center'}}>
            <h3 style={{marginBottom:'10px'}}>you can scan by mobile  QR Code: </h3> 
            <div style={{background:'white',
                 padding:'15px',
                 borderRadius:'10px',
                 display:'inline-block'
            }}>
                <img src={data.qr_code} alt='QR Code' style={{width:'150px',height:'150px'}}/>
            </div> 
            <p style={{marginTop:'10px',fontSize:'14px',opacity:0.9}}>you can scan by mobile Clicks:{data.clicks} </p>  
        </div>     
    </div>
  );
}

export default ShortUrlCard;
