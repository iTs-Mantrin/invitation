SHEESH MAHAL INVITATION - HOW TO USE
====================================

RUN IT
  1. Double-click  start.bat
  2. Your browser opens  http://127.0.0.1:8787  with the invitation.
  3. To stop it, close the black window (or press Ctrl+C in it).

CHANGE YOUR DETAILS
  Open  details.js  in Notepad or VS Code.
  Edit the values, SAVE, then refresh the browser.
  Every text field has "en" (English) and "hi" (Hindi).

  The top of details.js explains each part:
  names, wedding date, city/venue, events, story, photos, song, RSVP, logo.

PHOTOS
  Replace the files in the  photos/  folder (photo-1.webp ... photo-6.webp)
  with your own pictures, keeping the same file names.
  Or edit  data.photos  in details.js to add/remove photos.

MUSIC
  Leave  data.music  as null to use the theme's own track.
  For your own song: set  data.music  to "music/our-song.mp3"
  and put your mp3 inside  assets/invite/music/

COLOURS / FONTS
  Edit  assets/invite/themes/sheesh-mahal/theme.json  (palette / fonts).

IMPORTANT
  Keep the whole folder together. Open it with start.bat, not by
  double-clicking index.html on its own (it needs the tiny local server).
