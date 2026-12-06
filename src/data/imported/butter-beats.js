// BUTTER BEATS — imported from butter beats.mid by tools/import-midi.js.
//
// Quantised to sixteenths and sliced into two-bar blocks; identical blocks share a
// section. Timbre, glissando runs and per-section engine overrides are not in a MIDI
// file, so they are not here either — set those by hand.
//
// 131 parts in the file, 69 lanes here — nothing was merged onto anything else.
// 63 of them are layers (lead2, lead3, lead4, lead5, lead6, lead7, lead8, lead9, lead10, lead11, lead12, lead13, lead14, lead15, lead16, lead17, lead18, lead19, lead20, lead21, lead22, lead23, lead24, lead25, lead26, lead27, lead28, lead29, lead30, lead31, lead32, lead33, lead34, lead35, lead36, lead37, lead38, lead39, lead40, lead41, lead42, lead43, lead44, lead45, lead46, lead47, lead48, lead49, lead50, lead51, lead52, lead53, lead54, lead55, lead56, lead57, lead58, lead59, lead60, lead61, lead62, lead63, lead64): real lanes with the
// notes below, declared in the mix at the foot of this file. A layer is a preset and
// nothing else.
//
// Every pitched lane starts on a MonoSynth starter — Simple Sawtooth on the bass,
// Simple Square on the rest — because a MIDI file carries no timbre and arriving as one
// arcade square on every lane is a poor first hearing of somebody's arrangement. Kit
// lanes start on the Tom. All of it is a starting point: choose the real sounds on the
// desk and it rewrites the mix below.
import { seq, n } from '../../engine/notes.js';

export const id = "butter-beats";
export const title = "BUTTER BEATS";
export const slug = "butter-beats";
export const group = "imported";

