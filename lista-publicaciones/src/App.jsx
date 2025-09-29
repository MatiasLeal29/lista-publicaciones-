import PostsList from "./components/PostsList.jsx";

export default function App() {
  return (
    <div className="bg-light min-vh-100">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <span className="navbar-brand">Publicaciones JSONPlaceholder</span>
        </div>
      </nav>

      <main className="container py-4">
        <h1 className="mb-2">Lista de Publicaciones</h1>
        <p className="text-muted">
          Datos obtenidos desde{" "}
          <code>https://jsonplaceholder.typicode.com/posts</code>
        </p>
        <PostsList />
      </main>
    </div>
  );
}