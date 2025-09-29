import { useEffect, useState, useRef } from "react";
import PostCard from "./PostCard";

const API_URL = "https://jsonplaceholder.typicode.com/posts?_limit=10";

export default function PostsList() {
  // Estado requerido por la rúbrica
  const [publicaciones, setPublicaciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // Flag para evitar la segunda ejecución de useEffect en StrictMode (solo en dev)
  const yaEjecutado = useRef(false);

  useEffect(() => {
    if (yaEjecutado.current) return;
    yaEjecutado.current = true;

    const controller = new AbortController();

    (async () => {
      try {
        setCargando(true);
        setError(null);

        const resp = await fetch(API_URL, { signal: controller.signal });
        if (!resp.ok) throw new Error(`Error HTTP ${resp.status}`);

        const datos = await resp.json();
        setPublicaciones(datos);
      } catch (err) {
        // Ignoramos abortos del fetch causados por StrictMode/cleanup
        if (err && typeof err === "object" && "name" in err && err.name === "AbortError") return;

        // Mensaje de error en español (sin textos crudos del navegador)
        const mensaje = err instanceof Error ? err.message : String(err);
        setError(`No se pudieron cargar las publicaciones. Detalle: ${mensaje}`);
      } finally {
        setCargando(false);
      }
    })();

    // Limpieza del efecto: aborta la solicitud si el componente se desmonta
    return () => controller.abort();
  }, []);

  if (cargando) {
    return (
      <div className="d-flex align-items-center gap-2">
        <div className="spinner-border" role="status" aria-label="Cargando" />
        <span>Cargando publicaciones…</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        Ocurrió un error: <strong>{error}</strong>
      </div>
    );
  }

  if (publicaciones.length === 0) {
    return <p>No hay publicaciones para mostrar.</p>;
  }

  return (
    <div className="row g-3">
      {publicaciones.map((pub) => (
        <div key={pub.id} className="col-12 col-md-6 col-lg-4">
          <PostCard titulo={pub.title} cuerpo={pub.body} id={pub.id} />
        </div>
      ))}
    </div>
  );
}