<script>
  // Utils
  import { getFileURL } from '#lib/utils/pb.js'
  import { currentLocale, defaultLocale, getAppTranslation, getRecordTranslation } from '#lib/stores/i18n.svelte.js'
  import { getRelativeDate } from '#lib/utils/i18n.js';

  // Components
  import Image from '../Blocks/Image.svelte';
  import TagList from './TagList.svelte';

  // Props
  let {
    label,
    data,
    columns = 1,
    aspect = "4/5",
    size = "md",
    collection
  } = $props();
</script>

<!-- Posts container -->
<div class="posts--container" data-size={size}>
  <!-- Posts container heading -->
  <h6 class="posts--heading">{label}</h6>
  
  <!-- Post list -->
  <div class="post--list" style="--cols: {columns}">
    {#each [...data] as item}
      <!-- Post link -->
      <a href={item?.slug} class="post--list-item">
        <!-- Post cover -->
        {#if item?.cover}
          <Image
            src={getFileURL(collection, item?.id, item?.cover)}
            alt="{getRecordTranslation(item, "title")} cover"
            class="post--cover"
            {aspect}
          />
        {:else}
          <div></div>
        {/if}

        <!-- Post info -->
        <div class="post--info-container">
          <p class="post--type line-clamp-2 md:truncate" title={getRecordTranslation(item?.type, "title")}>{getRecordTranslation(item?.type, "title")}</p>
          <p class="post--heading line-clamp-2 md:truncate" title={getRecordTranslation(item, "title") ?? getRecordTranslation(item, "name")}>{getRecordTranslation(item, "title_abbr") ?? getRecordTranslation(item, "name") ?? getRecordTranslation(item, "title")}</p>
          <p class="post--brief line-clamp-2 md:truncate" title={getRecordTranslation(item, "brief")}>{getRecordTranslation(item, "brief")}</p>
          {#if item?.genres && item?.genres?.length > 0}
            <TagList tags={item?.genres} label="title" title="brief" color="primary" />
          {/if}
        </div>

        <!-- Post date -->
        {#if item?.date_published}
        <div class="post--date">
          <i class="ph-bold ph-calendar-blank" title={getAppTranslation("date_published") + ": " + getRelativeDate(item?.date_published, currentLocale?.current || defaultLocale?.current)}></i>
        </div>
        {/if}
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
    overflow-y: auto;
  }
  
  .posts--heading {
    padding: calc(var(--spacing) * 2);
    text-decoration: underline;
  }

  .post--list {
    --cols: 1;

    padding: calc(var(--spacing) * 1);
    display: grid;
    grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
    gap: calc(var(--spacing) * 1);
    border-width: 1px;
  }
  
  .post--list-item {
    width: 100%;
    background: light-dark(var(--color-surface-100), var(--color-surface-900));
    display: grid;
    grid-template-columns: max-content auto min-content;
    overflow: hidden;
    border-width: 1px;
  }
  .post--list-item:hover {
    background: light-dark(var(--color-sky-200), var(--color-sky-800));
    border-color: var(--color-sky-500);
  }
  
  :global(.post--cover) {
    min-width: 5rem;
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

  .post--heading {
    font-weight: var(--font-weight-semibold);
  }

  .post--brief {
    color: light-dark(var(--color-surface-700), var(--color-surface-300));
    font-size: var(--text-sm);
    line-height: var(--leading-tight);
  }
  
  .post--date {
    padding: calc(var(--spacing) * 2);
    color: light-dark(var(--color-surface-700), var(--color-surface-300));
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

  [data-size="xs"] {
    &.posts--container {
      font-size: var(--text-xs);
    }

    .post--brief {
      font-size: var(--text-xs);
    }
    
    .post--date {
      font-size: var(--text-md);
    }
  }
  [data-size="sm"] {
    &.posts--container {
      font-size: var(--text-sm);
    }

    .post--brief {
      font-size: var(--text-xs);
    }
    
    .post--date {
      font-size: var(--text-lg);
    }
  }
</style>