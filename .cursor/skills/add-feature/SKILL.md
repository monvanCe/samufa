---
name: add-feature
description: Yeni feature klasörü ekle (src/features/<ad>)
---
1. src/features/<ad>/ oluştur; mantık dosyaları + index.ts.
2. index.ts yalnızca dışarıya açılacakları export eder.
3. Her mantık dosyasına yan yana *.test.ts yaz.
4. npm run codemap çalıştır; docs/CODEMAP.md commit'e girsin.
5. npm run verify.
