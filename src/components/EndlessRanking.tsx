import { useEffect, useState } from 'react';
import { apiClient, type EndlessRun, type RankingsEndlessResponse } from '../api/client';

const REFRESH_MS = 15000;

const formatDuration = (seconds: number) => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

const formatDate = (unix: number) =>
  new Date(unix * 1000).toLocaleDateString('es', { day: '2-digit', month: '2-digit', year: 'numeric' });

const EndlessRanking = ({ formatClassName }: { formatClassName: (classId: number) => string }) => {
  const [data, setData] = useState<RankingsEndlessResponse | null>(null);
  const [fetchedAt, setFetchedAt] = useState(0);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const response = await apiClient.rankingsEndless();
        if (cancelled) return;
        const at = Date.now();
        setData(response);
        setFetchedAt(at);
        setNowMs(at);
        setError(null);
      } catch (loadError) {
        if (cancelled) return;
        setError(loadError instanceof Error ? loadError.message : 'Error al cargar el ranking de Endless');
      }
    };
    load();
    const interval = window.setInterval(() => {
      if (!document.hidden) load();
    }, REFRESH_MS);
    const onVisibilityChange = () => {
      if (!document.hidden) load();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      cancelled = true;
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  const hasLive = (data?.live.length ?? 0) > 0;
  useEffect(() => {
    if (!hasLive) return;
    const interval = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(interval);
  }, [hasLive]);

  if (!data) {
    return <div className="loading">{error ?? 'Cargando rankings...'}</div>;
  }

  const sinceFetch = Math.max(0, Math.floor((nowMs - fetchedAt) / 1000));

  const renderRun = (run: EndlessRun, rank: number | null, seconds: number) => (
    <div key={run.id} className="endless-run">
      <div className="ranking-item">
        {rank !== null && <span className="rank">{rank}</span>}
        <span className="name">{run.party_name}</span>
        {run.skip_floor > 0 && <span className="class">Atajo al piso {run.skip_floor}</span>}
        <span className="level">{run.completed ? 'Completada' : `Piso ${run.floor_cleared}`}</span>
        <span className="value">{formatDuration(seconds)}</span>
      </div>
      <div className="endless-meta">
        {rank !== null && <span>{formatDate(run.started_at)}</span>}
        <span>Líder: {run.leader_name}</span>
      </div>
      <ul className="endless-members">
        {run.members.map((member) => (
          <li key={member.char_id}>
            <strong>{member.name}</strong>
            <span>{formatClassName(member.class)}</span>
            <span>Nivel {member.base_level} · Job {member.job_level}</span>
            {member.guild_name && <span>{member.guild_name}</span>}
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <>
      {error && <div className="endless-error">{error}</div>}

      {hasLive && (
        <div className="ranking-list">
          <h3>En curso</h3>
          {data.live.map((run) => renderRun(run, null, run.running_sec + sinceFetch))}
        </div>
      )}

      <div className="ranking-list">
        <h3>Torre Infinita</h3>
        {data.rankings.length === 0
          ? <div className="endless-empty">Todavía no hay partidas registradas.</div>
          : data.rankings.map((run, index) => renderRun(run, index + 1, run.elapsed_sec))}
      </div>

      {data.skipRankings.length > 0 && (
        <div className="ranking-list">
          <h3>Con Cenizas de la Oscuridad</h3>
          {data.skipRankings.map((run, index) => renderRun(run, index + 1, run.elapsed_sec))}
        </div>
      )}
    </>
  );
};

export default EndlessRanking;
