// Types partagés, alignés sur les DTO du backend Java (Spring Boot).

export interface Rubrique {
  code: string;
  libelle: string;
  slug: string;
  couleur: string;
}

export interface ArticleResume {
  id: number;
  slug: string;
  titre: string;
  chapo: string;
  rubrique: Rubrique;
  auteur: string;
  icone: string;
  image: string | null;
  vedette: boolean;
  statut: string;
  datePublication: string;
  nombreVues: number;
  likes: number;
  etiquettes: string[];
}

export interface ArticleDetail extends ArticleResume {
  contenu: string;
}

export interface AccueilPayload {
  vedettes: ArticleResume[];
  plusLus: ArticleResume[];
  recents: ArticleResume[];
}
