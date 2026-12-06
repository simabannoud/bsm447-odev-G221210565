# Japon Sofrası

BSM447 Mobil Uygulama Geliştirme — Dönem Ödevi

## Öğrenci ve ödev bilgileri

| Alan | Bilgi |
| --- | --- |
| Ad soyad | Sima Bannoud |
| Öğrenci numarası | G221210565 |
| Konu | K01 — Dünya Mutfakları |
| Varyant | d — Japon mutfağı |
| Ek kural | 6 — 10'ar 10'ar gösterme |
| Hedef teknoloji | React Native + Expo |
| Planlanan kalıcı veri yöntemi | AsyncStorage |

## Projenin amacı

Japon mutfağına ait tarifleri listeleyen, tarif ayrıntılarını gösteren ve seçilen tarifleri cihazda saklayan bir mobil uygulama hazırlamak.

## Mevcut durum

Bu ilk commit ile proje bilgileri, uygulama kapsamı ve Git hariç tutma kuralları eklendi. Expo kurulumu ve uygulama özellikleri henüz tamamlanmadı. Aşağıdaki özellikler geliştirme planıdır.

## Planlanan ekranlar

1. **Liste:** Japon yemeklerinin adı ve fotoğrafı; büyük/küçük harfe duyarsız arama; FlatList ve idMeal anahtarı. Önce 10 sonuç, sonra "Daha fazla" ile 10 sonuç daha.
2. **Detay:** Kategori, mutfak, yapılış tarifi, ölçüleriyle malzemeler ve kaydetme/çıkarma düğmesi. Video bağlantısı varsa "Videoyu aç" düğmesi.
3. **Kaydedilenler:** Kaydedilen tarifler; uygulama yeniden açıldığında AsyncStorage üzerinden geri yükleme.

Liste ve Kaydedilenler ekranları Bottom Tab Navigator içinde yer alacak. Detay, Stack Navigator üzerinden açılacak ve seçilen kayıt route.params ile aktarılacak.

## Veri kaynağı

TheMealDB verileri uygulama çalışırken fetch ile alınacak; sabit tarif JSON'u projeye eklenmeyecek.

- Japon mutfağı listesi: https://www.themealdb.com/api/json/v1/1/filter.php?a=Japanese
- Tarif ayrıntısı: `https://www.themealdb.com/api/json/v1/1/lookup.php?i={idMeal}`

Liste isteği yalnızca ad, görsel ve kimlik döndürür. Ayrıntılar için ikinci istek yapılacak. Boş olmayan `strIngredient1`–`strIngredient20` ve `strMeasure1`–`strMeasure20` alanları döngüyle birleştirilerek malzeme listesi oluşturulacak. `strYoutube` doluysa React Native `Linking.openURL` kullanılacak.

## Kalıcı veri

Yöntem: AsyncStorage (henüz uygulanmadı). Kaydedilen tariflerin kimlik ve görüntüleme bilgileri cihazda JSON olarak saklanacak. Ekleme ve çıkarma işlemleri kalıcı veriyi güncelleyecek.

## Ekran görüntüleri

Uygulama tamamlandığında gerçek ekran görüntüleri bu bölüme eklenecek.

- Liste ekranı: Henüz eklenmedi.
- Detay ekranı: Henüz eklenmedi.
- Kaydedilenler ekranı: Henüz eklenmedi.

## APK

Henüz üretilmedi. Android preview APK bağlantısı derleme tamamlandıktan sonra eklenecek.

## Ekran kaydı

Henüz eklenmedi. Üç ekranı gösteren en fazla 1 dakikalık ekran kaydı bağlantısı buraya eklenecek.

## Kurulum

Expo projesi henüz kurulmadı. Kurulum ve çalıştırma adımları Expo kurulumu ile birlikte eklenecek.

## Teslim kontrolü

- [ ] Expo projesi ve özel uygulama adı/simgesi
- [ ] API'den çalışma anında Japon tariflerinin alınması
- [ ] Arama ve 10'ar 10'ar gösterme
- [ ] Bottom Tab + Stack navigasyonu
- [ ] İkinci API isteği, malzeme döngüsü ve video bağlantısı
- [ ] AsyncStorage ile kalıcı kaydedilenler
- [ ] En az 10 farklı günde en az 10 anlamlı commit
- [ ] Üç gerçek ekran görüntüsü
- [ ] Çalışan APK bağlantısı
- [ ] En fazla 1 dakikalık ekran kaydı bağlantısı
- [ ] `npx expo-doctor` kontrolü
- [ ] `node_modules` ve `.expo` içermeyen `G221210565_BSM447.zip`

Son teslim: 15 Aralık 2026, 23.59 (Türkiye saati), OBİS.
