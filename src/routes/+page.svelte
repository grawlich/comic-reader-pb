<script lang="ts">
  // Utils
  import { getFileURL } from '#lib/utils/pb.js'
  import { currentLocale, defaultLocale, getAppTranslation, getRecordTranslation } from '#lib/stores/i18n.svelte.js'
  import { getRelativeDate } from '#lib/utils/i18n.js';

  // Props
  import Image from '#lib/components/Blocks/Image.svelte';

  // Props
  let {
    data
  } = $props()

  // Destructured data
  let {
    posts
  } = $derived(data)
</script>

<!-- Posts container -->
<div class="posts--container">
  <!-- Posts container heading -->
  <h4 class="posts--heading">{getAppTranslation("posts_heading")}</h4>
  
  <!-- Post list -->
  <div class="post--list">
    {#each posts as item}
      <!-- Post link -->
      <a href={item?.slug} class="post--list-item">
        <!-- Post cover -->
        <Image
          src={getFileURL("comics", item?.id, item?.cover)}
          alt="{getRecordTranslation(item, "title")} cover"
          class="post--cover"
        />

        <!-- Post info -->
        <div class="post--info-container">
          <p class="post--type line-clamp-2 md:truncate" title={getRecordTranslation(item?.type, "title")}>{getRecordTranslation(item?.type, "title")}</p>
          <h6 class="post--heading line-clamp-2 md:truncate" title={getRecordTranslation(item, "title")}>{getRecordTranslation(item, "title")}</h6>
          <p class="post--brief line-clamp-2 md:truncate" title={getRecordTranslation(item, "brief")}>{getRecordTranslation(item, "brief")}</p>
        </div>

        <!-- Post date -->
        <div class="post--date">
          <i class="ph-bold ph-calendar-blank" title={getAppTranslation("date_published") + ": " + getRelativeDate(item?.date_published, currentLocale?.current || defaultLocale?.current)}></i>
        </div>
      </a>
    {/each}
  </div>
</div>

<style>
  .posts--container {
    width: 100%;
    max-width: var(--container-xl);
    margin-inline: auto;
    display: flex;
    flex-direction: column;
  }
  
  .posts--heading {
    padding: calc(var(--spacing) * 2);
    text-decoration: underline;
  }

  .post--list {
    padding: calc(var(--spacing) * 2);
    display: grid;
    grid-template-columns: repeat(1, minmax(0, 1fr));
    gap: calc(var(--spacing) * 2);
    border-width: 1px;
    border-radius: var(--radius-xl);
  }
  
  .post--list-item {
    width: 100%;
    background: light-dark(var(--color-neutral-100), var(--color-neutral-900));
    display: grid;
    grid-template-columns: max-content 1fr min-content;
    overflow: hidden;
    border-radius: var(--radius-md);
    border-width: 1px;
  }
  .post--list-item:hover {
    background: light-dark(var(--color-sky-200), var(--color-sky-800));
    border-color: var(--color-sky-500);
  }
  
  :global(.post--cover) {
    width: 6rem;
    aspect-ratio: 4/5;
  }
  
  .post--info-container {
    width: 100%;
    padding: calc(var(--spacing) * 2) calc(var(--spacing) * 3);
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .post--type {
    color: light-dark(var(--color-sky-700), var(--color-sky-300));
    font-size: var(--text-xs);
    font-weight: var(--font-weight-medium);
    line-height: var(--leading-tight);
  }

  .post--brief {
    color: light-dark(var(--color-neutral-700), var(--color-neutral-300));
    font-size: var(--text-sm);
    line-height: var(--leading-tight);
  }
  
  .post--date {
    padding: calc(var(--spacing) * 2);
    color: var(--color-neutral-500);
    font-size: var(--text-xl);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  @media (width >= 48rem) {
    :global(.post--cover) {
      width: 4rem;
    }
  }
</style>