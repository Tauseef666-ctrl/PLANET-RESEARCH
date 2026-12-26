import {
  Component,
  type CSSProperties,
  type ComponentProps,
  type ReactNode,
} from "react";
import { Canvas } from "@react-three/fiber";

type SafeCanvasProps = ComponentProps<typeof Canvas>;

interface BoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

class CanvasErrorBoundary extends Component<
  BoundaryProps,
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/**
 * R3F Canvas with an error boundary. Creating a WebGL context can fail on
 * devices without GPU support; fall back to an empty, layout-preserving layer
 * so the rest of the page stays usable.
 */
export function SafeCanvas({ style, className, ...props }: SafeCanvasProps) {
  const fallbackStyle: CSSProperties = {
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    background: "transparent",
    ...(style as CSSProperties),
  };

  return (
    <CanvasErrorBoundary
      fallback={
        <div aria-hidden="true" className={className} style={fallbackStyle} />
      }
    >
      <Canvas {...props} className={className} style={style} />
    </CanvasErrorBoundary>
  );
}
