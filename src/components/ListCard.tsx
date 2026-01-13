import type { ListData } from "../types/dashboard";

type Props = {
  data: ListData;
};

export default function ListCard({ data }: Props) {
  return (
    <div className="card">
      <h3>{data.title}</h3>

      {data.items.map((item) => (
        <div key={item.id} className="list-item">
          <div>
            <p>{item.text}</p>
            <small>{item.time}</small>
          </div>
          <span className={`badge ${item.status}`}>{item.status}</span>
        </div>
      ))}
    </div>
  );
}
