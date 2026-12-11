import zoomableImage from "@grucloud/bau-ui/zoomableImage";
import { Context } from "@grucloud/bau-ui/context";

// A chart of 1600 x 1000 px, its labels too small to read at fit
const drawChart = () => {
  const canvas = document.createElement("canvas");
  canvas.width = 1600;
  canvas.height = 1000;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, 1600, 1000);
  ctx.strokeStyle = "#e4e4e7";
  for (let x = 0; x <= 1600; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 1000);
    ctx.stroke();
  }
  for (let y = 0; y <= 1000; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1600, y);
    ctx.stroke();
  }
  ctx.strokeStyle = "#2563eb";
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let x = 0; x <= 1600; x += 8) {
    const y = 500 - 300 * Math.sin(x / 160) * Math.exp(-x / 2000);
    x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  }
  ctx.stroke();
  ctx.fillStyle = "#18181b";
  ctx.font = "11px sans-serif";
  for (let x = 80; x < 1600; x += 160) {
    const y = 500 - 300 * Math.sin(x / 160) * Math.exp(-x / 2000);
    ctx.fillText(`t=${x} y=${Math.round(y)}`, x + 6, y - 6);
  }
  return canvas.toDataURL();
};

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;

  const { ZoomableImage } = zoomableImage(context);
  const src = drawChart();

  const Example = () =>
    section(
      ZoomableImage({
        src,
        alt: "Damped wave chart",
        style: "height: 24rem; max-width: 40rem",
      })
    );

  return { Example };
};
