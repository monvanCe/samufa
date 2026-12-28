# İş akışı

1. **Plan (Claude):** özelliği küçük görevlere böler, her biri için `docs/task-card-template.md` ile kart yazar (GitHub issue).
2. **Uygulama (Cursor bulut ajanı):** karttaki issue'yu alır, `cursor/...` dalında çalışır, PR açar.
3. **İnceleme (Claude):** PR'ı kabul ölçütlerine, kurallara (`AGENTS.md`) ve testlere göre inceler. Yorum yazar veya düzeltme ister.
4. **Birleştirme (Claude):** CI yeşil ve inceleme tamamsa `main`'e birleştirir. Büyük mimari değişiklikler önce sahibine (Ömer) sorulur.
5. **Geri bildirim:** tekrar eden hatalar `AGENTS.md` ve `.cursor/rules` içine kural olarak eklenir.

## Eklenenler ve bekleyenler
- CI (tip, lint, test) ve `main` için "CI geçmeden birleşmesin" kuralı
- Kod haritası / bağımlılık analizi aracı (Graphify vb. seçenekler karşılaştırılacak)
- Bu süreci taşınabilir kılan ayrı şablon repo

## Ajan tetikleme
Görev kartı bir issue olarak açılır ve `agent` etiketi eklenince `dispatch-cursor-agent` iş akışı Cursor bulut ajanını başlatır. API anahtarı repo sırrıdır (`CURSOR_API_KEY`), kodda yer almaz. Ajan PR'ı kendisi açar; inceleme ve birleştirme direktördedir.

CI: `ci.yml` (tip, lint, format, knip, kapsama, build) her PR'da. Smoke: `smoke.yml` gece, elle veya `smoke` etiketiyle; ekran görüntüleri `smoke-shots` dalına yazılır ve direktör tarafından Drive'a aktarılır. Kod haritası aracı (Graphify vb.) karşılaştırması sürüyor; o zamana dek `npm run codemap`.

## Roller (etiket = rol)
Roller `.cursor/roles.json` dosyasında tanımlıdır (model, mod, PR davranışı, talimat öneki). Issue'ya veya PR'a etiket eklenince `dispatch-cursor-agent` ilgili rolle ajanı başlatır:
`agent:plan` (plan modu, kod yok) · `agent:build` / `agent` (uygulayıcı, PR açar) · `agent:test` (yalnızca test) · `agent:explore` (salt okuma) · `agent:fix` (PR etiketinde: aynı dalda düzeltir).
Model değiştirmek veya rol eklemek bir PR'lık iştir. Kullanılabilir modeller: bkz. "Cursor model listesi" issue'ları.

## Akış (direktörün okuduğu)
`flow.yml`, `main` ve `cursor/**` dallarına her push'ta `graphify-out/GRAPH_REPORT.md` ile `docs/CODEMAP.md` dosyalarını koddan yeniden üretip commit eder. Direktör kod yerine önce bu iki dosyayı okur; kodu yalnızca CI kırılırsa veya riskli alanda açar.

## Drive
`main`'e her push'ta smoke çalışır ve görüntüyü `RCLONE_CONF` sırrı varsa Drive'da `samufa-smoke/` altına yükler (rclone uzak adı: `gdrive`).
