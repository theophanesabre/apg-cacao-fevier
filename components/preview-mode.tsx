export function PreviewMode() {
  return (
    <aside className="preview-mode" aria-label="Mode aperçu privé">
      <span>Mode aperçu</span>
      <form action="/api/preview/logout" method="post">
        <button type="submit">Quitter l’aperçu</button>
      </form>
    </aside>
  );
}
