const inputProfile = document.getElementById("id-picture");

inputProfile.addEventListener("change", () => {
  const picture = inputProfile.files[0];

  if (!picture) {
    return;
  }
  divChoosePicture.style.display = "none";
  //appel de l'url de la photo//
  const previewUrl = URL.createObjectURL(picture);

  const previewPicture = document.querySelector(".personal-picture");
  previewPicture.src = previewUrl;
});
