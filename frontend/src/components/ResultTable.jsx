export default function ResultTable({ rows }) {
  if (!rows || rows.length === 0) return <p>No results</p>;
  const headers = Object.keys(rows[0]);

  return (
    <table>
      <thead>
        <tr>{headers.map(h => <th key={h}>{h}</th>)}</tr>
      </thead>

      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            {headers.map(h => <td key={h}>{String(r[h] || "")}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
