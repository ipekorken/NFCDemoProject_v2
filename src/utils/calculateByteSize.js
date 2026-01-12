export function calculateByteSize(str) {
  const byteSize = new Blob([str]).size;
  return byteSize;
}
