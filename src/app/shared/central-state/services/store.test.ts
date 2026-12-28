import { describe, expect, it, vi } from "vitest";
import { createCentralState } from "./store";

describe("createCentralState", () => {
  it("getState boş başlangıç durumunu döner", () => {
    const cs = createCentralState();
    expect(cs.getState()).toEqual({});
  });

  it("setState deepMerge sonrası listener'ları çağırır", () => {
    const cs = createCentralState();
    const listener = vi.fn();
    cs.subscribe(listener);

    cs.setState({});
    expect(listener).toHaveBeenCalledTimes(1);
    expect(listener).toHaveBeenCalledWith({});
  });

  it("subscribe dönüşü aboneliği kaldırır", () => {
    const cs = createCentralState();
    const listener = vi.fn();
    const unsub = cs.subscribe(listener);

    unsub();
    cs.setState({});
    expect(listener).not.toHaveBeenCalled();
  });
});
