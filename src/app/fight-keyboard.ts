const LEFT_KEYS = new Set(["a", "A", "ArrowLeft"]);
const RIGHT_KEYS = new Set(["d", "D", "ArrowRight"]);
const ATTACK_KEYS = new Set(["j", "J", " ", "Spacebar"]);
const RELOAD_KEYS = new Set(["r", "R"]);

export type FightKeyboardTarget = Pick<
  Window,
  "addEventListener" | "removeEventListener" | "dispatchEvent"
>;

function isFightAttackKey(key: string): boolean {
  return ATTACK_KEYS.has(key);
}

function keyboardData(event: Event): { key: string; repeat: boolean } | null {
  if (!("key" in event) || typeof event.key !== "string") {
    return null;
  }
  const repeat = "repeat" in event && typeof event.repeat === "boolean" ? event.repeat : false;
  return { key: event.key, repeat };
}

function computeMove(pressed: ReadonlySet<string>): -1 | 0 | 1 {
  const left = [...LEFT_KEYS].some((k) => pressed.has(k));
  const right = [...RIGHT_KEYS].some((k) => pressed.has(k));
  if (left && right) {
    return 0;
  }
  if (left) {
    return -1;
  }
  if (right) {
    return 1;
  }
  return 0;
}

function patchFight(
  centralState: CentralState.API,
  patch: DeepPartial<CentralState.FightSlice>,
): void {
  centralState.setState({ fight: patch });
}

export function attachFightKeyboard(
  centralState: CentralState.API,
  target: FightKeyboardTarget = window,
): () => void {
  const pressed = new Set<string>();

  function publishMove(): void {
    patchFight(centralState, { input: { move: computeMove(pressed) } });
  }

  function onKeyDown(event: Event): void {
    const data = keyboardData(event);
    if (!data) {
      return;
    }
    const { key, repeat } = data;
    if (LEFT_KEYS.has(key) || RIGHT_KEYS.has(key)) {
      if (!pressed.has(key)) {
        pressed.add(key);
        publishMove();
      }
      return;
    }
    if (RELOAD_KEYS.has(key)) {
      if (!repeat) {
        patchFight(centralState, { reload: true });
      }
      return;
    }
    if (isFightAttackKey(key)) {
      if (!repeat) {
        patchFight(centralState, { input: { attack: true } });
      }
    }
  }

  function onKeyUp(event: Event): void {
    const data = keyboardData(event);
    if (!data) {
      return;
    }
    const { key } = data;
    if (LEFT_KEYS.has(key) || RIGHT_KEYS.has(key)) {
      pressed.delete(key);
      publishMove();
    }
  }

  function onBlur(): void {
    pressed.clear();
    publishMove();
  }

  target.addEventListener("keydown", onKeyDown);
  target.addEventListener("keyup", onKeyUp);
  target.addEventListener("blur", onBlur);

  return () => {
    target.removeEventListener("keydown", onKeyDown);
    target.removeEventListener("keyup", onKeyUp);
    target.removeEventListener("blur", onBlur);
    pressed.clear();
  };
}
