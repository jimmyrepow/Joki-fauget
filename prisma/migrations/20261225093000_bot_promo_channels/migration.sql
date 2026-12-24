-- AlterTable
ALTER TABLE "BotPromo"
    ADD COLUMN "instagramUrl" TEXT,
    ADD COLUMN "whatsapp" TEXT;

UPDATE "BotPromo"
SET
    "instagramUrl" = 'https://www.instagram.com/jokii.tugas.pdg/',
    "whatsapp" = '083186076296',
    "ctaUrl" = 'https://www.instagram.com/jokii.tugas.pdg/',
    "enabled" = true,
    "message" = E'🎓 JOKI TUGAS MURAH DAN BERKUALITAS - Tugas beres, hati tenang, harga ramah, dan nilai aman 💯\n\nTugas kalian numpuk? Makin mendekati deadline? Tapi waktu dan tenaga tidak mendukung? Jangan dibawa pusing apalagi stress!!! Serahkan semuanya ke Teteh Aliyah si joki tugas profesional, teteh hadir menjadi solusi buat kalian!!! Teteh menerima joki tugas sekolah, kuliah, dan umum ✨\n\n📚 Layanan yang Teteh Kerjakan :\n• Skripsi \n• Makalah\n• Artikel jurnal\n• Esai\n• KTI\n• Laporan\n• PPT\n• Modul ajar\n• Review jurnal/buku\n• Resume\n• Membuat/menjawab soal\n• Desain\n• Jasa ketik/tulis\n• Dan banyak lagi \n\n🌈 Keunggulan :\n• Fast respon\n• Harga murah meriah\n• Hasil berkualitas \n• Tepat waktu\n• Free revisi 1 × (Bebas waktu) / 2 × 24 Jam\n• Privasi aman\n\n📞 Info Lebih Lanjut :\nWhatsApp : wa.me/6283186076296\nInstagram : https://www.instagram.com/jokii.tugas.pdg/\nChannel Telegram :\nt.me/jokitugasmurahdanberkualitas\n\nPayment 💸 :\n- BRI \n- DANA\n- GOPAY\n- SHOPEEPAY\n\n🕖 OPEN : 07.00 - 23.00 🕚'
WHERE "id" = 'default';

INSERT INTO "BotBroadcast" ("id", "title", "message", "ctaUrl", "scope", "targetChatId", "targetThreadId", "enabled", "sentCount", "lastSentAt", "createdAt", "updatedAt")
SELECT
    'default_promo',
    'Promosi Joki Tugas Murah & Berkualitas',
    "message",
    "ctaUrl",
    'all',
    NULL,
    NULL,
    true,
    0,
    NULL,
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
FROM "BotPromo"
WHERE "id" = 'default'
ON CONFLICT ("id") DO NOTHING;
