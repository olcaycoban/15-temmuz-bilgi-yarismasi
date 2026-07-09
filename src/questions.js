const questions = [
  {
    id: 1,
    soru: "15 Temmuz darbe girişimi hangi yıl gerçekleşmiştir?",
    secenekler: ["2014", "2015", "2016", "2017"],
    dogru: 2,
    aciklama: "15 Temmuz darbe girişimi 2016 yılında gerçekleşmiştir."
  },
  {
    id: 2,
    soru: "15 Temmuz darbe girişiminde kaç vatandaşımız şehit olmuştur?",
    secenekler: ["187", "251", "312", "98"],
    dogru: 1,
    aciklama: "15 Temmuz'da 251 kahraman vatandaşımız şehit olmuştur."
  },
  {
    id: 3,
    soru: "Cumhurbaşkanı Erdoğan, darbe girişimi gecesi hangi kanal aracılığıyla halka seslendi?",
    secenekler: ["TRT Haber", "CNN Türk", "Habertürk", "A Haber"],
    dogru: 1,
    aciklama: "Cumhurbaşkanı Erdoğan, CNN Türk'te FaceTime bağlantısıyla halka seslendi ve meydanlara çağırdı."
  },
  {
    id: 4,
    soru: "TBMM binası darbe girişimi gecesi hangi güçler tarafından bombalandı?",
    secenekler: ["Kara kuvvetleri birlikleri", "Yabancı uçaklar", "Darbeci F-16 savaş uçakları", "Helikopterler"],
    dogru: 2,
    aciklama: "TBMM binası, darbecilere ait F-16 savaş uçakları tarafından bombalandı."
  },
  {
    id: 5,
    soru: "15 Temmuz Demokrasi ve Millî Birlik Günü olarak resmî tatil ilan edildiği tarih hangisidir?",
    secenekler: ["2016", "2017", "2018", "2019"],
    dogru: 0,
    aciklama: "15 Temmuz, 2016 yılında çıkarılan kanunla resmî tatil ve anma günü ilan edilmiştir."
  },
  {
    id: 6,
    soru: "Darbe girişiminin organizatörü olarak kabul edilen yapılanmanın kısaltması nedir?",
    secenekler: ["PKK", "DHKP-C", "FETÖ", "MKP"],
    dogru: 2,
    aciklama: "Darbe girişimi, Fethullahçı Terör Örgütü (FETÖ) tarafından organize edilmiştir."
  },
  {
    id: 7,
    soru: "İstanbul Boğaziçi Köprüsü'nün adı 15 Temmuz anısına ne olarak değiştirilmiştir?",
    secenekler: [
      "Şehitler Köprüsü",
      "15 Temmuz Şehitler Köprüsü",
      "Demokrasi Köprüsü",
      "Millî Birlik Köprüsü"
    ],
    dogru: 1,
    aciklama: "1. Boğaz Köprüsü'nün adı '15 Temmuz Şehitler Köprüsü' olarak değiştirilmiştir."
  },
  {
    id: 8,
    soru: "Darbe girişimi gecesi darbecilere karşı duran Türk halkının bu eylemine ne ad verilmiştir?",
    secenekler: [
      "Vatan Savunması",
      "Demokrasi Nöbeti",
      "Millet İradesi",
      "Milletin Kalkanı"
    ],
    dogru: 1,
    aciklama: "Halkın meydanlardan çekilmeyerek darbe karşısında direnmesi 'Demokrasi Nöbeti' olarak tarihe geçmiştir."
  },
  {
    id: 9,
    soru: "15 Temmuz darbe girişiminde kaç kişi yaralanmıştır?",
    secenekler: ["Yaklaşık 500", "Yaklaşık 1000", "Yaklaşık 2193", "Yaklaşık 3000"],
    dogru: 2,
    aciklama: "Darbe girişiminde yaklaşık 2193 kişi yaralanmıştır."
  },
  {
    id: 10,
    soru: "Her yıl 15 Temmuz'da hangi etkinlik düzenlenerek şehitler anılmaktadır?",
    secenekler: [
      "Millî Marş Töreni",
      "Demokrasi ve Özgürlük Yürüyüşü",
      "Demokrasi Nöbeti anma törenleri",
      "Bayrak Yarışması"
    ],
    dogru: 2,
    aciklama: "Her yıl 15 Temmuz'da tüm yurtta Demokrasi Nöbeti anma törenleri ve etkinlikleri düzenlenmektedir."
  }
];

export default questions;
