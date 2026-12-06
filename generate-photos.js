
const fs = require("fs");
const path = require("path");

const photosFolder = path.join(__dirname, "photos");
const outputFile = path.join(__dirname, "photos.json");

const validExtensions = [
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".gif",
  ".avif"
];

if (!fs.existsSync(photosFolder)) {
  fs.mkdirSync(photosFolder, { recursive: true });
}

const photos = fs.readdirSync(photosFolder)
  .filter(file => {
    const ext = path.extname(file).toLowerCase();

    // Ignore trashed and hidden files
    if (file.startsWith(".") || file.startsWith(".trashed-")) {
      return false;
    }

    return validExtensions.includes(ext);
  })
  .sort((a, b) => a.localeCompare(b, undefined, {
    numeric: true,
    sensitivity: "base"
  }))
  .map(file => "photos/" + encodeURIComponent(file));

fs.writeFileSync(
  outputFile,
  JSON.stringify(photos, null, 2),
  "utf8"
);

console.log(`Successfully loaded ${photos.length} photos.`);
console.log("Photo manifest generated: photos.json");
