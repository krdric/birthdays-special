PREMIUM BIRTHDAY WEBSITE - NETLIFY

1. Put all your photos inside the photos/ folder.
   Supported formats: JPG, JPEG, PNG, WEBP, GIF, AVIF.
   Do not rename your images.

2. Put one music file inside music/ and name it:
   birthday-song.mp3
   Supported by most browsers: MP3. You can change MUSIC_PATH in assets/app.js.

3. Open assets/app.js and change:
   PERSON_NAME
   BIRTHDAY_MESSAGE
   MUSIC_PATH (only if your song has a different filename/path)

4. Upload the entire project folder to a GitHub repository.

5. In Netlify:
   Add new site -> Import an existing project -> choose your GitHub repo.
   Build command: node generate-photos.js
   Publish directory: .
   No framework preset is required.

6. Deploy. Netlify runs generate-photos.js during the build and creates
   photos.json automatically from the filenames in photos/.
   Every visitor sees the same deployed photos. No visitor upload is needed.

IMPORTANT:
- This is a static HTML/CSS/JS site. PHP is not used.
- Music starts after the visitor taps Play music, due to browser autoplay rules.
- Navigation between the four views does not reload the document, so the
  same audio player continues playing while moving between pages.
- Add/remove photos in GitHub and redeploy to update the gallery.
- GitHub has file size limits. For very large photos or many large videos,
  compress/resize images or use external image storage.
