"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export function PrivateAccessForm({ error }: { error?: string }) {
  const [visible, setVisible] = useState(false);
  const messages: Record<string, string> = {
    vide: "Saisissez votre mot de passe.",
    incorrect: "Le mot de passe est incorrect.",
    limite: "Trop de tentatives. Réessayez dans quelques minutes.",
    configuration: "L’accès privé n’est pas encore configuré.",
  };
  const message = error ? messages[error] || "Impossible de vous connecter." : "";

  return (
    <form className="private-access-form" action="/api/preview/login" method="post">
      <div className="private-password-field">
        <label htmlFor="preview-password">Mot de passe</label>
        <input id="preview-password" name="password" type={visible ? "text" : "password"} autoComplete="current-password" required autoFocus />
        <button
          type="button"
          className="private-password-toggle"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? "Masquer le mot de passe" : "Afficher le mot de passe"}
          aria-pressed={visible}
        >
          {visible ? <EyeOff aria-hidden="true" size={17} /> : <Eye aria-hidden="true" size={17} />}
        </button>
      </div>
      {message ? <p className="private-access-error" role="alert">{message}</p> : null}
      <button className="private-access-submit" type="submit">Accéder au site</button>
    </form>
  );
}
