export default function PostCard({ titulo, cuerpo, id }) {
  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body d-flex flex-column">
        <h5 className="card-title text-capitalize">{titulo}</h5>
        <p className="card-text flex-grow-1">{cuerpo}</p>
        <span className="badge text-bg-secondary align-self-start">ID: {id}</span>
      </div>
    </div>
  );
}