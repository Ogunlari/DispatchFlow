import Card from "../../../components/ui/Card.jsx";

export default function DeliveryChart({ data = [] }) {
  const max = Math.max(...data.map((item) => item.value), 1);

  return (
    <Card title="Deliveries this week" bodyClassName="pt-0">
      <div className="bar-chart">
        {data.map((item) => {
          const height = Math.max((item.value / max) * 100, 2);
          return (
            <div className="bar-col" key={item.label}>
              <span className="bar-value">{item.value}</span>
              <div className="bar-stack">
                <div className="bar" style={{ height: `${height}%` }} />
              </div>
              <span className="bar-label">{item.label}</span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
