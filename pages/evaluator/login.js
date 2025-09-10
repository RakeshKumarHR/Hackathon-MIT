import { useState } from 'react';
import { useRouter } from 'next/router';

export default function Login() {
  const [user,setUser] = useState('');
  const [pass,setPass] = useState('');
  const [err,setErr] = useState('');
  const router = useRouter();

  async function submit(e) {
    e.preventDefault();
    setErr('');
    const res = await fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type':'application/json' }, body: JSON.stringify({ user, pass }) });
    if (res.ok) {
      router.push('/evaluator/dashboard');
    } else {
      const j = await res.json().catch(()=>({}));
      setErr(j.message || 'Login failed');
    }
  }

  return (
    <div className="container">
      <h2>Evaluator Login</h2>
      <div className="card" style={{ maxWidth:480 }}>
        <form onSubmit={submit}>
          <label className="small">Email</label>
          <input className="input" value={user} onChange={e=>setUser(e.target.value)} />
          <label className="small" style={{ marginTop:8 }}>Password</label>
          <input type="password" className="input" value={pass} onChange={e=>setPass(e.target.value)} />
          <div style={{ marginTop:12 }}>
            <button className="button" type="submit">Login</button>
            {err && <div style={{ color:'crimson', marginTop:8 }}>{err}</div>}
          </div>
        </form>
      </div>
    </div>
  );
}
