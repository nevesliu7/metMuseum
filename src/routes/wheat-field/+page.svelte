<script>
  export let data;
</script>

<h2>{data.title}</h2>

<p>Medium: {data.medium}</p>
<p>Dimensions: {data.dimensions}</p>
<p>Artist Name: {data.artistDisplayName}</p>
<p>Artist Bio: {data.artistDisplayBio}</p>
<p>Department: {data.department}</p>
<p>Repository: {data.repository}</p>

{#if data.isPublicDomain}
  <p>Public Domain</p>
{/if}

<img src={data.primaryImage} alt={data.title} width="400" />

<p>
  <a href={data.objectURL} target="_blank">View on The Met website</a>
</p>