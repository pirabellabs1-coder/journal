"use client";

import { useEffect, useState } from "react";
import { aimerArticle } from "@/lib/api";

export default function BoutonLike({
  slug,
  likesInitial,
}: {
  slug: string;
  likesInitial: number;
}) {
  const [likes, setLikes] = useState(likesInitial);
  const [aime, setAime] = useState(false);
  const [anim, setAnim] = useState(false);

  useEffect(() => {
    try {
      setAime(localStorage.getItem(`afrivox-like-${slug}`) === "1");
    } catch {}
  }, [slug]);

  async function cliquer() {
    if (aime) return;
    setAime(true);
    setAnim(true);
    setLikes((n) => n + 1);
    try {
      localStorage.setItem(`afrivox-like-${slug}`, "1");
    } catch {}
    const total = await aimerArticle(slug);
    if (total !== null) setLikes(total);
    setTimeout(() => setAnim(false), 400);
  }

  return (
    <button
      className={`bouton-like${aime ? " aime" : ""}${anim ? " anim" : ""}`}
      onClick={cliquer}
      aria-label="J'aime cet article"
      title={aime ? "Vous aimez cet article" : "J'aime"}
    >
      <i className={aime ? "fas fa-heart" : "far fa-heart"}></i>
      <span>{likes.toLocaleString("fr-FR")}</span>
    </button>
  );
}
