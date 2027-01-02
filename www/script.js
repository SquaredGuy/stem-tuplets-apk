/* ==========================================================================
   THE QUINTESSENTIAL STEM-TUPLETS — Complete Unified Chapter 1 (script.js)
   Word-for-word Part 1 + Part 2 script with all 9 Player Choice branches
   ========================================================================== */

window.GAME_META = {
  title: "The Quintessential STEM-tuplets",
  titleBackground: "All Stem university exteriors/day01.webp",
  menuBgm: "menu_theme.mp3",
};

// All 9 custom Suno BGM tracks inside ./Audio/
window.BGM_LABELS = {
  "menu_theme.mp3": "Main Menu Theme",
  "panic_rush.mp3": "Morning Panic Rush",
  "study_calm.mp3": "Study Calm",
  "club_theme.mp3": "STEM University Theme",
  "cs_synth.mp3": "Computer Science Synth",
  "lab_curious.mp3": "Lab Curious",
  "math_eerie.mp3": "Math Eerie",
  "panic_glitch.mp3": "Panic Glitch",
  "sad_emotion.mp3": "Sad Emotion",
};

// Undertale-style Web Audio API voice blip profiles
window.CHARACTERS = {
  engineer: {
    name: "Engineer-kun",
    color: "#6b7c8d",
    spritePrefix: ["engineer", "Engineer"],
    voicePitch: 150,
    voiceWave: "triangle",
    voiceChirp: -0.16,
    voiceJitter: 0.08,
    voiceDuration: 0.068,
    voiceGain: 0.32,
  },
  biology: {
    name: "Biology",
    color: "#68b068",
    spritePrefix: ["biology"],
    voicePitch: 470,
    voiceWave: "sine",
    voiceChirp: 0.06,
    voiceJitter: 0.08,
    voiceDuration: 0.054,
    voiceGain: 0.25,
  },
  computer: {
    name: "Computer",
    color: "#3686e8",
    spritePrefix: ["computer", "Computer"],
    voicePitch: 510,
    voiceWave: "square",
    voiceChirp: 0.05,
    voiceJitter: 0.13,
    voiceDuration: 0.04,
    voiceGain: 0.22,
  },
  physics: {
    name: "Physics",
    color: "#e65b76",
    spritePrefix: ["physics", "Physics", "pouty physics"],
    voicePitch: 440,
    voiceWave: "triangle",
    voiceChirp: 0.14,
    voiceJitter: 0.12,
    voiceDuration: 0.045,
    voiceGain: 0.28,
  },
  math: {
    name: "Maths",
    color: "#9347c9",
    spritePrefix: ["math"],
    voicePitch: 255,
    voiceWave: "sawtooth",
    voiceChirp: -0.05,
    voiceJitter: 0.15,
    voiceDuration: 0.055,
    voiceGain: 0.22,
    glitchVoice: false,
  },
  chemistry: {
    name: "Chemistry",
    color: "#3ab795",
    spritePrefix: ["chemistry", "Chemistry"],
    voicePitch: 330,
    voiceWave: "triangle",
    voiceChirp: -0.04,
    voiceJitter: 0.07,
    voiceDuration: 0.05,
    voiceGain: 0.26,
  },
  quantum: {
    name: "Quantum Physics",
    color: "#52bff0",
    spritePrefix: ["quantum", "Quantum physics"],
    voicePitch: 720,
    voiceWave: "sine",
    voiceChirp: 0.28,
    voiceJitter: 0.14,
    voiceDuration: 0.048,
    voiceGain: 0.29,
  },
  anonymous: {
    name: "Anonymous",
    color: "#9e1c4a",
    spritePrefix: ["anonymous"],
    voicePitch: 118,
    voiceWave: "sawtooth",
    voiceChirp: -0.1,
    voiceJitter: 0.18,
    voiceDuration: 0.06,
    voiceGain: 0.24,
    glitchVoice: true,
  },
};

/* ==========================================================================
   CHAPTER 1 SCRIPT (UNIFIED PART 1 + PART 2 — WORD-FOR-WORD)
   ========================================================================== */

