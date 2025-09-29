export default function PostCard({ post }) {
  const { title, body } = post;

  return (
    <article className="card" tabIndex={0}>
      <h2 className="card-title">{title}</h2>
      <p className="card-body">{body}</p>
      <button className="btn-link" aria-label={`Leer publicación: ${title}`}>
        Leer más
      </button>
    </article>
  );
}