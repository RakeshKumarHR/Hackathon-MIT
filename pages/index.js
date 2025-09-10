import { useEffect, useState } from 'react';

export default function Home() {
  const [teams, setTeams] = useState([]);

  async function fetchTeams() {
    const res = await fetch('/api/teams');
    const data = await res.json();
    setTeams(data);
  }

  useEffect(() => {
    fetchTeams();
    const iv = setInterval(fetchTeams, 5000);
    return () => clearInterval(iv);
  }, []);

  return (
    <div style={{ padding: 24, fontFamily: 'Inter, sans-serif' }}>
      <h1>Hackathon Projection</h1>
      <p>Public view — shows teams and their current round</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 12, marginTop: 16 }}>
        {teams.map(t => (
          <div key={t.id} style={{ border: '1px solid #ddd', padding: 12, borderRadius: 8, background:'#fff' }}>
            <h3>{t.name}</h3>
            <p><strong>Problem:</strong> {t.problem}</p>
            <p><strong>Round:</strong> {t.round}</p>
            <p><strong>Score:</strong> {(t.selections || []).length}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
