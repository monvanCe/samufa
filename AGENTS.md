# AGENTS.md — çalışma düzeni

Bu repoda iki rol var:
- **Direktör (Claude):** plan yazar, görev kartı hazırlar, PR'ları inceler, testler geçince birleştirir.
- **Uygulayıcı (Cursor ajanları):** yalnızca kendilerine verilen görev kartını yapar, PR açar.

## Kurallar
1. Görev kartında yazmayanı yapma. Mimari karar gerekiyorsa dur, PR açıklamasına soru olarak yaz.
2. Bir PR = bir görev. Küçük tut (mümkünse < 300 satır değişiklik).
3. `main`'e doğrudan push yok. Dal adı: `cursor/<kisa-gorev-adi>`.
4. Sır, anahtar, token, `.env` asla commit edilmez.
5. Görev bitmeden tip kontrolü, lint ve testler yerelde geçmeli (CI kurulunca zorunlu).
6. Yeni bir bağımlılık eklemeden önce görev kartında izin olmalı.
7. Kod okunabilir ve küçük dosyalı olsun; bir özellik kendi klasöründe yaşar (bkz. docs/architecture-proposal.md).
8. PR açıklaması: ne yaptın, neyi yapmadın, doğrulama adımları, açık sorular.

## Ucuz model için yazım kuralı
Görev kartları dar ve açık yazılır: hedef dosyalar, kabul ölçütleri, yapılmayacaklar. Tahmin gerektiren iş ajana bırakılmaz.
