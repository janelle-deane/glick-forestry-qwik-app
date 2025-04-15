import { component$, useStyles$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import homeCss from './home.css?inline'
import HeroImg from '~/media/Hero.jpg?jsx';

// import Infobox from "../components/starter/infobox/infobox";

export default component$(() => {
  useStyles$(homeCss);
  return (
    <>
      
      <div >
        <div class="image-wrapper">
          <HeroImg/>
        </div>
      </div>

      {/* <div class="container">
        <Infobox>
          <div q:slot="title">
            Services
          </div>
          <>
          </>
        </Infobox>

        <div>
          <Infobox>
            <div q:slot="title">
              Past Work
            </div>
  
          </Infobox>

        </div>
      </div> */}
    </>
  );
});

export const head: DocumentHead = {
  title: "Glick Forestry",
  meta: [
    {
      name: "description",
      content: "Glick forestry intro page",
    },
  ],
};
