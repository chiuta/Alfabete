# Alfabete

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.4.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı · **Çevrimdışı:** tam (ağ isteği yok)

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Alfabete, alfabeler ve kodlar için çevrimdışı çalışan bir uygulamadır: her kod için görsel bir başvuru, çift yönlü bir dönüştürücü, yanıt denetimli bir alıştırma bölümü ve yazdırılabilir bir sayfa sunar. Şunları kapsar: Mors (WPM/Farnsworth ayarlı ses, ışık, titreşim, Koch, kulak eğitimi, ritim), Latin 1. derece Braille (Unicode, BRF, SVG, Perkins tarzı yazım), fonetik alfabeler (ITU/NATO, Rumence, DIN 5009, Fransızca), semafor, pigpen, Baudot/ITA2, ASCII/ikili/onaltılı/sekizli/Base64/URL/Unicode kaçış dizileri, adımları açıklanmış ve sıklık çözümlemeli klasik şifreler, günlük meydan okuma ve aralıklı tekrar kartları (SM-2). Eter (Mors/Koch) ve Atingere (Braille) uygulamalarını tamamlar.

![screenshot](screenshot.en.png)

**Canlı uygulama:** https://chiuta.github.io/apps/Alfabete/

## 2.0.0 ile gelen yenilik: Çevirmen

"Çevirmen" paneli tek bir iletiyi canlı olarak Mors'a, Braille'e, semafora, Baudot'ya, (seçiminize göre) bir fonetik alfabeye ve pigpen'e dönüştürür; SVG şekilleri, koda göre veya tüm kodlar için kopyalama, sesli ve yanıp sönen ışıklı Mors oynatma ve bir **yazdırılabilir ileti sayfası** (tüm kodlar, yerel olarak üretilir) sunar. Bir kodda karşılığı olmayan karakterler kod başına bildirilir.

## Nasıl kullanılır

Üst çubuktan bir panel, ardından bir alt sekme seçin: Başvuru, Dönüştürücü, alıştırma, Yazdırılabilir sayfa. Dönüştürücülerde her iki alana da yazabilirsiniz, diğeri güncellenir. Mors için sesi, ışığı veya titreşimi (tarayıcının izin verdiği yerlerde) oynatabilir ve WAV dışa aktarabilirsiniz. Braille için BRF veya SVG indirebilirsiniz. "Günlük meydan okuma" tarihten belirlenimci biçimde üretilir. Dil (ro, en, fr, it, es, pt, hu, de) ve tema (otomatik/açık/koyu) üst bilgiden değiştirilir; girdiğiniz metin korunur.

## Ne YAPMAZ ve sınırlar

- Braille: **1. derece** (harf harf) artı **kısmi bir 2. derece, yalnızca İngilizce** (tam sözcük işaretleri; 2.2.0'dan beri, isteğe bağlı) — tam UEB 2. derece değildir ve diğer diller için kullanılamaz (ayrıntılar 2.2.0 bölümünde). Rumen harfleri (ă â î ș ț) resmî bir kaynakla denetlenmemiştir: seçilebilir profiller sunulur (çalışma, temel harfe indirgeme, özel) ve bu şekilde etiketlenir. Noktalama dilden dile değişir.
- Rumen fonetik alfabesi, Mors'ta aksanlı harfler ve ulusal varyantlar standartlaştırılmamıştır; "resmî olmayan"/"varyant" olarak işaretlenmiştir. ITU/NATO olanlar ve ITU-R M.1677-1 işaretleri standart olanlardır.
- Parmakla hecelemeli (fingerspelling): **şekil yok** (yaklaşık eller çizmiyoruz); yalnızca kısa açıklamalar ve resmî kaynaklara bir yönlendirme. ASL açıklamaları ve prosign'lerin anlamı ro/en dilleri dışında İngilizce görünür.
- Semafor: tablo herkese açık bir kaynakla çapraz denetlendi, ancak resmî bir kaynakla denetlenmeyi hak ediyor; rakamlar ve iptal işaretleri çizilmemiştir.
- Klasik şifreler öğreticidir ve **hiçbir güvenlik sağlamaz**. Sezar/Vigenère saldırısı yeterince uzun metinlerde, İngilizce olarak veya özel sıklıklarla çalışır.
- Titreşim, Vibration API'ye bağlıdır (iOS/masaüstünde yoktur); hızlı yanıp sönen ışık ışığa duyarlı kişileri etkileyebilir.

## Gizlilik

Yerel olarak çalışır ve hiçbir yere hiçbir şey göndermez. Tek veriler (ayarlar, istatistikler, kartlar, taslaklar) localStorage içinde `fff.alfabete.` önekiyle saklanır.

## Biçimler

Veri dışa/içe aktarma: `.fff.json` (`fff-bundle` biçimi, şema 1). Çıktılar: WAV (Mors), BRF ve SVG (Braille), yazdırılabilir sayfalar (yazdır/PDF).

## Teknik

Tek bir `index.html` dosyası, satır içi JS ve CSS, hash'li katı CSP, harici kaynak yok. Testler: `node tests/test.mjs` (Playwright; 44 test: bilinen vektörler, her kod için gidiş-dönüş, işlenmiş ses/yanıp sönme üzerinde hesaplanan ve ölçülen Mors süreleri, her iki temada axe 0, 360 ve 1280 px'te yerleşim).

