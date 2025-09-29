import PostsList from "./components/PostsList";

export default function App() {
  return (
    <main id="app">
      <header className="page-header">
        <h1>Lista de Publicaciones</h1>
        <p className="subtitle">Ejemplo usando JSONPlaceholder</p>
      </header>

      <PostsList />
    </main>
  );
}