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

Expo projesi `mobile/` klasöründedir. Başlangıç ekranı ve 8 Aralık'ta eklenen Japon yemekleri listesi Android telefonda Expo Go ile çalıştırıldı.

9 Aralık sürümünde eklenenler:

- Liste ve Kaydedilenler, React Navigation Bottom Tab Navigator içinde yer alır.
- Bir yemeğe dokununca kök Native Stack üzerinden Detay açılır. Seçilen kayıt `route.params.meal` ile aktarılır.
- Detay ekranı `lookup.php?i={idMeal}` adresine ikinci isteği yapar; kategori, mutfak, tarif ve ölçülü malzemeleri gösterir.
- `strIngredient1`–`strIngredient20` ve karşılık gelen `strMeasure` alanları bir döngüyle birleştirilir. Boş malzemeler atlanır.
- `strYoutube` doluysa “Videoyu aç” düğmesi `Linking.openURL` kullanır; açılamayan bağlantılarda mesaj gösterilir.
- Liste ve detay aynı `useMeals` hook'unu kullanır. Yükleniyor, boş sonuç, hata, yeniden deneme, 15 saniyelik zaman aşımı ve istek iptali korunur.

10 Aralık sürümünde listeye anlık arama eklendi:

- `TextInput` ile yazılan metin `query` state'inde tutulur.
- `filterMeals`, API'den gelen tarifleri adlarına göre süzer. Büyük/küçük harf farkı ve baştaki/sondaki boşluklar dikkate alınmaz. Türkçe klavyedeki I/İ/ı farkına da tolerans gösterilir.
- Eşleşme yoksa “Sonuç bulunamadı.” yazısı gösterilir; sonuç sayısı güncellenir.
- “Temizle” düğmesi aramayı silip tüm API sonuçlarını geri getirir.
- Arama mevcut veriler üzerinde yapılır; her tuşta yeni API isteği gönderilmez. Orijinal yemek adları ve kayıt kimlikleri değiştirilmez.

**Henüz tamamlanmayanlar:** Kaydedilenler sekmesi şimdilik boş durum ekranıdır. Kaydet/çıkar işlemi ve AsyncStorage ile kalıcı kayıt, 10'ar 10'ar gösterme, özel simge ve teslim bağlantıları sonraki adımlardır. Yeni arama ekranı ve navigasyon telefonda aşağıdaki adımlarla ayrıca denenmelidir.

## Ekranlar ve kalan işler

1. **Liste:** Japon yemeklerinin adı ve fotoğrafı; büyük/küçük harfe duyarsız arama; FlatList ve idMeal anahtarı. Önce 10 sonuç, sonra "Daha fazla" ile 10 sonuç daha.
2. **Detay:** Kategori, mutfak, yapılış tarifi, ölçüleriyle malzemeler ve kaydetme/çıkarma düğmesi. Video bağlantısı varsa "Videoyu aç" düğmesi.
3. **Kaydedilenler:** Kaydedilen tarifler; uygulama yeniden açıldığında AsyncStorage üzerinden geri yükleme.

Liste ve Kaydedilenler alt sekmelerdedir. Detay, Stack Navigator üzerinden bunların üstünde açılır ve seçilen kayıt `route.params.meal` ile alınır. Kaydetme ve kalıcı depolama henüz uygulanmadı.

## Veri kaynağı

TheMealDB liste verileri uygulama çalışırken `fetch` ile alınır; sabit tarif JSON'u projeye eklenmez.

- Japon mutfağı listesi: https://www.themealdb.com/api/json/v1/1/filter.php?a=Japanese
- Tarif ayrıntısı: `https://www.themealdb.com/api/json/v1/1/lookup.php?i={idMeal}`

Liste ekranında ad, görsel ve kimlik alanları kullanılır. Tam tarif ve malzeme ayrıntıları için ikinci istek yapılır. Boş olmayan `strIngredient1`–`strIngredient20` ve karşılık gelen `strMeasure1`–`strMeasure20` alanları döngüyle birleştirilir. `strYoutube` doluysa React Native `Linking.openURL` kullanılır.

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

10 Aralık arama güncellemesi yeni paket gerektirmez. 9 Aralık sürümü çalışıyorsa dosyaları değiştirdikten sonra `mobile` klasöründe `npx expo start` yeterlidir.

Node.js ve npm kurulu olmalıdır. İlk kurulumda veya 9 Aralık sürümüne geçerken depo kökünden:

```powershell
cd mobile
npm ci
npx expo start --clear
```

Bu sürümde aşağıdaki bağımlılıklar eklendi; `package-lock.json` sürümleri sabitler. SDK ile uyumlu yerel paketler Expo CLI ile seçildi.

