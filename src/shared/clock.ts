/** Sabit zaman adımlı simülasyon döngüsü; dövüş mantığının deterministik kalması için. */

export interface Stepper {
  /** Kare süresini sabit adımlara böler; kalan için enterpolasyon oranı (0 ≤ alpha < 1) döner. */
  advance(frameSeconds: number, onStep: (dt: number) => void): number;
}

const DEFAULT_MAX_FRAME_SECONDS = 0.25;

function assertValidStepSeconds(stepSeconds: number): void {
  if (!Number.isFinite(stepSeconds) || stepSeconds <= 0) {
    throw new RangeError("stepSeconds must be a finite number greater than 0");
  }
}

function sanitizeFrameSeconds(frameSeconds: number): number {
  if (!Number.isFinite(frameSeconds) || frameSeconds < 0) {
    return 0;
  }
  return frameSeconds;
}

export function createFixedStepper(
  stepSeconds: number,
  maxFrameSeconds: number = DEFAULT_MAX_FRAME_SECONDS,
): Stepper {
  assertValidStepSeconds(stepSeconds);
  let remainder = 0;

  return {
    advance(frameSeconds: number, onStep: (dt: number) => void): number {
      const dtFrame = Math.min(sanitizeFrameSeconds(frameSeconds), maxFrameSeconds);
      remainder += dtFrame;
      const slop = Math.max(1e-9, stepSeconds * 1e-6);
      const stepCount = Math.floor((remainder + slop) / stepSeconds);
      remainder -= stepCount * stepSeconds;
      if (remainder < slop) {
        remainder = 0;
      }
      for (let i = 0; i < stepCount; i++) {
        onStep(stepSeconds);
      }

      return remainder / stepSeconds;
    },
  };
}
