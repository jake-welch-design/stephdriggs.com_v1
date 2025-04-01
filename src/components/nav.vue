<template>
  <nav>
    <ul>
      <li v-for="item in items" :key="item.text">
        <nuxt-link :to="item.link">{{ item.text }}</nuxt-link>
      </li>
    </ul>
  </nav>
</template>

<script>
  export default {
    name: 'Nav',
    data() {
      return {
        items: [
          { text: 'Home', link: '/' },
          { text: 'About', link: '/about' },
          { text: 'Projects', link: '/about' },
          { text: 'Contact', link: '/contact' },
        ],
      };
    },
  };
</script>

<style scoped>
  nav {
    font-family: Arial, Helvetica, sans-serif;
    background: linear-gradient(
      45deg,
      rgb(255, 182, 65) 0%,
      rgb(255, 242, 146) 35%,
      rgba(0, 212, 255, 1) 100%
    );
    color: rgb(188, 77, 77);
    padding: 0.1rem;
    border-radius: 20px;
  }

  ul {
    list-style-type: none;
    margin-left: 20px;
    padding: 0;
  }

  li {
    display: inline;
    margin-right: 20px;
  }

  a {
    color: white;
    text-decoration: none;
  }

  a:hover {
    text-decoration: underline;
  }
</style>
