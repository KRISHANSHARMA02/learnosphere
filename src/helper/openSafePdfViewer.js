/**
 * Safely opens a PDF URL in a new tab using DOM APIs after validating protocol.
 * Prevents DOM XSS / attribute injection from document.write() string interpolation.
 */
export function openSafePdfViewer(pdfUrl, title = "PDF Viewer") {
  if (!pdfUrl || typeof pdfUrl !== "string") return;

  let parsed;
  try {
    parsed = new URL(pdfUrl, window.location.origin);
  } catch {
    return;
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return;
  }

  const newWindow = window.open("", "_blank", "noopener,noreferrer");
  if (!newWindow) return;

  const doc = newWindow.document;
  doc.title = title;
  doc.body.style.margin = "0";
  doc.body.style.padding = "0";
  doc.body.style.overflow = "hidden";

  const iframe = doc.createElement("iframe");
  iframe.src = `${parsed.href}#toolbar=0&navpanes=0&scrollbar=0`;
  iframe.width = "100%";
  iframe.height = "100%";
  iframe.style.border = "none";
  doc.body.appendChild(iframe);
}
