// Renderiza a fotografia com uma máscara de apresentação.
// A fonte JPEG permanece íntegra; apenas os pixels fora da silhueta ficam ocultos.
export function productArt(flavor, attributes, alt) {
  if (!flavor.art) return `<img ${attributes} src="${flavor.image}" alt="${alt}" width="${flavor.width}" height="${flavor.height}">`;
  const art = flavor.art;
  const className = attributes.match(/class="([^"]+)"/)?.[1] ?? '';
  const imageAttributes = attributes.replace(/\s*class="[^"]+"/, '');
  const style = [
    `--art-ratio:${flavor.width}/${flavor.height}`,
    `--source-width:${art.sourceWidth / flavor.width * 100}%`,
    `--source-left:${-art.x / flavor.width * 100}%`,
    `--source-top:${-art.y / flavor.height * 100}%`,
    `--art-outline:polygon(${art.outline})`,
  ].join(';');
  return `<span class="product-art ${className}" style="${style}"><span class="art-mask"><img ${imageAttributes} src="${flavor.image}" alt="${alt}" width="${art.sourceWidth}" height="${art.sourceHeight}"></span></span>`;
}
