import React from 'react';

function RankingsTable({ rankings }) {
  const getRankClass = (rank) => {
    if (rank === 1) return 'rank-1';
    if (rank === 2) return 'rank-2';
    if (rank === 3) return 'rank-3';
    return 'rank-other';
  };

  return (
    <div style={{ overflowX: 'auto' }}>
      <table>
        <thead>
          <tr>
            <th>Rank</th>
            <th>University</th>
            <th>Country</th>
            <th>City</th>
            <th>Score</th>
            <th>Year</th>
            <th>Source</th>
          </tr>
        </thead>
        <tbody>
          {rankings.map((r) => (
            <tr key={`${r.source}-${r.year}-${r.rank}-${r._id}`}>
              <td>
                <span className={`rank-badge ${getRankClass(r.rank)}`}>
                  {r.rank}
                </span>
              </td>
              <td style={{ fontWeight: 500 }}>
                {r.website ? (
                  <a
                    href={r.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="university-link"
                  >
                    {r.university}
                  </a>
                ) : r.university}
              </td>
              <td>{r.country}</td>
              <td>{r.city || '—'}</td>
              <td className="score">{r.score?.toFixed(1)}</td>
              <td>{r.year}</td>
              <td>
                <span className="source-tag">{r.source}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RankingsTable;
