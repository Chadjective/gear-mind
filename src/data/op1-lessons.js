// Written from Teenage Engineering's online guide for the original OP-1 (v.2.2), in our own words.
// Not for the OP-1 field, which works differently.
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

export const op1LessonContent = {
  'lesson-1-1': lesson(
    "The OP-1 is a synth, drum machine, sequencer and four-track tape recorder. Four **main mode** keys switch between **[SYNTH]**, **[DRUM]**, **[TAPE]** and **[MIXER]**.\n\nThe four colored encoders match the colors on the screen: turn the **blue** encoder to change the blue thing.",
    [
      step("Charge it over USB, then slide the power switch on the right side toward you.", "Use only 5V USB power."),
      step("Turn **[VOLUME]** to a comfortable level."),
      step("Press each main mode key in turn and look at the screen."),
      step("Press **[HELP]** to see which mode and sound you are on."),
      step("Hold **[HELP]** and press any other key to read its name and job.")
    ],
    ['Key Hunt', 'Use Help to identify five keys you do not know yet.', 'You can say what each of the five does.'],
    [
      choice('How many main modes are there?', ['Four', 'Two', 'Eight']),
      yesNo('Do the encoder colors match the screen?')
    ],
    "Next, make some noise: Playing and Choosing Sounds."
  ),
  'lesson-1-2': lesson(
    "Keys **1–8** hold eight synth sounds and eight drum kits. Each sound has four parts under **T1–T4**: engine, envelope, effect and LFO.\n\nThe OP-1 keeps your changes as you go; there is no power-off save step.",
    [
      step("Press **[SYNTH]**, then try sound keys **1** to **8**."),
      step("Play the musical keyboard. Use the **arrow keys** to shift octaves."),
      step("Hold **[HELP]** while playing to see note names."),
      step("Press **[SHIFT]** + a sound key to open the preset list for that slot.", "Loading a preset replaces what is in the slot. Save a sound you made first (lesson 1-5)."),
      step("Turn the **blue** encoder to pick an engine type and **green** to pick a preset, then press the sound key again to confirm."),
      step("Press **[DRUM]** and try the kits on keys **1** to **8**.")
    ],
    ['Favorites', 'Find a bass, a lead and a drum kit you like and remember their keys.', 'You can jump to each in one or two presses.'],
    [
      choice('How do you open the preset list for a slot?', ['[SHIFT] + the sound key', '[HELP] twice', '[TAPE] + [MIXER]']),
      yesNo('Do the arrow keys shift octaves in Synthesizer mode?')
    ],
    "Next, change the sound: Engine and Envelope."
  ),
  'lesson-1-3': lesson(
    "The **engine** (T1) makes the raw tone. The **envelope** (T2) shapes it over time: **attack**, **decay**, **sustain** and **release**.\n\n**[SHIFT] + [SYNTH]** takes the sound back to its last saved version if you get lost.",
    [
      step("In Synthesizer mode pick a sound and press **[T1]**. Turn each encoder while holding a note."),
      step("Press **[T2]**. Turn **blue** for attack, **green** for decay, **white** for sustain, **orange** for release."),
      step("Make a slow pad: raise attack and release."),
      step("While on the envelope screen, hold **[SHIFT]** to find play mode: poly, mono, legato or unison."),
      step("Press **[SHIFT] + [T1]** to browse engines; choose with **blue** and press **[T1]**.", "This swaps only the engine and keeps the envelope, effect and LFO."),
      step("Press **[SHIFT] + [SYNTH]** to undo your edits.", "This discards all unsaved edits to the sound.")
    ],
    ['Pluck and Pad', 'Turn one sound into a short pluck and then into a slow swell.', 'The two are clearly different using only the envelope.'],
    [
      choice('Which control sets how long a note fades after release?', ['Release', 'Attack', 'Sustain']),
      yesNo('Can you change the engine and keep the effect?')
    ],
    "Next, add movement: Effects and LFO."
  ),
  'lesson-1-4': lesson(
    "An **effect** (T3) colors the sound. An **LFO** (T4) turns a control for you, over and over or in response to something.",
    [
      step("Press **[T3]** to open the effect. Press it again to switch it on or off."),
      step("Press **[SHIFT] + [T3]**, scroll with **blue** and press **[T3]** to choose a different effect."),
      step("Press **[T4]**, then **[SHIFT] + [T4]** to see the LFO types."),
      step("Choose **tremolo** and press **[T4]**."),
      step("While holding a note, turn **blue** for speed, **green** for pitch and **white** for volume. Press **[T4]** again to switch the LFO off or on.", "Some controls need several clicks before the value changes.")
    ],
    ['Wobble', 'Give a held note a gentle vibrato.', 'You can switch the LFO off and on and hear the change.'],
    [
      choice('Which key opens the LFO?', ['T4', 'T1', 'T2']),
      yesNo('Does pressing T3 again toggle the effect?')
    ],
    "Next, keep your work: Saving a Sound."
  ),
  'lesson-1-5': lesson(
    "Your edits stay in the slot, but loading a preset or reverting replaces them. Holding a sound key stores a **snapshot** you can load again later.",
    [
      step("Make a sound you like in slot **1**."),
      step("**Hold** that sound key for five seconds. A file named with the date and time is stored in the snapshot folder."),
      step("Press **[SHIFT]** + another sound key whose sound you can lose, and find your snapshot in the list."),
      step("Load it to confirm it is there.", "This replaces whatever that second slot held.")
    ],
    ['Keeper', 'Save one synth sound and one drum kit of your own.', 'You can load both from the preset list.'],
    [
      choice('How do you save a sound?', ['Hold its sound key for five seconds', 'Press [SHIFT] + [TAPE]', 'Turn the unit off']),
      yesNo('Can loading a preset replace unsaved edits?')
    ],
    "Next, record: Your First Tape Track."
  ),
  'lesson-2-1': lesson(
    "The **tape** has four tracks and about six minutes. In Tape mode **T1–T4** pick the track and the **orange** encoder sets the recording level.\n\nRecording over material on the same track **adds** to it.",
    [
      step("Choose your sound in **[SYNTH]** or **[DRUM]** mode."),
      step("Press **[TAPE]**, then **[T1]**."),
      step("Set the level with **orange**."),
      step("Press **[REC] + [PLAY]**, then play."),
      step("Turn **blue** to a stretch where the track shows no recorded line. If the tape is already in use, **[STOP] + [►]** jumps to the end of the last take.", "Tape always adds on top. To redo a part, lift the old take first."),
      step("Press **[STOP]** when done."),
      step("Press **[STOP] + [◄]** to return to the start, then **[PLAY]**.")
    ],
    ['First Take', 'Record a short drum groove on track 1.', 'It plays back cleanly from the start.'],
    [
      choice('Which keys start recording?', ['[REC] + [PLAY]', '[SHIFT] + [TAPE]', '[STOP] twice']),
      yesNo('Does recording over a take add to it?')
    ],
    "Next, build up: Layers on Four Tracks."
  ),
  'lesson-2-2': lesson(
    "Keeping each part on its own **track** lets you balance and redo parts separately. Pressing T1–T4 changes where you record.",
    [
      step("Make sure the other tracks you are about to use are empty where you will record.", "Recording over a take on the same track adds to it."),
      step("Return to the start with **[STOP] + [◄]**."),
      step("Pick a bass sound in **[SYNTH]**, then press **[TAPE]** and **[T2]**."),
      step("Record while listening to track 1."),
      step("Repeat for a melody on **[T3]**."),
      step("Press **[REVERSE]** (a tape trick key) while playing to hear it backward, then press it again.")
    ],
    ['Three Parts', 'Record drums, bass and melody on three tracks.', 'All three play together.'],
    [
      choice('How do you choose the recording track?', ['T1–T4 in Tape mode', 'Sound keys 1–8', 'The volume knob']),
      yesNo('Can you record a new part while hearing the others?')
    ],
    "Next, rearrange: Lift, Drop and Split."
  ),
  'lesson-2-3': lesson(
    "A recorded section is a **take**. Center one under the tape head and it turns blue. **[LIFT]** removes it to memory and **[DROP]** places it, so you can move, copy or delete.",
    [
      step("In Tape mode, choose a track and scrub with the **blue** encoder until a take turns blue."),
      step("Press **[LIFT]** to pick it up."),
      step("Press **[DROP]** to put it back.", "To undo a lift, press [DROP] before moving the tape or lifting anything else. Only the last lift is kept."),
      step("The tape is now at the end of the take. Press **[DROP]** again for a copy with no gap, or move along first to place it elsewhere."),
      step("Use **[SPLIT]** to cut a take in two, and **[SHIFT] + [SPLIT]** to join."),
      step("Hold **[SHIFT]** and turn **blue** to slide a take.")
    ],
    ['Repeat It', 'Copy a short take so it plays twice.', 'The copy follows the original without a gap.'],
    [
      choice('What does Lift do?', ['Removes a take to memory', 'Raises the volume', 'Changes the track']),
      yesNo('Can you Drop the same take more than once?')
    ],
    "Next, play the tape live: Loops and Tape Tricks."
  ),
  'lesson-2-4': lesson(
    "In Tape mode the sound keys become **tape tricks**: **loop in**, **loop out**, **loop**, **break**, **reverse**, **chop** and two memories.",
    [
      step("Play the tape and press **[LOOP IN]** where the loop should start."),
      step("Press **[LOOP OUT]** where it should end, and check **[LOOP]** is on."),
      step("Try **[CHOP]** for a tempo-locked stutter."),
      step("Try **[BREAK]** to stop the sound while the loop keeps time."),
      step("Press **[LOOP]** again to leave the loop.")
    ],
    ['Live Edit', 'Perform a short break and chop over a looped section.', 'You come back in on the beat.'],
    [
      choice('What do the sound keys become in Tape mode?', ['Tape tricks', 'New tracks', 'Preset saves']),
      yesNo('Can you loop a section of tape?')
    ],
    "Put it together: Mini-Project: Tape Sketch."
  ),
  'lesson-2-5': lesson(
    "A sketch is a short piece with a few layers. You have everything you need: sounds, tracks and takes.",
    [
      step("Press **[STOP] + [►]** to reach the end of the last take, then move on a little to empty tape.", "Do not erase the tape to make room unless you have backed it up (lesson 5-3)."),
      step("Record a drum part on track 1."),
      step("Add bass on track 2 and a melody on track 3. Rewind with **[◄]** to where the drums begin before each part."),
      step("Loop the section and listen."),
      step("Turn **[LOOP]** off, then lift and redo any take you dislike.", "Loop points can limit what Lift picks up. Check what was removed; [DROP] straight away puts it back.")
    ],
    ['Thirty Seconds', 'Make a three-part sketch about thirty seconds long.', 'It plays through without mistakes you want to fix.'],
    [
      choice('Why use separate tracks?', ['To redo and balance parts separately', 'To charge faster', 'To change the octave']),
      yesNo('Should you back up before erasing tape?')
    ],
    "Next, lock the timing: Tempo and Beat Match."
  ),
  'lesson-3-1': lesson(
    "**[TEMPO]** sets the master tempo. In **beat match** mode, tempo and tape speed are linked and **bar markers** appear above the tape, so parts line up.",
    [
      step("Press **[TEMPO]** and turn the **green** encoder to select beat match."),
      step("Set the tempo with **blue**, or tap **[TEMPO]** in time.", "Set the tempo before you record."),
      step("Turn **orange** up to set the metronome pitch and press **[PLAY]**."),
      step("Turn **orange** all the way down to silence it."),
      step("In Tape mode with the tape stopped, press **[SHIFT]** + an arrow to jump bar by bar.")
    ],
    ['On the Grid', 'Set 90 BPM and record a part that starts on a bar marker.', 'The take lines up with the markers.'],
    [
      choice('What does beat match link together?', ['Tempo and tape speed', 'Volume and pan', 'Synth and mic']),
      yesNo('Can you tap the tempo?')
    ],
    "Next, enter notes by step: The Endless Sequencer."
  ),
  'lesson-3-2': lesson(
    "A **sequencer** stores notes, not sound, so you can change the sound afterwards. **Endless** records one step per note while you hold **[SHIFT]**, then plays when you press a key.",
    [
      step("In Synthesizer mode, press the **[SEQUENCER]** key."),
      step("Press **[SHIFT] + [SEQUENCER]**, choose **Endless** with **blue** and press **[SEQUENCER]**."),
      step("Hold **[SHIFT]** and play your notes one by one. Release **[SHIFT]**."),
      step("Press and hold a key to play. **C** gives the original pitch; other keys transpose."),
      step("While holding **[SHIFT]**, press **[►]** for a rest or **[◄]** to delete the last note."),
      step("Turn **blue** to set the step rate, such as 1/16. Turn **orange** until **HOLD** lights to keep it playing, and back to stop.")
    ],
    ['Riff', 'Enter an eight-step bass line and play it in two keys.', 'The same riff sounds at both pitches.'],
    [
      choice('Which key played gives the original pitch?', ['C', 'A', 'F']),
      yesNo('Can you change the sound and keep the notes?')
    ],
    "Next, program drums: The Pattern Sequencer."
  ),
  'lesson-3-3': lesson(
    "**Pattern** is a 16-step grid, good for drums. Drum mode has its own sequencer memory, separate from the synth.",
    [
      step("Press **[DRUM]**, then **[SHIFT] + [SEQUENCER]**, choose **Pattern** and press **[SEQUENCER]**."),
      step("Move the cursor with **blue**."),
      step("Hold **[SHIFT]** and press a drum key to place a hit; release, move and repeat.", "Let go of [SHIFT] before turning blue. Together they erase."),
      step("To erase, hold **[SHIFT]** and turn **blue**."),
      step("Turn **orange** until **HOLD** lights to play it."),
      step("Add **swing** with **green**, then turn **orange** back to stop.")
    ],
    ['Basic Beat', 'Put kicks on steps 1, 5, 9, 13 and snares on 5 and 13.', 'The pattern loops evenly.'],
    [
      choice('How many steps does Pattern have?', ['16', '8', '128']),
      yesNo('Do Synth and Drum modes have separate sequences?')
    ],
    "Next, explore: Tombola, Sketch and Arpeggio."
  ),
  'lesson-3-4': lesson(
    "Other sequencers trade precision for surprise. **Tombola** bounces notes around a drum, **Sketch** plays a drawing and **Arpeggio** spreads a held chord.",
    [
      step("In Synthesizer mode, press **[SHIFT] + [SEQUENCER]**, choose **Tombola** with **blue** and press **[SEQUENCER]**."),
      step("Play a few keys to drop notes in, then turn **blue** for spin, **green** for gravity and **white** to open it."),
      step("Open the browser again with **[SHIFT] + [SEQUENCER]** and choose **Sketch** the same way. Draw with **blue** and **green**. Hold **[SHIFT]** and turn **orange** clockwise to start, counterclockwise to stop."),
      step("To erase the sketch, hold **[SHIFT]** and turn **blue** counterclockwise."),
      step("Open the browser again, choose **Arpeggio**, hold a chord and try the **green** and **white** encoders.")
    ],
    ['Happy Accident', 'Find one phrase with any of these and record it to an empty stretch of tape.', 'You have a take you would not have played by hand.'],
    [
      choice('Which sequencer plays a shape you draw?', ['Sketch', 'Pattern', 'Endless']),
      yesNo('Can Arpeggio spread out a held chord?')
    ],
    "Next, build your own kit: Drum Kits."
  ),
  'lesson-4-1': lesson(
    "A drum kit is one sample (up to **12 seconds**) cut into pieces, one per key. You set where each piece starts and ends.",
    [
      step("Press **[DRUM]**, pick a sample-based kit you can afford to change, and press **[T1]**.", "Save it first if you made it: hold its sound key for five seconds."),
      step("Press the key you want to edit."),
      step("Turn **green** for the start point and **white** for the end. Add **[SHIFT]** for fine tuning."),
      step("Turn **blue** for pitch and **orange** for play to end, loop or play once. **[SHIFT] + orange** sets level."),
      step("To copy a slice, keep holding its key and press **[LIFT]**, then keep holding another key and press **[DROP]**.", "Drop any lifted tape take you want to keep first. The copy replaces the second key's settings.")
    ],
    ['Tuned Kit', 'Make three keys play the same snare at three pitches.', 'You hear one snare, low, middle and high.'],
    [
      choice('What is the longest drum sample?', ['12 seconds', '2 minutes', '6 minutes']),
      yesNo('Can each key have its own start and end point?')
    ],
    "Next, record the world: Sampling."
  ),
  'lesson-4-2': lesson(
    "With a **sampler** engine you can record from the built-in mic, line in, FM radio or USB. **[SHIFT] + [MIC]** opens the input screen.",
    [
      step("Press **[SYNTH]**, then **[SHIFT]** + a sound slot you can overwrite."),
      step("Choose **Sampler** and press that sound key."),
      step("Press **[SHIFT] + [MIC]** and choose the microphone with **blue**.", "The first time, you are asked whether to enable FM radio."),
      step("Set threshold and gain with **white** and **orange**."),
      step("**Hold** a key, make a sound into the mic, and release.", "The synth sampler records up to 6 seconds."),
      step("Play the keyboard to hear it at different pitches.")
    ],
    ['Voice Instrument', 'Sample a sung note and play a melody with it.', 'The melody is recognizably your voice.'],
    [
      choice('Which keys open the input screen?', ['[SHIFT] + [MIC]', '[SHIFT] + [TAPE]', '[HELP] + [MIXER]']),
      yesNo('Can you sample from the built-in microphone?')
    ],
    "Next, balance your song: The Mixer."
  ),
  'lesson-5-1': lesson(
    "The **mixer** turns four tape tracks into stereo. T1 is levels and pan, T2 EQ, T3 a master effect and T4 the master output with **drive**.",
    [
      step("In Tape mode, press **[PLAY]** so you have something to balance."),
      step("Press **[MIXER]**, then **[T1]**. Each encoder color sets one track's level."),
      step("Hold **[SHIFT]** and turn an encoder to pan that track."),
      step("Press **[T2]**: **blue** low, **green** mid, **white** high, **orange** overall amount."),
      step("Press **[T3]** for the master effect; press again to switch it off."),
      step("Press **[T4]** and add a little drive."),
      step("Press **[SHIFT] + [MIXER]** to check the sound path.", "A warning symbol means an important level is at zero.")
    ],
    ['Rough Mix', 'Balance your sketch and pan two parts apart.', 'Every part can be heard.'],
    [
      choice('Where is the EQ?', ['T2 in Mixer mode', 'T1 in Tape mode', 'Sound key 8']),
      yesNo('Can you pan each tape track?')
    ],
    "Next, print it: Recording to Album."
  ),
  'lesson-5-2': lesson(
    "**Album** records the master output, including EQ, effects and live moves, onto side A or B. Recording a side again **overwrites** it.",
    [
      step("If either album side holds something you want, do lesson 5-3 (Backing Up) first."),
      step("Set your tape to the start of the piece."),
      step("Press **[ALBUM]**, choose a side you do not need, and press **[T1]** to record."),
      step("Press **[TAPE]**, then **[PLAY]**, and let the piece run."),
      step("Press **[ALBUM]** again, then **[STOP]**.")
    ],
    ['Print Your Mix', 'Record your finished sketch to the album.', 'The album side plays your mix.'],
    [
      choice('What does Album record?', ['The master output', 'Only track 1', 'The microphone only']),
      yesNo('Can recording again overwrite a side?')
    ],
    "Next, protect it: Backing Up."
  ),
  'lesson-5-3': lesson(
    "**Disk mode** makes the OP-1 appear as a drive on a computer, with your sounds, tape tracks and album as audio files.",
    [
      step("Connect the OP-1 to your computer with USB."),
      step("Press **[SHIFT] + [ALBUM]** for COM, then **[T3]** for disk mode."),
      step("Copy all the folders to a backup folder on your computer."),
      step("Check that the tape and album files are there."),
      step("Eject the drive on the computer, then press **[T1]** to return to normal OP-1 mode.")
    ],
    ['Safety Net', 'Make a dated backup of the whole OP-1.', 'The backup folder holds your tape and album files.'],
    [
      choice('Which key selects disk mode in COM?', ['T3', 'T1', 'T4']),
      yesNo('Are tape tracks available as files in disk mode?')
    ],
    "Finish with the Mini-Project: Your First Song."
  ),
  'lesson-5-4': lesson(
    "This project uses the whole course: a sound of your own, a sequence, four-track tape, a mix and a backup.",
    [
      step("Turn on beat match and set a tempo."),
      step("Find a stretch of empty tape, then program a drum pattern and record it to track 1."),
      step("Add bass and melody on tracks 2 and 3."),
      step("Put a sample of your own on track 4."),
      step("Mix, then record to an album side you do not need."),
      step("Back up in disk mode.")
    ],
    ['Finish Something', 'Complete a one-minute song and back it up.', 'You can play the file on your computer.'],
    [
      choice('Which mode mixes the four tracks?', ['Mixer', 'Synthesizer', 'Drum']),
      yesNo('Should you keep a backup on a computer?')
    ],
    "You've finished the course. Start another song using a sequencer you have used less."
  )
};
