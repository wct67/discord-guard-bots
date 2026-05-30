# Simple Discord Bot

Basit ama dosya yapısı daha düzenli bir Discord bot şablonu. Komutlar ve event'ler ayrı dosyalara bölünmüştür.

## Kurulum

1. Node.js 18 veya daha yeni bir sürüm kur.
2. Bağımlılıkları yükle:
   ```bash
   npm install
   ```
3. `.env.example` dosyasını `.env` olarak kopyala ve `DISCORD_TOKEN` değerini kendi bot token'ın ile doldur.
4. Botu başlat:
   ```bash
   npm start
   ```

## Komutlar

- `!ping` - Bot gecikmesini döndürür.
- `!help` - Mevcut komutları listeler.

## Klasör Yapısı

- `src/index.js` - Uygulamanın giriş noktası.
- `src/config.js` - Token ve prefix ayarları.
- `src/lib/` - Komut ve event yükleyicileri.
- `src/events/` - Discord event dosyaları.
- `src/commands/` - Bot komutları.
- `src/utils/` - Küçük yardımcı fonksiyonlar.

## Not

Bu bot mesaj içeriğini okumak için `Message Content Intent` kullanır. Discord Developer Portal içinde bu izni açman gerekir.
