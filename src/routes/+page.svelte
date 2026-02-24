<script lang="ts">
	let keyword = "";
    type SearchItem = {
	id: number;
	title: string;
    };
    let results: SearchItem[] = [];
    let searched = false;

	async function search() {
		if (!keyword) return;
        searched = true; 
		const response = await fetch(
			`https://collectionapi.metmuseum.org/public/collection/v1/search?hasImages=true&q=${encodeURIComponent(keyword)}`
		);

		if (!response.ok) {
			throw new Error('Failed to fetch search results');
		}

		const data = await response.json();

		if (data.objectIDs && data.objectIDs.length > 0) {
	        const ids = data.objectIDs.slice(0, 10);

// Fetch first 10 objects so we can display their titles.
// Based on examples from SvelteKit documentation.

	        const items = await Promise.all(
		        ids.map(async (id: number) => {
			        const r = await fetch(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`);
			        const obj = await r.json();

			        return {
				        id,
				        title: obj.title ?? `Artwork #${id}`
			        };
		        })
	        );

	        results = items;
        } else {
	        results = [];
        }
	}
</script>

<h1 class="text-2xl font-semibold mb-4 text-center mt-5">Met Search</h1>

<div class="flex gap-2 items-center justify-center mb-5">
  <input
    class="border rounded px-3 py-2 w-full max-w-sm"
    placeholder="Type a keyword..."
    bind:value={keyword}
  />

  <button
    class="bg-blue-600 text-white rounded px-4 py-2"
    on:click={search}
  >
    Search
  </button>
</div>

{#if searched && results.length === 0}
  <p class="mt-6 text-center">No results found.</p>
{:else if results.length > 0}
  <ul class="mt-6 space-y-2 max-w-4xl mx-auto">
    {#each results as item}
      <li>
        <a class="text-blue-600 hover:underline" href="/{item.id}">
          {item.title}
        </a>
      </li>
    {/each}
  </ul>
{/if}