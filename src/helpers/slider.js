import * as THREE from "three";

let activeColor = null;

export const sliderTargets = { h: 180, s: 180, v: 180 };

export function initSlider(currColor) {
  activeColor = currColor;
  const propertiesContainer = document.querySelector("#properties");

  const colorPickerHTML = `
      <div class="colorPicker">
        <div class="colorRect"></div>
        <div class="sliders">
          <div class="slider">
            <input
              id="hue"
              class="sliderDisplay"
              type="range"
              min="0"
              max="255"
              step="any"
              value="180"
            />
            <label for="hue"> <p class="colorVal" id="hueVal">180</p></label>
          </div>
          <div class="slider">
            <input
              id="saturation"
              class="sliderDisplay"
              type="range"
              min="0"
              max="255"
              step="any"
              value="180"
            />
            <label for="saturation">
              <p class="colorVal" id="saturationVal">180</p></label
            >
          </div>
          <div class="slider">
            <input
              id="value"
              class="sliderDisplay"
              type="range"
              min="0"
              max="255"
              step="any"
              value="180"
            />
            <label for="value">
              <p class="colorVal" id="valueVal">180</p></label
            >
          </div>
        </div>
      </div>`;
  if (!document.querySelector(".colorPicker")) {
    propertiesContainer.insertAdjacentHTML("beforeend", colorPickerHTML);

    document.getElementById("hue").addEventListener("input", handleColors);
    document
      .getElementById("saturation")
      .addEventListener("input", handleColors);
    document.getElementById("value").addEventListener("input", handleColors);
  }

  const hsl = {};
  activeColor.getHSL(hsl, THREE.SRGBColorSpace);
  const vInit = hsl.l + hsl.s * Math.min(hsl.l, 1 - hsl.l);
  const sInit = vInit === 0 ? 0 : 2 * (1 - hsl.l / vInit);

  sliderTargets.h = Math.round(hsl.h * 255);
  sliderTargets.s = Math.round(sInit * 255);
  sliderTargets.v = Math.round(vInit * 255);

  updateUI();
}

function handleColors() {
  const hue = document.getElementById("hue");
  const saturation = document.getElementById("saturation");
  const value = document.getElementById("value");

  sliderTargets.h = Number(hue.value);
  sliderTargets.s = Number(saturation.value);
  sliderTargets.v = Number(value.value);

  const h = sliderTargets.h / 255;
  const s = sliderTargets.s / 255;
  const v = sliderTargets.v / 255;

  const l = v * (1 - s / 2);
  const sHsl = l === 0 || l === 1 ? 0 : (v - l) / Math.min(l, 1 - l);

  activeColor.setHSL(h, sHsl, l, THREE.SRGBColorSpace);
  updateUI();
}

export function updateUI() {
  const hue = document.getElementById("hue");
  const saturation = document.getElementById("saturation");
  const value = document.getElementById("value");
  const colorRect = document.querySelector(".colorRect");

  document.getElementById("hueVal").textContent = Math.round(hue.value);
  document.getElementById("saturationVal").textContent = Math.round(
    saturation.value,
  );
  document.getElementById("valueVal").textContent = Math.round(value.value);

  const h = hue.value / 255;
  const s = saturation.value / 255;
  const v = value.value / 255;

  const l = v * (1 - s / 2);
  const sHsl = l === 0 || l === 1 ? 0 : (v - l) / Math.min(l, 1 - l);

  const color = new THREE.Color().setHSL(h, sHsl, l);
  colorRect.style.backgroundColor = color.getStyle();

  const minSat = new THREE.Color().setHSL(h, 0, l).getStyle();
  const maxSat = new THREE.Color().setHSL(h, 1, l).getStyle();
  const minVal = new THREE.Color().setHSL(h, sHsl, 1).getStyle();
  const midVal = new THREE.Color().setHSL(h, sHsl, 0.5).getStyle();
  const maxVal = new THREE.Color().setHSL(h, sHsl, 0).getStyle();

  saturation.style.background = `linear-gradient(90deg, ${minSat}, ${maxSat})`;
  value.style.background = `linear-gradient(-90deg, ${minVal} 0%, ${midVal} 50%, ${maxVal} 100%)`;

  hue.style.setProperty(
    "--thumb-color",
    new THREE.Color().setHSL(h, 1, 0.5).getStyle(),
  );
  saturation.style.setProperty("--thumb-color", color.getStyle());
  value.style.setProperty("--thumb-color", color.getStyle());
}
