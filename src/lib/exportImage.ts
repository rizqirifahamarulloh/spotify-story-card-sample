import { toPng } from "html-to-image";

export async function exportAsImage(element: HTMLElement) {
  const dataUrl = await toPng(element, {
    cacheBust: true,
    pixelRatio: 2,
  });

  const link = document.createElement("a");
  link.download = "spotify-story.png";
  link.href = dataUrl;
  link.click();
}
