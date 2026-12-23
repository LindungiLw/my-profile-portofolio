# Portfolio - Rahma Lindungi Laowo

Aplikasi web portfolio pribadi yang dibangun menggunakan **Next.js 16 (App Router)**, **React 19**, **TypeScript**, dan **Tailwind CSS v4**. Situs ini mengusung tata letak satu halaman (*single-page*) bergaya *frosted glass* di atas latar cokelat abu matte untuk memudahkan rekruter meninjau profil, keahlian, pengalaman kerja, proyek pilihan, penghargaan, serta ulasan pengunjung dalam dua bahasa (EN/ID), dilengkapi kontrol jeda kilau kaca, dashboard analitik GitHub, dan halaman studi kasus statis.

Repository: [github.com/LindungiLw/my-profile-portofolio](https://github.com/LindungiLw/my-profile-portofolio)
Live Site: [lindungi-profile-portofolio.vercel.app](https://lindungi-profile-portofolio.vercel.app/)

## Ringkasan Arsitektur & Fitur

### Halaman Utama & Navigasi
- **Navigasi Sticky & Scroll Spy**: Header tetap dengan deteksi bagian aktif menggunakan `IntersectionObserver`, pemilih bahasa `EN`/`ID` inline, dan dialog menu mobile yang mendukung penutupan via `Escape`.
- **Hero, Tentang & Keahlian**: Ringkasan profil, informasi pendidikan (Jakarta International University), mata kuliah relevan, serta matriks keahlian terstruktur (Programming, Frameworks & Libraries, Backend & API Development, Databases & Cloud, AI & Development Tools, Design & Productivity, Languages, Interests).
- **Linimasa Pengalaman**: Daftar pengalaman kerja dan kepemimpinan (KeyTech Learning, JIU AI Research Club, LODEXI di `lodexi.site`, JIU Staff Portal, JIU Library di `library.jiu.ac`, UNESCO UNITWIN Design Sprint Camp) dengan tautan langsung ke situs live maupun studi kasus.
- **Katalog Proyek Berfilter & Prestasi**: Grid proyek di beranda dengan filter kategori (`All`, `Web & AI`, `UI/UX`, `Mobile`), disusul grid kompetisi dan sertifikasi pada bagian Awards & Certifications.
- **Lokalisasi Dwibahasa (EN / ID)**: Seluruh teks antarmuka dikelola terpusat di `locales/dictionary.ts` melalui `LanguageContext` (`useSyncExternalStore`) tanpa memblokir SSR.

### Dashboard, Studi Kasus & Integrasi Data
- **GitHub Analytics & REST Fallback**: Route handler `/api/github` mengambil jumlah repositori, *stars*, serta tren kontribusi 6 bulan terakhir melalui GitHub GraphQL API (`revalidate: 3600`), dan otomatis beralih ke GitHub REST API publik apabila `GITHUB_TOKEN` tidak disetel atau kedaluwarsa (`401`/`403`). Visualisasi grafik menggunakan Recharts.
- **Ulasan Pengunjung via Supabase**: Integrasi Google OAuth dan tabel `comments` melalui `utils/supabase.ts` dengan validasi inline serta fallback yang aman jika variabel lingkungan Supabase belum dikonfigurasi.
- **Static Site Generation (SSG)**: Halaman kategori (`/projects/category/[name]`) dan studi kasus proyek (`/projects/[slug]`) diprerender menggunakan `generateStaticParams` dan `generateMetadata`, dengan layout terpisah per kategori (UI/UX, Web, Mobile, dan Licenses).

## Tech Stack

| Kategori | Teknologi | Versi / Keterangan |
| --- | --- | --- |
| Framework | Next.js (App Router) | `16.2.1` |
| UI Library | React & React DOM | `19.2.4` |
| Bahasa | TypeScript | `^5` (strict mode) |
| Styling | Tailwind CSS | `^4` (`@tailwindcss/postcss`) |
| Visualisasi Data | Recharts | `^3.8.1` |
| Auth & Database | Supabase (`@supabase/supabase-js`) | `^2.101.1` |
| Data Eksternal | GitHub GraphQL & REST API | Server-side Route Handler |

## Peta Rute Aplikasi

| Rute | Tipe | Deskripsi |
| --- | --- | --- |
| `/` | Static | Halaman utama (Hero, About, Experience, Projects, Awards, Contact, Footer) |
| `/projects` | Static | Dashboard ringkasan proyek dan analitik GitHub |
| `/projects/category/[name]` | SSG | Katalog proyek per kategori (`ui-ux`, `web`, `mobile`, `licenses`) |
| `/projects/[slug]` | SSG | Halaman detail atau studi kasus proyek dengan layout sesuai kategori |
| `/api/github` | Dynamic API | Endpoint statistik repositori dan kontribusi GitHub dengan fallback REST publik |

## Struktur Direktori

```text
app/
├── page.tsx                                  # Komposisi halaman utama single-page
├── layout.tsx                                # Root layout, next/font (Geist & Geist Mono), metadata SEO
├── globals.css                               # Latar cokelat abu matte, kelas frosted glass & kilau cahaya, aksesibilitas, reduce-motion
├── api/github/route.ts                       # Route handler GitHub GraphQL + REST public fallback
└── projects/
    ├── (dashboard)/
    │   ├── layout.tsx                        # Sidebar navigasi desktop & bar mobile
    │   ├── page.tsx                          # Overview analitik GitHub & distribusi kategori
    │   └── category/[name]/
    │       ├── page.tsx                      # Server Component kategori (generateStaticParams & metadata)
    │       └── CategoryGrid.tsx              # Grid kartu proyek/lisensi dengan next/image
    └── [slug]/
        ├── page.tsx                          # Server Component detail proyek (SSG)
        ├── components/BackButton.tsx         # Tombol kembali ke katalog / beranda
        └── layouts/                          # UiUxLayout, WebLayout, MobileLayout, LicensesLayout, StandardLayout
components/                                   # Navigation, Hero, About, Experience, Projects, Awards, Contact, Footer
context/                                      # LanguageContext (EN/ID berbasis useSyncExternalStore)
data/
├── projects.ts                               # Interface Project, ProjectCategory, dan agregasi proyek
└── projects_data/                            # Data proyek terpisah (ui-ux.ts, web.ts, mobile.ts, licenses.ts)
locales/
└── dictionary.ts                             # Kamus terjemahan EN & ID
utils/
└── supabase.ts                               # Inisialisasi aman client Supabase
public/                                       # Foto profil, thumbnail proyek, dan PDF sertifikat
next.config.ts                                # Konfigurasi remotePatterns Next.js Image
```

## Menjalankan Secara Lokal

### 1. Prasyarat
- Node.js versi 20 atau lebih baru
- npm

### 2. Instalasi
```bash
git clone https://github.com/LindungiLw/my-profile-portofolio.git
cd my-profile-portofolio
npm install
```

### 3. Konfigurasi Environment Variable
Buat file `.env.local` pada root proyek dan isi variabel berikut:

| Variabel | Sifat | Keterangan |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Publik (Client) | URL proyek Supabase (Settings -> API) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Publik (Client) | Anonymous key Supabase (Settings -> API) |
| `GITHUB_TOKEN` | Rahasia (Server-only) | Opsional; Personal Access Token GitHub (`read:user`) untuk grafik kontribusi lengkap |
| `GITHUB_USERNAME` | Konfigurasi Server | Username GitHub yang statistiknya ditampilkan (default: `LindungiLw`) |

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
GITHUB_TOKEN=ghp_your_token
GITHUB_USERNAME=LindungiLw
```

File `.env.local` sudah dikecualikan di `.gitignore`. Jika variabel Supabase atau `GITHUB_TOKEN` belum tersedia, aplikasi tetap berjalan normal menggunakan mode fallback publik.

### 4. Jalankan Development Server
```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) pada browser.

## Pengelolaan Konten Proyek

1. Tambahkan atau ubah entri pada file kategori yang sesuai di `data/projects_data/` (`ui-ux.ts`, `web.ts`, `mobile.ts`, atau `licenses.ts`).
2. Pastikan nilai `slug` unik di seluruh file kategori karena digunakan sebagai parameter statis `/projects/[slug]`.
3. Simpan aset gambar atau PDF di `public/assets/`, lalu referensikan menggunakan path relatif dari root publik (misalnya `/assets/nama-file.png`).
4. Gunakan `"#"` untuk field `github` atau `external` apabila tautan repositori atau situs live belum tersedia.

## Perintah & Pengecekan Kualitas

| Perintah | Kegunaan |
| --- | --- |
| `npm run dev` | Menjalankan server pengembangan lokal |
| `npm run build` | Membangun bundle produksi Next.js dan halaman SSG |
| `npm run start` | Menjalankan hasil build produksi |
| `npm run lint` | Menjalankan pemeriksaan ESLint |
| `npx tsc --noEmit` | Memeriksa tipe TypeScript tanpa menghasilkan file output |

## Deployment (Vercel)

Proyek ini terhubung untuk deploy otomatis melalui [Vercel](https://vercel.com/new) setiap kali branch `main` di-push:
1. Import repository GitHub ke dashboard Vercel.
2. Tambahkan environment variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `GITHUB_TOKEN`, `GITHUB_USERNAME`) pada menu **Settings -> Environment Variables** di dashboard Vercel agar file `.env.local` tetap hanya berada di komputer lokal.
3. Pastikan URL callback Google OAuth di dashboard Supabase sudah mencakup domain produksi Vercel.
