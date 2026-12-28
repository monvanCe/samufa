# İş akışı

1. **Plan (Claude):** özelliği küçük görevlere böler, her biri için `docs/task-card-template.md` ile kart yazar (GitHub issue).
2. **Uygulama (Cursor bulut ajanı):** karttaki issue'yu alır, `cursor/...` dalında çalışır, PR açar.
3. **İnceleme (Claude):** PR'ı kabul ölçütlerine, kurallara (`AGENTS.md`) ve testlere göre inceler. Yorum yazar veya düzeltme ister.
4. **Birleştirme (Claude):** CI yeşil ve inceleme tamamsa `main`'e birleştirir. Büyük mimari değişiklikler önce sahibine (Ömer) sorulur.
5. **Geri bildirim:** tekrar eden hatalar `AGENTS.md` ve `.cursor/rules` içine kural olarak eklenir.

## Eklenenler ve bekleyenler
- CI (tip, lint, test) ve `main` için "CI geçmeden birleşmesin" kuralı
- Kod haritası / bağımlılık analizi: Graphify ile `flow.yml` üzerinden `graphify-out/GRAPH_REPORT.md` ve `docs/CODEMAP.md` otomatik güncellenir
- Bu süreci taşınabilir kılan ayrı şablon repo (bekliyor)

## Ajan tetikleme
Görev kartı bir issue olarak açılır ve `agent` etiketi eklenince `dispatch-cursor-agent` iş akışı Cursor bulut ajanını başlatır. API anahtarı repo sırrıdır (`CURSOR_API_KEY`), kodda yer almaz. Ajan PR'ı kendisi açar; inceleme ve birleştirme direktördedir.

CI: `ci.yml` (tip, lint, format, knip, kapsama, build) her PR'da ve `main` push'unda. `cursor/**` dallarında `flow.yml` bot commit'i attıktan sonra aynı işte `npm run verify` çalışır; sonuç yeni commit SHA'sına `ci` adlı commit status olarak yazılır (PR'da görünür). Smoke: `smoke.yml` gece, `main` push'u, elle veya `smoke` etiketiyle; ekran görüntüleri `smoke-shots` dalına yazılır. Yerel kod haritası: `npm run codemap`.

## GitHub Pages yayını
`pages.yml` yalnızca `main` push'u veya elle tetiklenince çalışır; PR ve `cursor/**` dallarında yayın yapılmaz. Derleme CI ile aynı Node 22 ve `npm ci` kullanır; `npm run build -- --base=/samufa/` ile site `/samufa/` alt yolunda paketlenir (`dist` yüklenir). Yayın adresi deploy adımının çıktısındadır (hedef: `https://monvance.github.io/samufa/`). Repo ayarında GitHub Pages kaynağı bu iş akışına verilmelidir; etkinleştirme repo sahibinin işidir.

## Roller (etiket = rol)
Roller `.cursor/roles.json` dosyasında tanımlıdır (model, mod, PR davranışı, talimat öneki). Issue'ya veya PR'a etiket eklenince `dispatch-cursor-agent` ilgili rolle ajanı başlatır:
`agent:plan` (plan modu, kod yok) · `agent:build` / `agent` (uygulayıcı, PR açar) · `agent:test` (yalnızca test) · `agent:explore` (salt okuma) · `agent:fix` (PR etiketinde: aynı dalda düzeltir).
Model değiştirmek veya rol eklemek bir PR'lık iştir. Kullanılabilir modeller: bkz. "Cursor model listesi" issue'ları.

## Akış (direktörün okuduğu)
`flow.yml`, `main` ve `cursor/**` dallarına her push'ta `graphify-out/GRAPH_REPORT.md` ile `docs/CODEMAP.md` dosyalarını koddan yeniden üretip commit eder. Direktör kod yerine önce bu iki dosyayı okur; kodu yalnızca CI kırılırsa veya riskli alanda açar.

## Birleşmiş dallar
`main`'e her push'ta `prune-merged-branches.yml`, birleştirilmiş ve dal ucu hâlâ PR head SHA'sıyla aynı olan uzak `cursor/**` (ve diğer) dalları siler; `main` ve `smoke-shots` asla silinmez. PR'ı olmayan veya birleştirmeden sonra yeni commit almış dallara dokunulmaz. Özet iş logunda yazar.

## Smoke ekran görüntüleri ve Drive
Smoke çıktısı yalnızca `smoke-shots` dalında tutulur. Drive'a aktarma yoktur; dizini elle yönetmek direktörün işidir.