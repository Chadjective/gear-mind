// Written from M-Vave's FM-1 detailed user manual (dated 2026-08-10), in our own words.
// Newer firmware may behave differently.
const step = (instruction, tip = null) => ({ instruction, tip });
const yesNo = (question) => ({ question, type: 'yes_no', options: null, correctAnswer: 'yes' });
const choice = (question, options, correctAnswer = 0) => ({ question, type: 'multiple_choice', options, correctAnswer });

function lesson(concept, steps, [title, description, successCriteria], questions, nextSteps) {
  return {
    conceptExplanation: concept,
    steps: steps.map((s, i) => ({ order: i + 1, ...s })),
    exercise: { title, description, successCriteria },
    selfCheckQuestions: questions.map((q, i) => ({ id: `q${i + 1}`, ...q })),
    nextSteps
  };
}

export const fm1LessonContent = {
  'lesson-1-1': lesson(
    "The FM-1 is a small **FM synthesizer** with 27 keys, a speaker, effects, an arpeggiator and a 16-step sequencer.\n\nThe screen's **bottom bar** shows the mode you are in and what the knobs do. **[HOME]** always brings you back to the waveform screen.",
    [
      step("Switch on with the power switch on the back."),
      step("Set the **[MASTER]** knob low, then raise it while you play."),
      step("Play some keys. Headphones in the rear jack mute the speaker."),
      step("Press **[FX]**, then **[HOME]** to return."),
      step("Press **[LFO]** and turn **[SELECT]** to move between its two pages, then press **[HOME]**.", "If your unit behaves differently from a lesson, newer firmware may be the reason.")
    ],
    ['There and Back', 'Visit FX, LFO and GLO, returning home each time.', 'You can say what the bottom bar showed in each. Change nothing in GLO.'],
    [
      choice('Which button returns to the home screen?', ['[HOME]', '[SAVE]', '[REC]']),
      yesNo('Does the bottom bar show the current mode?')
    ],
    "Next, browse the sounds: Presets, Octave and Transpose."
  ),
  'lesson-1-2': lesson(
    "There are **128 presets**, and turning **[PRESETS]** loads each one straight away. **[OCT-]** and **[OCT+]** move the keyboard up or down as much as three octaves.",
    [
      step("Turn **[PRESETS]** and listen. Note the numbers of sounds you like."),
      step("Press **[OCT-]** and **[OCT+]** and watch the popup."),
      step("Hold **[OCT+]** and turn **[ALGORITHM]** to transpose up by semitones.", "Hold [OCT-] to transpose down. Transpose stays saved."),
      step("Press **[OCT-]** and **[OCT+]** together to reset both to zero.")
    ],
    ['Range Finder', 'Play one short tune in three different octaves, then reset.', 'The popup shows zero again.'],
    [
      choice('How do you reset octave and transpose?', ['Press [OCT-] and [OCT+] together', 'Hold [SAVE]', 'Turn [MASTER]']),
      yesNo('Does turning [PRESETS] load a sound immediately?')
    ],
    "Next, protect your sounds: Saving Safely."
  ),
  'lesson-1-3': lesson(
    "**[SAVE]**, held down, writes your changes to the current preset. That **replaces** what was there, so choose a slot you can afford to lose before editing.\n\nIt also saves pending effect, sequencer and global changes. **Copy Voice** puts one voice's settings into another slot.",
    [
      step("Pick a preset number you will use as your practice slot, and one whose sound you want to copy."),
      step("Turn **[PRESETS]** back to your practice slot and check its number in the top bar. Then press **[EDIT]**, press the **GLO** key, and turn **[SELECT]** to page 2.", "Do not turn KNOB 1 here: it resets the whole voice. KNOB 2 opens Rename; turn it back to cancel."),
      step("Turn **[KNOB 3]** clockwise to open Copy Voice."),
      step("Choose the source voice with **[KNOB 4]**. Read the names on screen, then press **[SELECT]** to confirm.", "Confirming overwrites the target voice. Turn [KNOB 3] back to cancel."),
      step("Press **[HOME]**, then **press and hold [SAVE]** until Preset Saved appears.")
    ],
    ['Practice Slot', 'Set up one slot with a copy of a sound you like and save it.', 'The practice slot plays the copied sound after switching away and back.'],
    [
      choice('What does holding [SAVE] do?', ['Writes to the current preset', 'Deletes all presets', 'Starts recording']),
      yesNo('Should you edit in a slot you can afford to lose?')
    ],
    "Next, the heart of FM: Algorithms."
  ),
  'lesson-1-4': lesson(
    "FM builds a tone from six sine-wave **operators**. A **carrier** is heard; a **modulator** changes another operator's tone. The **algorithm** (1–32) sets how they connect.",
    [
      step("Load your practice slot."),
      step("Turn **[ALGORITHM]** without holding the Octave buttons, and look at the diagram."),
      step("Hold a note between turns and compare."),
      step("Find one mellow and one harsh algorithm."),
      step("Turn back to the algorithm number you started on.")
    ],
    ['Listen Closely', 'Compare three algorithms on the same note.', 'You can describe how each differs.'],
    [
      choice('How many algorithms are there?', ['32', '6', '128']),
      yesNo('Is a modulator used to change another operator\'s tone?')
    ],
    "Next, shape the volume: The Envelope."
  ),
  'lesson-2-1': lesson(
    "Pressing **[ENV]** turns on an envelope with four controls: **attack**, **decay**, **sustain** and **release**. It is off until you press it.",
    [
      step("Load your practice slot and press **[ENV]** so it lights."),
      step("Raise **[KNOB 1]** for a slow fade-in."),
      step("Set **[KNOB 2]** for decay and **[KNOB 3]** for the held level."),
      step("Raise **[KNOB 4]** so notes ring after you let go."),
      step("Press **[ENV]** again to turn the envelope off and compare.")
    ],
    ['Swell', 'Make a pad that fades in and rings out.', 'It clearly changes when ENV is switched off.'],
    [
      choice('Which knob sets attack?', ['KNOB 1', 'KNOB 4', 'MASTER']),
      yesNo('Is the envelope off until you press ENV?')
    ],
    "Next, add color: The Effect Chain."
  ),
  'lesson-2-2': lesson(
    "Six effects form a chain: **Filter, Reverb, Delay, Distortion, Chorus** and **Phaser**. A bright box is on, and you can change their order.",
    [
      step("Press **[FX]**."),
      step("Turn **[SELECT]** to move the dot to Reverb."),
      step("Turn **[KNOB 4]** clockwise to switch it on."),
      step("Choose the type with **[KNOB 1]**, decay with **[KNOB 2]** and mix with **[KNOB 3]**."),
      step("Press **[SEL]** to grab the effect, turn **[SELECT]** to move it, then press **[SEL]** to drop it."),
      step("Press **[FX]** to return home.", "Turn KNOB 4 counterclockwise to switch an effect off.")
    ],
    ['Order Matters', 'Try Distortion before Reverb, then after it.', 'You can hear the difference.'],
    [
      choice('Which button grabs an effect to move it?', ['[SEL]', '[SAVE]', '[PLAY/STOP]']),
      yesNo('Can the effects be reordered?')
    ],
    "Next, add movement: The LFO."
  ),
  'lesson-2-3': lesson(
    "The **LFO** is a slow wave that moves the sound. **PMD** wobbles the pitch (vibrato) and **AMD** wobbles the volume (tremolo).",
    [
      step("Press **[LFO]**."),
      step("Pick a wave with **[KNOB 1]** and a speed with **[KNOB 2]**."),
      step("Raise **[KNOB 3]** (PMD) while holding a note."),
      step("If you hear no vibrato, turn **[SELECT]** to page 2 and raise **[KNOB 2]** (Pitch Sens)."),
      step("On page 2 use **[KNOB 1]** to delay the start."),
      step("Press **[LFO]** to return home.")
    ],
    ['Vibrato', 'Make a gentle vibrato that starts a moment after the note.', 'The note begins steady and then wobbles.'],
    [
      choice('Which control makes tremolo?', ['AMD', 'PMD', 'Transpose']),
      yesNo('Can the LFO start after a delay?')
    ],
    "Next, go inside: Editing Operators."
  ),
  'lesson-2-4': lesson(
    "In **Edit** mode the keys labeled **OP1–OP6** pick an operator. **[SELECT]** turns through its pages and the four knobs adjust it.\n\nPage 1 holds tuning and output level; pages 2 and 3 hold its own envelope.",
    [
      step("Load your practice slot and press **[EDIT]**."),
      step("Short-press the **OP1** key."),
      step("Turn **[SELECT]** counterclockwise to page 1, then change one value at a time: frequency coarse, fine, detune and output level."),
      step("**Long-press** an OP key to mute it and hear what it contributes.", "To restore a muted operator, turn [PRESETS] away and back. Unsaved edits may be lost, so save any you want first."),
      step("Press **[EDIT]** to leave. Save only if you want to keep it.")
    ],
    ['Operator Hunt', 'Mute one operator and listen, then switch presets away and back before trying the next.', 'You can name it.'],
    [
      choice('How do you mute an operator?', ['Long-press its OP key', 'Press [SAVE]', 'Turn [MASTER] down']),
      yesNo('Does each operator have its own envelope?')
    ],
    "Next, voice and keyboard settings: Mono, Poly and Global."
  ),
  'lesson-2-5': lesson(
    "**MONO** plays one note at a time and allows **glide** between notes; **POLY** plays up to 12. The **[GLO]** button holds settings for the whole unit.",
    [
      step("Press **[EDIT]**, press the **MONO** key, then **[EDIT]** again."),
      step("Press the **[GLO]** button (not the GLO key in Edit mode) and turn **[SELECT]** to page 2.", "Do not turn KNOB 1 on this page: it opens factory reset. If it opens, turn [SELECT] counterclockwise to cancel."),
      step("Set **[KNOB 3]** to **Fingered** and raise **[KNOB 4]** above 0 for glide time."),
      step("Press **[HOME]** and play overlapping notes."),
      step("Return to **POLY** the same way you chose MONO.")
    ],
    ['Sliding Bass', 'Play a slow bass line that glides only when notes overlap.', 'Separate notes do not slide.'],
    [
      choice('Glide works in which mode?', ['Mono', 'Poly', 'Both']),
      yesNo('Can Poly play several notes at once?')
    ],
    "Next, automatic patterns: The Arpeggiator."
  ),
  'lesson-3-1': lesson(
    "The **arpeggiator** plays held keys one after another. **Latch** keeps it going after you let go.",
    [
      step("Make sure the sequencer is off, then press **[ARP]**."),
      step("Hold a chord."),
      step("Try the modes with **[KNOB 1]**, octaves with **[KNOB 2]**, rate with **[KNOB 3]** and tempo with **[KNOB 4]**."),
      step("Turn **[SELECT]** to page 2: gate, swing, latch and sync on knobs 1–4."),
      step("Switch Latch on, play a chord and let go.", "Leave Sync off unless you have an external MIDI clock."),
      step("Press **[ARP]** while in ARP mode to switch it off.")
    ],
    ['Latched Pattern', 'Latch a chord and change it twice in time.', 'The pattern keeps going without your hands.'],
    [
      choice('What keeps notes going after release?', ['Latch', 'Gate', 'Swing']),
      yesNo('Must the sequencer be off to use the arpeggiator?')
    ],
    "Next, record your own loop: Sequencer Basics."
  ),
  'lesson-3-2': lesson(
    "The **sequencer** holds 16 **patterns** of up to 16 steps. While it is on, the keys show which steps are filled and **[PRESETS]** is inactive.",
    [
      step("Make sure the arpeggiator is off, then press **[SEQ]**."),
      step("On page 1 choose a pattern with **[KNOB 1]** that has no lit steps.", "Leave KNOB 2 alone for now: it clears."),
      step("Turn **[SELECT]** to page 2 and choose the sound with **[KNOB 1]**."),
      step("Press **[REC]** and play notes one at a time.", "Patterns save automatically, so recording over one may be permanent."),
      step("Press **[REC]** again to stop recording."),
      step("If the loop is not already playing, press **[PLAY/STOP]**. Press it again to stop.")
    ],
    ['Eight-Note Loop', 'Record an eight-note line and set the step count on page 1 (KNOB 4) to 8.', 'It loops with no silent gap.'],
    [
      choice('Which button starts recording?', ['[REC]', '[SAVE]', '[SEL]']),
      yesNo('Is the sequencer sound chosen on a SEQ page?')
    ],
    "Next, refine it: Rests, Long Notes and Chains."
  ),
  'lesson-3-3': lesson(
    "You can move through steps to add rests and long notes, adjust timing feel, and **chain** patterns into a longer part.",
    [
      step("In sequencer mode, press **[REC]** to start recording. Then long-hold **[REC]** and turn **[SELECT]** to move between steps."),
      step("Hold keys on a step to add or replace notes, or leave it empty for a rest."),
      step("While recording, hold a note and turn **[SELECT]** to stretch it, then release."),
      step("Press **[REC]** to stop recording before changing settings."),
      step("Turn **[SELECT]** until the bottom bar shows page 2, then set rate, tempo and gate with knobs 2–4.", "On page 1, KNOB 2 clears. Check the page before turning it."),
      step("On page 3 try swing with **[KNOB 1]** and transpose with **[KNOB 3]**."),
      step("On page 1 set **Chain** with **[KNOB 3]** to play the following patterns in turn."),
      step("Press **[SEQ]** in sequencer mode to turn the sequencer off.")
    ],
    ['Two-Part Loop', 'Make two patterns side by side and chain them.', 'They play one after the other.'],
    [
      choice('What does Gate change?', ['Note length', 'Master volume', 'The algorithm']),
      yesNo('Can patterns play one after another?')
    ],
    "Next, connect it: MIDI and Bluetooth."
  ),
  'lesson-4-1': lesson(
    "USB, Bluetooth and 3.5mm **MIDI in** all work at once. The FM-1 receives notes and can import **DX7** voice banks; it sends the notes you play.",
    [
      step("Connect by USB to a computer and play the FM-1 into your music software."),
      step("For Bluetooth, long-press **[HOME]**. The light blinks until connected, then stays on."),
      step("Press the **[GLO]** button, check the bottom bar shows page 1, and set the MIDI channel with **[KNOB 1]**."),
      step("Press **[HOME]** and play notes from your computer."),
      step("If you send a DX7 bank, decide which bank (A–D) you can lose **before** sending. Knobs 1–4 choose the bank.", "This replaces all 32 voices in that bank, possibly including your practice slot. No cancel step is documented.")
    ],
    ['Play It Remotely', 'Play the FM-1 from a computer or phone.', 'The FM-1 sounds notes you did not press.'],
    [
      choice('How do you turn Bluetooth on or off?', ['Long-press [HOME]', 'Press [SEL]', 'Hold [SAVE]']),
      yesNo('Can the FM-1 import DX7 voice banks?')
    ],
    "Finish with the Mini-Project."
  ),
  'lesson-4-2': lesson(
    "This project uses the whole course: your own sound, effects and a sequenced loop.",
    [
      step("Make sure the sequencer is off, load your practice slot and shape a bass sound."),
      step("Add one effect, then **hold [SAVE]**."),
      step("Open **[SEQ]**, pick an empty pattern and set its voice to your slot."),
      step("Record and play a bass loop."),
      step("Tune tempo, swing and gate until it grooves.", "On page 1, KNOB 2 clears. Check the page before turning it."),
      step("Press **[PLAY/STOP]** to play your loop, and change its transpose on page 3 with **[KNOB 3]**.", "Patterns and their voices are saved automatically.")
    ],
    ['Loop Jam', 'Play your loop for one minute, changing transpose and swing as it runs.', 'You can hear both changes without stopping the loop.'],
    [
      choice('Where do you choose the sequencer voice?', ['SEQ page 2', 'The MASTER knob', 'Home screen only']),
      yesNo('Are patterns saved automatically?')
    ],
    "You've finished the course. Build a second sound starting from a different algorithm."
  )
};
