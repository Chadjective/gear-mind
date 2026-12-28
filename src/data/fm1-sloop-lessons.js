// Written in our own words from the SLOOP 2.8.5 Complete Guide by isod89 (GPL-3.0):
// https://github.com/isod89/sloop-fm1/blob/main/GUIDE.md
// SLOOP is third-party firmware and is not made or supported by M-Vave.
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

export const fm1SloopLessonContent = {
  'lesson-1-1': lesson(
    "**SLOOP** is free firmware from another developer that turns the FM-1 into a four-track groovebox. It is not made or supported by M-Vave. This course follows **version 2.8.5**, using the SLOOP Complete Guide by isod89.\n\nBefore you make anything you care about, know your version, know how to back up and know the way back.",
    [
      step("**Hold [HOME]** for a moment to open the menu, then turn **[SELECT]** to **SYSTEM**."),
      step("Turn **[PRESETS]** until **ABOUT** is highlighted, then press **[OCT+]**. Check that it says 2.8.5, press **[OCT-]**, then hold **[HOME]** to leave.", "Check the highlight first: on other rows, **[OCT+]** changes settings."),
      step("Connect by USB, open the SLOOP web editor in Chrome or Edge, press **Connect** and allow MIDI. Open **Projects** (it may be labelled **Song & sections**), find **Backup** and save a backup file.", "Do this before every update and before going back. A restore replaces what is on the FM-1."),
      step("Read the rescue combination: if SLOOP will not start, hold **[OCT-]** alone while switching on, then install again from the browser."),
      step("For later, not now: to return to official firmware, back up, close other MIDI apps, then use M-Vave's **M-UPGRADE** tool with the official FM-1 file.", "Do not expect your SLOOP music to work there. If M-UPGRADE cannot find the unit, see section 25 of the SLOOP guide.")
    ],
    ['Safety Net', 'Save a backup file and write down where you put it.', 'You can find the file and you know the version.'],
    [
      choice('Which button held at power-on starts USB rescue?', ['[OCT-]', '[PLAY]', '[SAVE]']),
      yesNo('Should you save a backup before updating?')
    ],
    "Next, learn the four tracks and the panel."
  ),
  'lesson-1-2': lesson(
    "There are **four tracks**: 1 (blue), 2 (green) and 3 (yellow) are synths, and 4 (orange) is a drum machine. **[ALGORITHM]** chooses the track.\n\nMost function buttons work two ways. **Tap** one to open its pages. **Hold** it for a **layer**, where the white keys and knobs do something else (**[ENV]** and **[LFO]** only open pages). The white keys are numbered 1 to 16 from the lowest.",
    [
      step("Go to the TRACKS screen: tap **[HOME]**. If moving graphics fill the screen, you were already there, so tap **[HOME]** again. On TRACKS, **[SELECT]** sets the tempo."),
      step("Turn **[ALGORITHM]** through tracks 1 to 4 and watch the colour change."),
      step("On track 1, turn **[PRESETS]** to browse sounds."),
      step("Press **[OCT-]** and **[OCT+]** to change octave, then press both together to return to 0.", "Press both only briefly. If an update countdown appears, let go to cancel."),
      step("**Hold [FX]**, look at the effects shown for the keys, then let go."),
      step("**Hold [FX]** and tap **[HOME]** to lock the layer open. Press **[HOME]** again to release it.")
    ],
    ['Tap or Hold', 'Tap FX to see its pages, then hold FX to see its layer.', 'You can say how the two differ.'],
    [
      choice('Which knob selects the track?', ['[ALGORITHM]', '[PRESETS]', '[MASTER]']),
      yesNo('Is track 4 the drum machine?')
    ],
    "Next, make your first beat."
  ),
  'lesson-1-3': lesson(
    "In an empty project you can record a **free take**: play at your own speed, and the loop you close sets the tempo. The keys have no velocity, so holding **[OCT-]** or **[OCT+]** while you hit gives softer or harder drum hits.",
    [
      step("Stop any loop with **[PLAY]**. To keep it, save a backup, or **hold [SAVE]** and press an empty section key from 5 to 8. Then tap **[ENV]**, and tap **[SAVE]** until the page says **TOOLS**. Turn only **[KNOB 4]** (NEW) one click, then one more straight away.", "NEW replaces the loop on all four tracks and undo cannot bring it all back. Sections A to D are kept."),
      step("Tap **[HOME]**, turn **[ALGORITHM]** to track 4 and try the white keys. Turn **[PRESETS]** to pick a kit."),
      step("Press **[REC]**, check that **[KNOB 1]** (mode) says **free**, then play a beat.", "Do not press PLAY during the take, as that discards it. The take closes by itself after 24 seconds."),
      step("Press **[REC]** again on the first beat after your last bar. The loop plays."),
      step("Press **[REC]** to overdub. Hold **[ARP]** and hold the hat key (C4) for a hat roll."),
      step("Press **[REC]** to stop recording, and **[PLAY]** to stop or start the loop.")
    ],
    ["Kick and Snare", "Start a NEW loop, then record a beat with kick, snare and hats. Close it when the screen shows 2 bars.", "It loops in time without a gap."],
    [
      choice('What sets the tempo in a free take?', ['The length of the loop you close', 'The MASTER knob', 'The kit']),
      yesNo('Can you record again on top of a playing loop?')
    ],
    "Next, add bass and chords."
  ),
  'lesson-1-4': lesson(
    "Hold **[SEL]** to set the **key of the song** and to turn on **chord mode**, where one white key plays a whole chord from the scale.",
    [
      step("With the beat playing, turn **[ALGORITHM]** to track 1, press **[REC]** and play a bass line. Press **[REC]** to stop recording."),
      step("**Hold [SEL]** and press the key your song is in, for example D."),
      step("Turn to track 2. **Hold [SEL]** and turn **[KNOB 1]** to **TRIAD**."),
      step("Play white keys. **C4** plays the first chord of your key."),
      step("While holding a white key, hold a black key to change the chord.", "F# swaps major and minor, G# adds the 7th, A# gives sus4, C# adds the 9th, D# inverts."),
      step("Press **[REC]**, play the chords, then press **[REC]** to stop. To remove that whole pass, hold **[EDIT]** and press **[OCT-]**.", "Choose the key that matches your bass line.")
    ],
    ['Three Parts', 'Loop drums, a bass line and two chords together.', 'The chords fit the bass in the key you chose.'],
    [
      choice('How do you set the key of the song?', ['Hold [SEL] and press a key', 'Turn [MASTER]', 'Hold [REC]']),
      yesNo('Can one white key play a whole chord?')
    ],
    "Next, look closer at recording."
  ),
  'lesson-2-1': lesson(
    "While playing, **[REC]** records the selected track at once. While stopped with notes already there, it arms, and your first note starts the loop. The **REC screen** sets length, count-in and whether notes are quantised.",
    [
      step("Press **[PLAY]** to stop the loop, turn **[ALGORITHM]** to track 3, which is still empty, and press **[REC]** to arm it."),
      step("Set the loop length with **[KNOB 2]**: 1, 2 or 4 bars."),
      step("Set **[KNOB 3]** to **count**, then press **[PLAY]** for a one-bar count-in.", "Count and mode stay as you leave them."),
      step("Play, then press **[REC]** to stop recording."),
      step("Press **[PLAY]** to stop, then **[REC]** to arm again. Turn **[KNOB 4]** (quant) off and record another take.", "Turn quant back on afterwards; it stays as you leave it."),
      step("Hold **[EDIT]**: **[OCT-]** undoes and **[OCT+]** redoes.", "Undo goes back one step only."),
      step("To clear the selected track, **hold [REC]** for about two seconds until the ring fills.", "Let go after the ring appears but before it fills, and nothing is cleared.")
    ],
    ["Loose and Tight", "Record a phrase with quant on, undo it, then record it again with quant off.", "You can hear the timing difference."],
    [
      choice('How do you clear the selected track?', ['Hold [REC] about two seconds', 'Tap [REC] twice', 'Hold [PLAY]']),
      yesNo('Can you undo the last recording pass?')
    ],
    "Next, shape the drum track."
  ),
  'lesson-2-2': lesson(
    "The **DRUMS screen** has a **grid** of 16 sounds by 16 steps, a **kit** page and a **sound** page for tuning each drum.",
    [
      step("Turn **[ALGORITHM]** to track 4 and tap **[SEQ]**. If you do not see the grid, turn **[SELECT]** left. Press **[PLAY]** to hear the pattern."),
      step("Press a black key to pick a drum, then press white keys to set or clear its steps.", "The keys are silent here. The same black key again picks the second sound of its pair."),
      step("Turn **[KNOB 2]** to a step with a hit, then turn **[KNOB 4]** to set its level: ghost, soft, normal or hard."),
      step("On that hit, hold **[OCT+]** to open its sheet. Choose **RATCHET** with **[KNOB 1]**, set it with **[KNOB 2]**, then press **[OCT-]** to close."),
      step("Turn **[SELECT]** to the kit page and use **[KNOB 1]** to change kits.", "Changing the kit never changes the pattern."),
      step("Turn **[SELECT]** to the sound page. Pick a sound, then adjust tune with **[KNOB 2]** and decay with **[KNOB 3]**."),
      step("Tap **[HOME]** to return to TRACKS.")
    ],
    ['Step Beat', 'Build a beat on the grid without playing it live.', 'It has at least one ratchet and one ghost hit.'],
    [
      choice('Which keys set steps on the grid?', ['The white keys', 'The black keys', 'The knobs only']),
      yesNo('Can you change the kit without losing the pattern?')
    ],
    "Next, use the step layer on any track."
  ),
  'lesson-2-3': lesson(
    "Hold **[SEQ]** and the white keys become the 16 **steps** of the selected track. A track can be up to **64 steps** and has its own length and division, so tracks can loop at different lengths.",
    [
      step("**Hold [SEQ]** and press an empty step to set it. Tap a lit step to clear it.", "On a synth track a new step gets the last note or chord you played. On drums it gets the sound shown."),
      step("**Hold [SEQ]** and turn **[KNOB 4]** to set the length, or **[KNOB 2]** for the division."),
      step("**Hold [SEQ]** and turn **[KNOB 3]** to add swing."),
      step("**Hold [SEQ]**, hold a lit step and turn **[KNOB 3]** for a ratchet."),
      step("**Hold [SEQ]**, hold a lit step and turn **[KNOB 4]** to nudge it early or late."),
      step("Set the length above 16, then use **[OCT-]** and **[OCT+]** while holding **[SEQ]**, with no step held, to move between pages of steps.")
    ],
    ['Polymeter', 'Set one track to 16 steps and another to 12.', 'You hear them drift against each other and meet again.'],
    [
      choice('How many steps can a track have?', ['64', '16', '32']),
      yesNo('Can each track have its own length?')
    ],
    "Next, edit melodies on the piano roll."
  ),
  'lesson-2-4': lesson(
    "On a synth track, tapping **[SEQ]** opens **NOTES**, a piano roll. The knobs choose a note and change its pitch, length and force.",
    [
      step("Stop recording, turn **[ALGORITHM]** to track 3 and tap **[SEQ]**. If NOTES is not shown, turn **[SELECT]** left."),
      step("Press keys to write them into the current step. Let go to move on.", "Keys replace what is already in that step."),
      step("Turn **[KNOB 1]** to move from note to note."),
      step("Change pitch with **[KNOB 2]**, length with **[KNOB 3]** and force with **[KNOB 4]**."),
      step("Tap **[EDIT]** to delete the selected note."),
      step("Hold **[OCT+]** for the note's sheet. Choose a row with **[KNOB 1]** (slide, nudge, fill, move, copy, delete), set it with **[KNOB 2]**, use **[OCT+]** to copy or delete, and **[OCT-]** to close.")
    ],
    ['Write a Riff', 'Write an eight-step riff by hand and give one note a slide.', 'It plays back the way you meant.'],
    [
      choice('Which knob changes note length?', ['KNOB 3', 'KNOB 1', 'MASTER']),
      yesNo('Is the NOTES page for synth tracks?')
    ],
    "Next, make steps change over time."
  ),
  'lesson-3-1': lesson(
    "A **parameter lock** gives one sound setting a different value on one step. A **fill condition** makes a step play only during a fill, or never during one.",
    [
      step("On a synth track, tap **[FX]** until the first FX page and turn **[KNOB 3]** (DLY). Delay becomes the lock setting."),
      step("**Hold [SEQ]**, hold a lit step and turn **[PRESETS]** to lock a value."),
      step("With the step still held, turn **[ALGORITHM]** to choose a different setting."),
      step("**Hold [SEQ]**, hold a lit step and press **[OCT+]** to cycle normal, fill only and no fill."),
      step("Play. **Hold [GLO]** and hold key 9 for a fill, or tap key 10 to fill the next bar."),
      step("When you want to remove them: **hold [SEQ]**, hold that step and press **[OCT-]** to clear its nudge, locks and condition.", "Undo does not bring cleared locks back.")
    ],
    ['Drop-In Fill', 'Add two fill-only hits and trigger them on the bar.', 'They are heard only during the fill.'],
    [
      choice('Which keys trigger a fill in the GLO layer?', ['Key 9 or 10', 'Key 1 or 2', 'Key 13']),
      yesNo('Can one step have its own sound setting?')
    ],
    "Next, perform the mix."
  ),
  'lesson-3-2': lesson(
    "**Hold [FX]** for punch-in effects on the whole mix, and **hold [GLO]** to mute, solo and set levels.",
    [
      step("With a loop playing, **hold [FX]** and hold white keys: loops, stutter, reverse, tape stop and more."),
      step("Still holding **[FX]**, try black keys: the lowest three remove lows, mids or highs."),
      step("**Hold [FX]** and turn **[KNOB 1]** for a filter, **[KNOB 2]** for dust and **[KNOB 3]** for kick ducking.", "Afterwards set the filter to centre, and dust and duck to 0; they stay where you leave them."),
      step("**Hold [GLO]**: keys 1 to 4 mute tracks and keys 5 to 8 solo them. Press again to undo."),
      step("**Hold [GLO]** and turn **[KNOB 1]** to **[KNOB 4]** to set the four levels."),
      step("**Hold [GLO]** and tap key 16 twice or more to tap the tempo.")
    ],
    ["Breakdown", "Mute the drums for four bars, then bring them back with an effect. Press on the first beat of the bar.", "The change lands on the bar."],
    [
      choice('Which layer mutes tracks?', ['[GLO]', '[SEL]', '[ARP]']),
      yesNo('Do punch-in effects stop when you release the key?')
    ],
    "Next, turn loops into a song."
  ),
  'lesson-3-3': lesson(
    "A **section** holds a whole loop. There are four, **A to D**, making one song on the FM-1. Your working loop is separate and is autosaved when stopped.",
    [
      step("Press **[PLAY]** to stop. **Hold [SAVE]** and press key 5 to save the loop as section **A**.", "If it asks you to press again, A already holds music: press again only if you can replace it."),
      step("Change the loop, stop it, then **hold [SAVE]** and press key 6 to save it as **B**."),
      step("**Hold [SAVE]** and press keys 1 or 2 to play A or B. While playing, the change starts at the next bar.", "Save your current loop first. When stopped, the section replaces it immediately."),
      step("With the loop playing, keep **[SAVE]** held and tap several section keys, such as A A B, then let go to start the chain."),
      step("While playing, **hold [SAVE]** and press key 14, then play sections with keys 1 to 4. Press key 14 again to stop."),
      step("Stop, **hold [SAVE]** and press key 13 for song mode, then press **[PLAY]**. When it ends, **hold [SAVE]** and press key 13 again to return to loop mode.", "For a second song, save a backup file in the web editor.")
    ],
    ['Verse and Chorus', 'Save two different sections and record an A A B B song.', 'PLAY in song mode plays it through.'],
    [
      choice('How many sections are there?', ['4', '8', '16']),
      yesNo('Does a section change wait for the next bar while playing?')
    ],
    "Next, connect other gear."
  ),
  'lesson-4-1': lesson(
    "SLOOP takes MIDI from the **3.5mm MIDI IN** jack and from **USB**. The FM-1 is a USB device, so a USB keyboard cannot plug straight into it. Tracks 1 to 3 use MIDI channels 1 to 3 and drums use channel 10 unless you change them.",
    [
      step("Connect by USB to a computer and play into your music software."),
      step("For a keyboard with a MIDI output, use the 3.5mm jack with a TRS-to-DIN adapter.", "If nothing plays, try the other adapter type, A or B."),
      step("Tap **[GLO]** until you reach the **MIDI** page and check each track's channel."),
      step("On **MIDI 2**, set **IN** to NOTES and **OUT** to SEQ if you want the sequencer to drive other gear."),
      step("On **MIDI 3**, set **CLOCK** to OUT only if the FM-1 should lead over USB.", "CLOCK OUT works only when SYNC is INT."),
      step("To follow another device's tempo, tap **[GLO]** until the **SYSTEM** page and turn **[KNOB 2]** (SYNC) to **USB** or **TRS**, whichever the clock arrives on. **INT** uses the FM-1's own tempo.")
    ],
    ['Play It Remotely', 'Play two different tracks from a computer by changing channel.', 'Each channel plays its own track.'],
    [
      choice('Which channel do the drums use at first?', ['10', '1', '16']),
      yesNo('Does a USB keyboard need a host between it and the FM-1?')
    ],
    "Finish with the Mini-Project."
  ),
  'lesson-4-2': lesson(
    "This project uses the whole course: a beat, a bass, chords, two sections and a performance.",
    [
      step("Save a backup. Stop, and return to loop mode if you are in song mode. Tap **[ENV]**, tap **[SAVE]** until **TOOLS**, then turn **[KNOB 4]** two clicks."),
      step("Record drums, a bass line and chords."),
      step("Add a fill and one parameter lock."),
      step("Stop, then **hold [SAVE]** and press key 5 to save section A.", "If A is used, press key 5 again within three seconds to replace it. Your backup has the old one."),
      step("Make a variation, stop, and save it to section B with key 6."),
      step("Perform it, switching sections with **[SAVE]** and using **[FX]** and **[GLO]**."),
      step("Stop and leave it untouched for about 20 seconds for autosave, then save a backup file in the web editor.")
    ],
    ['One-Minute Set', 'Play a one-minute piece with two sections and one punch-in effect.', 'You stay in time from start to finish.'],
    [
      choice('Where do you keep extra songs?', ['Backup files from the web editor', 'Sections E to H', 'USB rescue']),
      yesNo('Is the working loop autosaved when stopped?')
    ],
    "You've finished. The full SLOOP guide also covers engines, samples and your own drum kits."
  )
};