window.SCRIPT = [
  // ========================================================================
  // PART 1 — OPENING: HOME BEDROOM (Home/Bedroom_Day.png, panic_rush.mp3)
  // ========================================================================
  {
    id: "ch1_start",
    background: "All Stem university exteriors/day01.webp",
    bgm: "study_calm.mp3",
    clearSprites: true,
    vignette: false,
    speaker: null,
    text: "It is the very first year of the new semester, and you have just joined a prestigious new college called STEM University to complete your Master of Science degree so that you will have absolutely no problem getting accepted into a high-paying job in the future.",
  },
  {
    background: "Home/Bedroom_Day.png",
    bgm: "panic_rush.mp3",
    sprites: { center: "engineer panic with coffee.png" },
    hop: true,
    speaker: null,
    text: "On the very first day of classes, you wake up way too late and start panicking around your room because you had a very wonderful dream of eating five-Michelin-star French spaghetti.",
  },
  {
    sprites: { center: "engineer panic with coffee.png" },
    hop: true,
    speaker: "engineer",
    text: "Oh my fucking god! I am thirty whole minutes late!!",
  },

  // ========================================================================
  // STREET CRASH WITH BIOLOGY (Streets all variants/Street_Spring_Day.png)
  // ========================================================================
  {
    background: "Streets all variants/Street_Spring_Day.png",
    clearSprites: true,
    sprites: { left: "engineer fallen.png", right: "biology fallen.png" },
    glitch: { intensity: "mild", duration: 360, text: "" },
    speaker: null,
    text: "You ran out the door as fast as physically possible, but suddenly crashed straight onto a very innocent-looking girl on the street.",
  },
  {
    speaker: null,
    text: "It was Biology-chan.",
  },
  {
    hop: true,
    speaker: "engineer",
    text: "I AM REALLY SORRY, MISS! I WAS RUNNING SO LATE FOR MY VERY FIRST DAY OF THE SEMESTER!",
  },
  {
    speaker: "biology",
    text: "I am really sorry too... I should have just looked at the road properly instead of spacing out. I am actually running late too...",
  },

  // >>> PLAYER CHOICE 1 (HOW DO YOU REACT TO BEING LATE?)
  {
    id: "choice1_prompt",
    sprites: { left: "engineer fallen.png", right: "biology fallen.png" },
    speaker: null,
    text: "HOW DO YOU REACT TO BEING LATE?",
    choices: [
      { label: "Order a cab right now", goto: "choice1_cab" },
      { label: "Run for it on foot", goto: "choice1_run" },
    ],
  },

  // [OPTION A: Order a cab right now]
  {
    id: "choice1_cab",
    sprites: { left: "engineer panic with coffee.png", right: "biology neutral.png" },
    hop: true,
    speaker: "engineer",
    text: "OH MY GOD!! THEN LET ME ORDER A CAB RIGHT NOW! WE WOULD ARRIVE RIGHT ON TIME IF WE TAKE ONE!!",
  },
  {
    sprites: { left: "engineer panic with coffee.png", right: "biology sad.png" },
    speaker: "biology",
    text: "You really don't have to do all of that for me... You probably don't even know which college I am going to...",
  },
  {
    sprites: { left: "engineer neutral.png", right: "biology neutral.png" },
    speaker: "engineer",
    text: "Oh yeah... uhh, right! That makes sense! Then tell me, what is the name of your college? I will pay for the entire cab ride altogether, so don't worry about it.",
  },
  {
    background: "Car interior/car interior.png",
    bgm: "study_calm.mp3",
    sprites: { left: "engineer neutral.png", right: "biology blush.png" },
    speaker: "biology",
    text: "It is actually... STEM University.",
  },
  {
    sprites: { left: "engineer neutral.png", right: "biology blush.png" },
    speaker: null,
    text: "*Biology's face becomes bright red*",
  },
  {
    sprites: { left: "engineer smug.png", right: "biology blush.png" },
    speaker: "engineer",
    text: "Oh, nice! What a coincidence! I am also going to the exact same college today. I guess we are completely equal then.",
  },
  {
    speaker: null,
    text: "*After a few minutes*",
  },
  {
    background: "All Stem university exteriors/day01.webp",
    speaker: null,
    text: "*Inside STEM University*",
  },
  {
    sprites: { left: "engineer smug.png", right: "biology blush.png" },
    speaker: "engineer",
    text: "The cab ride was honestly super smooth!",
  },
  {
    sprites: { left: "engineer smug.png", right: "biology blush.png" },
    speaker: "biology",
    text: "*still bright red* — Thanks... really, thank you...",
    next: "scene_classroom",
  },

  // [OPTION B: Run for it on foot]
  {
    id: "choice1_run",
    background: "Bus stop/BusStop_Spring_Day.png",
    sprites: { left: "engineer fallen.png", right: "biology fallen.png" },
    hop: true,
    speaker: "engineer",
    text: "OH MY GOD!! THEN WE HAVE TO RUN AS FAST AS POSSIBLE RIGHT NOW OR WE WILL MISS THE FIRST DAY!",
  },
  {
    sprites: { left: "engineer fallen.png", right: "biology fallen.png" },
    speaker: "biology",
    text: "W-wait! I don't think I can run that fast... You probably don't even know which college I am going to...",
  },
  {
    sprites: { left: "engineer neutral.png", right: "biology neutral.png" },
    speaker: "engineer",
    text: "Oh yeah... uhh, right! That makes sense! Then tell me, what is the name of your college?",
  },
  {
    sprites: { left: "engineer neutral.png", right: "biology blush.png" },
    speaker: "biology",
    text: "It is actually... STEM University.",
  },
  {
    sprites: { left: "engineer neutral.png", right: "biology blush.png" },
    speaker: null,
    text: "*Biology's face becomes bright red*",
  },
  {
    sprites: { left: "engineer smug.png", right: "biology blush.png" },
    speaker: "engineer",
    text: "Oh, nice! What a coincidence! I am also going to the exact same college today. Let's just run together then!",
  },
  {
    bgm: "panic_rush.mp3",
    speaker: null,
    text: "*After a few minutes of running*",
  },
  {
    background: "All Stem university exteriors/day01.webp",
    bgm: "study_calm.mp3",
    speaker: null,
    text: "*Inside STEM University*",
  },
  {
    sprites: { left: "engineer soul.png", right: "biology blush.png" },
    speaker: "engineer",
    text: "That sprint was rough, but at least we arrived on time!",
  },
  {
    sprites: { left: "engineer soul.png", right: "biology blush.png" },
    speaker: "biology",
    text: "*still bright red and out of breath* — Thanks... really, thank you for waiting for me...",
    next: "scene_classroom",
  },

  // ========================================================================
  // CLASSROOM: BIOLOGY & COMPUTER (Classroom all variants/Classroom_Day.png)
  // ========================================================================
  {
    id: "scene_classroom",
    background: "Classroom all variants/Classroom_Day.png",
    bgm: "club_theme.mp3",
    clearSprites: true,
    speaker: null,
    text: "*Inside the classroom*",
  },
  {
    sprites: { left: "engineer neutral.png", right: "biology neutral.png" },
    hop: true,
    speaker: "engineer",
    text: "Woah!",
  },
  {
    speaker: "engineer",
    text: "What a crazy coincidence, Biology!",
  },
  {
    sprites: { left: "engineer smug.png", right: "biology happy.png" },
    speaker: "engineer",
    text: "We are literally in the exact same class!",
  },
  {
    sprites: { left: "engineer neutral.png", right: "biology sad.png" },
    speaker: "biology",
    text: "I see... It is my very first day here, so everything feels a bit scary for me... and *halts midway, unable to speak another word*",
  },
  {
    bgm: "cs_synth.mp3",
    sprites: { left: "engineer neutral.png", center: "computer neutral.png", right: "biology sad.png" },
    speaker: null,
    text: "*Computer intervenes in their conversation*",
  },
  {
    sprites: { left: "engineer panic with coffee.png", center: "computer arrogant.png", right: "biology sad.png" },
    hop: true,
    speaker: "computer",
    text: "Hey! Stop fucking around over there and introduce yourself right now!\nIt is the strict classroom tradition for all newcomers to introduce themselves to everyone!",
  },
  {
    sprites: { left: "engineer soul.png", center: "computer neutral.png", right: "biology neutral.png" },
    speaker: "engineer",
    text: "What a weird tradition...",
  },
  {
    sprites: { left: "engineer neutral.png", center: "computer neutral.png", right: "biology neutral.png" },
    speaker: "engineer",
    text: "Fine, I introduce myself as Engineer-kun.\nIt is quite a basic name, so please don't expect much from me at all.",
  },
  {
    speaker: "engineer",
    text: "Besides, I am definitely not the best guy you can talk to regarding random things, because most of the things related to me are REALLY ordinary.",
  },
  {
    sprites: { left: "engineer neutral.png", center: "computer angry.png", right: "biology neutral.png" },
    hop: true,
    speaker: "computer",
    text: "That was an UNBELIEVABLY pale introduction!",
  },
  {
    sprites: { left: "engineer neutral.png", center: "computer angry.png", right: "biology neutral.png" },
    speaker: "computer",
    text: "I honestly thought you would be way more interesting than that!",
  },
  {
    sprites: { left: "engineer soul.png", center: "computer neutral.png", right: "biology neutral.png" },
    speaker: "engineer",
    text: "I literally told you already, I am not the guy with some interesting traits.",
  },
  {
    speaker: "engineer",
    text: "By the way, why are you bothering me so much right now?",
  },
  {
    sprites: { left: "engineer neutral.png", center: "computer happy.png", right: "biology neutral.png" },
    speaker: "computer",
    text: "I am bothering you simply because I can do whatever I want around here!",
  },

  // >>> PLAYER CHOICE 2 (HOW DO YOU DEAL WITH COMPUTER?)
  {
    id: "choice2_prompt",
    speaker: null,
    text: "HOW DO YOU DEAL WITH COMPUTER?",
    choices: [
      { label: "Ask to leave politely", goto: "choice2_polite" },
      { label: "Tell her you only care about your degree", goto: "choice2_degree" },
    ],
  },

  // [OPTION A: Ask to leave politely]
  {
    id: "choice2_polite",
    sprites: { left: "engineer neutral.png", center: "computer neutral.png", right: "biology neutral.png" },
    speaker: "engineer",
    text: "Oh, sure, whatever you say. Mind if I leave my seat for a moment?",
  },
  {
    sprites: { left: "engineer soul.png", center: "computer panic.png", right: "biology sad.png" },
    hop: true,
    speaker: "computer",
    text: "No! Unless you share something actually interesting with me, I will not let you leave!",
    next: "after_choice2",
  },

  // [OPTION B: Tell her you only care about your degree]
  {
    id: "choice2_degree",
    sprites: { left: "engineer neutral.png", center: "computer neutral.png", right: "biology neutral.png" },
    speaker: "engineer",
    text: "Look, I only joined STEM University to complete my Master of Science degree and get a high-paying job. I am not here to be interesting.",
  },
  {
    sprites: { left: "engineer soul.png", center: "computer angry.png", right: "biology sad.png" },
    hop: true,
    speaker: "computer",
    text: "Excuse me?! You think you can ignore classroom tradition just for a job?! I will not let you leave this spot until you say something interesting!",
    next: "after_choice2",
  },

  // After Choice 2: Physics steps in
  {
    id: "after_choice2",
    sprites: { left: "engineer neutral.png", center: "computer neutral.png", right: "physics neutral.png" },
    speaker: "physics",
    text: "Hey, Engineer-kun, come here for a second.",
  },
  {
    speaker: "engineer",
    text: "Oh, sure.",
  },
  {
    speaker: "engineer",
    text: "By the way, Computer, I am not leaving by my own wish, so consider this an exception.",
  },
  {
    sprites: { left: "engineer neutral.png", center: "computer happy.png", right: "physics neutral.png" },
    hop: true,
    speaker: "computer",
    text: "Oh, I see how it is, but don't think I won't bother you later! *laughs*",
  },

  // ========================================================================
  // HALLWAY: PHYSICS & MATHS (All Stem university exteriors/School_Hallway_Day.png)
  // ========================================================================
  {
    background: "All Stem university exteriors/School_Hallway_Day.png",
    bgm: "club_theme.mp3",
    clearSprites: true,
    sprites: { left: "engineer neutral.png", right: "physics neutral.png" },
    speaker: null,
    text: "*Engineer-kun goes with Physics out into the hallway*",
  },
  {
    speaker: "engineer",
    text: "Why did you help me back there? And more importantly... how do you already know my name?",
  },
  {
    sprites: { left: "engineer neutral.png", right: "physics angry.png" },
    hop: true,
    speaker: "physics",
    text: "Shut up, idiot! I had zero intention of helping you! It was Biology's request, so I merely accepted her request! It is not like I hate you or anything! But I clearly didn't have the intention to save you either! And as for your name, I simply heard it while you were being bothered by Computer-chan!",
  },

  // >>> PLAYER CHOICE 3 (HOW DO YOU REPLY TO PHYSICS?)
  {
    id: "choice3_prompt",
    speaker: null,
    text: "HOW DO YOU REPLY TO PHYSICS?",
    choices: [
      { label: "Thank Biology later", goto: "choice3_bio" },
      { label: "Tease Physics about saving you", goto: "choice3_tease" },
    ],
  },

  // [OPTION A: Thank Biology later]
  {
    id: "choice3_bio",
    sprites: { left: "engineer neutral.png", right: "physics neutral.png" },
    speaker: "engineer",
    text: "Fine—fine! I completely understand, but it is rather weird that Biology decided to help me out like that. I guess I could thank her properly later.",
  },
  {
    sprites: { left: "engineer neutral.png", right: "pouty physics.png" },
    hop: true,
    speaker: "physics",
    text: "Hmph! You better thank her properly, not me!",
    next: "after_choice3",
  },

  // [OPTION B: Tease Physics about saving you]
  {
    id: "choice3_tease",
    sprites: { left: "engineer smug.png", right: "physics neutral.png" },
    speaker: "engineer",
    text: "Fine—fine! Whatever you say, it still looks like you saved me from tolerating her yapping all day.",
  },
  {
    sprites: { left: "engineer smug.png", right: "physics Blush.png" },
    hop: true,
    speaker: "physics",
    text: "I-I literally just told you I had zero intention of saving you, idiot!!",
    next: "after_choice3",
  },

  // Maths enters
  {
    id: "after_choice3",
    sprites: { left: "engineer neutral.png", center: "math neutral.png", right: "physics neutral.png" },
    hop: true,
    speaker: "math",
    text: "Hey, Physics! Have you completed the Physics assignment yet? I am literally dying on the Special Relativity part!",
  },
  {
    sprites: { left: "engineer neutral.png", center: "math sad.png", right: "physics neutral.png" },
    speaker: "physics",
    text: "Oh yeah, that shit was super easy though.",
  },
  {
    speaker: "physics",
    text: "I am honestly surprised that you haven't completed it so far, Maths.",
  },
  {
    bgm: "club_theme.mp3",
    sprites: { left: "engineer neutral.png", center: "math happy.png", right: "physics neutral.png" },
    speaker: "math",
    text: "*looks at Engineer-kun* — By the way, who is he?",
  },
  {
    sprites: { left: "engineer neutral.png", center: "math neutral.png", right: "physics neutral.png" },
    speaker: "physics",
    text: "Oh, him? He was just a poor child getting bothered by Computer. His name is Engineer-kun.",
  },
  {
    sprites: { left: "engineer annoyed.png", center: "math neutral.png", right: "physics neutral.png" },
    speaker: "engineer",
    text: "Hey, I am not a poor child! It wasn't like I was going to just stand there and tolerate her yapping all day.",
  },
  {
    sprites: { left: "engineer annoyed.png", center: "math happy.png", right: "physics neutral.png" },
    speaker: "math",
    text: "*giggles* — You look really cute, actually, and your face matches the golden ratio.",
  },
  {
    sprites: { left: "engineer soul.png", center: "math happy.png", right: "physics neutral.png" },
    speaker: "engineer",
    text: "Oh, thanks, I guess, but I didn't even comb my hair properly today, actually.",
  },
  {
    sprites: { left: "engineer neutral.png", center: "math happy.png", right: "physics neutral.png" },
    speaker: "math",
    text: "Who cares about that? I still find you super cute. By the way, mind if I join you during the canteen break later?",
  },

  // >>> PLAYER CHOICE 4 (DO YOU LET MATHS JOIN YOU AT CANTEEN BREAK?)
  {
    id: "choice4_prompt",
    speaker: null,
    text: "DO YOU LET MATHS JOIN YOU AT CANTEEN BREAK?",
    choices: [
      { label: "Accept casually", goto: "choice4_casual" },
      { label: "Say you are bad at random small talk", goto: "choice4_smalltalk" },
    ],
  },

  // [OPTION A: Accept casually]
  {
    id: "choice4_casual",
    sprites: { left: "engineer neutral.png", center: "math happy.png", right: "physics neutral.png" },
    speaker: "engineer",
    text: "Sure, I don't mind.",
  },
  {
    sprites: { left: "engineer neutral.png", center: "math happy.png", right: "physics neutral.png" },
    hop: true,
    speaker: "math",
    text: "*giggles* — Yay! I will definitely see you at the canteen break then, Engineer-kun!",
    next: "scene_chemistry_return",
  },

  // [OPTION B: Say you are bad at random small talk]
  {
    id: "choice4_smalltalk",
    sprites: { left: "engineer soul.png", center: "math happy.png", right: "physics neutral.png" },
    speaker: "engineer",
    text: "Sure, I don't mind, though I already told everyone I am not the best guy to talk to regarding random things.",
  },
  {
    sprites: { left: "engineer soul.png", center: "math happy.png", right: "physics neutral.png" },
    hop: true,
    speaker: "math",
    text: "*giggles* — That is completely fine with me! Just sitting next to your golden-ratio face is more than enough!",
    next: "scene_chemistry_return",
  },

  // ========================================================================
  // BACK TO CLASSROOM: CHEMISTRY (Classroom all variants/classroom_afternoon.webp)
  // ========================================================================
  {
    id: "scene_chemistry_return",
    background: "Classroom all variants/classroom_afternoon.webp",
    bgm: "lab_curious.mp3",
    clearSprites: true,
    sprites: { left: "engineer soul.png" },
    speaker: null,
    text: "*Engineer-kun goes back to the classroom to read about chemistry*",
  },
  {
    speaker: "engineer",
    text: "This shit is so hard, I really wish I had studied properly during my high school years.",
  },
  {
    sprites: { left: "engineer neutral.png" },
    speaker: "engineer",
    text: "I guess I could ask Biology about it since she seems smart.",
  },
  {
    speaker: null,
    text: "*Engineer-kun looks around for Biology*",
  },
  {
    sprites: { left: "engineer neutral.png", right: "chemistry neutral.png" },
    speaker: null,
    text: "*He suddenly stumbles upon Chemistry*",
  },
  {
    speaker: "chemistry",
    text: "Who are you looking for?",
  },
  {
    speaker: "chemistry",
    text: "You seem to be searching for someone around here.",
  },
  {
    speaker: "engineer",
    text: "I was actually looking for Biology.",
  },
  {
    speaker: "engineer",
    text: "Did you happen to see her anywhere?",
  },
  {
    sprites: { left: "engineer neutral.png", right: "chemistry smirk.png" },
    speaker: "chemistry",
    text: "No, I haven't seen her, but I could help you out instead.",
  },

  // >>> PLAYER CHOICE 5 (HOW DO YOU RESPOND TO CHEMISTRY'S OFFER?)
  {
    id: "choice5_prompt",
    speaker: null,
    text: "HOW DO YOU RESPOND TO CHEMISTRY'S OFFER?",
    choices: [
      { label: "Ask her for help right away", goto: "choice5_help" },
      { label: "Admit you skipped high school chemistry", goto: "choice5_skip" },
    ],
  },

  // [OPTION A: Ask her for help right away]
  {
    id: "choice5_help",
    sprites: { left: "engineer neutral.png", right: "chemistry neutral.png" },
    speaker: "engineer",
    text: "Oh, nice! Mind if you help me with some of this chemistry work?",
  },
  {
    sprites: { left: "engineer neutral.png", right: "chemistry smirk.png" },
    speaker: "chemistry",
    text: "You are very lucky, because I heavily specialize in the subject of chemistry. But first, we have to go down to the chemistry lab. I suppose you could come along with me, since I also have to show you a physical demonstration of the reactions.",
  },
  {
    sprites: { left: "engineer smug.png", right: "chemistry smirk.png" },
    speaker: "engineer",
    text: "Sure, let's go.",
    next: "scene_lab",
  },

  // [OPTION B: Admit you skipped high school chemistry]
  {
    id: "choice5_skip",
    sprites: { left: "engineer soul.png", right: "chemistry neutral.png" },
    speaker: "engineer",
    text: "Oh, nice! Honestly, this shit is so hard because I didn't study properly during my high school years. Mind if you help me with some of this chemistry work?",
  },
  {
    sprites: { left: "engineer soul.png", right: "chemistry sigh.png" },
    speaker: "chemistry",
    text: "Hmph. At least you are honest about your lack of preparation. You are very lucky, because I heavily specialize in the subject of chemistry. But first, we have to go down to the chemistry lab. I suppose you could come along with me, since I also have to show you a physical demonstration of the reactions.",
  },
  {
    sprites: { left: "engineer smug.png", right: "chemistry smirk.png" },
    speaker: "engineer",
    text: "Sure, let's go.",
    next: "scene_lab",
  },

  // ========================================================================
  // PART 2 — CHEMISTRY LAB (School Science Lab/school_science_lab_day01.webp)
  // ========================================================================
  {
    id: "scene_lab",
    background: "School Science Lab/school_science_lab_day01.webp",
    bgm: "lab_curious.mp3",
    clearSprites: true,
    sprites: { left: "engineer soul.png", right: "chemistry neutral.png" },
    speaker: null,
    text: "*They went to the lab*",
  },
  {
    sprites: { left: "engineer worried.png", right: "chemistry neutral.png" },
    speaker: "engineer",
    text: "Crystal field splitting... transition metal complexes? What the hell is this shit? Why does adding ammonia to a copper solution change its color? I wish I had studied properly during my high school years.I barely even remember what a D-orbital looks like!",
  },
  {
    sprites: { left: "engineer worried.png", right: "chemistry annoyed.png" },
    speaker: "chemistry",
    text: "Seems like you are in a pretty big trouble because you're fucking struggling on a highschool level chemistry topics",
  },

  // >>> PLAYER CHOICE 6 (HOW DO YOU RESPOND TO CHEMISTRY ROASTING YOU?)
  {
    id: "choice6_prompt",
    speaker: null,
    text: "HOW DO YOU RESPOND TO CHEMISTRY ROASTING YOU?",
    choices: [
      { label: "Admit your brain is completely fried", goto: "choice6_fried" },
      { label: "Blame it on being an Engineering student", goto: "choice6_eng" },
    ],
  },

  // [OPTION A: Admit your brain is completely fried]
  {
    id: "choice6_fried",
    sprites: { left: "engineer soul.png", right: "chemistry annoyed.png" },
    speaker: "engineer",
    text: "Tell me about it, my brain is completely fried right now.",
  },
  {
    sprites: { left: "engineer soul.png", right: "chemistry sigh.png" },
    speaker: "chemistry",
    text: "*sighs* — Honestly, how did you even survive until M.Sc without knowing basic coordination chemistry?",
    next: "after_choice6",
  },

  // [OPTION B: Blame it on being an Engineering student]
  {
    id: "choice6_eng",
    sprites: { left: "engineer annoyed.png", right: "chemistry annoyed.png" },
    speaker: "engineer",
    text: "Hey, Engineering didn't require me to memorize D-orbitals!",
  },
  {
    sprites: { left: "engineer annoyed.png", right: "chemistry smirk.png" },
    speaker: "chemistry",
    text: "*smirks* — Typical Engineering excuse. Everything is still made of atoms whether you calculate the stress on it or not.",
    next: "after_choice6",
  },

  // After Choice 6
  {
    id: "after_choice6",
    sprites: { left: "engineer annoyed.png", right: "chemistry smirk.png" },
    hop: true,
    speaker: "engineer",
    text: "Hey don't say that!",
  },
  {
    sprites: { left: "engineer neutral.png", right: "chemistry scoff.png" },
    speaker: "chemistry",
    text: "*scoffs* — I could say that as much as I want , but since I made a promise. I also shouldn't scold you for something you don't know because of course you didn't learn that properly",
  },
  {
    sprites: { left: "engineer neutral.png", right: "chemistry pointing.png" },
    speaker: "chemistry",
    text: "Tell me what problems you have regarding those topics",
  },
  {
    sprites: { left: "engineer worried.png", right: "chemistry neutral.png" },
    speaker: "engineer",
    text: "The problem is uhh..",
  },
  {
    bgm: "club_theme.mp3",
    sprites: { left: "engineer scared.png", right: "quantum happy.png" },
    hop: true,
    speaker: null,
    text: "*Suddenly Quantum physics interrupts them*",
  },
  {
    sprites: { left: "engineer scared.png", right: "quantum hug chemistry.png" },
    hop: true,
    speaker: "quantum",
    text: "Hai , Chemistry!",
  },
  {
    sprites: { left: "engineer neutral.png", right: "quantum hug chemistry.png" },
    speaker: "quantum",
    text: "It's been hours since we last met",
  },
  {
    sprites: { left: "engineer neutral.png", right: "quantum hug chemistry.png" },
    speaker: null,
    text: "*Hugs chemistry*",
  },
  {
    sprites: { left: "engineer neutral.png", right: "quantum hug chemistry.png" },
    hop: true,
    speaker: "chemistry",
    text: "Get off me! You are so clingy!\nIt's only been hours\nAnd you also interrupted my lecture",
  },
  {
    sprites: { left: "engineer neutral.png", right: "quantum hug chemistry.png" },
    speaker: "quantum",
    text: "Yeah but I missed you so much!",
  },
  {
    sprites: { left: "engineer neutral.png", right: "Quantum physics neutral.png" },
    speaker: null,
    text: "*Quantum physics looks at Engineer-kun*",
  },
  {
    sprites: { left: "engineer neutral.png", right: "Quantum physics neutral.png" },
    speaker: "quantum",
    text: "who are you?",
  },
  {
    sprites: { left: "engineer neutral.png", right: "Quantum physics neutral.png" },
    speaker: "engineer",
    text: "I am Engineer-kun , First year here",
  },
  {
    sprites: { left: "engineer neutral.png", right: "quantum happy.png" },
    hop: true,
    speaker: "quantum",
    text: "Oh that's so lovely!",
  },
  {
    sprites: { left: "engineer neutral.png", right: "quantum happy.png" },
    speaker: "quantum",
    text: "Which means we are in the same semester!",
  },
  {
    sprites: { left: "engineer scared smile.png", right: "quantum happy.png" },
    speaker: "engineer",
    text: "Uhh...yeah , you are right",
  },
  {
    sprites: { left: "engineer scared smile.png", right: "quantum happy.png" },
    hop: true,
    speaker: "quantum",
    text: "Wait, let me show you around the campus!",
  },
  {
    sprites: { left: "engineer scared smile.png", right: "quantum happy.png" },
    speaker: "engineer",
    text: "Sure I guess?",
  },

  // ========================================================================
  // CLOCKTOWER CAMPUS TOUR (All Stem university exteriors/day01.webp)
  // ========================================================================
  {
    background: "All Stem university exteriors/day01.webp",
    bgm: "club_theme.mp3",
    clearSprites: true,
    sprites: { left: "engineer scared smile.png", right: "quantum happy.png" },
    speaker: null,
    text: "*Quantum physics joyfully grabs Engineer-kun and shows him the campus*",
  },
  {
    sprites: { left: "engineer neutral.png", right: "quantum teasing.png" },
    speaker: "quantum",
    text: "You see that Clocktower?",
  },
  {
    sprites: { left: "engineer neutral.png", right: "quantum flirt.png" },
    speaker: "quantum",
    text: "In quantum mechanics, time doesn't even move properly unless someone's observing it! Good thing I'm staring right at you so you don't disappear on me~",
  },

  // >>> PLAYER CHOICE 7 (HOW DO YOU REPLY TO QUANTUM PHYSICS?)
  {
    id: "choice7_prompt",
    speaker: null,
    text: "HOW DO YOU REPLY TO QUANTUM PHYSICS?",
    choices: [
      { label: "Point out that human eyes don't work like that", goto: "choice7_logic" },
      { label: "Tell her to keep staring until lunch break", goto: "choice7_stare" },
    ],
  },

  // [OPTION A: Point out that human eyes don't work like that]
  {
    id: "choice7_logic",
    sprites: { left: "engineer neutral.png", right: "quantum flirt.png" },
    speaker: "engineer",
    text: "Yeah, I don't think that's how human eyes work...",
  },
  {
    sprites: { left: "engineer neutral.png", right: "quantum teasing.png" },
    hop: true,
    speaker: "quantum",
    text: "*teasing* — Ehh, don't ruin the mood with Classical Physics logic~",
    next: "after_choice7",
  },

  // [OPTION B: Tell her to keep staring until lunch break]
  {
    id: "choice7_stare",
    sprites: { left: "engineer smug.png", right: "quantum flirt.png" },
    speaker: "engineer",
    text: "Just make sure you don't stop staring before lunch break.",
  },
  {
    sprites: { left: "engineer smug.png", right: "quantum flirt.png" },
    hop: true,
    speaker: "quantum",
    text: "*flirts* — Deal! My eyes are locked onto you 100% of the time now~",
    next: "after_choice7",
  },

  // Math arrives at the Clocktower
  {
    id: "after_choice7",
    sprites: { left: "engineer neutral.png", right: "quantum happy.png" },
    speaker: "engineer",
    text: "I won't disappear , don't worry. Though of course, it only applies to the Quantum level things",
  },
  {
    sprites: { left: "engineer neutral.png", center: "math serious.png", right: "quantum happy.png" },
    speaker: null,
    text: "*Maths walks slowly towards them*",
  },
  {
    sprites: { left: "engineer neutral.png", center: "math happy.png", right: "quantum happy.png" },
    speaker: "math",
    text: "(smiling sweetly, holding her notebook tightly) — You're a bit late for the canteen break, Engineer-kun, so I figured you must have taken a detour",
  },
  {
    sprites: { left: "engineer scared smile.png", center: "math happy.png", right: "quantum happy.png" },
    hop: true,
    speaker: "quantum",
    text: "(hugging Engineer-kun's arm) — Oh, hi Math! Don't be mad, I was just showing him the view!",
  },
  {
    sprites: { left: "engineer scared smile.png", center: "math serious.png", right: "quantum happy.png" },
    speaker: "engineer",
    text: "Yeah maths! I was just doing a casual campus tour with her since i was pretty new here",
  },
  {
    sprites: { left: "engineer scared smile.png", center: "math sad.png", right: "Quantum physics neutral.png" },
    speaker: "math",
    text: "But Engineer-kun , You promised me that you would go with me...",
  },
  {
    sprites: { left: "engineer scared.png", center: "math sad.png", right: "Quantum physics neutral.png" },
    speaker: "engineer",
    text: "Oh uhh Sure! Why not!",
  },
  {
    sprites: { left: "engineer scared.png", center: "math happy.png", right: "Quantum physics neutral.png" },
    speaker: null,
    text: "*Looks back at Quantum physics*",
  },
  {
    sprites: { left: "engineer scared smile.png", center: "math happy.png", right: "Quantum physics neutral.png" },
    speaker: "engineer",
    text: "Sorry , I will come with you later",
  },
  {
    sprites: { left: "engineer scared smile.png", center: "math happy.png", right: "quantum pout.png" },
    speaker: null,
    text: "*Quantum physics pouts*",
  },

  // ========================================================================
  // CANTEEN: SPAGHETTI & COMPUTER (canteen/Cafeteria_Day.png)
  // ========================================================================
  {
    background: "canteen/Cafeteria_Day.png",
    bgm: "study_calm.mp3",
    clearSprites: true,
    sprites: { left: "engineer neutral.png", right: "math happy.png" },
    speaker: null,
    text: "*In the canteen*",
  },
  {
    sprites: { left: "engineer neutral.png", right: "math happy.png" },
    speaker: "math",
    text: "What's your favourite food?",
  },
  {
    sprites: { left: "engineer neutral.png", right: "math happy.png" },
    speaker: "engineer",
    text: "A spaghetti?",
  },
  {
    sprites: { left: "engineer neutral.png", right: "math happy.png" },
    speaker: "math",
    text: "Guess what?",
  },
  {
    sprites: { left: "engineer neutral.png", right: "math happy.png" },
    hop: true,
    speaker: "math",
    text: "I made it JUST for you!",
  },
  {
    sprites: { left: "engineer scared smile.png", right: "math happy.png" },
    speaker: "engineer",
    text: "Wait... how did you already make it if you just asked me? Actually, never mind , thanks!! I love spaghetti!",
  },
  {
    sprites: { left: "engineer scared smile.png", right: "math happy.png" },
    speaker: "math",
    text: "Say , Aaa~!",
  },
  {
    sprites: { left: "engineer worried.png", right: "math happy.png" },
    speaker: "engineer",
    text: "You don't have to do that , though..",
  },
  {
    clearSprites: true,
    sprites: { center: "math feeding engineer pout.png" },
    speaker: "math",
    text: "*pouts* — So you don't want the spaghetti..?",
  },
  {
    sprites: { center: "math feeding engineer pout.png" },
    speaker: "engineer",
    text: "Ugh okay then , Aaa~!",
  },
  {
    sprites: { center: "math feeding engineer no pout.png" },
    speaker: null,
    text: "*Maths feeds Engineer-kun Spaghetti like a toddler*",
  },
  {
    sprites: { center: "math feeding engineer no pout.png" },
    speaker: "engineer",
    text: "That's SO tasty!",
  },
  {
    sprites: { center: "math feeding engineer no pout.png" },
    speaker: "engineer",
    text: "I feel like licking the plate!",
  },
  {
    sprites: { center: "math feeding engineer no pout.png" },
    speaker: null,
    text: "*Math smiles warmly*",
  },
  {
    bgm: "cs_synth.mp3",
    sprites: { left: "engineer scared.png", center: "computer arrogant.png", right: "math neutral.png" },
    hop: true,
    speaker: null,
    text: "*Suddenly, a food tray slams down onto the table right beside Engineer-kun's elbow. Computer stands there with a smug grin.*",
  },
  {
    sprites: { left: "engineer scared.png", center: "computer arrogant.png", right: "math neutral.png" },
    hop: true,
    speaker: "computer",
    text: "Hey Silly , Engineer-kun!",
  },
  {
    sprites: { left: "engineer soul.png", center: "computer happy.png", right: "math neutral.png" },
    speaker: "computer",
    text: "Remember i promised you that i would bother you whenever I want!",
  },
  {
    sprites: { left: "engineer soul.png", center: "computer arrogant.png", right: "math neutral.png" },
    speaker: "computer",
    text: "So since Physics is not here to save you now",
  },
  {
    sprites: { left: "engineer annoyed.png", center: "computer arrogant.png", right: "math neutral.png" },
    speaker: "computer",
    text: "I will poke you for as long as you're eating",
  },

  // >>> PLAYER CHOICE 8 (HOW DO YOU HANDLE COMPUTER INTERRUPTING LUNCH?)
  {
    id: "choice8_prompt",
    speaker: null,
    text: "HOW DO YOU HANDLE COMPUTER INTERRUPTING LUNCH?",
    choices: [
      { label: "Ask for five minutes of peace while eating", goto: "choice8_peace" },
      { label: "Tell her to let you finish the spaghetti first", goto: "choice8_spaghetti" },
    ],
  },

  // [OPTION A: Ask for five minutes of peace while eating]
  {
    id: "choice8_peace",
    sprites: { left: "engineer annoyed.png", center: "computer arrogant.png", right: "math neutral.png" },
    speaker: "engineer",
    text: "Seriously? Not even five minutes of peace during lunch?",
  },
  {
    sprites: { left: "engineer annoyed.png", center: "computer arrogant.png", right: "math neutral.png" },
    hop: true,
    speaker: "computer",
    text: "*arrogant* — Peace is not part of your subscription plan, Engineer-kun!",
    next: "after_choice8",
  },

  // [OPTION B: Tell her to let you finish the spaghetti first]
  {
    id: "choice8_spaghetti",
    sprites: { left: "engineer annoyed.png", center: "computer arrogant.png", right: "math neutral.png" },
    speaker: "engineer",
    text: "At least let me finish this plate of spaghetti first!",
  },
  {
    sprites: { left: "engineer annoyed.png", center: "computer scoff.png", right: "math neutral.png" },
    hop: true,
    speaker: "computer",
    text: "*scoffs* — Fine, chew faster then, slowpoke!",
    next: "after_choice8",
  },

  // After Choice 8: Math stares at Computer
  {
    id: "after_choice8",
    sprites: { left: "engineer annoyed.png", center: "computer neutral.png", right: "math serious.png" },
    speaker: "engineer",
    text: "Come on, I'm literally eating right now. You can't disturb someone while they're eating.",
  },
  {
    vignette: true,
    sprites: { left: "engineer scared.png", center: "computer neutral.png", right: "math creepy.png" },
    speaker: "math",
    text: "*stares at computer* — Go away",
  },
  {
    sprites: { left: "engineer scared.png", center: "computer angry.png", right: "math creepy.png" },
    speaker: "computer",
    text: "What? I didn't hear you",
  },
  {
    glitch: { intensity: "mild", duration: 380, text: "" },
    sprites: { left: "engineer scared.png", center: "computer scoff.png", right: "math creepy.png" },
    speaker: "math",
    text: "I said GO away",
  },
  {
    sprites: { left: "engineer scared.png", center: "computer angry.png", right: "math angry.png" },
    hop: true,
    speaker: "computer",
    text: "Oh so you're ordering me , now huh?\nI am the one who can Order!",
  },
  {
    vignette: false,
    sprites: { left: "engineer panic with coffee.png", center: "computer angry.png", right: "math angry.png" },
    hop: true,
    speaker: "engineer",
    text: "Okay ,Okay! Chill!",
  },
  {
    sprites: { left: "engineer panic with coffee.png", center: "computer neutral.png", right: "math serious.png" },
    speaker: "engineer",
    text: "I am leaving for now",
  },
  {
    sprites: { left: "engineer soul with coffee.png", center: "computer neutral.png", right: "math serious.png" },
    speaker: null,
    text: "*Looks at the canteen clock*",
  },
  {
    bgm: "panic_rush.mp3",
    sprites: { left: "engineer panic with coffee.png", center: "computer neutral.png", right: "math serious.png" },
    hop: true,
    speaker: "engineer",
    text: "Oh shit!\nI haven't done my chemistry work",
  },
  {
    sprites: { left: "engineer panic with coffee.png", center: "computer neutral.png", right: "math serious.png" },
    speaker: "engineer",
    text: "I'll be right back!",
  },
  {
    clearSprites: true,
    speaker: null,
    text: "*Engineer-kun leaves the canteen*",
  },

  // ========================================================================
  // LIBRARY TIME-SKIP (Library/library.png — NO SPRITES during time-skip!)
  // ========================================================================
  {
    background: "Library/library.png",
    bgm: "study_calm.mp3",
    clearSprites: true,
    speaker: null,
    text: "*After grabbing his chemistry notes from the lab, Engineer-kun spends the afternoon in a quiet corner of the campus library, trying to survive the rest of his first-day syllabus handouts*",
  },
  // 3:30 PM — Now Computer appears on screen
  {
    sprites: { right: "computer serious with messy hair.png" },
    speaker: null,
    text: "*Around 3:30 PM, a shadow falls across his table. Computer stands opposite to him, crossing her arms with her usual smug grin though her hair looks slightly messy, as if she hurried over*",
  },
  {
    sprites: { left: "engineer neutral.png", right: "computer serious with messy hair.png" },
    speaker: "engineer",
    text: "*blinking up from his notebook* — Oh, hey. You're still alive?",
  },
  {
    sprites: { left: "engineer neutral.png", right: "computer angry.png" },
    hop: true,
    speaker: "computer",
    text: "Excuse me?! What the hell is that supposed to mean?",
  },
  {
    sprites: { left: "engineer soul.png", right: "computer serious with messy hair.png" },
    speaker: "engineer",
    text: "Nothing, it's just... when I left the canteen, you and Math looked like you were two seconds away from throwing hands. How'd you even get away from her?",
  },
  {
    sprites: { left: "engineer soul.png", right: "computer scoff.png" },
    speaker: "computer",
    text: "*scoffs, rolling her eyes* — Please. That weirdo just stared at me like a statue for a few seconds and walked off without touching her tray. Honestly, she creeps me out a little, though nobody bosses ME around.",
  },

  // >>> PLAYER CHOICE 9 (HOW DO YOU REACT TO COMPUTER'S STORY?)
  {
    id: "choice9_prompt",
    speaker: null,
    text: "HOW DO YOU REACT TO COMPUTER'S STORY?",
    choices: [
      { label: "Agree that Math's stare was creepy", goto: "choice9_creepy" },
      { label: "Tease Computer that she ran away", goto: "choice9_ran" },
    ],
  },

  // [OPTION A: Agree that Math's stare was creepy]
  {
    id: "choice9_creepy",
    sprites: { left: "engineer scared smile.png", right: "computer serious with messy hair.png" },
    speaker: "engineer",
    text: "Yeah, Math's stare honestly gave me chills too.",
  },
  {
    sprites: { left: "engineer scared smile.png", right: "computer serious with messy hair.png" },
    speaker: "computer",
    text: "*serious* — Right? Something about her just doesn't compute normally.",
    next: "after_choice9",
  },

  // [OPTION B: Tease Computer that she ran away]
  {
    id: "choice9_ran",
    sprites: { left: "engineer smug.png", right: "computer serious with messy hair.png" },
    speaker: "engineer",
    text: "You sure you didn't just run away from her?",
  },
  {
    sprites: { left: "engineer smug.png", right: "computer overheat.png" },
    hop: true,
    speaker: "computer",
    text: "*angry* — I did NOT run away! It was a tactical relocation!",
    next: "after_choice9",
  },

  // After Choice 9: Computer helps with notes
  {
    id: "after_choice9",
    bgm: "cs_synth.mp3",
    sprites: { left: "engineer neutral.png", right: "computer serious with messy hair.png" },
    speaker: "engineer",
    text: "Huh. Weird. Still, you didn't have to track me down all the way to the library just to bother me again.",
  },
  {
    sprites: { left: "engineer neutral.png", right: "computer arrogant.png" },
    hop: true,
    speaker: "computer",
    text: "I didn't come here to bother you, idiot! okay, maybe a little. But Look at this mess. Are you seriously trying to write an M.Sc. assignment with high-school-level notes?! Move over. Only a computer genius like me , could do this in a fraction of a second",
  },
  {
    sprites: { left: "engineer neutral.png", right: "computer serious with messy hair.png" },
    speaker: null,
    text: "*She snatches his pen, scribbles down a clean, structured outline in less than thirty seconds, and slides the notebook back across the table*",
  },
  {
    sprites: { left: "engineer neutral.png", right: "computer happy.png" },
    speaker: "computer",
    text: "There. I refuse to let someone in my first-semester batch fail on Day 1.it makes the whole group look bad. Consider this a favor, and tomorrow morning, you owe me a coffee before the first lecture. Don't be late!",
  },
  {
    sprites: { left: "engineer smug with coffee.png", right: "computer happy.png" },
    speaker: "engineer",
    text: "*looking down at the neat handwriting, genuinely surprised* — Oh, thanks. Actually pretty helpful of you. Sure, I'll grab you one tomorrow.",
  },

  // ========================================================================
  // CLIMAX: ANONYMOUS VS. COMPUTER (All Stem university exteriors/evening01.webp)
  // ========================================================================
  {
    background: "All Stem university exteriors/evening01.webp",
    bgm: "math_eerie.mp3",
    clearSprites: true,
    speaker: null,
    text: "*The afternoon sun covers the entire campus and Engineer-kun leaves*",
  },
  {
    sprites: { center: "computer serious.png" },
    speaker: null,
    text: "*An anonymous person confronts computer-chan before she can leave the college*",
  },
  {
    sprites: { center: "computer serious.png" },
    speaker: "computer",
    text: "You're doing something fishy aren't you?",
  },
  {
    sprites: { center: "computer serious.png" },
    speaker: "computer",
    text: "Ever since you met Engineer-kun, The world started\naltering",
  },
  {
    glitch: { intensity: "mild", duration: 420, text: ".chr ERROR" },
    sprites: { center: "computer serious with messy hair.png" },
    speaker: "computer",
    text: "Especially the glitches you are doing to others \".chr files\"",
  },
  {
    sprites: { center: "computer serious with messy hair.png" },
    speaker: "computer",
    text: "I thought it was happening because of an unknown anomaly",
  },
  {
    sprites: { center: "computer angry.png" },
    speaker: "computer",
    text: "But I was SO wrong",
  },
  {
    sprites: { center: "computer serious with messy hair.png" },
    speaker: "computer",
    text: "The anomaly is not unknown at all",
  },
  {
    sprites: { center: "computer scared with messy hair.png" },
    speaker: "computer",
    text: "Infact , the anomaly is actually standing infront of me",
  },
  {
    vignette: true,
    sprites: { center: "computer scared with messy hair.png" },
    speaker: null,
    text: "*The anonymous person gives her a death glare*",
  },
  {
    glitch: { intensity: "mild", duration: 450, text: "ENTITY_FOUND" },
    sprites: { center: "computer scared with messy hair.png" },
    speaker: "anonymous",
    text: "So you know it's a game?",
  },
  {
    sprites: { center: "computer scared with messy hair.png" },
    speaker: "anonymous",
    text: "I never expected you to figure it all out on day 1",
  },
  {
    sprites: { center: "computer scared with messy hair.png" },
    speaker: "anonymous",
    text: "That's honestly so impressive",
  },
  {
    sprites: { center: "computer scared with messy hair.png" },
    speaker: "anonymous",
    text: "But since you now know it",
  },
  {
    sprites: { center: "computer scared with messy hair.png" },
    speaker: "anonymous",
    text: "I can't spare you either",
  },
  {
    bgm: "panic_glitch.mp3",
    glitch: { intensity: "heavy", duration: 700, text: "CMD.EXE // OPEN", vignette: true, keepVignette: true },
    sprites: { center: "computer panic.png" },
    speaker: null,
    text: "*Anonymous person opens computer's command prompt*",
  },
  {
    terminal: true,
    glitch: {
      intensity: "heavy",
      duration: 1800,
      text: "ackermann(4, 2) // STACK_OVERFLOW",
      vignette: true,
      keepVignette: true,
    },
    sprites: { center: "computer scared with messy hair.png" },
    speaker: "anonymous",
    text: "import sys\n\nsys.setrecursionlimit(10**6)\n\ndef ackermann(m, n):\n    if m == 0:\n        return n + 1\n    elif n == 0:\n        return ackermann(m - 1, 1)\n    else:\n        return ackermann(m - 1, ackermann(m, n - 1))\n\nprint(ackermann(4, 2))",
  },
  {
    glitch: {
      intensity: "heavy",
      duration: 1200,
      text: "CRITICAL_OS_FAILURE",
      vignette: true,
      persistBox: true,
      keepVignette: true,
    },
    sprites: { center: "computer falling.png" },
    hop: true,
    speaker: "computer",
    text: "NO , YOU CAN'T DO THIS TO ME!!",
  },
  {
    glitch: {
      intensity: "heavy",
      duration: 1200,
      text: "MEMORY_CORRUPTED",
      vignette: true,
      persistBox: true,
      keepVignette: true,
    },
    sprites: { center: "computer falling.png" },
    hop: true,
    speaker: "computer",
    text: "NOO!!!",
  },
  {
    glitch: {
      intensity: "heavy",
      duration: 1500,
      text: "FATAL_EXCEPTION // 0x0000DEAD",
      vignette: true,
      persistBox: true,
      keepVignette: true,
    },
    sprites: { center: "computer dead.png" },
    speaker: null,
    text: "*Starts dying from the crashdown of her OS*",
  },
  {
    background: "black",
    bgm: "sad_emotion.mp3",
    clearSprites: true,
    vignette: false,
    speaker: null,
    text: "*The screen cuts to black*",
  },
  {
    background: "black",
    clearSprites: true,
    vignette: false,
    speaker: null,
    text: "*The next day*",
    end: {
      title: "Chapter 1 Complete — To Be Continued in Chapter 2...",
      subtitle: "Thank you for playing The Quintessential STEM-tuplets!",
    },
  },
];
