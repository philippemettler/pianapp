% Testblatt für den PDF-Import. PDF und MIDI (Vergleich) entstehen mit: lilypond uebung.ly
\version "2.24.0"
\header { title = "Testblatt" composer = "Klavierstunde" tagline = ##f }
rechts = \relative c'' {
  \key g \major \time 4/4 \tempo 4 = 96
  \repeat volta 2 { g4 a8 b \tuplet 3/2 { c8 d e } fis4 | g4. fis8~ fis2 | << { b,2 c } \\ { g8 fis e d e4 f } >> | }
  \alternative { { <g b d>1 } { <fis a c>2 r4 r8 d'16 cis } }
  \key es \major \time 3/4
  es4 aes, g~ | g8 bes16 c d8. es16 f4 | \ottava #1 es'8 g bes g es4 | \ottava #0 bes,2.
  \time 6/8 g8 aes bes c4. | b8 d f es4 r8 \bar "|."
}
links = \relative c {
  \clef bass \key g \major
  \repeat volta 2 { g2 d' | e8 b g b d, a' d c | g4 b c a | }
  \alternative { { g1 } { d'2 d, } }
  \key es \major
  es8 bes' g' bes, g' bes, | es,4 r8 g' \clef treble bes es | <es g>2. \clef bass | <bes,, f' aes>4 q q |
  es4. aes | g <c, g' es'>
}
\score { \new PianoStaff << \new Staff \rechts \new Staff \links >> \layout { } }
\score { \unfoldRepeats \new PianoStaff << \new Staff \rechts \new Staff \links >> \midi { } }
