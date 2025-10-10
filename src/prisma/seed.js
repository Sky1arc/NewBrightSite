const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  const decks = await Promise.all([
    prisma.deck.upsert({
      where: { name: "Cognitive Skills" },
      update: { type: "cognitive" },
      create: { name: "Cognitive Skills", type: "cognitive" },
    }),
    prisma.deck.upsert({
      where: { name: "Motor Skills" },
      update: { type: "motor" },
      create: { name: "Motor Skills", type: "motor" },
    }),
    prisma.deck.upsert({
      where: { name: "Sensory Processing" },
      update: { type: "sensory" },
      create: { name: "Sensory Processing", type: "sensory" },
    }),
    prisma.deck.upsert({
      where: { name: "Social Skills" },
      update: { type: "social" },
      create: { name: "Social Skills", type: "social" },
    }),
    prisma.deck.upsert({
      where: { name: "Emotional Regulation" },
      update: { type: "emotional" },
      create: { name: "Emotional Regulation", type: "emotional" },
    }),
    prisma.deck.upsert({
      where: { name: "Self-Care Task" },
      update: { type: "selfcare" },
      create: { name: "Self-Care Task", type: "selfcare" },
    }),
  ]);

  const [cognitive, motor, sensory, social, emotional, selfcare,] = decks;

  // Cognitive examples
  await prisma.card.createMany({
    data: [
      { name: "Color Shape Match", slug: "color-shape-match", difficulty: "Easy", deckId: cognitive.id },
      { name: "Memory 2x2", slug: "memory-2x2", difficulty: "Easy", deckId: cognitive.id },
      { name: "Sort Category", slug: "sort-category", difficulty: "Easy", deckId: cognitive.id },
      { name: "Sort Size", slug: "sort-size", difficulty: "Easy", deckId: cognitive.id },
      { name: "Memory 4x4", slug: "memory-4x4", difficulty: "Intermediate", deckId: cognitive.id },
      { name: "Patterns", slug: "patterns", difficulty: "Intermediate", deckId: cognitive.id },
      { name: "Sequence 2", slug: "sequence-2", difficulty: "Intermediate", deckId: cognitive.id },
      { name: "Sequence 3", slug: "sequence-3", difficulty: "Intermediate", deckId: cognitive.id },
      { name: "Memory 6x6", slug: "memory-6x6", difficulty: "Hard", deckId: cognitive.id },
      { name: "Story Sequence", slug: "story-sequence", difficulty: "Hard", deckId: cognitive.id },
    ],
    skipDuplicates: true,
  });

  // Motor skills
  await prisma.card.createMany({
    data: [
      { name: "Tap Shapes", slug: "tap-shapes", difficulty: "Easy", deckId: motor.id },
      { name: "Drag & Drop", slug: "drag-drop", difficulty: "Easy", deckId: motor.id },
      { name: "Balloon Pop", slug: "balloon-pop", difficulty: "Easy", deckId: motor.id },
      { name: "Reaction Speed", slug: "reaction-speed", difficulty: "Easy", deckId: motor.id },
      { name: "Trace Path", slug: "trace-path", difficulty: "Intermediate", deckId: motor.id },
      { name: "Balance Match", slug: "balance-match", difficulty: "Intermediate", deckId: motor.id },
      { name: "Sequence Taps", slug: "sequence-taps", difficulty: "Intermediate", deckId: motor.id },
      { name: "Rhythm Tap", slug: "rhythm-tap", difficulty: "Intermediate", deckId: motor.id },
      { name: "Obstacle Dodge", slug: "obstacle-dodge", difficulty: "Hard", deckId: motor.id },
      { name: "Timed Coordination", slug: "timed-coordination", difficulty: "Hard", deckId: motor.id },
    ],
    skipDuplicates: true,
  });

  // Sensory processing
  await prisma.card.createMany({
    data: [
      { name: "Color Match", slug: "color-match", difficulty: "Easy", deckId: sensory.id },
      { name: "Sound Match", slug: "sound-match", difficulty: "Easy", deckId: sensory.id },
      { name: "Texture Guess", slug: "texture-guess", difficulty: "Easy", deckId: sensory.id },
      { name: "Pattern Tap", slug: "pattern-tap", difficulty: "Easy", deckId: sensory.id },
      { name: "Light Follow", slug: "light-follow", difficulty: "Intermediate", deckId: sensory.id },
      { name: "Memory Flip", slug: "memory-flip", difficulty: "Intermediate", deckId: sensory.id },
      { name: "Sensory Sequence", slug: "sensory-sequence", difficulty: "Intermediate", deckId: sensory.id },
      { name: "Dual Input", slug: "dual-input", difficulty: "Intermediate", deckId: sensory.id },
      { name: "Focus Shift", slug: "focus-shift", difficulty: "Hard", deckId: sensory.id },
      { name: "Multi-Sensory Task", slug: "multi-sensory-task", difficulty: "Hard", deckId: sensory.id },
    ],
    skipDuplicates: true,
  });

  //Social skills
