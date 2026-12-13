export interface WeddingPhoto {
  id: string;
  src: string;
  thumbSrc: string;
  alt: string;
  caption: string;
  chapter: "woodland" | "aodai" | "studio";
  chapterLabel: string;
  featured?: boolean;
}

export interface CeremonyEvent {
  id: "bride" | "groom";
  sideLabel: string;
  title: string;
  familyTitle: string;
  dateDisplay: string;
  lunarDate: string;
  weekday: string;
  province: string;
  locationName: string;
  address: string;
  mapUrl: string;
  isTemporaryTime: boolean;
  schedule: {
    time: string;
    label: string;
    note?: string;
  }[];
  calendarStartIso: string;
  calendarEndIso: string;
}

export interface BankGiftAccount {
  id: "groom" | "bride";
  sideLabel: string;
  roleLabel: string;
  recipientName: string;
  bankName: string;
  bankShortCode: string;
  accountNumber: string;
  accountHolder: string;
  transferNote: string;
  /**
   * Tuỳ chọn: điền đường dẫn ảnh QR thật (vd: '/qr-nha-trai.png')
   * hoặc link VietQR (vd: 'https://img.vietqr.io/image/VCB-0123456789-compact2.png?accountName=PHUNG%20QUANG%20CONG')
   * Nếu để trống, web sẽ tự sinh mã QR dạng SVG chuẩn từ thông tin tài khoản.
   */
  qrImageUrl?: string;
  isPlaceholder: boolean;
}

export interface LoveStoryChapter {
  id: string;
  period: string;
  title: string;
  excerpt: string;
  photoSrc: string;
  photoThumbSrc: string;
  photoAlt: string;
}

function photoPair(slug: string) {
  return {
    thumb: `/photos/${slug}-sm.webp`,
    full: `/photos/${slug}-lg.webp`,
  };
}

