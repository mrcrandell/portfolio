<script lang="ts" setup>
import { format, parseISO } from 'date-fns';
definePageMeta({
  key: route => route.path,
});

const route = useRoute();
const { data: post, error } = await useAsyncData(`development-note:${route.path}`, () =>
  queryCollection('blog').path(route.path).first()
);

if (error.value) {
  throw createError({ ...error.value, fatal: true });
}

if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Development note not found', fatal: true });
}
const formattedDate = computed(() =>
  post.value?.date ? format(parseISO(post.value.date), 'MMMM d, yyyy') : ''
);
const datetime = computed(() =>
  post.value?.date ? format(parseISO(post.value.date), 'yyyy-MM-dd') : ''
);

const postTitle = computed(() => {
  return `${post.value?.title} | Matt Crandell`;
});

// Set dynamic post metadata
useHead(() => ({
  title: postTitle.value,
  meta: [
    {
      name: 'description',
      content: post.value?.description || '',
    },
  ],
}));
</script>

<template>
  <article class="blog-post-container">
    <header class="post-masthead">
      <div class="featured-img">
        <img
          v-if="post?.image"
          loading="lazy"
          class="img-fluid"
          :src="post.image"
          alt=""
        >
      </div>
      <div class="post-header">
        <NuxtLink
          class="notes-archive-link"
          to="/blog"
        >
          Development Notes
        </NuxtLink>
        <h1 class="entry-title">
          {{ post?.title }}
        </h1>
        <div class="entry-meta">
          <div v-if="post?.category">
            {{ post.category }}
          </div>
          <time
            v-if="datetime"
            class="updated"
            :datetime="datetime"
          >
            {{ formattedDate }}
          </time>
        </div>
      </div>
    </header>

    <ContentRenderer
      v-if="post"
      :value="post"
      class="post-content"
    />
  </article>
</template>

<style lang="scss" scoped>
.post-masthead {
  @media (max-width: ($grid-lg - 1px)) {
    padding-top: $nav-height-sm + 1rem;
  }
}

.notes-archive-link {
  display: inline-block;
  margin-bottom: 0.75rem;
  text-decoration: underline;
}
</style>
