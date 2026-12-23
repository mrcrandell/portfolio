<script setup>
definePageMeta({
  title: 'Development Notes | Matt Crandell',
  description: 'Notes from projects Matt Crandell has worked on, including web development, APIs and hosting.'
});

const { data: posts } = await useAsyncData('development-notes', () =>
  queryCollection('blog')
    .select('path', 'title', 'category', 'date', 'image')
    .order('date', 'DESC')
    .all()
)
</script>
<template>
  <div class="blog-index-container">
    <header class="page-header">
      <h1>Development Notes</h1>
      <p>Notes on things I’ve built and what I learned along the way.</p>
    </header>
    <div class="post-grid">
      <PostCard
        v-for="post in posts"
        :key="post.path"
        :post="post"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.blog-index-container {
  padding: ($nav-height-sm + 2rem) 1rem 2rem;

  @media (min-width: $grid-sm) {
    padding-inline: 2rem;
  }

  @media (min-width: $grid-lg) {
    padding-top: $nav-height + 3rem;
  }

  .page-header {
    max-width: $max-width;
    margin-inline: auto;

    h1 {
      font-size: clamp(2rem, 6vw, $h1-font-size);
    }
  }
}
.post-grid {
  display: grid;
  grid-gap: 2rem;
  grid-template-columns: minmax(0, 1fr);
  max-width: $max-width;
  margin: 0 auto;

  @media (min-width: $grid-sm) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: $grid-lg) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}
</style>
