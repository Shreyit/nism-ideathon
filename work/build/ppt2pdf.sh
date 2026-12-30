#!/bin/zsh
# usage: ppt2pdf.sh deck.pptx out.pdf  (picks the deck by name, never the front window)
open -g -a "Microsoft PowerPoint" "$1"; sleep 12
osascript - "$(basename "$1")" "$2" <<'A'
on run argv
  set want to item 1 of argv
  with timeout of 60 seconds
    tell application "Microsoft PowerPoint"
      repeat with i from 1 to count of presentations
        if (name of presentation i) is want then
          save presentation i in (POSIX file (item 2 of argv)) as save as PDF
          return "exported " & want & " slides=" & (count of slides of presentation i)
        end if
      end repeat
      return "NOT FOUND: " & want
    end tell
  end timeout
end run
A
