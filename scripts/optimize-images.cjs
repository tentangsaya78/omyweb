const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

async function optJpg(file, maxW=1400, q=78) {
  const buf = fs.readFileSync(file);
  const img = sharp(buf).rotate();
  const meta = await img.metadata();
  let p = img;
  if (meta.width && meta.width > maxW) p = p.resize({ width: maxW, withoutEnlargement: true });
  const out = await p.jpeg({ quality: q, mozjpeg: true, progressive: true }).toBuffer();
  if (out.length < buf.length) {
    fs.writeFileSync(file, out);
    console.log('jpg', path.basename(file), meta.width+'x'+meta.height, (buf.length/1024).toFixed(1)+'KB -> '+(out.length/1024).toFixed(1)+'KB');
  } else {
    console.log('skip', path.basename(file), (buf.length/1024).toFixed(1)+'KB');
  }
}

async function optPng(file, maxW=900) {
  const buf = fs.readFileSync(file);
  const img = sharp(buf);
  const meta = await img.metadata();
  let p = img;
  if (meta.width && meta.width > maxW) p = p.resize({ width: maxW, withoutEnlargement: true });
  const out = await p.png({ compressionLevel: 9, palette: true, effort: 10 }).toBuffer();
  if (out.length < buf.length) {
    fs.writeFileSync(file, out);
    console.log('png', path.basename(file), meta.width+'x'+meta.height, (buf.length/1024).toFixed(1)+'KB -> '+(out.length/1024).toFixed(1)+'KB');
  } else {
    console.log('skip png', path.basename(file));
  }
}

(async () => {
  await optJpg('public/images/ane.jpg', 1200, 76);
  const porto = 'public/porto';
  for (const f of fs.readdirSync(porto)) {
    if (/\.(jpe?g)$/i.test(f)) await optJpg(path.join(porto, f), 1200, 76);
  }
  await optPng('public/images/device.png', 900);
})();
