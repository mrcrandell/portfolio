<template>
  <nav
    class="navbar"
    aria-label="Main"
  >
    <ul>
      <li>
        <nuxtLink :to="{ path: '/', hash: '#portfolio' }">
          Portfolio
        </nuxtLink>
      </li>
      <li>
        <nuxtLink :to="{ path: '/', hash: '#about' }">
          About
        </nuxtLink>
      </li>
      <!-- <li>
        <nuxtLink to="/blog">
          Notes
        </nuxtLink>
      </li> -->
      <li>
        <nuxtLink :to="{ path: '/', hash: '#contact' }">
          Contact
        </nuxtLink>
      </li>
    </ul>
  </nav>
</template>

<style scoped lang="scss">
nav.navbar {
  width: 100%;
  @media (min-width: $grid-lg) {
    width: auto;
    flex: 1 0 auto;
    max-width: 500px;
  }
  ul {
    margin: 0;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-around;
    list-style: none;
    height: 100%;
    align-items: center;
    @media (min-width: $grid-lg) {
      justify-content: flex-end;
      gap: rem(75);
    }
    a,
    button {
      @extend a;
      border: 0;
      background: transparent;
      display: block;
      padding: 0.625rem 0.375rem;
      @media (min-width: $grid-md) {
        font-size: 1.25rem; // 20px
      }
    }
  }
}
</style>
