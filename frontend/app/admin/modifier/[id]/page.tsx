"use client";

import { use } from "react";
import AdminGuard from "../../AdminGuard";
import AdminChrome from "../../AdminChrome";
import FormulaireArticle from "../../FormulaireArticle";

export default function PageModifier({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  return (
    <AdminGuard>
      <AdminChrome active="articles">
        <FormulaireArticle id={Number(id)} />
      </AdminChrome>
    </AdminGuard>
  );
}
