import { useState } from 'react'

const BACKEND = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3001'

export default function App() {
  const [file, setFile] = useState(null)
  const [status, setStatus] = useState('idle')
  const [drag, setDrag] = useState(false)

  const convert = async () => {
    if (!file) return
    setStatus('loading')
    const form = new FormData()
    form.append('file', file)
    try {
      const res = await fetch(`${BACKEND}/convert`, { method: 'POST', body: form })
      if (!res.ok) throw new Error()
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = file.name.replace(/\.mov$/i, '.mp4')
      a.click()
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div style={{minHeight:'100vh',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',background:'#0a0a0a',fontFamily:'system-ui,sans-serif'}}>

      {/* Logo */}
      <img src="/logo.jpg" alt="PALM consulting" style={{width:140,marginBottom:40,borderRadius:8}}/>

      {/* Card */}
      <div style={{background:'#111',border:'1px solid #222',borderRadius:20,padding:'48px 40px',maxWidth:500,width:'90%',textAlign:'center'}}>

        <div style={{display:'inline-flex',alignItems:'center',gap:12,marginBottom:8}}>
          <span style={{fontSize:32,fontWeight:700,color:'#fff',letterSpacing:'-1px'}}>MOV</span>
          <span style={{fontSize:20,color:'#555'}}>→</span>
          <span style={{fontSize:32,fontWeight:700,color:'#fff',letterSpacing:'-1px'}}>MP4</span>
        </div>
        <p style={{color:'#555',margin:'0 0 32px',fontSize:14,letterSpacing:'0.05em',textTransform:'uppercase'}}>Lossless quality conversion</p>

        {/* Drop zone */}
        <label
          onDragOver={e=>{e.preventDefault();setDrag(true)}}
          onDragLeave={()=>setDrag(false)}
          onDrop={e=>{e.preventDefault();setDrag(false);const f=e.dataTransfer.files[0];if(f){setFile(f);setStatus('idle')}}}
          style={{display:'block',border:`2px dashed ${drag?'#fff':file?'#22c55e':'#333'}`,borderRadius:14,padding:'36px 24px',cursor:'pointer',marginBottom:24,background:drag?'#1a1a1a':file?'#0f1f0f':'#0d0d0d',transition:'all 0.2s'}}
        >
          <input type="file" accept=".mov,video/quicktime" style={{display:'none'}} onChange={e=>{setFile(e.target.files[0]);setStatus('idle')}}/>
          {file
            ? <><div style={{fontSize:24,marginBottom:8}}>✓</div><span style={{color:'#22c55e',fontWeight:500,fontSize:15}}>{file.name}</span></>
            : <><div style={{fontSize:28,marginBottom:8,color:'#444'}}>↑</div><span style={{color:'#555',fontSize:14}}>Click or drop your .mov file here</span></>
          }
        </label>

        {/* Button */}
        <button
          onClick={convert}
          disabled={!file||status==='loading'}
          style={{width:'100%',padding:'15px 0',borderRadius:12,border:'none',background:status==='loading'?'#1a1a1a':!file?'#1a1a1a':'#fff',color:status==='loading'?'#444':!file?'#444':'#000',fontSize:15,fontWeight:600,cursor:!file||status==='loading'?'not-allowed':'pointer',letterSpacing:'0.02em',transition:'all 0.2s'}}
        >
          {status==='loading'?'Converting…':'Convert to MP4'}
        </button>

        {status==='done'&&<p style={{marginTop:16,color:'#22c55e',fontWeight:500,fontSize:14}}>Download started!</p>}
        {status==='error'&&<p style={{marginTop:16,color:'#ef4444',fontSize:14}}>Error — please try again.</p>}
      </div>

      <p style={{marginTop:24,color:'#333',fontSize:12,letterSpacing:'0.05em'}}>NO DATA STORED · FILES DELETED AFTER CONVERSION</p>
    </div>
  )
}