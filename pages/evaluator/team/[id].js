import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

export default function TeamPage() {
  const router = useRouter();
  const { id } = router.query;
  const [team, setTeam] = useState(null);
  const [comment, setComment] = useState('');
  const [flag, setFlag] = useState('passed');
  const [error, setError] = useState('');

  async function fetchTeam() {
    if (!id) return;
    const res = await fetch('/api/teams/' + id);
    if (res.ok) setTeam(await res.json());
    else if (res.status === 401) router.push('/evaluator/login');
  }

  useEffect(()=>{ fetchTeam(); }, [id]);

  async function postComment() {
    setError('');
    const res = await fetch('/api/teams/' + id, { method:'PATCH', headers:{ 'Content-Type':'application/json' }, body: JSON.stringify({ action:'comment', round: team.round, text: comment }) });
    if (res.ok) { setComment(''); fetchTeam(); } else setError('Not authorized');
  }

  async function postFlag() {
    setError('');
    const res = await fetch('/api/teams/' + id, { method:'PATCH', headers:{ 'Content-Type':'application/json' }, body: JSON.stringify({ action:'flag', round: team.round, flag }) });
    if (res.ok) { fetchTeam(); } else setError('Not authorized');
  }

  async function advanceToPresentation() {
    const res = await fetch('/api/teams/' + id, { method:'PATCH', headers:{ 'Content-Type':'application/json' }, body: JSON.stringify({ action:'advance', round:'presentation' }) });
    if (res.ok) fetchTeam();
  }

  async function selectTeam() {
    const res = await fetch('/api/teams/' + id, { method:'PATCH', headers:{ 'Content-Type':'application/json' }, body: JSON.stringify({ action:'select', select:true }) });
    if (res.ok) fetchTeam();
  }

  if (!team) return <div className="container"><div>Loading...</div></div>;

  return (
    <div className="container">
      <h2>{team.name}</h2>
      <div className="card" style={{ marginTop:12 }}>
        <div><strong>Problem:</strong> {team.problem}</div>
        <div className="small" style={{ marginTop:8 }}>Round: {team.round}</div>
        <div style={{ marginTop:12, display:'flex', gap:8 }}>
          {team.round === 'design' && <button className="button" onClick={postComment}>Add Comment</button>}
          {team.round === 'execution' && <>
            <select value={flag} onChange={e=>setFlag(e.target.value)} className="input" style={{ width:160 }}>
              <option value="passed">passed</option>
              <option value="moved">moved</option>
              <option value="rejected">rejected</option>
            </select>
            <button className="button" onClick={postFlag}>Post Flag</button>
            <button className="button" onClick={advanceToPresentation}>Advance to Presentation</button>
          </>}
          {team.round === 'presentation' && <button className="button" onClick={selectTeam}>Select as Top</button>}
        </div>

        <div style={{ marginTop:16 }}>
          <h4>Comments</h4>
          <div style={{ display:'grid', gap:8 }}>
            {(team.comments||[]).map((c,i)=>(
              <div key={i} style={{ padding:8, background:'#f3f4f6', borderRadius:8 }}>
                <div style={{ fontSize:13, fontWeight:700 }}>{c.evaluator} <span className="small">• {c.round}</span></div>
                <div className="small" style={{ marginTop:4 }}>{c.text}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop:12 }}>
            <textarea className="input" value={comment} onChange={e=>setComment(e.target.value)} rows={3} />
            <div style={{ marginTop:8 }}>
              <button className="button" onClick={postComment}>Add Comment</button>
              {error && <div style={{ color:'crimson', marginTop:8 }}>{error}</div>}
            </div>
          </div>
        </div>

        <div style={{ marginTop:16 }}>
          <h4>Flags</h4>
          <div style={{ display:'grid', gap:8 }}>
            {(team.flags||[]).map((f,i)=>(
              <div key={i} style={{ padding:8, background:'#fff', borderRadius:8, border:'1px solid #eee' }}>
                <div className="small"><strong>{f.flag}</strong> • {f.evaluator} • {new Date(f.time).toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
