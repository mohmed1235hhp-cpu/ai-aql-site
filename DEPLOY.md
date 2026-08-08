# نشر الموقع على دومين خاص بيك (بدون Lovable)

المشروع اتنضف من أي اعتمادية على Lovable (الباكدج `@lovable.dev/vite-tanstack-config`،
ملف تتبع الأخطاء، والـ git remote اللي كان متوصل بحسابهم). دلوقتي هو مشروع
TanStack Start عادي 100%.

⚠️ **مهم**: الإعدادات اللي هنا معمولة بأفضل معرفة متاحة، لكن معنديش اتصال إنترنت
هنا عشان أعمل `npm install` و`npm run build` فعليًا وأتأكد إنه هيبني بنجاح.
**لازم تجرب الخطوات دي أول مرة على جهازك محليًا قبل ما تنشر**، ولو حصل أي خطأ
في الـ build ابعتهولي وهساعدك تحله.

---

## الخيار المُوصى بيه: Cloudflare Pages (مجاني، ومناسب لموقع ستاتيك زي ده)

### 1. تجربة البناء محليًا

```bash
npm install
npm run build
```

هيطلعلك في الآخر مسار مجلد الـ output (عادة حاجة زي `dist` أو `.output/public`).
لو مش عارف الاسم بالظبط، شوف آخر سطرين في لوج الـ build أو نفذ:

```bash
ls -la dist 2>/dev/null || find . -maxdepth 2 -iname "*output*" -o -iname "dist"
```

### 2. النشر على Cloudflare Pages

**الطريقة الأسهل (بدون سطر أوامر):**
1. روح على [dash.cloudflare.com](https://dash.cloudflare.com) → Workers & Pages → Create → Pages → Upload assets
2. ارفع مجلد الـ output اللي طلع من خطوة 1
3. هيديك رابط `something.pages.dev` — الموقع شغال فورًا

**أو عن طريق Git (أفضل للتحديثات المستمرة):**
1. ارفع الكود على GitHub/GitLab (repo جديد خاص بيك)
2. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git
3. Build command: `npm run build`
4. Output directory: (اللي طلع في خطوة 1)
5. Deploy

### 3. ربط الدومين الخاص بيك

1. جوه Pages project بتاعك → Custom domains → Add a domain
2. اكتب الدومين بتاعك (مثلاً `aiaql.com`)
3. لو الدومين مش على Cloudflare أصلاً، هيديك سجل DNS (CNAME) تضيفه عند مزود الدومين بتاعك
4. لو الدومين على Cloudflare بالفعل، الربط بيحصل تلقائي تقريبًا
5. الـ SSL (https) بيتظبط تلقائي من Cloudflare، مجانًا

---

## بديل: سيرفر/VPS خاص بيك (Node.js)

لو تفضل تستضيف على سيرفر تملكه بدل Cloudflare:

1. في `vite.config.ts`، غيّر:
   ```ts
   tanstackStart({
     target: "node-server",
   }),
   ```
2. ابني المشروع:
   ```bash
   npm install
   npm run build
   ```
3. انسخ مجلد الـ output للسيرفر، وشغّله بـ Node (المسار بيبان في لوج الـ build، عادة حاجة زي `node .output/server/index.mjs`)
4. حط Nginx أو Caddy كـ reverse proxy قدامه على البورت 80/443، وفعّل SSL بـ Let's Encrypt (`certbot`)
5. وجّه الدومين (A record) لـ IP بتاع السيرفر

---

## ملاحظة عامة

الموقع ده صفحة ستاتيكية بالكامل (مفيهاش داتابيز ولا API)، فأي استضافة ستاتيك
هتشتغل معاه برضو (Netlify, Vercel, GitHub Pages, S3+CloudFront... إلخ) — نفس
فكرة "ابني ثم ارفع مجلد الـ output".
