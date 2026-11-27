<script>
  // Env
  import { ORIGIN } from '$app/env/public';

  // Props
  let {
    type = 'website',
    settings = {},
    post = {}
  } = $props();

  // Default
  const title = $derived(post.title ?? settings.app_name ?? '');
  const description = $derived(post.description ?? settings.app_description ?? '');
  const image = $derived(post.image ?? settings.app_banner ?? '');
  const url = $derived(post.slug ?? ORIGIN ?? '');
  const siteName = $derived(settings.siteName ?? '');
  const locale = $derived(settings.locale ?? 'en_US');
  const twitterSite = $derived(settings.twitterSite ?? '');
  const imageWidth = $derived(post.imageWidth ?? 1920);
  const imageHeight = $derived(post.imageHeight ?? 1080);
  const imageAlt = $derived(post.imageAlt ?? title);

  // Article
  const date_published = $derived(post.date_published ?? '');
  const date_updated = $derived(post.date_updated ?? '');
  const author = $derived(post.author ?? '');
  const section = $derived(post.section ?? '');
  const tags = $derived(Array.isArray(post.tags) ? post.tags : []);

  // Video
  const videoUrl = $derived(post.videoUrl ?? '');
  const videoType = $derived(post.videoType ?? 'video/mp4');
  const videoWidth = $derived(post.videoWidth ?? 1920);
  const videoHeight = $derived(post.videoHeight ?? 1080);
</script>

<!-- Added to HTML <head> element -->
<svelte:head>
  <!-- Default -->
  <meta property="og:title" content={title}>
  <meta property="og:description" content={description}>
  <meta property="og:url" content={url}>
  <meta property="og:site_name" content={siteName}>
  <meta property="og:locale" content={locale}>
  <meta property="og:type" content={type}>

  {#if image}
    <meta property="og:image" content={image}>
    <meta property="og:image:width" content={imageWidth}>
    <meta property="og:image:height" content={imageHeight}>
    <meta property="og:image:alt" content={imageAlt}>
  {/if}

  <!-- Previews that use "Twitter" format -->
  <meta name="twitter:card" content={type === 'video.other' ? 'player' : 'summary_large_image'}>
  {#if twitterSite}
    <meta name="twitter:site" content={twitterSite}>
  {/if}

  <!-- Article -->
  {#if type === 'article'}
    {#if date_published}
      <meta property="article:published_time" content={date_published}>
    {/if}
    {#if date_updated}
      <meta property="article:modified_time" content={date_updated}>
    {/if}
    {#if author}
      <meta property="article:author" content={author}>
    {/if}
    {#if section}
      <meta property="article:section" content={section}>
    {/if}
    {#each tags as tag}
      <meta property="article:tag" content={tag}>
    {/each}
    {#if post.twitterCreator}
      <meta name="twitter:creator" content={post.twitterCreator}>
    {/if}
  {/if}

  <!-- Video -->
  {#if type.startsWith('video')}
    {#if videoUrl}
      <meta property="og:video" content={videoUrl}>
      <meta property="og:video:type" content={videoType}>
      <meta property="og:video:width" content={videoWidth}>
      <meta property="og:video:height" content={videoHeight}>
      <meta property="og:video:secure_url" content={videoUrl}>
    {/if}
  {/if}
</svelte:head>   