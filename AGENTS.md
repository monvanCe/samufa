# AGENTS.md

Roller: **Claude = direktör** (plan, inceleme, birleştirme). **Cursor ajanları = uygulayıcı** (görev kartını yapar, PR açar).

## Her zaman
1. Önce görev kartını oku; yazmayanı yapma. Mimari karar gerekiyorsa dur, PR'a soru yaz.
2. Bir PR = bir görev, küçük (mümkünse < 300 satır). Dal: `cursor/<kisa-ad>`. `main`'e doğrudan push yok.
3. Sır, anahtar, token, `.env` commit edilmez.
4. Yeni bağımlılık için kartta izin olmalı.
5. Bitirmeden `npm run verify` (knip yerelde çökerse CI çalıştırır). `npm run smoke` (Playwright) çalıştırma: yalnızca CI.
6. PR açıklaması: ne yaptım / yapmadım / nasıl doğrulandı / açık sorular.

## Nerede ne var
- Kurallar: `.cursor/rules/` (dosyaya göre otomatik) · Beceriler: `.cursor/skills/` · Alt ajanlar: `.cursor/agents/` · Komutlar: `.cursor/commands/`
- Mimari ve kararlar: `docs/architecture-proposal.md`, `docs/decisions/` · Kod haritası: `docs/CODEMAP.md` (`npm run codemap`)
- İş akışı: `docs/pipeline.md` · Kart şablonu: `docs/task-card-template.md`

## Yapı
`src/app` (iskelet) · `src/app/shared` (utils, types, central-state) · `src/shared/<ad>` (moves, characters, camera, effects) · `src/features/<ad>` (fight, editor) · import sınırlarını ESLint zorlar; katmanlar arası alias (`@app-shared`, `@shared/<ad>`, `@features/<ad>`).