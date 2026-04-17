# AnimkuApi Node.js Module

Modul fetching API untuk mengambil data anime dari [Animku API](https://animkuapi.vercel.app/). Modul ini menggunakan `axios` dan mendukung berbagai endpoint seperti detail anime, pencarian, genre, season, dan banyak lagi.

## Fitur
- Fetch Home (Latest updates)
- Detail Anime
- Link Nonton (Watch/Stream)
- Pencarian Anime (Support pagination)
- Filter berdasarkan Genre, Director, Producer, Studio, Season, dan Cast.

## Instalasi

1. Clone repository atau copy file `animku.js`.
2. Install dependensi:
```bash
npm install axios
```

## Penggunaan Modul

```javascript
const AnimkuApi = require('./animku');

// Contoh mengambil data home
AnimkuApi.getHome().then(data => {
    console.log(data);
});

// Contoh pencarian
AnimkuApi.search('One Piece', 1).then(results => {
    console.log(results);
});
```

## Alat Pengetesan (CLI Tool)

Anda dapat menggunakan `test.js` untuk mencoba endpoint langsung dari terminal.

### Format Command
```bash
node test.js <command> [param1] [param2]
```

### Daftar Command

| Command | Parameter | Deskripsi |
| :--- | :--- | :--- |
| `home` | - | Mengambil data update terbaru di home |
| `search` | `<query> [page]` | Mencari anime (Default page 1) |
| `detail` | `<slug>` | Mendapatkan detail informasi anime |
| `watch` | `<slug>` | Mendapatkan data stream/nonton |
| `genre` | `<slug> [page]` | Filter berdasarkan genre |
| `season` | `<slug>` | Filter berdasarkan season (ex: winter-2024) |
| `studio` | `<slug> [page]` | Filter berdasarkan studio |
| `director`| `<slug> [page]` | Filter berdasarkan director |
| `producer`| `<slug> [page]` | Filter berdasarkan producer |
| `cast` | `<slug> [page]` | Filter berdasarkan cast/seiyuu |

### Contoh Command
```bash
# Menampilkan bantuan
node test.js help

# Mencari anime "Naruto" halaman 1
node test.js search naruto

# Melihat detail anime
node test.js detail "one-piece"

# Melihat list genre Action
node test.js genre action 1
```

## Endpoints Reference (Based on Animku API)
- **Home**: `https://animkuapi.vercel.app/`
- **Detail**: `/anime/{slug}`
- **Watch**: `/ntn/{slug}`
- **Genre**: `/genres/{slug}/page/{pageNumber}`
- **Search**: `/search/{pageNumber}/{query}`
- **Director**: `/director/{slug}/page/{pageNumber}`
- **Producer**: `/producer/{slug}/page/{pageNumber}`
- **Studio**: `/studio/{slug}/page/{pageNumber}`
- **Season**: `/season/{slug}`
- **Cast**: `/cast/{slug}/page/{pageNumber}`

## Lisensi
ISC
