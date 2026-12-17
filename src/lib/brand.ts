/**
 * Logo officiel du BPG — fichiers vectoriels fournis par le BPG
 * (docs/brand/svg-originaux/), recadrés sur le tracé pour le web
 * (seul le viewBox change ; le tracé est intact).
 *
 * Règle : ne jamais recréer le logo avec une police, ne jamais le déformer.
 */
export type LogoVariant = "white" | "black";

export const brandLogo: null | {
  /** Logo blanc, pour fond bleu nuit. */
  white: string;
  /** Logo noir, pour fond blanc ou or. */
  black: string;
  /** Proportions du fichier (viewBox). */
  width: number;
  height: number;
} = {
  white: "/brand/bpg-logo-blanc.svg",
  black: "/brand/bpg-logo-noir.svg",
  width: 1446,
  height: 680,
};
