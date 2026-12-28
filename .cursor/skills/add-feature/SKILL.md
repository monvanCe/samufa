---
name: add-feature
description: Yeni mount edilen özellik ekle (src/features/<ad>)
---
1. `src/features/<ad>/` oluştur; izole modül değilse `shared/` değil `features/` kullan. Mantık dosyaları + index.ts.
2. index.ts yalnızca dışarıya açılacakları export eder.
3. Her mantık dosyasına yan yana *.test.ts yaz.
4. npm run codemap çalıştır; docs/CODEMAP.md commit'e girsin.
5. npm run verify.
