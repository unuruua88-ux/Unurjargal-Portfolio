# Portfolio

Next.js, TypeScript, Tailwind CSS ашигласан хувийн portfolio сайт. Week-9, 9.3.1 хичээлийн төсөл.

```bash
npm install
npm run dev
```

http://localhost:3000

Сайт: https://unurjargal-portfolio-en.vercel.app

## Мэдээллээ засах

Бүх мэдээлэл нэг файлд байна: `config/portfolio-config.tsx`

| Юуг | Хаана |
| --- | --- |
| Нэр, имэйл, утас, танилцуулга | `personalInfo` |
| GitHub, Facebook, Instagram | `socialLinks` |
| Ур чадвар | `skills` |
| Төсөл | `projects` |
| Ажлын туршлага | `experiences` |
| Өнгө | `themeConfig` |
| Лого, цэс | `navigationConfig` |
| EmailJS-ийн ID | `emailConfig` |

- Профайл зураг: `public/portfolio.png`
- CV: `public/unurjargal-cv.pdf`
- Төслийн зургууд: `public/`

## Холбоо барих форм (EmailJS)

1. https://www.emailjs.com дээр бүртгүүлнэ.
2. **Email Services → Add New Service → Gmail**. Service ID: `unur-portfolio`. **Connect Account** дарж "Send email on your behalf" зөвшөөрлийг чагтлаад **Create Service**.
3. **Email Templates → Create New Template → Contact Us**.
   - **Edit Content → Code Editor** дотор [docs/emailjs-template.html](docs/emailjs-template.html)-ийг буулгана.
   - Subject: `Portfolio: {{subject}}`
   - To Email: өөрийн имэйл, From Name: `{{name}}`, Reply To: `{{email}}`
   - **Settings** дотор Template ID: `unur-portfolio`, дараа нь **Save**.
4. **Account → General → Public Key**-г хуулж `.env.local` файлд бичнэ:

   ```
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=таны_public_key
   ```

5. `npm run dev`-ийг дахин асаана.
6. Vercel дээр **Settings → Environment Variables**-д ижил нэр, утгыг нэмээд **Redeploy** хийнэ.

Public Key байхгүй үед форм зочны имэйл програмыг нээнэ.
