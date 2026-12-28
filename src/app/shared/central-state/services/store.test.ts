import { describe, expect, it, vi } from "vitest";
import { createCentralState } from "./store";

describe("createCentralState", () => {
  it("getState başlangıç durumunu döner", () => {
    const cs = createCentralState();
    expect(cs.getState()).toEqual({ version: 1 });
  });

  it("setState deepMerge sonrası listener'ları çağırır", () => {
    const cs = createCentralState();
    const listener = vi.fn();
    cs.subscribe(listener);

    cs.setState({});
    expect(listener).toHaveBeenCalledTimes(1);

    cs.setState({ version: 2 });
    expect(listener).toHaveBeenCalledTimes(2);
    expect(listener).toHaveBeenCalledWith({ version: 2 });
    expect(cs.getState().version).toBe(2);
  });

  it("subscribe dönüşü aboneliği kaldırır", () => {
    const cs = createCentralState();
    const listener = vi.fn();
    const unsub = cs.subscribe(listener);

    unsub();
    cs.setState({ version: 3 });
    expect(listener).not.toHaveBeenCalled();
  });
});
