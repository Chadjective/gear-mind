// Written from the Arturia AstroLab 37 user manual (v2.0.0), in our own words.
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

export const astrolabLessonContent = {
  'lesson-1-1': lesson(
    "Almost everything on the AstroLab 37 happens on the round **display** in the middle, driven by the **Navigation Encoder**. You **turn** it to scroll, **press** it to choose, and **long-press** it (or hold **[SHIFT]** and press) for more options.\n\nThere are three main screens: the **Preset** screen (the sound you are playing), the **Filter** screen (sounds listed by type) and the **Home** screen (the main menu). The **[BACK]** button walks through them, so you can never get truly lost.",
    [
      step("Turn the AstroLab on with the power switch on the back (press for about a second).", "Turn your speakers down first."),
      step("Find the round **display**, the **Navigation Encoder** and the buttons around it: **Back**, **Shift** and the **↑** and **↓** buttons, which step to the previous and next item."),
      step("Press **[BACK]** repeatedly and watch the display cycle through the Preset, Filter and Home screens."),
      step("Hold **[SHIFT]** and press **[BACK]** to jump straight to the **Home** screen."),
      step("Turn the encoder to move around the Home icons: Types, Instruments, Artists, Liked Presets, Sound Banks, Playlists and Settings."),
      step("Press **[BACK]** until you are on the Preset screen again.", "If notes ever get stuck, hold [SHIFT] and press the ↑ and ↓ buttons under the encoder together.")
    ],
    ['Find Your Way Back', 'Go to Home, open any icon, then return to the Preset screen. Do it three times with a different icon.', 'You can reach Home and get back without looking anything up.'],
    [
      choice('How do you jump to the Home screen?', ['[SHIFT] + [BACK]', '[SHIFT] + Playlist', 'Long-press Arp']),
      yesNo('Does pressing the Navigation Encoder choose the highlighted item?')
    ],
    "Next, start making sound: Playing Presets."
  ),
  'lesson-1-2': lesson(
    "A **Preset** is a ready-made sound: one or two instruments plus effects. The AstroLab 37 has over 1,800 of them built in.\n\nThe fastest way in is the row of **Preset Type buttons**. Press one for a kind of sound, then turn the encoder or use **↑** and **↓** to step through that group. The **Octave** buttons move the whole keyboard up or down, which matters on a 37-key board.",
    [
      step("Press the **Strings** type button.", "The type buttons should be blue. If they are yellow, press Playlist first to leave Playlist mode."),
      step("Turn the **Navigation Encoder** to step through string sounds, playing a chord on each.", "Some presets take a moment to load."),
      step("Now use the **↑** and **↓** buttons to do the same."),
      step("Press a different type button, such as **Organ**, and try a few."),
      step("Press the **Oct -** and **Oct +** buttons to play the same sound lower and higher."),
      step("Hold **[SHIFT]** and use the **Octave** buttons to transpose in semitones, then put it back.", "Transpose changes the key; Octave changes the register.")
    ],
    ['Three Favorites', 'Find one sound you like in each of three type buttons and write the names down.', 'You can get back to each type in one button press.'],
    [
      choice('What does [SHIFT] with the Octave buttons do?', ['Transposes in semitones', 'Changes the volume', 'Saves the preset']),
      yesNo('Can a Preset contain two instruments?')
    ],
    "Next, search the whole library: Finding Sounds."
  ),
  'lesson-1-3': lesson(
    "With this many sounds, **filtering** matters. From the Home screen you can narrow the list by **Type**, **Instrument**, **Artist**, **Liked Presets** or **Sound Bank**.\n\nTypes can be narrowed further into **Subtypes** with a long press. Marking a sound with the **heart** adds it to Liked Presets, which also syncs with Arturia's Analog Lab software.",
    [
      step("Hold **[SHIFT]** and press **[BACK]**, choose **Types**, then highlight **Pad**."),
      step("**Long-press** the encoder to see the Pad **Subtypes**, then press on one."),
      step("Turn the encoder to audition the results."),
      step("On a sound you like, **long-press** the encoder, choose the **heart** and press to Like it."),
      step("Go to **Home** and choose **Instruments**. Pick one, such as **Jup-8 V**, to see only its presets."),
      step("Go to **Home**, choose **Liked Presets** and find the sound you liked.", "To unlike a preset, repeat the same steps you used to like it.")
    ],
    ['Pad Hunt', 'Like three ambient pads, then reload each from Liked Presets.', 'All three appear under Liked Presets.'],
    [
      choice('How do you see Subtypes?', ['Long-press the encoder', 'Press [SHIFT] twice', 'Press Playlist']),
      yesNo('Can you browse presets by instrument?')
    ],
    "Next, keep your changes: Saving Your Version."
  ),
  'lesson-1-4': lesson(
    "Changes you make, such as turning a Macro or adding an effect, last only while that preset stays loaded. Move to another and they are **gone** unless you save.\n\nHolding **[SHIFT]** and tapping **Playlist** opens the save menu. A factory preset should offer only **Save As**; always choose it to keep the original. Your own presets can also be saved over.",
    [
      step("Load any preset and turn the **Brightness** knob until you hear a clear change."),
      step("Hold **[SHIFT]** and quickly tap **Playlist** to open the save menu.", "Don't keep holding both. That is Quick Save, which saves straight away without offering Save As."),
      step("Choose **Save As**."),
      step("Edit the name: the **↑** and **↓** buttons move the cursor and the encoder changes the character.", "Long-press the encoder to insert a space. Back cancels editing."),
      step("Hold **[SHIFT]** and press **Save** (the Playlist button) to accept the name, then confirm **Save As**."),
      step("Change to another preset, then find yours under **Home**, **Sound Banks**, **User Banks**.")
    ],
    ['Keep a Copy', 'Make a darker version of a pad and save it with your own name.', 'Your version reloads with the darker tone, and the original is unchanged.'],
    [
      choice('Which buttons open the save menu?', ['[SHIFT] + Playlist', '[SHIFT] + Chord', '[SHIFT] + Arp']),
      yesNo('Are unsaved changes lost when you switch presets?')
    ],
    "Put it together in the Mini-Project: Five Go-To Sounds."
  ),
  'lesson-1-5': lesson(
    "You can now find sounds three ways: the **type buttons**, the **filters** on the Home screen and **Liked Presets**. This project builds a small personal set you can reach quickly.\n\nLiking is for finding a sound again. **Saving** is for keeping your changes to it.",
    [
      step("Decide on five roles, for example pad, keys, lead, bass and texture."),
      step("Use the type buttons or **Types** to find a sound for the first role."),
      step("While it is loaded, **long-press** the encoder and Like it with the **heart**. Repeat for the other four roles."),
      step("Adjust at least one of them with the Macro knobs."),
      step("Save that one: hold **[SHIFT]**, tap **Playlist** and choose **Save As**. Like the new version and Unlike the original."),
      step("Open **Liked Presets** from Home and play through all five.")
    ],
    ['Quick Recall', 'Have someone name a role and load that sound.', 'Any of the five loads within 15 seconds.'],
    [
      choice('What keeps your Macro changes?', ['Saving', 'Liking', 'Turning Click To Load on']),
      yesNo('Do Liked Presets have their own place on the Home screen?')
    ],
    "Next, change how sounds behave: The Four Macros."
  ),
  'lesson-2-1': lesson(
    "The four **Macro knobs** each control several things at once: **Brightness** (how much treble), **Timbre** (the character of the tone), **Time** (how sounds start and fade) and **Movement** (modulation and motion).\n\nWhat each one does exactly is set per preset, so the fastest way to learn them is to listen.",
    [
      step("Load a **Pad** preset and hold a chord."),
      step("Turn **Brightness** slowly each way.", "The display shows the value, and your movement appears in blue."),
      step("Do the same with **Timbre**."),
      step("Turn **Time** up, then play short notes and listen to how they begin and ring out."),
      step("Turn **Movement** up and hold a chord for several seconds."),
      step("Change to another preset and back to restore the original settings.", "Unsaved changes are dropped when you leave the preset.")
    ],
    ['Same Preset, Two Moods', 'From one pad, make a dark slow version and a bright moving version.', 'A listener hears two clearly different sounds.'],
    [
      choice('Which macro mostly affects treble?', ['Brightness', 'Time', 'Movement']),
      yesNo('Can the same macro do different things on different presets?')
    ],
    "Next, balance the sound: Volume and EQ."
  ),
  'lesson-2-2': lesson(
    "Holding **[SHIFT]** turns the four Macro knobs into **volume and tone** controls: Brightness sets the preset's **volume**, and Timbre, Time and Movement set **Bass**, **Mid** and **Treble**.\n\nThe EQ is the last stage before the output, with 10 dB of cut or boost per band. It helps you fit a room or sit beside a bass player.",
    [
      step("Load a full sound and play low and high notes."),
      step("Hold **[SHIFT]** and turn **Brightness** to set the preset's volume."),
      step("Hold **[SHIFT]** and turn **Timbre** to cut and boost the **bass**."),
      step("Hold **[SHIFT]** and turn **Time** to shape the **mids**."),
      step("Hold **[SHIFT]** and turn **Movement** to shape the **treble**."),
      step("Hold **[SHIFT]** and quickly tap **Playlist** if you want to save the balance.")
    ],
    ['Make Room for the Bass', 'Take a big pad and trim it so it would not fight a bass player.', 'The pad sounds lighter at the bottom but still full.'],
    [
      choice('[SHIFT] + Timbre adjusts which band?', ['Bass', 'Mid', 'Treble']),
      yesNo('Do you need to save to keep EQ changes?')
    ],
    "Next, add character: Insert Effects."
  ),
  'lesson-2-3': lesson(
    "Each preset has two **insert effect** slots, **FX A** and **FX B**. On a single-instrument preset the sound goes through A and then B.\n\nThe knob sets how much of the effect you hear, and the **On/Off button** below it bypasses it. The choices include chorus, flanger, phaser, distortion, compressor, wah, rotary speaker and more.",
    [
      step("Load an electric piano preset.", "Use a single-instrument preset. Effects on two-instrument presets are edited in Analog Lab."),
      step("Press the **FX A On/Off** button a few times and hear the difference.", "No difference? The slot may be empty or its knob turned all the way down."),
      step("Turn the **FX A** knob to change how strong the effect is."),
      step("**Long-press** the FX A On/Off button, turn the encoder to **Chorus** and press to select it."),
      step("Press the encoder again to open its parameters. Turn to **Depth**, press, turn to change it and press to confirm.", "If you already see the parameters, skip the extra press. Back while editing undoes the change."),
      step("Press **[BACK]** until you are on the Preset screen.")
    ],
    ['Two-Pedal Board', 'Choose one effect for FX A and another for FX B on the same preset.', 'You can switch each on and off and describe what it adds.'],
    [
      choice('How do you open an insert effect to edit it?', ['Long-press its On/Off button', 'Press Chord', 'Turn the Volume knob']),
      yesNo('Are there two insert effect slots?')
    ],
    "Next, add space: Delay and Reverb."
  ),
  'lesson-2-4': lesson(
    "**Delay** makes echoes and **Reverb** makes a sense of space. They are **send effects**: their knobs set how much of your sound is sent into them.\n\nHolding **[SHIFT]** while turning changes the **delay time** or the **reverb decay**. There are three delay styles (Analog, Digital, Tape) and a range of rooms, halls, plates and a spring.",
    [
      step("Load a pad or lead and play single short notes."),
      step("Turn the **Reverb** knob up and listen to the tail.", "No tail? Check that the Reverb On/Off button is switched on."),
      step("Hold **[SHIFT]** and turn the **Reverb** knob to make the tail longer or shorter."),
      step("Turn the **Delay** knob up, then hold **[SHIFT]** and turn it to set the echo time."),
      step("**Long-press** the **Delay** On/Off button and compare **Analog**, **Digital** and **Tape**."),
      step("**Long-press** the **Reverb** On/Off button and try **Small Studio** and **Large Concert Hall**.")
    ],
    ['Ambient Space', 'Set a long reverb and a gentle delay so one note keeps blooming.', 'Single notes overlap into a wash without turning to mud.'],
    [
      choice('What does [SHIFT] + Reverb knob change?', ['Decay', 'Volume', 'Octave']),
      yesNo('Are Delay and Reverb send effects?')
    ],
    "Next, go deeper than the macros: Sound Edit."
  ),
  'lesson-2-5': lesson(
    "**Sound Edit** reaches inside the instrument itself, with up to five pages of four parameters such as filter, waveform and modulation. While it is open, the four Macro knobs control what is on the page instead of the usual macros.\n\nNot every instrument supports it, and the parameters differ from one instrument to another.",
    [
      step("From **Home**, choose **Instruments**, then **Jup-8 V**, and load a preset."),
      step("**Long-press** the encoder and choose **Sound Edit** (the three faders icon).", "On a two-instrument preset you then pick Part 1 (orange) or Part 2 (green). If you see a not-supported page, try another Jup-8 V preset."),
      step("Turn the encoder or use the arrows to move between pages."),
      step("Turn the four Macro knobs and listen to what each does on this page."),
      step("Hold **[SHIFT]** and quickly tap **Playlist** if you like the result and want to save it."),
      step("Press **[BACK]** to leave Sound Edit.")
    ],
    ['One Page Deep', 'Change two parameters on the Timbre or Filter Env. page and save the result as a new preset.', 'You can say which two you changed and what each did.'],
    [
      choice('What controls the parameters in Sound Edit?', ['The four Macro knobs', 'The Octave buttons', 'The type buttons']),
      yesNo('Are some instruments unsupported by Sound Edit?')
    ],
    "Combine everything in the Mini-Project: Ambient Pad."
  ),
  'lesson-2-6': lesson(
    "An ambient pad is slow to arrive, slow to leave, gently moving and surrounded by space. You already have each tool: **Macros**, **effects**, **delay and reverb**, **EQ** and **saving**.\n\nWork from the source outward: tone first, then motion, then space.",
    [
      step("Load a **Pad** preset that is a single instrument."),
      step("Raise **Time** for a slower start and longer fade, and add some **Movement**."),
      step("Set **Brightness** and **Timbre** to taste."),
      step("Add a **Chorus** or **Phaser** in FX A."),
      step("Add **Reverb** generously and a little **Delay**."),
      step("Trim the bass with **[SHIFT] + Timbre**."),
      step("Hold **[SHIFT]** and quickly tap **Playlist**, choose **Save As** and give it a name.")
    ],
    ['One-Chord Atmosphere', 'Hold one chord for 30 seconds and adjust until it stays interesting.', 'A saved pad of your own that sounds good held on its own.'],
    [
      choice('Which macro usually shapes how a sound starts and fades?', ['Time', 'Brightness', 'Movement']),
      yesNo('Will your pad be lost if you change preset without saving?')
    ],
    "Next, let the keyboard play for you: The Arpeggiator."
  ),
  'lesson-3-1': lesson(
    "The **arpeggiator** plays the notes of a held chord one at a time in a pattern. **Hold** keeps it going after you lift your hands.\n\nIn its settings you choose the **Type** (order), the **Range** (1 to 5 octaves) and the **Rate** (speed).",
    [
      step("Load a lead or keys preset, press **[ARP]** and hold a chord."),
      step("Hold **[SHIFT]** and press **[ARP]** to turn on **Hold**, play a chord and let go."),
      step("**Long-press** **[ARP]** to open the arpeggiator settings."),
      step("Change **Type** between Up, Down and Random."),
      step("Set **Range** to 2 octaves, then try different **Rate** values."),
      step("Press **[SHIFT] + [ARP]** to turn Hold off, then **[ARP]** to turn the arpeggiator off.", "Turn on Lock in the settings if you want the arpeggiator to stay on when you change presets.")
    ],
    ['Hands-Free Pattern', 'Latch a chord with Hold and change the sound with the Macros while it plays.', 'The pattern keeps running while both hands shape the sound.'],
    [
      choice('What turns on Hold?', ['[SHIFT] + [ARP]', '[SHIFT] + Chord', '[SHIFT] + [BACK]']),
      yesNo('Can the arpeggio span more than one octave?')
    ],
    "Next, set the speed: Tempo."
  ),
  'lesson-3-2': lesson(
    "**Tempo** drives the arpeggiator (when its Sync is on) and any effect whose **Sync** is on. The internal clock runs from **30 to 240 BPM**.\n\nWith **Tempo Sync** on, the AstroLab's master clock (or an external one) sets the speed. With it off, each preset brings its own tempo.",
    [
      step("Hold **[SHIFT]** and press **[BACK]**, then choose **Settings** and **General**."),
      step("Turn **Tempo Sync** on and check that **Tempo Sync Source** is **Internal**."),
      step("Select **Tempo (Internal)** and set it to 90."),
      step("Go back to a preset, press **[ARP]** and hold a chord.", "If the speed doesn't follow the tempo, long-press [ARP] and choose a synced setting under Sync."),
      step("Return to the tempo setting, try 120, and compare.", "To play along with other gear, Tempo Sync Source also offers USB, MIDI and Auto.")
    ],
    ['Match a Song', 'Pick a song you know and set the tempo so the arpeggio fits it.', 'The pattern stays with the music.'],
    [
      choice('What is the internal tempo range?', ['30 to 240 BPM', '60 to 180 BPM', '1 to 999 BPM']),
      yesNo('Does the tempo affect synced effects?')
    ],
    "Next, play big chords with one finger: Chord Mode."
  ),
  'lesson-3-3': lesson(
    "In **Chord mode** one key plays a whole chord. You can pick a **Chord Type** such as Major or Minor 7, or record your own by holding **[CHORD]** and playing the notes.\n\nYour recorded chord moves with whatever key you press, using its lowest note as the root.",
    [
      step("Load a pad, press **[CHORD]** and play single keys."),
      step("**Long-press** **[CHORD]** and set **Type** (chord type) to Minor 9."),
      step("Hold **[CHORD]** and play your own notes one at a time.", "The lowest note becomes the root. Up to 8 notes for a single instrument, 16 when two are used."),
      step("Play single keys to move your chord around."),
      step("Press **[CHORD]** to turn Chord mode off.")
    ],
    ['One-Finger Progression', 'Record a wide, open chord and play a slow four-note bass line with it.', 'It sounds like a player with two hands.'],
    [
      choice('How do you record your own chord?', ['Hold [CHORD] and play the notes', 'Press [SHIFT] + [ARP]', 'Long-press Playlist']),
      yesNo('Is the lowest note treated as the root?')
    ],
    "Next, stay in key: Scale Mode."
  ),
  'lesson-3-4': lesson(
    "**Scale mode** keeps what you play inside a chosen scale, including arpeggios, so wrong notes are hard to hit.\n\nTwo things define it: the **Root Note** (the key) and the **Scale Type** (such as Major, Minor, Dorian, Pentatonic or Blues). Set both.",
    [
      step("Hold **[SHIFT]** and press **[CHORD]** to turn Scale mode on."),
      step("**Long-press** **[CHORD]**. The screen is headed Chord; turn the encoder to find the **Scale** settings."),
      step("Set **Root Note** to A and **Scale Type** to Pentatonic Minor."),
      step("Return to the preset and play up the white and black keys."),
      step("Press **[ARP]**, hold some keys, then press **[ARP]** again to turn it off."),
      step("Hold **[SHIFT]** and press **[CHORD]** to turn Scale mode off.", "The Lock switch in the scale settings keeps it on across presets.")
    ],
    ['Safe Solo', 'Play along with a track in A minor using any keys you like.', 'Nothing you play clashes badly.'],
    [
      choice('Which two settings define a scale?', ['Root Note and Scale Type', 'Rate and Range', 'Bass and Treble']),
      yesNo('Does Scale mode also affect the arpeggiator?')
    ],
    "Next, get organized for a gig: Playlists and Songs."
  ),
  'lesson-4-1': lesson(
    "A **Playlist** holds **Songs**, and each Song holds the **presets** you need for it, up to 128. Think of a Playlist as a band or a type of gig, and Songs as the set list.\n\nYou can build them on the AstroLab, in Analog Lab or in the AstroLab Connect app.",
    [
      step("Press the **Playlist** button, then **[BACK]** twice. The top of the screen reads **Playlists**.", "The type buttons turn yellow in Playlist mode."),
      step("Turn the encoder to **+ New Playlist** and press it."),
      step("**Long-press** the encoder, choose **Rename Playlist** (not Delete Playlist), enter the name, then hold **[SHIFT]** and press **Save** (the Playlist button)."),
      step("Press the encoder on your Playlist to open it, then press **+ New Song**."),
      step("**Long-press** the encoder, choose the **rename** option (not Delete Song) and name it the same way."),
      step("Press **Playlist** to return to the normal preset view.")
    ],
    ['Name the Set', 'Create one playlist for your band with three songs named after real songs.', 'All three songs appear inside the playlist.'],
    [
      choice('What does a Song contain?', ['Presets', 'Playlists', 'Effects only']),
      yesNo('Can you create a Playlist on the AstroLab itself?')
    ],
    "Next, fill your songs: Adding and Stepping Through Sounds."
  ),
  'lesson-4-2': lesson(
    "You add a sound to a Song from the preset's **long-press menu**. On stage, you then step through the Song with **↑** and **↓** or the encoder, or jump to one of the first ten with the **type buttons**.",
    [
      step("Hold **[SHIFT]** and press **[BACK]** to reach Home, and find a preset for your first song."),
      step("**Long-press** the encoder and choose **Add to Playlist**."),
      step("Choose your Playlist, then your Song."),
      step("Add two more presets to the same Song."),
      step("Press **Playlist** (the type buttons turn yellow), then **[BACK]** twice to reach **Playlists**. Open your Playlist and Song and step through with **↑** and **↓**."),
      step("Press type buttons to jump straight to the first, second and third sound.")
    ],
    ['Verse, Chorus, Bridge', 'Put three sounds in one song and switch between them while playing.', 'You change sounds without losing your place.'],
    [
      choice('How do you jump to one of the first ten presets in a Song?', ['Type buttons', 'Octave buttons', 'Macro knobs']),
      yesNo('Can you step through a Song with the ↑ and ↓ buttons?')
    ],
    "Finish with the Mini-Project: Your First Set."
  ),
  'lesson-4-3': lesson(
    "A dependable set means every song opens on the right sound and every change within a song is one button away. Press **[BACK]** to pick the next Song. Check that your own edits are **saved** before adding them to Songs.\n\nLong-pressing a preset inside a Song lets you move it to another Song or delete it from this one.",
    [
      step("Choose three songs and list the sounds each needs."),
      step("Save any presets you have edited: hold **[SHIFT]** and tap **Playlist**."),
      step("Add the sounds to each Song in the order you will use them."),
      step("Play through the whole set in Playlist mode."),
      step("Fix mistakes: **long-press** a preset in a Song and choose **Move Preset** or **Delete from Song**.", "Don't use the bin icon in the normal preset menu, which deletes the preset itself."),
      step("Play the set once more from the top.")
    ],
    ['Dress Rehearsal', 'Play all three songs without leaving Playlist mode.', 'Every sound change happens on time.'],
    [
      choice('How do you move or remove a preset inside a Song?', ['Long-press the encoder', 'Press [ARP]', 'Turn a Macro knob']),
      yesNo('Should edited presets be saved before the gig?')
    ],
    "You've finished the course. Try rebuilding your ambient pad from scratch and add it to your set."
  )
};
