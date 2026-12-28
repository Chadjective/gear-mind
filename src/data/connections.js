// What can be plugged into each instrument, taken from the makers' manuals. The Connect
// page shows these and the help chat answers from them, so only add what a manual says.
export const connectionNotes = {
  'Hydrasynth Deluxe': [
    'Audio out: Main/Upper and Lower stereo pairs, plus headphones. The notes list no audio input.',
    'MIDI: 5-pin In, Out and Thru. Thru passes on only what arrives at MIDI In.',
    'USB: type B, to a computer. It carries MIDI, not audio.',
    'CV/Gate: two CV inputs, three CV outputs, a gate output and a clock output.',
    'Clock: can lead or follow. Set Clock Sync on the System Setup pages. Incoming clock must arrive by USB or MIDI.'
  ],
  'AstroLab 37': [
    'Audio: balanced 1/4 inch main outputs, headphones, and one balanced audio input with its own gain knob.',
    'MIDI: 5-pin In and Out.',
    'USB-A: a host port for a USB MIDI controller or storage. USB-C: to a computer, phone or tablet.',
    'Clock: Tempo Sync Source can be Internal, USB or MIDI.'
  ],
  'MPC Key 37': [
    'Audio: two 1/4 inch inputs with a Rec Vol knob, main outputs and headphones.',
    'MIDI: 5-pin In and Out.',
    'USB-B: to a computer (MIDI and audio with MPC software). USB-A: a host port for a standard USB MIDI controller or a flash drive.',
    'CV/Gate: eight outputs on 3.5 mm jacks.',
    'Clock: Preferences > MIDI / Sync sets Send and Receive. While it receives MIDI Clock it cannot record audio; MIDI Time Code allows it.',
    'To send clock out of a port, turn Sync on for that output port in the same screen.'
  ],
  'OP-1': [
    'Audio: 3.5 mm input (mic or line) and 3.5 mm output (headphones or line). Never connect it to an input or output with phantom power.',
    'USB: mini-B, to a computer, for MIDI, audio and files. It has no 5-pin MIDI and no USB host port.',
    'Clock: in Tempo, beat match leads (sends sync over USB) and sync mode follows external MIDI clock over USB.',
    'PO sync and 1/16 sync put a click on the left side of the audio output and the music on the right.'
  ],
  'FM-1': [
    'Audio out: 3.5 mm headphones. Plugging in mutes the speaker.',
    'MIDI in: 3.5 mm jack (use a 3.5 mm to 5-pin adapter). There is no 5-pin or 3.5 mm MIDI out.',
    'USB-C: MIDI to a computer. Bluetooth MIDI: long-press HOME.',
    'Clock: the arpeggiator and sequencer have a Sync switch to follow an external MIDI clock.'
  ],
  'FM-1 (SLOOP)': [
    'This is an FM-1 running SLOOP 2.8.5, third-party firmware.',
    'MIDI in: 3.5 mm TRS jack (use a TRS to 5-pin adapter) and USB. There is no MIDI out jack.',
    'USB: MIDI in and out to a computer, and it sends its audio to the computer. A USB keyboard cannot plug straight in. No Bluetooth MIDI.',
    'Channels: tracks 1 to 3 use channels 1 to 3 and drums use 10 unless changed in GLO > MIDI.',
    'Clock: follows MIDI clock when GLO > SYSTEM > SYNC is set to USB or TRS; GLO > MIDI 3 > CLOCK = OUT makes it lead over USB.'
  ]
};

export const connectionBasics = [
  'MIDI carries notes and timing, not sound. To hear an instrument, its audio must go to speakers, a mixer or an input.',
  'A 5-pin MIDI Out goes to the other instrument\'s MIDI In.',
  'Two USB device ports cannot talk to each other directly. One side must be a computer or a USB host port.'
];
