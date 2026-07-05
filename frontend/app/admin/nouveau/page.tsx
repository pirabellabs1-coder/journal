"use client";

import AdminGuard from "../AdminGuard";
import AdminChrome from "../AdminChrome";
import FormulaireArticle from "../FormulaireArticle";

export default function PageNouveau() {
  return (
    <AdminGuard>
      <AdminChrome active="articles">
        <FormulaireArticle />
      </AdminChrome>
    </AdminGuard>
  );
}