## Üçüncü taraflar

Hiçbir üçüncü taraf kodu kullanmaz.

## Çeviriler

Rumence ve İngilizce elle yazılmıştır; Fransızca, İtalyanca, İspanyolca, Portekizce, Macarca ve Almanca makine çevirisidir, ana dili konuşanlarca doğrulanmamıştır.

## Lisans

MIT — deponun kökündeki `LICENSE` dosyasına bakın.

## 2.1.0'daki yenilikler ve uygulanmayanlar (2026-10-27)

- Her alıştırmada (Mors, Braille, fonetik, semafor, pigpen, Baudot, ASCII/ikili, şifreler) **süreli tur (60 sn)**: düğme 60 sn'lik bir geri sayım başlatır, her yanıttan sonra kendiliğinden sonraki soruya geçer ve sonunda kaç yanıtın doğru olduğunu ve **en iyi sonucunuzu** gösterir (yerel olarak `stats` içinde saklanır, yeni depolama anahtarı yoktur). Metinler 8 dilin hepsinde vardır (fr/it/es/pt/hu/de makine çevirisidir).
- **Mors sesi**: zaten vardı (WPM/Farnsworth ayarlı ses, ışık, titreşim, WAV dışa aktarma) — değişmedi.
- **Braille 2. derece** (kısaltmalar): **tam 2. derece planlı kalıyor, uygulanmadı** (2.2.0 yalnızca kısmi bir İngilizce sözcük işaretleri kipi ekler, aşağıya bakın). Başka yerlerde, "sınırlar" altında belirtildiği gibi yalnızca 1. derece kalır; kısaltmalar dile ve koda bağlıdır (örn. İngilizce için UEB) ve doğrulanmış resmî bir kaynak olmadan eklenemez; hiçbir tablo hafızadan girilmedi.
- Klasik şifreler hakkındaki uyarı (öğretici, **güvenlik yok**) değişmedi.

## 2.2.0: kısmi İngilizce Braille 2. derece (2026-10-27)

- **Kısmi 2. derece, yalnızca İngilizce** (Braille → Dönüştürücü'de onay kutusu): yalnızca **tam sözcük işaretleri** — 23 alfabetik sözcük işareti (but, can, do, every, from, go, have, just, knowledge, like, more, not, people, quite, rather, so, that, us, very, will, it, you, as; hücre, harfin hücresidir) ve tam sözcük olarak beş güçlü kısaltma (and ⠯, for ⠿, of ⠷, the ⠮, with ⠾). Kaynaklar: NFB Braille kursu, ders 4 (§4.2–4.3, nokta numaralarıyla) ve Paths to Literacy, ders 5 (alfabetik sözcük işaretleri listesi). Kesme işareti, tire, eğik çizgi veya rakamla temas eden sözcükler kısaltılmadan bırakılır (kaynakların bu durumlara ilişkin kuralları tam olarak doğrulanmadı). Büyük harfler olağan göstergeleri kullanır. Kodçözme 1. derece olarak kalır.
- **Bu, tam UEB 2. derece DEĞİLDİR**: grup işaretleri (ch, sh, th, ing…), kısa biçimler, alt işaretler, "the/and/for…" sözcüklerinin sözcük parçası olarak kullanımı veya birleşik sözcüklere ilişkin kurallar yoktur. **Rumence için değildir.** Bir Braille transkripsiyoncusu tarafından gözden geçirilmedi.
- Testler: `tests/braille-g2.test.mjs` (28 işaret vektörünün tamamı dahil 48 denetim).
- Zaten mevcut (değişmedi): süreli 60 sn tur, Mors sesi.

## Geçmiş

- 1.0.0 — 2026-10-14: ilk sürüm
- 1.0.1 — 2026-10-19: panel yalnızca adresin ilk "&" işaretinden önceki kısmından seçilir (#panel&from=…); böylece ETER/INDICATIV'den gelen bağlantılar doğru paneli açar.
- 2.1.0 — 2026-10-27 (önceki: 1.0.1): alıştırmalarda 60 sn'lik süreli tur; Braille 2. derece planlı kalıyor.
- 2.2.0 — 2026-10-27 (önceki: 2.1.0): kısmi İngilizce Braille 2. derece (yalnızca sözcük işaretleri).
