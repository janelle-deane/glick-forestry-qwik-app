import { Slot, component$, useSignal, useStyles$ } from '@builder.io/qwik';

import accordionCss from './accordian.css?inline';
 
export const Accordion = component$(() => {
  useStyles$(accordionCss);
  const isOpen = useSignal(false);
  return (
    <div class="accordion">
      <div class="titleBar" onClick$={() => (isOpen.value = !isOpen.value)}>
        <Slot name="title" /> <div class="arrow">{isOpen.value ? <div class="upside-arrow">⌵</div> :'⌵'}</div>
      </div>
      {isOpen.value && <Slot name="content"/>}
    </div>
  );
});