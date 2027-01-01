/* ==========================================================================
   THE QUINTESSENTIAL STEM-TUPLETS — Chapter 1 (script.js)
   Exact word-for-word Chapter 1 script + all 5 Player Choice branches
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
};

/* ==========================================================================
   CHAPTER 1 SCRIPT (WORD-FOR-WORD FROM ATTACHED .TXT SCRIPT)
   ========================================================================== */

window.SCRIPT = [
  // ========================================================================
  // OPENING: HOME BEDROOM (Home/Bedroom_Day.png, panic_rush.mp3)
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
    sprites: { center: "engineer panic.png" },
    hop: true,
    speaker: null,
    text: "On the very first day of classes, you wake up way too late and start panicking around your room because you had a very wonderful dream of eating five-Michelin-star French spaghetti.",
  },
  {
    sprites: { center: "engineer panic.png" },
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
    sprites: { left: "engineer panic.png", right: "biology neutral.png" },
    hop: true,
    speaker: "engineer",
    text: "OH MY GOD!! THEN LET ME ORDER A CAB RIGHT NOW! WE WOULD ARRIVE RIGHT ON TIME IF WE TAKE ONE!!",
  },
  {
    sprites: { left: "engineer panic.png", right: "biology sad.png" },
    speaker: "biology",
    text: "You really don't have to do all of that for me... You probably don't even know which college I am going to...",
  },
  {
    sprites: { left: "Engineer neutral.png", right: "biology neutral.png" },
    speaker: "engineer",
    text: "Oh yeah... uhh, right! That makes sense! Then tell me, what is the name of your college? I will pay for the entire cab ride altogether, so don't worry about it.",
  },
  {
    background: "Car interior/car interior.png",
    bgm: "study_calm.mp3",
    sprites: { left: "Engineer neutral.png", right: "biology blush.png" },
    speaker: "biology",
    text: "It is actually... STEM University.",
  },
  {
    sprites: { left: "Engineer neutral.png", right: "biology blush.png" },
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
    sprites: { left: "Engineer neutral.png", right: "biology neutral.png" },
    speaker: "engineer",
    text: "Oh yeah... uhh, right! That makes sense! Then tell me, what is the name of your college?",
  },
  {
    sprites: { left: "Engineer neutral.png", right: "biology blush.png" },
    speaker: "biology",
    text: "It is actually... STEM University.",
  },
  {
    sprites: { left: "Engineer neutral.png", right: "biology blush.png" },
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
    sprites: { left: "Engineer neutral.png", right: "biology neutral.png" },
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
    sprites: { left: "Engineer neutral.png", right: "biology sad.png" },
    speaker: "biology",
    text: "I see... It is my very first day here, so everything feels a bit scary for me... and *halts midway, unable to speak another word*",
  },
  {
    bgm: "cs_synth.mp3",
    sprites: { left: "Engineer neutral.png", center: "computer neutral.png", right: "biology sad.png" },
    speaker: null,
    text: "*Computer intervenes in their conversation*",
  },
  {
    sprites: { left: "engineer panic.png", center: "computer arrogant.png", right: "biology sad.png" },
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
    sprites: { left: "Engineer neutral.png", center: "computer neutral.png", right: "biology neutral.png" },
    speaker: "engineer",
    text: "Fine, I introduce myself as Engineer-kun.\nIt is quite a basic name, so please don't expect much from me at all.",
  },
  {
    speaker: "engineer",
    text: "Besides, I am definitely not the best guy you can talk to regarding random things, because most of the things related to me are REALLY ordinary.",
  },
  {
    sprites: { left: "Engineer neutral.png", center: "computer angry.png", right: "biology neutral.png" },
    hop: true,
    speaker: "computer",
    text: "That was an UNBELIEVABLY pale introduction!",
  },
  {
    sprites: { left: "Engineer neutral.png", center: "computer angry.png", right: "biology neutral.png" },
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
    sprites: { left: "Engineer neutral.png", center: "computer happy.png", right: "biology neutral.png" },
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
    sprites: { left: "Engineer neutral.png", center: "computer neutral.png", right: "biology neutral.png" },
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
    sprites: { left: "Engineer neutral.png", center: "computer neutral.png", right: "biology neutral.png" },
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
    sprites: { left: "Engineer neutral.png", center: "computer neutral.png", right: "physics neutral.png" },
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
    sprites: { left: "Engineer neutral.png", center: "computer happy.png", right: "physics neutral.png" },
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
    sprites: { left: "Engineer neutral.png", right: "physics neutral.png" },
    speaker: null,
    text: "*Engineer-kun goes with Physics out into the hallway*",
  },
  {
    speaker: "engineer",
    text: "Why did you help me back there? And more importantly... how do you already know my name?",
  },
  {
    sprites: { left: "Engineer neutral.png", right: "physics angry.png" },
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
    sprites: { left: "Engineer neutral.png", right: "physics neutral.png" },
    speaker: "engineer",
    text: "Fine—fine! I completely understand, but it is rather weird that Biology decided to help me out like that. I guess I could thank her properly later.",
  },
  {
    sprites: { left: "Engineer neutral.png", right: "pouty physics.png" },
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
    sprites: { left: "Engineer neutral.png", center: "math neutral.png", right: "physics neutral.png" },
    hop: true,
    speaker: "math",
    text: "Hey, Physics! Have you completed the Physics assignment yet? I am literally dying on the Special Relativity part!",
  },
  {
    sprites: { left: "Engineer neutral.png", center: "math sad.png", right: "physics neutral.png" },
    speaker: "physics",
    text: "Oh yeah, that shit was super easy though.",
  },
  {
    speaker: "physics",
    text: "I am honestly surprised that you haven't completed it so far, Maths.",
  },
  {
    bgm: "club_theme.mp3",
    sprites: { left: "Engineer neutral.png", center: "math happy.png", right: "physics neutral.png" },
    speaker: "math",
    text: "*looks at Engineer-kun* — By the way, who is he?",
  },
  {
    sprites: { left: "Engineer neutral.png", center: "math neutral.png", right: "physics neutral.png" },
    speaker: "physics",
    text: "Oh, him? He was just a poor child getting bothered by Computer. His name is Engineer-kun.",
  },
  {
    sprites: { left: "engineer panic.png", center: "math neutral.png", right: "physics neutral.png" },
    speaker: "engineer",
    text: "Hey, I am not a poor child! It wasn't like I was going to just stand there and tolerate her yapping all day.",
  },
  {
    sprites: { left: "engineer panic.png", center: "math happy.png", right: "physics neutral.png" },
    speaker: "math",
    text: "*giggles* — You look really cute, actually, and your face matches the golden ratio.",
  },
  {
    sprites: { left: "engineer soul.png", center: "math happy.png", right: "physics neutral.png" },
    speaker: "engineer",
    text: "Oh, thanks, I guess, but I didn't even comb my hair properly today, actually.",
  },
  {
    sprites: { left: "Engineer neutral.png", center: "math happy.png", right: "physics neutral.png" },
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
    sprites: { left: "Engineer neutral.png", center: "math happy.png", right: "physics neutral.png" },
    speaker: "engineer",
    text: "Sure, I don't mind.",
  },
  {
    sprites: { left: "Engineer neutral.png", center: "math happy.png", right: "physics neutral.png" },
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
    sprites: { left: "Engineer neutral.png" },
    speaker: "engineer",
    text: "I guess I could ask Biology about it since she seems smart.",
  },
  {
    speaker: null,
    text: "*Engineer-kun looks around for Biology*",
  },
  {
    sprites: { left: "Engineer neutral.png", right: "chemistry neutral.png" },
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
    sprites: { left: "Engineer neutral.png", right: "chemistry smirk.png" },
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
    sprites: { left: "Engineer neutral.png", right: "chemistry neutral.png" },
    speaker: "engineer",
    text: "Oh, nice! Mind if you help me with some of this chemistry work?",
  },
  {
    sprites: { left: "Engineer neutral.png", right: "chemistry smirk.png" },
    speaker: "chemistry",
    text: "You are very lucky, because I heavily specialize in the subject of chemistry. But first, we have to go down to the chemistry lab. I suppose you could come along with me, since I also have to show you a physical demonstration of the reactions.",
  },
  {
    background: "School Science Lab/school_science_lab_day01.webp",
    sprites: { left: "engineer smug.png", right: "chemistry smirk.png" },
    speaker: "engineer",
    text: "Sure, let's go.",
    end: {
      title: "To Be Continued in Part 2: The Chemistry Lab...",
      subtitle: "Thanks for playing Chapter 1 of The Quintessential STEM-tuplets!",
    },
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
    background: "School Science Lab/school_science_lab_day01.webp",
    sprites: { left: "engineer smug.png", right: "chemistry smirk.png" },
    speaker: "engineer",
    text: "Sure, let's go.",
    end: {
      title: "To Be Continued in Part 2: The Chemistry Lab...",
      subtitle: "Thanks for playing Chapter 1 of The Quintessential STEM-tuplets!",
    },
  },
];
