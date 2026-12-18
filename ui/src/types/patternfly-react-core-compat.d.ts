import 'react';

// @patternfly/react-core@4's compiled .d.ts files still reference these two
// pointer-capture event props, which @types/react dropped from DOMAttributes
// in newer releases. Restore them so PatternFly's prop types resolve correctly.
declare module 'react' {
  interface DOMAttributes<T> {
    onPointerEnterCapture?: React.PointerEventHandler<T> | undefined;
    onPointerLeaveCapture?: React.PointerEventHandler<T> | undefined;
  }
}
