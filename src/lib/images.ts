/**
 * Conjunto responsivo de uma imagem de fotografia (960 / 1440 / 1920 px).
 *
 * Usar sempre em conjunto com o atributo `sizes` do elemento `<img>`:
 * o browser escolhe a variante mais pequena que ainda fica nítida.
 */
export type ResponsiveImage = {
  src: string;
  srcSet: string;
};

export const responsiveImage = (
  small: string,
  medium: string,
  large: string
): ResponsiveImage => ({
  src: small,
  srcSet: `${small} 960w, ${medium} 1440w, ${large} 1920w`,
});
