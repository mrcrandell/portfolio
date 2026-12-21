<script setup>
// import { onMounted } from 'vue';
import projects from '@/assets/data/portfolio.json';

/* onMounted(() => {
  console.log(projects);
}); */

</script>
<template>
  <section
    id="portfolio"
    class="page"
  >
    <div class="content">
      <header class="page-header">
        <h2 class="h1">
          Portfolio
        </h2>
        <p>
          Here are a few of the websites and apps I’ve built, from small-business
          sites to larger web projects.
        </p>
      </header>
      <div class="portfolio-grid">
        <PortfolioCard
          v-for="project in projects"
          :key="project.slug"
          :project="project"
        />
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.portfolio-grid {
  display: grid;
  grid-gap: 2rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  max-width: $max-width;
  margin: 0 auto;
  //padding: 0 30px;
  @media (min-width: $grid-lg) {
    // grid-template-columns: repeat(2, 1fr);
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}
</style>
