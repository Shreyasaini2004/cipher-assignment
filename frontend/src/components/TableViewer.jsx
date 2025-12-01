export default function TableViewer({ tables }) {
  return (
    <div className="table-viewer">
      <h4>Sample Data</h4>

      {tables.map(t => (
        <div key={t.name}>
          <strong>{t.name}</strong>
          <pre>{JSON.stringify(t.sampleData, null, 2)}</pre>
        </div>
      ))}
    </div>
  );
}
