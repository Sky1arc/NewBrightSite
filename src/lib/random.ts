// src/lib/random.ts
export function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function pickRandom<T>(array: T[], count = 1): T[] {
  const shuffled = shuffleArray(array);
  return shuffled.slice(0, count);
}

export function pickOne<T>(array: T[]): T {
  const i = Math.floor(Math.random() * array.length);
  return array[i];
}