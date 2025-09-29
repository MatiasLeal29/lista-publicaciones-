import { useEffect, useState } from "react";
import PostCard from "./PostCard";

const API_URL = "https://jsonplaceholder.typicode.com/posts?_limit=10";

export default function PostsList() {
  const [posts, setPosts] = useState([]);
  const [estado, setEstado] = useState("idle"); // 'idle' | 'cargando' | 'ok' | 'vacio' | 'error'
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    (async () => {
      try {
        setEstado("cargando");
        setMensaje("");
        const res = await fetch(API_URL, { signal: controller.signal });
        if (!res.ok) throw new Error(`Error HTTP ${res.status}`);
        const data = await res.json();

        if (Array.isArray(data) && data.length > 0) {
          setPosts(data);
          setEstado("ok");
        } else {
          setPosts([]);
          setEstado("vacio");
          setMensaje("No hay publicaciones para mostrar.");
        }
      } catch (err) {
        if (err.name === "AbortError") return; // evita marcar error al desmontar
        console.error(err);
        setEstado("error");
        setMensaje("Ocurrió un error al cargar las publicaciones.");
      }
    })();

    return () => controller.abort();
  }, []);

  if (estado === "cargando") {
    return (
      <div className="skeleton-grid" aria-busy="true" aria-live="polite">
        <div className="skeleton-card" />
        <div className="skeleton-card" />
        <div className="skeleton-card" />
        <div className="skeleton-card" />
      </div>
    );
  }

  if (estado === "error" || estado === "vacio") {
    return (
      <div className="estado" aria-live="polite">
        <p>{mensaje}</p>
        <button className="btn" onClick={() => location.reload()}>
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <section className="grid" aria-live="polite">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </section>
  );
}