export const WEDDING_DATA = {
  couple: {
    groomFullName: "Phùng Quang Công",
    groomShortName: "Quang Công",
    brideFullName: "Nguyễn Thị Huyền",
    brideShortName: "Nguyễn Huyền",
    monogram: "C & H",
    groomBio:
      "Người luôn lặng lẽ ở phía sau che chở, mang theo sự dịu dàng, vững chãi và nụ cười ấm áp — là chốn bình yên nhất để em tựa vào qua mọi năm tháng.",
    brideBio:
      "Ánh nắng nhỏ rạng rỡ và tinh khôi — người khiến mọi khoảnh khắc bình dị thường ngày bỗng hóa thành điều ngọt ngào đáng nhớ nhất của cuộc đời anh.",
    groomParents: {
      title: "Nhà Trai",
      father: "Ông Phùng Quang Chiến",
      mother: "Bà Hoàng Thị Nhung",
    },
    brideParents: {
      title: "Nhà Gái",
      father: "Ông Nguyễn Danh Vụ",
      mother: "Bà Nguyễn Thị Thu",
    },
  },

  date: {
    isoTarget: "2027-01-01T11:30:00+07:00",
    day: "01",
    month: "01",
    year: "2027",
    fullDisplay: "01 · 01 · 2027",
    weekday: "Thứ Sáu",
    vietnameseDate: "Thứ Sáu, ngày 01 tháng 01 năm 2027",
    lunarDate: "Tức ngày 24 tháng 11 năm Bính Ngọ",
    seasonNote: "Ngày đầu năm mới giữa tiết trời đông xuân giao mùa",
  },

  googleSheetUrl:
    "https://docs.google.com/spreadsheets/d/1NL-f8QylIWcGL1gh0hL1LtO-6AiTZUZDyRs4nBsO0a0/edit?gid=0#gid=0",

  ogImage: "/2aoboripotxdhwrhxtoefbwt2hbdp0bj7gtjdcmg5.jpg",
  heroPhoto: photoPair("2aoboripotxdhwrhxtoefbwt2hbdp0bj7gtjdcmg5").full,
  heroPhotoThumb: photoPair("2aoboripotxdhwrhxtoefbwt2hbdp0bj7gtjdcmg5").thumb,
  heroPhotoAlt:
    "Chú rể Phùng Quang Công và cô dâu Nguyễn Thị Huyền dưới nắng hoàng hôn xuyên qua khăn voan trắng",
  coupleAccentPhotos: {
    aodaiFormal: photoPair("2aoboripp39mfn9xf4efpambhfyxwme9xjrrqray12").full,
    aodaiLantern: photoPair("2aoboripp3dbth4w28gsguscopbqfffzivodg58s13").full,
    studioWave: photoPair("2aoboripp3bcappltpjev0x3vjkgkztvywzy86c010").full,
    footerVignette: photoPair("2aoboripoxnile3zrtxqwtzujobz1pexqp352uyi9").full,
  },
  coupleAccentThumbs: {
    aodaiFormal: photoPair("2aoboripp39mfn9xf4efpambhfyxwme9xjrrqray12").thumb,
    aodaiLantern: photoPair("2aoboripp3dbth4w28gsguscopbqfffzivodg58s13").thumb,
    studioWave: photoPair("2aoboripp3bcappltpjev0x3vjkgkztvywzy86c010").thumb,
    footerVignette: photoPair("2aoboripoxnile3zrtxqwtzujobz1pexqp352uyi9")
      .thumb,
  },

  ceremonies: [
    {
      id: "bride",
      sideLabel: "Nhà Gái",
      title: "Lễ Thành Hôn",
      familyTitle: "Tư gia Nhà Gái",
      dateDisplay: "01 / 01 / 2027",
      weekday: "Thứ Sáu",
      lunarDate: "24/11 năm Bính Ngọ",
      province: "Bắc Ninh",
      locationName: "Tư gia Nhà Gái",
      address: "Nhân Hữu, Nhân Thắng, Bắc Ninh",
      mapUrl:
        "https://www.google.com/maps/search/?api=1&query=Nhan+Huu+Nhan+Thang+Bac+Ninh",
      isTemporaryTime: false,
      schedule: [{ time: "11:30", label: "Cử hành Lễ Thành Hôn" }],
      calendarStartIso: "2027-01-01T11:30:00+07:00",
      calendarEndIso: "2027-01-01T14:00:00+07:00",
    },
    {
      id: "groom",
      sideLabel: "Nhà Trai",
      title: "Lễ Thành Hôn",
      familyTitle: "Tư gia Nhà Trai",
      dateDisplay: "01 / 01 / 2027",
      weekday: "Thứ Sáu",
      lunarDate: "24/11 năm Bính Ngọ",
      province: "Lạng Sơn",
      locationName: "Tư gia Nhà Trai",
      address: "Số 10 Phai Luông 8, Lương Văn Tri, TP. Lạng Sơn",
      mapUrl:
        "https://www.google.com/maps/search/?api=1&query=So+10+Phai+Luong+8+Luong+Van+Tri+TP+Lang+Son",
      isTemporaryTime: false,
      schedule: [{ time: "15:30", label: "Cử hành Lễ Thành Hôn" }],
      calendarStartIso: "2027-01-01T15:30:00+07:00",
      calendarEndIso: "2027-01-01T18:30:00+07:00",
    },
  ] satisfies CeremonyEvent[],

  dressCode: [
    { name: "Trắng Kem", hex: "#F4EDE1", border: true },
    { name: "Đỏ Son", hex: "#7E1422", border: false },
    { name: "Xanh Rừng", hex: "#1E3328", border: false },
    { name: "Vàng Champagne", hex: "#C6A05B", border: false },
    { name: "Đen Thanh Lịch", hex: "#1E1A18", border: false },
  ],

  stories: [
    {
      id: "first-meet",
      period: "Khởi đầu",
      title: "Lần chạm mặt giữa triệu người qua",
      excerpt:
        "Không ồn ào, chẳng hẹn trước — chỉ là một lần tình cờ chạm ánh mắt giữa nhịp sống hối hả, để rồi nụ cười ấy cứ lặng lẽ ở lại trong tim và hóa thành thương nhớ mỗi ngày.",
      photoSrc: photoPair("2aoboripowo5ttacdy1pf5efbqqrvtkikyo0isoe7").full,
      photoThumbSrc: photoPair("2aoboripowo5ttacdy1pf5efbqqrvtkikyo0isoe7")
        .thumb,
      photoAlt:
        "Quang Công và Nguyễn Thị Huyền mỉm cười nhìn nhau dưới tán cây ngập nắng",
    },
    {
      id: "falling-in-love",
      period: "Đồng hành",
      title: "Những tháng ngày bình yên có nhau",
      excerpt:
        "Yêu nhau hóa ra thật giản dị: là những buổi chiều cùng đón hoàng hôn, những câu chuyện nhỏ không đầu không cuối, và cảm giác dù ngoài kia có bộn bề đến đâu, chỉ cần nắm tay nhau là thấy đủ đầy.",
      photoSrc: photoPair("2aoboriporucsaz10wdimluff1rlbikuyblvfjem3").full,
      photoThumbSrc: photoPair("2aoboriporucsaz10wdimluff1rlbikuyblvfjem3")
        .thumb,
      photoAlt: "Chú rể nắm tay cô dâu xoay vòng giữa khu rừng nắng chiều",
    },
    {
      id: "proposal",
      period: "Lời hứa",
      title: "Chiếc nhẫn nhỏ và lời hẹn trăm năm",
      excerpt:
        "Giây phút chiếc nhẫn được lồng vào tay cùng cái gật đầu rạng rỡ, cả hai hiểu rằng mọi dịu dàng đẹp nhất của thanh xuân đều là để dành cho nhau — hôm nay và mãi về sau.",
      photoSrc: photoPair("2aoboripos4njiix6ovqfxkt5o0rp2fsqbyzvsak4").full,
      photoThumbSrc: photoPair("2aoboripos4njiix6ovqfxkt5o0rp2fsqbyzvsak4")
        .thumb,
      photoAlt: "Quang Công và Nguyễn Thị Huyền rạng rỡ khoe nhẫn cưới",
    },
    {
      id: "wedding-day",
      period: "01 · 01 · 2027",
      title: "Mở trang mới vào ngày đầu năm",
      excerpt:
        "Chọn ngày mùng Một đầu năm 2027 làm dấu mốc về chung một nhà, như lời chúc cho một hành trình mới luôn tinh khôi và ấm áp. Sự hiện diện của Quý gia đình và bạn bè là mảnh ghép trọn vẹn nhất cho ngày hạnh phúc của Công & Huyền.",
      photoSrc: photoPair("2aoboripoxdrhhngkygvgx7etwsicrabwuvxwozo8").full,
      photoThumbSrc: photoPair("2aoboripoxdrhhngkygvgx7etwsicrabwuvxwozo8")
        .thumb,
      photoAlt: "Chú rể ôm cô dâu đầy dịu dàng giữa vườn xanh",
    },
  ] satisfies LoveStoryChapter[],

  gallery: [
    {
      id: "photo-01",
      src: photoPair("2aoboripom9f4bpfjapohvne0tbqow2bgkxxjqyg1").full,
      thumbSrc: photoPair("2aoboripom9f4bpfjapohvne0tbqow2bgkxxjqyg1").thumb,
      alt: "Chân dung toàn thân chú rể vest đen và cô dâu váy trắng cầm hoa lan giữa vườn cọ",
      caption: "Dáng vẻ rạng ngời bên nhau",
      chapter: "woodland",
      chapterLabel: "Rừng Hoàng Hôn",
    },
    {
      id: "photo-02",
      src: photoPair("2aoboripooqraeki2elutraqqmefiecvd6wqv18q2").full,
      thumbSrc: photoPair("2aoboripooqraeki2elutraqqmefiecvd6wqv18q2").thumb,
      alt: "Chân dung cận cảnh cặp đôi mỉm cười tươi tắn giữa hàng cây nắng ấm",
      caption: "Nụ cười trong nắng sớm",
      chapter: "woodland",
      chapterLabel: "Rừng Hoàng Hôn",
    },
    {
      id: "photo-03",
      src: photoPair("2aoboriporucsaz10wdimluff1rlbikuyblvfjem3").full,
      thumbSrc: photoPair("2aoboriporucsaz10wdimluff1rlbikuyblvfjem3").thumb,
      alt: "Chú rể nắm tay cô dâu khiêu vũ dưới ánh nắng chiều",
      caption: "Điệu khiêu vũ giữa chiều vàng",
      chapter: "woodland",
      chapterLabel: "Rừng Hoàng Hôn",
    },
    {
      id: "photo-04",
      src: photoPair("2aoboripos4njiix6ovqfxkt5o0rp2fsqbyzvsak4").full,
      thumbSrc: photoPair("2aoboripos4njiix6ovqfxkt5o0rp2fsqbyzvsak4").thumb,
      alt: "Cặp đôi rạng rỡ khoe nhẫn cưới hướng về ống kính",
      caption: "Kỷ vật ước hẹn trăm năm",
      chapter: "woodland",
      chapterLabel: "Rừng Hoàng Hôn",
    },
    {
      id: "photo-05",
      src: photoPair("2aoboripotxdhwrhxtoefbwt2hbdp0bj7gtjdcmg5").full,
      thumbSrc: photoPair("2aoboripotxdhwrhxtoefbwt2hbdp0bj7gtjdcmg5").thumb,
      alt: "Nắng chiều xuyên qua khăn voan cô dâu Nguyễn Thị Huyền bên chú rể Quang Công",
      caption: "Ánh hoàng hôn sau tấm voan",
      chapter: "woodland",
      chapterLabel: "Rừng Hoàng Hôn",
      featured: true,
    },
    {
      id: "photo-06",
      src: photoPair("2aoboripovtzhyyz5rtfqf3ev6u3ffuxn2kg7uhq6").full,
      thumbSrc: photoPair("2aoboripovtzhyyz5rtfqf3ev6u3ffuxn2kg7uhq6").thumb,
      alt: "Cặp đôi nắm tay nổi bật với tà váy cưới trắng trên thảm cỏ xanh",
      caption: "Tựa vào nhau đi hết đường dài",
      chapter: "woodland",
      chapterLabel: "Rừng Hoàng Hôn",
    },
    {
      id: "photo-07",
      src: photoPair("2aoboripowo5ttacdy1pf5efbqqrvtkikyo0isoe7").full,
      thumbSrc: photoPair("2aoboripowo5ttacdy1pf5efbqqrvtkikyo0isoe7").thumb,
      alt: "Khoảnh khắc nhìn nhau cười rạng rỡ dưới tán cây",
      caption: "Ánh nhìn không giấu nổi niềm vui",
      chapter: "woodland",
      chapterLabel: "Rừng Hoàng Hôn",
    },
    {
      id: "photo-08",
      src: photoPair("2aoboripoxdrhhngkygvgx7etwsicrabwuvxwozo8").full,
      thumbSrc: photoPair("2aoboripoxdrhhngkygvgx7etwsicrabwuvxwozo8").thumb,
      alt: "Chú rể ôm trọn cô dâu trong ánh chiều dịu nhẹ",
      caption: "Bình yên trong vòng tay nhau",
      chapter: "woodland",
      chapterLabel: "Rừng Hoàng Hôn",
    },
    {
      id: "photo-09",
      src: photoPair("2aoboripoxnile3zrtxqwtzujobz1pexqp352uyi9").full,
      thumbSrc: photoPair("2aoboripoxnile3zrtxqwtzujobz1pexqp352uyi9").thumb,
      alt: "Cặp đôi tựa trán tình tứ bên rừng cọ xanh thẫm",
      caption: "Dịu êm giữa khu rừng xanh",
      chapter: "woodland",
      chapterLabel: "Rừng Hoàng Hôn",
    },
    {
      id: "photo-10",
      src: photoPair("2aoboripp3bcappltpjev0x3vjkgkztvywzy86c010").full,
      thumbSrc: photoPair("2aoboripp3bcappltpjev0x3vjkgkztvywzy86c010").thumb,
      alt: "Cô dâu nâng cao bó hoa trắng và chú rể vẫy tay chào vui tươi trong studio",
      caption: "Hân hoan đón chào ngày mới",
      chapter: "studio",
      chapterLabel: "Studio Trắng",
    },
    {
      id: "photo-11",
      src: photoPair("2aoboripp3encxgtfe6hsjf4nzxzcolmsloy2ufg11").full,
      thumbSrc: photoPair("2aoboripp3encxgtfe6hsjf4nzxzcolmsloy2ufg11").thumb,
      alt: "Cô dâu khoác tay chú rể mỉm cười vẫy chào trong không gian studio hoa trắng",
      caption: "Lời chào trân trọng tới quan khách",
      chapter: "studio",
      chapterLabel: "Studio Trắng",
    },
    {
      id: "photo-12",
      src: photoPair("2aoboripp39mfn9xf4efpambhfyxwme9xjrrqray12").full,
      thumbSrc: photoPair("2aoboripp39mfn9xf4efpambhfyxwme9xjrrqray12").thumb,
      alt: "Cô dâu chú rể khoác tay trang trọng trong trang phục áo dài đỏ truyền thống",
      caption: "Nét truyền thống Á Đông",
      chapter: "aodai",
      chapterLabel: "Áo Dài Đỏ",
    },
    {
      id: "photo-13",
      src: photoPair("2aoboripp3dbth4w28gsguscopbqfffzivodg58s13").full,
      thumbSrc: photoPair("2aoboripp3dbth4w28gsguscopbqfffzivodg58s13").thumb,
      alt: "Phùng Quang Công và Nguyễn Thị Huyền diện áo dài đỏ cầm đèn Song Hỷ",
      caption: "Sắc đỏ Song Hỷ ngày chung đôi",
      chapter: "aodai",
      chapterLabel: "Áo Dài Đỏ",
      featured: true,
    },
  ] satisfies WeddingPhoto[],

  giftAccounts: [
    {
      id: "groom",
      sideLabel: "Mừng cưới Nhà Trai",
      roleLabel: "Chú rể",
      recipientName: "Phùng Quang Công",
      bankName: "Ngân hàng Vietcombank",
      bankShortCode: "VCB",
      accountNumber: "0123 4567 8901",
      accountHolder: "PHUNG QUANG CONG",
      transferNote: "Mung cuoi Quang Cong & Nguyen Thi Huyen",
      qrImageUrl: "",
      isPlaceholder: true,
    },
    {
      id: "bride",
      sideLabel: "Mừng cưới Nhà Gái",
      roleLabel: "Cô dâu",
      recipientName: "Nguyễn Thị Huyền",
      bankName: "Ngân hàng Techcombank",
      bankShortCode: "TCB",
      accountNumber: "1903 8888 2027",
      accountHolder: "NGUYEN THI HUYEN",
      transferNote: "Mung cuoi Nguyen Thi Huyen & Quang Cong",
      qrImageUrl: "",
      isPlaceholder: true,
    },
  ] satisfies BankGiftAccount[],

  initialWishes: [
    {
      id: "wish-init-1",
      name: "Gia đình bác Hùng",
      side: "Nhà Trai",
      attendance: "Chắc chắn tham dự",
      guestsCount: 4,
      message:
        "Chúc hai cháu Quang Công và Nguyễn Thị Huyền trăm năm hạnh phúc, sớm đón tin vui và luôn yêu thương nhau như ngày đầu.",
      createdAt: "2026-12-10T09:00:00+07:00",
    },
    {
      id: "wish-init-2",
      name: "Nhóm bạn thân đại học",
      side: "Nhà Gái",
      attendance: "Chắc chắn tham dự",
      guestsCount: 3,
      message:
        "Mùng 1 đầu năm 2027 chắc chắn có mặt đầy đủ để chúc phúc cô dâu Nguyễn Thị Huyền xinh đẹp và chú rể Quang Công nha!",
      createdAt: "2026-12-11T14:30:00+07:00",
    },
  ],
} as const;
