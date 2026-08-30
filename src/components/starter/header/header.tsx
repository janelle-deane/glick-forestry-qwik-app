import { component$ } from "@builder.io/qwik";
import { GlickLogo } from "../icons/glicklogo";
import styles from "./header.module.css";

export default component$(() => {
  return (
    <header class={styles.header}>
      <div class={["container", styles.wrapper]}>
        <div>
          <a class={["logo"]} href="/" title="home">
            <GlickLogo />
          </a>
          <div class={styles.logo}>
            <a href="/" title="home">
              <span>Glick Forestry</span>
              <p>Professional Forest & Land Management</p>
              <p>Serving Columbia River Gorge & Central Oregon</p>
            </a>
          </div>
        </div>
        <div>
          <ul>
            <li>
              <a href="/services/">Services</a>
            </li>
            <li>
              <a href="/about/">About</a>
            </li>
            <a class={["button", styles.button]} href="/contact/">
              Request a Consultation
            </a>
          </ul>
        </div>
      </div>
      <div class={["container container-purple"]}></div>
    </header>
  );
});
