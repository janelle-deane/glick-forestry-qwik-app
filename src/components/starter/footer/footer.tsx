import { component$ } from "@builder.io/qwik";
import styles from "./footer.module.css";

export default component$(() => {
  

  return (
    <footer>
      <div class="container">
        <div class={["footer"]}>
          <span>Made with ♡ by Janelle </span>
          <span class={styles.spacer}> | </span>
          <span>Contact us @  </span><a href="mailto:glickforestry@gmail.com">glickforestry@gmail.com</a>
        </div>
      </div>
    </footer>
  );
});
