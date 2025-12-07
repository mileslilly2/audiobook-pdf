export async function stitchAudio(chunks: Buffer[]): Promise<Buffer> {
  // TODO: replace with real ffmpeg-based stitching.
  // For now, just concatenate as a placeholder.
  return Buffer.concat(chunks);
}
