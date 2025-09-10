import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";

export default function Dashboard() {
  const [teams, setTeams] = useState([]);
  const router = useRouter();

  async function fetchTeams() {
    const res = await fetch("/api/teams");
    if (res.ok) {
      setTeams(await res.json());
    } else if (res.status === 401) {
      router.push("/evaluator/login");
    }
  }

  useEffect(() => {
    fetchTeams();
  }, []);

  return (
    <div className="container">
      <h2>Evaluator Dashboard</h2>
      <div style={{ display: "grid", gap: 12, marginTop: 12 }}>
        <div style={{ display: "flex", gap: 8 }}>
          <Link href="/">
            <label className="button">Projection</label>
          </Link>
          <label
            className="button"
            href="/api/auth/logout"
            style={{ background: "#ef4444" }}
          >
            Logout
          </label>
          <Link href="/api/results">
            <label className="button" style={{ background: "#10b981" }}>
              Results (JSON)
            </label>
          </Link>
        </div>
        {teams.map((t) => (
          <div
            key={t.id}
            className="card"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <div style={{ fontWeight: 700 }}>{t.name}</div>
              <div className="small">
                Round: {t.round} • Score: {(t.selections || []).length}
              </div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <Link href={`/evaluator/team/${t.id}`}>
                <label className="button">Open</label>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
