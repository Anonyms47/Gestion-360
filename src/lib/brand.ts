/**
 * Logo officiel du BPG.
 *
 * Les fichiers originaux n'ont pas encore été fournis (voir docs/ASSETS_REQUIRED.md).
 * Dès qu'ils seront déposés dans public/brand/, renseigner leurs chemins ici :
 * le composant BrandLogo les affichera partout, sans autre modification.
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
} = null;