| Paket | package.json sürümü |
| --- | --- |
| `@react-navigation/native` | `^7.5.3` |
| `@react-navigation/bottom-tabs` | `^7.22.1` |
| `@react-navigation/native-stack` | `^7.21.2` |
| `react-native-screens` | `~4.31.0` |
| `react-native-safe-area-context` | `~5.11.1` |

Sonraki çalıştırmalarda `mobile` klasöründe `npx expo start` yeterlidir. Expo Go üzerinden QR kodu okutun; telefon ve bilgisayar aynı Wi-Fi ağında olmalıdır. Güncelleme öncesi çalışan Metro varsa Ctrl+C ile durdurun. Git komutlarını ayrı terminalde, depo kökünde çalıştırın.

## Aramayı telefonda kontrol etme

1. `chicken` ve `CHICKEN` yazın; sonuçlar aynı olmalıdır. Başına/sonuna boşluk ekleyince de değişmemelidir.
2. `zzzzzz` gibi eşleşmeyen bir metinde “Sonuç bulunamadı.” görünmelidir.
3. “Temizle”ye dokunun: arama kutusu boşalmalı ve tüm API sonuçları dönmelidir.
4. Arama sonucundaki bir yemeğe dokunun: Detay aynı yemeği açmalıdır. Geri dönün: arama metni ve sonuçları korunmalıdır.
5. Listeyi klavye açıkken de kaydırıp bir tarifi açmayı deneyin.

## Telefon üzerinde kontrol

1. Liste açıldığında Japon yemeklerinin adları ve görselleri görünmeli; aşağı kaydırılabilmelidir.
2. Bir yemeğe dokunun: üstte geri düğmesi olan Detay açılmalıdır. Gösterilen ad, dokunduğunuz yemekle aynı olmalıdır.
3. Kategori, mutfak, hazırlama metni ve ölçüleriyle malzemeleri kontrol edin.
4. Geri dönüp farklı bir yemeği açın: yeni yemeğin ayrıntıları gelmelidir.
5. Video bağlantısı olan tarifte “Videoyu aç”a dokunun; video açılmalıdır. Video alanı boşsa düğme görünmez.
6. Geri dönüp Kaydedilenler sekmesine geçin: boş durum mesajı görünür. Liste sekmesine dönün.
7. Bağlantı hatası oluşursa “Tekrar dene”yi kullanın. Metro ile telefonun bağlantısı da kesildiyse önce bağlantıyı yeniden kurup QR kodu okutun.

API'nin döndürdüğü tarif sayısı değişebilir. Sayıyı artırmak için başka mutfak eklenmez ve tarifler çoğaltılmaz. 10'ar 10'ar gösterme henüz eklenmedi.

`node_modules` ve `.expo` Git'e ve teslim ZIP'ine eklenmez.

## Dosya düzeni

| Dosya | Görevi |
| --- | --- |
| `mobile/App.js` | Kök Stack ve iki alt sekme |
| `mobile/src/screens/MealListScreen.js` | Japon yemekleri listesi, arama, detay parametresi |
| `mobile/src/screens/MealDetailScreen.js` | İkinci istek, ayrıntılar ve video düğmesi |
| `mobile/src/screens/SavedMealsScreen.js` | Kaydedilenler sekmesinin boş durumu |
| `mobile/src/hooks/useMeals.js` | Ortak veri isteği ve yükleme/hata durumu |
| `mobile/src/mealUtils.js` | Ölçülü malzeme döngüsü ve arama filtresi |
| `mobile/src/ui.js` | Ortak kartlar, durum görünümü ve stiller |

## Teslim kontrolü

- [ ] Expo projesi ve özel uygulama adı/simgesi
- [x] API'den çalışma anında Japon tariflerinin alınması (liste kodu)
- [x] 8 Aralık liste ekranının telefonda kontrol edilmesi
- [ ] 9 Aralık navigasyon ve detay ekranlarının telefonda kontrol edilmesi
- [x] Büyük/küçük harfe duyarsız arama (kod)
- [ ] 10 Aralık arama ekranının telefonda kontrol edilmesi
- [ ] 10'ar 10'ar gösterme
- [x] Bottom Tab + Stack navigasyonu (kod)
- [x] İkinci API isteği, malzeme döngüsü ve video bağlantısı (kod)
- [ ] AsyncStorage ile kalıcı kaydedilenler
- [ ] En az 10 farklı günde en az 10 anlamlı commit
- [ ] Üç gerçek ekran görüntüsü
- [ ] Çalışan APK bağlantısı
- [ ] En fazla 1 dakikalık ekran kaydı bağlantısı
- [ ] `npx expo-doctor` kontrolü
- [ ] `node_modules` ve `.expo` içermeyen `G221210565_BSM447.zip`

Son teslim: 15 Aralık 2026, 23.59 (Türkiye saati), OBİS.
