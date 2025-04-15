import { component$ } from "@builder.io/qwik";
import { GlickLogo } from "../icons/glicklogo";
import styles from "./header.module.css";

export default component$(() => {
  return (
    <header class={styles.header}>
      <div class={["container", styles.wrapper]}>
        <div class={styles.logo}>
          <a href="/" title="home">
            <GlickLogo/>
            <span>Glick Forestry</span>
          </a>
        </div>
        <ul>
          <li>
            <a
              href="/services/"
            >
              Services
            </a>
          </li>
          <li>
            <a
              href="/about/"
            >
              About
            </a>
          </li>
          <li>
            <a
              href="/contact/"
            >
              Contact
            </a>
          </li>
        </ul>
      </div>
      <div class={["container container-purple"]}></div>
    </header>
  );
});