export const bank = {
  bpm: 117,
  musicTrim: 0.7,
  sections: [
    // section 0
    {
      leadHarm: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      leadHarmLen: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      twinkle: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      twinkleLen: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
    // section 1
    {
      chords: [[n('G3')], null, null, null, [n('G3')], null, null, null, [n('G3')], null, null, null, [n('G3')], null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
      chordsLen: [[2],null,null,null,[2],null,null,null,[2],null,null,null,[1],null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      organChords: [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, [n('G3')], null, null, null, [n('G3')], null, null, null, [n('G3')], null, null, null, [n('G3')], null, null, null],
      organChordsLen: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,[2],null,null,null,[2],null,null,null,[2],null,null,null,[1],null,null,null],
    },
    // section 2
    {
      bass: seq('G2 . D2 . F2 . . G2 . G2 . D2 F2 . . . | G2 . D2 . F2 . . G2 . G2 . D2 G2 . A2 .'),
      bassLen: [2,null,2,null,3,null,null,2,null,2,null,1,3,null,null,null,2,null,2,null,3,null,null,2,null,2,null,1,2,null,2,null],
      lead: seq('. . B3 . B4 . . . B4 B2 D3 B3 . . F#3 . | B3 . . . B3 . . . A3 F#3 . B3 . . F#3 .'),
      leadLen: [null,null,1,null,1,null,null,null,1,1,1,1,null,null,1,null,1,null,null,null,1,null,null,null,1,2,null,1,null,null,1,null],
      lead2: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      lead2Len: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      lead3: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      lead3Len: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
    // section 3
    {
      bass: seq('G2 . D2 . F2 . . G2 . G2 . D2 F2 . . . | G2 . D2 . F2 . . G2 . G2 . D2 G2 . A2 .'),
      bassLen: [2,null,2,null,3,null,null,2,null,2,null,1,3,null,null,null,2,null,2,null,3,null,null,2,null,2,null,1,2,null,2,null],
      lead: seq('. . B3 . B4 . . . B4 B2 D3 . . . F#3 . | B3 . . . B3 . . . A3 F#3 . B3 . . F#3 .'),
      leadLen: [null,null,1,null,1,null,null,null,1,1,2,null,null,null,1,null,1,null,null,null,1,null,null,null,1,2,null,1,null,null,1,null],
      lead4: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      lead4Len: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      lead5: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      lead5Len: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
    // section 4
    {
      bass: seq('G2 . D2 . F2 . . G2 . G2 . D2 F2 . . . | G2 . D2 . F2 . . G2 . G2 . D2 G2 . A2 .'),
      bassLen: [2,null,2,null,2,null,null,2,null,2,null,1,3,null,null,null,2,null,2,null,2,null,null,1,null,1,null,1,2,null,2,null],
      lead: seq('. . B3 . B4 . . . B4 B2 D3 . . . F#3 . | B3 . . . B3 . . . A3 F#3 . B3 . . F#3 .'),
      leadLen: [null,null,1,null,1,null,null,null,1,1,2,null,null,null,1,null,1,null,null,null,1,null,null,null,1,2,null,1,null,null,1,null],
      lead6: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      lead6Len: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      lead7: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      lead7Len: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
    // section 5
    {
      bass: seq('G2 . D2 . F2 . . G2 . G2 . D2 F2 . . . | G2 . D2 . F2 . . G2 . G2 . D3 . . . .'),
      bassLen: [2,null,2,null,2,null,null,2,null,2,null,1,3,null,null,null,2,null,2,null,2,null,null,2,null,2,null,1,null,null,null,null],
      lead: seq('. . B3 . B4 . . . B4 B2 D3 B3 . . F#3 . | B3 . . . B3 . . . A3 F#3 . B3 . . F#3 .'),
      leadLen: [null,null,1,null,1,null,null,null,1,1,1,1,null,null,1,null,1,null,null,null,1,null,null,null,1,2,null,1,null,null,1,null],
      lead8: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      lead8Len: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      lead9: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      lead9Len: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
    // section 6
    {
      bass: [n('G2'), null, n('D2'), null, n('F2'), null, null, n('G2'), null, n('G2'), null, n('D3'), n('F2'), null, null, null, n('G2'), null, n('D2'), null, n('F2'), null, null, n('G2'), null, n('G2'), null, [n('G#2'), n('D3')], n('F2'), null, null, null],
      bassLen: [2,null,2,null,2,null,null,2,null,2,null,1,3,null,null,null,2,null,2,null,2,null,null,1,null,1,null,[1,1],3,null,null,null],
      lead: seq('. . B3 . B4 . . . B4 B2 D3 . . . F#3 . | B3 . . . B3 . . . A3 F#3 . B3 . . F#3 .'),
      leadLen: [null,null,1,null,1,null,null,null,1,1,2,null,null,null,1,null,1,null,null,null,1,null,null,null,1,2,null,1,null,null,1,null],
      lead10: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      lead10Len: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      lead11: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      lead11Len: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
    // section 7
    {
      bass: [n('G2'), null, n('D2'), null, n('F2'), null, null, n('G2'), null, n('G2'), null, n('D#2'), [n('D2'), n('F2')], null, n('F2'), null, n('G2'), null, n('D2'), null, n('F2'), null, null, n('G2'), null, n('G2'), null, n('D3'), n('F2'), null, null, null],
      bassLen: [2,null,2,null,2,null,null,1,null,2,null,1,[1,2],null,1,null,1,null,2,null,2,null,null,1,null,2,null,1,3,null,null,null],
      lead: seq('. . B3 . B4 . . . B4 B2 D3 B3 . . F#3 . | B3 . . . B3 . . . A3 F#3 . B3 . . F#3 .'),
      leadLen: [null,null,1,null,1,null,null,null,1,1,1,1,null,null,1,null,1,null,null,null,1,null,null,null,1,2,null,1,null,null,1,null],
      lead12: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      lead12Len: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      lead13: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      lead13Len: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
    // section 8
    {
      lead: [n('G2'), null, [n('D2'), n('B3')], null, [n('F2'), n('B4')], null, null, n('G2'), n('B4'), [n('G2'), n('B2')], n('D3'), [n('D2'), n('B3')], n('F2'), null, [n('F#2'), n('F#3')], null, [n('G2'), n('B3')], null, n('D2'), null, [n('F2'), n('B3')], null, null, n('G2'), n('A3'), [n('G2'), n('F#3')], null, [n('D2'), n('B3')], n('F2'), null, n('F#3'), null],
      leadLen: [2,null,[2,1],null,[2,1],null,null,2,1,[2,1],1,[1,1],2,null,[1,1],null,[2,1],null,2,null,[2,1],null,null,2,1,[2,2],null,[1,1],3,null,1,null],
      lead14: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      lead14Len: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      lead15: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      lead15Len: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
    // section 9
    {
      lead: [n('G2'), null, [n('D2'), n('G2'), n('B3')], null, [n('F2'), n('B4')], null, null, n('G2'), n('B4'), [n('G2'), n('B2')], n('D3'), n('D2'), n('F2'), null, [n('F#2'), n('F#3')], null, [n('G2'), n('B3')], null, n('D2'), null, [n('F2'), n('B3')], null, null, n('G2'), [n('G2'), n('A3')], n('F#3'), n('G2'), [n('G2'), n('B3')], n('G2'), null, [n('G2'), n('F#3')], n('G2')],
      leadLen: [1,null,[2,1,1],null,[2,1],null,null,2,1,[2,1],2,1,2,null,[1,1],null,[2,1],null,2,null,[2,1],null,null,1,[1,1],2,1,[1,1],2,null,[1,1],1],
      lead16: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      lead16Len: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      lead17: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      lead17Len: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
    // section 10
    {
      lead: [n('G#2'), null, [n('D#2'), n('G#4')], null, [n('F#2'), n('G#4')], null, null, n('G#2'), n('G#4'), [n('G#2'), n('G#3')], n('C4'), n('D#2'), n('F#2'), null, n('D#4'), null, [n('G#2'), n('G#4')], null, n('D#2'), null, [n('F#2'), n('G#4')], null, null, n('G#2'), n('F#4'), [n('G#2'), n('D#4')], n('G#4'), [n('D#2'), n('G#4')], n('G#2'), n('A2'), [n('A#2'), n('D#4')], null],
      leadLen: [2,null,[2,1],null,[2,1],null,null,2,1,[2,1],2,1,3,null,1,null,[2,1],null,2,null,[2,1],null,null,2,1,[2,1],1,[1,1],1,1,[2,1],null],
      lead18: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      lead18Len: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      lead19: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      lead19Len: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
    // section 11
    {
      lead: [n('G#2'), null, [n('D#2'), n('G#4')], null, [n('F#2'), n('G#4')], null, null, n('G#2'), n('G#4'), [n('G#2'), n('G#3')], n('C4'), [n('G#2'), n('D#3')], n('F#2'), null, n('D#4'), null, [n('G#2'), n('G#4')], null, n('D#2'), null, [n('F#2'), n('G#4')], null, null, n('G#2'), n('F#4'), [n('G#2'), n('D#4')], null, [n('D#2'), n('G#4')], n('G#2'), null, [n('A2'), n('D#4')], n('A2')],
      leadLen: [2,null,[2,1],null,[3,1],null,null,2,1,[1,1],2,[1,1],3,null,1,null,[2,1],null,2,null,[3,1],null,null,2,1,[2,2],null,[1,1],2,null,[1,1],1],
      lead20: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      lead20Len: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      lead21: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      lead21Len: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
    // section 12
    {
      lead: [n('G#2'), null, [n('D#2'), n('G#4')], null, [n('F#2'), n('G#4')], null, null, n('G#2'), n('G#4'), [n('G#2'), n('G#3')], n('C4'), n('D#2'), n('F#2'), null, n('D#4'), null, [n('G#2'), n('G#4')], null, n('D#2'), null, [n('F#2'), n('G#4')], null, null, n('G#2'), n('F#4'), [n('G#2'), n('D#4')], n('G#4'), [n('D#2'), n('G#4')], n('G#2'), null, [n('A#2'), n('D#4')], n('B2')],
      leadLen: [2,null,[2,1],null,[2,1],null,null,2,1,[2,1],2,1,3,null,1,null,[2,1],null,2,null,[2,1],null,null,2,1,[2,1],1,[1,1],2,null,[1,1],1],
      lead22: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      lead22Len: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      lead23: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      lead23Len: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
    // section 13
    {
      lead: [n('G#2'), null, [n('D#2'), n('G#4')], null, [n('F#2'), n('G#4')], null, null, n('G#2'), n('G#4'), [n('G#2'), n('G#3')], n('C4'), n('D#2'), n('F#2'), null, n('D#4'), null, [n('G#2'), n('G#4')], null, n('D#2'), null, [n('F#2'), n('G#4')], null, null, n('G#2'), [n('G2'), n('G#3')], n('D#4'), [n('G2'), n('G#4')], [n('G2'), n('G#4')], n('G2'), null, [n('G2'), n('D#4')], n('G2')],
      leadLen: [2,null,[2,1],null,[3,1],null,null,2,1,[2,1],2,1,3,null,1,null,[2,1],null,2,null,[3,1],null,null,1,[2,1],1,[1,1],[1,1],2,null,[1,1],1],
      lead24: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      lead24Len: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      lead25: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      lead25Len: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
    // section 14
    {
      lead: [n('G#2'), null, [n('D#2'), n('G#4')], null, [n('F#2'), n('G#4')], null, null, n('G#2'), n('G#4'), [n('G#2'), n('G#3')], n('C4'), n('D#2'), n('F#2'), null, n('D#4'), null, [n('G#2'), n('G#4')], null, n('D#2'), null, [n('F#2'), n('G#4')], null, null, n('G#2'), n('F#4'), [n('G#2'), n('D#4')], n('G#4'), [n('D#2'), n('G#4')], n('G#2'), null, [n('A#2'), n('D#4')], null],
      leadLen: [2,null,[2,1],null,[2,1],null,null,2,1,[2,1],2,1,3,null,1,null,[2,1],null,2,null,[2,1],null,null,2,1,[2,1],1,[1,1],2,null,[1,1],null],
      lead26: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      lead26Len: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      lead27: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      lead27Len: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
    // section 15
    {
      lead: [n('G#2'), null, [n('D#2'), n('G#4')], null, [n('F#2'), n('G#4')], null, null, n('G#2'), n('G#4'), [n('G#2'), n('G#3')], n('C4'), n('D#2'), n('F#2'), null, n('D#4'), null, [n('G#2'), n('G#4')], null, n('D#2'), null, [n('F#2'), n('G#4')], null, null, n('G#2'), n('F#4'), [n('G#2'), n('D#4')], n('G#4'), [n('D#2'), n('G#4')], n('G#2'), null, [n('A2'), n('D#4')], null],
      leadLen: [2,null,[2,1],null,[3,1],null,null,2,1,[2,1],2,1,3,null,1,null,[2,1],null,2,null,[3,1],null,null,2,1,[2,1],1,[1,1],2,null,[2,1],null],
      lead28: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      lead28Len: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      lead29: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      lead29Len: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
    // section 16
    {
      lead: [n('G#2'), null, [n('D#2'), n('G#4')], null, [n('F#2'), n('G#4')], null, null, n('G#2'), n('G#4'), [n('G#2'), n('G#3')], n('C4'), n('D#3'), n('F#2'), null, n('D#4'), null, [n('G#2'), n('G#4')], null, n('D#2'), null, [n('F#2'), n('G#4')], null, null, n('G#2'), n('F#4'), [n('G#2'), n('D#4')], null, [n('D#2'), n('G#4')], n('G#2'), null, [n('A#2'), n('D#4')], n('G2')],
      leadLen: [2,null,[2,1],null,[2,1],null,null,2,1,[2,1],2,1,3,null,1,null,[2,1],null,2,null,[2,1],null,null,2,1,[2,2],null,[1,1],2,null,[1,1],1],
      lead30: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      lead30Len: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      lead31: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      lead31Len: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
    // section 17
    {
      lead: [n('G#2'), null, [n('D#2'), n('G#4')], null, [n('F#2'), n('G#4')], null, null, n('G#2'), n('G#4'), [n('G#2'), n('G#3')], n('C4'), n('D#2'), n('F#2'), null, n('D#4'), null, [n('G#2'), n('G#4')], null, n('D#2'), null, [n('F#2'), n('G#4')], null, null, n('G#2'), [n('G2'), n('F#4')], [n('A2'), n('D#4')], n('A4'), [n('A2'), n('A4')], null, n('A2'), [n('A2'), n('E4')], n('A2')],
      leadLen: [2,null,[2,1],null,[3,1],null,null,2,1,[2,1],2,1,3,null,1,null,[2,1],null,2,null,[2,1],null,null,1,[1,1],[2,1],1,[2,1],null,1,[1,1],1],
      lead32: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      lead32Len: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      lead33: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      lead33Len: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
    // section 18
    {
      lead: [n('G2'), null, [n('D2'), n('G2'), n('G4')], null, [n('F2'), n('G4')], null, n('F2'), n('G2'), n('G4'), [n('G2'), n('G3')], n('A#3'), n('F2'), null, null, n('D4'), null, [n('G2'), n('G4')], null, n('D2'), null, [n('F2'), n('G4')], null, n('F2'), n('G2'), [n('A2'), n('F4')], [n('G2'), n('D4')], n('G4'), [n('D2'), n('G4')], n('G2'), null, [n('A2'), n('D4')], null],
      leadLen: [2,null,[2,1,1],null,[2,1],null,1,2,1,[2,1],2,4,null,null,1,null,[2,1],null,2,null,[2,1],null,1,1,[1,1],[2,1],1,[1,1],2,null,[2,1],null],
      lead34: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      lead34Len: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      lead35: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      lead35Len: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
    // section 19
    {
      lead: [n('G2'), null, [n('D2'), n('G4')], null, [n('F2'), n('G4')], null, null, n('G2'), n('G4'), [n('F#2'), n('G2'), n('G3')], n('A#3'), n('D2'), n('F2'), null, n('D4'), null, [n('G2'), n('G4')], null, n('D2'), null, [n('F2'), n('G4')], null, null, n('G2'), n('F4'), [n('G2'), n('D4')], null, [n('D3'), n('G4')], n('G2'), null, [n('A2'), n('D4')], null],
      leadLen: [2,null,[2,1],null,[2,1],null,null,1,1,[1,2,1],2,1,3,null,1,null,[2,1],null,2,null,[2,1],null,null,2,1,[2,2],null,[1,1],2,null,[2,1],null],
      lead36: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      lead36Len: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      lead37: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      lead37Len: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
    // section 20
    {
      lead: [n('G2'), null, [n('D2'), n('G4')], null, [n('F2'), n('G4')], null, null, n('G2'), n('G4'), [n('G2'), n('G3')], n('A#3'), n('D3'), n('F2'), null, n('D4'), null, [n('G2'), n('G4')], null, n('D2'), null, [n('F2'), n('G4')], null, n('F2'), n('G2'), n('F4'), [n('G2'), n('D4')], n('G4'), [n('D3'), n('G4')], n('G2'), null, [n('A2'), n('D4')], null],
      leadLen: [2,null,[2,1],null,[3,1],null,null,2,1,[2,1],2,1,3,null,1,null,[2,1],null,2,null,[2,1],null,1,2,1,[2,1],1,[1,1],2,null,[2,1],null],
      lead38: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      lead38Len: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      lead39: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      lead39Len: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
    // section 21
    {
      lead: [n('G2'), null, [n('D2'), n('G4')], null, [n('F2'), n('G4')], null, null, n('G2'), [n('G#2'), n('G4')], [n('G2'), n('G3')], n('A#3'), n('D3'), [n('F2'), n('C3')], null, n('F3'), null, [n('G2'), n('G4')], null, n('D2'), null, [n('F2'), n('G4')], null, n('G2'), null, [n('G2'), n('A3')], [n('A2'), n('F4')], [n('A2'), n('A4')], [n('A2'), n('A4')], n('G2'), n('A2'), [n('A2'), n('F4')], n('A2')],
      leadLen: [1,null,[2,1],null,[2,1],null,null,1,[1,1],[2,1],2,1,[3,1],null,1,null,[2,1],null,2,null,[2,1],null,1,null,[1,1],[1,1],[1,1],[1,1],1,1,[1,1],1],
      lead40: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      lead40Len: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      lead41: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      lead41Len: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
    // section 22
    {
      lead: [n('G#2'), null, [n('D#2'), n('G#4')], null, [n('D#2'), n('F#2'), n('G#4')], null, null, n('G#2'), n('G#4'), [n('G#2'), n('G#3')], n('C4'), n('D#2'), n('F#2'), null, n('D#4'), null, [n('G#2'), n('G#4')], null, n('D#2'), null, [n('F#2'), n('G#4')], null, null, n('G#2'), n('F#4'), [n('G#2'), n('D#4')], n('G#4'), [n('D#2'), n('G#4')], n('G#2'), null, n('D#4'), null],
      leadLen: [2,null,[2,1],null,[1,2,1],null,null,2,1,[2,1],2,1,3,null,1,null,[2,1],null,2,null,[2,1],null,null,2,1,[2,1],1,[1,1],2,null,1,null],
      lead42: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      lead42Len: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      lead43: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      lead43Len: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
    // section 23
    {
      lead: [n('G#2'), null, [n('D#2'), n('G#4')], null, [n('F#2'), n('G#4')], null, null, n('G#2'), n('G#4'), [n('G#2'), n('G#3')], n('C4'), n('D#2'), n('F#2'), null, n('D#4'), null, [n('G#2'), n('G#4')], null, n('D#2'), null, [n('F#2'), n('G#4')], null, null, n('G#2'), n('F#4'), [n('G#2'), n('D#4')], n('G#4'), [n('D#2'), n('G#4')], n('G#2'), null, [n('A2'), n('D#4')], null],
      leadLen: [2,null,[2,1],null,[2,1],null,null,2,1,[2,1],2,1,3,null,1,null,[2,1],null,2,null,[3,1],null,null,1,1,[2,1],1,[1,1],2,null,[2,1],null],
      lead44: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      lead44Len: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      lead45: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      lead45Len: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
    // section 24
    {
      lead: [[n('G#2'), n('A2')], null, [n('D#2'), n('G#4')], null, [n('F#2'), n('G#4')], null, null, n('G#2'), n('G#4'), [n('G#2'), n('G#3')], n('C4'), n('D#2'), n('F#2'), null, n('D#4'), null, [n('G#2'), n('G#4')], null, n('D#2'), null, [n('F#2'), n('G#4')], null, null, n('G#2'), n('F#4'), [n('G#2'), n('D#4')], n('G#4'), [n('D#2'), n('G#4')], n('G#2'), n('G2'), n('D#4'), null],
      leadLen: [[2,1],null,[2,1],null,[2,1],null,null,2,1,[2,1],2,1,3,null,1,null,[2,1],null,2,null,[2,1],null,null,2,1,[2,1],1,[1,1],1,1,1,null],
      lead46: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      lead46Len: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      lead47: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      lead47Len: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
    // section 25
    {
      lead: [n('G#2'), null, [n('D#2'), n('G#4')], null, [n('F#2'), n('G#4')], null, null, n('G#2'), n('G#4'), [n('G#2'), n('G#3')], n('C4'), n('D#2'), n('F#2'), null, n('D#4'), null, [n('G#2'), n('G#4')], null, n('D#2'), null, [n('F#2'), n('G#4')], null, null, n('G#2'), [n('G2'), n('F#4')], [n('G2'), n('D#4')], n('A2'), [n('G#2'), n('G#4')], n('G#2'), n('A#2'), [n('A#2'), n('A#3')], n('A#2')],
      leadLen: [2,null,[2,1],null,[3,1],null,null,2,1,[2,1],2,1,3,null,1,null,[2,1],null,2,null,[3,1],null,null,1,[1,1],[1,2],1,[1,1],1,1,[1,1],1],
      lead48: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      lead48Len: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      lead49: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      lead49Len: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
    // section 26
    {
      lead: [n('G2'), null, [n('D3'), n('G4')], null, [n('F2'), n('G4')], null, null, n('G2'), n('G4'), [n('G2'), n('G3')], n('A#3'), n('D2'), n('F2'), null, n('D4'), null, [n('G2'), n('G4')], null, n('D2'), null, [n('F2'), n('G4')], null, null, n('G2'), n('F4'), [n('G2'), n('D4')], n('G4'), [n('D2'), n('G4')], n('F2'), null, [n('F#2'), n('D4')], null],
      leadLen: [2,null,[2,1],null,[3,1],null,null,2,1,[2,1],2,1,3,null,1,null,[2,1],null,2,null,[2,1],null,null,2,1,[2,1],1,[1,1],2,null,[1,1],null],
      lead50: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      lead50Len: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      lead51: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      lead51Len: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
    // section 27
    {
      lead: [n('G2'), null, [n('D2'), n('G4')], null, [n('F2'), n('G4')], null, null, n('G2'), n('G4'), [n('G2'), n('G3')], n('A#3'), n('D2'), n('F2'), null, n('D4'), null, [n('G2'), n('G4')], null, n('D2'), null, [n('F2'), n('G4')], null, null, n('G2'), [n('A2'), n('F4')], [n('G2'), n('D4')], n('G4'), [n('D2'), n('G4')], n('G2'), null, [n('G2'), n('D4')], null],
      leadLen: [1,null,[2,1],null,[2,1],null,null,2,1,[2,1],2,1,3,null,1,null,[2,1],null,2,null,[2,1],null,null,1,[1,1],[2,1],1,[1,1],2,null,[1,1],null],
      lead52: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      lead52Len: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      lead53: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      lead53Len: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
    // section 28
    {
      lead: [n('G2'), null, [n('D2'), n('G4')], null, [n('F2'), n('G4')], null, null, n('G2'), n('G4'), [n('G2'), n('G3')], n('A#3'), n('D2'), n('F2'), null, n('D4'), null, [n('G2'), n('G4')], null, n('D2'), null, [n('F2'), n('G4')], null, null, n('G2'), [n('G#2'), n('G3')], [n('G2'), n('D4')], n('G4'), [n('D2'), n('G4')], n('G2'), null, [n('A2'), n('D4')], null],
      leadLen: [2,null,[2,1],null,[3,1],null,null,2,1,[2,1],2,1,3,null,1,null,[2,1],null,2,null,[2,1],null,null,1,[1,1],[2,1],1,[1,1],2,null,[2,1],null],
      lead54: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      lead54Len: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      lead55: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      lead55Len: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
    // section 29
    {
      lead: [n('G2'), null, [n('D3'), n('G4')], null, [n('F2'), n('G4')], null, null, n('G2'), n('G4'), [n('G2'), n('G3')], n('A#3'), n('D2'), n('F2'), null, n('D4'), null, [n('G2'), n('G4')], null, n('D2'), null, [n('F2'), n('G4')], null, null, n('G2'), n('F4'), n('D4'), n('G2'), [n('D2'), n('G4')], n('G2'), n('A2'), [n('A2'), n('F3')], null],
      leadLen: [2,null,[2,1],null,[2,1],null,null,2,1,[2,1],2,1,3,null,1,null,[2,1],null,2,null,[2,1],null,null,1,1,2,1,[1,1],1,1,[2,1],null],
      lead56: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      lead56Len: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      lead57: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      lead57Len: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
    // section 30
    {
      lead: [n('G2'), n('G2'), [n('D2'), n('F4')], null, [n('F2'), n('F4')], null, null, n('G2'), n('G4'), [n('G2'), n('G3')], n('A#3'), n('D2'), n('F2'), null, n('F3'), null, [n('G2'), n('F4')], null, n('D2'), null, [n('F2'), n('F4')], null, null, n('G2'), n('G3'), [n('G2'), n('D4')], n('G4'), [n('D2'), n('G4')], n('G2'), n('G#2'), [n('A2'), n('D4')], null],
      leadLen: [1,1,[2,1],null,[2,1],null,null,2,1,[2,1],2,1,3,null,1,null,[2,1],null,2,null,[3,1],null,null,2,1,[2,1],1,[1,1],1,1,[2,1],null],
      lead58: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      lead58Len: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      lead59: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      lead59Len: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
    // section 31
    {
      lead: [n('G2'), null, [n('D2'), n('G4')], null, [n('F2'), n('G4')], null, null, n('G2'), n('G4'), [n('G2'), n('G3')], n('A#3'), n('D2'), n('F2'), null, n('F3'), null, [n('G2'), n('F4')], null, n('D2'), null, [n('F2'), n('F4')], null, null, n('G2'), n('G3'), [n('G2'), n('D4')], n('G4'), [n('D2'), n('G4')], n('G2'), null, n('A2'), null],
      leadLen: [2,null,[2,1],null,[2,1],null,null,2,1,[2,1],2,1,3,null,1,null,[2,1],null,2,null,[3,1],null,null,2,1,[2,1],1,[1,1],2,null,2,null],
      lead60: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      lead60Len: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      lead61: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      lead61Len: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
    // section 32
    {
      lead62: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      lead62Len: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
      lead63: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      lead63Len: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
    // section 33
    {
      lead: seq('. . . . . . . . . . . . . . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      leadLen: [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
      lead64: seq('G3 . . . G3 . . . G3 . . . G3 . . . | . . . . . . . . . . . . . . . .'),
      lead64Len: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],
    },
    // section 34
    {
      lead: seq('G3 . . . G3 . . . G3 . . . G3 . . . | G3 . . . G3 . . . G3 . . . G3 . . .'),
      leadLen: [2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null,2,null,null,null,2,null,null,null,2,null,null,null,1,null,null,null],
    },
  ],
  order: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34, 34],
};

// ---- THE DESK WRITES BELOW HERE ----------------------------------------------
// Rewritten whole by the mixing desk. Nothing below this line is hand-edited.

export const mix = {
  layers: [{ key: "lead2", from: "lead", independent: true }, { key: "lead3", from: "lead", independent: true }, { key: "lead4", from: "lead", independent: true }, { key: "lead5", from: "lead", independent: true }, { key: "lead6", from: "lead", independent: true }, { key: "lead7", from: "lead", independent: true }, { key: "lead8", from: "lead", independent: true }, { key: "lead9", from: "lead", independent: true }, { key: "lead10", from: "lead", independent: true }, { key: "lead11", from: "lead", independent: true }, { key: "lead12", from: "lead", independent: true }, { key: "lead13", from: "lead", independent: true }, { key: "lead14", from: "lead", independent: true }, { key: "lead15", from: "lead", independent: true }, { key: "lead16", from: "lead", independent: true }, { key: "lead17", from: "lead", independent: true }, { key: "lead18", from: "lead", independent: true }, { key: "lead19", from: "lead", independent: true }, { key: "lead20", from: "lead", independent: true }, { key: "lead21", from: "lead", independent: true }, { key: "lead22", from: "lead", independent: true }, { key: "lead23", from: "lead", independent: true }, { key: "lead24", from: "lead", independent: true }, { key: "lead25", from: "lead", independent: true }, { key: "lead26", from: "lead", independent: true }, { key: "lead27", from: "lead", independent: true }, { key: "lead28", from: "lead", independent: true }, { key: "lead29", from: "lead", independent: true }, { key: "lead30", from: "lead", independent: true }, { key: "lead31", from: "lead", independent: true }, { key: "lead32", from: "lead", independent: true }, { key: "lead33", from: "lead", independent: true }, { key: "lead34", from: "lead", independent: true }, { key: "lead35", from: "lead", independent: true }, { key: "lead36", from: "lead", independent: true }, { key: "lead37", from: "lead", independent: true }, { key: "lead38", from: "lead", independent: true }, { key: "lead39", from: "lead", independent: true }, { key: "lead40", from: "lead", independent: true }, { key: "lead41", from: "lead", independent: true }, { key: "lead42", from: "lead", independent: true }, { key: "lead43", from: "lead", independent: true }, { key: "lead44", from: "lead", independent: true }, { key: "lead45", from: "lead", independent: true }, { key: "lead46", from: "lead", independent: true }, { key: "lead47", from: "lead", independent: true }, { key: "lead48", from: "lead", independent: true }, { key: "lead49", from: "lead", independent: true }, { key: "lead50", from: "lead", independent: true }, { key: "lead51", from: "lead", independent: true }, { key: "lead52", from: "lead", independent: true }, { key: "lead53", from: "lead", independent: true }, { key: "lead54", from: "lead", independent: true }, { key: "lead55", from: "lead", independent: true }, { key: "lead56", from: "lead", independent: true }, { key: "lead57", from: "lead", independent: true }, { key: "lead58", from: "lead", independent: true }, { key: "lead59", from: "lead", independent: true }, { key: "lead60", from: "lead", independent: true }, { key: "lead61", from: "lead", independent: true }, { key: "lead62", from: "lead", independent: true }, { key: "lead63", from: "lead", independent: true }, { key: "lead64", from: "lead", independent: true }],
  labels: {"bass":"Betty Aus - Butter (Bonus Beats) final 24bit (Bass)","lead":"Bass Player - Sequenced Bass","leadHarm":"Inst 5","twinkle":"Inst 5","chords":"Inst 5","organChords":"Inst 5","lead2":"Inst 5","lead3":"Inst 5","lead4":"Inst 5","lead5":"Inst 5","lead6":"Inst 5","lead7":"Inst 5","lead8":"Inst 5","lead9":"Inst 5","lead10":"Inst 5","lead11":"Inst 5","lead12":"Inst 5","lead13":"Inst 5","lead14":"Inst 5","lead15":"Inst 5","lead16":"Inst 5","lead17":"Inst 5","lead18":"Inst 5","lead19":"Inst 5","lead20":"Inst 5","lead21":"Inst 5","lead22":"Inst 5","lead23":"Inst 5","lead24":"Inst 5","lead25":"Inst 5","lead26":"Inst 5","lead27":"Inst 5","lead28":"Inst 5","lead29":"Inst 5","lead30":"Inst 5","lead31":"Inst 5","lead32":"Inst 5","lead33":"Inst 5","lead34":"Inst 5","lead35":"Inst 5","lead36":"Inst 5","lead37":"Inst 5","lead38":"Inst 5","lead39":"Inst 5","lead40":"Inst 5","lead41":"Inst 5","lead42":"Inst 5","lead43":"Inst 5","lead44":"Inst 5","lead45":"Inst 5","lead46":"Inst 5","lead47":"Inst 5","lead48":"Inst 5","lead49":"Inst 5","lead50":"Inst 5","lead51":"Inst 5","lead52":"Inst 5","lead53":"Inst 5","lead54":"Inst 5","lead55":"Inst 5","lead56":"Inst 5","lead57":"Inst 5","lead58":"Inst 5","lead59":"Inst 5","lead60":"Inst 5","lead61":"Inst 5","lead62":"Inst 5","lead63":"Inst 5","lead64":"Inst 5"},
  voice: {"bassVoice":"simpleSawtooth","leadVoice":"simpleSquare","lead2Voice":"simpleSquare","lead3Voice":"simpleSquare","lead4Voice":"simpleSquare","lead5Voice":"simpleSquare","lead6Voice":"simpleSquare","lead7Voice":"simpleSquare","lead8Voice":"simpleSquare","lead9Voice":"simpleSquare","lead10Voice":"simpleSquare","lead11Voice":"simpleSquare","lead12Voice":"simpleSquare","lead13Voice":"simpleSquare","lead14Voice":"simpleSquare","lead15Voice":"simpleSquare","lead16Voice":"simpleSquare","lead17Voice":"simpleSquare","lead18Voice":"simpleSquare","lead19Voice":"simpleSquare","lead20Voice":"simpleSquare","lead21Voice":"simpleSquare","lead22Voice":"simpleSquare","lead23Voice":"simpleSquare","lead24Voice":"simpleSquare","lead25Voice":"simpleSquare","lead26Voice":"simpleSquare","lead27Voice":"simpleSquare","lead28Voice":"simpleSquare","lead29Voice":"simpleSquare","lead30Voice":"simpleSquare","lead31Voice":"simpleSquare","lead32Voice":"simpleSquare","lead33Voice":"simpleSquare","lead34Voice":"simpleSquare","lead35Voice":"simpleSquare","lead36Voice":"simpleSquare","lead37Voice":"simpleSquare","lead38Voice":"simpleSquare","lead39Voice":"simpleSquare","lead40Voice":"simpleSquare","lead41Voice":"simpleSquare","lead42Voice":"simpleSquare","lead43Voice":"simpleSquare","lead44Voice":"simpleSquare","lead45Voice":"simpleSquare","lead46Voice":"simpleSquare","lead47Voice":"simpleSquare","lead48Voice":"simpleSquare","lead49Voice":"simpleSquare","lead50Voice":"simpleSquare","lead51Voice":"simpleSquare","lead52Voice":"simpleSquare","lead53Voice":"simpleSquare","lead54Voice":"simpleSquare","lead55Voice":"simpleSquare","lead56Voice":"simpleSquare","lead57Voice":"simpleSquare","lead58Voice":"simpleSquare","lead59Voice":"simpleSquare","lead60Voice":"simpleSquare","lead61Voice":"simpleSquare","lead62Voice":"simpleSquare","lead63Voice":"simpleSquare","lead64Voice":"simpleSquare","leadHarmVoice":"simpleSquare","twinkleVoice":"simpleSquare","chordsVoice":"simpleSquare","organChordsVoice":"simpleSquare"},
};

export const arrangement = null;

export const variants = null;

// M8TRX is a Mixer-only parked recipe. It is intentionally not a game alternate.
export const m8trx = null;
