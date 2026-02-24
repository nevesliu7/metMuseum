export async function load({ fetch }) {
  const response = await fetch(
    "https://collectionapi.metmuseum.org/public/collection/v1/objects/436535"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch data");
  }

  const data = await response.json();
  return data;
}