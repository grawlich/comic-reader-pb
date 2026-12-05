<script lang="ts">
  // Components
  import Hero from '#lib/components/Blocks/Hero.svelte';
  import Section from '#lib/components/Blocks/Section.svelte';
  import PostList from '#lib/components/Testing/PostList.svelte';
  import TagList from '#lib/components/Testing/TagList.svelte';

  // Props
  let {
    data
  } = $props()

  // Destructured data
  let {
    genres,
    comics_series,
    comics_volumes,
    comics_chapters,
    comics,
    comics_types,
    comics_tags,
  } = $derived(data)
</script>

<div class="post-preview--container">
  <Hero
    {data}
    heading="Hello!"
    subtitle="Dingos!"
  />

  <!-- Comics series container -->
  <PostList data={genres} label="Genres" collection="genres" columns={3} size="xs" />

  <!-- Comics series container -->
  <PostList data={comics_series} label="Comics Series" collection="comics_series" />

  <!-- Comics volumes container -->
  <PostList data={comics_volumes} label="Comics Volumes" collection="comics_volumes" />

  <!-- Comics chapters container -->
  <PostList data={comics_chapters} label="Comics Chapters" collection="comics_chapters" />

  <!-- Comics -->
  <PostList data={comics} label="Comics" collection="comics" aspect="1" />

  <!-- Comics Types -->
  <PostList data={comics_types} label="Comics Types" collection="comics_types" columns={3} size="xs" />

  <!-- Comics Tags -->
  <Section wrapperWidth="var(--container-xl)">
    <h6>Tags</h6>
    <TagList tags={comics_tags || []} label="title" title="brief" />
  </Section>
</div>

<style>
  .post-preview--container {
    width: 100%;
    height: 100%;
    overflow-y: auto;
  }
</style>