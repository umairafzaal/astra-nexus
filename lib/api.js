// One function for every API call: GET, POST, PUT and DELETE.
export function apiRequest(url, method = "GET", body) {
  const options = { method, cache: "no-store" };

  if (body) {
    options.headers = { "Content-Type": "application/json" };
    options.body = JSON.stringify(body);
  }

  return fetch(url, options)
    .catch(() => {
      throw new Error("Cannot reach the server. Check that the website is running.");
    })
    .then((response) =>
      response.json().catch(() => {
        throw new Error("The server sent an answer that is not JSON.");
      })
    )
    .then((result) => {
      if (!result.success) {
        const error = new Error(result.message);
        error.fields = result.errors ?? {};
        throw error;
      }
      return result.data;
    });
}
