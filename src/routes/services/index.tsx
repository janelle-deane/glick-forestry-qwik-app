import { component$, useStyles$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";

import { Accordion } from "~/components/starter/accordian/accordian";
import { TractorLogo } from "~/components/starter/icons/tractor";
import { TreesLogo } from "~/components/starter/icons/trees";
import { DocumentLogo } from "~/components/starter/icons/document";
import { PileLogo } from "~/components/starter/icons/pile";
import servicesCss from './services.css?inline'


export default component$(() => {
  useStyles$(servicesCss);
  return (
    <>
      <h3 class="container container-center container-spacing-xl">
        Services
      </h3>

      <div class="container container-flex container-center">
        <Accordion>
          <div q:slot="title">
            <DocumentLogo height={32} width={32} />
            <span class="">Homeowner Consulting</span>
          </div>
          <p q:slot="content"class="container container-center">test test test test test test test</p>
        </Accordion>

        <Accordion>
          <div q:slot="title">
           <TractorLogo height={32} width={40} />
            <span class=""> Field, Brush and Fuels Mowing</span>
          </div>
          <p q:slot="content" class="container container-center">test test test test test test test</p>
        </Accordion>        

        <Accordion>
          <div q:slot="title">
            <TreesLogo height={32} width={32} />
            <span class="">Tree Thinning and Trimming</span>
          </div>
          <p q:slot="content" class="container container-center">test test test test test test test</p>
        </Accordion> 

        <Accordion>
          <div q:slot="title">
            <PileLogo height={32} width={32} />
            <span class="">Hand Piling</span>
          </div>
          <p q:slot="content" class="container container-center">test test test test test test test</p>
        </Accordion> 
      </div>
    </>
  );
});

export const head: DocumentHead = {
  title: "Glick Forestry",
  meta: [
    {
      name: "description",
      content: "Glick forestry Services page",
    },
  ],
};