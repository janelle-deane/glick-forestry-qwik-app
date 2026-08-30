import { component$ } from "@builder.io/qwik";
import styles from "./cta.module.css";

export const CTA = component$(() => {
  return (
    <div class={["container cta", styles.button]}>
      <a class={["button", styles.button]} href="/contact/">
        Request a Consultation
      </a>
    </div>
  );
});
