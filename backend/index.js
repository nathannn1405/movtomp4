const express = require('express');
const multer = require('multer');
const cors = require('cors');
const ffmpeg = require('fluent-ffmpeg');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(cors());

const upload = multer({ dest: 'uploads/' });

app.post('/convert', upload.single('file'), (req, res) => {
  const inputPath = req.file.path;
  const outputPath = `uploads/${req.file.filename}.mp4`;

  ffmpeg(inputPath)
    .outputOptions(['-c:v copy', '-c:a aac', '-movflags faststart'])
    .save(outputPath)
    .on('end', () => {
      res.download(outputPath, 'converted.mp4', () => {
        fs.unlinkSync(inputPath);
        fs.unlinkSync(outputPath);
      });
    })
    .on('error', (err) => {
      console.error(err);
      res.status(500).json({ error: 'Conversion échouée' });
    });
});

app.listen(3001, () => console.log('Backend prêt sur le port 3001'));