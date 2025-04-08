import { component$, useStyles$ } from "@builder.io/qwik";
import CoolTreeImage from '~/media/IMG_6284.jpg?jsx'
import contactCss from './contact.css?inline'

export default component$(() => {
    useStyles$(contactCss);
    return <section class="section bright">
            <div class="image-wrapper">
              <CoolTreeImage/> 
              <h3 class="container container-center hero-text">
                Contact Us
              </h3>
            </div>
            <div class="container container-center">
                <a href="mailto:glickforestry@gmail.com">glickforestry@gmail.com</a>
            </div>
        </section>;
});