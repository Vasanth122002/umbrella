// initial umbrella colors
const umbrellaColors = [
  { name: "red", colorCode: "#cc0000", themeColor: "#fd9292ff" },
  { name: "blue", colorCode: "#0055aa", themeColor: "#a1cdfaff" },
  { name: "yellow", colorCode: "#FFD700", themeColor: "#fbec97ff" },
  { name: "green", colorCode: "#008000", themeColor: "#93ff93ff" },
  { name: "white", colorCode: "#e0e0e0", themeColor: "#c9c9c9ff" },
];
// display loading
const LOADING_DELAY_MS = 500;
// default preview
const default_color = "red";
// UmbrellaImages BASE Folder
const image_base_path = "umbrellaImages/umbrella-";

//DOM manipulations
const colorSwatchesContainer = document.getElementById("color-swatches");
const umbrellaImage = document.getElementById("umbrella-image");
const root = document.documentElement;
const logoUploader = document.getElementById("logo-uploader");
const logoPreview = document.getElementById("logo-preview");
const resetLogoButton = document.getElementById("reset-logo");
const loaderContainer = document.getElementById("loader-container");
const loaderIcon = document.getElementById("loader-icon");

//LOGO upload hadling and Displaying
function handleLogoUpload() {
  const file = logoUploader.files[0];
  if (file) {
    const reader = new FileReader();

    reader.onload = function (e) {
      logoPreview.src = e.target.result;

      logoPreview.style.display = "block";
    };

    reader.readAsDataURL(file);
    resetLogoButton.style.display = "block";
  } else {
    resetLogo();
  }
}
// DELETE LOGO from UmbrellaImage
function resetLogo() {
  logoPreview.src = "";
  logoPreview.style.display = "none";
  logoUploader.value = "";
  resetLogoButton.style.display = "none";
}
// Extract specific image with respect to choosen color -> simulate loadind effect -> Displaying Umbrella preview
function updateCustomizer(colorName) {
  const selectedColor = umbrellaColors.find((color) => color.name == colorName);
  if (!selectedColor) return;

  const newImagePath = `${image_base_path}${colorName}.png`;

  umbrellaImage.classList.add("hidden");
  logoPreview.classList.add("hidden");

  loaderContainer.classList.remove("hidden");
  loaderIcon.classList.add("rotate");

  root.style.setProperty("--primary-color", selectedColor.themeColor);

  setTimeout(() => {
    umbrellaImage.src = newImagePath;
    umbrellaImage.alt = `Customizable ${colorName} Umbrella`;

    loaderContainer.classList.add("hidden");
    loaderIcon.classList.remove("rotate");

    umbrellaImage.classList.remove("hidden");
    logoPreview.classList.remove("hidden");
  }, LOADING_DELAY_MS);

  document.querySelectorAll(".swatch").forEach((swatch) => {
    swatch.classList.remove("selected");
    if (swatch.dataset.color === colorName) {
      swatch.classList.add("selected");
    }
  });
}

// generating buttons from initial colors -> Displaying buttons
function initcolorSwatches() {
  umbrellaColors.forEach((color) => {
    const swatch = document.createElement("button");
    swatch.classList.add("swatch");
    swatch.dataset.color = color.name;
    swatch.style.backgroundColor = color.colorCode;
    swatch.setAttribute("aria-label", `${color.name} umbrella color`);
    // choose color and display umbrella preview
    swatch.addEventListener("click", () => {
      //Displays the Umbrella preview
      updateCustomizer(color.name);
    });

    colorSwatchesContainer.appendChild(swatch);
  });
  updateCustomizer(default_color);
}
// main
function initialize() {
  initcolorSwatches();

  logoUploader.addEventListener("change", handleLogoUpload);
  resetLogoButton.addEventListener("click", resetLogo);
}
// execute  javascript after entire HTML is loaded
document.addEventListener("DOMContentLoaded", initialize);
