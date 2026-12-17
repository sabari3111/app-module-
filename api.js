const API_URL = "https://jsonplaceholder.typicode.com/posts";

export async function fetchPosts() {
  const response = await fetch(`${API_URL}?_limit=12`);
  if (!response.ok) throw new Error("Could not load records. Please try again.");
  return response.json();
}

// JSONPlaceholder accepts demo POST requests but does not permanently save them.
export async function createPost(post) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=UTF-8" },
    body: JSON.stringify(post)
  });
  if (!response.ok) throw new Error("Could not submit the record.");
  return response.json();
}
