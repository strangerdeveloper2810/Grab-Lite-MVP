// Global type declarations for Module Federation
declare global {
  interface Window {
    __REACT_ROOT_MOUNTED__?: boolean;
  }

  interface HTMLElement {
    _reactRootContainer?: any;
  }
}

export {};
