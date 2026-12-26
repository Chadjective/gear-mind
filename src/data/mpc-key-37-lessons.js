// Written from Akai's MPC standalone OS user guide (v3.10), in our own words.
// Button names are those of the original MPC Key 37, not the G2.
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

export const mpcLessonContent = {
  'lesson-1-1': lesson(
    "The MPC Key 37 is a sampler, drum machine, synth and sequencer in one box. You work with the **touchscreen**, the **data dial** (turn to change, press to enter), the **pads** and the **keys**.\n\n**[MAIN]** is home base and **[MENU]** lists every mode. White writing on a button is its second job, reached by holding **[SHIFT]**.",
    [
      step("Turn the MPC on with the power switch on the back. Tap through the welcome messages, then choose **New Project** at the bottom of the demo list.", "Save any work you want to keep before starting a new project."),
      step("Press **[MAIN]** to see Main Mode: your sequence at the top and the selected track below it."),
      step("Press **[MENU]** and look over the modes, then press **[MAIN]** to return."),
      step("Tap the sequence's tempo (**BPM**) and turn the **data dial** to change it, then try the **–** and **+** buttons."),
      step("Press **[UNDO]** to reverse that change if needed.", "[SHIFT] + [UNDO] redoes it.")
    ],
    ['Out and Back', 'Open three modes from the Menu and return to Main after each.', 'You can get back to Main without thinking about it.'],
    [
      choice('Which button lists every mode?', ['[MENU]', '[ERASE]', '[TAP TEMPO]']),
      yesNo('Do you hold [SHIFT] to reach a button\'s second function?')
    ],
    "Next, meet the pads: Pads and Tracks."
  ),
  'lesson-1-2': lesson(
    "A project is made of **tracks**. A new project on the Key 37 has a plugin instrument track followed by a **drum track**. The keys and pads play whichever track is selected.\n\nThe 16 pads repeat across **pad banks**: the four bank buttons give A to D, and with **[SHIFT]** they give E to H. Pads respond to how hard you hit them.",
    [
      step("In Main Mode, tap **Track +** at the bottom of the screen until **Track 2**, the drum track, is selected."),
      step("Tap each pad and listen. Hit some softly and some hard."),
      step("Press the other **Pad Bank** buttons, then return to bank **A**.", "The factory kit is on bank A. The other banks are empty for now, so they are silent."),
      step("Press **[FULL LEVEL]** and hit softly: every hit is now full strength. Press it again to turn it off."),
      step("Turn **Main Volume** to a comfortable level.")
    ],
    ['Pad Memory', 'Find a kick, a snare and a hi-hat and play them in turn.', 'You can hit all three without looking at the screen.'],
    [
      choice('What does Full Level do?', ['Plays every hit at maximum velocity', 'Raises the main volume', 'Mutes the pads']),
      yesNo('Do the pads play the selected track?')
    ],
    "Next, capture it: Record a Drum Beat."
  ),
  'lesson-1-3': lesson(
    "A **sequence** is a loop of bars that records what you play; a new one is two bars long. **[REC]** records over what is there, while **[OVERDUB]** adds to it.\n\nAfter the first pass of a **[REC]** take, the MPC switches to overdub by itself and keeps looping, so you can build the beat one sound at a time.",
    [
      step("Select the drum track and make sure **SEQ REC ARM** at the bottom of the screen is on."),
      step("Press **[REC]**, then **[PLAY]**. Listen for the one-bar count-in."),
      step("Play a simple hi-hat pattern."),
      step("Keep it looping and add a kick, then a snare."),
      step("Press **[STOP]**, then **[PLAY START]** to hear it from the top."),
      step("To add more later, press **[OVERDUB]** and then **[PLAY]**.", "Press [STOP] before [UNDO] to remove the last take. While recording, [UNDO] erases the whole take.")
    ],
    ['Boom and Snap', 'Record kick on beats 1 and 3, snare on 2 and 4 and hi-hats between.', 'The two bars loop and sound steady.'],
    [
      choice('Which button adds notes without erasing?', ['[OVERDUB]', '[REC]', '[ERASE]']),
      yesNo('Is a new sequence two bars long?')
    ],
    "Next, keep it safe: Saving Your Project."
  ),
  'lesson-1-4': lesson(
    "A **project** holds your sequences, tracks, samples and settings. Save it early and often.\n\n**Project As** saves a new file under a new name. Once a project has been saved, **Project** overwrites that file without asking for a name.",
    [
      step("Press **[MENU]** and tap **Save** at the bottom of the screen."),
      step("Tap **Project As**."),
      step("In the **Storage** column, choose **Internal** or your SD card or USB drive."),
      step("Tap **File Name** and type a name on the screen keyboard."),
      step("Tap **Save**.", "Once a project has a name, the [SAVE] button may overwrite it straight away. Use Project As to keep the earlier version.")
    ],
    ['Two Versions', 'Save your beat, add a sound, then save it again under a second name.', 'Both versions exist in your storage.'],
    [
      choice('Which makes a new file?', ['Project As', 'Project', 'Undo']),
      yesNo('Can Project overwrite the last saved version?')
    ],
    "Put it together in the Mini-Project: Your First Loop."
  ),
  'lesson-1-5': lesson(
    "You have selected a track, recorded, overdubbed and saved. This project repeats that from a clean start so it becomes habit.",
    [
      step("Save your current work, then start a **New Project** from the Save window."),
      step("Select the drum track and choose your kick, snare and hat pads."),
      step("Press **[REC]**, then **[PLAY]**, and record the hi-hats."),
      step("Add kick and snare while it loops, then press **[STOP]**."),
      step("With playback stopped, press **[UNDO]** if a take went wrong, then press **[OVERDUB]** and **[PLAY]** to try again."),
      step("Save with **Project As**.")
    ],
    ['Five-Minute Beat', 'Make and save a two-bar loop from a new project in under five minutes.', 'A saved project that plays your beat.'],
    [
      choice('What does the MPC do after the first recorded pass?', ['Switches to overdub', 'Stops', 'Erases the sequence']),
      yesNo('Should you save before starting a new project?')
    ],
    "Next, use the keyboard: Choosing Sounds."
  ),
  'lesson-2-1': lesson(
    "**Sounds Mode** is the quickest way to audition the built-in instruments and their presets. You can keep the ones you like in **Favorites** slots.",
    [
      step("In Main Mode, select the plugin track (**Track 1**)."),
      step("Press **[SOUNDS]**."),
      step("Choose an instrument and preset, and play the keys."),
      step("Use **Oct -** and **Oct +** to move the keyboard up and down."),
      step("Tap the **Sounds** tab at the bottom left to switch to **Favorites**.", "[SHIFT] + [SOUNDS] also opens Favorites."),
      step("**Press and hold** an empty slot to store the current preset.")
    ],
    ['Palette', 'Store a bass, a keys sound and a pad in three favorite slots.', 'You can switch between all three from Favorites.'],
    [
      choice('How do you save a favorite?', ['Press and hold an empty slot', 'Press [ERASE]', 'Press [REC]']),
      yesNo('Do the Octave buttons transpose the keyboard?')
    ],
    "Next, add a melody: Recording a Melody."
  ),
  'lesson-2-2': lesson(
    "Each instrument lives on its own **track**, so a melody stays separate from the drums. A **plugin track** hosts one of the MPC's built-in instruments.",
    [
      step("In Main Mode, tap **+ New Track** and choose **Plugin**."),
      step("Set the **Plugin** and **Preset** fields."),
      step("Make sure the new track is selected and **SEQ REC ARM** is on."),
      step("Press **[OVERDUB]**, then **[PLAY]**, and play a simple line on the keys over your drums.", "Don't use [REC] here: it can erase what is already in the sequence."),
      step("Press **[STOP]** and listen with **[PLAY START]**.")
    ],
    ['Bass Under the Beat', 'Overdub a four-note bass line on its own track.', 'Drums and bass play together and can be told apart.'],
    [
      choice('What is the safe way to add a part to an existing beat?', ['[OVERDUB] then [PLAY]', '[REC] then [PLAY]', '[ERASE] then [PLAY]']),
      yesNo('Does each instrument go on its own track?')
    ],
    "Next, let it play for you: Arpeggiator and Chords."
  ),
  'lesson-2-3': lesson(
    "The **arpeggiator** turns held notes into a moving pattern in time with the tempo. **Latch** keeps it going after you let go.\n\n**Chord Mode** lets one key play a whole chord.",
    [
      step("Select your plugin track and press **[ARP]**."),
      step("Hold a chord on the keys and listen."),
      step("Press **[LATCH]**, play a chord and let go."),
      step("**Press and hold [ARP]** to open its settings."),
      step("Change the **Time Division** and the number of **Octaves**, then close the window."),
      step("Turn **[LATCH]** and **[ARP]** off."),
      step("Play and hold a chord, then press **[SHIFT] + [LATCH]** to use it in Chord Mode. Play single keys.", "Press the same buttons again to leave Chord Mode."),
      step("Press **[SHIFT] + [LATCH]** again to turn Chord Mode off, and check that one key plays one note.")
    ],
    ['Moving Chords', 'Latch an arpeggio over your beat and change chords in time.', 'The pattern stays locked to the drums.'],
    [
      choice('What keeps the arpeggio going hands-free?', ['Latch', 'Undo', 'Erase']),
      yesNo('Can one key play a whole chord?')
    ],
    "Next, play melodies on the pads: Notes and Chords on Pads."
  ),
  'lesson-2-4': lesson(
    "**Pad Perform** maps notes, chords or progressions onto the pads for keygroup, plugin, MIDI and CV tracks. It does not work on drum tracks.\n\nChoose a **root note** and **scale** and every pad in **Notes** type stays in key.",
    [
      step("Select your plugin track."),
      step("Hold **[SHIFT]** and press **[16 LEVEL]** to open Pad Perform."),
      step("Set the type to **Notes**."),
      step("Set the root note to A and the scale to **Natural Minor**."),
      step("Close the window and play the pads."),
      step("In Main Mode, tap the **Pad Perform** icon in the Track section, choose **Chords**, and play a slow progression.")
    ],
    ['Pad Player', 'Play a melody in A minor over your beat using only the pads.', 'No notes sound out of key.'],
    [
      choice('Which track type cannot use Pad Perform?', ['Drum', 'Plugin', 'Keygroup']),
      yesNo('Can pads play chords?')
    ],
    "Next, tidy your timing: Timing Correct."
  ),
  'lesson-3-1': lesson(
    "**Timing Correct (TC)** moves notes toward a grid. The **Time Division** sets the grid, **Strength** sets how firmly notes are pulled and **Swing** adds a shuffle.\n\nA lower strength keeps some of your own feel.",
    [
      step("In Main Mode, select an unused **Sequence** and the drum track. If Timing Correct is on, turn it off with **[SHIFT] + [TC]**.", "An unused sequence is marked (unused)."),
      step("Press **[REC]**, then **[PLAY]**, play hi-hats loosely on purpose, then press **[STOP]**."),
      step("Press **[TC]** to open Timing Correct."),
      step("Set **Time Division** to 1/16 and apply it with **Do It**."),
      step("Listen, then press **[UNDO]** to compare with the loose version."),
      step("Open **[TC]** again, lower **Strength** and add a little **Swing**, then **Do It**.", "[SHIFT] + [TC] turns Timing Correct on or off for what you play.")
    ],
    ['Tight or Loose', 'Make one strict version and one swung version of your hats.', 'You can hear and describe the difference.'],
    [
      choice('Which setting chooses the grid?', ['Time Division', 'Velocity', 'Volume']),
      yesNo('Does a lower Strength keep more of your timing?')
    ],
    "Next, program without playing: The Step Sequencer."
  ),
  'lesson-3-2': lesson(
    "In the **Step Sequencer** the 16 pads become 16 steps of a bar. A lit pad has a note; press it to remove the note. You choose which pad's sound you are writing for on screen.",
    [
      step("In Main Mode, select an unused **Sequence**, then select the drum track.", "On a sequence that already has notes, pressing a lit pad deletes that note."),
      step("Hold **[SHIFT]** and press **[GRID]** (Step Seq)."),
      step("Use the **Pad -/+** buttons on screen to choose your kick."),
      step("Press **[PLAY]** and press pads 1, 5, 9 and 13."),
      step("Choose the snare and add steps 5 and 13."),
      step("Choose a hat and add every other step.", "Press [MAIN] when you are done."),
      step("Use **Bar -/+** at the bottom of the screen to go to bar 2 and enter the steps again.", "A new sequence is two bars long. Each pad is a 1/16 step unless you change Step Size.")
    ],
    ['Four on the Floor', 'Build a full beat without playing anything in real time.', 'Kick, snare and hat all loop correctly.'],
    [
      choice('In Step Sequencer mode, what does each pad represent?', ['A step', 'A project', 'An effect']),
      yesNo('Does pressing a lit pad delete that note?')
    ],
    "Next, fix single notes: Editing in Grid View."
  ),
  'lesson-3-3': lesson(
    "**Grid View** shows your notes on a timeline. Draw with the **pencil**, remove with the **eraser**, and use **Nudge** or **Transpose** on selected notes.",
    [
      step("Press **[GRID]**."),
      step("Tap the **pencil** icon and tap a square to add a note."),
      step("Tap the **eraser** icon and tap a note to remove it."),
      step("Tap the **select** box, tap a note, then tap **Nudge** and turn the data dial."),
      step("Tap **∧** at the lower right to show the velocity lane. With the **pencil** selected, drag a note's bar up or down."),
      step("Press **[UNDO]** for anything you dislike.")
    ],
    ['Ghost Notes', 'Add two very quiet snare hits to your beat.', 'You can hear them without them taking over.'],
    [
      choice('What shows how hard each note was hit?', ['Velocity lane', 'Metronome', 'Pad bank']),
      yesNo('Can you add notes by tapping in Grid View?')
    ],
    "Next, balance it: Levels, Pan and Effects."
  ),
  'lesson-3-4': lesson(
    "**Track Edit** shapes individual pads: level, pan, tuning and **insert effects**. The **Track Mixer** balances whole tracks.",
    [
      step("Select the drum track and press **[EDIT]**."),
      step("Press the snare pad. On the **Global** tab, adjust **Pad Level** and **Pad Pan**."),
      step("Tap **Effects** at the bottom of the screen so the first square under it is lit."),
      step("Double-tap an empty slot, double-tap a reverb to load it, then tap **Close**.", "Tap the slot's On/Off button to compare."),
      step("Press **[MIX]** and set the level of each track.")
    ],
    ['Room for Everything', 'Give the snare some space and balance drums against bass.', 'Each part can be heard clearly.'],
    [
      choice('Where do you balance whole tracks?', ['Track Mixer', 'Step Sequencer', 'Sampler']),
      yesNo('Can one pad have its own effect?')
    ],
    "Next, record your own sounds: Sampling."
  ),
  'lesson-4-1': lesson(
    "The **Sampler** records audio from the rear **inputs**. **Rec Vol** sets the input level, and a **threshold** can start recording as soon as sound arrives.\n\nYou then name the recording and assign it to a pad.",
    [
      step("Plug a line-level source into the rear inputs, with your monitors turned down.", "Don't plug a microphone straight in."),
      step("Hold **[SHIFT]** and press **[SAMPLE EDIT]** to open the Sampler."),
      step("Set the input to **Input 1,2** and turn **Rec Vol** until the meter moves without constantly peaking."),
      step("Set the **threshold** fairly low, around -50 dB, and tap **Arm**."),
      step("Play your source, then tap the round **Stop** button."),
      step("Name it, set **Track** to the drum track and **Assign to Pad** to an empty pad, such as one in bank B, then tap **Keep**.", "Choosing a used pad can replace its sound.")
    ],
    ['Found Sound', 'Sample a sound from your room or instrument onto an empty pad.', 'Pressing the pad plays your sound at a healthy level.'],
    [
      choice('Which knob sets the input level?', ['Rec Vol', 'Main Volume', 'Data dial']),
      yesNo('Can recording start automatically when sound arrives?')
    ],
    "Next, cut up a loop: Chopping."
  ),
  'lesson-4-2': lesson(
    "**Chop Mode** cuts a loop into **slices** and puts them on the pads in order. The **threshold** changes how many slices you get; turn it both ways and watch the markers.\n\nConverting the slices to a new drum track lets the loop follow your tempo and be rearranged.",
    [
      step("Press **[LOAD]**, find a drum loop and tap **Load to Pool**."),
      step("Press **[SAMPLE EDIT]** and select the loop in the **Sample** field."),
      step("Tap **Trim/Chop** at the lower left until it says **Chop**, then choose **Threshold**."),
      step("Adjust the threshold until each hit has a slice marker, then play the pads."),
      step("Hold **[SHIFT]** and tap **Convert**, then choose **New Drum Track Using Slices** with **Create Events** checked."),
      step("Set **Bars** to the length of your loop, for example 2.", "The wrong number makes the loop play at the wrong speed."),
      step("Tap **Do It** and press **[PLAY]**.")
    ],
    ['Flip It', 'Select an unused sequence and your new slice track, then record a pattern using the slices in a different order.', 'It sounds like a new beat made from the old one.'],
    [
      choice('What does the Threshold setting change?', ['How many slices are made', 'How loud the loop is', 'The project name']),
      yesNo('Are slices assigned to pads?')
    ],
    "Next, build song parts: Sequences and Track Mutes."
  ),
  'lesson-5-1': lesson(
    "Each **sequence** can be a section of a song, such as verse or chorus. **Track Mute** mode turns parts on and off from the pads, one pad per track.",
    [
      step("In Main Mode, note your current **Sequence**, then select the next, unused one."),
      step("Record a different part there."),
      step("Go back to the first sequence and press **[MUTE]** to open Track Mute."),
      step("Press **[PLAY]** and press a pad to mute that track. Press again to bring it back."),
      step("Tap **Time Division**, choose 1 Bar and make sure **TC** is on, so mutes land on the bar."),
      step("Unmute every track before moving on.", "Mutes can carry into your song and export.")
    ],
    ['Build-Up', 'Start with drums only and bring in one track every two bars.', 'Each entrance lands on the beat.'],
    [
      choice('In Track Mute mode, what does each pad control?', ['A track', 'A single note', 'The tempo']),
      yesNo('Can mutes be quantized to the bar?')
    ],
    "Next, chain your parts: Song Mode."
  ),
  'lesson-5-2': lesson(
    "**Song Mode** lists sequences as **steps**, each repeating as many times as you choose. **Export** turns the song into an audio file.\n\nStop playback before entering Song Mode.",
    [
      step("Press **[STOP]**, then **[MENU]**, and tap **Song Mode**."),
      step("If the step list is empty, tap **Insert**. Tap **SEQ/GBL** so it shows **GBL** to keep one tempo throughout."),
      step("Tap a step and choose its **sequence** with the data dial."),
      step("Set how many times it repeats.", "Use 1 or more. The lowest setting, Hold, loops forever."),
      step("Tap **Insert** and add your second sequence."),
      step("Press **[PLAY START]** and listen through."),
      step("Press **[STOP]** and tap **Export**. Set the start to bar 1 and the end to the last bar of your song, choose **mp3**, tap **Export**, name the file and tap **Save**.", "Add a couple of seconds of Audio Tail so reverb is not cut off.")
    ],
    ['Verse and Chorus', 'Arrange verse, chorus, verse, chorus and export it.', 'An audio file that plays your whole song.'],
    [
      choice('What goes in a song step?', ['A sequence', 'A sample file only', 'A preset']),
      yesNo('Must playback be stopped to enter Song Mode?')
    ],
    "Finish with the Mini-Project: Your First Track."
  ),
  'lesson-5-3': lesson(
    "This project uses the whole course: drums, a bass or melody, a sample of your own, two sequences and a song.",
    [
      step("Save your current work, then start a **New Project** and program a two-bar beat."),
      step("Add a plugin track and record a bass line with **[OVERDUB]**."),
      step("Sample one sound of your own onto a pad and use it."),
      step("Make a second sequence as a contrasting section."),
      step("Balance the tracks in the **[MIX]** view."),
      step("Save with **Project As** before you arrange."),
      step("Arrange both sequences in **Song Mode** and **Export**."),
      step("Save with **Project As**.")
    ],
    ['Finish Something', 'Complete a one-minute track from start to exported file.', 'You can play the file to someone else.'],
    [
      choice('Which mode chains sequences into a song?', ['Song Mode', 'Grid View', 'Sample Edit']),
      yesNo('Should you save the project as well as export audio?')
    ],
    "You've finished the course. Make a second track using a different kit and your own samples."
  )
};
