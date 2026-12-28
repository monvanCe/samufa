declare namespace AppShared {
  interface Stepper {
    advance(frameSeconds: number, onStep: (dt: number) => void): number;
  }
}
