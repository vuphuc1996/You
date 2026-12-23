/* tuvi.js — Module an sao Tử Vi Đẩu Số (Nam phái Việt Nam)
   Chạy hoàn toàn trên trình duyệt, dùng chung sangAmLich / tinhJDNChuan từ engine.js. */
(function (global) {
  "use strict";

  const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
  const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  const HANH_CHI = ["Thủy", "Thổ", "Mộc", "Mộc", "Thổ", "Hỏa", "Hỏa", "Thổ", "Kim", "Kim", "Thổ", "Thủy"];

  const TEN_CUNG = [
    "Mệnh", "Phụ Mẫu", "Phúc Đức", "Điền Trạch",
    "Quan Lộc", "Nô Bộc", "Thiên Di", "Tật Ách",
    "Tài Bạch", "Tử Tức", "Phu Thê", "Huynh Đệ"
  ];

  // Ý nghĩa ngắn gọn khi bấm vào cung
  const MO_TA_CUNG = {
    "Mệnh": "Tính cách cốt lõi, khí chất và xu hướng hành động suốt đời.",
    "Phụ Mẫu": "Mối liên hệ với cha mẹ, người lớn tuổi và cấp trên.",
    "Phúc Đức": "Đời sống tinh thần, sự bình an và phúc phần gia tộc.",
    "Điền Trạch": "Nhà cửa, không gian sống, tài sản tích lũy và sự ổn định.",
    "Quan Lộc": "Sự nghiệp, công việc, định hướng nghề nghiệp và vị thế.",
    "Nô Bộc": "Bạn bè, đồng nghiệp, cộng sự và mạng lưới hỗ trợ.",
    "Thiên Di": "Hoạt động bên ngoài, đi xa, môi trường xã hội và cơ hội mới.",
    "Tật Ách": "Sức khỏe, thói quen sinh hoạt và cách phòng ngừa căng thẳng.",
    "Tài Bạch": "Thu nhập, cách quản lý tài chính và dòng tiền.",
    "Tử Tức": "Con cái, học trò, dự án mới và năng lực sáng tạo.",
    "Phu Thê": "Quan hệ đồng hành, giao tiếp tình cảm và sự sẻ chia.",
    "Huynh Đệ": "Anh chị em, người thân ngang hàng và đối tác thân cận."
  };

  // Ý nghĩa ngắn gọn 14 chính tinh
  const MO_TA_SAO = {
    "Tử Vi": "Chủ về lãnh đạo, tự trọng, thích làm chủ và tổ chức.",
    "Thiên Cơ": "Nhanh nhạy, mưu lược, giỏi phân tích và thích nghi.",
    "Thái Dương": "Cởi mở, nhiệt tình, hướng ngoại và tinh thần cống hiến.",
    "Vũ Khúc": "Thực tế, quyết đoán, có khiếu tài chính và kỷ luật.",
    "Thiên Đồng": "Hiền hòa, giàu cảm xúc, thích trải nghiệm và đổi mới.",
    "Liêm Trinh": "Mạnh mẽ, rõ nguyên tắc, giàu ý chí và cạnh tranh.",
    "Thiên Phủ": "Điềm đạm, quản lý giỏi, ưa ổn định và tích lũy.",
    "Thái Âm": "Tinh tế, giàu trực giác, hướng nội và khéo sắp xếp.",
    "Tham Lang": "Đa tài, giao tiếp tốt, thích khám phá và sáng tạo.",
    "Cự Môn": "Sắc sảo, ngôn ngữ tốt, hay suy xét và phản biện.",
    "Thiên Tướng": "Trọng chữ tín, biết hỗ trợ, giữ cân bằng tập thể.",
    "Thiên Lương": "Nhân hậu, thích che chở, điềm tĩnh và sâu sắc.",
    "Thất Sát": "Bản lĩnh, độc lập, dám đối mặt thử thách lớn.",
    "Phá Quân": "Tiên phong, thích cải tổ, sẵn sàng bắt đầu hướng mới."
  };

  // Ngũ hành của 14 chính tinh (để tô màu trực quan)
  const HANH_SAO = {
    "Tử Vi": "Thổ", "Thiên Cơ": "Mộc", "Thái Dương": "Hỏa", "Vũ Khúc": "Kim",
    "Thiên Đồng": "Thủy", "Liêm Trinh": "Hỏa", "Thiên Phủ": "Thổ", "Thái Âm": "Thủy",
    "Tham Lang": "Thủy", "Cự Môn": "Thủy", "Thiên Tướng": "Thủy", "Thiên Lương": "Mộc",
    "Thất Sát": "Kim", "Phá Quân": "Thủy"
  };

  // Tứ Hóa theo Can năm (Lộc, Quyền, Khoa, Kỵ) — Nam phái Việt Nam
  const TU_HOA_MAP = {
    0: ["Liêm Trinh", "Phá Quân", "Vũ Khúc", "Thái Dương"],   // Giáp
    1: ["Thiên Cơ", "Thiên Lương", "Tử Vi", "Thái Âm"],       // Ất
    2: ["Thiên Đồng", "Thiên Cơ", "Văn Xương", "Liêm Trinh"], // Bính
    3: ["Thái Âm", "Thiên Đồng", "Thiên Cơ", "Cự Môn"],       // Đinh
    4: ["Tham Lang", "Thái Âm", "Hữu Bật", "Thiên Cơ"],       // Mậu
    5: ["Vũ Khúc", "Tham Lang", "Thiên Lương", "Văn Khúc"],   // Kỷ
    6: ["Thái Dương", "Vũ Khúc", "Thái Âm", "Thiên Đồng"],    // Canh
    7: ["Cự Môn", "Thái Dương", "Văn Khúc", "Văn Xương"],     // Tân
    8: ["Thiên Lương", "Tử Vi", "Tả Phù", "Vũ Khúc"],         // Nhâm
    9: ["Phá Quân", "Cự Môn", "Thái Âm", "Tham Lang"]         // Quý
  };

  // Vị trí Lộc Tồn theo Can năm (chỉ số Chi)
  const LOC_TON_MAP = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];

  // Thiên Khôi / Thiên Việt theo Can năm
  const KHOI_VIET_MAP = [
    [1, 7], [0, 8], [11, 9], [11, 9], [1, 7],
    [0, 8], [1, 7], [6, 2], [3, 5], [3, 5]
  ];

  // Bảng Ngũ Hành Cục dựa trên Can năm và Chi cung Mệnh
  // Nạp Âm theo cặp (Can cung Dần.. + Chi Mệnh): Thủy=2, Mộc=3, Kim=4, Thổ=5, Hỏa=6
  const CUC_NAME = {
    2: "Thủy nhị cục",
    3: "Mộc tam cục",
    4: "Kim tứ cục",
    5: "Thổ ngũ cục",
    6: "Hỏa lục cục"
  };

  // Quy đổi nhanh Ngũ Hành Nạp Âm -> Số Cục (dựa theo (Can % 5) và nhóm cặp Chi)
  const NAP_AM_CUC = [
    // Tý/Sửu, Dần/Mão, Thìn/Tỵ, Ngọ/Mùi, Thân/Dậu, Tuất/Hợi (giá trị 0..5)
    [4, 2, 6, 4, 2, 6], // Giáp-Ất
    [2, 6, 5, 2, 6, 5], // Bính-Đinh
    [6, 5, 3, 6, 5, 3], // Mậu-Kỷ
    [5, 3, 4, 5, 3, 4], // Canh-Tân
    [3, 4, 2, 3, 4, 2]  // Nhâm-Quý
  ];

  // Vị trí vòng Tràng Sinh theo Cục (khởi tại đâu)
  const TRANG_SINH_START = { 2: 8, 3: 11, 4: 5, 5: 8, 6: 2 };
  const VONG_TRANG_SINH = [
    "Tràng Sinh", "Mộc Dục", "Quan Đới", "Lâm Quan", "Đế Vượng", "Suy",
    "Bệnh", "Tử", "Mộ", "Tuyệt", "Thai", "Dưỡng"
  ];
  const VONG_THAI_TUE = [
    "Thái Tuế", "Thiếu Dương", "Tang Môn", "Thiếu Âm", "Quan Phù", "Tử Phù",
    "Tuế Phá", "Long Đức", "Bạch Hổ", "Phúc Đức", "Điếu Khách", "Trực Phù"
  ];

  function mod12(n) { return ((n % 12) + 12) % 12; }
  function mod10(n) { return ((n % 10) + 10) % 10; }

  // Tìm Can cung Dần từ Can năm (Ngũ Hổ Độn)
  function canCungDan(canNam) {
    return mod10((canNam % 5) * 2 + 2);
  }

  // Tìm số Cục theo Can năm & Chi cung Mệnh
  function tinhCuc(canNam, chiMenh) {
    const canDan = canCungDan(canNam);
    const offset = mod12(chiMenh - 2); // Dần = 0
    const canMenh = mod10(canDan + offset);
    const nhomChi = Math.floor(chiMenh / 2); // Tý/Sửu=0 .. Tuất/Hợi=5
    // Xác định cặp Nạp Âm theo (canMenh, chiMenh) chuẩn 60 Hoa Giáp
    const hoaGiapIdx = (() => {
      for (let i = 0; i < 60; i++) {
        if (i % 10 === canMenh && i % 12 === chiMenh) return i;
      }
      return 0;
    })();
    const pairIdx = Math.floor(hoaGiapIdx / 2);
    // 30 cặp Nạp Âm (Kim=4, Thủy=2, Hỏa=6, Thổ=5, Mộc=3)
    const cuc30 = [
      4, 6, 3, 5, 4, 6, 2, 5, 4, 3,
      2, 5, 6, 3, 2, 4, 6, 3, 5, 4,
      6, 2, 5, 4, 3, 2, 5, 6, 3, 2
    ];
    return cuc30[pairIdx] || NAP_AM_CUC[Math.floor(canMenh / 2)][nhomChi] || 4;
  }

  // An sao Tử Vi theo Cục và ngày Âm lịch (thuật toán chuẩn)
  function viTriTuVi(cuc, ngayAm) {
    let X = 0;
    while ((ngayAm + X) % cuc !== 0) X++;
    const thuong = (ngayAm + X) / cuc;
    let pos = mod12(2 + thuong - 1); // Bắt đầu từ Dần (2)
    if (X % 2 === 0) pos = mod12(pos + X);
    else pos = mod12(pos - X);
    return pos;
  }

  // An Thiên Phủ đối xứng Tử Vi qua trục Dần–Thân
  function viTriThienPhu(tuViPos) {
    return mod12(4 - tuViPos);
  }

  // Tứ Trụ Năm / Tháng Âm -> Chuyển đổi an toàn dùng sangAmLich của engine.js
  function layAmLich(ngay, thang, nam) {
    if (typeof global.sangAmLich === "function") {
      const am = global.sangAmLich(ngay, thang, nam);
      if (am && typeof am === "object") {
        // engine.js trả { ngay, thang, nam, nhuan } hoặc mảng [d, m, y, leap]
        if (Array.isArray(am)) {
          return { ngay: am[0], thang: am[1], nam: am[2], nhuan: !!am[3] };
        }
        return {
          ngay: am.ngay || am.day || ngay,
          thang: am.thang || am.month || thang,
          nam: am.nam || am.year || nam,
          nhuan: !!(am.nhuan || am.leap)
        };
      }
    }
    return { ngay, thang, nam, nhuan: false };
  }

  function gioSangChi(gio) {
    const h = Number(gio) || 0;
    if (h >= 23 || h < 1) return 0; // Tý
    return Math.floor((h + 1) / 2);
  }

  // Tính Tiểu Hạn khởi theo Chi năm sinh
  function khoiTieuHan(chiNam) {
    if ([2, 6, 10].includes(chiNam)) return 4;  // Dần Ngọ Tuất -> Thìn
    if ([8, 0, 4].includes(chiNam)) return 10;  // Thân Tý Thìn -> Tuất
    if ([5, 9, 1].includes(chiNam)) return 7;   // Tỵ Dậu Sửu -> Mùi
    return 1;                                   // Hợi Mão Mùi -> Sửu
  }

  /**
   * Lập lá số Tử Vi 12 cung đầy đủ
   * @param {Object} input { ngay, thang, nam, gio, gioitinh, namXem }
   */
  function lapLaSoTuVi(input) {
    const ngay = parseInt(input.ngay, 10) || 1;
    const thang = parseInt(input.thang, 10) || 1;
    const nam = parseInt(input.nam, 10) || 1990;
    const gio = parseInt(input.gio, 10) || 0;
    const isNam = String(input.gioitinh || "Nam").toLowerCase().indexOf("nữ") === -1 &&
                  String(input.gioitinh || "Nam").toLowerCase() !== "nu";
    const namXem = parseInt(input.namXem, 10) || new Date().getFullYear();

    const am = layAmLich(ngay, thang, nam);
    const canNam = mod10(am.nam - 4);
    const chiNam = mod12(am.nam - 4);
    const chiGio = gioSangChi(gio);
    const thangAm = Math.max(1, Math.min(12, parseInt(am.thang, 10) || 1));
    const ngayAm = Math.max(1, Math.min(30, parseInt(am.ngay, 10) || 1));

    const laDuong = canNam % 2 === 0;
    const thuan = (laDuong && isNam) || (!laDuong && !isNam);
    const amDuongText = (laDuong ? "Dương " : "Âm ") + (isNam ? "Nam" : "Nữ");

    // 1. An Mệnh & Thân
    const chiMenh = mod12(2 + (thangAm - 1) - chiGio);
    const chiThan = mod12(2 + (thangAm - 1) + chiGio);

    // 2. Ngũ Hành Cục
    const cuc = tinhCuc(canNam, chiMenh);
    const canDan = canCungDan(canNam);

    // Khởi tạo 12 cung theo địa chi 0..11 (Tý..Hợi)
    const cungs = CHI.map((chiName, chiIdx) => {
      const idxTen = mod12(chiMenh - chiIdx); // Đi ngược từ Mệnh
      // Lưu ý: Trên lá số Tử Vi chuẩn, thứ tự cung đi THUẬN kim đồng hồ:
      // Mệnh(0), Phụ(1), Phúc(2), Điền(3)... theo chiều chiIdx tăng dần
      const tenIdx = mod12(chiIdx - chiMenh);
      const canCung = mod10(canDan + mod12(chiIdx - 2));
      return {
        chiIdx,
        chi: chiName,
        canChi: CAN[canCung] + " " + chiName,
        hanhCung: HANH_CHI[chiIdx],
        ten: TEN_CUNG[tenIdx],
        moTaCung: MO_TA_CUNG[TEN_CUNG[tenIdx]] || "",
        isMenh: chiIdx === chiMenh,
        isThan: chiIdx === chiThan,
        chinhTinh: [],
        phuTinh: [],
        saoXau: [],
        tuHoa: [],
        tuanTriet: [],
        trangSinh: "",
        thaiTue: "",
        daiVan: 0,
        isLuuNien: false,
        isTieuHan: false,
        tamHop: [mod12(chiIdx + 4), mod12(chiIdx + 8)],
        xungChieu: mod12(chiIdx + 6)
      };
    });

    // 3. An 14 Chính Tinh
    const tvPos = viTriTuVi(cuc, ngayAm);
    const tpPos = viTriThienPhu(tvPos);

    const nhomTuVi = [
      ["Tử Vi", 0], ["Thiên Cơ", -1], ["Thái Dương", -3],
      ["Vũ Khúc", -4], ["Thiên Đồng", -5], ["Liêm Trinh", -8]
    ];
    const nhomThienPhu = [
      ["Thiên Phủ", 0], ["Thái Âm", 1], ["Tham Lang", 2], ["Cự Môn", 3],
      ["Thiên Tướng", 4], ["Thiên Lương", 5], ["Thất Sát", 6], ["Phá Quân", 10]
    ];

    nhomTuVi.forEach(([sao, offset]) => {
      cungs[mod12(tvPos + offset)].chinhTinh.push(sao);
    });
    nhomThienPhu.forEach(([sao, offset]) => {
      cungs[mod12(tpPos + offset)].chinhTinh.push(sao);
    });

    // 4. An nhóm Phụ tinh nòng cốt
    const addPhu = (chiIdx, ten) => cungs[mod12(chiIdx)].phuTinh.push(ten);
    const addXau = (chiIdx, ten) => cungs[mod12(chiIdx)].saoXau.push(ten);

    // Tả Phù / Hữu Bật (theo tháng Âm)
    addPhu(4 + (thangAm - 1), "Tả Phù");
    addPhu(10 - (thangAm - 1), "Hữu Bật");
    // Văn Xương / Văn Khúc (theo giờ)
    addPhu(10 - chiGio, "Văn Xương");
    addPhu(4 + chiGio, "Văn Khúc");
    // Thiên Khôi / Thiên Việt (theo Can năm)
    const [khoi, viet] = KHOI_VIET_MAP[canNam];
    addPhu(khoi, "Thiên Khôi");
    addPhu(viet, "Thiên Việt");
    // Lộc Tồn / Kình Dương / Đà La
    const locTon = LOC_TON_MAP[canNam];
    addPhu(locTon, "Lộc Tồn");
    addXau(locTon + 1, "Kình Dương");
    addXau(locTon - 1, "Đà La");
    // Địa Không / Địa Kiếp (theo giờ)
    addXau(11 - chiGio, "Địa Không");
    addXau(11 + chiGio, "Địa Kiếp");
    // Hỏa Tinh / Linh Tinh (rút gọn chuẩn theo nhóm Chi năm & giờ)
    const hStart = [2, 6, 10].includes(chiNam) ? 1 : [8, 0, 4].includes(chiNam) ? 2 : [5, 9, 1].includes(chiNam) ? 3 : 9;
    const lStart = [2, 6, 10].includes(chiNam) ? 3 : [8, 0, 4].includes(chiNam) ? 10 : [5, 9, 1].includes(chiNam) ? 10 : 10;
    addXau(thuan ? hStart + chiGio : hStart - chiGio, "Hỏa Tinh");
    addXau(thuan ? lStart - chiGio : lStart + chiGio, "Linh Tinh");
    // Thiên Mã (theo Chi năm)
    const maPos = [2, 6, 10].includes(chiNam) ? 8 : [8, 0, 4].includes(chiNam) ? 2 : [5, 9, 1].includes(chiNam) ? 11 : 5;
    addPhu(maPos, "Thiên Mã");
    // Đào Hoa / Hồng Loan / Thiên Hỷ
    const daoPos = [2, 6, 10].includes(chiNam) ? 3 : [8, 0, 4].includes(chiNam) ? 9 : [5, 9, 1].includes(chiNam) ? 6 : 0;
    addPhu(daoPos, "Đào Hoa");
    const hongPos = mod12(3 - chiNam);
    addPhu(hongPos, "Hồng Loan");
    addPhu(hongPos + 6, "Thiên Hỷ");

    // 5. Vòng Thái Tuế & Vòng Tràng Sinh
    for (let i = 0; i < 12; i++) {
      cungs[mod12(chiNam + i)].thaiTue = VONG_THAI_TUE[i];
      const tsPos = thuan ? mod12(TRANG_SINH_START[cuc] + i) : mod12(TRANG_SINH_START[cuc] - i);
      cungs[tsPos].trangSinh = VONG_TRANG_SINH[i];
    }

    // 6. Tứ Hóa năm sinh (Lộc / Quyền / Khoa / Kỵ)
    const hoaNames = ["Hóa Lộc", "Hóa Quyền", "Hóa Khoa", "Hóa Kỵ"];
    const tuHoaList = TU_HOA_MAP[canNam];
    tuHoaList.forEach((saoTarget, hIdx) => {
      cungs.forEach(c => {
        if (c.chinhTinh.includes(saoTarget) || c.phuTinh.includes(saoTarget)) {
          c.tuHoa.push({ sao: saoTarget, hoa: hoaNames[hIdx], loai: hIdx === 3 ? "ky" : "cat" });
        }
      });
    });

    // 7. Tuần / Triệt (Tuần theo tuần giáp năm sinh, Triệt theo Can năm sinh)
    const tuanStart = mod12(chiNam + (9 - canNam) + 1);
    cungs[tuanStart].tuanTriet.push("Tuần");
    cungs[mod12(tuanStart + 1)].tuanTriet.push("Tuần");
    const trietMap = [8, 6, 4, 2, 0, 8, 6, 4, 2, 0]; // Giáp-Kỷ Thân-Dậu, Ất-Canh Ngọ-Mùi...
    const trietStart = trietMap[canNam];
    cungs[trietStart].tuanTriet.push("Triệt");
    cungs[mod12(trietStart + 1)].tuanTriet.push("Triệt");

    // 8. Đại Vận (khởi = Cục, mỗi cung 10 năm)
    for (let i = 0; i < 12; i++) {
      const pos = thuan ? mod12(chiMenh + i) : mod12(chiMenh - i);
      cungs[pos].daiVan = cuc + i * 10;
    }

    // 9. Lưu Niên & Tiểu Hạn theo năm xem
    const canXem = mod10(namXem - 4);
    const chiXem = mod12(namXem - 4);
    const tuoiMu = Math.max(1, namXem - am.nam + 1);
    cungs[chiXem].isLuuNien = true;
    const tieuHanStart = khoiTieuHan(chiNam);
    const tieuHanPos = isNam ? mod12(tieuHanStart + tuoiMu - 1) : mod12(tieuHanStart - (tuoiMu - 1));
    cungs[tieuHanPos].isTieuHan = true;

    // Lưu Niên Tứ Hóa
    const luuTuHoa = TU_HOA_MAP[canXem].map((sao, i) => ({ hoa: hoaNames[i], sao }));

    return {
      thienBan: {
        duongLich: `${String(ngay).padStart(2, "0")}/${String(thang).padStart(2, "0")}/${nam}`,
        amLich: `${String(am.ngay).padStart(2, "0")}/${String(am.thang).padStart(2, "0")}/${am.nam}${am.nhuan ? " (nhuận)" : ""}`,
        canChiNam: CAN[canNam] + " " + CHI[chiNam],
        gioChi: CHI[chiGio],
        amDuong: amDuongText,
        cucTen: CUC_NAME[cuc],
        cucSo: cuc,
        menhTai: CHI[chiMenh],
        thanTai: CHI[chiThan],
        namXem,
        canChiNamXem: CAN[canXem] + " " + CHI[chiXem],
        tuoiMu,
        luuTuHoa,
        tieuHanTai: CHI[tieuHanPos]
      },
      cungs,
      moTaSao: MO_TA_SAO,
      hanhSao: HANH_SAO,
      chiNames: CHI
    };
  }

  global.TuViEngine = {
    lapLaSoTuVi,
    MO_TA_SAO,
    MO_TA_CUNG,
    HANH_SAO,
    CAN,
    CHI
  };
})(window);
