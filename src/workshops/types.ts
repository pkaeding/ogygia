import type { App } from '../ui/app';
export interface Workshop {
  id: string; title: string; hook: string;
  /** Fills the panel. May use the globe. Returns a clean-up. */
  open: (panel: HTMLElement, app: App) => void | (() => void) | Promise<void | (() => void)>;
  /** Wants the globe behind it. */ globe?: boolean;
}
