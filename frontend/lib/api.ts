export async function callBackendProcess(formData: FormData) {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
  if (!baseUrl) {
    throw new Error("NEXT_PUBLIC_API_BASE_URL is not set");
  }
  return fetch(baseUrl + "/process", {
    method: "POST",
    body: formData,
  });
}
