const WEDDING_CONFIG = {

  theme: 'navy',

  groom: {
    name: 'Kim Hải',
    fullName: 'Nguyễn Kim Hải',
    parents: {
      father: 'Ông. Nguyễn Kim Cương',
      mother: 'Bà. Trần Thị Liên'
    }
  },
  bride: {
    name: 'Thu Khuyên',
    fullName: 'Kim Thị Thu Khuyên',
    parents: {
      father: 'Ông. Kim Văn Chất',
      mother: 'Bà. Hà Thị Thuỷ'
    }
  },

  weddingDate: '2026-12-28T11:00:00',
  dateDisplay: {
    day: '28',
    month: '12',
    year: '2026',
    shortYear: '26',
    fullDateText: '11:00 | THỨ HAI | 28.12.2026'
  },

  venueBride: {
    name: 'TƯ GIA NHÀ GÁI',
    address: 'Thôn Tam Đa - Xã Yên Lãng - Tỉnh Phú Thọ',
    time: '10:00 | THỨ HAI | 28.12.2026',
    mapUrl: 'https://maps.app.goo.gl/n372taygo518akKB8'
  },

  venueGroom: {
    name: 'TƯ GIA NHÀ TRAI',
    address: 'Thôn Lê Lợi - Xã Hải Lựu - Tỉnh Phú Thọ',
    time: '11:00 | THỨ HAI | 28.12.2026',
    mapUrl: 'https://maps.app.goo.gl/vTVM22G7qonaRQKNA'
  },

  venue: {
    name: 'TẠI TƯ GIA NHÀ TRAI',
    address: 'Thôn Lê Lợi - Xã Hải Lựu - Tỉnh Phú Thọ',
    mapUrl: 'https://maps.app.goo.gl/v3dikxQMnXr4cf4JA'
  },

  timeline: [
    { time: '15:30', title: 'BỮA CƠM THÂN MẬT (27.12)', icon: 'dining' },
    { time: '10:00', title: 'LỄ VU QUY (28.12)', icon: 'ring' },
    { time: '11:00', title: 'LỄ THÀNH HÔN (28.12)', icon: 'ring' }
  ],

  images: {
    hero: 'assets/root_images/17.jpg',
    saveDate1: 'assets/root_images/7.jpg',
    saveDate2: 'assets/root_images/8.jpg',
    saveDate3: 'assets/root_images/9.jpg',
    saveDate4: 'assets/root_images/10.jpg',
    saveDate5: 'assets/root_images/11.jpg',
    saveDate6: 'assets/root_images/12.jpg',
    saveDate7: 'assets/root_images/14.jpg',
    saveDate8: 'assets/root_images/15.jpg',
    saveDate9: 'assets/root_images/16.jpg',
    saveDate10: 'assets/root_images/13.jpg',
    coupleGroom: 'assets/root_images/12.jpg',
    coupleBride: 'assets/root_images/12.jpg',
    storyBanner: 'assets/root_images/13.jpg',
    thankYou: 'assets/root_images/18.jpg',
    gallery: [
      'assets/root_images/1.jpg',
      'assets/root_images/2.jpg',
      'assets/root_images/3.jpg',
      'assets/root_images/4.jpg',
      'assets/root_images/5.jpg',
      'assets/root_images/6.jpg',
    ]
  },

  music: {
    enable: true,
    audioSrc: 'assets/audio/wedding-song.mp3'
  },

  giftBox: {
    enable: true,
    groomBank: {
      bankName: 'MB Bank',
      accountNumber: '4802511041997',
      accountName: 'NGUYEN KIM HAI',
      qrImage: 'https://api.vietqr.io/image/MB-4802511041997-compact2.png?accountName=NGUYEN%20KIM%20HAI'
    },
    brideBank: {
      bankName: 'BIDV',
      accountNumber: '1600352202',
      accountName: 'KIM THI THU KHUYEN',
      qrImage: 'https://api.vietqr.io/image/BIDV-1600352202-compact2.png?accountName=KIM%20THI%20THU%20KHUYEN'
    },
  },

  rsvp: {
    googleSheetScriptUrl: 'https://script.google.com/macros/s/AKfycbyZO9t0XeRCn9olYvriGRD-_ndZsHpfa4QEYY-NvUMarXqAIOr4UdH8szETMmEmlJdsRA/exec'
  },

  sakura: {
    enable: true,
    petalCount: 'auto',
    windSpeed: 0.7,
    fallSpeed: 1.1,
    interactive: true
  }
};
