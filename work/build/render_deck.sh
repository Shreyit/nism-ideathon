#!/bin/zsh
# builds, validates, installs and renders the academic deck; $1 = render folder
ROOT=/Users/shreyitsinha/Downloads/nism-ideathon; W=$ROOT/work; SUB=$ROOT/submission; SC=/private/tmp/claude-501/s/780988427800/scratchpad; SK=/Users/shreyitsinha/.claude/skills/synced/b5d60b60-d966-4d95-8523-d24d21b72d6c_f0698bed-33f9-4bf8-82f6-3db9af8a101f/pptx
export NODE_PATH=$SC/build/node_modules
node $W/build/deck_academic.js $SC/deck_ac.pptx $SK/scripts/apply_theme.js && $W/.venv/bin/python $SK/scripts/office/validate.py $SC/deck_ac.pptx || exit 1
osascript -e 'with timeout of 30 seconds
tell application "Microsoft PowerPoint"
repeat with i from (count of presentations) to 1 by -1
if (name of presentation i) is "NiveshSetu_Presentation.pptx" then close presentation i saving no
end repeat
end tell
end timeout'
cp $SC/deck_ac.pptx $SUB/NiveshSetu_Presentation.pptx && $W/build/ppt2pdf.sh $SUB/NiveshSetu_Presentation.pptx $SUB/NiveshSetu_Presentation.pdf
rm -rf $SC/$1; mkdir $SC/$1; pdftoppm -jpeg -r 110 $SUB/NiveshSetu_Presentation.pdf $SC/$1/s; pdfinfo $SUB/NiveshSetu_Presentation.pdf | grep Pages
$W/.venv/bin/python -c "
from pptx import Presentation
p=Presentation('$SUB/NiveshSetu_Presentation.pptx'); tot=0
for i,s in enumerate(p.slides,1):
    n=0
    for sh in s.shapes:
        if sh.has_text_frame: n+=len(sh.text_frame.text.split())
        if sh.has_table: n+=sum(len(c.text.split()) for r in sh.table.rows for c in r.cells)
    tot+=n; print(i,n,end=' | ')
print('total',tot)"
