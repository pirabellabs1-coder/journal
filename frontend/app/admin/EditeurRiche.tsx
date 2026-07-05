"use client";

import { useEffect, useRef, useState } from "react";
import { televerserImage } from "@/lib/admin";

interface Props {
  value: string;
  onChange: (html: string) => void;
}

// Éditeur de texte enrichi (WYSIWYG) sans dépendance externe, basé sur
// contenteditable. Produit du HTML compatible avec le rendu des articles
// (p, h2, blockquote, ul/li, strong, em, a, img).
export default function EditeurRiche({ value, onChange }: Props) {
  const zone = useRef<HTMLDivElement>(null);
  const [envoiImage, setEnvoiImage] = useState(false);
  const champFichier = useRef<HTMLInputElement>(null);

  // On initialise le contenu une seule fois pour ne pas déplacer le curseur.
  useEffect(() => {
    if (zone.current && zone.current.innerHTML !== value) {
      zone.current.innerHTML = value || "";
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function propager() {
    if (zone.current) onChange(zone.current.innerHTML);
  }

  function commande(cmd: string, valeur?: string) {
    zone.current?.focus();
    document.execCommand(cmd, false, valeur);
    propager();
  }

  function bloc(balise: string) {
    commande("formatBlock", balise);
  }

  function insererLien() {
    const url = prompt("Adresse du lien (https://…) :");
    if (url) commande("createLink", url);
  }

  async function surFichierChoisi(e: React.ChangeEvent<HTMLInputElement>) {
    const fichier = e.target.files?.[0];
    if (!fichier) return;
    setEnvoiImage(true);
    try {
      const url = await televerserImage(fichier);
      zone.current?.focus();
      document.execCommand(
        "insertHTML",
        false,
        `<img src="${url}" alt="" />`
      );
      propager();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Envoi impossible.");
    } finally {
      setEnvoiImage(false);
      if (champFichier.current) champFichier.current.value = "";
    }
  }

  const Bouton = ({
    onClick,
    titre,
    children,
  }: {
    onClick: () => void;
    titre: string;
    children: React.ReactNode;
  }) => (
    <button type="button" className="editeur-btn" title={titre} onMouseDown={(e) => e.preventDefault()} onClick={onClick}>
      {children}
    </button>
  );

  return (
    <div className="editeur">
      <div className="editeur-barre">
        <Bouton onClick={() => commande("bold")} titre="Gras"><strong>B</strong></Bouton>
        <Bouton onClick={() => commande("italic")} titre="Italique"><em>I</em></Bouton>
        <span className="editeur-sep"></span>
        <Bouton onClick={() => bloc("h2")} titre="Intertitre">H2</Bouton>
        <Bouton onClick={() => bloc("blockquote")} titre="Citation"><i className="fas fa-quote-right"></i></Bouton>
        <Bouton onClick={() => bloc("p")} titre="Paragraphe normal"><i className="fas fa-paragraph"></i></Bouton>
        <span className="editeur-sep"></span>
        <Bouton onClick={() => commande("insertUnorderedList")} titre="Liste à puces"><i className="fas fa-list-ul"></i></Bouton>
        <Bouton onClick={() => commande("insertOrderedList")} titre="Liste numérotée"><i className="fas fa-list-ol"></i></Bouton>
        <span className="editeur-sep"></span>
        <Bouton onClick={insererLien} titre="Insérer un lien"><i className="fas fa-link"></i></Bouton>
        <Bouton onClick={() => champFichier.current?.click()} titre="Insérer une image">
          {envoiImage ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-image"></i>}
        </Bouton>
        <span className="editeur-sep"></span>
        <Bouton onClick={() => commande("removeFormat")} titre="Effacer la mise en forme"><i className="fas fa-eraser"></i></Bouton>
      </div>
      <div
        ref={zone}
        className="editeur-zone texte-article"
        contentEditable
        suppressContentEditableWarning
        onInput={propager}
        onBlur={propager}
        data-placeholder="Rédigez votre article ici…"
      ></div>
      <input
        ref={champFichier}
        type="file"
        accept="image/*"
        onChange={surFichierChoisi}
        style={{ display: "none" }}
      />
      <p className="editeur-aide">
        Astuce : sélectionnez du texte puis cliquez sur un bouton. Les images
        sont téléversées automatiquement.
      </p>
    </div>
  );
}
