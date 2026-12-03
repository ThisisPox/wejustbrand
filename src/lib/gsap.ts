import gsapModule from 'gsap';
import { ScrollTrigger as ScrollTriggerModule } from 'gsap/ScrollTrigger';
import { Draggable as DraggableModule } from 'gsap/Draggable';
import { InertiaPlugin as InertiaPluginModule } from 'gsap/InertiaPlugin';

declare global {
  interface Window {
    gsap?: typeof gsapModule;
    ScrollTrigger?: typeof ScrollTriggerModule;
    Draggable?: typeof DraggableModule;
    InertiaPlugin?: typeof InertiaPluginModule;
  }
}

const hasWindow = typeof window !== 'undefined';

export const gsapInstance: typeof gsapModule =
  hasWindow && window.gsap ? window.gsap : gsapModule;

export const ScrollTrigger: typeof ScrollTriggerModule =
  hasWindow && window.ScrollTrigger ? window.ScrollTrigger : ScrollTriggerModule;

export const Draggable: typeof DraggableModule =
  hasWindow && window.Draggable ? window.Draggable : DraggableModule;

export const InertiaPlugin: typeof InertiaPluginModule =
  hasWindow && window.InertiaPlugin ? window.InertiaPlugin : InertiaPluginModule;

gsapInstance.registerPlugin(ScrollTrigger, Draggable, InertiaPlugin);
ScrollTrigger.config({ ignoreMobileResize: true });

export default gsapInstance;
