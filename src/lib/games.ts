
export type GameInfo = { slug: string; name: string; difficulty: 'Easy'|'Intermediate'|'Hard' };

export const MOTOR_GAMES: GameInfo[] = [
  { slug:'tap-shapes', name:'Tap Shapes', difficulty:'Easy' },
  { slug:'drag-target', name:'Drag to Target', difficulty:'Easy' },
  { slug:'reaction-click', name:'Reaction Click', difficulty:'Easy' },
  { slug:'stack-blocks', name:'Stack Blocks', difficulty:'Easy' },
  { slug:'trace-line', name:'Trace Line', difficulty:'Intermediate' },
  { slug:'maze-runner', name:'Maze Runner', difficulty:'Intermediate' },
  { slug:'catch-items', name:'Catch Items', difficulty:'Intermediate' },
  { slug:'rhythm-tap', name:'Rhythm Tap', difficulty:'Intermediate' },
  { slug:'precision-drag', name:'Precision Drag', difficulty:'Hard' },
  { slug:'speed-clicker', name:'Speed Clicker', difficulty:'Hard' },
];

export const SENSORY_GAMES: GameInfo[] = [
  { slug:'color-match', name:'Color Match', difficulty:'Easy' },
  { slug:'sound-match', name:'Sound Match', difficulty:'Easy' },
  { slug:'pattern-tap', name:'Pattern Tap', difficulty:'Easy' },
  { slug:'light-memory', name:'Light Memory', difficulty:'Easy' },
  { slug:'texture-visual', name:'Texture Visual', difficulty:'Intermediate' },
  { slug:'sound-sequencer', name:'Sound Sequencer', difficulty:'Intermediate' },
  { slug:'visual-reaction', name:'Visual Reaction', difficulty:'Intermediate' },
  { slug:'multi-sensory-sort', name:'Multi-Sensory Sort', difficulty:'Intermediate' },
  { slug:'dual-stimulus', name:'Dual Stimulus', difficulty:'Hard' },
  { slug:'overload-challenge', name:'Overload Challenge', difficulty:'Hard' },
];

export const COGNITIVE_GAMES: GameInfo[] = [
  { slug:'memory-match', name:'Memory Match', difficulty:'Easy' },
  { slug:'simple-puzzle', name:'Simple Puzzle', difficulty:'Easy' },
  { slug:'number-sequence', name:'Number Sequence', difficulty:'Easy' },
  { slug:'word-find', name:'Word Find', difficulty:'Easy' },
  { slug:'pattern-recognition', name:'Pattern Recognition', difficulty:'Intermediate' },
  { slug:'spatial-reasoning', name:'Spatial Reasoning', difficulty:'Intermediate' },
  { slug:'logic-puzzle', name:'Logic Puzzle', difficulty:'Intermediate' },
  { slug:'strategy-game', name:'Strategy Game', difficulty:'Intermediate' },
  { slug:'complex-sequence', name:'Complex Sequence', difficulty:'Hard' },
  { slug:'multi-tasking', name:'Multi-Tasking', difficulty:'Hard' },
];

export const DECKS = {
  motor: MOTOR_GAMES,
  sensory: SENSORY_GAMES,
  cognitive: COGNITIVE_GAMES,
} as const;

export type DeckKey = keyof typeof DECKS;
