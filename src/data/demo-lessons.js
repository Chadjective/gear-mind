import { astrolabLessonContent } from './astrolab-37-lessons';
import { mpcLessonContent } from './mpc-key-37-lessons';
import { op1LessonContent } from './op1-lessons';
import { fm1LessonContent } from './fm1-lessons';
import { fm1SloopLessonContent } from './fm1-sloop-lessons';

export const demoLessonContent = {
  'lesson-1-1': {
    conceptExplanation: "The Hydrasynth Deluxe has two **OLED displays** that act as your windows into the synth's brain. Think of the **Left display** as your \"where am I?\" screen — it shows the current patch on the Home page, plus graphics and messages while you edit. The **Right display** is your \"what am I editing?\" screen — it shows parameters for whatever section you're working in.\n\nYou'll also notice two kinds of button lettering. **Orange-lettered buttons** open pages, such as **[OSC 1]**, **[SAVE]** or **[BROWSE]** (like choosing a chapter in a book). **White-lettered buttons** do things right away, such as **[HOME]**, **[EXIT]**, **[INIT]** or the arpeggiator's **[ON]**.\n\nThe most important button on the entire synth is **[HOME]**. No matter where you are or how lost you feel, pressing **[HOME]** brings you back to the main screen. Think of it as your safety net — you can always get back to familiar ground.",
    steps: [
      { order: 1, instruction: "Press **[SINGLE]** (below the Master Volume knob), then find the small **Left display** in the Main Systems section, under the big Patch knob, and the wide **Right display** beside it in Master Control.", tip: "They're the two brightest screens on the panel, usually showing text and numbers." },
      { order: 2, instruction: "Look at the **Left display**. It shows your current **patch name** and **patch number** (like A001).", tip: null },
      { order: 3, instruction: "Now look at the **Right display**. It shows parameters for the currently selected section. Right now it might show the Home page with **Macro** assignments.", tip: null },
      { order: 4, instruction: "Press **[HOME]**, below the Left display at the bottom of the **Main Systems** section. Watch the Right display return to the Home page.", tip: "[HOME] always brings you back. If a note gets stuck, hold [SHIFT] and press [HOME] (marked PANIC)." },
      { order: 5, instruction: "Press an **orange-lettered button** in the **Module Select** section, such as **[OSC 1]** or **[FILTER 1]**. Notice how the Right display changes to show that section's parameters.", tip: "The white [FILTER 1] in Filter Controls is different: it only chooses which filter the panel knobs control." },
      { order: 6, instruction: "Press **[HOME]** again to return to the main screen.", tip: "Get comfortable pressing [HOME] often. It's the fastest way to reorient yourself." }
    ],
    exercise: {
      title: "Navigation Challenge",
      description: "Press 5 different Module Select buttons one after another, observing how the Right display changes each time. After each one, press [HOME] to return. Try to do this smoothly without hesitation.",
      successCriteria: "You can press any Module Select button and then return to Home within 3 seconds."
    },
    selfCheckQuestions: [
      { id: "q1", question: "Can you return to the Home screen from anywhere by pressing one button?", type: "yes_no", options: null, correctAnswer: "yes" },
      { id: "q2", question: "Which display shows the current patch name?", type: "multiple_choice", options: ["Left display", "Right display", "Both displays"], correctAnswer: 0 }
    ],
    nextSteps: "Now that you can navigate confidently, let's learn how to browse through the Hydrasynth's patches in the next lesson: Browsing Patches."
  },
  'lesson-1-2': {
    conceptExplanation: "The Hydrasynth Deluxe has **1,024 patches** organized into **8 banks** (labeled A through H), with 128 patches in each bank. That's a lot of sounds to explore!\n\nThe main way to move through patches is the **Patch knob** — a large encoder near the left display. Turning it one click at a time moves through patches sequentially (A001, A002, A003...). But scrolling through all 1,024 one by one would take forever.\n\nThat's where **bank jumping** comes in. Hold **[SHIFT]** and turn the **Patch knob** to leap between banks instantly. And for even more control, the **Browser** (accessed with the **[BROWSE]** button) lets you sort and filter patches by category, giving you a bird's-eye view of everything available.",
    steps: [
      { order: 1, instruction: "Find the **Patch knob** — it's the large knob near the **Left display**.", tip: "It's usually the most prominent knob on the left side of the panel." },
      { order: 2, instruction: "Turn the **Patch knob** slowly to the right. Watch the patch name and number change on the Left display.", tip: "Each click = one patch. Listen to how each patch sounds different." },
      { order: 3, instruction: "Hold **[SHIFT]** (beside [HOME]) and turn the **Patch knob**. Notice how you now jump between entire banks (A, B, C...).", tip: "Banks starting with M are Multi parts. Keep turning to get back to A–H." },
      { order: 4, instruction: "Press the **[BROWSE]** button to open the Patch Browser on the Right display.", tip: null },
      { order: 5, instruction: "Turn **Control knob 4** to set **Find By** to **Patch #**, **Name** or **Category**. In Category, **Control knob 3** picks the category and **Control knob 1** scrolls through its patches.", tip: "Categories like 'Pad', 'Lead', 'Bass' help you find specific types of sounds quickly." },
      { order: 6, instruction: "Turn **Control knob 1** (or the Patch knob) to select a patch, then play it. There is no separate confirm step.", tip: null },
      { order: 7, instruction: "Set **Find By** back to **Patch #**, then press **[HOME]** to return to the normal view.", tip: "The sort order also affects the Home page, including bank jumps." }
    ],
    exercise: {
      title: "Bank Explorer",
      description: "Visit all 8 banks (A through H) using SHIFT + Patch knob. In each bank, listen to the first patch. Try to identify which bank has your favorite sounds. Then use the Browser to find a patch categorized as 'Pad'.",
      successCriteria: "You can jump to any bank within 5 seconds and find a specific category in the Browser."
    },
    selfCheckQuestions: [
      { id: "q1", question: "How many banks does the Hydrasynth Deluxe have?", type: "multiple_choice", options: ["4 banks", "8 banks", "16 banks"], correctAnswer: 1 },
      { id: "q2", question: "Can you jump directly between banks without scrolling through every patch?", type: "yes_no", options: null, correctAnswer: "yes" }
    ],
    nextSteps: "Great — you can now find any sound on the Hydrasynth. Next, let's learn how to save your own patches so you never lose your work: Saving Your Work."
  },
  'lesson-1-3': {
    conceptExplanation: "Edits you make to a patch are temporary until you save them. The **[SAVE]** button opens a single page where you choose where the patch goes, what it is called, what **category** it belongs to and what **color** lights the wheels and Patch knob.\n\nThe Hydrasynth ships with **Memory Protect** turned on, so your first attempt may show a “Protection is On!” message. You turn it off once in **System Setup**. Saving replaces whatever is in the target location, so check the name of the target before you confirm.",
    steps: [
      { order: 1, instruction: "Press **[SYSTEM SETUP]** and turn **Control knob 4** to set **Memory Protect** to Off.", tip: "The setting is remembered after power off. Turn it back on if others will handle your synth." },
      { order: 2, instruction: "Press **[EXIT]** to keep the setting, then load a patch and change something, such as the filter **Cutoff**.", tip: null },
      { order: 3, instruction: "Press **[SAVE]** to open the Save page.", tip: null },
      { order: 4, instruction: "Turn **Control knob 5** to choose a bank and **Control knob 1** to choose a location. Check the **name of the current target**, because it will be replaced.", tip: "Hold [SHIFT] while turning Control knob 1 to jump 10 locations." },
      { order: 5, instruction: "Name the patch: turn **Control knob 2** to pick a character and press **Control button 2** to move to the next one.", tip: "[SHIFT] + Control knob 2 jumps between blanks, numbers, capitals, lower case and symbols. You get up to 16 characters." },
      { order: 6, instruction: "Turn **Control knob 3** to pick a **Category**, such as Pad or Bass.", tip: null },
      { order: 7, instruction: "Turn **Control knob 8** to pick one of the 32 **colors**.", tip: null },
      { order: 8, instruction: "Press **[SAVE]** again to write the patch.", tip: null }
    ],
    exercise: {
      title: "Make It Yours",
      description: "Change a pad sound slightly, then save it to a location you don't mind overwriting, with your own name, the Pad category and a color you like. Switch to another patch and then come back to it.",
      successCriteria: "Your patch loads with your name, your edit and your chosen color."
    },
    selfCheckQuestions: [
      { id: "q1", question: "What setting can block you from saving?", type: "multiple_choice", options: ["Memory Protect", "Keytrack", "Sustain"], correctAnswer: 0 },
      { id: "q2", question: "Does saving replace the patch already in the target location?", type: "yes_no", options: null, correctAnswer: "yes" }
    ],
    nextSteps: "Next, put your best sounds within one button press: Using Favorites."
  },
  'lesson-1-4': {
    conceptExplanation: "**Favorites** are shortcuts to patches. Adding a patch to Favorites does not move or copy it. There are **16 pages** (the manual also calls them banks or groups) of **8 slots**, 128 in all, and one patch can appear in several slots.\n\nYou **assign** favorites from the Browser, and you **play** them from a separate screen opened with **[SHIFT] + [BROWSE]**, which works from any other page.",
    steps: [
      { order: 1, instruction: "In Single mode, press **[HOME]** and select a patch you like.", tip: "Choose the patch first. The Patch knob and arrows are locked on the assign page." },
      { order: 2, instruction: "Press **[BROWSE]**, then press **Control button 8** to open **Favorite Assign**.", tip: null },
      { order: 3, instruction: "Press the **Control button** (1–8) for the slot you want. If the patch name does not appear, hold the button until it does. The LED ring flashes to confirm.", tip: "This replaces any favorite already in that slot." },
      { order: 4, instruction: "Press **Page Down** to move to another of the 16 pages and assign the patch there too.", tip: "The Left display shows which page you are on." },
      { order: 5, instruction: "Press **[HOME]**, choose another patch and repeat until you have three favorites.", tip: null },
      { order: 6, instruction: "Hold **[SHIFT]** and press **[BROWSE]** to open your Favorites.", tip: null },
      { order: 7, instruction: "Press each **Control button** to jump between your favorites.", tip: "The active patch's button and name are brightly lit." }
    ],
    exercise: {
      title: "Three-Sound Switcher",
      description: "Put a pad, a lead and a bass in slots 1–3 of the first page. Play a few notes on each, switching only from the Favorites screen.",
      successCriteria: "You can switch between all three without turning the Patch knob."
    },
    selfCheckQuestions: [
      { id: "q1", question: "Which buttons open your Favorites?", type: "multiple_choice", options: ["[SHIFT] + [BROWSE]", "[SHIFT] + [SAVE]", "[INIT] + [BROWSE]"], correctAnswer: 0 },
      { id: "q2", question: "Can the same patch sit in more than one favorite slot?", type: "yes_no", options: null, correctAnswer: "yes" }
    ],
    nextSteps: "Now combine browsing and favorites in the Mini-Project: Build Your Setlist."
  },
  'lesson-1-5': {
    conceptExplanation: "A **setlist** is the sounds you need, in the order you need them. With **Favorites**, the 8 Control buttons become your 8 songs or sections, left to right.\n\nThis project uses what you have learned: moving between **banks**, sorting in the **Browser**, and assigning **Favorites**. Because a favorite only points at a patch, you can rearrange your setlist freely without touching the patches themselves.",
    steps: [
      { order: 1, instruction: "Write down 8 moments in a set, such as intro pad, verse keys, chorus lead and bass drop.", tip: null },
      { order: 2, instruction: "With **Find By** set to **Patch #**, hold **[SHIFT]** and turn the **Patch knob** to tour all 8 banks, noting patches that fit each moment.", tip: null },
      { order: 3, instruction: "Press **[BROWSE]** and set **Find By** to Category to look for missing sounds. When done, turn **Control knob 4** back to **Patch #**.", tip: "Control knob 3 chooses the category. The sort order also affects the Home page." },
      { order: 4, instruction: "Select the first patch on the Home page, press **[BROWSE]**, press **Control button 8**, then choose an empty page with the **Page** buttons and press **Control button 1** there.", tip: "Using an empty page keeps your earlier favorites." },
      { order: 5, instruction: "Repeat for the other seven patches, using **Control buttons 2–8** in performance order.", tip: null },
      { order: 6, instruction: "Hold **[SHIFT]**, press **[BROWSE]** and play through your setlist from button 1 to button 8.", tip: null }
    ],
    exercise: {
      title: "Run the Set",
      description: "Have someone call out moments from your list in random order and switch to each sound.",
      successCriteria: "You reach any of the 8 favorites within 10 seconds."
    },
    selfCheckQuestions: [
      { id: "q1", question: "How many favorites fit on one page?", type: "multiple_choice", options: ["4", "8", "16"], correctAnswer: 1 },
      { id: "q2", question: "Does reordering favorites change where the patches are stored?", type: "multiple_choice", options: ["No", "Yes"], correctAnswer: 0 }
    ],
    nextSteps: "You can find and organize sounds. Now start building them: What Are Oscillators?"
  },
  'lesson-2-1': {
    conceptExplanation: "An **oscillator** produces the raw tone of a patch. Everything else, including filters, envelopes and effects, shapes what the oscillators generate.\n\nEach voice has **3 oscillators**. Oscillators 1 and 2 can work in **Single** or **WaveScan** mode. Oscillator 3 has Single mode only. To learn what an oscillator does without anything else in the way, start from an **initialized** patch, which plays a plain saw wave from Oscillator 1.",
    steps: [
      { order: 1, instruction: "Press **[SINGLE]** to make sure you are in Single mode, and save anything you want to keep. Initializing erases unsaved edits.", tip: null },
      { order: 2, instruction: "Press **[INIT]** twice to initialize the patch.", tip: null },
      { order: 3, instruction: "Hold a key and listen. This is a bare **saw wave**.", tip: null },
      { order: 4, instruction: "Press **[OSC 1]** to see its parameters on the Right display.", tip: null },
      { order: 5, instruction: "Find **Wave**, **Semi**, **Cents** and **Keytrack**, and turn the knob next to **Wave** while holding a key.", tip: "The Left display draws the waveform you choose." },
      { order: 6, instruction: "Press **[HOME]** when you are done.", tip: null }
    ],
    exercise: {
      title: "Blank Slate",
      description: "Initialize a patch, open Oscillator 1 and try three different waves. Describe each in one word.",
      successCriteria: "You can get from any patch to a bare oscillator without help."
    },
    selfCheckQuestions: [
      { id: "q1", question: "How do you initialize a whole patch?", type: "multiple_choice", options: ["Press [INIT] twice", "Press [SAVE] twice", "Hold [HOME]"], correctAnswer: 0 },
      { id: "q2", question: "Does Oscillator 3 have a WaveScan mode?", type: "multiple_choice", options: ["No", "Yes"], correctAnswer: 0 }
    ],
    nextSteps: "Next, hear how different shapes sound: Exploring Waveforms."
  },
  'lesson-2-2': {
    conceptExplanation: "A **waveform** is the shape of the oscillator's cycle, and the shape decides which **harmonics** you hear. A **sine** is pure and soft, a **triangle** is slightly brighter, a **saw** is bright and full, and a **square** is hollow. A saw contains all harmonics; a square contains only the odd ones.\n\nThe Hydrasynth offers **219 waveforms**. The first group, **Classic**, holds the familiar shapes; other groups such as Horizon, Spect A and Vokz give more unusual colors.",
    steps: [
      { order: 1, instruction: "Press **[INIT]** twice, then **[OSC 1]**.", tip: null },
      { order: 2, instruction: "Set **Wave** to **Sine** and hold a low note.", tip: null },
      { order: 3, instruction: "Change **Wave** to **Triangle**, then **Saw**, then **Square**, holding the same note each time.", tip: "Listen for brightness and hollowness." },
      { order: 4, instruction: "Keep turning past the classic shapes and try a wave from **Horizon**, **Spect A** and **Vokz**.", tip: "Hold [SHIFT] while turning to jump between wave groups." },
      { order: 5, instruction: "Pick the wave you like best for an ambient pad and write down its name.", tip: null }
    ],
    exercise: {
      title: "Blind Listening",
      description: "Have a friend switch between Sine, Saw and Square while you look away. Name each one.",
      successCriteria: "You identify all three by ear three times in a row."
    },
    selfCheckQuestions: [
      { id: "q1", question: "Which wave is the purest?", type: "multiple_choice", options: ["Sine", "Saw", "Square"], correctAnswer: 0 },
      { id: "q2", question: "Does a square wave contain only odd harmonics?", type: "yes_no", options: null, correctAnswer: "yes" }
    ],
    nextSteps: "Next, set the pitch of your oscillators: Tuning Controls."
  },
  'lesson-2-3': {
    conceptExplanation: "**Semi** tunes an oscillator in semitones, up to 36 either way. **Cents** fine-tunes within a semitone, up to 50 either way. There are 100 cents in a semitone.\n\n**Keytrack** sets how much the keyboard changes the pitch. At **100%** the keys play normally. At **0%** every key plays the same pitch, which is what you want for a drone. At **200%** one octave of keys covers two octaves of pitch.",
    steps: [
      { order: 1, instruction: "Press **[INIT]** twice, then **[OSC 1]**.", tip: null },
      { order: 2, instruction: "Hold a note and change **Semi**. Hold **[SHIFT]** while turning to jump a full octave.", tip: null },
      { order: 3, instruction: "Return **Semi** to 0: hold **[INIT]** and press the **Control button** next to Semi.", tip: "This resets any parameter to its default." },
      { order: 4, instruction: "Change **Cents** slowly and notice how small the steps are.", tip: null },
      { order: 5, instruction: "Set **Keytrack** to **0%** and play keys across the keyboard. The pitch stays put.", tip: null }
    ],
    exercise: {
      title: "Fixed Drone",
      description: "Make a drone that sits an octave below normal: set Semi to -12 and Keytrack to 0%.",
      successCriteria: "Any key you press produces the same low pitch."
    },
    selfCheckQuestions: [
      { id: "q1", question: "Which control is for coarse tuning?", type: "multiple_choice", options: ["Semi", "Cents", "Keytrack"], correctAnswer: 0 },
      { id: "q2", question: "At 0% Keytrack, do all keys play the same pitch?", type: "yes_no", options: null, correctAnswer: "yes" }
    ],
    nextSteps: "Next, move between waveforms with WaveScan."
  },
  'lesson-2-4': {
    conceptExplanation: "In **WaveScan** mode an oscillator holds a **Wavelist** of up to **8 waveforms** and morphs smoothly between them. A **WaveScan** position of 1.0 is the first wave, 2.0 is the second, and 1.5 is halfway between.\n\nMoving that position by hand changes the tone gradually. An **LFO**, a slow repeating control signal, can move it for you, which is a simple recipe for evolving ambient sounds.",
    steps: [
      { order: 1, instruction: "Press **[INIT]** twice, then **[OSC 1]**.", tip: null },
      { order: 2, instruction: "Turn **Control knob 1** to switch the oscillator **Mode** to **WaveScan**.", tip: null },
      { order: 3, instruction: "Press **Control button 2** to open **Wavelist Edit**.", tip: null },
      { order: 4, instruction: "Set the first four slots to **Sine**, **Triangle**, **Saw** and **Square**, one per Control knob.", tip: "Press a slot's Control button to hear that wave alone. Slot 1 cannot be Off or Silence." },
      { order: 5, instruction: "Set any remaining slots to **Off**.", tip: null },
      { order: 6, instruction: "Press **[EXIT]** to return to the Osc 1 page, hold a note and slowly turn **WaveScan** from 1.0 to 4.0.", tip: null }
    ],
    exercise: {
      title: "Slow Morph",
      description: "Play a sustained note and take 10 seconds to move WaveScan from the first wave to the last and back.",
      successCriteria: "The tone changes smoothly and you can name which wave you are near."
    },
    selfCheckQuestions: [
      { id: "q1", question: "How many waveforms fit in a Wavelist?", type: "multiple_choice", options: ["4", "8", "16"], correctAnswer: 1 },
      { id: "q2", question: "Does a position of 1.5 blend waves 1 and 2?", type: "yes_no", options: null, correctAnswer: "yes" }
    ],
    nextSteps: "Next, make the sound bigger: Layering Oscillators."
  },
  'lesson-2-5': {
    conceptExplanation: "Two oscillators slightly out of tune with each other drift in and out of phase. You hear this as movement and width, often called **thickness**. It takes only a few **cents**.\n\nThe **Mixer** sets how loud each source is. Page 1 holds levels, and page 2 holds the **pan** position of the oscillators, so you can also spread them across the stereo field.",
    steps: [
      { order: 1, instruction: "Press **[INIT]** twice.", tip: null },
      { order: 2, instruction: "Press **[MIXER]** and raise the **Osc 2** level with **Control knob 2** until it matches Osc 1.", tip: "Hold [SHIFT] while turning for fine steps." },
      { order: 3, instruction: "Press **[OSC 2]** and set **Cents** to about **+7**.", tip: null },
      { order: 4, instruction: "Press **[OSC 1]** and set **Cents** to about **-7**, then hold a chord.", tip: "More cents means faster, rougher beating." },
      { order: 5, instruction: "Press **[MIXER]**, then **Page Down** once, and pan **Osc 1** somewhat left and **Osc 2** somewhat right.", tip: null },
      { order: 6, instruction: "Press the **Page Up** button to return to the levels and balance the two to taste.", tip: null }
    ],
    exercise: {
      title: "Thick Pad",
      description: "First set Osc 1 Cents back to 0. Then compare detune settings of 3, 10 and 25 cents on Oscillator 2 and choose the best for an ambient pad.",
      successCriteria: "You can explain the difference you hear between small and large detune."
    },
    selfCheckQuestions: [
      { id: "q1", question: "Which control gives a gentle detune?", type: "multiple_choice", options: ["Cents", "Semi", "Keytrack"], correctAnswer: 0 },
      { id: "q2", question: "Are source levels set in the Mixer?", type: "yes_no", options: null, correctAnswer: "yes" }
    ],
    nextSteps: "Put it together in the Mini-Project: Evolving Drone."
  },
  'lesson-2-6': {
    conceptExplanation: "An **evolving drone** holds one pitch while its tone keeps changing. You have the parts: a **Wavelist** for the changing tone, a second detuned oscillator for width, and **0% Keytrack** for a fixed pitch.\n\nThe new idea is a **mod route**: hold a source button and press a destination button. Here **LFO 3** will move the WaveScan position so you don't have to.",
    steps: [
      { order: 1, instruction: "Press **[INIT]** twice. Press **[OSC 1]**, set **Mode** to **WaveScan** and load at least **4 waves** in Wavelist Edit.", tip: null },
      { order: 2, instruction: "Press **[EXIT]** to return to the Osc 1 page. Set **Keytrack** to **0%** and **WaveScan** to about **2.5**.", tip: "Set unused Wavelist slots to Off. Starting mid-list gives the LFO room to move both ways." },
      { order: 3, instruction: "Press **[MIXER]** and raise the **Osc 2** level with **Control knob 2**.", tip: null },
      { order: 4, instruction: "Press **[OSC 2]**, set **Keytrack** to **0%** and **Cents** to about **+8**.", tip: null },
      { order: 5, instruction: "Press **[OSC 1]**. Hold **[LFO 3]** and press the **Control button** next to **WaveScan**.", tip: "The Mod Matrix opens with the route already made." },
      { order: 6, instruction: "Raise the amount with the lower Control knob.", tip: null },
      { order: 7, instruction: "Press **[LFO 3]** and turn its **Rate** down until the movement is slow.", tip: null },
      { order: 8, instruction: "Hold a note and listen to it evolve. To keep it, press **[SAVE]**, choose a bank (Control knob 5) and a location (Control knob 1) you don't mind replacing, then press **[SAVE]** again.", tip: "The first press only opens the Save page. If saving is blocked, turn off Memory Protect as in Saving Your Work." }
    ],
    exercise: {
      title: "One-Note Landscape",
      description: "Hold a single note for 30 seconds. Adjust the LFO rate and mod amount until it changes without sounding repetitive.",
      successCriteria: "A saved patch with 4+ waves, two detuned oscillators and a fixed pitch."
    },
    selfCheckQuestions: [
      { id: "q1", question: "How do you make a quick mod route?", type: "multiple_choice", options: ["Hold the source button and press the destination button", "Press [INIT] twice", "Turn the Patch knob"], correctAnswer: 0 },
      { id: "q2", question: "Does 0% Keytrack keep the drone's pitch fixed?", type: "yes_no", options: null, correctAnswer: "yes" }
    ],
    nextSteps: "Next, sculpt the tone: What Are Filters?"
  },
  'lesson-3-1': {
    conceptExplanation: "A **filter** removes or emphasizes parts of the sound's frequency range. A **low-pass (LP)** lets lows through and cuts highs, making sounds darker. A **high-pass (HP)** does the opposite, making sounds thinner. A **band-pass (BP)** keeps a band in the middle.\n\nThe point where the filter starts to act is the **Cutoff**. The Hydrasynth has two filters: **Filter 1** offers 16 types, and **Filter 2** morphs between types.",
    steps: [
      { order: 1, instruction: "Save your drone first if you want it. Then press **[INIT]** twice and hold a note. The saw wave gives the filter plenty to work on.", tip: null },
      { order: 2, instruction: "Press **[FILTER 1]** in the **Module Select** section and find **Type**, **Cutoff** and **Resonance**.", tip: "The white [FILTER 1] in Filter Controls only chooses which filter the panel knobs control." },
      { order: 3, instruction: "Set **Type** to **LP Ldr24** with **Control knob 1**, then lower **Cutoff** with **Control knob 3**.", tip: null },
      { order: 4, instruction: "Change **Type** to **HP MS20** and raise **Cutoff**.", tip: null },
      { order: 5, instruction: "Change **Type** to **BP 3-Ler** and sweep **Cutoff** up and down.", tip: null }
    ],
    exercise: {
      title: "Dark, Thin, Narrow",
      description: "Using one held note, make it dark with a low-pass, thin with a high-pass and nasal with a band-pass.",
      successCriteria: "You can say what each filter type removes."
    },
    selfCheckQuestions: [
      { id: "q1", question: "Which filter makes a sound darker?", type: "multiple_choice", options: ["Low-pass", "High-pass", "Neither"], correctAnswer: 0 },
      { id: "q2", question: "Does Cutoff set where the filter starts to act?", type: "yes_no", options: null, correctAnswer: "yes" }
    ],
    nextSteps: "Next, explore the characters inside Filter 1: Filter 1 Types."
  },
  'lesson-3-2': {
    conceptExplanation: "**Filter 1** has **16 types**. They include ladder (**Ldr**) and **Fat** low-passes, a low-pass gate, **MS20**, **3-Ler** and **Stn12** styles, gentle **1 Pole** and steep **8 Pole** low-passes, and a **Vowel** filter.\n\nThe number in names like **12** or **24** is the slope in dB: a bigger number cuts more sharply (the 20 in MS20 is just a name). With **uncompensated** filters (Ldr), raising resonance thins the bass. **Compensated** filters (Fat) keep the bass full.",
    steps: [
      { order: 1, instruction: "Press **[INIT]** twice, then **[FILTER 1]**.", tip: null },
      { order: 2, instruction: "Set **Cutoff** to about halfway and **Resonance** to about halfway.", tip: "Keep your monitors at a moderate level when using resonance." },
      { order: 3, instruction: "Hold a low note and compare **LP Ldr24** with **LP Fat24**.", tip: "Listen to the bass." },
      { order: 4, instruction: "Compare **LP 1 Pole** with **LP 8 Pole** while sweeping **Cutoff**.", tip: null },
      { order: 5, instruction: "Turn **Control knob 1** through the remaining types and note two that suit ambient pads.", tip: "A gentle starting point is LP Fat12." }
    ],
    exercise: {
      title: "Type Tour",
      description: "Choose a favorite type for a warm pad and another for a glassy, airy sound.",
      successCriteria: "You can explain the difference between Ldr and Fat filters by ear."
    },
    selfCheckQuestions: [
      { id: "q1", question: "Which keeps the bass when resonance rises?", type: "multiple_choice", options: ["Compensated (Fat)", "Uncompensated (Ldr)"], correctAnswer: 0 },
      { id: "q2", question: "Is a 48dB filter steeper than a 6dB filter?", type: "yes_no", options: null, correctAnswer: "yes" }
    ],
    nextSteps: "Next, play the filter: Cutoff, Resonance, and Drive."
  },
  'lesson-3-3': {
    conceptExplanation: "A **filter sweep** is the sound of the cutoff moving. **Resonance** boosts the frequencies around the cutoff, so the sweep becomes more vocal and pronounced.\n\n**Drive** pushes the signal into clipping: a little adds warmth, a lot distorts heavily. **Drive Route** decides whether drive happens **before** the filter (Pre) or **after** it (Post).",
    steps: [
      { order: 1, instruction: "Press **[INIT]** twice, then **[FILTER 1]** (Module Select). Set **Type** to **LP Ldr24**.", tip: null },
      { order: 2, instruction: "Hold a chord and slowly turn **Cutoff** all the way down and back up.", tip: null },
      { order: 3, instruction: "Raise **Resonance** to about halfway and sweep again.", tip: "High resonance can get loud. Turn the volume down first." },
      { order: 4, instruction: "Press the white **[FILTER 1]** button in the **Filter Controls** section, then turn the **Drive / Morph** knob.", tip: null },
      { order: 5, instruction: "Press **Page Down** to reach Filter 1 **page 2**. With Drive turned up, use **Control knob 4** to switch **Drive Route** between **Pre** and **Post**.", tip: null }
    ],
    exercise: {
      title: "Sweep Performance",
      description: "Perform an eight-beat sweep from closed to open, then repeat it with more resonance and a touch of drive.",
      successCriteria: "Your sweep is smooth and never painfully loud."
    },
    selfCheckQuestions: [
      { id: "q1", question: "What does Resonance emphasize?", type: "multiple_choice", options: ["Frequencies near the cutoff", "Only the bass", "The reverb tail"], correctAnswer: 0 },
      { id: "q2", question: "Can Drive be placed before or after the filter?", type: "yes_no", options: null, correctAnswer: "yes" }
    ],
    nextSteps: "Next, meet the second filter: Filter 2 and Morphing."
  },
  'lesson-3-4': {
    conceptExplanation: "**Filter 2** is a 2-pole state-variable filter with two types: **LP-BP-HP** and **LP-NO-HP**. The **Morph** control slides between them: **0** is low-pass, **128** is high-pass, and **64** is the middle shape.\n\nIn **LP-BP-HP** the middle is a **band-pass**, which emphasizes the mids. In **LP-NO-HP** the middle is a **notch**, which scoops them out. The difference is clearer with more resonance.",
    steps: [
      { order: 1, instruction: "Press **[INIT]** twice. Press **[FILTER 1]** (Module Select), turn **Cutoff** fully up, then press **[FILTER 2]**.", tip: "This keeps Filter 1 out of the way so you can hear Filter 2." },
      { order: 2, instruction: "Set **Type** to **LP-BP-HP**, **Cutoff** to about halfway and **Resonance** to about halfway.", tip: null },
      { order: 3, instruction: "Hold a note and turn **Morph** slowly from 0 to 128.", tip: null },
      { order: 4, instruction: "Change **Type** to **LP-NO-HP** and turn **Morph** again.", tip: null },
      { order: 5, instruction: "Leave **Morph** at 64 and sweep **Cutoff** in each type.", tip: null }
    ],
    exercise: {
      title: "Morph Comparison",
      description: "Record or remember the sound at Morph 64 in both types, then describe the difference.",
      successCriteria: "You can tell the band-pass from the notch by ear."
    },
    selfCheckQuestions: [
      { id: "q1", question: "What is at Morph 0?", type: "multiple_choice", options: ["Low-pass", "High-pass", "Notch"], correctAnswer: 0 },
      { id: "q2", question: "Does a notch reduce the middle frequencies?", type: "yes_no", options: null, correctAnswer: "yes" }
    ],
    nextSteps: "Next, connect the two filters in different ways: Dual Filter Routing."
  },
  'lesson-3-5': {
    conceptExplanation: "In **Series**, everything passes through Filter 1 and then Filter 2, so their cuts add up. In **Parallel**, each filter has its own path to the output.\n\nIn Parallel you choose how much of each source goes to each filter in the **Mixer**: **100:0** is Filter 1 only, **0:100** is Filter 2 only, and values between feed both.",
    steps: [
      { order: 1, instruction: "Press **[INIT]** twice, press **[MIXER]** and raise the **Osc 2** level. Then give **[OSC 2]** a different **Wave** or set **Semi** to +12.", tip: null },
      { order: 2, instruction: "Press **[FILTER 1]** (Module Select) and set **Type** to **LP Ldr24**, **Cutoff** halfway. Press **[FILTER 2]**, set **Morph** near 128 and **Cutoff** lower than Filter 1's. Press **[FILTER 1]**, then **Page Down**, set **Filter Route** (Control knob 1) to **Series** and listen.", tip: "Only the range both filters allow gets through." },
      { order: 3, instruction: "Still on Filter 1 **page 2**, turn **Control knob 1** to **Parallel** and compare.", tip: null },
      { order: 4, instruction: "Press **[MIXER]**, then **Page Down** once. In the bottom row, set **Osc 1** to **100:0**.", tip: null },
      { order: 5, instruction: "Set **Osc 2** to **0:100**.", tip: null },
      { order: 6, instruction: "Sweep each filter's **Cutoff** and hear that only its own oscillator changes.", tip: null }
    ],
    exercise: {
      title: "Split Voices",
      description: "Make a dark low layer through Filter 1 and a thin high layer through Filter 2.",
      successCriteria: "Moving one filter's cutoff leaves the other layer unchanged."
    },
    selfCheckQuestions: [
      { id: "q1", question: "Which routing lets sources use separate filters?", type: "multiple_choice", options: ["Parallel", "Series"], correctAnswer: 0 },
      { id: "q2", question: "Does 0:100 send a source only to Filter 2?", type: "yes_no", options: null, correctAnswer: "yes" }
    ],
    nextSteps: "Finish with the Mini-Project: Vocal Texture."
  },
  'lesson-3-6': {
    conceptExplanation: "The **Vowel** filter shapes sound with **formants**, the resonant peaks that make human vowels recognizable. With this type, **Cutoff** moves through the vowels, and **Vowel Order** changes the sequence they come in.\n\nRunning a second source through **Filter 2** in **Parallel** lets you add breath behind the voice. A slow sweep of the vowel control makes it sound like something singing.",
    steps: [
      { order: 1, instruction: "Press **[INIT]** twice, then **[FILTER 1]**. Set **Type** to **Vowel**.", tip: null },
      { order: 2, instruction: "Hold a note and slowly turn **Cutoff**, which now controls the vowel.", tip: null },
      { order: 3, instruction: "Try **Resonance** and **Control** (Control knobs 4 and 2) to change how clear the voice sounds.", tip: null },
      { order: 4, instruction: "Press **Page Down**. Set **Filter Route** (Control knob 1) to **Parallel** and try different **Vow Order** settings (Control knob 5).", tip: null },
      { order: 5, instruction: "Press **[RING-NOISE]** and pick a **Noise Type**. Then press **[MIXER]** and raise the **Noise** level a little with **Control knob 6**.", tip: "Pink noise makes a soft breath." },
      { order: 6, instruction: "Press **Page Down** once and set the **Osc 1** filter ratio (bottom row) to **100:0**. Press **Page Down** again and set **NoizFilt** (bottom row) to **0:100**.", tip: "This keeps the voice in the vowel filter and the breath out of it." },
      { order: 7, instruction: "Press **[FILTER 2]** and shape the breath with **Morph** and **Cutoff**.", tip: null },
      { order: 8, instruction: "Press the white **[FILTER 1]** in Filter Controls, hold a chord and sweep the panel **Cutoff** knob slowly.", tip: null }
    ],
    exercise: {
      title: "Ghost Choir",
      description: "Perform a 30-second passage, sweeping the vowel slowly while the breath stays soft behind it.",
      successCriteria: "A listener would describe it as voice-like."
    },
    selfCheckQuestions: [
      { id: "q1", question: "With the Vowel type, what does Cutoff control?", type: "multiple_choice", options: ["The vowel", "The volume", "The pan"], correctAnswer: 0 },
      { id: "q2", question: "Can Parallel routing send noise only to Filter 2?", type: "yes_no", options: null, correctAnswer: "yes" }
    ],
    nextSteps: "You've finished the course. Revisit your favorite project and save a variation of it."
  }
};

const builtInCourses = {
  'curriculum-hydrasynth-deluxe-001': demoLessonContent,
  'curriculum-astrolab-37-001': astrolabLessonContent,
  'curriculum-mpc-key-37-001': mpcLessonContent,
  'curriculum-op1-001': op1LessonContent,
  'curriculum-fm1-001': fm1LessonContent,
  'curriculum-fm1-sloop-001': fm1SloopLessonContent
};

// Lesson ids like 'lesson-1-1' repeat across curricula, so match the course too.
export function getDemoLesson(curriculumId, lessonId) {
  return builtInCourses[curriculumId]?.[lessonId] || null;
}
