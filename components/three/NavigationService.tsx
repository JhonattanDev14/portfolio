import { NavigationController } from "./NavigationController";
import { NavigationHistory } from "./NavigationHistory";

class NavigationService {
  private controller: NavigationController | null = null;
  private history: NavigationHistory | null = null;
  private menu: string | undefined;
  private listeners = new Set<(menu?: string) => void>();
  private activeSection: string | undefined;
  private sectionListeners = new Set<(sectionId?: string) => void>();
  private selectedContentId: string | undefined;
  private selectionListeners = new Set<(contentId?: string) => void>();
  private closeSelectionHandler: (() => void) | null = null;

  initialize(
    controller: NavigationController,
    history: NavigationHistory
  ) {
    this.controller = controller;
    this.history = history;
  }

  navigateTo(id: string) {
    if (!this.controller || !this.history) {
      console.warn(
        "NavigationService todavía no está inicializado"
      );

      return;
    }

    const canNavigate =
      this.controller.canNavigate(id);

    if (!canNavigate) return;

    const navigated =
      this.controller.navigateTo(id);

    if (!navigated) return;

    this.history.push(id);
  }

  goBack() {
    if (!this.controller || !this.history) {
      console.warn(
        "NavigationService todavía no está inicializado"
      );

      return;
    }

    this.controller.goBack();
  }

  canGoBack() {
    return this.controller?.canGoBack() ?? false;
  }

  goHome() {
    if (!this.controller || !this.history) {
      console.warn(
        "NavigationService todavía no está inicializado"
      );

      return;
    }

    // 
    this.controller.goHome();
  }

  subscribe(listener: (menu?: string) => void) {
    this.listeners.add(listener);
    listener(this.menu);

    return () => {
      this.listeners.delete(listener);
    };
  }

  setMenu(menu?: string) {
    this.menu = menu;

    this.listeners.forEach((listener) => {
      listener(menu);
    });
  }

  subscribeToSection(listener: (sectionId?: string) => void) {
    this.sectionListeners.add(listener);
    listener(this.activeSection);

    return () => {
      this.sectionListeners.delete(listener);
    };
  }

  subscribeToSelection(listener: (contentId?: string) => void) {
    this.selectionListeners.add(listener);
    listener(this.selectedContentId);

    return () => {
      this.selectionListeners.delete(listener);
    };
  }

  selectContent(contentId: string) {
    this.selectedContentId = contentId;
    this.selectionListeners.forEach((listener) => listener(contentId));
  }

  clearSelectedContent() {
    this.selectedContentId = undefined;
    this.selectionListeners.forEach((listener) => listener(undefined));
  }

  registerSelectionCloseHandler(handler: (() => void) | null) {
    this.closeSelectionHandler = handler;
  }

  requestSelectionClose() {
    this.closeSelectionHandler?.();
  }

  setActiveSection(sectionId?: string) {
    this.activeSection = sectionId;

    this.sectionListeners.forEach((listener) => {
      listener(sectionId);
    });
  }
}

export const navigationService =
  new NavigationService();
