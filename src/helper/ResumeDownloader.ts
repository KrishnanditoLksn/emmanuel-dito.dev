export function resumeDownloader(
  fileName?: string | unknown,
  downloadName = "resume_full_stack_emmanuel_dito.pdf",
  updatedAt?: string
) {
  const resolvedFile =
    typeof fileName === "string" && fileName.trim()
      ? fileName.replace(/^\/+/, "")
      : "resume_full_stack_emmanuel_dito.pdf";
  const query = updatedAt ? `?v=${encodeURIComponent(updatedAt)}` : "";
  const pdfUrl = `/${resolvedFile}${query}`;

  const link = document.createElement("a");
  link.href = pdfUrl;
  link.download = downloadName || resolvedFile;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
