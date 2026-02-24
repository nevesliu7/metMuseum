export async function load({ fetch, params }) {
	const response = await fetch(
		`https://collectionapi.metmuseum.org/public/collection/v1/objects/${params.objectID}`
	);

	if (!response.ok) {
		throw new Error('Failed to fetch data');
	}

	const data = await response.json();
	return data;
}