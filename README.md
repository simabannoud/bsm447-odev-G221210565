# Japon Sofrası

BSM447 Mobil Uygulama Geliştirme — Dönem Ödevi

**GitHub deposu (public):** https://github.com/simabannoud/bsm447-odev-G221210565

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

APK Android telefona kuruldu. 15 Aralık cihaz görüntülerinde Liste, tarif ayrıntıları ve bir kayıt içeren Kaydedilenler ekranı görüldü. Ekran kaydında Sushi araması, kaydetme ve kaldırma işlemleri de gösterildi. Videolar denendi; aşağıdaki dış kaynak notu geçerlidir. 15 Aralık son cihaz kontrolünde uygulama kapatılıp açıldıktan sonra kayıtların korunması ve kaldırılan kaydın tekrar görünmemesi kullanıcı tarafından doğrulandı. Diğer kontroller için:

1. Listeyi açın; arama, Temizle, Detay ve geri dönüşü deneyin.
2. İki tarif kaydedin, Kaydedilenler'de sayıyı ve kartları kontrol edin.
3. Uygulamayı kapatıp yeniden açın; kayıtlar dönmelidir. Birini kaldırıp yeniden açın; kaldırılan dönmemelidir.
4. Video bağlantısını deneyin. Ağ hatası durumunda Liste/Detay hata mesajı ve Tekrar dene düğmesini kontrol edin. Ağ ve Metro bağlantısını yeniden kurmak gerekebilir.
5. Depolama okuma/yazma hataları doğrulama kopyasında taklit edilmiştir; telefonda kayıtları bozarak test etmeyin.

## Ekran görüntüleri

15 Aralık 2026, Android telefona kurulmuş APK'dan alınan gerçek ekran görüntüleri:

### Liste

<img src="docs/screenshots/liste.png" alt="Japon tarifleri listesi ve arama" width="280" />

### Detay

<img src="docs/screenshots/detay.png" alt="Tarif detayları, malzemeler ve kayıttan kaldırma düğmesi" width="280" />

### Kaydedilenler

<img src="docs/screenshots/kaydedilenler.png" alt="Kaydedilmiş bir tarifin gösterildiği ekran" width="280" />

## APK

14 Aralık'ta `mobile/eas.json` içine `preview` profili eklendi. Profil `distribution: internal`, `developmentClient: false` ve `android.buildType: apk` kullanır. Uygulamanın özel simgesi `mobile/assets/japon-sofrasi-icon.png` dosyasındadır (1024×1024 PNG). Android paket kimliği `com.simabannoud.japonsofrasi`, sürüm kodu 1'dir. Varsayılan şablon adaptiveIcon ayarı kaldırıldı; Android kendi özel `icon` dosyasını kullanır.

Hazırlık kopyasında Expo app config okuması, EAS preview şema kontrolü ve 1024×1024 PNG dosya kontrolü başarılı oldu. `expo-doctor` 20/20 kontrolü geçti. Bu kontroller bulut derlemesi veya APK cihaz testi değildir.

**EAS preview derlemesi tamamlandı ve APK Android telefona kurularak açıldı.** Liste, detay ve kaydedilen bir tarifin görüntüleri yukarıdadır. Uygulama kapatılıp açıldıktan sonra kayıtların korunması ve kaldırmanın kalıcı olması son cihaz kontrolünde kullanıcı tarafından doğrulandı.

