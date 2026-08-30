import { component$ } from "@builder.io/qwik";
import styles from "./footer.module.css";

export default component$(() => {
  return (
    <footer>
      <div class="container">
        <p>Glick Forestry- Serving the Columbia River Gorge & Central Oregon</p>
        <div class="links container">
          <a href="/services/">Services</a>
          <a href="/about/">About</a>
          <a href="/contact/">Contact Us</a>
        </div>
        <div>
          <span>Made with ♡ by Janelle </span>
          <span class={styles.spacer}> | </span>
          <span>Contact us @ </span>
          <a href="mailto:glickforestry@gmail.com">glickforestry@gmail.com</a>
        </div>
      </div>
    </footer>
  );
});
