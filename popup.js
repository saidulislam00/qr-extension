const input = document.getElementById("inputText");
const generateBtn = document.getElementById("generateBtn");
const downloadBtn = document.getElementById("downloadBtn");
const qrContainer = document.getElementById("qrcode");

generateBtn.addEventListener("click", function () {
    const text = input.value.trim();

    if (!text) {
        return;
    }

    qrContainer.innerHTML = "";

    new QRCode(qrContainer, {
        text: text,
        width: 200,
        height: 200,
        colorDark: "#0B0F19",
        colorLight: "#FFFFFF"
    });

    downloadBtn.disabled = false;
});

downloadBtn.addEventListener("click", function () {
    const canvas = qrContainer.querySelector("canvas");
    const img = qrContainer.querySelector("img");

    let dataURL = null;

    if (canvas) {
        dataURL = canvas.toDataURL("image/png");
    } else if (img) {
        dataURL = img.src;
    }

    if (!dataURL) {
        return;
    }

    const link = document.createElement("a");
    link.href = dataURL;
    link.download = "qr-code.png";
    link.click();
});

window.addEventListener("DOMContentLoaded", () => {
    input.focus();
});