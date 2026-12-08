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

Expo projesi `mobile/` klasöründe oluşturuldu. Başlangıç ekranı Android telefonda Expo Go ile çalıştırıldı.

8 Aralık sürümünde Japon tariflerini çalışma anında API'den alan liste ekranı eklendi:

- `useEffect` içinde `fetch` ile Japon mutfağı verileri istenir.
- `FlatList`, yemek adlarını (`strMeal`) ve fotoğraflarını (`strMealThumb`) gösterir.
- Her kaydın anahtarı `idMeal` alanıdır.
- Yükleniyor, boş sonuç ve hata durumları gösterilir. Hata durumunda “Tekrar dene” ile yeniden istek yapılır.
- İstek 15 saniyede tamamlanmazsa zaman aşımı mesajı gösterilir. Ekran kapanınca istek iptal edilir.

Bu sürümün liste ekranı telefonda aşağıdaki kontrol adımlarıyla denenmelidir. Arama, Detay/Kaydedilenler ekranları, navigasyon, kalıcı kayıt ve 10'ar 10'ar gösterme sonraki geliştirme adımlarıdır.

## Planlanan ekranlar

1. **Liste:** Japon yemeklerinin adı ve fotoğrafı; büyük/küçük harfe duyarsız arama; FlatList ve idMeal anahtarı. Önce 10 sonuç, sonra "Daha fazla" ile 10 sonuç daha.
2. **Detay:** Kategori, mutfak, yapılış tarifi, ölçüleriyle malzemeler ve kaydetme/çıkarma düğmesi. Video bağlantısı varsa "Videoyu aç" düğmesi.
3. **Kaydedilenler:** Kaydedilen tarifler; uygulama yeniden açıldığında AsyncStorage üzerinden geri yükleme.

Liste ve Kaydedilenler ekranları Bottom Tab Navigator içinde yer alacak. Detay, Stack Navigator üzerinden açılacak ve seçilen kayıt route.params ile aktarılacak.

## Veri kaynağı

TheMealDB liste verileri uygulama çalışırken `fetch` ile alınır; sabit tarif JSON'u projeye eklenmez.

- Japon mutfağı listesi: https://www.themealdb.com/api/json/v1/1/filter.php?a=Japanese
- Tarif ayrıntısı: `https://www.themealdb.com/api/json/v1/1/lookup.php?i={idMeal}`

Liste ekranında ad, görsel ve kimlik alanları kullanılır. Tam tarif ve malzeme ayrıntıları için ikinci istek yapılacak. Boş olmayan `strIngredient1`–`strIngredient20` ve `strMeasure1`–`strMeasure20` alanları döngüyle birleştirilerek malzeme listesi oluşturulacak. `strYoutube` doluysa React Native `Linking.openURL` kullanılacak.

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

Node.js ve npm kurulu olmalıdır. İlk kurulumda depo kökünden:

```powershell
cd mobile
npm ci
npx expo start
```

Bağımlılıklar zaten kuruluysa `mobile` klasöründe `npx expo start` yeterlidir. Expo Go üzerinden QR kodu okutun; telefon ve bilgisayar aynı Wi-Fi ağında olmalıdır. Metro çalışırken Git komutlarını ayrı bir terminalde, depo kökünde çalıştırın.

## Liste ekranını kontrol etme

1. İnternet açıkken uygulamayı açın: yemek adları ve görselleri listelenmeli; liste aşağı kaydırılabilmelidir.
2. Telefonun internetini kapatıp uygulamayı yeniden yükleyin: hata mesajı ve “Tekrar dene” düğmesi görünmelidir. Zayıf bağlantıda zaman aşımı en fazla 15 saniye bekler.
3. İnterneti yeniden açıp “Tekrar dene”ye dokunun: tarifler tekrar gelmelidir.
4. İnternet kesildiğinde Metro bağlantısı da kesilirse bağlantıyı yeniden kurup QR kodu tekrar okutun.

API'nin döndürdüğü tarif sayısı değişebilir. Sayıyı artırmak için başka mutfak eklenmez ve tarifler çoğaltılmaz. 10'ar 10'ar gösterme henüz eklenmedi.

Bu değişiklik yeni bir bağımlılık gerektirmez. `node_modules` ve `.expo` Git'e ve teslim ZIP'ine eklenmez.

## Teslim kontrolü

- [ ] Expo projesi ve özel uygulama adı/simgesi
- [x] API'den çalışma anında Japon tariflerinin alınması (liste kodu)
- [ ] Güncel liste ekranının telefonda kontrol edilmesi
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