[APK indirme / kurulum sayfası](https://expo.dev/accounts/simabannoud22/projects/japon-sofrasi-g221210565/builds/e8017851-bbd5-44c6-85e4-2ffaff9ffa5c)

Bu bağlantı EAS derleme sayfasını açar; sayfadaki indirme düğmesinden APK alınır.

### Preview APK üretme

Tüm EAS komutları depo kökünden değil, **mobile** klasöründen çalıştırılır:

```powershell
cd mobile
npx expo-doctor
npx --yes eas-cli@latest login --browser
npx --yes eas-cli@latest whoami
```

Proje Expo hesabına bağlanmıştır. Mevcut app.json içindeki gerçek `extra.eas.projectId` değerini koruyun. Derleme komutunu çalıştıracak hesabın bu projeye erişimi olmalıdır.

Dosyaları inceleyip gerçek yapılandırma değişikliğini commit/push yaptıktan sonra aynı mobile klasöründe:

```powershell
npx eas-cli@latest build --platform android --profile preview
```

İlk derlemede Android keystore oluşturulması sorulursa EAS'in yönetilen keystore oluşturmasını seçin. Bu işlem uygulama mağazasına yayınlama değildir. Derleme sonunda gösterilen sayfadan APK'yı Android telefona indirin ve kurun. Metro'yu durdurup bilgisayardan bağımsız açıldığını kontrol edin. Expo Go içindeki kayıtlar bağımsız APK'ya aktarılmış varsayılmaz: test için APK içinde yeni iki tarif kaydedin, kapatıp açın, birini kaldırıp tekrar açın.

Mevcut APK bu profil ile oluşturuldu. Uygulama kodu veya yerel yapılandırma değişirse yeni APK derlemesi gerekir; yalnız README ve ekran görüntüsü eklemek için yeniden APK oluşturmak gerekmez.

Başvuru kaynakları: [Expo APK](https://docs.expo.dev/build-reference/apk/), [ilk derleme](https://docs.expo.dev/build/setup/), [app config](https://docs.expo.dev/versions/v58.0.0/config/app/).

## Video bağlantıları hakkında cihaz testi notu

Chicken Karaage için TheMealDB'nin döndürdüğü `strYoutube` bağlantısı cihazdan açıldığında YouTube'da “özel video” uyarısı görüldü. Diğer tariflerin video bağlantıları cihaz denemesinde açıldı. Uygulama API'nin verdiği bağlantıyı `Linking.openURL` ile açar; videonun YouTube üzerindeki erişim durumu dış kaynağa bağlıdır. Bağlantı sabit başka bir videoyla değiştirilmedi.

## Ekran kaydı

[Uygulama ekran kaydını izle / indir (48 saniye)](docs/demo.mp4)

15 Aralık 2026 tarihinde Android telefona kurulmuş APK üzerinden kaydedildi. Liste, küçük/büyük harflerle Sushi araması, tarif ayrıntıları, kaydetme, Kaydedilenler ve kayıttan kaldırma akışı gösterilir. Kayıt, YouTube uygulamasında geçirilen bölüm çıkarılarak 1 dakikanın altına indirildi; uygulama içindeki işlemler normal hızdadır. Video dosyası `docs/demo.mp4` yolundadır.

## Kalan teslim işleri

- [x] Özel uygulama adı: Japon Sofrası
- [x] Canlı API listesi ve ikinci detay isteği (kod)
- [x] Büyük/küçük harfe duyarsız arama (kod)
- [x] 10'ar 10'ar gösterme ve aramada sıfırlama (kod)
- [x] React Navigation Bottom Tabs + Stack ve route.params (kod)
- [x] AsyncStorage ile kaydetme/kaldırma (kod)
- [x] Depolama yükleme/hata/yeniden deneme durumları (kod)
- [x] APK üzerinde Liste, Detay ve kayıtlı tarifin görüntülenmesi
- [x] Kaydetme ve kaldırmanın uygulama kapatılıp açıldıktan sonra kalıcılık kontrolü (15 Aralık, cihaz denemesi)
- [x] Özel uygulama simgesi ve app.json yapılandırması (dosyalar)
- [x] EAS preview APK profili (yapılandırma)
- [x] Simgenin kurulan APK üzerinde kontrolü (ekran kaydının başlangıcı)
- [x] EAS preview APK üretimi, telefonda açılışı ve kurulum bağlantısı
- [x] Üç gerçek ekran görüntüsü
- [x] En fazla 1 dakikalık ekran kaydı ve bağlantısı (48 saniye)
- [ ] En az 10 farklı günde en az 10 anlamlı commit şartının son kontrolü
- [ ] `npx expo-doctor` kontrolü
- [x] `node_modules` ve `.expo` içermeyen `G221210565_BSM447.zip`
- [ ] OBİS'e yükleme ve teslimin doğrulanması

Son teslim: **15 Aralık 2026, 23.59 (Türkiye saati)**. Tarihi değiştirilmiş commit'ler kullanılmaz. `node_modules` ve `.expo` Git'e veya teslim ZIP'ine eklenmez.
