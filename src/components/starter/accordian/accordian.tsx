import { Slot, component$, useSignal, useStyles$ } from '@builder.io/qwik';

import accordionCss from './accordian.css?inline';
 
export const Accordion = component$(() => {
  useStyles$(accordionCss);
  const isOpen = useSignal(false);
  return (
    <div class="container container-center">
      <div class="titleBar" onClick$={() => (isOpen.value = !isOpen.value)}>
        <Slot name="title" /> {isOpen.value ? '▼' : '▶︎'}
      </div>
      {isOpen.value && <Slot name="content"/>}
    </div>
  );
});