const form = document.getElementById("qr-form");
const dataInput = document.getElementById("data-input");
const foregroundInput = document.getElementById("color-foreground");
const backgroundInput = document.getElementById("color-background");
const dotsSelect = document.getElementById("dots-style");
const cornersSelect = document.getElementById("corners-style");
const imageInput = document.getElementById("center-image");
const imageSizeInput = document.getElementById("center-image-size");
const marginInput = document.getElementById("margin");
const errorCorrectionSelect = document.getElementById("error-correction");
const downloadButton = document.getElementById("download-btn");
const previewContainer = document.getElementById("qr-preview");
const hint = document.querySelector(".hint");

const defaultUrl = "https://example.com";
dataInput.value = defaultUrl;

const state = {
  data: defaultUrl,
  colorForeground: foregroundInput.value,
  colorBackground: backgroundInput.value,
  dotsStyle: dotsSelect.value,
  cornersStyle: cornersSelect.value,
  margin: Number(marginInput.value),
  imageSize: Number(imageSizeInput.value) / 100,
  imageDataUrl: null,
  errorCorrection: errorCorrectionSelect.value,
};

const qrCode = new QRCodeStyling({
  width: 320,
  height: 320,
  data: state.data,
  margin: state.margin,
  image: state.imageDataUrl ?? undefined,
  qrOptions: {
    errorCorrectionLevel: state.errorCorrection,
  },
  dotsOptions: {
    color: state.colorForeground,
    type: state.dotsStyle,
  },
  cornersSquareOptions: {
    type: "square",
    color: state.colorForeground,
  },
  cornersDotOptions: {
    type: "square",
    color: state.colorForeground,
  },
  backgroundOptions: {
    color: state.colorBackground,
  },
  imageOptions: {
    crossOrigin: "anonymous",
    imageSize: state.imageSize,
    margin: 6,
    hideBackgroundDots: false,
  },
});

qrCode.append(previewContainer);

const updateCornerOptions = (cornerStyle, color) => {
  if (cornerStyle === "dot") {
    return {
      cornersSquareOptions: { type: "square", color },
      cornersDotOptions: { type: "dot", color },
    };
  }

  return {
    cornersSquareOptions: { type: cornerStyle, color },
    cornersDotOptions: { type: "square", color },
  };
};

const syncQrCode = () => {
  const cornerOptions = updateCornerOptions(state.cornersStyle, state.colorForeground);

  qrCode.update({
    data: state.data,
    margin: state.margin,
    backgroundOptions: {
      color: state.colorBackground,
    },
    qrOptions: {
      errorCorrectionLevel: state.errorCorrection,
    },
    dotsOptions: {
      color: state.colorForeground,
      type: state.dotsStyle,
    },
    ...cornerOptions,
    imageOptions: {
      crossOrigin: "anonymous",
      imageSize: state.imageSize,
      margin: 6,
      hideBackgroundDots: false,
    },
    image: state.imageDataUrl ?? undefined,
  });
};

const applyDataValue = (value) => {
  state.data = value;
  syncQrCode();
  if (hint) {
    hint.textContent =
      "Your QR code is ready. Tweak the options or download the PNG file.";
  }
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = dataInput.value.trim();
  if (!value) {
    dataInput.focus();
    return;
  }
  applyDataValue(value);
});

foregroundInput.addEventListener("input", () => {
  state.colorForeground = foregroundInput.value;
  syncQrCode();
});

backgroundInput.addEventListener("input", () => {
  state.colorBackground = backgroundInput.value;
  syncQrCode();
});

dotsSelect.addEventListener("change", () => {
  state.dotsStyle = dotsSelect.value;
  syncQrCode();
});

cornersSelect.addEventListener("change", () => {
  state.cornersStyle = cornersSelect.value;
  syncQrCode();
});

marginInput.addEventListener("input", () => {
  state.margin = Number(marginInput.value);
  syncQrCode();
});

errorCorrectionSelect.addEventListener("change", () => {
  state.errorCorrection = errorCorrectionSelect.value;
  syncQrCode();
});

imageSizeInput.addEventListener("input", () => {
  state.imageSize = Number(imageSizeInput.value) / 100;
  syncQrCode();
});

imageInput.addEventListener("change", () => {
  const [file] = imageInput.files;
  if (!file) {
    state.imageDataUrl = null;
    syncQrCode();
    return;
  }

  const reader = new FileReader();
  reader.onload = (loadEvent) => {
    state.imageDataUrl = loadEvent.target?.result;
    syncQrCode();
  };
  reader.readAsDataURL(file);
});

downloadButton.addEventListener("click", () => {
  qrCode.download({ name: "qr-code", extension: "png" });
});

// Show the default QR code on load so users see immediate feedback.
syncQrCode();
