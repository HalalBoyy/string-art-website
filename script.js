// === Visualizer Logic ===
document.addEventListener("DOMContentLoaded", () => {
  const drawBtn = document.getElementById("drawBtn");
  if (!drawBtn) return; // only run on visualizer page

  drawBtn.addEventListener("click", () => {
    const input = document.getElementById("sequenceInput").value.trim();
    if (!input) return alert("Please enter or upload your sequence first!");

    const canvas = document.getElementById("artCanvas");
    const ctx = canvas.getContext("2d");
    const nails = 282; // number of nails
    const radius = canvas.width / 2 - 20;
    const center = canvas.width / 2;

    // Parse pairs like "0 → 57" or "0,57"
    const pairs = input.split(/\n|,/).map(x => x.trim()).filter(x => x);

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 0.5;

    const angleStep = (2 * Math.PI) / nails;
    const positions = Array.from({ length: nails }, (_, i) => ({
      x: center + radius * Math.cos(angleStep * i - Math.PI / 2),
      y: center + radius * Math.sin(angleStep * i - Math.PI / 2)
    }));

    ctx.beginPath();
    for (let i = 0; i < pairs.length - 1; i++) {
      const a = parseInt(pairs[i]);
      const b = parseInt(pairs[i + 1]);
      if (isNaN(a) || isNaN(b)) continue;
      ctx.moveTo(positions[a].x, positions[a].y);
      ctx.lineTo(positions[b].x, positions[b].y);
    }
    ctx.stroke();
  });
});
