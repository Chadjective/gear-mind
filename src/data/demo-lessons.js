export const demoLessonContent = {
  'lesson-1-1': {
    conceptExplanation: "The Hydrasynth Deluxe has two **OLED displays** that act as your windows into the synth's brain. Think of the **Left display** as your \"where am I?\" screen — it always shows the current patch name and number. The **Right display** is your \"what am I editing?\" screen — it shows parameters for whatever section you're working in.\n\nYou'll also notice two types of buttons around the panel. **Orange buttons** are for *selecting* which section to view (like choosing a chapter in a book). **White buttons** are for *doing things* — saving, browsing, or triggering actions.\n\nThe most important button on the entire synth is **[HOME]**. No matter where you are or how lost you feel, pressing **[HOME]** brings you back to the main screen. Think of it as your safety net — you can always get back to familiar ground.",
    steps: [
      { order: 1, instruction: "Look at the front panel. Find the two **OLED displays** — one on the left side and one on the right side.", tip: "They're the two brightest screens on the panel, usually showing text and numbers." },
      { order: 2, instruction: "Look at the **Left display**. It shows your current **patch name** and **patch number** (like \"A-001\").", tip: null },
      { order: 3, instruction: "Now look at the **Right display**. It shows parameters for the currently selected section. Right now it might show the Home page with **Macro** assignments.", tip: null },
      { order: 4, instruction: "Press the **[HOME]** button on the right side of the panel. Watch the Right display return to the Home page.", tip: "This is your 'panic button' — it always brings you back to safety." },
      { order: 5, instruction: "Press any **orange button** (like **[OSC 1]** or **[FILTER 1]**). Notice how the Right display changes to show that section's parameters.", tip: "Orange buttons select *what* you're looking at. They don't change your sound — just your view." },
      { order: 6, instruction: "Press **[HOME]** again to return to the main screen.", tip: "Get comfortable pressing [HOME] often. It's the fastest way to reorient yourself." }
    ],
    exercise: {
      title: "Navigation Challenge",
      description: "Press 5 different orange buttons one after another, observing how the Right display changes each time. After each one, press [HOME] to return. Try to do this smoothly without hesitation.",
      successCriteria: "You can press any orange button and then return to Home within 3 seconds."
    },
    selfCheckQuestions: [
      { id: "q1", question: "Can you return to the Home screen from anywhere by pressing one button?", type: "yes_no", options: null, correctAnswer: "yes" },
      { id: "q2", question: "Which display shows the current patch name?", type: "multiple_choice", options: ["Left display", "Right display", "Both displays"], correctAnswer: 0 }
    ],
    nextSteps: "Now that you can navigate confidently, let's learn how to browse through the Hydrasynth's patches in the next lesson: Browsing Patches."
  },
  'lesson-1-2': {
    conceptExplanation: "The Hydrasynth Deluxe comes loaded with over **1,024 patches** organized into **8 banks** (labeled A through H), with 128 patches in each bank. That's a lot of sounds to explore!\n\nThe main way to move through patches is the **Patch knob** — a large encoder near the left display. Turning it one click at a time moves through patches sequentially (A-001, A-002, A-003...). But scrolling through all 1,024 one by one would take forever.\n\nThat's where **bank jumping** comes in. Hold **[SHIFT]** and turn the **Patch knob** to leap between banks instantly. And for even more control, the **Browser** (accessed with the **[BROWSE]** button) lets you sort and filter patches by category, giving you a bird's-eye view of everything available.",
    steps: [
      { order: 1, instruction: "Find the **Patch knob** — it's the large knob near the **Left display**.", tip: "It's usually the most prominent knob on the left side of the panel." },
      { order: 2, instruction: "Turn the **Patch knob** slowly to the right. Watch the patch name and number change on the Left display.", tip: "Each click = one patch. Listen to how each patch sounds different." },
      { order: 3, instruction: "Hold **[SHIFT]** (bottom-left of the panel) and turn the **Patch knob**. Notice how you now jump between entire banks (A, B, C...).", tip: "This is much faster for exploring — each bank has a different character." },
      { order: 4, instruction: "Press the **[BROWSE]** button to open the Patch Browser on the Right display.", tip: null },
      { order: 5, instruction: "In the Browser, use the **Right display knobs** to scroll through patches. You can sort by **Name**, **Number**, or **Category**.", tip: "Categories like 'Pad', 'Lead', 'Bass' help you find specific types of sounds quickly." },
      { order: 6, instruction: "Select a patch from the Browser by pressing the **encoder** (push the knob in). The patch loads immediately.", tip: null },
      { order: 7, instruction: "Press **[HOME]** to exit the Browser and return to normal view.", tip: null }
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
  }
};
