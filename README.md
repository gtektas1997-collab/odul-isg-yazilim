# Ödül İSG Yazılım • 0.1.0
Tarayıcıda çalışan, tek kullanıcılı Türkçe İSG kayıt prototipi. ZIP dosyasını tamamen çıkarın ve index.html dosyasını Safari’de açın. jszip.min.js aynı klasörde kalmalıdır. Sunucu gerekmez.

## İlk deneme
1. Risk analizi sekmesinde örnek kayıt açın. Olasılık 4, şiddet 5 seçildiğinde puan 20 olur.
2. Tabloyu sağa kaydırıp DÖF oluştur seçeneğiyle taslağı kontrol edin. DÖF ayrı kaydedilir. Sonraki değişiklikler eşitlenmez.
3. Kurul kararlarını ve eğitim, sağlık belgesi, KKD, ekipman kayıtlarını diğer sekmelerde tutun. Termin tarihini kendiniz girin. Gecikme sayacı tamamlanmayan ve termini geçmiş kayıtları sayar.
4. Word ve Excel görünür satırları aktarır. PDF için Yazdır / PDF ardından macOS PDF menüsünden PDF Olarak Kaydet seçin.
5. JSON yedeği tüm sekmeleri içerir. Birleştirme mevcut kayıtları değiştirmez. Aynı kimlikli kayıtlar atlanır.

## Sınırlar
Yalnızca örnek verilerle değerlendirin. Veriler ve yedekler şifresizdir. Kimlik veya sağlık verisi girmeyin. Kullanıcı yetkilendirmesi, denetim izi, sunucu yedeği ve bildirim yoktur. Dosya konumu veya tarayıcı değişirse kayıtlar görünmeyebilir. Çıktılar uzman incelemesi gerektiren taslaklardır. Risk puanı otomatik uygunluk kararı vermez.

## Geliştirme
Uygulama kaynağı index.html içindedir. macOS üzerinde Node.js ile node test.cjs komutu sentetik kayıtları sınar ve geçici klasöre örnek Office çıktıları yazar. Katkılar için yalnızca yapay verilerle hata örneği ve beklenen sonucu paylaşın.
MIT lisansı. JSZip 3.10.1 kendi lisansı ile dağıtılır.
