/**
 * Logo officiel du BPG.
 *
 * Fichiers PROVISOIRES : extraits de la planche d'identité visuelle (image
 * 1672 × 941 px) faute de fichier source vectoriel. Ils sont fidèles au tracé
 * mais limités en définition. À remplacer par le SVG original dès qu'il est
 * fourni (mêmes noms de fichiers, puis mettre à jour width/height).
 *
 * Règle : ne jamais recréer le logo avec une police, ne jamais le déformer.
 */
export type LogoVariant = "white" | "black";

export const brandLogo: null | {
  /** Logo blanc, pour fond bleu nuit. */
  white: string;
  /** Logo noir, pour fond blanc ou or. */
  black: string;
  /** Dimensions intrinsèques du fichier (pour conserver les proportions). */
  width: number;
  height: number;
  /** true tant que le fichier vient de la planche et non d'une source originale. */
  provisional: boolean;
} = {
  white: "/brand/bpg-logo-blanc.png",
  black: "/brand/bpg-logo-noir.png",
  width: 1395,
  height: 837,
  provisional: true,
};
