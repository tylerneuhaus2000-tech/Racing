import fs from 'node:fs'; import sharp from 'sharp';
const def = JSON.parse(fs.readFileSync('silverstone-def.js','utf8').match(/TRACKS\.push\((\{.*\})\);/s)[1]); const P = def.pts;
const tris = JSON.parse(fs.readFileSync('pit-tris.json'));
const [name, x0, x1, z0, z1, sc] = process.argv.slice(2); const S = +sc || 4; const W = Math.round((+x1 - +x0) * S), H = Math.round((+z1 - +z0) * S);
const X = x => ((x - +x0) * S).toFixed(1), Z = z => ((z - +z0) * S).toFixed(1);
let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="100%" height="100%" fill="#222"/>`;
// Boden aus surf-klassen
const surf = fs.readFileSync('../../assets/tracks/silverstone_gp_ground_surf.bin'); const meta = JSON.parse(fs.readFileSync('../../assets/tracks/silverstone_gp_ground.json'));
const pal = { 1: '#555', 2: '#c33', 3: '#999', 4: '#2a5a2a', 5: '#b98', 6: '#44a' };
for (let z = Math.floor(+z0); z < +z1; z++) for (let x = Math.floor(+x0); x < +x1; x++) { const c = surf[(z - meta.minZ) * meta.w + (x - meta.minX)]; if (c && pal[c]) svg += `<rect x="${X(x)}" y="${Z(z)}" width="${S}" height="${S}" fill="${pal[c]}"/>`; }
for (const t of tris) { if (t.every(p => p[0] < +x0 || p[0] > +x1 || p[2] < +z0 || p[2] > +z1)) continue; svg += `<polygon points="${t.map(p => X(p[0]) + ',' + Z(p[2])).join(' ')}" fill="#ffd400" fill-opacity="0.55" stroke="#fff" stroke-width="0.5"/>`; }
svg += `<polyline fill="none" stroke="#0ff" stroke-width="1.5" points="${P.concat([P[0]]).map(p => X(p[0]) + ',' + Z(p[1])).join(' ')}"/>`;
for (let i = 0; i < P.length; i += 5) svg += `<text x="${X(P[i][0])}" y="${Z(P[i][1])}" fill="#fff" font-size="11">${i}</text>`;
const pits = JSON.parse(fs.readFileSync('../../assets/tracks/silverstone_pits.json'));
for (const L of pits.lanes) { svg += `<polyline fill="none" stroke="#f0f" stroke-width="2" points="${L.path.map(p => X(p[0]) + ',' + Z(p[1])).join(' ')}"/>`; for (const b of L.boxes) svg += `<circle cx="${X(b[0])}" cy="${Z(b[1])}" r="${1.2*S}" fill="#0f0"/>`; }
svg += '</svg>'; await sharp(Buffer.from(svg)).png().toFile(name);
