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
