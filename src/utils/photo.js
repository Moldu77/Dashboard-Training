import { MAX_PHOTO_SIZE, PHOTO_QUALITY } from "../config.js";

// Prépare la photo de profil pour le localStorage, et la renvoie en texte (data URL).
// 1. On garde le carré du centre : la carte affiche de toute façon la photo en carré.
// 2. On la réduit à MAX_PHOTO_SIZE px de côté, assez pour rester nette sur un écran
//    de téléphone (qui a 2 à 3 fois plus de pixels réels que de pixels CSS).
// 3. On réduit par moitiés successives : passer de 4000 px à 1000 px d'un seul coup
//    rend l'image floue et crénelée.
// Renvoie une promesse.
export function resizePicture(file) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    const objectUrl = URL.createObjectURL(file);

    image.onload = () => {
      URL.revokeObjectURL(objectUrl);

      // Carré du centre de la photo
      const side = Math.min(image.width, image.height);
      const left = (image.width - side) / 2;
      const top = (image.height - side) / 2;
      const target = Math.min(side, MAX_PHOTO_SIZE);

      // Première étape : on découpe le carré, au double de la taille finale au maximum
      let size = Math.min(side, target * 2);
      let canvas = drawOnCanvas(image, left, top, side, size);

      // Puis on divise par deux jusqu'à arriver à la taille voulue
      while (size > target) {
        const next = Math.max(target, Math.round(size / 2));
        canvas = drawOnCanvas(canvas, 0, 0, size, next);
        size = next;
      }

      resolve(canvas.toDataURL("image/jpeg", PHOTO_QUALITY));
    };
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      // Cas typique : photo HEIC (iPhone) ouverte dans un navigateur qui ne sait pas la lire
      reject(
        new Error(
          "This picture format can't be read here. Please choose a JPEG or PNG picture " +
            "(on iPhone: Settings → Camera → Formats → Most Compatible)."
        )
      );
    };
    image.src = objectUrl;
  });
}

// Copie un carré (x, y, côté) de la source dans un nouveau canvas de size × size px
function drawOnCanvas(source, x, y, sourceSide, size) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = "high";
  context.drawImage(source, x, y, sourceSide, sourceSide, 0, 0, size, size);
  return canvas;
}
