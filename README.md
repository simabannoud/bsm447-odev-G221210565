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
| Teknoloji | React Native + Expo |
| Kalıcı veri yöntemi | AsyncStorage |

Japon mutfağına ait tarifleri listeleyen, ayrıntılarını gösteren ve seçilen tarifleri cihazda saklayan mobil uygulama.

## Uygulanan özellikler

- **Liste:** Çalışma anında `fetch` / `useEffect` ile Japon tarifleri alınır. `FlatList`, `idMeal` anahtarıyla ad ve fotoğrafları gösterir.
- **Arama:** Ad içinde büyük/küçük harfe duyarsız eşleşme aranır. Baş/son boşlukları ve Türkçe I/İ/ı farkları dikkate alınır. “Temizle” aramayı kaldırır; bulunamayan sonuç için mesaj gösterilir. Her tuşta yeni API isteği yapılmaz.
- **Ek kural 6:** Arama ile süzülen sonuçların önce ilk 10'u gösterilir. “Daha fazla” sınırı 10 artırır. Arama değişince veya temizlenince sınır 10'a döner. Ek sonuç yoksa düğme gizlenir. API 10'dan az kayıt döndürürse tarifler çoğaltılmaz ve başka mutfak eklenmez.
- **Navigasyon:** React Navigation Bottom Tabs içinde Liste ve Kaydedilenler bulunur. Root Native Stack'teki Detay ekranına seçilen kayıt `route.params.meal` ile aktarılır.
- **Detay:** İkinci API isteğiyle kategori, mutfak, yapılış ve malzemeler alınır. `strIngredient1..20` / `strMeasure1..20` döngüyle birleştirilir; boş malzemeler atlanır. `strYoutube` varsa “Videoyu aç” ile `Linking.openURL` kullanılır.
- **Kaydedilenler:** Detaydan “Kaydet” / “Kaydedilenlerden kaldır” ile kayıtlar değiştirilir. Kaydedilenler sekmesindeki karta dokununca Detay açılır.
- **İstek durumları:** Yükleme göstergesi, boş sonuç, bağlantı hatası, tekrar deneme, 15 saniyelik API zaman aşımı ve istek iptali vardır.

## Kalıcı veri yöntemi

`@react-native-async-storage/async-storage` 2.2.0 kullanılır. Tarif kayıtları cihazda `@japon-sofrasi/saved-meals` anahtarında JSON olarak saklanır. Uygulama açıldığında okunur; ekleme ve kaldırma işlemleri bu veriyi günceller. Aynı `idMeal` tekrar eklenmez.

13 Aralık iyileştirmesi:

- İlk okuma tamamlanmadan kaydetme yapılamaz; devre dışı düğme görsel olarak da belirtilir.
- Okuma hatası “yükleniyor” olarak kalmaz. Kaydedilenler ve Detay ekranında hata ve yeniden deneme düğmesi gösterilir.
- Okunamayan veya geçersiz kayıtlar sessizce boş listeyle değiştirilmez. Yeniden deneme mevcut veriyi tekrar okur; veri silme işlemi yapılmaz.
- Yazma başarısızsa ekranda kayıt varmış gibi gösterilmez; önceki liste korunur ve uyarı gösterilir.
- Hızlı tekrar dokunuşları sırasında eşzamanlı yazma engellenir.

Kaydedilen tarif bilgileri yereldir; Liste ve yeni detay istekleri internet gerektirir. Fotoğraflar URL ile gösterilir; çevrimdışı fotoğraf önbelleği garantisi yoktur.

## Veri kaynağı

- Liste: https://www.themealdb.com/api/json/v1/1/filter.php?a=Japanese
- Detay: `https://www.themealdb.com/api/json/v1/1/lookup.php?i={idMeal}`

Sabit tarif JSON'u uygulamaya eklenmez. API'nin döndürdüğü tarif sayısı değişebilir.

## Kurulum ve çalıştırma

Depo kökünden ilk kurulum:

```powershell
cd mobile
npm ci
npx expo start --clear
```

13 ve 14 Aralık değişiklikleri yeni uygulama bağımlılığı gerektirmez. Önceki sürüm çalışıyorsa dosyaları kopyaladıktan sonra `mobile` içinde `npx expo start --clear` yeterlidir.

Expo Go'da QR kodu okutun. Telefon ve bilgisayar aynı Wi-Fi ağına bağlı olmalıdır. Çalışan Metro'yu güncellemeden önce Ctrl+C ile durdurun; Git komutlarını ayrı terminalde depo kökünden çalıştırın.

## Kontrol durumu

13 Aralık kodu için ayrı doğrulama kopyasında ESLint / Hooks kuralları ve TypeScript `checkJs` ile tip kontrolü yapıldı. Depolama taklidiyle React testlerinde ilk okuma tamamlanmadan yazmanın engellenmesi, kaydetme/kaldırma ve yeniden açılış, başarısız yazma, hızlı dokunuş, geçersiz veriyi koruma ve tekrar okuma senaryoları kontrol edildi. Bu kontroller gerçek Android cihaz testinin yerine geçmez.

Bu sürümün telefonda doğrulanması hâlâ gereklidir:

1. Listeyi açın; arama, Temizle, Detay ve geri dönüşü deneyin.
2. İki tarif kaydedin, Kaydedilenler'de sayıyı ve kartları kontrol edin.
3. Uygulamayı kapatıp yeniden açın; kayıtlar dönmelidir. Birini kaldırıp yeniden açın; kaldırılan dönmemelidir.
4. Video bağlantısını deneyin. Ağ hatası durumunda Liste/Detay hata mesajı ve Tekrar dene düğmesini kontrol edin. Ağ ve Metro bağlantısını yeniden kurmak gerekebilir.
5. Depolama okuma/yazma hataları doğrulama kopyasında taklit edilmiştir; telefonda kayıtları bozarak test etmeyin.

## Ekran görüntüleri

Gerçek cihazdan çekilecek üç görüntü henüz eklenmedi:

- Liste
- Detay
- Kaydedilenler

## APK

14 Aralık'ta `mobile/eas.json` içine `preview` profili eklendi. Profil `distribution: internal`, `developmentClient: false` ve `android.buildType: apk` kullanır. Uygulamanın özel simgesi `mobile/assets/japon-sofrasi-icon.png` dosyasındadır (1024×1024 PNG). Android paket kimliği `com.simabannoud.japonsofrasi`, sürüm kodu 1'dir. Varsayılan şablon adaptiveIcon ayarı kaldırıldı; Android kendi özel `icon` dosyasını kullanır.

Hazırlık kopyasında Expo app config okuması, EAS preview şema kontrolü ve 1024×1024 PNG dosya kontrolü başarılı oldu. `expo-doctor` 20/20 kontrolü geçti. Bu kontroller bulut derlemesi veya APK cihaz testi değildir.

**APK henüz üretilmedi / telefonda doğrulanmadı.** Gerçek indirme bağlantısı derleme ve cihaz testi tamamlandıktan sonra buraya eklenecek. Expo hesabı veya EAS proje kimliği bu dosyalarda uydurulmaz; `eas init` oturum açan hesaba gerçek projeyi bağlar.

### Preview APK üretme

Tüm EAS komutları depo kökünden değil, **mobile** klasöründen çalıştırılır:

```powershell
cd mobile
npx expo-doctor
npx eas-cli@latest login
npx eas-cli@latest init
```

İlk kullanımda Expo hesabınızla giriş yapın; hesabınız yoksa https://expo.dev/signup üzerinden oluşturun. `init` sırasında `japon-sofrasi-g221210565` projesini hesabınızda oluşturun veya doğru mevcut projeyi seçin. Komutun eklediği gerçek `extra.eas.projectId` değerini koruyun; bundan sonra eski app.json kopyasını yeniden yapıştırmayın.

Dosyaları inceleyip gerçek yapılandırma değişikliğini commit/push yaptıktan sonra aynı mobile klasöründe:

```powershell
npx eas-cli@latest build --platform android --profile preview
```

İlk derlemede Android keystore oluşturulması sorulursa EAS'in yönetilen keystore oluşturmasını seçin. Bu işlem uygulama mağazasına yayınlama değildir. Derleme sonunda gösterilen sayfadan APK'yı Android telefona indirin ve kurun. Metro'yu durdurup bilgisayardan bağımsız açıldığını kontrol edin. Expo Go içindeki kayıtlar bağımsız APK'ya aktarılmış varsayılmaz: test için APK içinde yeni iki tarif kaydedin, kapatıp açın, birini kaldırıp tekrar açın.

Bu dosyalar yalnızca derleme hazırlığıdır; bulut derlemesi, imzalama, APK kurulumu ve cihaz testi henüz gerçekleştirilmedi.

Başvuru kaynakları: [Expo APK](https://docs.expo.dev/build-reference/apk/), [ilk derleme](https://docs.expo.dev/build/setup/), [app config](https://docs.expo.dev/versions/v58.0.0/config/app/).

## Ekran kaydı

Henüz eklenmedi. Liste, Detay ve Kaydedilenler'i gösteren en fazla 1 dakikalık kayıt bağlantısı eklenecek.

## Kalan teslim işleri

- [x] Özel uygulama adı: Japon Sofrası
- [x] Canlı API listesi ve ikinci detay isteği (kod)
- [x] Büyük/küçük harfe duyarsız arama (kod)
- [x] 10'ar 10'ar gösterme ve aramada sıfırlama (kod)
- [x] React Navigation Bottom Tabs + Stack ve route.params (kod)
- [x] AsyncStorage ile kaydetme/kaldırma (kod)
- [x] Depolama yükleme/hata/yeniden deneme durumları (kod)
- [ ] 13 Aralık sürümünün telefonda son kontrolü
- [x] Özel uygulama simgesi ve app.json yapılandırması (dosyalar)
- [x] EAS preview APK profili (yapılandırma)
- [ ] Simgenin kurulan APK üzerinde kontrolü
- [ ] Çalışan EAS preview APK ve bağlantısı
- [ ] Üç gerçek ekran görüntüsü
- [ ] En fazla 1 dakikalık ekran kaydı ve bağlantısı
- [ ] En az 10 farklı günde en az 10 anlamlı commit şartının son kontrolü
- [ ] `npx expo-doctor` kontrolü
- [ ] `node_modules` ve `.expo` içermeyen `G221210565_BSM447.zip`
- [ ] OBİS'e yükleme ve teslimin doğrulanması

Son teslim: **15 Aralık 2026, 23.59 (Türkiye saati)**. Tarihi değiştirilmiş commit'ler kullanılmaz. `node_modules` ve `.expo` Git'e veya teslim ZIP'ine eklenmez.
