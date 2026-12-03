import { MAX_PHOTO_SIZE } from "../config.js";

// Réduit l'image à MAX_PHOTO_SIZE px et la transforme en texte (data URL)
// pour pouvoir la ranger dans le localStorage. Renvoie une promesse.
export function resizePicture(file) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    const objectUrl = URL.createObjectURL(file);

    image.onload = () => {
      const ratio = Math.min(1, MAX_PHOTO_SIZE / Math.max(image.width, image.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(image.width * ratio);
      canvas.height = Math.round(image.height * ratio);
      canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(objectUrl);
      resolve(canvas.toDataURL("image/jpeg", 0.85));
    };
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("This picture could not be read."));
    };
    image.src = objectUrl;
  });
}
