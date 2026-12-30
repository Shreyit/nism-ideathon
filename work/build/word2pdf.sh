#!/bin/zsh
# usage: word2pdf.sh in.docx out.pdf  (uses the installed Microsoft Word)
osascript - "$1" "$2" <<'A'
on run argv
  set inP to item 1 of argv
  set outP to item 2 of argv
  with timeout of 100 seconds
    tell application "Microsoft Word"
      open (POSIX file inP)
      delay 2
      set d to active document
      save as d file name outP file format format PDF
      close d saving no
    end tell
  end timeout
end run
A
