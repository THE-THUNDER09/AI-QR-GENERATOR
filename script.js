function generateQR() {
  const link = document.getElementById("linkInput").value;
  const qrCanvas = document.getElementById("qrCode");

  if (!link) {
    alert("Please enter a valid link!");
    return;
  }

  QRCode.toCanvas(qrCanvas, link, { width: 200 }, function (error) {
    if (error) console.error(error);
    qrCanvas.style.opacity = 1; // Fade in
  });
}

function remakeQR() {
  document.getElementById("linkInput").value = "";
  const qrCanvas = document.getElementById("qrCode");
  const ctx = qrCanvas.getContext("2d");
  ctx.clearRect(0, 0, qrCanvas.width, qrCanvas.height);
  qrCanvas.style.opacity = 0;
}

function toggleMode() {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
}
