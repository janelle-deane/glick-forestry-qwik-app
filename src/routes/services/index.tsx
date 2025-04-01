import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";

import Infobox from "C:/Users/Janelle/glick-forestry-qwik-app/src/components/starter/infobox/infobox";
import { TractorLogo } from "~/components/starter/icons/tractor";
import { TreesLogo } from "~/components/starter/icons/trees";

// export default component$(() => {
//     return <section class="section bright"> Services</section>;
// });


export default component$(() => {
  return (
    <>
      <div class="container container-center container-spacing-xl">
        Services
      </div>

      <div class="container container-flex">
        <Infobox>
            <div q:slot="title" class="">
                Homeowner Consulting 
            </div>
        </Infobox> 
        <div>
            <TractorLogo height={32} width={40} />
            <Infobox>
                <div q:slot="title" class="">
                    Field, Brush and Fuels Mowing
                </div>
            </Infobox>
        </div>
        <div>
            <TreesLogo height={32} width={32}/>
            <Infobox>
                <div q:slot="title" class="">
                    Tree Thinning and Trimming
                </div>
        </Infobox>
        </div>
        <Infobox>
            <div q:slot="title" class="">
                Hand Piling
            </div>
        </Infobox>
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