import { describe, expect, it, vi, afterEach } from "vitest";
import { createCentralState } from "@app-shared/central-state";
import { attachFightKeyboard } from "./fight-keyboard";

function createKeyboardTarget(): Keyboard.Target & { emit(type: string, event: Event): void } {
  const handlers = new Map<string, Set<(event: Event) => void>>();
  return {
    addEventListener(type: string, handler: (event: Event) => void) {
      let set = handlers.get(type);
      if (!set) {
        set = new Set();
        handlers.set(type, set);
      }
      set.add(handler);
    },
    removeEventListener(type: string, handler: (event: Event) => void) {
      handlers.get(type)?.delete(handler);
    },
    dispatchEvent(event: Event) {
      for (const handler of handlers.get(event.type) ?? []) {
        handler(event);
      }
      return true;
    },
    emit(type: string, event: Event) {
      Object.defineProperty(event, "type", { value: type });
      this.dispatchEvent(event);
    },
  };
}

function key(keyName: string, repeat = false): Event {
  return { key: keyName, repeat } as unknown as Event;
}

describe("attachFightKeyboard", () => {
  let detach: (() => void) | undefined;
  let target: ReturnType<typeof createKeyboardTarget> | undefined;

  afterEach(() => {
    detach?.();
    detach = undefined;
    target = undefined;
  });

  function mount(): CentralState.API {
    const cs = createCentralState();
    cs.setState({
      fight: {
        status: "fighting",
        winner: null,
        time: 0,
        playerHp: 100,
        botHp: 100,
        input: { moveKeyboard: 0, movePointer: 0, attack: false },
        reload: false,
      },
    });
    target = createKeyboardTarget();
    detach = attachFightKeyboard(cs, target);
    return cs;
  }

  it("A/D ve oklar yürüme, zıt yönler birlikteyken move 0", () => {
    const cs = mount();
    target!.emit("keydown", key("a"));
    expect(cs.getState().fight?.input.moveKeyboard).toBe(-1);
    target!.emit("keydown", key("d"));
    expect(cs.getState().fight?.input.moveKeyboard).toBe(0);
    target!.emit("keyup", key("a"));
    expect(cs.getState().fight?.input.moveKeyboard).toBe(1);
    target!.emit("keydown", key("ArrowLeft"));
    target!.emit("keydown", key("ArrowRight"));
    expect(cs.getState().fight?.input.moveKeyboard).toBe(0);
  });

  it("J veya boşluk saldırı, tuş tekrarı saldırı üretmez", () => {
    const cs = mount();
    const listener = vi.fn();
    cs.subscribe(listener);
    const callsBefore = listener.mock.calls.length;

    target!.emit("keydown", key("j"));
    expect(cs.getState().fight?.input.attack).toBe(true);
    const afterJ = listener.mock.calls.length;
    target!.emit("keydown", key("j", true));
    expect(cs.getState().fight?.input.attack).toBe(true);
    expect(listener.mock.calls.length).toBe(afterJ);

    target!.emit("keydown", key(" "));
    expect(cs.getState().fight?.input.attack).toBe(true);
    const afterSpace = listener.mock.calls.length;
    target!.emit("keydown", key(" ", true));
    expect(cs.getState().fight?.input.attack).toBe(true);
    expect(listener.mock.calls.length).toBe(afterSpace);
    expect(listener.mock.calls.length - callsBefore).toBeGreaterThanOrEqual(2);
  });

  it("R reload bayrağını yazar, tekrarlı R yazmaz", () => {
    const cs = mount();
    target!.emit("keydown", key("r"));
    expect(cs.getState().fight?.reload).toBe(true);
    target!.emit("keydown", key("r", true));
    expect(cs.getState().fight?.reload).toBe(true);
  });

  it("pencere odağı kaybolunca move 0 olur", () => {
    const cs = mount();
    target!.emit("keydown", key("d"));
    expect(cs.getState().fight?.input.moveKeyboard).toBe(1);
    target!.emit("blur", new Event("blur"));
    expect(cs.getState().fight?.input.moveKeyboard).toBe(0);
  });

  it("detach dinleyicileri kaldırır", () => {
    const cs = mount();
    detach?.();
    detach = undefined;
    target!.emit("keydown", key("j"));
    expect(cs.getState().fight?.input.attack).toBe(false);
  });
});