await prisma.card.createMany({
  data: [
    { name: "Body Language", slug: "body-language", difficulty: "Easy", deckId: social.id },
    { name: "Facial Expression", slug: "facial-expression", difficulty: "Easy", deckId: social.id },
    { name: "Social Scenario", slug: "social-scenarios", difficulty: "Easy", deckId: social.id },
    { name: "Listening Skills", slug: "listening-skills", difficulty: "Easy", deckId: social.id },
    { name: "Compliment Game", slug: "compliment-game", difficulty: "Intermediate", deckId: social.id },
    { name: "Conversation Turns", slug: "conversation-turns", difficulty: "Intermediate", deckId: social.id },
    { name: "Sharing is caring", slug: "sharing-is-caring", difficulty: "Intermediate", deckId: social.id },
    { name: "Greeting Practice", slug: "greeting-practice", difficulty: "Intermediate", deckId: social.id },
    { name: "Empathy Choice", slug: "Empathy Choice", difficulty: "Hard", deckId: social.id },
    { name: "Helping Others", slug: "helping-others", difficulty: "Hard", deckId: social.id },
  ],
  skipDuplicates: true,
});

//Emotional regulation
await prisma.card.createMany({
  data: [
    { name: "Anger Choice", slug: "anger-choice", difficulty: "Easy", deckId: emotional.id },
    { name: "Calm Breathing", slug: "calm-breathing", difficulty: "Easy", deckId: emotional.id },
    { name: "Feelings Identify", slug: "feelings-identify", difficulty: "Easy", deckId: emotional.id },
    { name: "Coping Strategies", slug: "coping-strategies", difficulty: "Easy", deckId: emotional.id },
    { name: "Frustration Steps", slug: "frustration-steps", difficulty: "Intermediate", deckId: emotional.id },
    { name: "Calm Corner", slug: "calm-corner", difficulty: "Intermediate", deckId: emotional.id },
    { name: "Gratitude List", slug: "gratitude-list", difficulty: "Intermediate", deckId: emotional.id },
    { name: "Mood Match", slug: "mood-match", difficulty: "Intermediate", deckId: emotional.id },
    { name: "Stress Relief", slug: "stress-relief", difficulty: "Hard", deckId: emotional.id },
    { name: "Reflection Time", slug: "reflection-time", difficulty: "Hard", deckId: emotional.id },
  ],
  skipDuplicates: true,
});

//Self-care tasks
await prisma.card.createMany({
  data: [
    { name: "Brush Teeth", slug: "brush-teeth", difficulty: "Easy", deckId: selfcare.id },
    { name: "Wash Hands", slug: "wash-hands", difficulty: "Easy", deckId: selfcare.id },
    { name: "Dress Yourself", slug: "dress-yourself", difficulty: "Easy", deckId: selfcare.id },
    { name: "Clean-up Toys", slug: "clean-up-toys", difficulty: "Easy", deckId: selfcare.id },
    { name: "Make Bed", slug: "make-bed", difficulty: "Intermediate", deckId: selfcare.id },
    { name: "Hydrate Daily", slug: "hydrate-daily", difficulty: "Intermediate", deckId: selfcare.id },
    { name: "Eat Healthy", slug: "eat-healthy", difficulty: "Intermediate", deckId: selfcare.id },
    { name: "Sleep Routine", slug: "sleep-routine", difficulty: "Intermediate", deckId: selfcare.id },
    { name: "Personal Hygiene", slug: "personal-hygiene", difficulty: "Hard", deckId: selfcare.id },
    { name: "Prepare for School", slug: "prepare-for-school", difficulty: "Hard", deckId: selfcare.id },
  ],
  skipDuplicates: true,
});
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
