export default function MetricsCard({ metrics }) {
  const items = [
    { label: 'Views / Plays', value: metrics.plays },
    { label: 'Likes', value: metrics.likes },
    { label: 'Comments', value: metrics.comments },
    { label: 'Reach', value: metrics.reach },
    { label: 'Impressions', value: metrics.impressions },
    { label: 'Saved', value: metrics.saved },
  ];

  return (
    <div className="metrics-card">
      <div className="metrics-header">
        <div>
          <p className="eyebrow">Results</p>
          <h2>Post Metrics</h2>
        </div>
        <span className="badge">{metrics.mediaType}</span>
      </div>

      {metrics.caption && <p className="caption">{metrics.caption}</p>}

      <div className="metrics-grid">
        {items.map((item) => (
          <div key={item.label} className="metric-item">
            <span className="metric-value">{formatNumber(item.value)}</span>
            <span className="metric-label">{item.label}</span>
          </div>
        ))}
      </div>

      <p className="media-id">Media ID: {metrics.mediaId}</p>
    </div>
  );
}

function formatNumber(value) {
  return new Intl.NumberFormat().format(value ?? 0);
}
