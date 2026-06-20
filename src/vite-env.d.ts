/// <reference types="vite/client" />
/// <reference types="@react-three/fiber" />

import { ThreeElements } from '@react-three/fiber'

declare module 'react-katex' {
  export const InlineMath: any;
  export const BlockMath: any;
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}
