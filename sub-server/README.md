# سرور اشتراک

1. در Cloudflare یک Worker بسازید، کد `worker.js` را در آن بگذارید و Deploy کنید.
2. در Settings → Variables and Secrets دو مقدار از نوع Secret بسازید:
   - `TOKEN`: یک رشتهٔ طولانی و تصادفی
   - `SOURCE_URL`: `https://raw.githubusercontent.com/alitamim635-bit/Jabal-Ali-Tamim/main/sub-server/sub.txt`
3. کانفیگ‌ها را در `sub.txt` بنویسید.
4. لینک اشتراک: `https://NAME.SUBDOMAIN.workers.dev/sub/TOKEN`
