declare namespace Keyboard {
  type Target = Pick<Window, "addEventListener" | "removeEventListener" | "dispatchEvent">;
}
