import pdfParse from "pdf-parse";

export async function extractPDFText(buf: Buffer): Promise<string> {
  // Simple implementation using pdf-parse
  const data = await pdfParse(buf);
  return data.text || "";
}
