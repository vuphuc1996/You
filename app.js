/* ===== Dùng chung ===== */
var SAU_KHI_TAI = [];
/* Đăng ký việc chạy sau khi dựng xong kết quả (theo đúng thứ tự đăng ký) */
function sauKhiTai(fn) {
  if (!SAU_KHI_TAI.length) {
    var goc = window.loadAllData;
    window.loadAllData = loadAllData = function (data) {
      goc(data);
      SAU_KHI_TAI.forEach(function (f) { try { f(data); } catch (e) { console.error(e); } });
    };
  }
  SAU_KHI_TAI.push(fn);
}
function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function prng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function pick(a, r) { return a[Math.floor(r() * a.length)]; }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

/* === inline-script-1 === */

    // Data local app
    const DIEN_GIAI_SO_THAN_SO = {
      1: { title: "Số 1 (Cái tôi & Bản ngã)", text: "Đại diện cho cái tôi cá nhân, cách thức thể hiện bản thân ra thế giới bên ngoài và năng lực giao tiếp thực tế." },
      2: { title: "Số 2 (Trực giác & Thấu cảm)", text: "Biểu trưng cho mức độ nhạy cảm, trực giác tâm hồn, lòng thấu cảm và khả năng hợp tác, kết nối hài hòa." },
      3: { title: "Số 3 (Trí tuệ & Sáng tạo)", text: "Thể hiện tư duy logic, trí nhớ, khả năng phân tích dữ liệu, năng lực học hỏi và đầu óc sáng tạo ngôn từ." },
      4: { title: "Số 4 (Kỷ luật & Thực tế)", text: "Phản ánh tính thực tiễn, tính tổ chức, kỷ luật gọn gàng, sự vững chãi và năng lực vận hành cấu trúc." },
      5: { title: "Số 5 (Tự do & Kết nối)", text: "Đại diện cho khao khát tự do, trải nghiệm thế giới, cảm xúc nhạy bén, tính nghệ thuật và lòng yêu thương." },
      6: { title: "Số 6 (Trách nhiệm & Sáng tạo)", text: "Biểu thị tình yêu thương gia đình, tinh thần trách nhiệm cao, sự cống hiến cho tổ chức và óc sáng tạo yên bình." },
      7: { title: "Số 7 (Trải nghiệm & Bài học)", text: "Khát vọng tự mình chiêm nghiệm cuộc sống, học hỏi sâu sắc thông qua các trải nghiệm thực tế và thử thách bản thân." },
      8: { title: "Số 8 (Độc lập & Trí tuệ)", text: "Thể hiện tính độc lập cao, tư duy thực tế nhạy bén, năng lực tài chính, quản trị tổ chức hoặc điều hành kinh doanh." },
      9: { title: "Số 9 (Hoài bão & Nhân văn)", text: "Đại diện cho lý tưởng sống lớn, ước vọng nhân văn, lòng nhân ái bao la và tinh thần trách nhiệm với cộng đồng." }
    };

    const DIEN_GIAI_DINH_CAO = {
      1: "Giai đoạn phát triển năng lực cá nhân, tự lập và khẳng định cái tôi.",
      2: "Giai đoạn nở rộ về mặt tình cảm, trực giác, kết nối và hợp tác tâm hồn.",
      3: "Giai đoạn mở mang trí tuệ, đi xa học hỏi, viết lách hoặc mở rộng vòng tròn tri thức.",
      4: "Giai đoạn tích lũy tài sản vật chất vững chắc, kỷ luật và gặt hái thành quả thực tế.",
      5: "Giai đoạn tự do trải nghiệm, du lịch tâm linh, đột phá nghệ thuật hoặc đổi mới tư duy.",
      6: "Giai đoạn đỉnh cao về trách nhiệm, cống hiến vì gia đình, xây dựng tổ ấm hoặc cộng đồng.",
      7: "Giai đoạn chiêm nghiệm sâu sắc qua các thử thách, tự học và chia sẻ chân lý nhân sinh.",
      8: "Giai đoạn độc lập tài chính vượt bậc, điều hành doanh nghiệp hoặc nắm giữ quyền lực.",
      9: "Giai đoạn nhân văn cao cả, cống hiến vì cộng đồng, thiện nguyện hoặc thực hiện hoài bão lớn.",
      0: "Giai đoạn chuyển giao năng lượng vô định, cần tĩnh tâm tích lũy nội lực."
    };

    // MA_HEX_MAU dùng bản trong engine.js

    const TRUC_THAN_SO_HOC = [
      { name: "Trục Thực Tế (1-4-7)", dTot: "Khả năng tháo vát, thực tế, thích hành động và có năng lực trải nghiệm vật chất cao.", dXau: "Thiếu tính thực tế, khó ngăn nắp, dễ xa rời thực tiễn hoặc thiếu tính kiên nhẫn bám đuổi." },
      { name: "Trục Tình Cảm (2-5-8)", dTot: "Nội tâm phong phú, trực giác nhạy bén, sâu sắc, biết cân bằng cảm xúc cá nhân.", dXau: "Dễ bị tổn thương thầm lặng, khó bộc lộ cảm xúc, nội tâm có xu hướng khép kín hoặc u uất." },
      { name: "Trục Trí Tuệ (3-6-9)", dTot: "Tư duy sáng suốt, óc phân tích dữ liệu tốt, trí nhớ tốt và nhiều hoài bão lớn.", dXau: "Dễ suy nghĩ tiêu cực, lười vận động tư duy hoặc gặp khó khăn khi hiện thực hóa lý tưởng." },
      { name: "Trục Kế Hoạch (1-2-3)", dTot: "Phương pháp làm việc khoa học, biết lập kế hoạch ngăn nắp và tổ chức cuộc sống tốt.", dXau: "Làm việc theo bản năng, thiếu quy trình bài bản, dễ bỏ cuộc giữa chừng do thiếu định hướng." },
      { name: "Trục Ý Chí (4-5-6)", dTot: "Ý chí kiên cường, dũng cảm, có tinh thần gánh vác trách nhiệm cao đối với tập thể.", dXau: "Thiếu đi động lực tự thân, dễ bị hoàn cảnh chi phối, tinh thần gánh vác đôi khi bị trì trệ." },
      { name: "Trục Hoạt Động (7-8-9)", dTot: "Năng động, thích di chuyển, khát vọng tự mình trải nghiệm để rút ra bài học sâu sắc.", dXau: "Thiếu tính chủ động hành động, dễ an phận thủ thường, ngại dấn thân thử thách hoàn cảnh." },
      { name: "Trục Quyết Tâm (1-5-9)", dTot: "Sự kiên trì tuyệt vời, quyết tâm vượt qua mọi nghịch cảnh để đi tới đích cuối cùng.", dXau: "Thiếu tính kiên định, hay trì hoãn các quyết định lớn, dễ nản lòng khi gặp trở ngại." },
      { name: "Trục Nhận Thức (3-5-7)", dTot: "Có đức tin và trực giác tâm linh cao, thấu hiểu sâu sắc các bài học nhân sinh.", dXau: "Dễ nảy sinh tâm lý hoài nghi, đa sầu đa cảm, thiếu niềm tin vững chãi vào bản thân." }
    ];

    const Y_NGHIA_DINH = {
      1: "Khẳng định bản thân, khởi đầu mới, độc lập tự chủ.",
      2: "Hợp tác, hôn nhân, phát triển trực giác và sự kiên nhẫn.",
      3: "Sáng tạo bùng nổ, vui vẻ, phát triển năng lực truyền đạt.",
      4: "Xây dựng nền móng vững chắc, làm việc chăm chỉ, tích lũy tài sản.",
      5: "Sự thay đổi, tự do, du lịch và những bước ngoặt bất ngờ.",
      6: "Trách nhiệm gia đình, tình yêu thương, chăm sóc người khác.",
      7: "Phát triển tâm linh, học thuật chuyên sâu, chiêm nghiệm nội tâm.",
      8: "Thành công tài chính, quyền lực, quản trị kinh doanh.",
      9: "Sự hoàn thiện, hoạt động nhân đạo, buông bỏ quá khứ để tiến lên."
    };

    const MAU_NGU_HANH = {
      "Kim": "#94a3b8",  // Màu xám ghi
      "Mộc": "#10b981",  // Màu xanh lá
      "Thủy": "#3b82f6",  // Màu xanh biển
      "Hỏa": "#ef4444",  // Màu đỏ
      "Thổ": "#f59e0b"   // Màu vàng đất
    };

    // MA_CHU_TEXT_COLOR dùng bản trong engine.js

    const LOI_KHUYEN_TAM_DICH = {
      "Kim": "<b>Hành Kim chủ về 'Nghĩa' (Quyết đoán, kỷ cương).</b><br>• <i>Tâm bệnh:</i> Khi quá vượng sẽ hóa thành sự độc đoán, định kiến khắc nghiệt, và tư duy nhị nguyên (đúng - sai) làm xơ cứng các mối quan hệ.<br>• <i>Chuyển hóa:</i> Cần mượn <b>Hỏa khí</b> (sự thấu cảm, mở lòng) để nung chảy khối băng kiêu ngạo; ứng dụng <b>Thủy khí</b> (sự uyển chuyển) để học cách lắng nghe mà không phán xét. Thay vì đòi hỏi sự hoàn hảo ở người khác, hãy bao dung cho những khiếm khuyết của họ.",
      
      "Mộc": "<b>Hành Mộc chủ về 'Nhân' (Nhân ái, sinh trưởng).</b><br>• <i>Tâm bệnh:</i> Khi mất cân bằng, lòng trắc ẩn dễ đặt sai chỗ biến thành sự nhu nhược, dễ mủi lòng dẫn đến tin người mù quáng, hoặc cả thèm chóng chán, ý chí dễ gãy đổ khi gặp bão giông.<br>• <i>Chuyển hóa:</i> Phải dùng <b>Kim khí</b> (sự đoạn tuyệt, tính kỷ luật) để dũng cảm cắt tỉa những mối quan hệ độc hại và rườm rà; nạp thêm <b>Thổ khí</b> (sự định tĩnh) để cắm sâu rễ vào lý tưởng, làm việc có đầu có đuôi chứ không bỏ dở giữa chừng.",
      
      "Thủy": "<b>Hành Thủy chủ về 'Trí' (Trí tuệ, linh hoạt).</b><br>• <i>Tâm bệnh:</i> Nhược điểm cố hữu là tâm trí chuyển động quá nhanh dẫn đến suy nghĩ miên man (overthinking), nội tâm đa sầu đa cảm, hành động thiếu kiên định, dễ bị cuốn trôi theo dòng dư luận.<br>• <i>Chuyển hóa:</i> Bắt buộc phải dựng <b>Thổ đê</b> (khuôn thước, nguyên tắc) làm bến bờ giữ cho dòng nước không bị phân tán; mượn <b>Mộc khí</b> (tính mục tiêu) để gom toàn bộ dòng chảy trí tuệ hướng về một cái đích duy nhất. Tập thói quen viết kế hoạch ra giấy để cố định tâm trí.",
      
      "Hỏa": "<b>Hành Hỏa chủ về 'Lễ' (Nhiệt huyết, minh bạch).</b><br>• <i>Tâm bệnh:</i> Ngọn lửa khi bùng phát sẽ thiêu rụi lý trí, biến thành sự nóng nảy, bộc trực, ngôn từ sắc nhọn dễ gây tổn thương sâu sắc cho người xung quanh, hậu vận dễ cô độc vì khẩu nghiệp.<br>• <i>Chuyển hóa:</i> Cần đưa <b>Thủy khí</b> (sự tĩnh lặng) vào tâm thức bằng cách thực hành 'khoảng lặng 5 giây' trước khi phát ngôn; nạp thêm <b>Thổ khí</b> (sự điềm đạm, dày dặn) để hạ hỏa, giữ cho nhiệt huyết luôn ấm áp, che chở chứ không thiêu đốt người khác.",
      
      "Thổ": "<b>Hành Thổ chủ về 'Tín' (Vững chãi, bao bọc).</b><br>• <i>Tâm bệnh:</i> Mặt tối của sự ổn định là tâm lý trì trệ, chậm chạp, cố chấp, ngại thay đổi và sợ bước ra khỏi vùng an toàn. Đôi khi chịu đựng quá mức dẫn đến tích tụ năng lượng tiêu cực bên trong.<br>• <i>Chuyển hóa:</i> Rất cần <b>Mộc khí</b> (sự phá đất vươn lên) để kích hoạt tư duy đổi mới, dám thử thách cái mới; ứng dụng <b>Kim khí</b> (sự sắc bén) để ra quyết định nhanh chóng, dứt khoát chớp lấy thời cơ. Hãy nhớ, vận động chính là cội nguồn của sinh khí."
    };

    const MA_TRAN_QUY_TAC_NHAN_SU = {
      "Thủy": {
        tot: "Ưu tiên chọn đối tác vượng hành <b>Thủy</b> hoặc <b>Kim</b>. Xét theo tuổi, nhóm <b>Thân, Dậu, Hợi, Tý</b> sở hữu trường khí tương sinh giúp nâng đỡ tối đa tài vận.",
        ky: "Hạn chế góp vốn sâu với người vượng hành <b>Thổ</b> (khắc Thủy) hoặc vượng <b>Hỏa</b>, dễ dẫn đến tranh chấp tài chính hoặc bế tắc quy trình."
      },
      "Mộc": {
        tot: "Ưu tiên chọn đối tác vượng hành <b>Mộc</b> hoặc <b>Thủy</b>. Xét theo tuổi, nhóm <b>Hợi, Tý, Dần, Mão</b> sẽ mang đến cát khí, giúp sự nghiệp vươn cao bền vững.",
        ky: "Cẩn trọng khi kết hợp với người vượng hành <b>Kim</b> (khắc Mộc) hoặc vượng <b>Hỏa</b> (tiết khí Mộc), dễ gặp áp lực nặng nề hoặc bị tiêu hao năng lượng."
      },
      "Hỏa": {
        tot: "Ưu tiên chọn đối tác vượng hành <b>Hỏa</b> hoặc <b>Mộc</b>. Xét theo tuổi, nhóm <b>Dần, Mão, Tỵ, Ngọ</b> sở hữu năng lượng tương sinh giúp đại sự hanh thông, phát đạt.",
        ky: "Tránh chung vốn lớn với người vượng hành <b>Thủy</b> (khắc Hỏa) hoặc vượng <b>Thổ</b>, dễ khiến dự án bị dập tắt giữa chừng hoặc hao tài tốn của."
      },
      "Thổ": {
        tot: "Ưu tiên chọn đối tác vượng hành <b>Thổ</b> hoặc <b>Hỏa</b>. Xét theo tuổi, nhóm <b>Tỵ, Ngọ, Thìn, Tuất, Sửu, Mùi</b> giúp kết cấu nhân khí và nền tảng kinh tế bền vững.",
        ky: "Hạn chế hợp tác sâu với người vượng hành <b>Mộc</b> (khắc Thổ) hoặc vượng <b>Kim</b>, dễ bị chèn ép, kiểm soát hoặc gánh vác trách nhiệm nặng nề."
      },
      "Kim": {
        tot: "Ưu tiên chọn đối tác vượng hành <b>Kim</b> hoặc <b>Thổ</b>. Xét theo tuổi, nhóm <b>Thìn, Tuất, Sửu, Mùi, Thân, Dậu</b> giúp gia tăng quyền lực, giữ chặt dòng tiền mặt.",
        ky: "Hạn chế kết giao với người vượng hành <b>Hỏa</b> (khắc Kim) hoặc vượng <b>Thủy</b>, dễ gặp họa thị phi giấy tờ hoặc công sức bị đổ sông đổ biển."
      }
    };

    const NOI_DUNG_VAN = [
      { title: "Khởi Vận Bản Nguyên", desc: "Tích lũy thiếu thời, học hỏi kiến thức nền tảng, chịu ảnh hưởng lớn từ trường khí gia đình." },
      { title: "Tiền Đại Vận (Học Lập)", desc: "Xác lập tư duy độc lập, tìm kiếm định hướng nghề nghiệp, bước đầu xây dựng các mối quan hệ xã hội." },
      { title: "Đại Vận Thực Chiến", desc: "Chu kỳ khẳng định vị thế. Dòng khí biến động mạnh mẽ, thúc đẩy hành động bung tỏa mở mang sự nghiệp." },
      { title: "Trung Vận Tích Lũy", desc: "Giai đoạn chuyển giao năng lượng trọng yếu, đúc kết bài học xương máu, củng cố quy trình bền vững." },
      { title: "Thịnh Vận Bình Ổn", desc: "Đỉnh cao của sự nghiệp và tài chính bền vững. Uy tín nhân khí vững vàng, thu hoạch quả ngọt trọn đời." },
      { title: "Hậu Vận Tri Túc", desc: "Trường khí an định, quay về chiều sâu tâm thức, vui vầy gia đạo hưng vượng, an hưởng phúc lộc." }
    ];

    // QUY_LUAT_SINH dùng bản trong engine.js
    // QUY_LUAT_KHAC dùng bản trong engine.js

    const HANH_CUA_SAO = { 1: "Thủy", 2: "Thổ", 3: "Mộc", 4: "Mộc", 5: "Thổ", 6: "Kim", 7: "Kim", 8: "Thổ", 9: "Hỏa" };
    const HANH_CUNG_PHI = { "Khảm": "Thủy", "Ly": "Hỏa", "Chấn": "Mộc", "Tốn": "Mộc", "Càn": "Kim", "Đoài": "Kim", "Cấn": "Thổ", "Khôn": "Thổ" };

    const MA_TRAN_BAT_TRACH_QUY_CHUAN = {
      "Khảm": { "Bac": "Phục Vị", "DongBac": "Ngũ Quỷ", "Dong": "Thiên Y", "DongNam": "Sinh Khí", "Nam": "Diên Niên", "TayNam": "Tuyệt Mệnh", "Tay": "Họa Hại", "TayBac": "Lục Sát" },
      "Ly": { "Bac": "Diên Niên", "DongBac": "Họa Hại", "Dong": "Sinh Khí", "DongNam": "Thiên Y", "Nam": "Phục Vị", "TayNam": "Lục Sát", "Tay": "Ngũ Quỷ", "TayBac": "Tuyệt Mệnh" },
      "Chấn": { "Bac": "Thiên Y", "DongBac": "Lục Sát", "Dong": "Phục Vị", "DongNam": "Diên Niên", "Nam": "Sinh Khí", "TayNam": "Họa Hại", "Tay": "Tuyệt Mệnh", "TayBac": "Ngũ Quỷ" },
      "Tốn": { "Bac": "Sinh Khí", "DongBac": "Tuyệt Mệnh", "Dong": "Diên Niên", "DongNam": "Phục Vị", "Nam": "Thiên Y", "TayNam": "Ngũ Quỷ", "Tay": "Lục Sát", "TayBac": "Họa Hại" },
      "Càn": { "Bac": "Lục Sát", "DongBac": "Thiên Y", "Dong": "Ngũ Quỷ", "DongNam": "Họa Hại", "Nam": "Tuyệt Mệnh", "TayNam": "Diên Niên", "Tay": "Sinh Khí", "TayBac": "Phục Vị" },
      "Khôn": { "Bac": "Tuyệt Mệnh", "DongBac": "Sinh Khí", "Dong": "Họa Hại", "DongNam": "Ngũ Quỷ", "Nam": "Lục Sát", "TayNam": "Phục Vị", "Tay": "Thiên Y", "TayBac": "Diên Niên" },
      "Cấn": { "Bac": "Ngũ Quỷ", "DongBac": "Phục Vị", "Dong": "Lục Sát", "DongNam": "Tuyệt Mệnh", "Nam": "Họa Hại", "TayNam": "Sinh Khí", "Tay": "Diên Niên", "TayBac": "Thiên Y" },
      "Đoài": { "Bac": "Họa Hại", "DongBac": "Diên Niên", "Dong": "Tuyệt Mệnh", "DongNam": "Lục Sát", "Nam": "Ngũ Quỷ", "TayNam": "Thiên Y", "Tay": "Phục Vị", "TayBac": "Sinh Khí" }
    };

    // ---- Tiện ích giao diện ----
    function luuLocal(key, val) { try { localStorage.setItem(key, val); } catch (e) { /* Safari/iframe có thể chặn */ } }
    function docLocal(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
    function hienLoading(on) { document.getElementById('loadingOverlay').style.display = on ? 'flex' : 'none'; }
    function hienLoi(msg) {
      let box = document.getElementById('errorBox');
      box.textContent = '⚠️ ' + (msg || 'Có lỗi xảy ra, vui lòng thử lại.');
      box.style.display = 'block';
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
      clearTimeout(window.__loiTimer);
      window.__loiTimer = setTimeout(() => { box.style.display = 'none'; }, 8000);
    }

    // Khởi tạo: danh sách năm, khôi phục form; chỉ tự chạy khi đã có dữ liệu hợp lệ lưu từ lần trước
    document.addEventListener("DOMContentLoaded", function() {
      const currentRealYear = new Date().getFullYear();
      const selectYear = document.getElementById("selectNamXemHan");
      if (selectYear) {
        selectYear.innerHTML = "";
        for (let y = currentRealYear - 50; y <= currentRealYear + 50; y++) {
          let opt = document.createElement("option");
          opt.value = y;
          opt.text = "Năm " + y;
          if (y === currentRealYear) opt.selected = true;
          selectYear.appendChild(opt);
        }
      }
      let fy = document.getElementById('footerYear'); if (fy) fy.textContent = currentRealYear;

      let coDuLieu = false;
      try {
        const savedData = docLocal('userBattuData');
        if (savedData) {
          const data = JSON.parse(savedData);
          document.getElementById('hoten').value = data.hoten || '';
          document.getElementById('ngay').value = data.ngay || '';
          document.getElementById('thang').value = data.thang || '';
          document.getElementById('nam').value = data.nam || '';
          document.getElementById('gio').value = (data.gio === 0 || data.gio) ? data.gio : '';
          document.getElementById('phut').value = (data.phut === 0 || data.phut) ? data.phut : '';
          if (data.gioitinh) document.getElementById('gioitinh').value = data.gioitinh;
          if (data.vitri) document.getElementById('vitri').value = data.vitri;
          coDuLieu = !!(data.hoten && data.ngay && data.thang && data.nam && (data.gio === 0 || data.gio) && data.vitri);
        }
      } catch (e) { coDuLieu = false; }
      if (coDuLieu) xuLyHeThong(true);   // lần đầu mở app KHÔNG còn bật alert "nhập đầy đủ thông tin"
    });

    // Xử lý hệ thống. giuViTri = true khi chỉ đổi năm xem hạn / tự khôi phục: không cuộn trang, không alert
    function xuLyHeThong(giuViTri) {
      window.__khongCuon = (giuViTri === true);
      let selectYear = document.getElementById("selectNamXemHan");
      let namXemHan = selectYear ? parseInt(selectYear.value, 10) : new Date().getFullYear();

      var dataInput = {
        hoten: document.getElementById('hoten').value.trim(),
        ngay: document.getElementById('ngay').value,
        thang: document.getElementById('thang').value,
        nam: document.getElementById('nam').value,
        gio: document.getElementById('gio').value,
        phut: document.getElementById('phut').value || 0,
        gioitinh: document.getElementById('gioitinh').value,
        vitri: document.getElementById('vitri').value.trim(),
        namXemHan: namXemHan
      };
      if (!dataInput.hoten || !dataInput.ngay || !dataInput.thang || !dataInput.nam || dataInput.gio === '' || !dataInput.vitri) {
        if (giuViTri !== true) hienLoi('Vui lòng nhập đầy đủ: họ tên, ngày-tháng-năm, giờ sinh và vị trí sinh.');
        return;
      }
      dataInput.gio = parseInt(dataInput.gio, 10);
      dataInput.phut = parseInt(dataInput.phut, 10);

      luuLocal('userBattuData', JSON.stringify(dataInput));

      hienLoading(true);
      // Tính ngay trên máy (không còn máy chủ). setTimeout để overlay "Đang lập lá số…" kịp hiện.
      setTimeout(function() {
        try { loadAllData(getAllData(dataInput)); }
        catch (err) { hienLoading(false); hienLoi('Lỗi hiển thị: ' + (err && err.message ? err.message : err)); console.error(err); }
      }, 30);
    }

    // Hàm hiển thị thông tin từ Server (Code.gs)
    function loadAllData(data) {
      hienLoading(false);
      if (!data || data.success === false) { hienLoi(data && data.error); return; }
      // Hiển thị menu
      document.getElementById('resultSection').style.setProperty("display", "block", "important");
      // Khai báo hiển thị dương lịch
      document.getElementById('solarDate').innerText = data.lichDuong.chuoiHienThi;
      // Quy đổi âm lịch
      document.getElementById('lunarDate').innerText = `Ngày ${data.lichAm.ngay} Tháng ${data.lichAm.thang} Năm ${data.lichAm.nam} (${data.lichAm.canChiNam})`;

      let namXemHan = new Date().getFullYear();
      const selectYear = document.getElementById("selectNamXemHan");
      if (selectYear && selectYear.value) {
        namXemHan = parseInt(selectYear.value, 10);
      }

      // Các thông tin chi tiết lấy từ Data.gs truyền qua object data
      let namHienTai = namXemHan;   // năm đang xem hạn (trước đây luôn lấy năm hiện tại)
      // GetAllData
      let gioiTinhChuan = data.gioiTinhChuan;
      let namCaNhanChon = data.namCaNhanChon;
      // CaculateDate.gs
      let lichDuong = data.lichDuong;
      let lichAm = data.lichAm;
      let soChuDao = data.soChuDao;
      let namCaNhan = data.namCaNhan;
      let yNghiaNamCaNhan = data.yNghiaNamCaNhan;
      // OverView.gs
      let nhatChu = data.nhatChu;
      let nguHanh = data.nguHanh;
      let tieuDe = data.tieuDe;
      let tongQuan = data.tongQuan;
      let uu = data.uu;
      let nhuoc = data.nhuoc;
      let nhanDien = data.nhanDien;
      // Nghề nghiệp => OverView.gs
      let dacTinhNgheNghiep = data.dacTinhNgheNghiep;
      let ngheNghiepGoiY = data.ngheNghiepGoiY;
      let ngheNghiepTheoHanh = data.ngheNghiepTheoHanh;
      // Ưu/Nhược theo Nhật Chủ => OverView.gs
      let tinhChat = data.tinhChat;
      let hinhTuong = data.hinhTuong;
      let tinhCachUuDiem = data.tinhCachUuDiem;
      let tinhCachNhuocDiem = data.tinhCachNhuocDiem;
      let ngheNghiep = data.ngheNghiep;
      let loiKhuyenCaiVan = data.loiKhuyenCaiVan;
      let menhChu = data.menhChu;
      // Biến Thể Chi theo Nhật Chủ => OverView.gs
      let napAm = data.napAm;
      let tuongTac = data.tuongTac;
      let luanGiai = data.luanGiai;
      let luanGiaiGioiTinh = data.luanGiaiGioiTinh;
      // Hợp/Kỵ/Dụng Thần/Hỷ Thần/... theo Nhật Chủ => OverView.gs
      let ketQuaThanVuongNhuoc = data.ketQuaThanVuongNhuoc;
      let loiKhuyenNoiLuc = data.loiKhuyenNoiLuc;
      let dungThan = data.dungThan;
      let iconHanh = data.iconHanh;
      let hyThan = data.hyThan;
      let iconHy = data.iconHy;
      let mauSacHop = data.mauSacHop;
      let mauSacKy = data.mauSacKy;
      // Nội dung theo Nhật Chủ => OverView.gs
      let tuTruChiTietHTML = data.tuTruChiTietHTML;
      let tuongTacCacTru = data.tuongTacCacTru;
      let moTaLuanDungThanChu = data.moTaLuanDungThanChu;
      let phanTramNguHanhMang = data.phanTramNguHanhMang;
      let vatPhamBoTroText = data.vatPhamBoTroText;
      let dacTrungCauTrucText = data.dacTrungCauTrucText;
      // Đánh giá Vượng/Nhược => OverView.gs
      let chiTietDanhGia = data.chiTietDanhGia;
      // TamTai.gs
      let tuoiMu = data.tuoiMu;
      let tamTai = data.tamTai.isPham;
      let kimLau = data.kimLau.resultShort;
      let hoangOc = data.hoangOc.obj.moTa;
      let cuuDieu = data.cuuDieu;
      let sao = cuuDieu.sao;
      let han = cuuDieu.han;
      // GiaoThoaDongTay.gs
      let giaoThoaDongTay = data.giaoThoaDongTay;
      // HoangDao.gs
      let zodiacSign = data.zodiacSign;
      let zodiacElement = data.zodiacElement;
      let moonSign = data.moonSign;
      let ascendant = data.ascendant;
      // BatTrach.gs
      let batTrach = data.batTrach;
      // Màu sắc Cung phi Bát trạch => Tính dựa vào BatTrach.gs
      let mauCungPhiHop = data.mauCungPhiHop;
      let mauCungPhiKy = data.mauCungPhiKy;
      // ThanSo.gs
      let thanSo = data.thanSo;
      // Huyền Không
      let cungPhiLaSo = data.batTrach.cungPhi;
      let huyenKhong = data.huyenKhong;
      
      // Chạy
      let mauSac = MAU_NGU_HANH[dungThan];
      document.documentElement.style.setProperty('--menh-color', mauSac);
      
      // Tab tổng quan
      if (document.getElementById("boxTomTatDeHieu")) {  
        document.getElementById("boxTomTatDeHieu").innerHTML = `
          <div class="summary-item" style="margin-bottom:12px;">
              <span class="summary-icon">👤</span>
              <b>Đặc trưng tính cách:</b> Người mang năng lượng số <b>${soChuDao} (phương Tây)</b> và kết hợp Mệnh Chủ <b>${menhChu} (phương Đông)</b>.
              <h3 style="margin: 0 0 8px 0; font-size: 18px; color: #1e4620; text-transform: uppercase; letter-spacing: 0.5px; border-bottom: 2px solid #a3cfbb; padding-bottom: 4px;">
                👑 ${tieuDe}
              </h3>
              <p style="margin: 0 0 12px 0; font-size: 14px; color: #555; font-style: italic; background-color: #f4f9f4; padding: 8px 12px; border-left: 3px solid #1e4620; border-radius: 0 4px 4px 0;">
                📝 <b>Tổng quan:</b> ${tongQuan}
              </p>
              <div style="margin: 6px 0 0 20px; font-size: 13.5px;">
                  <p style="margin: 2px 0;">✅ <b>Ưu điểm:</b> ${uu}</p>
                  <p style="margin: 2px 0;">❌ <b>Nhược điểm:</b> ${nhuoc}</p>
                  <p style="margin: 2px 0;">👁️ <b>Nhận diện:</b> ${nhanDien}</p>
              </div>
          </div>
          <div class="summary-item" style="margin-bottom:12px;">
              <span class="summary-icon">💼</span>
              <b>Định hướng nghề nghiệp:</b>
              <div style="margin-top: 6px; font-size: 13.5px; line-height: 1.6;">
                  • <b>Chuyên môn chuyên sâu:</b> ${ngheNghiep} <br>
                  • <b>Ứng dụng bổ trợ hành ${dungThan}:</b> ${ngheNghiepGoiY}
              </div>
          </div>
          <div class="summary-item" style="margin-bottom:12px;">
              <span class="summary-icon">🚀</span>
              <b>Giải pháp cải vận bổ trợ:</b>
              <div style="margin-top: 6px; font-size: 13.5px; line-height: 1.6; color:#334155;">
                  • ${loiKhuyenCaiVan}
              </div>
          </div>
          <div class="summary-item" style="margin-bottom:10px; padding: 15px; background: #f8fafc; border-left: 4px solid #3b82f6; border-radius: 6px;">
              <span class="summary-icon" style="font-size: 16px; margin-bottom: 8px;">🎯</span><b style="font-size: 15px;">Lời khuyên và Vận hạn đầy đủ (Năm nay ${namHienTai}) (Tuổi mụ: ${tuoiMu} tuổi):</b> 
              <div style="color:#334155; margin-top: 10px; line-height: 1.7; font-size: 13.5px;">
              <b>Vận Niên Thần Số:</b> Năm Số <b>${namCaNhan}</b><br>
              <div style="margin-left: 12px; margin-bottom: 8px; font-size: 13px;">${yNghiaNamCaNhan}</div>
                • <b>Hạn Tam Tai:</b> ${tamTai ? '<span style="color:#ef4444; font-weight:bold;">Phạm Tam Tai</span>' : 'An Toàn'}<br>
                • <b>Hạn Kim Lâu:</b> ${kimLau}<br>
                • <b>Hạn Hoang Ốc:</b> ${hoangOc}<br>
                • <b>Sao chiếu mệnh (${gioiTinhChuan}):</b> <span style="color:#b45309; font-weight:bold;">${sao}</span> <br>
                • <b>Niên hạn gặp phải:</b> <span style="color:#dc2626; font-weight:bold;">${han}</span>
              </div>
              <div style="margin-top: 12px; padding-top: 12px; border-top: 1px dashed #cbd5e1; font-size: 13.5px; line-height: 1.8;">
                🎯 <b>Trọng tâm định hướng màu sắc phong thủy cải vận:</b> <br>

                <div style="margin-top: 8px; padding: 10px; background: #ffffff; border-radius: 4px; border: 1px solid #e2e8f0;">
                    <span style="font-weight: bold; color: #1e293b;">
                        👕 1. Theo Ngũ hành & Dụng thần (Dùng cho Trang phục, Ví tiền, Điện thoại, Xe máy): 
                        <span style="color: #2563eb; font-size: 14px; margin-left: 2px;"><b>Hành ${dungThan} ${iconHanh}</b></span>
                    </span>
                    <div style="margin-top: 6px; padding-left: 8px;">
                        <span style="color: #16a34a; font-weight: bold; font-size:12.5px;">✓ Nên ưu tiên (Tương sinh/Tương hợp):</span>
                        <div style="margin-top: 2px; margin-bottom: 6px;">${taoBangMau(mauSacHop)}</div>
                        
                        <span style="color: #dc2626; font-weight: bold; font-size:12.5px;">✕ Nên hạn chế (Khắc chế/Kỵ):</span>
                        <div style="margin-top: 2px;">${taoBangMau(mauSacKy)}</div>
                    </div>
                </div>

                <div style="margin-top: 10px; padding: 10px; background: #ffffff; border-radius: 4px; border: 1px solid #e2e8f0;">
                    <span style="font-weight: bold; color: #1e293b;">
                        🏡 2. Theo Cung phi Bát trạch (Dùng cho Màu sơn nhà, Rèm cửa, Nội thất phòng ngủ): 
                        <span style="color: #b45309; font-size: 14px; margin-left: 2px;"><b>Quẻ ${batTrach.cungPhi} (${batTrach.menhCung})</b></span>
                    </span>
                    <div style="margin-top: 6px; padding-left: 8px;">
                        <span style="color: #16a34a; font-weight: bold; font-size:12.5px;">✓ Nên ưu tiên (Tương sinh/Tương hợp):</span>
                        <div style="margin-top: 2px; margin-bottom: 6px;">${taoBangMau(mauCungPhiHop)}</div>
                        
                        <span style="color: #dc2626; font-weight: bold; font-size:12.5px;">✕ Nên hạn chế (Khắc chế/Kỵ):</span>
                        <div style="margin-top: 2px;">${taoBangMau(mauCungPhiKy)}</div>
                    </div>
                </div>
              </div>
          </div>
          </div>
          
          <div class="summary-item" style="margin-bottom: 12px; padding: 12px; background: #f8fafc; border-radius: 6px; border-left: 4px solid #64748b;">
            <span class="summary-icon">⚖️</span>
            <b>Trạng thái nội lực (Bát Tự):</b> Bạn thuộc mẫu người <b>${ketQuaThanVuongNhuoc}</b>.
            <div style="margin: 8px 0 0 25px; font-size: 13.5px; color: #334155; line-height: 1.6;">
                • <b>Trụ Ngày đầy đủ:</b> ${nhatChu} (Nạp âm phối hợp: <span style="color:#0f766e; font-weight:bold;">${napAm}</span>) <br>
                • <b>Ngũ hành Nhật Chủ:</b> Mệnh ${menhChu} (Hành cốt lõi: ${nguHanh}) <br>
                • <b>Hình tượng bản mệnh:</b> ${hinhTuong} <br>
                • <b>Thế đứng Can Chi ngày:</b> <i>${tuongTac}</i> <br>
                
                <div style="margin-top: 8px; padding-top: 8px; border-top: 1px dashed #e2e8f0; font-size: 13px; color: #475569;">
                    💍 <b>Luận giải Bản mệnh & Hôn nhân (Cung Phu Thê):</b> ${luanGiai} <br>
                    Nếu bạn là <b>${gioiTinhChuan}</b> thì ${luanGiaiGioiTinh}
                </div>
                
                <div style="margin-top: 8px; font-size: 13px; color: #64748b;">
                    <i>💡 ${loiKhuyenNoiLuc}</i>
                </div>
            </div>
          </div>
      `;
      }
      
      // Thiên văn (tóm tắt)
      document.getElementById("txtZodiacInfo").innerHTML = `
        ☀️ Sun Sign (Bản ngã): <b>${zodiacSign}</b> (${zodiacElement})<br>
        🌙 Moon Sign (Nội tâm): <b>${moonSign}</b><br>
        🌅 Ascendant - Cung Mọc (Vỏ bọc): <b>${ascendant}</b>
      `;

      if (giaoThoaDongTay) {
        let giaoThoa = giaoThoaDongTay;
        
        let badgeHTML = giaoThoa.isHop 
          ? '<span class="badge badge-good" style="background:#dcfce7; color:#16a34a; padding:3px 8px; border-radius:4px; font-weight:bold; font-size:12px; border:1px solid #bbf7d0; display:inline-block; margin-left:5px;">Nhất Quán</span>' 
          : '<span class="badge badge-bad" style="background:#fee2e2; color:#ef4444; padding:3px 8px; border-radius:4px; font-weight:bold; font-size:12px; border:1px solid #fca5a5; display:inline-block; margin-left:5px;">Đa Chiều</span>';

        if (document.getElementById("txtZodiacGiaoThoa")) {  
        document.getElementById("txtZodiacGiaoThoa").innerHTML = `
          <div style="margin-top: 15px; padding: 15px; background: #f8fafc; border-left: 4px solid #8b5cf6; border-radius: 6px; font-size: 13.5px; line-height: 1.7; color:#334155; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
              <span class="summary-icon" style="font-size: 16px; display:inline-block; margin-bottom: 8px;">🔄</span>
              <b style="font-size: 15px; color:#1e293b;">Giao thoa Năng lượng Đông - Tây:</b>
              
              <div style="margin-top: 10px;">
                  • <b>Định hướng cải vận:</b> ${giaoThoa.doiChieu} <br>
                  <p style="margin: 6px 0 4px 0;">• <b>Trạng thái tâm lý:</b> ${badgeHTML}</p>
                  <div style="margin-left: 12px; margin-top: 4px; font-size: 13px; color: #475569; line-height: 1.6;">
                      <i>${giaoThoa.moTa}</i>
                  </div>
              </div>
          </div>
        `;
        }
      }

      // Bát trạch (tóm tắt)
      if (batTrach) {
        // 1. Đổ tiêu đề thông tin tổng quan Cung Phi
        if (document.getElementById("txtCungPhiInfo").innerHTML) {
          document.getElementById("txtCungPhiInfo").innerHTML = `
          Mệnh Cung: <span style="color:#1e293b; font-size:15px;"><b>${batTrach.cungPhi} (${batTrach.menhCung})</b></span> 
          | Thuộc nhóm: <span style="color:#0284c7;"><b>${batTrach.nhomHuong}</b></span>
        `;
        }

        // 2. Map tự động mảng Hướng Tốt ra dạng danh sách list đẹp mắt
        let htmlTot = batTrach.totArr.map(item => 
          `<div style="padding: 8px 10px; background: #f0fdf4; color: #16a34a; border-radius: 4px; margin-bottom: 8px; font-size: 13.5px; border: 1px solid #bbf7d0; line-height: 1.5;">
            <b>✓ ${item.h}</b>
            <div style="font-size: 12px; color: #475569; padding-left: 12px; margin-top: 2px;"><i>${item.d}</i></div>
          </div>`
        ).join("");
        document.getElementById("listHuongTot").innerHTML = htmlTot;

        // 3. Map tự động mảng Hướng Xấu ra dạng danh sách list đề phòng
        let htmlXau = batTrach.xauArr.map(item => 
          `<div style="padding: 8px 10px; background: #fff5f5; color: #ef4444; border-radius: 4px; margin-bottom: 8px; font-size: 13.5px; border: 1px solid #fca5a5; line-height: 1.5;">
            <b>✕ ${item.h}</b>
            <div style="font-size: 12px; color: #64748b; padding-left: 12px; margin-top: 2px;"><i>${item.d}</i></div>
          </div>`
        ).join("");
        document.getElementById("listHuongXau").innerHTML = htmlXau;
      }


      // Tab thần số học
      if (thanSo) {
        let ts = thanSo;

        // 1. ĐIỀN LƯỚI KHUNG 3X3 TỰ ĐỘNG
        for (let num = 1; num <= 9; num++) {
          let cell = document.getElementById(`c${num}`);
          let cnt = ts.counts[num] || 0;
          if (cell) {
            if (cnt > 0) {
              cell.innerHTML = `<span style="font-size: 16px; font-weight: 700; color: #16a34a; display: block; margin-bottom: 2px;">${num}</span>
                                <span style="font-size: 11px; color: #94a3b8; font-weight: 600; display: block;">(${cnt} số)</span>`;
              cell.style.background = "#e8f5e9";
              cell.style.border = "1px solid #c8e6c9";
              cell.style.boxShadow = "inset 0 1px 3px rgba(0,0,0,0.05)";
              cell.style.opacity = "1";
            } else {
              cell.innerHTML = `<span style="font-size: 16px; font-weight: 700; color: #334155; display: block; margin-bottom: 2px; opacity: 0.3;">${num}</span>
                                <span style="font-size: 11px; color: #94a3b8; display: block;">-</span>`;
              cell.style.background = "#f8fafc";
              cell.style.border = "1px solid #e2e8f0";
              cell.style.boxShadow = "none";
              cell.style.opacity = "1";
            }
            cell.style.display = "flex";
            cell.style.flexDirection = "column";
            cell.style.alignItems = "center";
            cell.style.justifyContent = "center";
            cell.style.padding = "6px 0";
          }
        }

        // 2. VẼ ĐƯỜNG KẺ SVG CHO MŨI TÊN
        const toadoLines = {
          h1: { x1: "16.6%", y1: "83.3%", x2: "16.6%", y2: "16.6%" },
          h2: { x1: "50.0%", y1: "83.3%", x2: "50.0%", y2: "16.6%" },
          h3: { x1: "83.3%", y1: "83.3%", x2: "83.3%", y2: "16.6%" },
          v1: { x1: "16.6%", y1: "83.3%", x2: "83.3%", y2: "83.3%" },
          v2: { x1: "16.6%", y1: "50.0%", x2: "83.3%", y2: "50.0%" },
          v3: { x1: "16.6%", y1: "16.6%", x2: "83.3%", y2: "16.6%" },
          d1: { x1: "16.6%", y1: "83.3%", x2: "83.3%", y2: "16.6%" },
          d2: { x1: "16.6%", y1: "16.6%", x2: "83.3%", y2: "83.3%" }
        };
        let svgHtml = "";
        if (ts.lineIds) {
          ts.lineIds.forEach(id => {
            let l = toadoLines[id];
            if (l) svgHtml += `<line x1="${l.x1}" y1="${l.y1}" x2="${l.x2}" y2="${l.y2}" stroke="#16a34a" stroke-width="4" stroke-dasharray="5,5" />`;
          });
        }
        document.getElementById("svgLines").innerHTML = svgHtml;

        document.getElementById("txtSoChuDao").innerHTML = `Con Số Chủ Đạo Của Bạn: Số ${soChuDao}`;

        if(document.getElementById("txtYNghiaChuDao") && data.yNghiaChuDao) {
          document.getElementById("txtYNghiaChuDao").innerHTML = `
            <div style="font-weight:bold; color:#1e293b; margin-bottom:8px;">🎯 Luận giải Số Chủ Đạo ${soChuDao}:</div>
            ${data.yNghiaChuDao}
          `;
        }

        // 3. TẠO CHUỖI TEXT GHI CHÚ CHÂN KHUNG BIỂU ĐỒ
        let muiTenSoHuu = ts.muiTenSoHuu.map(x => x.name).join(", ");
        let muiTenTrong = ts.muiTenTrong.map(x => x.name).join(", ");
        document.getElementById("txtMuiTenGhiChu").innerHTML = 
          (muiTenSoHuu ? `✨ Sở hữu: <span style="color:#16a34a;">${muiTenSoHuu}</span><br>` : "") +
          (muiTenTrong ? `⚠️ Trống: <span style="color:#dc2626;">${muiTenTrong}</span>` : "");

        let htmlCacSo = "";
        for (let num = 1; num <= 9; num++) {
          let cnt = ts.counts[num] || 0;
          let coSo = cnt > 0;

          // Cấu hình màu sắc phẳng theo logic yêu cầu của bạn
          let borderColor    = coSo ? "#c8e6c9" : "#d98282";
          let backgroundBox  = coSo ? "#f0fdf4" : "#f8fafc";
          let borderLeftColor = coSo ? "#16a34a" : "#ef4444"; 
          let titleColor     = coSo ? "#4dd17e" : "#d66969";                      
          let badgeBg        = coSo ? "#dcfce7" : "#fee2e2";
          let badgeTextColor = coSo ? "#15803d" : "#ef4444";

          if (DIEN_GIAI_SO_THAN_SO[num]) {
            let item = DIEN_GIAI_SO_THAN_SO[num];
            htmlCacSo += `
              <div style="padding: 14px; border: 1px solid ${borderColor}; border-radius: 6px; background: ${backgroundBox}; border-left: 4px solid ${borderLeftColor}; display: flex; flex-direction: column; justify-content: space-between; box-shadow: 0 1px 2px rgba(0,0,0,0.02); line-height: 1.5; opacity: ${coSo ? '1' : '0.85'};">
                <div>
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; flex-wrap: wrap; gap: 6px;">
                    <span style="font-weight: bold; color: ${titleColor}; font-size: 13.5px;">
                      ${coSo ? '✓' : '✕'} ${item.title}
                    </span>
                    <span style="font-size: 11px; font-weight: bold; padding: 2px 8px; border-radius: 12px; background: ${badgeBg}; color: ${badgeTextColor}; text-transform: uppercase;">
                      ${coSo ? `Xuất hiện: ${cnt} lần` : 'Xuất hiện: 0 lần'}
                    </span>
                  </div>
                  <p style="margin: 0; font-size: 13px; color: #475569;">
                    ${item.text}
                  </p>
                </div>
              </div>`;
          }
        }
        document.getElementById("listYnghiaCacSo").innerHTML = htmlCacSo;

        // 5. CARD PHÂN TÍCH 2: LUẬN GIẢI CHI TIẾT TRỤC MŨI TÊN (CÓ/TRỐNG)
        let htmlMuiTenChiTiet = "";
        
        TRUC_THAN_SO_HOC.forEach(m => {
          let mangSoHuu = ts.muiTenSoHuu;
          let mangTrong = ts.muiTenTrong;
          
          // Tìm kiếm x.name thay vì là trực tiếp dữ liệu
          let coMuiTen = mangSoHuu.some(x => x && x.name && (x.name === m.name || x.name.includes(m.name)));

          let loiLuanChiTiet = coMuiTen ? m.dTot : m.dXau;

          let mtBorder     = coMuiTen ? "#c8e6c9" : "#d98282";
          let mtBg         = coMuiTen ? "#f0fdf4" : "#f8fafc"; 
          let borderLeftColor = coMuiTen ? "#16a34a" : "#ef4444"; 
          let mtTitleColor = coMuiTen ? "#4dd17e" : "#d66969";                     
          let mtBadgeBg    = coMuiTen ? "#dcfce7" : "#fee2e2";
          let mtBadgeColor = coMuiTen ? "#15803d" : "#ef4444";

          htmlMuiTenChiTiet += `
            <div style="padding: 14px; border: 1px solid ${mtBorder}; border-radius: 6px; background: ${mtBg}; border-left: 4px solid ${borderLeftColor}; display: flex; flex-direction: column; justify-content: space-between; box-shadow: 0 1px 2px rgba(0,0,0,0.02); line-height: 1.5;">
              <div>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; flex-wrap: wrap; gap: 6px;">
                  <b style="color: ${mtTitleColor}; font-size: 13.5px;">
                    ${coMuiTen ? '✓' : '✕'} ${m.name}
                  </b>
                  <span style="font-size: 11px; font-weight: bold; padding: 2px 8px; border-radius: 12px; background: ${mtBadgeBg}; color: ${mtBadgeColor}; text-transform: uppercase;">
                    ${coMuiTen ? 'Sở Hữu' : 'Trống Vắng'}
                  </span>
                </div>
                <div style="font-size: 12.5px; color: #475569;">
                  <i>${coMuiTen ? '🟢 Thế mạnh:' : '🔴 Bài học bổ trợ:'} ${loiLuanChiTiet}</i>
                </div>
              </div>
            </div>`;
        });
        
        document.getElementById("txtYnghiaMuiTen").innerHTML = htmlMuiTenChiTiet;

        // 6. VẼ SƠ ĐỒ ĐỈNH CAO
        if (thanSo && thanSo.pyramid) {
          let ts = thanSo;
          let y = parseInt(lichDuong.nam, 10);
          let globalSoChuDao = soChuDao;

          // Trích xuất 4 số đỉnh cao đã tính toán an toàn từ Backend
          let p1 = ts.pyramid[0].index;
          let p2 = ts.pyramid[1].index;
          let p3 = ts.pyramid[2].index;
          let p4 = ts.pyramid[3].index;

          // Trích xuất các mốc tuổi đạt đỉnh từ Backend gửi sang
          let a1 = ts.pyramid[0].tuoi;
          let a2 = ts.pyramid[1].tuoi;
          let a3 = ts.pyramid[2].tuoi;
          let a4 = ts.pyramid[3].tuoi;
          let a0 = a1 - 9; // Mốc bắt đầu của chu kỳ Đỉnh 1

          // 2. TỰ ĐỘNG TÍNH TOÁN TUỔI HIỆN TẠI THEO THỜI GIAN THỰC
          let currentYear = new Date().getFullYear();
          let currentAge = currentYear - y; 

          // 3. HÀM BỔ TRỢ ĐIỀU KIỆN TÔ MÀU VÀ ĐÁNH DẤU ĐỈNH HIỆN TẠI (GIỮ NGUYÊN CHỮ ĐEN - SÁNG NỀN XANH)
          function getPeakBox(val, name, currentAge, ageStart, ageLimit, indexDinh) {
              let isActive = (currentAge >= ageStart && currentAge < ageLimit);
              
              let boxStyle = isActive 
                ? "background: #e8f5e9; border: 3px solid #f59e0b; color: #334155; font-weight: bold; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);" 
                : "background: #f8fafc; border: 1px solid #e2e8f0; color: #334155; opacity: 0.85;";
                
              let titleColor = isActive ? "#16a34a" : "#475569";

              return `
                <div class="peak-box" style="${boxStyle} padding: 12px; border-radius: 8px; text-align: center; cursor: pointer; transition: transform 0.2s; display: inline-block; min-width: 140px; margin: 5px;" 
                    onclick="moModalBieuDo(${indexDinh}, ${ageLimit}, ${val})" 
                    onmouseover="this.style.transform='scale(1.05)'" 
                    onmouseout="this.style.transform='scale(1)'">
                  <div class="peak-num" style="font-size: 22px; font-weight: bold; margin-bottom: 2px;">${val}</div>
                  <div class="peak-age" style="font-size: 12px; line-height: 1.4; color: ${titleColor};"><b>${name}</b><br>(Tuổi ${ageStart}-${ageLimit})</div>
                </div>
              `;
          }

          function getCurrentStage(age, a0, a1, a2, a3, a4) {
              if (age < a0) return `Giai đoạn Định Hình (Tuổi 0 đến ${a0 - 1})`;
              if (age < a1) return `Đang ở Đỉnh 1 (Tuổi ${a0} đến ${a1 - 1})`;
              if (age < a2) return `Đang ở Đỉnh 2 (Tuổi ${a1} đến ${a2 - 1})`;
              if (age < a3) return `Đang ở Đỉnh 3 (Tuổi ${a2} đến ${a3 - 1})`;
              if (age < a4) return `Đang ở Đỉnh 4 (Tuổi ${a3} đến ${a4 - 1})`;
              return `Giai đoạn Hậu Vận (Từ ${a4} tuổi trở đi)`;
          }

          // Vẽ 4 khối hộp cấu trúc phân tầng phân lớp ra màn hình pyramidVisual
          let p1HTML = getPeakBox(p1, "Đỉnh 1", currentAge, a0, a1 - 1, 1);
          let p2HTML = getPeakBox(p2, "Đỉnh 2", currentAge, a1, a2 - 1, 2);
          let p3HTML = getPeakBox(p3, "Đỉnh 3", currentAge, a2, a3 - 1, 3);
          let p4HTML = getPeakBox(p4, "Đỉnh 4", currentAge, a3, a4 - 1, 4);

          document.getElementById('pyramidVisual').innerHTML = `
            <div style="display: flex; flex-direction: column; align-items: center; gap: 10px; margin: 15px 0;">
              <div class="pyramid-tier" style="display:flex; justify-content:center;">${p4HTML}</div>
              <div class="pyramid-tier" style="display:flex; justify-content:center;">${p3HTML}</div>
              <div class="pyramid-tier" style="display:flex; justify-content:center; gap:10px;">${p1HTML} ${p2HTML}</div>
            </div>
            <div style="margin-top:20px; font-weight:bold; color: #16a34a; text-align:center; font-size:14px; background:#f0fdf4; padding:10px; border-radius:6px; border:1px solid #bbf7d0;">
              👉 Bạn hiện tại ${currentAge} tuổi — ${getCurrentStage(currentAge, a0, a1, a2, a3, a4)}
              <br><span style="font-size:12px; color:#64748b; font-weight:normal; display:inline-block; margin-top:4px;">(Click vào từng ô Đỉnh cao ở trên để bật mở biểu đồ sóng dao động chu kỳ năng lượng)</span>
            </div>
          `;
          
          document.getElementById('pyramidDetails').innerHTML = `
            <div class="interpretation-box" style="padding:12px; background:#f8fafc; border-radius:6px; border-left:4px solid #3b82f6; font-size:13px; line-height:1.5; margin-bottom:8px;"><b>Đỉnh 1 (Số ${p1} - Tuổi ${a0}-${a1-1}):</b> ${Y_NGHIA_DINH[p1]}</div>
            <div class="interpretation-box" style="padding:12px; background:#f8fafc; border-radius:6px; border-left:4px solid #3b82f6; font-size:13px; line-height:1.5; margin-bottom:8px;"><b>Đỉnh 2 (Số ${p2} - Tuổi ${a1}-${a2-1}):</b> ${Y_NGHIA_DINH[p2]}</div>
            <div class="interpretation-box" style="padding:12px; background:#f8fafc; border-radius:6px; border-left:4px solid #3b82f6; font-size:13px; line-height:1.5; margin-bottom:8px;"><b>Đỉnh 3 (Số ${p3} - Tuổi ${a2}-${a3-1}):</b> ${Y_NGHIA_DINH[p3]}</div>
            <div class="interpretation-box" style="padding:12px; background:#f8fafc; border-radius:6px; border-left:4px solid #3b82f6; font-size:13px; line-height:1.5; margin-bottom:8px;"><b>Đỉnh 4 (Số ${p4} - Tuổi ${a3}-${a4-1}):</b> ${Y_NGHIA_DINH[p4]}</div>
          `;
        }
      }

      // Tab Bát tự & ngũ hành
      if (tuTruChiTietHTML) {
        tuTruChiTietHTML.forEach(tru => {
          const cardEl = document.getElementById(tru.cardId);
          if (!cardEl) return;

          cardEl.innerHTML = `
            <div>
              <div class="battu-title" style="font-weight: bold; background: ${tru.bgTitle}; padding: 6px; text-align: center; border-radius: 4px; color: #475569; font-size: 13px;">
                ${tru.titleName}
              </div>
              
              <div class="battu-value" id="${tru.valId}" style="font-size: 19px; font-weight: bold; text-align: center; margin: 10px 0; color: #1e293b;">
                ${tru.valueText}
              </div>
              
              <div class="battu-detail" id="${tru.detId}" style="text-align: left; padding: 4px 6px;">
                <div style="font-size:12px; color:#b91c1c; font-weight:bold; margin-bottom:2px;">✨ Can: ${tru.thapThanCanDisplay}</div>
                <div style="font-size:11px; color:#64748b; font-style:italic; margin-bottom:4px;">(${tru.detailText}) - Bản Mệnh: ${tru.napAm}</div>
                <div style="font-size:12px; color:#15803d; font-weight:bold; margin-top:4px; border-top: 1px dashed #cbd5e1; padding-top: 4px;">🪐 Chi: ${tru.thapThanChiDisplay}</div>
                <div style="margin-top: 8px; display: grid; gap: 4px;">
                  ${tru.luanGiaiCan}
                  ${tru.luanGiaiChi}
                </div>
              </div>
              
              <div class="battu-element" id="${tru.eleId}">
                <div style="margin-top: 8px; display: flex; justify-content: center; align-items: center; gap: 6px; font-size: 11.5px; font-weight: 600; background: #f8fafc; padding: 5px; border-radius: 6px; border: 1px solid #e2e8f0; color: #475569;">
                    <span style="display:inline-block; width:10px; height:10px; border-radius:50%; background:${MAU_NGU_HANH[tru.hanhCan]};"></span> Can: ${tru.hanhCan}
                    <span style="color:#94a3b8; font-size: 10px; font-weight:normal;">✖</span>
                    <span style="display:inline-block; width:10px; height:10px; border-radius:50%; background:${MAU_NGU_HANH[tru.hanhChi]};"></span> Chi: ${tru.hanhChi}
                </div>
              </div>
            </div>
            
            <div class="battu-relation-box" id="${tru.relId}">
              <div style="background: ${tru.bgColor}; border: 1px solid ${tru.badgeColor}40; padding: 8px; border-radius: 6px; margin-top: 10px; text-align: left; box-shadow: 0 1px 2px rgba(0,0,0,0.02);">
                <div style="font-weight: bold; color: ${tru.badgeColor}; font-size: 12px; margin-bottom: 4px; text-align: center;">${tru.tag}</div>
                <div style="font-size: 11.5px; color: #334155; line-height: 1.45;">${tru.desc}</div>
              </div>
            </div>
          `;
        });

        // Điền bài luận diễn giải chung cho 4 trụ thời gian
        document.getElementById("txtLuanGiaiTuTruDeHieu").innerHTML = `
          <div><b>Trụ Năm (Gốc rễ 0-16t):</b> ${luanGiai.nam || 'Đại diện cho tiền vận và tổ tiên.'}</div>
          <div><b>Trụ Tháng (Thành bại 17-32t):</b> ${luanGiai.thang || 'Đại diện cho sự nghiệp và cha mẹ.'}</div>
        `;
        document.getElementById("kiemTraTuongTacToanDien").innerHTML = `
          <div><b>Trụ Ngày (Hôn nhân 33-48t):</b> ${luanGiai.ngay || 'Đại diện cho chính bạn và gia đình nhỏ.'}</div>
          <div><b>Trụ Giờ (Hậu vận trên 49t):</b> ${luanGiai.gio || 'Đại diện cho hậu vận và con cái.'}</div>
        `;

        let elTuongTacChung = document.getElementById("txtTuongTacChungCacTru");
        if (elTuongTacChung) {
          let danhSachTuongTac = tuongTacCacTru; 
          if (danhSachTuongTac.length === 0) {
            elTuongTacChung.innerHTML = `
              <div style="grid-column: 1 / -1; background: #ffffff; border: 1px dashed #cbd5e1; border-left: 4px solid #94a3b8; border-radius: 6px; padding: 14px; box-shadow: 0 1px 2px rgba(0,0,0,0.02); line-height: 1.5; margin-top: 10px;">
                <div style="font-weight: bold; color: #475569; font-size: 13.5px; margin-bottom: 4px; display: flex; align-items: center; gap: 6px;">
                  🍃 Bốn Trụ Bình Hòa ổn định
                </div>
                <div style="font-size: 13px; color: #64748b; font-style: italic;">
                  Các dòng khí Can Chi trong lá số vận hành bình ổn, không xảy ra các tương tác tương xung hay hình hại đặc biệt nào.
                </div>
              </div>`;
          } else {
            // Duyệt mảng phẳng đã xử lý sạch từ Server để in ra các Div tách riêng biệt tuyệt đẹp
            elTuongTacChung.innerHTML = danhSachTuongTac.map(val => {
              let posHtml = val.positions ? `<span style="background: #ffffff; padding: 2px 6px; border-radius: 4px; font-size: 11px; margin-left: 6px; border: 1px solid ${val.border}40; color: #475569; font-weight: normal;">Tại: ${val.positions}</span>` : "";
              
              return `
                <div style="background: ${val.bg}; border-left: 4px solid ${val.border}; border-radius: 6px; padding: 14px; border-top: 1px solid #e2e8f0; border-right: 1px solid #e2e8f0; border-bottom: 1px solid #e2e8f0; box-shadow: 0 1px 2px rgba(0,0,0,0.02); display: flex; flex-direction: column; justify-content: space-between; line-height: 1.5;">
                  <div>
                    <div style="font-weight: bold; color: ${val.border}; font-size: 13.5px; margin-bottom: 6px; display: flex; align-items: center; flex-wrap: wrap; gap: 4px;">
                      ${val.icon} ${val.title} ${posHtml}
                    </div>
                    <div style="font-size: 13px; color: #334155;">
                      ${val.desc}
                    </div>
                  </div>
                </div>`;
            }).join("");
          }
        }
      }

      // Phân tích chi tiết dụng thần
      let elLuanDungThan = document.getElementById("txtLuanDungThan");
      if (elLuanDungThan && moTaLuanDungThanChu) {
        elLuanDungThan.innerHTML = moTaLuanDungThanChu;
      }

      // 2. Dựng bảng cấu trúc ứng dụng cải vận, lồng thẳng hàm tạo ô màu phẳng của bạn
      let elUngDungDungThan = document.getElementById("txtUngDungDungThan");
      if (elUngDungDungThan) {
        elUngDungDungThan.innerHTML = `
          <table style="width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 13.5px; border: 1px solid #e2e8f0; line-height: 1.5; box-shadow: 0 1px 2px rgba(0,0,0,0.01); border-radius: 6px; overflow: hidden;">
            <thead>
              <tr style="background: #f8fafc; border-bottom: 2px solid #cbd5e1; color: #475569;">
                <th style="padding: 10px; text-align: left; font-weight: bold; width: 30%;">Phương Diện Ứng Dụng</th>
                <th style="padding: 10px; text-align: left; font-weight: bold;">Hướng Dẫn Cải Vận Chi Tiết</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom: 1px solid #e2e8f0;">
                <td style="padding: 12px 10px; font-weight: 600; color: #334155;">🎨 Màu sắc hỗ trợ</td>
                <td style="padding: 12px 10px;">
                  <!-- Gọi trực tiếp hàm tạo ô màu phẳng từ mảng dữ liệu Dụng thần của bạn -->
                  <div style="display: flex; flex-wrap: wrap; gap: 4px; margin-bottom: 4px;">
                    ${taoBangMau(mauSacHop)}
                  </div>
                  <span style="font-size: 12px; color: #64748b; display: block; margin-top: 4px;">Ưu tiên phối dải màu này trong trang phục, phương tiện để gia tăng cát khí bản mệnh.</span>
                </td>
              </tr>
            
              <tr style="border-bottom: 1px solid #e2e8f0; background: #fafafa;">
                <td style="padding: 12px 10px; font-weight: 600; color: #334155;">💎 Vật phẩm bổ trợ</td>
                <td style="padding: 12px 10px; color: #334155;">
                  ${vatPhamBoTroText} <br>
                  <span style="font-size:12px; color:#d97706; font-weight:bold;">📐 Đặc trưng cấu trúc:</span> 
                  <i style="font-size:12.5px; color:#475569; font-weight: bold;">${dacTrungCauTrucText}</i>
                </td>
              </tr>
              
              <tr>
                <td style="padding: 12px 10px; font-weight: 600; color: #334155;">🚫 Màu sắc đại kỵ</td>
                <td style="padding: 12px 10px;">
                  <!-- Gọi trực tiếp hàm tạo ô màu phẳng từ mảng dữ liệu màu đại kỵ -->
                  <div style="display: flex; flex-wrap: wrap; gap: 4px; margin-bottom: 4px;">
                    ${taoBangMau(mauSacKy)}
                  </div>
                  <span style="font-size: 12px; color: #64748b; display: block; margin-top: 4px;">Hạn chế dùng các gam màu này để tránh làm mâu thuẫn trường khí lá số.</span>
                </td>
              </tr>
            </tbody>
          </table>
        `;
      }

      // Đặc điểm ưu/nhược
      document.getElementById('lblDacDiemTitle').style.color = dacTinhNgheNghiep;
      document.getElementById('txtDacDiemTongQuan').innerHTML = `${tieuDe} - ${tongQuan}`;
      document.getElementById('txtUuDiem').innerHTML = `<span class="tag-title">👍 Ưu điểm:</span> ${uu}`;
      document.getElementById('txtNhuocDiem').innerHTML = `<span class="tag-title">👎 Nhược điểm:</span> ${nhuoc}`;
      document.getElementById('txtNhanDien').innerHTML = `<span class="tag-title">🔍 Nhận diện:</span> ${nhanDien}`;

      // Tâm dịch - yếu tốt
      document.getElementById("contentTamDichNhanKhi").innerHTML = `
        <p style="font-size:13px; margin:0 0 10px 0;">Hệ thống chuyển vận phương Đông luôn khẳng định vị thế tối cao của sự tương tác: <b>Thiên thời (30%) - Địa lợi (30%) - Nhân khí (40%)</b>...</p>
        <div style="background-color: #fffbeb; padding: 15px; border-left: 4px solid #f59e0b; font-size:13px; line-height:1.5;">
          <b>🧘 Lời khuyên chuyển hóa bản tính ứng dụng Ngũ hành:</b><br>
          ${LOI_KHUYEN_TAM_DICH[nguHanh]}
          <br><br><span style="font-weight: bold; color: #b91c1c;">"Đức năng thắng số"</span> — Sửa đổi tâm tính, làm chủ hành vi chính là chìa khóa tối thượng.
        </div>
      `;

      // Trạng thái Nhật Chủ
      document.getElementById("txtThanVuongNhuocChiTiet").innerHTML = `
        Nhật chủ của bạn mang hành <b>${nguHanh}</b>. <br>
        Qua phân tích tổng trọng số các dòng khí: Bản mệnh thuộc trạng thái <b><span style="color:#d97706; font-size: 16px;">${ketQuaThanVuongNhuoc}</span></b>.
        <div style="margin-top: 12px; padding: 15px; background: #fff; border-radius: 6px; border: 1px dashed #cbd5e1; font-size: 13.5px; line-height: 1.6;">
            👉 ${chiTietDanhGia.giaiThich}
          <div style="margin-top: 15px; padding-top: 15px; border-top: 1px solid #e2e8f0; background: #f8fafc; padding: 15px; border-radius: 6px;">
            <div style="font-weight: bold; color: #1e293b; margin-bottom: 8px; font-size: 14px;">⚔️ Phân tích sâu cán cân lực lượng:</div>
            <div style="line-height: 1.7;">
                ${chiTietDanhGia.phanTichSau}
            </div>
          </div>
        </div>
      `;

      // Trích xuất an toàn cấu trúc Object từ Tamtai.gs truyền qua Code.gs
      let oTamTai = data.tamTai;   // object {isPham,...}
      let oKimLau = data.kimLau;
      let oHoangOc = data.hoangOc;

      // Loại bỏ thẻ span HTML nếu backend truyền nhầm nút badge, giữ lại chữ trần chuẩn mẫu
      let txtKimLauStatusPure = oKimLau.statusHTML.replace(/<[^>]*>/g, '').trim();
      let txtHoangOcStatusPure = oHoangOc.statusHTML.replace(/<[^>]*>/g, '').trim();

      // Phân định màu chữ trạng thái tự động (An toàn = Xanh, Phạm hạn = Đỏ)
      let bgTamTai = oTamTai.isPham ? "#dc2626" : "#16a34a";
      let txtTamTaiText = oTamTai.isPham ? "Phạm Tam Tai" : "An Toàn";
      let bgKimLau = (txtKimLauStatusPure === "An Toàn") ? "#16a34a" : "#dc2626";
      let bgHoangOc = (txtHoangOcStatusPure.includes("Xấu") || txtHoangOcStatusPure.includes("Sát") || txtHoangOcStatusPure.includes("Tử") || txtHoangOcStatusPure.includes("Hoang")) ? "#dc2626" : "#16a34a";

      let namDuocChon = document.getElementById("selectNamXemHan") ? document.getElementById("selectNamXemHan").value : new Date().getFullYear();

      let htmlVanHan = `<p style="font-size: 14px; color: #000000; margin: 0 0 12px 0; -webkit-font-smoothing: antialiased;">Vào năm được chọn <b>${namDuocChon}</b>, bạn đang ở mốc <b>${tuoiMu} tuổi mụ</b>. Lưu niên vận thế chuyển động:</p>`;
      
      htmlVanHan += `<table class="hanh-table" style="width: 100%; border-collapse: collapse; font-size: 13px; line-height: 1.6; background: #fff; border: 1px solid #94a3b8; -webkit-font-smoothing: antialiased;">
        <tr style="background-color: #f1f5f9; text-align: left; border-bottom: 2px solid #475569;">
          <th style="padding: 12px; color: #000000; font-weight: bold; width: 20%;">Hệ Thống Phân Tích</th>
          <th style="padding: 12px; color: #000000; font-weight: bold; width: 15%;">Trạng Thái</th>
          <th style="padding: 12px; color: #000000; font-weight: bold; width: 65%;">Hệ Quả Dự Báo</th>
        </tr>
        <tr style="border-bottom: 1px solid #cbd5e1;">
          <td style="padding: 12px; color: #000000; font-weight: bold">Vận Niên Thần Số</td>
          <td style="padding: 12px;"><span style="color: #fff; background: #7c3aed; padding: 4px 10px; border-radius: 4px; font-size: 12px; display: inline-block; letter-spacing: 0.5px;">Năm Số ${namCaNhan}</span></td>
          <td style="padding: 12px; color: #000000;"><b>${namCaNhanChon.ten}:</b> ${namCaNhanChon.heQua} ${namCaNhanChon.hanhDong}</td>
        </tr>
        <tr style="border-bottom: 1px solid #cbd5e1;">
          <td style="padding: 12px; color: #000000; font-weight: bold">Hạn Tam Tai</td>
          <td style="padding: 12px;"><span style="color: #fff; background: ${bgTamTai}; padding: 4px 10px; border-radius: 4px; font-size: 12px; display: inline-block;">${txtTamTaiText}</span></td>
          <td style="padding: 12px; color: #000000;">${oTamTai.isPham ? "Giai đoạn thử thách chu kỳ, cần cẩn trọng đầu tư mạo hiểm." : "Trường khí bình ổn."}</td>
        </tr>
        <tr style="border-bottom: 1px solid #cbd5e1;">
          <td style="padding: 12px; color: #000000; font-weight: bold">Hạn Kim Lâu</td>
          <td style="padding: 12px;"><span style="color: #fff; background: ${bgKimLau}; padding: 4px 10px; border-radius: 4px; font-size: 12px; display: inline-block;">${txtKimLauStatusPure}</span></td>
          <td style="padding: 12px; color: #000000;">${oKimLau.resultFull || "Không phạm Kim Lâu."}</td>
        </tr>
        <tr style="border-bottom: 1px solid #cbd5e1;">
          <td style="padding: 12px; color: #000000; font-weight: bold">Hạn Hoang Ốc</td>
          <td style="padding: 12px;"><span style="color: #fff; background: ${bgHoangOc}; padding: 4px 10px; border-radius: 4px; font-size: 12px; display: inline-block;">${txtHoangOcStatusPure}</span></td>
          <td style="padding: 12px; color: #000000;">${oHoangOc.obj ? oHoangOc.obj.moTa : "Trường khí bình ổn."}</td>
        </tr>
      </table>`;

      // Đổ bảng vào vùng chứa tổng
      if (document.getElementById('txtVanHanChiTiet')) {
        document.getElementById('txtVanHanChiTiet').innerHTML = htmlVanHan;
      }

      // Ma Trận chiến lược
      let isTamTai = (data.tamTai && typeof data.tamTai === 'object') ? data.tamTai.isPham : !!data.tamTai;
      let isKimLau = false;
      if (data.kimLau) {
        if (typeof data.kimLau === 'object') {
          isKimLau = data.kimLau.isPham || (data.kimLau.statusHTML && data.kimLau.statusHTML.includes("Phạm")) ? true : false;
        } else if (typeof data.kimLau === 'string') {
          isKimLau = data.kimLau.includes("Phạm") ? true : false;
        }
      }
      let isHoangOc = data.hoangOc ? (data.hoangOc.statusHTML || data.hoangOc.txtHoangOcStatus || "Nhất Cát") : "Nhất Cát";
      hoanThienMucHanhDongThucTe(namCaNhan, namXemHan, isTamTai, isKimLau, dungThan, isHoangOc);

      // Huyền Không + Cung Phi
      sinhHuyenKhongPhiTinh(huyenKhong, cungPhiLaSo);

      // List tháng theo năm Âm chọn
      sinhTodoListThang(namCaNhan, dungThan, hyThan);

      // Sự đồng điệu
      sinhGiaoDienNhanSuDoiTac(dungThan,hyThan);

      // Đại vận
      sinhGiaoDienDaiVanTimeline(lichDuong.nam, data.tuoiKhoiDaiVanThucTe, data.danhSachCanChiDaiVan, dungThan);

      // Vẽ biểu đồ Radar
      veBieuDoRadar(phanTramNguHanhMang);

      // Vẽ La Bàn
      khoiTaoLaBanSoduBatTrach(cungPhiLaSo);
      tuDongQuetCamBienLaBan();

      // Vẽ biểu đồ
      window.globalData = data;

      // Hiệu ứng cuộn
      if (!window.__khongCuon) document.getElementById('resultSection').scrollIntoView({ behavior: 'smooth' });
    }

    // Hàm chuyển đổi Tabs
    function openTab(tabId, btn) {
      // Ẩn tất cả nội dung
      let contents = document.getElementsByClassName("tab-content");
      for (let i = 0; i < contents.length; i++) {
        contents[i].style.display = "none";
        contents[i].classList.remove("active");
      }
      // Bỏ highlight tất cả các nút
      let buttons = document.getElementsByClassName("tab-btn");
      for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove("active");
      }
      // Hiển thị Tab được chọn
      document.getElementById(tabId).style.display = "block";
      document.getElementById(tabId).classList.add("active");
      if (btn) btn.classList.add("active");   // (trước đây dùng biến toàn cục `event`)
    }

    // Hàm tạo bảng màu
    function taoBangMau(chuoiMau) {
      if (!chuoiMau) return "";
      
      // Cắt chuỗi màu theo dấu phẩy thành mảng và duyệt qua từng màu để tạo HTML
      let mauArr = [];
  
      if (Array.isArray(chuoiMau)) {
        mauArr = chuoiMau.map(c => String(c).trim());
      } else if (typeof chuoiMau === "string") {
        mauArr = chuoiMau.split(",").map(c => c.trim());
      }
 
      return mauArr.map(c => {
        let maxHexMau = MA_HEX_MAU[c];
        
        return `
          <div style="display:inline-flex; align-items:center; margin-right:12px; margin-bottom:4px; vertical-align:middle;">
            <span style="display:inline-block; width:12px; height:12px; border-radius:50%; background-color:${maxHexMau}; border:1px solid #cbd5e1; box-shadow: 0 1px 2px rgba(0,0,0,0.1); margin-right:6px;"></span>
            <span style="font-weight:bold; font-size:13px; color:#334155;">${c}</span>
          </div>`;
      }).join("");
    }

    // Hàm lượng toán vẽ sóng hình Sin 9 năm chu kỳ cá nhân chuyên nghiệp
    function drawSVG() {
      if (!window.globalData || !window.globalData.thanSo) {
        return; 
      }

      let ts = window.globalData.thanSo;
      let currentYear = new Date().getFullYear();
      let namSinhGoc = parseInt(window.globalData.lichDuong.nam, 10);
      let tuoiDoiThuc = currentYear - namSinhGoc;

      // Lấy đỉnh được click chọn (Mặc định ban đầu là Đỉnh 1)
      let selectedPeak = window.currentSelectedPeak || { index: 1, ageLimit: ts.pyramid[0].tuoi, val: ts.pyramid[0].index };
      if (!selectedPeak) return;

      let idxDinh = selectedPeak.index; // 1, 2, 3, 4
      let ageEnd = selectedPeak.ageLimit + 1; // Ví dụ: Đỉnh 1 là mốc tuổi 33
      
      // CHUẨN HÓA MỐC TUỔI: Chu kỳ 9 năm thực tế chạy từ (ageEnd - 9) đến (ageEnd - 1)
      let ageStart = ageEnd - 9; 

      // Lấy giá trị Thần số (Số Đỉnh) của đỉnh hiện tại để tính độ cao Y động
      let soNangLuongDinh = parseInt(selectedPeak.val, 10) || 5;

      let widthCanvas = 750;
      let heightCanvas = 236;
      let buocNgangX = Math.floor(widthCanvas / 10); // Chia đều 10 khoảng cho 9 điểm nút phẳng

      let pathSongSin = "M ";
      let circleText = "";

      // Vòng lặp vẽ tịnh tiến trục tọa độ đồ thị từ năm số 1 đến năm số 9
      for (let i = 1; i <= 9; i++) {
        let x = i * buocNgangX;

        // Ma trận định vị Y hình sin chuẩn hóa: Năm 9 nhô cao nhất phụ thuộc vào số Đỉnh, Năm 4 và 7 rơi đáy trũng
        const trucY_NangLuong = {
          1: 130, // Khởi đầu
          2: 110, // Tiến bước
          3: 80,  // Mở mang
          4: 160, // ĐÁY TRŨNG 1
          5: 100, // Đột phá
          6: Math.max(40, 120 - (soNangLuongDinh * 6)), // Đỉnh phụ thuộc vào số năng lượng đỉnh đó
          7: 170, // ĐÁY TRŨNG 2
          8: Math.max(40, 100 - (soNangLuongDinh * 6)),
          9: Math.max(25, 90 - (soNangLuongDinh * 7))   // ĐỈNH ĐẠI CÁT CAO NHẤT
        };
        let y = trucY_NangLuong[i];

        // Tạo đường nối cong uốn lượn mượt mà (S Path)
        if (i === 1) {
          pathSongSin += `${x} ${y} `;
        } else {
          pathSongSin += `S ${x - buocNgangX / 2} ${y}, ${x} ${y} `;
        }

        let khoangCachNam = i - 1; 
        let tuoiMoc = ageStart + khoangCachNam;
        let namDuongLichMoc = namSinhGoc + tuoiMoc;

        // Đánh dấu năm tuổi hiện tại của User (Nếu tuổi thực của họ rơi trúng vào chu kỳ đỉnh này)
        let laNamHienTai = (tuoiDoiThuc === tuoiMoc);
        let mauCham = laNamHienTai ? "#ef4444" : (i === 4 || i === 7) ? "#dc2626" : (i === 8 || i === 9) ? "#10b981" : "#3b82f6";
        let banKinh  = laNamHienTai ? 7.5 : 4.5;

        let laNamTrung = (i === 4 || i === 7);
        let toaDoY_ChuNam = 190;   // nhãn tuổi/năm đặt hàng riêng ở đáy → không đè lên đường cong & vạch dẫn

        circleText += `
          <circle cx="${x}" cy="${y}" r="${banKinh}" fill="${mauCham}" stroke="${laNamHienTai ? '#ffffff' : 'none'}" stroke-width="2" />
          ${laNamHienTai ? `<circle cx="${x}" cy="${y}" r="13" fill="none" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="2,2" />` : ''}

          <text x="${x}" y="${toaDoY_ChuNam}" fill="${mauCham}" font-size="11" text-anchor="middle" font-weight="${laNamHienTai ? 'bold' : '600'}" class="bd-nhan">T.${tuoiMoc}${laNamHienTai ? ' ★' : ''}</text>
          <text x="${x}" y="${toaDoY_ChuNam + 14}" fill="${laNamHienTai ? '#1e293b' : '#64748b'}" font-size="10.5" text-anchor="middle" class="bd-nhan">${namDuongLichMoc}</text>
          <text x="${x}" y="${toaDoY_ChuNam + 29}" fill="${laNamHienTai ? '#1e293b' : '#94a3b8'}" font-size="10" text-anchor="middle" font-weight="${laNamHienTai ? 'bold' : 'normal'}">Năm ${i}</text>
        `;
      }

      // Xuất HTML tích hợp khung cuộn ngang siêu mượt cho App di động
      let htmlBieuDoTongHop = `
        <svg style="width:100%; height:${heightCanvas}px; display:block; background:#ffffff;" viewBox="0 0 ${widthCanvas} ${heightCanvas}">
          <line x1="${buocNgangX}" y1="30" x2="${buocNgangX * 9}" y2="30" stroke="#dcfce7" stroke-width="1" stroke-dasharray="2,2"/>
          <text x="${buocNgangX - 10}" y="34" fill="#16a34a" font-size="11" font-weight="bold" text-anchor="end">Đỉnh</text>

          <line x1="${buocNgangX}" y1="165" x2="${buocNgangX * 9}" y2="165" stroke="#fee2e2" stroke-width="1" stroke-dasharray="2,2"/>
          <text x="${buocNgangX - 10}" y="169" fill="#ef4444" font-size="11" font-weight="bold" text-anchor="end">Trũng</text>

          <line x1="${buocNgangX}" y1="188" x2="${buocNgangX * 9}" y2="188" stroke="#cbd5e1" stroke-width="1.2" />
          
          <path d="${pathSongSin}" fill="none" stroke="#e2e8f0" stroke-width="4.5" stroke-linecap="round" opacity="0.6" />
          <path d="${pathSongSin}" fill="none" stroke="#3b82f6" stroke-width="2" stroke-linecap="round" />

          ${circleText}
        </svg>
    `;

      // Bắn trực tiếp khối đồ họa SVG phẳng vào vùng chứa wrapper trong Modal của bạn
      let wrapper = document.getElementById("canvasChartWrapper");
      if (wrapper) wrapper.innerHTML = htmlBieuDoTongHop;
    }

    // Hàm mở Modal và kích hoạt vẽ biểu đồ
    function moModalBieuDo(indexDinh, tuoiDatDinh, soNangLuong) {
      let titleElement = document.getElementById("titleModalDinhCao");
      if (titleElement) {
        titleElement.innerHTML = `📊 <b>Biểu đồ tiến trình chu kỳ 9 năm — Đỉnh cao lần ${indexDinh} (Năm ${tuoiDatDinh} tuổi - Số ${soNangLuong})</b>`;
      }

      window.currentSelectedPeak = {
        index: indexDinh,
        ageLimit: tuoiDatDinh,
        val: soNangLuong
      };
      
      let modal = document.getElementById("modalBieuDoDinhCao");
      if (modal) {
        modal.style.display = "flex";
        drawSVG(); // Gọi hàm tự động vẽ đồ họa SVG hình sin
      }
    }

    // Hàm đóng Modal găm nút ✕
    function dongModalBieuDo() {
      let modal = document.getElementById("modalBieuDoDinhCao");
      if (modal) modal.style.display = "none";
    }

    let myRadarChart = null;
    // Hàm Vẽ Biểu đồ Radar Ngũ Hành
    function veBieuDoRadar(fullData) {
      const ctx = document.getElementById('radarChart').getContext('2d');
      
      const dataValues = (fullData && Array.isArray(fullData)) ? fullData : [0, 0, 0, 0, 0];

      // Xóa biểu đồ cũ nếu đã vẽ trước đó (tránh lỗi đè hình)
      if (myRadarChart !== null) {
        myRadarChart.destroy();
      }

      if (typeof Chart === 'undefined') {
        const cEl = document.getElementById('nguHanhChart');
        if (cEl && cEl.parentNode && !cEl.parentNode.querySelector('.chart-offline-note')) {
          const note = document.createElement('p');
          note.className = 'chart-offline-note';
          note.style.cssText = 'font-size:12.5px;color:#64748b;text-align:center;margin:8px 0 0;';
          note.textContent = 'Không tải được thư viện biểu đồ (Chart.js) — số liệu phân tích vẫn hiển thị đầy đủ.';
          cEl.parentNode.appendChild(note);
        }
        return;
      }
      myRadarChart = new Chart(ctx, {
        type: 'radar',
        data: {
          labels: ['Mộc (Sáng tạo) 🌳', 'Hỏa (Nhiệt huyết) 🔥', 'Thổ (Kiên định) ⛰️', 'Kim (Kỷ luật) ⚔️', 'Thủy (Linh hoạt) 🌊'],
          datasets: [{
            label: 'Trường khí chiếm tỉ lệ',
            data: dataValues,
            backgroundColor: 'rgba(59, 130, 246, 0.2)',
            borderColor: 'rgba(59, 130, 246, 1)',
            pointBackgroundColor: ['#10b981', '#ef4444', '#f59e0b', '#94a3b8', '#3b82f6'],
            pointBorderColor: '#fff',
            pointHoverBackgroundColor: '#fff',
            pointHoverBorderColor: 'rgba(59, 130, 246, 1)',
            borderWidth: 2,
          }]
        },
        options: {
          scales: {
            r: {
              angleLines: { color: 'rgba(0, 0, 0, 0.1)' },
              grid: { color: 'rgba(0, 0, 0, 0.1)' },
              pointLabels: { font: { size: 12, weight: 'bold' }, color: '#334155' },
              ticks: { display: false }, // Ẩn các con số chia vạch cho đẹp
              min: 0, // Gốc tọa độ
              beginAtZero: true, // Bắt đầu từ 0
            }
          },
          plugins: {
            legend: { display: false }
          }
        }
      });
    }

    // Hàm Ma Trận chiến lược
    function hoanThienMucHanhDongThucTe(namCaNhan, namXemHan, tamTai, kimLau, dungThan, hoangOc) {
      let strategyHTML = "";
      
      // Thần Số Học: 1, 3, 5, 8 là năm có lực đẩy mạnh
      let isTayTot = [1, 3, 5, 8].includes(namCaNhan);
      // Bát Tự
      let hoangOcXau = false;
      if (hoangOc) {
        let checkText = hoangOc.replace(/<[^>]*>/g, '').trim(); // Lọc sạch thẻ HTML nếu có
        if (checkText.includes("Sát") || checkText.includes("Tử") || checkText.includes("Hoang") || checkText.includes("Xấu")) {
          hoangOcXau = true;
        }
      }
      // Bát Tự: Không phạm Tam Tai và Kim Lâu mới thực sự an toàn
      let isDongTot = !tamTai && !kimLau && !hoangOcXau;

      let matrixStatus, matrixAction, badgeStyle;

      if (isTayTot && isDongTot) {
        matrixStatus = "🌟 THIÊN THỜI ĐỊA LỢI (Tây Tốt + Đông Tốt)";
        matrixAction = "<b>KÍCH HOẠT TỐI ĐA:</b> Vận thế đỉnh cao, tiến trình cá nhân thúc đẩy mạnh mà không bị cản trở bởi bất kì mốc hạn vĩ mô nào. Hãy mạnh dạn đầu tư, khởi sự kinh doanh, mở rộng quy mô. Cơ hội trúng quả lớn.";
        badgeStyle = "background: #10b981; color: white;";
      } else if (isTayTot && !isDongTot) {
        matrixStatus = "⚠️ THỜI CƠ ẨN RỦI RO (Tây Tốt + Đông Xấu)";
        matrixAction = "<b>TIẾN CÔNG DU KÍCH:</b> Năm cá nhân thôi thúc hành động mở mang nhưng lại vướng mốc hạn Bát tự (Thái Tuế/Tam Tai/Kim Lâu). Vẫn có thể mở rộng nhưng tuyệt đối chia nhỏ rủi ro, không tự đứng tên pháp lý, tránh ký kết giấy tờ lớn.";
        badgeStyle = "background: #f59e0b; color: white;";
      } else if (!isTayTot && isDongTot) {
        matrixStatus = "🛡️ TÍCH LŨY CHỜ THỜI (Tây Chậm + Đông Tốt)";
        matrixAction = "<b>TÁI CẤU TRÚC VỮNG CHẮC:</b> Trường năng lượng Đông phương bình ổn bảo vệ bạn, nhưng Thần số báo hiệu chu kỳ phát triển chậm lại. Đừng bung tiền đầu tư vội, hãy dùng dòng vốn để đi học, xây dựng quy trình, đào tạo nhân sự cốt lõi.";
        badgeStyle = "background: #3b82f6; color: white;";
      } else {
        matrixStatus = "⛔ GIĂNG BUỒM TRONG BÃO (Tây Xấu + Đông Xấu)";
        matrixAction = "<b>PHÒNG THỦ TUYỆT ĐỐI:</b> Chu kỳ Thần số trũng xuống cộng hưởng với mốc hạn hung hiểm của Bát Tự. Án binh bất động, giữ chặt dòng tiền mặt, nhẫn nhịn thị phi, tuyệt đối không vay mượn hay thay đổi công việc.";
        badgeStyle = "background: #ef4444; color: white;";
      }

      let textViDuThang = "";
      if (dungThan === "Thủy") textViDuThang = "các tháng Thân, Dậu, Hợi, Tý (tháng 7, 8, 10, 11 âm lịch)";
      else if (dungThan === "Mộc") textViDuThang = "các tháng Hợi, Tý, Dần, Mão (tháng 10, 11, 1, 2 âm lịch)";
      else if (dungThan === "Hỏa") textViDuThang = "các tháng Dần, Mão, Tỵ, Ngọ (tháng 1, 2, 4, 5 âm lịch)";
      else if (dungThan === "Thổ") textViDuThang = "các tháng Tỵ, Ngọ, Thìn, Tuất, Sửu, Mùi (tháng 4, 5, 3, 9, 12, 6 âm lịch)";
      else if (dungThan === "Kim") textViDuThang = "các tháng Thìn, Tuất, Sửu, Mùi, Thân, Dậu (tháng 3, 9, 12, 6, 7, 8 âm lịch)";

      strategyHTML += `
      <div style="font-weight:bold; margin-bottom:10px; color:#0d47a1; font-size:14px; -webkit-font-smoothing: antialiased;">📈 Ma Trận Chiến Lược Lưu Niên (Giao Thoa Đông Tây):</div>
      <div style="border: 1px solid #94a3b8; border-radius: 8px; padding: 15px; background: #fff; margin-bottom: 15px; box-shadow: 0 2px 4px rgba(0,0,0,0.02); -webkit-font-smoothing: antialiased;">
        <div style="font-size: 14px; margin-bottom: 12px;">
            <span style="padding: 5px 10px; border-radius: 4px; font-size:12px; letter-spacing:0.5px; font-weight:bold; ${badgeStyle}">${matrixStatus}</span>
        </div>
        <div style="font-size: 14px; color: #000000; line-height: 1.6; padding-left: 5px;">${matrixAction}</div>
      </div>
      
      <div style="font-weight:bold; margin-top:15px; margin-bottom:8px; color:#0d47a1; font-size:14px; -webkit-font-smoothing: antialiased;">⚡ Thời điểm kích hoạt cát khí tối ưu trong năm:</div>
      <p style="font-size:14px; margin:0 0 10px 0; color:#000000; line-height:1.6; font-weight: 500; -webkit-font-smoothing: antialiased;">Để tiến hành đại sự như khai trương, ký kết hợp đồng, mua sắm tài sản lớn, hãy ưu tiên lựa chọn các khung tháng âm lịch mang năng lượng bổ trợ trực tiếp cho Dụng thần <b style="color:#b91c1c; font-size:15px;">${dungThan}</b> của bạn:</p>
      <ul style="font-size:14px; margin-top:5px; padding-left:20px; color:#000000; line-height:1.6; font-weight: 500; -webkit-font-smoothing: antialiased;">
        <li style="margin-bottom:6px;"><b>Tháng vượng năng lượng Dụng thần:</b> Các tháng có địa chi thuộc nhóm sinh trợ hoặc đồng hành mạnh với hành <b style="color:#b91c1c;">${dungThan}</b>. (<span style="color:#2563eb; font-weight:bold;">Ví dụ thực tế lá số:</span> Ưu tiên chọn ${textViDuThang}).</li>
        <li><b>Hành động thực tế:</b> Chọn ngày hoàng đạo trong các tháng này để thực hiện giao dịch cốt lõi nhằm trung hòa các xung sát vĩ mô.</li>
      </ul>`;

      const oBoxContent = document.getElementById("contentHanhDongThucTe");
      if (oBoxContent) {
        oBoxContent.innerHTML = strategyHTML;
      }
    }

    function sinhTodoListThang(personalYear, dungThanTruyenVao, hyThanTruyenVao) {
      let listHTML = "<h5 style='color:#0d47a1; margin-bottom:15px; text-transform: uppercase; font-size:15px; -webkit-font-smoothing: antialiased;'>📋 KẾ HOẠCH HÀNH ĐỘNG 12 THÁNG (Giao Thoa Thần Số & Bát Tự)</h5>";
      listHTML += "<div style='display:grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap:15px; -webkit-font-smoothing: antialiased;'>";
        
      // Quy chuẩn 12 tháng Âm lịch / Tiết khí theo Địa Chi và Ngũ Hành của bạn
      const hanhChiThang = ["Mộc", "Mộc", "Thổ", "Hỏa", "Hỏa", "Thổ", "Kim", "Kim", "Thổ", "Thủy", "Thủy", "Thổ"];
      const tenChiThang = ["Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi", "Tý", "Sửu"];
      
      // ÉP GIÁ TRỊ AN TOÀN CHỐNG LỖI BIẾN MỒ CÔI
      let dungThanXuLy = dungThanTruyenVao || "Thủy";
      let hyThanXuLy = hyThanTruyenVao || "Mộc";

      // Khắc tinh của Dụng Thần (Kỵ Thần cơ bản)
      const hanhKhac = { "Kim": "Hỏa", "Mộc": "Kim", "Thủy": "Thổ", "Hỏa": "Thủy", "Thổ": "Mộc" };
      let kyThan = hanhKhac[dungThanXuLy];

      for(let m = 1; m <= 12; m++) {
        // 1. Dữ liệu Thần Số Học (Thuật toán rút gọn số từ 1 đến 9 nội bộ an toàn, không lo thiếu hàm phụ)
        let tongThangTho = parseInt(personalYear, 10) + m;
        let personalMonth = tongThangTho;
        while (personalMonth > 9) {
          let subTong = 0;
          let chuoi = personalMonth.toString();
          for (let i = 0; i < chuoi.length; i++) {
            subTong += parseInt(chuoi[i], 10);
          }
          personalMonth = subTong;
        }

        let action = "";
        switch(personalMonth) {
          case 1: action = "Lên kế hoạch mới, bắt đầu dự án, quyết đoán khởi sự."; break;
          case 2: action = "Ngoại giao, chờ đợi thời cơ, củng cố các mối quan hệ."; break;
          case 3: action = "Hành động sáng tạo, giao tiếp, tiệc tùng xã giao."; break;
          case 4: action = "Siết chặt kỷ luật, kiểm tra tài chính, dọn dẹp hệ thống."; break;
          case 5: action = "Linh hoạt thay đổi, du lịch, thử thách điều mới lạ."; break;
          case 6: action = "Chăm lo gia đình, xử lý chuyện nhà cửa, kết nối tình cảm."; break;
          case 7: action = "Học hỏi, rút lui chiến lược, chăm sóc sức khỏe tinh thần."; break;
          case 8: action = "Thu hoạch tài chính, ký kết hợp đồng, mua bán tài sản lớn."; break;
          case 9: action = "Dọn dẹp quá khứ, kết thúc dự án cũ, hoạt động từ thiện."; break;
        }
            
        // 2. Dữ liệu Bát Tự (Phương Đông)
        let hanhThang = hanhChiThang[m-1];
        let chiThang = tenChiThang[m-1];
        let phongThuyStatus, phongThuyBg, loiKhuyenDongTay;

        // A. TRƯỜNG HỢP THÁNG ĐẠI CÁT / CÁT (Hành tháng trùng Dụng Thần hoặc Hỷ Thần)
        if (hanhThang === dungThanXuLy || hanhThang === hyThanXuLy) {
            phongThuyStatus = `🌟 ĐẠI CÁT (Vượng ${hanhThang})`;
            phongThuyBg = "background: #dcfce7; color: #15803d; border: 1px solid #4ade80;";
            
            // Tự động khớp lời khuyên theo bản chất hành động Thần số học
            if ([1, 3, 5, 8].includes(personalMonth)) {
              loiKhuyenDongTay = "<b>THỜI CƠ VÀNG:</b> Khí tháng Đông phương trợ lực tối cao cộng hưởng với lực đẩy mạnh mẽ của Tây phương. Hãy quyết đoán bung lụa triển khai kế hoạch lớn, cơ hội trúng quả đậm.";
            } else {
              loiKhuyenDongTay = "<b>CÁT KHÍ BÌNH ỔN:</b> Bản mệnh nhận được sinh lực lớn từ vũ trụ, tinh thần sáng suốt. Thích hợp để củng cố nội lực, ngoại giao xây dựng đồng minh bền vững.";
            }
        } 
        // B. TRƯỜNG HỢP THÁNG HUNG / ĐẠI HUNG (Tháng Hỏa thiêu đốt hoặc Tháng Thổ chặn Thủy)
        else if (hanhThang === kyThan || [4, 5].includes(m)) { 
            // Ép tháng 4, 5 (Tỵ, Ngọ) thuộc hành Hỏa chuyển sang cảnh báo Hung do làm tiêu hao Mộc
            phongThuyStatus = `⛔ HUNG HẠN (Khắc Bản Mệnh)`;
            phongThuyBg = "background: #fee2e2; color: #b91c1c; border: 1px solid #f87171;";
            
            if ([1, 3, 5, 8].includes(personalMonth)) {
              loiKhuyenDongTay = "<b>TIẾN CÔNG DU KÍCH:</b> Thần số thôi thúc hành động nhưng khí tháng phong thủy xung khắc nặng. Tuyệt đối không tự đứng tên khởi công, chia nhỏ dòng vốn, làm việc gì cũng phải có phương án phòng hờ.";
            } else {
              loiKhuyenDongTay = "<b>PHÒNG THỦ TUYỆT ĐỐI:</b> Khí tháng kìm hãm nguyên khí. Án binh bất động, thủ thế giữ chặt tiền mặt, nhẫn nhịn thị phi công sở, tập trung chăm sóc sức khỏe bản thân.";
            }
        } 
        // C. TRƯỜNG HỢP CÁC THÁNG BÌNH HÒA CÒN LẠI (Hành Kim sinh Thủy - Rất tốt cho bạn)
        else {
            // Vì Kim sinh Thủy (Dụng thần của bạn) nên tháng Kim (Thân, Dậu - tháng 7, 8) thực chất là tháng Cát tinh cứu viện
            if (hanhThang === "Kim") {
              phongThuyStatus = `🌟 CÁT TINH (Kim sinh ${dungThanXuLy})`;
              phongThuyBg = "background: #eff6ff; color: #1d4ed8; border: 1px solid #93c5fd;";
              loiKhuyenDongTay = "<b>QUÝ NHÂN TRỢ LỰC:</b> Khí tháng Kim sinh Thủy bơm nguồn sinh khí dồi dào giải vây tai ách. Tinh thần hanh thông, thích hợp ký kết hợp đồng, mua bán tài sản lớn.";
            } else {
              phongThuyStatus = `⚖️ BÌNH HÒA (${hanhThang})`;
              phongThuyBg = "background: #f1f5f9; color: #000000; border: 1px solid #cbd5e1;";
              loiKhuyenDongTay = "Trường khí tháng bình ổn, không xung không khắc. Mọi thành bại phụ thuộc 100% vào nỗ lực tự thân của bạn.";
            }
        }

        // 3. HIỂN THỊ UI SẮC NÉT (Ép cứng màu chữ đen kịt #000000, tăng line-height lên 1.6)
        listHTML += `
          <div style='background:#fff; border: 1px solid #94a3b8; border-left: 4px solid #1d4ed8; padding:15px; border-radius:8px; box-shadow: 0 2px 4px rgba(0,0,0,0.02);'>
            <div style='display:flex; justify-content:space-between; align-items: center; margin-bottom: 12px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px;'>
              <b style='color:#000000; font-size:14px;'>Tháng ${m} ÂL (${chiThang})</b>
              <span style='font-size:11px; padding: 4px 8px; border-radius: 4px; font-weight:bold; ${phongThuyBg} '>${phongThuyStatus}</span>
            </div>
            <div style='font-size:14px; color:#000000; margin-bottom: 10px; line-height:1.6;'>
              <b style='color:#7c3aed; '>🎯 Số ${personalMonth} (Tây):</b> ${action}
            </div>
            <div style='font-size:13.5px; color:#000000; background: #f8fafc; padding: 10px; border-radius: 4px; border:1px solid #e2e8f0; line-height:1.6; '>
              <b style="color:#0f172a;">☯️ Hợp nhất Đông Tây:</b> ${loiKhuyenDongTay}
            </div>
          </div>`;
      }
      listHTML += "</div>";
      
      let todoContainer = document.getElementById("todoThang");
      todoContainer.innerHTML = listHTML;
    }

    function sinhHuyenKhongPhiTinh(huyenKhongData, cungPhiCuaBan) {
      if (!huyenKhongData || !huyenKhongData.mangSaoPhuongVi) return;

      // 1. CHUYỂN ĐỔI MẢNG PHẲNG TỪ SERVER THÀNH ĐỐI TƯỢNG PHITINH KHÓA HƯỚNG THEO CẤU TRÚC CŨ
      const mangSao = huyenKhongData.mangSaoPhuongVi;
      const phiTinh = {
        "Đông Nam": mangSao[0], "Nam": mangSao[1], "Tây Nam": mangSao[2],
        "Đông": mangSao[3],     "Trung Cung": mangSao[4], "Tây": mangSao[5],
        "Đông Bắc": mangSao[6], "Bắc": mangSao[7],     "Tây Bắc": mangSao[8]
      };

      // Thứ tự phân bổ chuẩn theo lưới ma trận Lạc Thư 3x3 của bạn
      const huongGrid = ["Đông Nam", "Nam", "Tây Nam", "Đông", "Trung Cung", "Tây", "Đông Bắc", "Bắc", "Tây Bắc"];
      const huongXet = ["Trung Cung", "Đông", "Tây", "Nam", "Bắc", "Đông Nam", "Tây Nam", "Đông Bắc", "Tây Bắc"];

      let saoVuong = 9; 
      let saoSinh  = 1; 
      let saoTien  = 2;
      let namXemHanDONG = parseInt(huyenKhongData.nam, 10);
      let tenVanChuan;

      // Tam Nguyên Cửu Vận: mỗi vận 20 năm, Vận 1 bắt đầu từ 1864 (Vận 9: 2024–2043)
      let van = (((Math.floor((namXemHanDONG - 1864) / 20)) % 9) + 9) % 9 + 1;
      saoVuong = van; saoSinh = van % 9 + 1; saoTien = saoSinh % 9 + 1;
      tenVanChuan = "Đại Vận " + van;

      let dictionary = {
        1: { ten: "Nhất Bạch (Thủy)", type: "Cát", yNghia: "Đào hoa, nhân duyên, học hành và cơ hội thăng tiến nhẹ.", nguyenLy: "Thủy cần Kim sinh trợ hoặc Thủy đồng hành để kích hoạt.", giaiPhap: "Đặt vật phẩm bằng kim loại (đồng hồ cơ, chuông gió) hoặc hồ nước nhỏ, phong thủy luân." },
        2: { ten: "Nhị Hắc (Thổ)", type: "Hung", yNghia: "Bệnh phù, tai ách, sức khỏe suy giảm (Tuy nhiên sang Vận 9 khí xấu đã bắt đầu suy giảm).", nguyenLy: "Dùng Kim để xì hơi (rút bớt) năng lượng xấu của Thổ (Thổ sinh Kim).", giaiPhap: "Đặt tiền xu đồng, hồ lô bằng đồng hoặc thảm màu xám/trắng. Tuyệt đối tránh màu Đỏ (Hỏa)." },
        3: { ten: "Tam Bích (Mộc)", type: "Hung", yNghia: "Thị phi, tranh chấp, rắc rối pháp lý, cãi vã o ép.", nguyenLy: "Dùng Hỏa để tiết chế năng lượng Mộc (Mộc sinh Hỏa).", giaiPhap: "Đặt đèn sáng, thảm màu đỏ, hồng hoặc các vật phẩm có hình tam giác/nhọn." },
        4: { ten: "Tứ Lục (Mộc)", type: "Bình", yNghia: "Văn xương, thi cử, nghệ thuật (tuy nhiên Vận 9 hơi thoái khí nhẹ).", nguyenLy: "Mộc cần Thủy dưỡng hoặc Mộc đồng hành để duy trì năng lượng.", giaiPhap: "Đặt 4 cành trúc phú quý trồng trong nước hoặc thảm màu xanh lá." },
        5: { ten: "Ngũ Hoàng (Thổ)", type: "Đại Hung", yNghia: "Đại Sát - Tai họa lớn, phá tài, rủi ro biến động mọi mặt.", nguyenLy: "Hung tinh mạnh nhất, cần tĩnh không cần động. Dùng Kim mạnh để tiết chế Thổ.", giaiPhap: "Treo chuông gió kim loại 6 ống. KHÔNG động thổ, đập phá hay bật nhạc ồn ào tại đây." },
        6: { ten: "Lục Bạch (Kim)", type: "Cát", yNghia: "Quyền lực, sự nghiệp, quý nhân đại cát phù trợ.", nguyenLy: "Kim cần Thổ dưỡng hoặc Kim đồng hành để vượng khí.", giaiPhap: "Đặt vật phẩm bằng gốm sứ, đá phong thủy tự nhiên (Thổ) hoặc quả cầu thạch anh vàng." },
        7: { ten: "Thất Xích (Kim)", type: "Hung", yNghia: "Phá tài, thất thoát của cải, trộm cắp, tổn thương bằng kim loại.", nguyenLy: "Dùng Thủy để tiết chế tính sát phạt của Kim (Kim sinh Thủy).", giaiPhap: "Đặt một ly nước tĩnh (thay nước sạch hàng ngày) hoặc vật phẩm/thảm màu xanh dương, đen." },
        8: { ten: "Bát Bạch (Thổ)", type: "Cát", yNghia: "Tài lộc, thịnh vượng (Thoái khí nhẹ ở Vận 9 nhưng bản chất vẫn tốt).", nguyenLy: "Thổ cần Hỏa sinh trợ để gia tăng vượng khí.", giaiPhap: "Đặt đèn sáng ấm, đồ gốm sứ màu đỏ/tím, hoặc tỳ hưu/thiềm thừ bằng ngọc." },
        9: { ten: "Cửu Tử (Hỏa)", type: "Đại Cát", yNghia: "Đương vượng Tài Tinh - Hỷ khánh, bùng nổ tài lộc, đón nhận tin vui.", nguyenLy: "Hỏa cần Mộc sinh trợ để ngọn lửa cháy rực rỡ nhất.", giaiPhap: "Tuyệt đối giữ sạch sẽ. Đặt cây xanh tươi tốt (Mộc) hoặc đèn sáng (Hỏa) để thúc đẩy dòng tiền." }
      };

      // 2. THIẾT LẬP NĂM VÀ BẢN ĐỒ NGŨ HÀNH GIAO THOA CUNG PHI
      let hanhBanMenh = HANH_CUNG_PHI[cungPhiCuaBan];
      
      // 3. TỰ ĐỘNG XÂY DỰNG MẢNG LUẬN GIẢI CÁ NHÂN HÓA LẬP TRÌNH ĐỘNG ĐA PHƯƠNG VỊ
      let luanGiaiCungPhiDong = {};
      for (let s = 1; s <= 9; s++) {
        let saoGoc = dictionary[s];
        let hanhSao = HANH_CUA_SAO[s];
        let nguyenLyText = "";
        let typeMoi = saoGoc.type;

        if (hanhSao === hanhBanMenh) {
          nguyenLyText = `Sao hành ${hanhSao} gặp Cung Phi ${cungPhiCuaBan} đạt thế [Tỷ Hòa] - Đồng hành trợ khí, giữ trường khí ổn định.`;
        } else if (QUY_LUAT_SINH[hanhSao] === hanhBanMenh) {
          nguyenLyText = `Sao hành ${hanhSao} gặp Cung Phi ${cungPhiCuaBan} đạt thế [Sinh Nhập] - Khí của sao bồi bổ sinh lực trọn vẹn cho bạn.`;
        } else if (QUY_LUAT_SINH[hanhBanMenh] === hanhSao) {
          nguyenLyText = `Sao hành ${hanhSao} gặp Cung Phi ${cungPhiCuaBan} đạt thế [Sinh Xuất] - Bản mệnh phải tiết khí nuôi sao, dễ gây lao lực.`;
        } else if (QUY_LUAT_KHAC[hanhSao] === hanhBanMenh) {
          nguyenLyText = `Sao hành ${hanhSao} gặp Cung Phi ${cungPhiCuaBan} đạt thế [Khắc Nhập - NGUY HIỂM] - Sát khí từ sao xung khắc trực diện cung mệnh ${hanhBanMenh}.`;
        } else if (QUY_LUAT_KHAC[hanhBanMenh] === hanhSao) {
          nguyenLyText = `Sao hành ${hanhSao} gặp Cung Phi ${cungPhiCuaBan} đạt thế [Khắc Xuất] - Bạn lao lực gánh vác mới chế ngự được khí sao.`;
        }

        if (s === 5) {
          typeMoi = "Đại Hung (Sát Khí)"; // Ngũ Hoàng luôn luôn khóa chặt Đại Hung tối cao
        } 
        else if (s === saoVuong) {
          typeMoi = "Đại Cát (Đương Vượng)"; // Sao Đương Vượng đắc thời tối thượng
        } 
        else if (s === saoSinh) {
          typeMoi = "Cát Tinh (Sinh Khí)"; // Sao Sinh Khí cát tường tương lai
        } 
        else if (s === saoTien) {
          // Sao Tiến Khí nếu bị khắc nhập thì hạ bậc xuống Hung nhẹ, nếu không thì giữ Cát
          if (QUY_LUAT_KHAC[hanhSao] === hanhBanMenh) {
            typeMoi = "Hung Tinh (Suy Khí)"; 
          } else {
            typeMoi = "Cát Tinh (Tiến Khí)";
          }
        } 
        else if (s === 2) {
          typeMoi = "Hung Tinh (Bệnh Phù)"; // Nhị Hắc khi không đắc thời vận luôn là Bệnh Phù
        } 
        else if (QUY_LUAT_KHAC[hanhSao] === hanhBanMenh) {
          typeMoi = "Đại Hung (Xung Khắc)"; // Các sao suy tử khác lao vào khắc bản mệnh
        } 
        else if (QUY_LUAT_SINH[hanhSao] === hanhBanMenh) {
          typeMoi = "Cát Tinh (Tương Sinh)"; // Sao bình thường nhưng sinh trợ cho Cung Phi
        } 
        else {
          typeMoi = "Bình Hòa / Tiết Khí"; // Các phương vị trung tính, an toàn ổn định
        }

        let tieuDeGiaiPhap = (typeMoi.includes("Hung") || s === 5 || s === 2) 
          ? `🚨 <b>BIỆN PHÁP HÓA GIẢI:</b> ` 
          : `🔥 <b>PHƯƠNG PHÁP KÍCH HOẠT:</b> `;

        luanGiaiCungPhiDong[s] = {
          ten: saoGoc.ten,
          type: typeMoi,
          yNghia: saoGoc.yNghia,
          nguyenLy: nguyenLyText,
          giaiPhap: tieuDeGiaiPhap + saoGoc.giaiPhap
        };
      }

      // 4. HÀM TẠO ĐỊNH DẠNG MÀU BADGE ĐẬM ĐÀ, KHÔNG MỜ SƯƠNG
      function getStyleByStatus(type) {
        let t = type || "Bình Hòa";
        if (t.includes("Đại Cát") || t.includes("Đương Vượng")) {
          return { border: "#059669", bg: "#ecfdf5", text: "#047857", badgeBg: "#a7f3d0", tag: t };
        }
        if (t.includes("Cát Tinh") || t.includes("Cát")) {
          return { border: "#10b981", bg: "#f0fdf4", text: "#15803d", badgeBg: "#bbf7d0", tag: t };
        }
        if (t.includes("Đại Hung") || t.includes("Sát Khí")) {
          return { border: "#dc2626", bg: "#fef2f2", text: "#991b1b", badgeBg: "#fee2e2", tag: t };
        }
        if (t.includes("Hung Tinh") || t.includes("Hung") || t.includes("Suy Khí")) {
          return { border: "#ea580c", bg: "#fff7ed", text: "#c2410c", badgeBg: "#ffedd5", tag: t };
        }
        return { border: "#94a3b8", bg: "#f8fafc", text: "#000000", badgeBg: "#e2e8f0", tag: "Bình Hòa" };
      }

      // 5. VẼ LƯỚI MA TRẬN 9 Ô KHUNG Ô THẺ SẮC NÉT (MÀU CHỮ #000000 ĐẬM ĐÀ)
      let gridHTML = "";
      huongGrid.forEach(huong => {
        let sao = phiTinh[huong];
        let info = luanGiaiCungPhiDong[sao];
        let st = getStyleByStatus(info.type);
        
        gridHTML += `
          <div class="hk-cell" style="border: 1px solid ${st.border}; background: ${st.bg};">
            <div class="hk-direction">${huong}</div>
            <div class="hk-star" style="color: ${st.text};">${sao}</div>
            <div class="hk-status" style="background: ${st.badgeBg}; color: ${st.text};">${st.tag}</div>
          </div>
        `;
      });
      document.getElementById("gridPhiTinh").innerHTML = gridHTML;

      // 6. TẠO DANH SÁCH CHI TIẾT DẠNG THẺ ĐA CỘT CỰC ĐẸP (TỐI ƯU TƯƠNG PHẢN CHỐNG MỜ CHỮ)
      let phiTinhDetails = `<b style='color:#0d47a1; font-size:14.5px; display:block; margin-bottom:12px; -webkit-font-smoothing: antialiased;'>🧭 Ma trận phân tích phương vị và Cung Phi [${cungPhiCuaBan} - Hành ${hanhBanMenh}] năm ${huyenKhongData.nam}:</b>`;
      phiTinhDetails += "<div style='display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 12px; -webkit-font-smoothing: antialiased;'>";
      
      huongXet.forEach(huong => {
        let sao = phiTinh[huong];
        let info = luanGiaiCungPhiDong[sao];
        let st = getStyleByStatus(info.type);

        // ÉP MÀU CHỮ VỀ ĐEN TUYỆT ĐỐI #000000, TÁCH BIỆT Ý NGHĨA - NGUYÊN LÝ - GIẢI PHÁP
        phiTinhDetails += `
          <div style='background: ${st.bg}; border-left: 5px solid ${st.border}; padding: 12px; border-radius: 6px; border-top: 1px solid #94a3b8; border-right: 1px solid #94a3b8; border-bottom: 1px solid #94a3b8; box-shadow: 0 2px 4px rgba(0,0,0,0.01);'>
            <div style='font-size: 14px; font-weight: bold; color: #000000; margin-bottom: 8px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;'>
              📍 Góc ${huong} (Sao ${info.ten} - <span style="color: ${st.text};">${info.type}</span>)
            </div>
            <div style='font-size: 14px; color: #000000; margin-bottom: 6px; line-height:1.6;'><b>Ý nghĩa:</b> ${info.yNghia}</div>
            <div style='font-size: 13.5px; color: #000000; margin-bottom: 8px; font-style: italic; line-height:1.6; background: rgba(255,255,255,0.4); padding: 4px; border-radius:4px;'><b>Nguyên lý:</b> ${info.nguyenLy}</div>
            <div style='font-size: 14px; color: #000000; background: #ffffff; padding: 6px 8px; border-radius: 4px; border: 1px dashed ${st.border}; line-height:1.6; '>${info.giaiPhap}</div>
          </div>
        `;
      });
      phiTinhDetails += "</div>";
      
      document.getElementById("txtLuanPhiTinh").innerHTML = phiTinhDetails;
    }

    function sinhGiaoDienNhanSuDoiTac(dungThan, hyThan) {
      let textDoiTacTot = "";
      let textKyThan = "";

      let quyTacData = MA_TRAN_QUY_TAC_NHAN_SU[dungThan] || MA_TRAN_QUY_TAC_NHAN_SU["Thủy"];

      let nhansuHTML = `
        <div style="color: #000000; font-size: 14px; line-height: 1.6; font-weight: 500; -webkit-font-smoothing: antialiased;">
          <p style="margin: 0 0 10px 0;">Nguyên tắc phối hợp đối tác dựa trên sa bàn Ngũ hành Nhật Chủ thực tế:</p>
          <div style="margin-bottom: 8px; background: #f0fdf4; border-left: 4px solid #16a34a; padding: 10px; border-radius: 0 6px 6px 0;">
            <span style="color: #15803d; font-weight: 800; display: block; margin-bottom: 2px;">🟢 Nhóm Đối Tác Cộng Hưởng (Cát Lành):</span>
            <span style="color: #000000;">${quyTacData.tot} Trường khí này giúp thông suốt bế tắc tài chính.</span>
          </div>
          <div style="background: #fef2f2; border-left: 4px solid #dc2626; padding: 10px; border-radius: 0 6px 6px 0;">
            <span style="color: #b91c1c; font-weight: 800; display: block; margin-bottom: 2px;">🔴 Nhóm Nhân Sự Xung Xát (Cần Sàng Lọc):</span>
            <span style="color: #000000;">${quyTacData.ky} Cần thiết lập cơ chế giám sát điều khoản giấy tờ pháp lý chặt chẽ.</span>
          </div>
        </div>
      `;
      if (document.getElementById("contentDongDieuNhanSu")) {
        document.getElementById("contentDongDieuNhanSu").innerHTML = nhansuHTML;
      }
    }

    function sinhGiaoDienDaiVanTimeline(namSinhUser, tuoiKhoiVanChuanServer, mangDaiVanServer, dungThanLaSo) {
      let yBirth = parseInt(namSinhUser, 10);
      
      // ÉP CON SỐ TUỔI KHỞI ĐẠI VẬN ĐỘNG TRUYỀN TỪ SERVER SANG
      let tuoiKhoiVan = parseInt(tuoiKhoiVanChuanServer, 10);
      let dungThanXuLy = dungThanLaSo;


      let currentYear = new Date().getFullYear();
      let timelineHTML = `<div style="display: flex; flex-direction: column; gap: 12px; margin-top: 10px; -webkit-font-smoothing: antialiased;">`;

      for (let i = 0; i < 6; i++) {
        let tuoiBatDau = tuoiKhoiVan + (i * 10);
        let tuoiKetThuc = tuoiBatDau + 9;
        
        // Thuật toán tịnh tiến dải năm Dương lịch bám theo mốc tuổi động
        let namBatDau = yBirth + tuoiBatDau - 1;
        let namKetThuc = namBatDau + 9;

        let isCurrent = (currentYear >= namBatDau && currentYear <= namKetThuc);

        let canChiGiaoThoa = mangDaiVanServer[i].canChi;
        let hanhDaiVanGoc = mangDaiVanServer[i].hanh;

        let nhanXetMenhVan = "";
        if (hanhDaiVanGoc === dungThanXuLy) {
          nhanXetMenhVan = `<span style="color:#16a34a; font-weight:bold;">🌟 ĐẮC THỜI (Vượng Dụng Thần)</span> - Chu kỳ 10 năm đắc địa, bản mệnh nhận được trường khí trợ lực tối cao từ vũ trụ. Thuận lợi triển khai các kế hoạch vĩ mô, danh tài lưỡng đắc.`;
        } else if (QUY_LUAT_SINH[hanhDaiVanGoc] === dungThanXuLy) {
          nhanXetMenhVan = `<span style="color:#2563eb; font-weight:bold;">🌟 TƯƠNG SINH (${hanhDaiVanGoc} sinh ${dungThanXuLy})</span> - Đại vận cát lành, có quý nhân ẩn danh nâng đỡ sau rèm. Khai thông hoàn toàn các bế tắc tiền tài cũ, sức khỏe dồi dào, gia đạo an yên.`;
        } else if (QUY_LUAT_KHAC[hanhDaiVanGoc] === dungThanXuLy) {
          nhanXetMenhVan = `<span style="color:#dc2626; font-weight:bold;">⚠️ HUNG KHẮC (${hanhDaiVanGoc} khắc ${dungThanXuLy})</span> - Trường khí của vận kìm hãm mạch nước Dụng thần cứu mạng. Khuyên đương số cần thủ thế phòng thủ, siết chặt kỷ luật tài chính, bảo toàn lực lượng.`;
        } else {
          nhanXetMenhVan = `Trường khí đại vận bình ổn, không xung không khắc. Mọi thành bại lớn nhỏ phụ thuộc hoàn toàn vào nỗ lực thực chiến kiên trì của tự thân đương số.`;
        }

        timelineHTML += `
        <div style="display: flex; border: 1px solid ${isCurrent ? "var(--primary)" : "#cbd5e1"}; border-left: 5px solid ${isCurrent ? "var(--primary)" : "#64748b"}; border-radius: 6px; background: ${isCurrent ? "#f0f7ff" : "#ffffff"}; padding: 12px; box-shadow: ${isCurrent ? "0 4px 6px rgba(0,0,0,0.02)" : "none"}; transition: all 0.2s;">
          <div style="width: 125px; flex-shrink: 0; display: flex; flex-direction: column; justify-content: center;">
            <b style="font-size: 14px; color: #000000;">Năm ${namBatDau}-${namKetThuc}</b>
            <span style="font-size: 11.5px; color: #475569; margin-top: 2px; font-weight: bold;">(${tuoiBatDau} - ${tuoiKetThuc} tuổi)</span>
            ${isCurrent ? `<span style="font-size: 10px; background: var(--primary); color: #fff; padding: 2px 5px; border-radius: 3px; font-weight: bold; width: fit-content; margin-top: 5px; letter-spacing:0.3px;">ĐƯƠNG ĐẠI VẬN</span>` : ""}
          </div>
          
          <!-- Khối ruột mô tả chi tiết chứa Can Chi Mệnh Đại vận độc quyền của bạn -->
          <div style="flex-grow: 1; padding-left: 12px; border-left: 1px dashed #cbd5e1;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:4px; margin-bottom: 4px;">
              <b style="font-size: 14.5px; color: #000000; font-weight: bold;">${i + 1}. ${NOI_DUNG_VAN[i].title}</b>
              <span style="font-size:11px; background:#f1f5f9; color:#0f172a; padding:2px 6px; border-radius:4px; border:1px solid #cbd5e1; font-weight:bold;">Vận: ${canChiGiaoThoa} (${hanhDaiVanGoc})</span>
            </div>
            <p style="font-size: 13.5px; color: #000000; margin: 0 0 6px 0; line-height: 1.5; font-weight: bold;">${NOI_DUNG_VAN[i].desc}</p>
            <div style="font-size: 12.5px; color: #000000; background: rgba(255,255,255,0.5); padding: 4px 6px; border-radius:4px; border:1px dashed #cbd5e1; font-weight: bold;">
              <b>☯️ Bản mệnh tương tác:</b> ${nhanXetMenhVan}
            </div>
          </div>
        </div>
      `;
      }

      timelineHTML += `</div>`;
      document.getElementById("listDaiVan").innerHTML = timelineHTML;
    }

    // Vẽ La Bàn 2D
    // Biến toàn cục lưu giữ trạng thái Cát/Hung của 8 hướng để thuật toán AI quét độ
    let MA_TRAN_QUET_LA_BAN_HIEN_TAI = {};

    // 1. Hàm nhuộm màu đĩa và nạp text Bát Trạch (Gọi chạy từ hàm loadAllData)
    function khoiTaoLaBanSoduBatTrach(cungPhiCuaBan) {
      let cung = cungPhiCuaBan || "Khảm";
      let saoBao = MA_TRAN_BAT_TRACH_QUY_CHUAN[cung] || MA_TRAN_BAT_TRACH_QUY_CHUAN["Khảm"];
      MA_TRAN_QUET_LA_BAN_HIEN_TAI = {}; // Reset

      for (let hKey in saoBao) {
        let nameSao = saoBao[hKey];
        let txtElement = document.getElementById("lbl-" + hKey);
        let pathElement = document.getElementById("arc-" + hKey);

        if (txtElement) txtElement.textContent = nameSao;

        // Phân định nhãn Tốt (true) / Xấu (false) phục vụ hệ thống điều hướng
        let isGoodHuong = nameSao.includes("Sinh Khí") || nameSao.includes("Diên Niên") || nameSao.includes("Thiên Y") || nameSao.includes("Phục Vị");
        MA_TRAN_QUET_LA_BAN_HIEN_TAI[hKey] = isGoodHuong;

        if (pathElement) {
          if (isGoodHuong) {
            pathElement.setAttribute("fill", "#ecfdf5"); // Hướng Cát nhuộm xanh dịu hiện đại
            pathElement.setAttribute("stroke", "#10b981");
          } else {
            pathElement.setAttribute("fill", "#fef2f2"); // Hướng Hung nhuộm đỏ dịu hiện đại
            pathElement.setAttribute("stroke", "#f87171");
          }
        }
      }
    }

    function tuDongQuetCamBienLaBan() {
      let isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      
      if (isIOS) {
        // Nếu là thiết bị iPhone/iOS: Hiện chiếc nút siêu nhỏ "KÍCH HOẠT" nằm nép ở bảng trạng thái để người dùng chạm nhẹ xin quyền
        let btnIOs = document.getElementById("btnKichHoatiOS");
        if (btnIOs) btnIOs.style.display = "inline-block";
      } else {
        // Nếu là thiết bị Android hoặc máy tính Laptop thông thường: AUTO TỰ ĐỘNG CẤP QUYỀN VÀ CHẠY LUÔN
        dangKyLaBan();
      }
    }

    // 2. KÍCH HOẠT CẢM BIẾN PHẦN CỨNG MOBILE (iOS / Android)
    function kichHoatCamBienLaBanMobile() {
      if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
        DeviceOrientationEvent.requestPermission()
          .then(permissionState => {
            if (permissionState === 'granted') {
              window.addEventListener('deviceorientation', handleCompassRotate, true);
              // Ẩn chiếc nút nhỏ đi sau khi đã được cấp quyền thành công trên iPhone
              let btnIOs = document.getElementById("btnKichHoatiOS");
              if (btnIOs) btnIOs.style.display = "none";
            } else {
              alert("🚨 Cần cấp quyền cảm biến để đĩa la bàn tự động xoay.");
            }
          })
          .catch(console.error);
      } else {
        dangKyLaBan();
      }
    }

    // Android: sự kiện 'absolute' cho góc so với hướng Bắc thật; 'deviceorientation' thường chỉ là góc tương đối
    function dangKyLaBan() {
      window.removeEventListener('deviceorientationabsolute', handleCompassRotate, true);
      window.removeEventListener('deviceorientation', handleCompassRotate, true);
      if ('ondeviceorientationabsolute' in window) window.addEventListener('deviceorientationabsolute', handleCompassRotate, true);
      else window.addEventListener('deviceorientation', handleCompassRotate, true);
    }

    // 3. THUẬT TOÁN ĐÓN ĐẦU GÓC QUAY TRÁI ĐẤT & ĐIỀU HƯỚNG DẮT NGƯỜI DÙNG VÀO MÀU XANH
    function handleCompassRotate(event) {
      let heading = 0;
      if (event.webkitCompassHeading !== undefined) {
        heading = event.webkitCompassHeading; // Cảm biến cao cấp độc quyền của Apple iPhone
      } else if (event.alpha !== null) {
        heading = 360 - event.alpha; // Công thức đảo chiều bù góc cho Android
      }

      let roundedHeading = Math.round(heading);
      if (roundedHeading >= 360) roundedHeading = 0;

      // Hiển thị số độ thô lên màn hình
      if (document.getElementById("txtGocLaBanThuc")) {
        document.getElementById("txtGocLaBanThuc").innerText = roundedHeading;
      }

      // Khớp khít dải độ ±22.5° chuẩn quốc tế của bạn để tìm hướng trước mặt
      let currentHuongKey = "Bac";
      let txtHuong = "BẮC";

      if (roundedHeading >= 22.5 && roundedHeading < 67.5) { txtHuong = "ĐÔNG BẮC"; currentHuongKey = "DongBac"; }
      else if (roundedHeading >= 67.5 && roundedHeading < 112.5) { txtHuong = "ĐÔNG"; currentHuongKey = "Dong"; }
      else if (roundedHeading >= 112.5 && roundedHeading < 157.5) { txtHuong = "ĐÔNG NAM"; currentHuongKey = "DongNam"; }
      else if (roundedHeading >= 157.5 && roundedHeading < 202.5) { txtHuong = "NAM"; currentHuongKey = "Nam"; }
      else if (roundedHeading >= 202.5 && roundedHeading < 247.5) { txtHuong = "TÂY NAM"; currentHuongKey = "TayNam"; }
      else if (roundedHeading >= 247.5 && roundedHeading < 292.5) { txtHuong = "TÂY"; currentHuongKey = "Tay"; }
      else if (roundedHeading >= 292.5 && roundedHeading < 337.5) { txtHuong = "TÂY BẮC"; currentHuongKey = "TayBac"; }

      if (document.getElementById("txtTenHuongThuc")) {
        document.getElementById("txtTenHuongThuc").innerText = `(${txtHuong})`;
      }

      // Quét đối chiếu trạng thái Cát/Hung trước mặt để nhuộm màu nhãn LED táp lô
      let isCurrentGood = MA_TRAN_QUET_LA_BAN_HIEN_TAI[currentHuongKey] || false;
      let oTxtStatus = document.getElementById("txtTrangThaiGocThuc");
      
      if (oTxtStatus) {
        if (isCurrentGood) {
          oTxtStatus.innerText = "CÁT LÀNH";
          oTxtStatus.style.background = "#16a34a"; // Đèn LED màu xanh an toàn
        } else {
          oTxtStatus.innerText = "HUNG HẠN";
          oTxtStatus.style.background = "#dc2626"; // Đèn LED màu đỏ sát khí
        }
      }

      // =========================================================================
      // THUẬT TOÁN AI BẺ LÁI MŨI TÊN: TÌM ĐƯỜNG ĐẾN Ô XANH NGẮN NHẤT ĐỘNG
      // =========================================================================
      let btnL = document.getElementById("arrow-Left");
      let btnR = document.getElementById("arrow-Right");

      if (btnL && btnR) {
        if (isCurrentGood) {
          // Nếu mũi tên đỏ cố định đã lọt vào vùng Xanh (Cát), tắt hoàn toàn các mũi tên điều hướng
          btnL.style.display = "none";
          btnR.style.display = "none";
        } else {
          // Nếu đang kẹt ở vùng Đỏ (Hung), tính toán khoảng cách góc ngắn nhất đến ô Xanh để bẻ lái
          const DANH_SACH_GÓC_TÂM_CUNG = { "Bac": 0, "DongBac": 45, "Dong": 90, "DongNam": 135, "Nam": 180, "TayNam": 225, "Tay": 270, "TayBac": 315 };
          let gocHienTai = roundedHeading;
          let khoangCachMin = 999;

          for (let hK in MA_TRAN_QUET_LA_BAN_HIEN_TAI) {
            if (MA_TRAN_QUET_LA_BAN_HIEN_TAI[hK] === true) { // Chỉ quét các cung tốt
              let diff = DANH_SACH_GÓC_TÂM_CUNG[hK] - gocHienTai;
              while (diff < -180) diff += 360;
              while (diff > 180) diff -= 360;
              
              if (Math.abs(diff) < Math.abs(khoangCachMin)) {
                khoangCachMin = diff;
              }
            }
          }

          // Nếu khoảng cách > 0 nghĩa là ô xanh ở bên phải -> Nhắc quay phải, ngược lại nhắc quay trái
          if (khoangCachMin > 0) {
            btnL.style.display = "none";
            btnR.style.display = "inline-flex";
          } else {
            btnL.style.display = "inline-flex";
            btnR.style.display = "none";
          }
        }
      }

      // ÉP ĐĨA XOAY TRÒN MƯỢT MÀ THEO ĐÚNG TỪ TRƯỜNG TRÁI ĐẤT
      let oSvgLaBan = document.getElementById("svgLaBan");
      if (oSvgLaBan) {
        oSvgLaBan.style.transform = `rotate(${-roundedHeading}deg)`;
      }
    }

  

/* === inline-script-2 === */

    // Sau khi vẽ kết quả: chèn khối "Điểm nhấn riêng" lên đầu tab Tổng quan
    (function () {
      sauKhiTai(function (data) {
        try {
          if (!data || data.success === false) return;
          var tab = document.getElementById('tab-tongquan'), cu = document.getElementById('diemNhanRieng');
          if (cu) cu.remove();
          if (tab) tab.insertAdjacentHTML('afterbegin', dungDiemNhanRieng(data));
        } catch (e) { console.error(e); }
      });
    })();
    // Chuyển tab: cuộn về đầu nội dung tab mới (thanh tab dính phía trên)
    (function () {
      var goc = openTab;
      openTab = function (id, btn) {
        goc(id, btn);
        var bar = document.getElementById('mainTabs'), c = document.getElementById(id);
        if (!bar || !c) return;
        var y = c.getBoundingClientRect().top + window.scrollY - bar.offsetHeight - 10;
        if (y < window.scrollY) window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      };
    })();
    if ('serviceWorker' in navigator) window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  

/* === diem-nhan.js === */
/* diem-nhan.js — "Điểm nhấn riêng": nội dung ngắn, dễ quét, mỗi lá số một sắc thái.
   Cách tạo khác biệt: (1) dữ liệu thật của lá số (ngũ hành, bộ ba chiêm tinh, năm cá nhân…) quyết định ý chính;
   (2) một "hạt giống" băm từ TOÀN BỘ lá số chọn cách diễn đạt/biến thể → hai lá số giống 80% vẫn lệch vài câu chữ. */
(function () {
  var H = ['Mộc', 'Hỏa', 'Thổ', 'Kim', 'Thủy'];
  var ICON = { 'Mộc': '🌳', 'Hỏa': '🔥', 'Thổ': '⛰️', 'Kim': '⚔️', 'Thủy': '🌊' };
  var TRAIT = {
    'Mộc': ['giàu ý tưởng và luôn muốn lớn lên', 'thích khởi đầu điều mới, ghét bị bó buộc', 'nhân hậu, hay nghĩ cho người khác', 'có tầm nhìn xa, kiên nhẫn vun trồng'],
    'Hỏa': ['nhiệt huyết, truyền cảm hứng cho người xung quanh', 'quyết đoán, nghĩ là làm', 'ấm áp, thích được ghi nhận', 'sáng và nhanh, cảm xúc bộc lộ rõ'],
    'Thổ': ['điềm tĩnh, là chỗ dựa đáng tin', 'thực tế, làm gì cũng muốn chắc chắn', 'bao dung, giữ chữ tín', 'chậm mà bền, ít khi bỏ cuộc giữa chừng'],
    'Kim': ['kỷ luật, rạch ròi đúng sai', 'tinh tế, có chuẩn mực riêng cao', 'sắc sảo, nói ít nhưng trúng', 'trọng nghĩa, đã hứa là giữ'],
    'Thủy': ['linh hoạt, thích nghi nhanh', 'nhạy cảm, đọc được không khí', 'thông minh, nhiều góc nhìn', 'trầm lắng bên ngoài, dòng chảy mạnh bên trong']
  };
  var OPEN = ['Lá số của bạn thiên về', 'Nổi bật nhất ở bạn là', 'Nhìn tổng thể, bạn mang khí chất', 'Điểm đặc trưng của bạn là'];
  var ELEM_TAY = { 'Bạch Dương': 'Lửa', 'Sư Tử': 'Lửa', 'Nhân Mã': 'Lửa', 'Kim Ngưu': 'Đất', 'Xử Nữ': 'Đất', 'Ma Kết': 'Đất', 'Song Tử': 'Khí', 'Thiên Bình': 'Khí', 'Bảo Bình': 'Khí', 'Cự Giải': 'Nước', 'Bọ Cạp': 'Nước', 'Song Ngư': 'Nước' };
  var TONE = { 'Lửa': ['nhiệt và bốc', 'hành động nhanh', 'dám thử'], 'Đất': ['vững và thực tế', 'chậm mà chắc', 'trọng kết quả'], 'Khí': ['nhanh trí, thích trò chuyện', 'tò mò, hay liên kết ý tưởng', 'linh hoạt'], 'Nước': ['sâu lắng, giàu cảm xúc', 'trực giác tốt', 'dễ thấu cảm'] };
  var NAM = { 1: 'khởi đầu & tự lập', 2: 'hợp tác & kiên nhẫn', 3: 'sáng tạo & kết nối', 4: 'xây nền & kỷ luật', 5: 'thay đổi & tự do', 6: 'gia đình & trách nhiệm', 7: 'chiêm nghiệm & học sâu', 8: 'công việc & tài chính', 9: 'khép lại & buông bỏ' };
  var VIEC = {
    'Mộc': ['Dành 15 phút viết ra một ý tưởng mới', 'Ra công viên hoặc nơi có cây xanh buổi sáng', 'Học một thứ nhỏ chưa từng thử'],
    'Hỏa': ['Chủ động nhắn cho một người bạn quý', 'Vận động cho ra mồ hôi 20 phút', 'Chọn một việc và công bố mục tiêu với ai đó'],
    'Thổ': ['Dọn gọn một góc làm việc', 'Lên danh sách 3 việc quan trọng nhất trong ngày', 'Ăn đúng giờ, ngủ đúng giờ ba ngày liên tiếp'],
    'Kim': ['Bỏ bớt một thứ không còn dùng đến', 'Đặt một giới hạn rõ ràng cho một việc đang kéo dài', 'Sắp xếp lại lịch tuần theo thứ tự ưu tiên'],
    'Thủy': ['Dành 10 phút yên tĩnh, không màn hình', 'Uống đủ nước và đi bộ chậm', 'Ghi lại ba điều khiến bạn biết ơn hôm nay']
  };

  window.dungDiemNhanRieng = function (d) {
    var pc = d.phanTramNguHanhMang || [0, 0, 0, 0, 0], mx = 0, mn = 0, i;
    for (i = 1; i < 5; i++) { if (pc[i] > pc[mx]) mx = i; if (pc[i] < pc[mn]) mn = i; }
    var seed = hash([d.batTu && [d.batTu.canChiNam, d.batTu.canChiThang, d.batTu.canChiNgay, d.batTu.canChiGio].join('|'), d.gioiTinhChuan, d.soChuDao, d.namCaNhan, d.zodiacSign, d.moonSign, d.ascendant, d.batTrach && d.batTrach.cungPhi, pc.join(',')].join('#'));
    var r = prng(seed), code = seed.toString(36).toUpperCase().slice(0, 5);
    var top = H[mx], low = H[mn], me = d.nguHanh, dt = d.dungThan;
    var sun = ELEM_TAY[d.zodiacSign], moon = ELEM_TAY[d.moonSign], asc = ELEM_TAY[d.ascendant];
    var chips = H.map(function (h, k) {
      return '<div class="dn-chip' + (k === mx ? ' top' : '') + (k === mn ? ' low' : '') + '"><span>' + ICON[h] + ' ' + h + '</span><i style="--w:' + Math.max(3, pc[k]) + '%"></i><b>' + pc[k] + '%</b></div>';
    }).join('');
    var traits = pick(TRAIT[me] || TRAIT['Thổ'], r), traits2 = pick(TRAIT[top], r);
    var head = pick(OPEN, r) + ' <b>' + esc(me) + '</b> — ' + esc(traits) + (top !== me ? '; năng lượng mạnh nhất trong lá số lại là <b>' + top + '</b>, nên bạn còn ' + esc(traits2) + '.' : '.');
    var bo = (low === dt) ? 'Hành <b>' + low + '</b> đang yếu nhất và cũng chính là Dụng Thần — đây là chỗ bù đắp quan trọng nhất.' : 'Hành <b>' + low + '</b> đang mỏng; hãy chủ động bù bằng thói quen thay vì chờ đợi.';
    var tay = 'Bề ngoài (Cung Mọc <b>' + esc(d.ascendant) + '</b>) ' + pick(TONE[asc] || TONE['Đất'], r) + '; bên trong (Mặt Trăng <b>' + esc(d.moonSign) + '</b>) ' + pick(TONE[moon] || TONE['Nước'], r) + '; cốt lõi (Mặt Trời <b>' + esc(d.zodiacSign) + '</b>) ' + pick(TONE[sun] || TONE['Lửa'], r) + '.';
    var nam = 'Năm cá nhân <b>' + esc(d.namCaNhan) + '</b>: thiên về ' + (NAM[d.namCaNhan] || '') + '. Số chủ đạo <b>' + esc(d.soChuDao) + '</b>.';
    var viec = VIEC[dt] || VIEC['Thổ'], a = pick(viec, r), b = viec.filter(function (x) { return x !== a; });
    var acts = [a, pick(b, r)].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    return '<section class="dn-card" id="diemNhanRieng"><div class="dn-top"><div><h3>✨ Điểm nhấn riêng của ' + esc(d.hoTen || 'bạn') + '</h3><p class="dn-head">' + head + '</p></div><div class="dn-code" title="Mã định danh lá số — đổi khi giờ, ngày hoặc nơi sinh đổi">Mã lá số<br><b>#' + code + '</b></div></div>' +
      '<div class="dn-bars">' + chips + '</div><p class="dn-note">' + bo + '</p>' +
      '<div class="dn-grid"><article><h4>🌗 Bộ ba chiêm tinh</h4><p>' + tay + '</p></article><article><h4>📅 Nhịp năm ' + esc(d.huyenKhong ? d.huyenKhong.nam : '') + '</h4><p>' + nam + '</p></article>' +
      '<article><h4>🎯 Việc nhỏ nên làm</h4><ul>' + acts + '</ul><small>Gợi ý theo Dụng Thần <b>' + esc(dt) + '</b></small></article></div></section>';
  };
})();


/* === bien-dong.js === */
/* bien-dong.js — mở rộng "Điểm nhấn riêng": cùng ngày sinh nhưng khác giờ/phút vẫn ra lời đọc khác nhau.
   Mỗi ô lấy ý từ một yếu tố riêng (Chi giờ, nửa giờ, Can Nhật Chủ, Cung Mọc, Mặt Trăng, hành) rồi chọn cách nói bằng hạt giống khác nhau. */
(function () {

  var GIO = { 'Tý': ['giờ của mầm mới và trực giác, bạn hay nghĩ sâu khi mọi người đã yên', 'giờ nước lặng mà sâu, bạn nhìn ra điều người khác bỏ sót'], 'Sửu': ['giờ bền bỉ, bạn quen âm thầm làm đến nơi đến chốn', 'giờ của trâu cày, ít nói nhưng đã nhận là làm tới cùng'], 'Dần': ['giờ bình minh, bạn dễ là người mở đầu và dẫn dắt', 'giờ hổ thức giấc, bạn có sức bật mạnh khi gặp việc mình tin'], 'Mão': ['giờ nhẹ nhàng, bạn khéo léo và giàu thẩm mỹ', 'giờ hoa nở, bạn dễ mến và biết làm dịu không khí'], 'Thìn': ['giờ nhiều biến động, bạn chứa nhiều tham vọng lớn', 'giờ rồng, bạn thích việc có quy mô và dấu ấn'], 'Tỵ': ['giờ sáng rõ, bạn nghĩ nhanh và nhìn thấu chi tiết', 'giờ rắn, bạn kín đáo, quan sát kỹ rồi mới ra tay'], 'Ngọ': ['giờ đỉnh nắng, bạn nhiệt thành và muốn được thấy kết quả', 'giờ ngựa phi, bạn thích tự do và tốc độ'], 'Mùi': ['giờ dịu, bạn chu đáo và để tâm đến người thân', 'giờ dê hiền, bạn nghĩ cho tập thể trước khi nghĩ cho mình'], 'Thân': ['giờ linh hoạt, bạn xoay xở giỏi và học rất nhanh', 'giờ khỉ lanh lợi, bạn giỏi tìm lối đi mới khi bị chặn'], 'Dậu': ['giờ tinh tế, bạn cầu toàn và có gu riêng', 'giờ gà gáy, bạn rạch ròi, thích mọi thứ đâu ra đó'], 'Tuất': ['giờ trung thành, bạn đã quý ai thì quý lâu', 'giờ chó giữ nhà, bạn đáng tin và bảo vệ người mình thương'], 'Hợi': ['giờ lắng lại, bạn giàu cảm xúc và rộng lượng', 'giờ heo no đủ, bạn hưởng thụ cuộc sống nhưng cũng hào phóng'] };
  var NUA = ['Sinh ở nửa đầu của giờ này, năng lượng còn "mới", bạn thiên về khởi xướng.', 'Rơi vào khoảng một phần tư thứ hai của giờ, bạn khởi động chậm hơn một nhịp nhưng ổn định.', 'Ở khoảng giữa-cuối giờ, bạn cân bằng tốt giữa nghĩ và làm.', 'Gần cuối giờ, bạn mang sẵn tinh thần chuyển tiếp: hay làm cầu nối giữa hai giai đoạn.'];
  var CAN = { 'Giáp': ['như cây cổ thụ: thẳng, thích dẫn đầu', 'như thân gỗ lớn: muốn vươn cao và che chở'], 'Ất': ['như dây leo: mềm mà bền, khéo thích nghi', 'như hoa cỏ: nhẹ nhàng nhưng sống dai'], 'Bính': ['như mặt trời: rộng rãi, thích soi sáng', 'như nắng sớm: tươi và dễ lan tỏa'], 'Đinh': ['như ngọn đèn: ấm, tập trung và tinh tế', 'như lửa nến: kín đáo mà soi rất rõ'], 'Mậu': ['như núi lớn: vững, ít khi nao núng', 'như đại địa: bao dung và chịu tải giỏi'], 'Kỷ': ['như ruộng vườn: nuôi dưỡng, kiên nhẫn', 'như đất mềm: khéo gom góp và vun đắp'], 'Canh': ['như thanh kiếm: dứt khoát, trọng nghĩa', 'như sắt thép: cứng cỏi, thích rạch ròi'], 'Tân': ['như ngọc: tinh tế, tự trọng cao', 'như trang sức: đẹp, kén chọn và cầu toàn'], 'Nhâm': ['như sông lớn: phóng khoáng, tầm nhìn rộng', 'như biển cả: sâu và nhiều ý tưởng'], 'Quý': ['như mưa sương: nhạy bén, giàu trực giác', 'như suối nguồn: lặng lẽ mà bền dòng'] };
  var MOC = { 'Bạch Dương': 'thẳng và nhanh', 'Kim Ngưu': 'chậm rãi, đáng tin', 'Song Tử': 'lanh lợi, nói chuyện duyên', 'Cự Giải': 'dịu dàng, hay quan tâm', 'Sư Tử': 'nổi bật, tự tin', 'Xử Nữ': 'gọn gàng, kỹ tính', 'Thiên Bình': 'hòa nhã, chú trọng vẻ ngoài', 'Bọ Cạp': 'kín đáo, ánh nhìn sâu', 'Nhân Mã': 'cởi mở, thích phiêu lưu', 'Ma Kết': 'nghiêm túc, chững chạc', 'Bảo Bình': 'độc đáo, hơi khác biệt', 'Song Ngư': 'mơ màng, dễ cảm' };
  var TRAN = { 'Bạch Dương': 'nội tâm nóng, cần hành động để nhẹ lòng', 'Kim Ngưu': 'nội tâm cần cảm giác an toàn và thoải mái', 'Song Tử': 'nội tâm hay nghĩ nhiều, cần được trò chuyện', 'Cự Giải': 'nội tâm nhạy cảm, cần mái ấm tinh thần', 'Sư Tử': 'nội tâm muốn được trân trọng', 'Xử Nữ': 'nội tâm hay tự soi xét, dễ lo xa', 'Thiên Bình': 'nội tâm cần hài hòa, ngại xung đột', 'Bọ Cạp': 'nội tâm mãnh liệt, yêu hận phân minh', 'Nhân Mã': 'nội tâm cần không gian và ý nghĩa lớn', 'Ma Kết': 'nội tâm tự đặt kỷ luật cao cho mình', 'Bảo Bình': 'nội tâm cần tự do suy nghĩ', 'Song Ngư': 'nội tâm giàu mơ mộng và thương cảm' };
  var QH = { 'Mộc': ['Trong quan hệ, bạn hay nâng đỡ người khác lớn lên; chỉ cần nhớ giữ ranh giới cho mình.', 'Bạn thương người theo kiểu vun trồng: kiên nhẫn, ít đòi hỏi, nhưng dễ tủi nếu không được ghi nhận.', 'Bạn cởi mở và thích nhóm bạn rộng; hãy chọn lọc để năng lượng không bị chia nhỏ.'],
    'Hỏa': ['Bạn bày tỏ cảm xúc thẳng và nồng; nói chậm lại một nhịp sẽ giúp người nghe tiếp nhận tốt hơn.', 'Bạn truyền năng lượng cho người đối diện; đôi khi cần để họ có không gian riêng.', 'Bạn yêu ghét rõ ràng và nhớ lâu cảm giác được tôn trọng.'],
    'Thổ': ['Bạn là chỗ dựa; hãy tập nói ra nhu cầu của mình thay vì chỉ lặng lẽ gánh.', 'Bạn chậm nhưng bền trong tình cảm; sự ổn định là món quà lớn nhất bạn trao cho người khác.', 'Bạn coi trọng cam kết; đừng ngại nhờ người khác giúp khi quá tải.'],
    'Kim': ['Bạn rạch ròi trong quan hệ; thêm một chút mềm mỏng sẽ khiến bạn gần gũi hơn rất nhiều.', 'Bạn ít nói lời hoa mỹ nhưng làm là giữ; hãy thử nói điều tử tế ra miệng nhiều hơn.', 'Bạn chọn bạn rất kỹ, nên vòng tròn nhỏ nhưng chất lượng.'],
    'Thủy': ['Bạn đọc cảm xúc người khác rất nhanh; nhớ dành thời gian đọc cả cảm xúc của chính mình.', 'Bạn linh hoạt trong giao tiếp nhưng đôi lúc giấu thật lòng; hãy chọn một người đủ an toàn để nói thật.', 'Bạn cần khoảng lặng riêng để nạp lại năng lượng sau những cuộc gặp dài.'] };
  var VL = { 'Mộc': ['Làm việc tốt nhất khi được tự do sáng tạo và có mục tiêu lớn dần theo thời gian.', 'Bạn hợp việc có sự phát triển, học hỏi và con người.', 'Hãy tránh môi trường lặp lại cứng nhắc quá lâu.'],
    'Hỏa': ['Bạn bứt phá khi có sân khấu và phản hồi nhanh; đặt mốc ngắn hạn để duy trì lửa.', 'Hợp vai trò truyền cảm hứng, dẫn dắt, thuyết phục.', 'Nên chia việc dài thành chặng nhỏ để tránh cháy nhanh rồi nguội.'],
    'Thổ': ['Bạn mạnh ở vai trò quản lý, nền tảng và hậu cần; sự đều đặn của bạn là tài sản.', 'Hợp việc cần độ tin cậy và tích lũy dài hạn.', 'Đừng ngại thử thay đổi nhỏ để tránh ngại đổi mới.'],
    'Kim': ['Bạn xuất sắc ở việc cần tiêu chuẩn, phân tích và hoàn thiện chi tiết.', 'Hợp vai trò kiểm soát chất lượng, tài chính, pháp lý hoặc kỹ thuật.', 'Hãy cho phép bản thân "đủ tốt" để không kiệt sức vì cầu toàn.'],
    'Thủy': ['Bạn hợp việc cần thích nghi, nghiên cứu, giao tiếp hoặc làm việc độc lập.', 'Linh hoạt là lợi thế; hãy chốt rõ ưu tiên để không bị cuốn theo nhiều hướng.', 'Hợp môi trường thay đổi và có không gian riêng tư để suy nghĩ.'] };
  var CHOT = ['Đọc để hiểu mình hơn, không phải để bị định đoạt.', 'Lá số là bản đồ; con đường vẫn do bạn chọn.', 'Điểm mạnh dùng đúng chỗ, điểm yếu biết trước thì bớt thành điểm mù.', 'Mỗi người một nhịp riêng; hãy dùng những gợi ý nào hợp với mình.', 'Thứ thay đổi lá số của bạn nhiều nhất vẫn là thói quen hằng ngày.'];

  var base = window.dungDiemNhanRieng;
  window.dungDiemNhanRieng = function (d) {
    var html = base(d);
    try {
      var bt = d.batTu || {}, chiGio = String(bt.canChiGio || '').split(' ')[1], canNgay = String(d.nhatChu || '').split(' ')[0];
      var gio = d.lichDuong ? d.lichDuong.gio : 12, phut = d.lichDuong ? d.lichDuong.phut : 0;
      var trongGio = (((gio + 1) % 2) * 60 + phut), tuLe = Math.min(3, Math.floor(trongGio / 30));
      var seed = hash([bt.canChiGio, bt.canChiNgay, tuLe, d.ascendant, d.moonSign, d.gioiTinhChuan, d.nhatChu, d.soChuDao, trongGio].join('~'));
      var r = prng(seed), hanh = d.nguHanh;
      var g = GIO[chiGio] ? pick(GIO[chiGio], r) : 'giờ sinh mang sắc thái riêng', c = CAN[canNgay] ? pick(CAN[canNgay], r) : '';
      var t1 = '<article><h4>🕰️ Dấu ấn giờ sinh</h4><p>Bạn sinh vào <b>giờ ' + esc(chiGio) + '</b> — ' + esc(g) + '. ' + NUA[tuLe] + '</p></article>';
      var t2 = '<article><h4>🎭 Bên ngoài – bên trong</h4><p>Nhật Chủ <b>' + esc(canNgay) + '</b> ' + esc(c) + '. Vẻ ngoài ' + esc(MOC[d.ascendant] || '') + '; ' + esc(TRAN[d.moonSign] || '') + '.</p></article>';
      var t3 = '<article><h4>🤝 Trong các mối quan hệ</h4><p>' + esc(pick(QH[hanh] || QH['Thổ'], r)) + '</p></article>';
      var t4 = '<article><h4>💼 Phong cách làm việc</h4><p>' + esc(pick(VL[hanh] || VL['Thổ'], r)) + '</p></article>';
      var extra = '<div class="dn-extra">' + t1 + t2 + t3 + t4 + '</div><p class="dn-quote">' + esc(pick(CHOT, r)) + '</p>';
      html = html.replace(/<\/section>\s*$/, extra + '</section>');
    } catch (e) { console.error(e); }
    return html;
  };
})();


/* === kho-mo-rong.js === */
/* kho-mo-rong.js — kho câu chữ lớn: mỗi thẻ ghép từ nhiều mảnh (mở đầu + lõi + kết) nên số cách diễn đạt nhân lên. */
(function () {
  var H = ['Mộc', 'Hỏa', 'Thổ', 'Kim', 'Thủy'];
  var LEAD = ['Nhìn kỹ thì', 'Điều dễ thấy là', 'Có thể nói', 'Ở bạn,', 'Thông thường,', 'Nhiều khả năng', 'Nếu để ý,', 'Khá rõ là'];

  // ---- Thế mạnh theo hành mạnh nhất (5 × 4) ----
  var MANH = { 'Mộc': ['bạn có sức sống và muốn mọi thứ đều tiến lên', 'ý tưởng đến liên tục, bạn khó chịu khi phải đứng yên', 'bạn thấy trước cơ hội và dám gieo hạt sớm', 'bạn biết cách nuôi một việc cho lớn dần'],
    'Hỏa': ['bạn tạo được năng lượng cho cả nhóm', 'bạn quyết nhanh và đủ nhiệt để kéo người khác theo', 'bạn truyền niềm tin rất tự nhiên', 'bạn bừng sáng khi đứng trước việc mình say mê'],
    'Thổ': ['bạn đều tay, người khác thấy yên tâm khi có bạn', 'bạn giỏi gom và giữ, từ tiền bạc đến lòng tin', 'bạn chịu được áp lực lâu hơn đa số người', 'bạn biến kế hoạch thành việc làm cụ thể'],
    'Kim': ['bạn nhìn ra sai sót rất nhanh và chuẩn', 'bạn có nguyên tắc rõ, khó bị lung lay', 'bạn gọn gàng trong cả suy nghĩ lẫn hành động', 'bạn giỏi chắt lọc cái cốt lõi'],
    'Thủy': ['bạn thích nghi và tìm đường vòng rất khéo', 'bạn thu nhận thông tin nhanh và liên kết tốt', 'bạn đọc được điều chưa ai nói ra', 'bạn bình tĩnh nhìn nhiều phía trước khi chọn'] };
  var DUNG = ['hãy giao cho mình những việc cần đúng thế mạnh này.', 'cứ tin vào nó khi quyết định việc lớn.', 'thử dùng nó nhiều hơn ở nơi bạn đang ngại.', 'nó sẽ phát huy hơn nếu bạn giữ nhịp nghỉ hợp lý.', 'tìm người đồng hành bổ sung cho phần bạn chưa mạnh.', 'hãy ghi lại những lần nó giúp bạn để thêm tự tin.'];

  // ---- Điểm cần để ý theo hành yếu nhất (5 × 4) ----
  var YEU = { 'Mộc': ['dễ chững lại ở khâu bắt đầu cái mới', 'đôi khi thiếu động lực tăng trưởng dài hạn', 'ngại thay đổi môi trường dù biết cần', 'ít dành thời gian cho việc học mới'],
    'Hỏa': ['lửa nhiệt huyết dễ nguội nếu thiếu người cổ vũ', 'đôi lúc ngại thể hiện bản thân', 'hay đắn đo quá lâu trước khi hành động', 'khó giữ nhiệt khi việc kéo dài'],
    'Thổ': ['khó giữ nhịp đều, dễ làm theo hứng', 'thiếu điểm tựa ổn định về nếp sống', 'dễ bị cuốn theo ý kiến xung quanh', 'việc quản lý tiền bạc cần kỷ luật hơn'],
    'Kim': ['khó nói "không" và đặt ranh giới', 'dễ thiếu dứt khoát khi cần cắt bỏ', 'thiếu hệ thống trong cách sắp xếp việc', 'hay trì hoãn chốt quyết định'],
    'Thủy': ['ít thời gian lắng lại để nghe chính mình', 'dễ cứng nhắc, kém linh hoạt khi kế hoạch đổi', 'cảm xúc ít được giải tỏa lành mạnh', 'hay làm việc quá sức mà quên nghỉ ngơi'] };
  var MEO = ['một thói quen nhỏ lặp mỗi ngày sẽ hiệu quả hơn nỗ lực dồn một lần.', 'hãy bù bằng môi trường: nơi ở, bạn bè, lịch sinh hoạt.', 'đặt nhắc nhở nhẹ nhàng thay vì tự trách mình.', 'chọn một việc để cải thiện trong 2 tuần rồi mới sang việc khác.', 'nhờ một người tin cậy nhắc bạn đúng lúc.', 'bắt đầu từ mức rất nhỏ, đừng đặt mục tiêu quá lớn.'];

  // ---- Tiền bạc theo hành Nhật Chủ (5 × 3) ----
  var TIEN = { 'Mộc': ['kiếm tiền tốt khi gắn với việc mình thấy có ý nghĩa và phát triển', 'hợp cách đầu tư vào học hỏi, mối quan hệ rồi mới thu về', 'cần kiểm soát chi cho ý tưởng mới để dòng tiền không đứt'],
    'Hỏa': ['tiền đến nhanh khi bạn đang có đà, nhưng cũng dễ đi nhanh', 'nên có một quỹ dự phòng tách riêng để tránh tiêu theo cảm hứng', 'hợp kiểu thu nhập có thưởng theo kết quả'],
    'Thổ': ['tích lũy chắc, hợp những khoản dài hạn và đều đặn', 'thích sự ổn định nên khá ngại rủi ro lớn', 'tài sản thường lớn dần theo năm tháng nếu bạn kiên định'],
    'Kim': ['sòng phẳng, có kỷ luật chi tiêu tốt', 'hợp việc có quy trình rõ và giá trị đo được', 'nên tránh khắt khe quá mức khiến bỏ lỡ cơ hội hợp lý'],
    'Thủy': ['nguồn thu thường linh hoạt, nhiều ngả', 'dòng tiền biến động nên cần sổ sách đơn giản mà đều', 'hợp những việc dựa trên thông tin, kết nối và thích nghi'] };

  // ---- Tình cảm theo nguyên tố Mặt Trăng (4 × 4) ----
  var EL = { 'Bạch Dương': 'Lửa', 'Sư Tử': 'Lửa', 'Nhân Mã': 'Lửa', 'Kim Ngưu': 'Đất', 'Xử Nữ': 'Đất', 'Ma Kết': 'Đất', 'Song Tử': 'Khí', 'Thiên Bình': 'Khí', 'Bảo Bình': 'Khí', 'Cự Giải': 'Nước', 'Bọ Cạp': 'Nước', 'Song Ngư': 'Nước' };
  var TINH = { 'Lửa': ['bạn yêu thẳng, nồng và cần được đáp lại rõ ràng', 'bạn thích những mối quan hệ có sức sống và thử thách', 'bạn nóng nhanh nhưng cũng hòa nhanh', 'bạn cần được ngưỡng mộ đúng mức để thấy mình quan trọng'],
    'Đất': ['bạn thể hiện tình cảm bằng việc làm hơn là lời nói', 'bạn cần sự an toàn và ổn định để mở lòng', 'bạn chậm tin nhưng đã tin thì bền', 'bạn quý những điều nhỏ, thân thuộc mỗi ngày'],
    'Khí': ['bạn cần được trò chuyện và hiểu nhau về suy nghĩ', 'bạn ngại bị ràng buộc quá chặt', 'bạn dễ kết nối nhưng cần thời gian để gắn bó sâu', 'bạn thích bạn đời cũng là bạn tri kỷ'],
    'Nước': ['bạn nhạy cảm và nhớ rất lâu những điều người thương làm', 'bạn cần cảm giác an toàn về cảm xúc', 'bạn thương theo kiểu chăm sóc, đôi khi giấu nỗi buồn', 'bạn cần không gian riêng để sắp xếp lại lòng mình'] };
  var TKET = ['Nói ra nhu cầu của mình sớm sẽ đỡ hiểu lầm.', 'Hãy cho nhau một khoảng riêng đều đặn.', 'Một lời cảm ơn mỗi ngày có tác dụng lớn hơn bạn nghĩ.', 'Cuộc nói chuyện thẳng thắn, nhẹ nhàng thường giải quyết nhiều hơn im lặng.', 'Đừng chờ người kia đoán; hãy chọn một lúc yên để nói.'];

  // ---- Số chủ đạo & năm cá nhân (9 × 2) ----
  var CHUDAO = { 1: ['Số 1: người đi đầu, độc lập và muốn tự quyết.', 'Số 1: bạn giỏi khởi xướng, nhưng cần học cách cùng làm với người khác.'],
    2: ['Số 2: người hòa giải, tinh tế và biết lắng nghe.', 'Số 2: sức mạnh của bạn là sự kiên nhẫn và kết nối.'],
    3: ['Số 3: giàu biểu đạt, vui vẻ và có khiếu sáng tạo.', 'Số 3: bạn truyền cảm hứng qua lời nói và ý tưởng.'],
    4: ['Số 4: người xây nền, thực tế và có kỷ luật.', 'Số 4: bạn làm chắc từng bước và rất đáng tin.'],
    5: ['Số 5: yêu tự do, thích trải nghiệm và thay đổi.', 'Số 5: bạn linh hoạt, nhưng cần giữ một điểm neo.'],
    6: ['Số 6: người chăm lo, có trách nhiệm với gia đình và cộng đồng.', 'Số 6: bạn mang lại cảm giác ấm áp và đáng tựa vào.'],
    7: ['Số 7: người tìm hiểu, thích suy ngẫm và học sâu.', 'Số 7: bạn cần thời gian một mình để thấy rõ mọi thứ.'],
    8: ['Số 8: hướng đến thành tựu, quản trị và tài chính.', 'Số 8: bạn có năng lực điều hành, nhớ giữ cân bằng với đời sống riêng.'],
    9: ['Số 9: nhân văn, rộng lượng, nhìn xa cho cộng đồng.', 'Số 9: bạn biết buông và cho đi, nhưng đừng quên chăm lấy mình.'] };
  var NAMCN = { 1: ['Một năm mở đầu: hợp đặt mục tiêu mới và bắt tay làm.', 'Năm gieo hạt, điều bạn khởi động bây giờ sẽ theo bạn nhiều năm.'],
    2: ['Năm chậm lại để hợp tác, lắng nghe và chăm các mối quan hệ.', 'Nhịp năm nhẹ, kiên nhẫn sẽ được đền đáp.'],
    3: ['Năm của giao tiếp, sáng tạo và mở rộng bạn bè.', 'Hợp thể hiện bản thân, nhận lời mời mới.'],
    4: ['Năm xây nền: sắp xếp lại, làm chắc, tiết kiệm sức.', 'Nhiều việc thực tế, hợp dọn dẹp nền móng.'],
    5: ['Năm thay đổi: dễ có chuyển động bất ngờ, giữ tâm thế linh hoạt.', 'Hợp thử cái mới nhưng cần kiểm soát bốc đồng.'],
    6: ['Năm của gia đình và trách nhiệm, hợp chăm nhà cửa và người thân.', 'Tình cảm và nghĩa vụ chiếm nhiều chỗ trong năm.'],
    7: ['Năm chiêm nghiệm: học sâu, nghỉ ngơi, nhìn lại hướng đi.', 'Hợp bớt ồn ào để nghĩ cho rõ.'],
    8: ['Năm của công việc, tiền bạc và quyền chủ động.', 'Nỗ lực dễ ra kết quả nếu bạn giữ sức bền.'],
    9: ['Năm khép lại một chu kỳ: buông cái cũ để đón vòng mới.', 'Hợp tổng kết, dọn bớt những gì không còn phù hợp.'] };
  var THANG = { 'Dần': 'đầu xuân, mầm mới trỗi dậy', 'Mão': 'giữa xuân, nhịp sống đang lên', 'Thìn': 'cuối xuân, chuyển mùa nhiều biến động', 'Tỵ': 'đầu hạ, nắng bắt đầu gắt', 'Ngọ': 'giữa hạ, năng lượng rực rỡ', 'Mùi': 'cuối hạ, nóng ẩm và nặng nề', 'Thân': 'đầu thu, khí trời chuyển mát', 'Dậu': 'giữa thu, mọi thứ dần tinh lọc', 'Tuất': 'cuối thu, lá rụng và trầm lại', 'Hợi': 'đầu đông, thu mình tích lũy', 'Tý': 'giữa đông, lặng mà sâu', 'Sửu': 'cuối đông, chuẩn bị cho vòng mới' };

  var truoc = window.dungDiemNhanRieng;
  window.dungDiemNhanRieng = function (d) {
    var html = truoc(d);
    try {
      var pc = d.phanTramNguHanhMang || [0, 0, 0, 0, 0], mx = 0, mn = 0, i, bt = d.batTu || {};
      for (i = 1; i < 5; i++) { if (pc[i] > pc[mx]) mx = i; if (pc[i] < pc[mn]) mn = i; }
      var gio = d.lichDuong ? d.lichDuong.gio : 12, phut = d.lichDuong ? d.lichDuong.phut : 0;
      var goc = [bt.canChiNam, bt.canChiThang, bt.canChiNgay, bt.canChiGio, d.gioiTinhChuan, d.ascendant, d.moonSign, d.zodiacSign, gio * 60 + phut].join('|');
      var R = function (muoi) { return prng(hash(goc + '#' + muoi)); };
      var me = d.nguHanh, top = H[mx], low = H[mn], dt = d.dungThan;
      var moonEl = EL[d.moonSign] || 'Đất', chi = String(bt.canChiThang || '').split(' ')[1];
      var cd = d.soChuDao, cdKey = cd === 11 ? 2 : (cd === 22 ? 4 : (cd === 33 ? 6 : cd)), master = (cd === 11 || cd === 22 || cd === 33) ? ' <b>(số bậc thầy ' + cd + ')</b>' : '';
      var ghep = function (muoi, parts) { var r = R(muoi); return pick(LEAD, r) + ' ' + parts(r); };
      var cards = [
        ['💪 Thế mạnh nổi bật', ghep('m', function (r) { return pick(MANH[top] || MANH['Thổ'], r) + '; ' + pick(DUNG, r); })],
        ['🔎 Điều cần để ý', ghep('y', function (r) { return esc(low) + ' mỏng nên ' + pick(YEU[low] || YEU['Thổ'], r) + ' — ' + pick(MEO, r); })],
        ['💰 Tiền bạc', ghep('t', function (r) { return pick(TIEN[me] || TIEN['Thổ'], r) + '; ' + pick(['hãy ghi chép chi tiêu đều đặn.', 'chia khoản tiền theo mục tiêu rõ ràng.', 'tránh quyết định lớn khi cảm xúc đang dao động.', 'giữ một khoản dự phòng cho ít nhất vài tháng.'], r); })],
        ['❤️ Tình cảm', ghep('c', function (r) { return pick(TINH[moonEl], r) + '. ' + pick(TKET, r); })],
        ['🔢 Số chủ đạo ' + esc(cd), pick(CHUDAO[cdKey] || CHUDAO[1], R('s')) + master],
        ['📆 Nhịp năm cá nhân ' + esc(d.namCaNhan), pick(NAMCN[d.namCaNhan] || NAMCN[1], R('n'))]
      ];
      if (THANG[chi]) cards.push(['🍂 Tháng sinh', 'Sinh vào tháng <b>' + esc(chi) + '</b> theo Bát Tự — ' + THANG[chi] + '; ' + pick(['khí chất này in dấu lên cách bạn phản ứng khi áp lực.', 'bạn mang theo nhịp của mùa này vào cách làm việc.', 'đây là nền cho mọi hành khác trong lá số.'], R('th')) + '']);
      var out = '<div class="dn-extra dn-more">' + cards.map(function (c) { return '<article><h4>' + c[0] + '</h4><p>' + c[1] + '</p></article>'; }).join('') + '</div>';
      html = html.indexOf('<p class="dn-quote">') !== -1 ? html.replace('<p class="dn-quote">', out + '<p class="dn-quote">') : html.replace(/<\/section>\s*$/, out + '</section>');
    } catch (e) { console.error(e); }
    return html;
  };
})();


/* === la-ban-dep.js === */
/* la-ban-dep.js — thêm vạch độ, ký hiệu Bát Quái và viền trang trí vào đĩa la bàn (không đụng logic cảm biến) */
(function () {
  function dung() {
    var svg = document.getElementById('svgLaBan');
    if (!svg || svg.getAttribute('data-dep')) return;
    svg.setAttribute('data-dep', '1');
    var NS = 'http://www.w3.org/2000/svg', c = 160, g = document.createElementNS(NS, 'g');
    var html = '<circle cx="160" cy="160" r="132" fill="none" stroke="rgba(232,180,74,.45)" stroke-width=".8"/><circle cx="160" cy="160" r="60" fill="none" stroke="rgba(232,180,74,.5)" stroke-width=".8"/>';
    for (var i = 0; i < 72; i++) {                                    // vạch mỗi 5°, vạch dài ở 45°
      var a = i * 5 * Math.PI / 180, l = i % 9 === 0 ? 11 : (i % 3 === 0 ? 7 : 4), r1 = 140, r2 = 140 - l;
      html += '<line x1="' + (c + r1 * Math.sin(a)).toFixed(1) + '" y1="' + (c - r1 * Math.cos(a)).toFixed(1) + '" x2="' + (c + r2 * Math.sin(a)).toFixed(1) + '" y2="' + (c - r2 * Math.cos(a)).toFixed(1) + '" stroke="' + (i % 9 === 0 ? '#e8b44a' : 'rgba(245,239,224,.4)') + '" stroke-width="' + (i % 9 === 0 ? 1.4 : .7) + '"/>';
    }
    // Hậu Thiên Bát Quái theo hướng: góc → 3 vạch (từ trong ra ngoài; 1 = liền)
    var QUAI = { 0: [0, 1, 0], 45: [0, 0, 1], 90: [1, 0, 0], 135: [0, 1, 1], 180: [1, 0, 1], 225: [0, 0, 0], 270: [1, 1, 0], 315: [1, 1, 1] };
    for (var ang in QUAI) {
      html += '<g transform="translate(160,160) rotate(' + ang + ')" fill="#e8b44a" opacity=".9">';
      QUAI[ang].forEach(function (s, k) {
        var y = -(66 + k * 8);
        html += s ? '<rect x="-11" y="' + (y - 1.7) + '" width="22" height="3.4" rx="1"/>' : '<rect x="-11" y="' + (y - 1.7) + '" width="9" height="3.4" rx="1"/><rect x="2" y="' + (y - 1.7) + '" width="9" height="3.4" rx="1"/>';
      });
      html += '</g>';
    }
    html += '<circle cx="160" cy="160" r="27" fill="none" stroke="#e8b44a" stroke-width="1"/>';
    g.innerHTML = html;
    var first = svg.querySelector('path[id^="arc-"]');
    svg.insertBefore(g, svg.querySelector('g[transform="translate(160,160)"]'));   // dưới chữ, trên các cung màu
    var tam = svg.querySelector('circle[r="18"]'); if (tam) tam.setAttribute('class', 'la-ban-tam');
  }
  if (document.readyState !== 'loading') dung(); else document.addEventListener('DOMContentLoaded', dung);
})();


/* === gon-gon.js === */
/* gon-gon.js — trình bày gọn: đoạn dài chỉ hiện 1 câu tóm tắt, bấm "Chi tiết" mới mở; có nút mở/thu cả tab. */
(function () {
  var BO_QUA = '.dn-card,.dn-extra,#svgLaBan,button,summary,details,select,input,table,svg,canvas,h1,h2,h3,h4,.tab-container,.gon-tools,.app-header,.error-box,.matrix-container,.hk-grid';
  var INLINE = /^(B|STRONG|I|EM|SPAN|BR|A|U|SMALL|MARK|SUP|SUB|CODE)$/;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function chiInline(el) { for (var i = 0; i < el.children.length; i++) if (!INLINE.test(el.children[i].tagName)) return false; return el.children.length <= 14; }
  function tomTat(t) {
    t = t.replace(/\s+/g, ' ').trim();
    var m = t.match(/^(.{35,105}?[.;:!?])(\s|$)/);
    if (m) return m[1];
    if (t.length <= 100) return t;
    var cut = t.slice(0, 100), sp = cut.lastIndexOf(' ');
    return cut.slice(0, sp > 40 ? sp : 100) + '…';
  }
  function gonDoan(root) {
    var ds = root.querySelectorAll('p,li,div');
    for (var i = 0; i < ds.length; i++) {
      var el = ds[i];
      if (el.getAttribute('data-gon')) continue;
      if (el.matches(BO_QUA) || (el.parentElement && el.parentElement.closest(BO_QUA))) continue;
      var txt = el.textContent || '';
      if (txt.replace(/\s+/g, ' ').trim().length < 170 || !chiInline(el)) continue;
      var disp = window.getComputedStyle(el).display;
      if (disp === 'flex' || disp === 'grid' || disp === 'inline-flex') continue;   // giữ nguyên các hàng icon + chữ
      var full = el.innerHTML;
      el.setAttribute('data-gon', '1');
      el.innerHTML = '<details class="gon"><summary><span class="gon-snip">' + esc(tomTat(txt)) + '</span><span class="gon-cta">Chi tiết</span></summary><div class="gon-body">' + full + '</div></details>';
    }
  }
  function goiNhom(root) {            // khối thẻ mở rộng của "Điểm nhấn riêng" → thu vào nút bấm
    var nhan = ['🕰️ Giờ sinh · bên ngoài–bên trong · quan hệ · công việc', '📚 Thêm góc nhìn: thế mạnh, tiền bạc, tình cảm, năm cá nhân…'];
    var ex = root.querySelectorAll('.dn-extra');
    for (var i = 0; i < ex.length; i++) {
      var e = ex[i]; if (e.parentElement && e.parentElement.classList.contains('dn-fold')) continue;
      var d = document.createElement('details'); d.className = 'dn-fold';
      var s = document.createElement('summary'); s.textContent = nhan[Math.min(i, 1)];
      e.parentNode.insertBefore(d, e); d.appendChild(s); d.appendChild(e);
    }
  }
  function thanhCongCu(root) {
    var tabs = root.querySelectorAll('.tab-content');
    for (var i = 0; i < tabs.length; i++) {
      var t = tabs[i]; if (t.querySelector('.gon-tools')) continue;
      var bar = document.createElement('div'); bar.className = 'gon-tools no-print';
      bar.innerHTML = '<span>Bấm vào từng mục để xem chi tiết</span><button type="button" class="gon-all" data-mo="0">Mở tất cả</button>';
      t.insertBefore(bar, t.firstChild);
    }
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.gon-all'); if (!b) return;
    var mo = b.getAttribute('data-mo') !== '1', tab = b.closest('.tab-content');
    tab.querySelectorAll('details.gon,details.dn-fold').forEach(function (d) { d.open = mo; });
    b.setAttribute('data-mo', mo ? '1' : '0'); b.textContent = mo ? 'Thu gọn tất cả' : 'Mở tất cả';
  });
  function ap() { var r = document.getElementById('resultSection'); if (!r) return; goiNhom(r); gonDoan(r); thanhCongCu(r); }
  sauKhiTai(function (data) { try { if (data && data.success !== false) ap(); } catch (e) { console.error(e); } });
})();


/* === menu-top.js === */
/* menu-top.js — Menu 4 mục luôn hiển thị khi cuộn, ở MỌI tab.
   • Điện thoại / tablet (<1024px): thanh cố định sát mép trên màn hình.
   • Laptop / PC / iPad ngang (>=1024px): menu NỔI như nút hotline: nằm ngay dưới banner "Ngày Âm Lịch Quy Đổi",
     khi cuộn thì trôi lên rồi dừng ở mép trên (cách 12px) và đi theo suốt trang. */
(function () {
  var bar = null, spacer = null, mq = window.matchMedia ? window.matchMedia('(min-width: 1024px)') : { matches: false }, cho = false;
  function chinhChieuCao() { if (bar) document.documentElement.style.setProperty('--menu-h', bar.offsetHeight + 'px'); }
  function viTri() {
    cho = false;
    if (!bar || !document.body.classList.contains('has-menu')) return;
    if (!mq.matches) {                                   // chế độ thanh trên cùng: xoá mọi vị trí đặt tay
      bar.style.top = bar.style.left = bar.style.width = '';
      if (spacer) spacer.style.display = 'none';
      chinhChieuCao(); return;
    }
    var kq = document.getElementById('resultSection'), bn = document.getElementById('bannerMenh');
    if (!kq || !bn) return;
    if (!spacer) { spacer = document.createElement('div'); spacer.id = 'menuCho'; bn.parentNode.insertBefore(spacer, bn.nextSibling); }
    var r = kq.getBoundingClientRect(), b = bn.getBoundingClientRect();
    spacer.style.display = 'block';
    spacer.style.height = (bar.offsetHeight + 3) + 'px';  // chừa chỗ để nội dung bên dưới không bị menu che
    bar.style.left = r.left + 'px';
    bar.style.width = r.width + 'px';
    bar.style.top = Math.max(12, b.bottom + 12) + 'px';   // dưới banner; cuộn quá thì dừng ở 12px
  }
  function hen() { if (cho) return; cho = true; (window.requestAnimationFrame || setTimeout)(viTri); }
  function khoiTao() {
    bar = document.getElementById('mainTabs');
    if (!bar) return;
    if (bar.parentNode !== document.body) document.body.appendChild(bar);   // thoát khỏi mọi khung cha (transform/overflow/animation)
    window.addEventListener('scroll', hen, { passive: true });
    window.addEventListener('resize', function () { chinhChieuCao(); hen(); });
    window.addEventListener('orientationchange', function () { setTimeout(function () { chinhChieuCao(); hen(); }, 250); });
    if (window.ResizeObserver) new ResizeObserver(function () { chinhChieuCao(); hen(); }).observe(bar);
    if (mq.addEventListener) mq.addEventListener('change', hen);
  }
  if (document.readyState !== 'loading') khoiTao(); else document.addEventListener('DOMContentLoaded', khoiTao);
  sauKhiTai(function (data) {
      if (data && data.success !== false) { document.body.classList.add('has-menu'); chinhChieuCao(); viTri(); setTimeout(function () { chinhChieuCao(); viTri(); }, 300); } });
  // Đổi tab làm chiều cao trang thay đổi → tính lại vị trí
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('#mainTabs')) setTimeout(hen, 60); });
})();


/* === tu-dien.js === */
/* tu-dien.js — Giải nghĩa thuật ngữ bằng lời dễ hiểu (bấm vào từ gạch chân vàng) + thẻ "Đọc nhanh trong 30 giây". */
(function () {
  var TU = {
    'Nhật Chủ': 'Là "chính bạn" trong lá số — một chữ (Can) của ngày sinh đại diện cho bản thân bạn. Mọi yếu tố khác được so với nó.',
    'Dụng Thần': 'Hành (Mộc, Hỏa, Thổ, Kim, Thủy) giúp lá số của bạn cân bằng nhất. Hiểu đơn giản: cái bạn nên "bổ sung" thêm trong đời sống.',
    'Hỷ Thần': 'Hành hỗ trợ cho Dụng Thần, cũng mang lại thuận lợi nhưng nhẹ hơn.',
    'Ngũ Hành': 'Năm nhóm tính chất: Mộc (phát triển), Hỏa (nhiệt huyết), Thổ (vững chắc), Kim (kỷ luật), Thủy (linh hoạt). Mỗi người có đủ cả năm, chỉ khác tỷ lệ.',
    'Bát Tự': 'Còn gọi là Tứ Trụ: 8 chữ gồm Can-Chi của giờ, ngày, tháng, năm sinh. Đây là "bản đồ" để luận tính cách và vận.',
    'Tứ Trụ': 'Bốn cột thời gian sinh (giờ, ngày, tháng, năm), mỗi cột gồm một Can và một Chi.',
    'Đại Vận': 'Các chặng 10 năm trong đời. Mỗi chặng có "thời tiết" riêng: lúc thuận lợi, lúc cần thận trọng.',
    'Lưu Niên': 'Vận của từng năm cụ thể, xem trong bối cảnh Đại Vận đang chạy.',
    'Nạp Âm': 'Một cách gán "hành" và hình ảnh thiên nhiên cho từng năm sinh (ví dụ Lộ Bàng Thổ = đất ven đường).',
    'Tam Tai': 'Giai đoạn 3 năm liên tiếp theo quan niệm dân gian là nhiều trắc trở hơn. Chỉ nên xem như lời nhắc cẩn trọng.',
    'Kim Lâu': 'Tuổi mụ chia 9 dư 1, 3, 6 hoặc 8 — theo dân gian không nên khởi công lớn như xây nhà, cưới hỏi.',
    'Hoang Ốc': 'Cách xem tuổi làm nhà theo 6 mức (Nhất Cát đến Lục Hoang Ốc). Mức tốt hay xấu chỉ mang tính tham khảo.',
    'Cửu Diệu': 'Chín ngôi sao chiếu mệnh luân phiên theo tuổi, theo dân gian mỗi sao ứng với một mức may mắn trong năm.',
    'Cung Phi': 'Một "cung mệnh" tính từ năm sinh và giới tính, dùng để chọn hướng nhà, hướng bàn làm việc, hướng giường.',
    'Bát Trạch': 'Phương pháp chọn hướng (8 hướng) tốt-xấu theo Cung Phi của từng người trong phong thủy.',
    'Huyền Không': 'Phong thủy theo "sao bay" từng năm: mỗi năm 9 ngôi sao đổi chỗ trong 9 hướng của ngôi nhà.',
    'Số Chủ Đạo': 'Con số rút từ ngày-tháng-năm sinh trong Thần số học, mô tả khuynh hướng và bài học chính của đời bạn.',
    'Năm Cá Nhân': 'Con số (1–9) cho biết "chủ đề" của năm với riêng bạn, lặp lại theo chu kỳ 9 năm.',
    'Cung Mọc': 'Cung hoàng đạo đang mọc ở chân trời lúc bạn sinh — nói về vẻ ngoài và ấn tượng đầu tiên.',
    'Mặt Trăng': 'Trong chiêm tinh, cung của Mặt Trăng nói về cảm xúc bên trong và nhu cầu tinh thần của bạn.',
    'Mặt Trời': 'Cung Mặt Trời là cung hoàng đạo quen thuộc theo ngày sinh — phần "cốt lõi" của tính cách.',
    'Thập Thần': 'Mười mối quan hệ giữa Nhật Chủ và các yếu tố khác (tài, quan, ấn, thực thương, tỷ kiếp…), nói về tiền, công việc, học vấn, bạn bè.',
    'Thân Vượng': 'Nhật Chủ có nhiều năng lượng hỗ trợ (mạnh). Khi đó thường cần "tiêu bớt" để cân bằng.',
    'Thân Nhược': 'Nhật Chủ ít năng lượng hỗ trợ (yếu). Khi đó thường cần được "nâng đỡ" thêm.',
    'Thiên Can': 'Mười chữ Giáp, Ất, Bính, Đinh, Mậu, Kỷ, Canh, Tân, Nhâm, Quý. Chữ Can của ngày sinh chính là "bạn" trong lá số.',
    'Địa Chi': 'Mười hai con giáp Tý, Sửu, Dần… Mỗi Chi mang một hành và một mùa, và đi cùng Can tạo thành một cặp như "Giáp Ngọ".',
    'Can Chi': 'Một cặp gồm Can (chữ trên) và Chi (chữ dưới), ví dụ "Giáp Ngọ". Mỗi trụ trong lá số là một cặp Can Chi.',
    'Ấn Tinh': 'Hành sinh ra bạn, giống "người nuôi dưỡng": học hỏi, nghỉ ngơi, người che chở.',
    'Tỷ Kiếp': 'Hành cùng hành với bạn, giống "bạn bè, đồng đội" cùng tính chất với bạn.',
    'Thực Thương': 'Hành do bạn sinh ra, giống "sản phẩm bạn tạo ra": sáng tạo, trình bày, biểu đạt.',
    'Tài Tinh': 'Hành bạn khắc chế, giống "thứ bạn kiểm soát và thu về": công việc có kết quả, tiền bạc, nguồn lực.',
    'Quan Sát': 'Hành khắc chế bạn, giống "khung kỷ luật": quy tắc, áp lực, thử thách giúp bạn rèn luyện.',
    'Phe Ta': 'Các hành đang hỗ trợ bản thân bạn (cùng hành với bạn hoặc sinh ra bạn).',
    'Trợ Lực': 'Phần sức mạnh hỗ trợ bạn trong lá số.',
    'Tiêu Hao': 'Phần sức mạnh làm bạn hao sức hoặc bị kìm chế trong lá số.',
    'điều hậu': 'Cân bằng nóng–lạnh theo mùa sinh: sinh mùa đông thường cần thêm "ấm", sinh mùa hè cần thêm "mát".',
    'Dụng Thần phụ': 'Hành bổ trợ thứ hai, khi cách tính theo tỷ lệ % chọn một hành khác với Dụng Thần chính.',
    'Tiết Khí': 'Các mốc 24 tiết trong năm theo vị trí Mặt Trời (như Lập Xuân, Kinh Trập). Bát Tự chia tháng theo các mốc này, không theo tháng dương lịch.'
  };
  var KEYS = Object.keys(TU).sort(function (a, b) { return b.length - a.length; });
  function chiaDoan(text, daDung) {            // tách văn bản thành các đoạn thường / thuật ngữ (mỗi thuật ngữ chỉ đánh dấu 1 lần)
    var out = [], i = 0, buf = '';
    while (i < text.length) {
      var hit = null;
      for (var k = 0; k < KEYS.length; k++) { if (!daDung[KEYS[k]] && text.substr(i, KEYS[k].length) === KEYS[k]) { hit = KEYS[k]; break; } }
      if (hit) { if (buf) out.push({ t: buf }); buf = ''; out.push({ t: hit, tu: hit }); daDung[hit] = 1; i += hit.length; }
      else { buf += text[i]; i++; }
    }
    if (buf) out.push({ t: buf });
    return out;
  }
  window.__chiaDoanTuNgu = chiaDoan;
  var BO_QUA = 'button,summary,select,input,script,style,svg,canvas,h1,h2,h3,h4,.tu-ngu,.dn-code,.gon-tools,#mainTabs,.tro-ly,.tu-pop';
  function danhDau(root) {
    var daDung = {}, w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), nodes = [], n;
    while ((n = w.nextNode())) { if (n.nodeValue.trim().length > 1 && !(n.parentElement && n.parentElement.closest(BO_QUA))) nodes.push(n); }
    nodes.forEach(function (node) {
      var segs = chiaDoan(node.nodeValue, daDung);
      if (segs.length === 1 && !segs[0].tu) return;
      var f = document.createDocumentFragment();
      segs.forEach(function (s) {
        if (s.tu) { var sp = document.createElement('span'); sp.className = 'tu-ngu'; sp.setAttribute('data-tu', s.tu); sp.setAttribute('data-gt', String(TU[s.tu] || '').split(/[.;—]/)[0].slice(0, 80)); sp.setAttribute('tabindex', '0'); sp.setAttribute('role', 'button'); sp.textContent = s.t; f.appendChild(sp); }
        else f.appendChild(document.createTextNode(s.t));
      });
      node.parentNode.replaceChild(f, node);
    });
  }
  window.__danhDauTuNgu = danhDau;
  var pop = null;
  function dong() { if (pop) { pop.remove(); pop = null; } }
  function mo(el) {
    dong();
    pop = document.createElement('div'); pop.className = 'tu-pop'; pop.setAttribute('role', 'dialog');
    pop.innerHTML = '<b></b><p></p>'; pop.firstChild.textContent = el.getAttribute('data-tu'); pop.lastChild.textContent = TU[el.getAttribute('data-tu')];
    document.body.appendChild(pop);
    var r = el.getBoundingClientRect(), pw = pop.offsetWidth, ph = pop.offsetHeight;
    var left = Math.min(Math.max(8, r.left + r.width / 2 - pw / 2), window.innerWidth - pw - 8);
    var top = r.bottom + 8; if (top + ph > window.innerHeight - 8) top = Math.max(8, r.top - ph - 8);
    pop.style.left = left + 'px'; pop.style.top = top + 'px';
  }
  document.addEventListener('click', function (e) { var t = e.target.closest && e.target.closest('.tu-ngu'); if (t) { e.preventDefault(); mo(t); } else if (!(e.target.closest && e.target.closest('.tu-pop'))) dong(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') dong(); if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('tu-ngu')) { e.preventDefault(); mo(e.target); } });
  window.addEventListener('scroll', dong, { passive: true });

  function theDocNhanh(d) {
    return '<section class="doc-nhanh" id="docNhanh"><h3>📖 Đọc nhanh trong 30 giây</h3><div class="dnh-grid">' +
      '<div><span>1️⃣</span><b>Bạn là ai?</b><p>Tính cách chính của bạn thuộc hành <b>' + esc(d.nguHanh) + '</b>. Hãy xem đó là "màu nền" của con người bạn.</p></div>' +
      '<div><span>2️⃣</span><b>Nên bổ sung gì?</b><p>Hành giúp bạn cân bằng là <b>' + esc(d.dungThan) + '</b>. Chọn màu sắc, thói quen, môi trường thuộc hành này sẽ hợp với bạn.</p></div>' +
      '<div><span>3️⃣</span><b>Năm nay thế nào?</b><p>Năm cá nhân của bạn là số <b>' + esc(d.namCaNhan) + '</b> — mỗi năm một "chủ đề". Xem tab Vận hạn để biết chi tiết.</p></div>' +
      '</div><p class="dnh-meo">💡 Chữ <span class="tu-ngu demo" tabindex="0">gạch chân vàng</span> là thuật ngữ — bấm vào để xem giải nghĩa dễ hiểu. Kết quả chỉ mang tính tham khảo.</p></section>';
  }
  sauKhiTai(function (data) {
      try {
        if (!data || data.success === false) return;
        var cu = document.getElementById('docNhanh'); if (cu) cu.remove();
        var tab = document.getElementById('tab-tongquan'), dn = document.getElementById('diemNhanRieng');
        if (tab) { var anchor = dn || tab.querySelector('.gon-tools'); anchor ? anchor.insertAdjacentHTML(dn ? 'beforebegin' : 'afterend', theDocNhanh(data)) : tab.insertAdjacentHTML('afterbegin', theDocNhanh(data)); }
        var r = document.getElementById('resultSection'); if (r) danhDau(r);
        var demo = document.querySelector('.tu-ngu.demo'); if (demo) demo.setAttribute('data-tu', 'Nhật Chủ');
      } catch (e) { console.error(e); } });
})();


/* === noi-dung-tab.js === */
/* noi-dung-tab.js — thẻ "Hiểu nhanh" bằng lời đời thường cho 3 tab: Bát Tự, Thần số học, Vận hạn. Có biến thể câu chữ theo lá số. */
(function () {
  var H = ['Mộc', 'Hỏa', 'Thổ', 'Kim', 'Thủy'], ICON = { 'Mộc': '🌳', 'Hỏa': '🔥', 'Thổ': '⛰️', 'Kim': '⚔️', 'Thủy': '🌊' };
  var SO = { 1: ['Tiên phong', 'tự tin, dám bắt đầu', 'dễ cứng đầu, ngại nhờ giúp'], 2: ['Hòa giải', 'lắng nghe, tinh tế', 'dễ nhạy cảm, ngại nói "không"'], 3: ['Biểu đạt', 'vui vẻ, sáng tạo', 'dễ phân tán, ngại việc khô khan'],
    4: ['Nền tảng', 'kỷ luật, đáng tin', 'dễ cứng nhắc, làm quá sức'], 5: ['Tự do', 'linh hoạt, thích khám phá', 'dễ chán, thiếu kiên định'], 6: ['Chăm sóc', 'ấm áp, có trách nhiệm', 'dễ ôm đồm, lo cho người khác quá mức'],
    7: ['Chiêm nghiệm', 'sâu sắc, ham học', 'dễ khép kín, hay hoài nghi'], 8: ['Thành tựu', 'giỏi quản trị, bền chí', 'dễ coi trọng thành công và tiền quá mức'], 9: ['Nhân ái', 'rộng lượng, nhìn xa', 'dễ hy sinh quá mức, khó buông'] };
  var NAM = { 1: ['bắt tay vào việc mới, đặt mục tiêu', 'ôm quá nhiều việc cùng lúc'], 2: ['hợp tác, chăm các mối quan hệ', 'ép tiến độ, nóng vội'], 3: ['giao lưu, sáng tạo, thể hiện bản thân', 'nói nhiều hơn làm'],
    4: ['sắp xếp, tiết kiệm, làm chắc nền móng', 'liều lĩnh đổi hướng đột ngột'], 5: ['thử điều mới, đi xa, học kỹ năng lạ', 'quyết định bốc đồng'], 6: ['chăm gia đình, nhà cửa, sức khỏe', 'gánh hết trách nhiệm của người khác'],
    7: ['học sâu, nghỉ ngơi, nhìn lại hướng đi', 'cố gồng làm việc ồn ào'], 8: ['công việc, tiền bạc, giữ quyền chủ động', 'đánh đổi sức khỏe lấy thành tích'], 9: ['tổng kết, dọn bớt cái cũ, giúp đỡ người khác', 'khởi động dự án lớn mới toanh'] };
  var TRU = [['Năm', 'canChiNam', 'môi trường lớn lên và hình ảnh với xã hội'], ['Tháng', 'canChiThang', 'gia đình gốc, sự nghiệp, cách làm việc'], ['Ngày', 'canChiNgay', 'chính bạn và đời sống đôi lứa'], ['Giờ', 'canChiGio', 'con cái, tuổi về sau, thế giới nội tâm']];

  function theBatTu(d, r) {
    var bt = d.batTu || {}, pc = d.phanTramNguHanhMang || [0, 0, 0, 0, 0], mx = 0, mn = 0, i;
    for (i = 1; i < 5; i++) { if (pc[i] > pc[mx]) mx = i; if (pc[i] < pc[mn]) mn = i; }
    var tru = TRU.map(function (t) { return '<div class="nd-tru"><span>' + t[0] + '</span><b>' + esc(bt[t[1]]) + '</b><small>' + t[2] + '</small></div>'; }).join('');
    var mo = pick(['Bát Tự là 8 chữ ghi lại thời điểm bạn sinh. Đừng lo thuật ngữ — chỉ cần nhìn 4 ô dưới đây:', 'Hãy hình dung lá số như một bức ảnh chụp lúc bạn chào đời, gồm 4 "khung" thời gian:', 'Lá số gồm bốn cột, mỗi cột nói về một mảng cuộc sống của bạn:'], r);
    return '<div class="nd-tab"><h3>☯️ Hiểu nhanh lá số của bạn</h3><p>' + mo + '</p><div class="nd-tru-grid">' + tru + '</div>' +
      '<p class="nd-kq">' + ICON[H[mx]] + ' Mạnh nhất: <b>' + H[mx] + ' (' + pc[mx] + '%)</b> &nbsp;•&nbsp; ' + ICON[H[mn]] + ' Thiếu nhất: <b>' + H[mn] + ' (' + pc[mn] + '%)</b></p>' +
      '<p class="nd-meo">💡 ' + pick(['Hành thiếu không có nghĩa là xấu — chỉ là phần bạn nên chủ động bù đắp bằng thói quen.', 'Không có lá số "tốt" hay "xấu", chỉ có lá số nghiêng về một phía và cần cân bằng lại.', 'Hành mạnh là thế mạnh, hành yếu là chỗ có thể rèn thêm — ai cũng có cả hai.'], r) + '</p></div>';
  }
  function theThanSo(d, r) {
    var ts = d.thanSo || {}, cd = d.soChuDao, k = cd === 11 ? 2 : (cd === 22 ? 4 : (cd === 33 ? 6 : cd)), s = SO[k] || SO[1];
    var tenMuiTen = function (a) { return (a && a.length) ? a.map(function (m) { return esc(m.name); }).join(', ') : 'không có'; };
    var py = (ts.pyramid || []).map(function (p) { var q = SO[p.index] || SO[1]; return '<li><b>Giai đoạn ' + p.dinh + '</b> (quanh tuổi ' + p.tuoi + '): chủ đề <b>' + q[0] + '</b> — ' + q[1] + '</li>'; }).join('');
    return '<div class="nd-tab"><h3>🔢 Hiểu nhanh Thần số học</h3>' +
      '<p>' + pick(['Con số chủ đạo của bạn là', 'Con số "đặc trưng" của bạn là', 'Từ ngày sinh, ta rút ra con số'], r) + ' <b>' + esc(cd) + '</b> — từ khóa: <b>' + s[0] + '</b>.</p>' +
      '<div class="nd-2col"><div class="nd-ok">👍 <b>Điểm mạnh</b><br>' + s[1] + '</div><div class="nd-warn">⚠️ <b>Dễ vướng</b><br>' + s[2] + '</div></div>' +
      '<p class="nd-kq">🏹 Mũi tên bạn có: <b>' + tenMuiTen(ts.muiTenSoHuu) + '</b><br>⭕ Còn trống: <b>' + tenMuiTen(ts.muiTenTrong) + '</b></p>' +
      '<p class="nd-meo">💡 Mũi tên "có" là thế mạnh tự nhiên; mũi tên "trống" là kỹ năng bạn có thể chủ động rèn dần.</p>' +
      (py ? '<p><b>4 chặng đời theo kim tự tháp:</b></p><ul class="nd-ul">' + py + '</ul>' : '') + '</div>';
  }
  function dai(ok) { return ok ? '<span class="nd-dot xanh">An toàn</span>' : '<span class="nd-dot do">Cần lưu ý</span>'; }
  function theVanHan(d, r) {
    var t = d.tamTai || {}, kl = d.kimLau || {}, ho = (d.hoangOc && d.hoangOc.obj) || {}, cd = d.cuuDieu || {}, nam = d.namCaNhan, n = NAM[nam] || NAM[1];
    var dv = (d.danhSachCanChiDaiVan || []).slice(0, 4).map(function (x, i) { return '<li><b>Chặng ' + (i + 1) + '</b> (từ khoảng ' + ((d.tuoiKhoiDaiVanThucTe || 0) + 10 * i) + ' tuổi): ' + esc(x.canChi) + ' — hành ' + esc(x.hanh) + '</li>'; }).join('');
    return '<div class="nd-tab"><h3>📆 Hiểu nhanh năm ' + esc(d.huyenKhong ? d.huyenKhong.nam : '') + '</h3>' +
      '<p>' + pick(['Năm này, "chủ đề" của bạn là số', 'Theo Thần số học, năm này mang con số', 'Bạn đang ở năm cá nhân số'], r) + ' <b>' + esc(nam) + '</b>.</p>' +
      '<div class="nd-2col"><div class="nd-ok">✅ <b>Hợp để</b><br>' + n[0] + '</div><div class="nd-warn">🚧 <b>Nên tránh</b><br>' + n[1] + '</div></div>' +
      '<div class="nd-den"><div>Tam Tai ' + dai(!t.isPham) + '</div><div>Kim Lâu ' + dai(!kl.isPham) + '</div><div>Hoang Ốc ' + dai(ho.tot !== false) + '</div></div>' +
      '<p class="nd-kq">⭐ Sao chiếu mệnh: <b>' + esc(cd.sao || '—') + '</b> &nbsp;•&nbsp; Hạn: <b>' + esc(cd.han || '—') + '</b></p>' +
      '<p class="nd-meo">💡 Các mục trên là quan niệm dân gian, dùng như lời nhắc cẩn trọng — không phải điều chắc chắn sẽ xảy ra.</p>' +
      (dv ? '<p><b>Các chặng 10 năm (Đại Vận):</b></p><ul class="nd-ul">' + dv + '</ul>' : '') + '</div>';
  }
  window.__xayTheTab = function (d) {
    var seed = hash([d.batTu && d.batTu.canChiGio, d.batTu && d.batTu.canChiNgay, d.soChuDao, d.namCaNhan, d.nhatChu].join('|'));
    return { battu: theBatTu(d, prng(seed + 1)), thanso: theThanSo(d, prng(seed + 2)), luunien: theVanHan(d, prng(seed + 3)) };
  };
  sauKhiTai(function (data) {
      try {
        if (!data || data.success === false) return;
        var h = window.__xayTheTab(data), map = { 'tab-battu': h.battu, 'tab-thanso': h.thanso, 'tab-luunien': h.luunien };
        Object.keys(map).forEach(function (id) {
          var tab = document.getElementById(id); if (!tab) return;
          var cu = tab.querySelector('.nd-tab'); if (cu) cu.remove();
          var bar = tab.querySelector('.gon-tools');
          if (bar) bar.insertAdjacentHTML('afterend', map[id]); else tab.insertAdjacentHTML('afterbegin', map[id]);
          var el = tab.querySelector('.nd-tab'); if (!el) return; el.classList.add('rv'); setTimeout(function () { el.classList.add('hien'); }, 40);
          if (window.__danhDauTuNgu) window.__danhDauTuNgu(el);
        });
      } catch (e) { console.error(e); } });
})();


/* === hieu-ung.js === */
/* hieu-ung.js — hiệu ứng nhẹ: khối hiện dần khi cuộn, thanh ngũ hành chạy, số đếm. Tôn trọng "giảm chuyển động" của hệ thống. */
(function () {
  var giam = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var io = (!giam && 'IntersectionObserver' in window) ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('hien'); io.unobserve(e.target); } }); }, { threshold: 0.08, rootMargin: '0px 0px -5% 0px' }) : null;
  var SEL = '#resultSection .card,.dn-card,.doc-nhanh,.dn-extra article,.battu-card,.interpretation-box,.summary-box,.timeline-item,.direction-group';
  function demSo(b) {
    var m = String(b.textContent).match(/^([\d.]+)%$/); if (!m || giam) return;
    var den = parseFloat(m[1]), t0 = null;
    function buoc(t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / 800); b.textContent = (den * (1 - Math.pow(1 - p, 3))).toFixed(1).replace(/\.0$/, '') + '%'; if (p < 1) requestAnimationFrame(buoc); else b.textContent = m[1] + '%'; }
    requestAnimationFrame(buoc);
  }
  function ap() {
    document.querySelectorAll(SEL).forEach(function (el) {
      if (el.getAttribute('data-rv')) return; el.setAttribute('data-rv', '1');
      if (!io) { el.classList.add('hien'); return; }
      el.classList.add('rv'); io.observe(el);
    });
    document.querySelectorAll('.dn-chip b').forEach(demSo);
  }
  sauKhiTai(function (data) { try { if (data && data.success !== false) setTimeout(ap, 30); } catch (e) { console.error(e); } });
})();


/* === tro-ly.js === */
/* tro-ly.js — Nút trợ lý nổi, kéo thả mọi nơi. Bấm → danh sách gợi ý tra cứu thêm; chọn một mục → mở Google AI Mode với lời nhắc điền sẵn. */
(function () {
  var KHO = 'menhly.troly.vitri', btn = null, panel = null, drag = null, moved = false, lastData = null;
  function luu(v) { try { localStorage.setItem(KHO, JSON.stringify(v)); } catch (e) {} }
  function doc() { try { return JSON.parse(localStorage.getItem(KHO) || 'null'); } catch (e) { return null; } }

  // Lời nhắc chỉ chứa đặc điểm lá số, KHÔNG chứa họ tên hay ngày-giờ sinh cụ thể
  function xayLoiNhac(d) {
    var bt = d.batTu || {}, t = d.tamTai || {}, k = d.kimLau || {}, hk = d.huyenKhong || {}, bz = d.batTrach || {}, cd = d.cuuDieu || {};
    var tien = '\n\nQUY TẮC TRẢ LỜI:\n1) Chỉ dùng số liệu đã nêu (đã được tính sẵn); không tự lập lại lá số, không thêm sao hạn hay dữ kiện khác.\n2) Tiếng Việt đơn giản cho người mới, có ví dụ cụ thể.\n3) Trình bày tiêu đề ngắn và gạch đầu dòng, tối đa khoảng 350 từ.\n4) Nói rõ đây là quan niệm tham khảo, không phải khoa học hay lời khuyên y tế, tài chính; không phán định mệnh, không dọa dẫm.';
    var nen = 'DỮ LIỆU (lá số Bát Tự đã tính sẵn): Nhật Chủ ' + d.nhatChu + ' (hành ' + d.nguHanh + '), Dụng Thần ' + d.dungThan + ', Hỷ Thần ' + d.hyThan + '; trụ năm ' + bt.canChiNam + ', tháng ' + bt.canChiThang + ', ngày ' + bt.canChiNgay + ', giờ ' + bt.canChiGio + '. ';
    return [
      ['🧒', 'Giải thích lá số cho người mới', nen + 'Hãy giải thích từng thuật ngữ (Nhật Chủ, Dụng Thần, Hỷ Thần, ngũ hành) bằng lời đơn giản rồi tóm tắt tính cách của tôi trong 5 ý ngắn. ' + tien],
      ['🎨', 'Màu sắc & thói quen hợp Dụng Thần ' + d.dungThan, nen + 'Gợi ý màu sắc, chất liệu, hướng bàn làm việc và 5 thói quen hằng ngày để bổ sung hành ' + d.dungThan + ' một cách thực tế. ' + tien],
      ['💼', 'Nghề nghiệp & phong cách làm việc', nen + 'Nêu 8 nhóm nghề phù hợp, điểm mạnh yếu khi làm việc nhóm và cách phát triển sự nghiệp. ' + tien],
      ['📅', 'Vận hạn năm ' + (hk.nam || ''), 'Năm ' + (hk.nam || '') + ', tôi ' + (t.isPham ? 'phạm' : 'không phạm') + ' Tam Tai, Kim Lâu: ' + (k.isPham ? 'phạm' : 'không phạm') + ', sao hạn ' + (cd.sao || '') + ' (' + (cd.han || '') + '), năm cá nhân Thần số học ' + d.namCaNhan + '. Hãy giải thích từng khái niệm ngắn gọn và đưa 5 lời khuyên trung lập cho năm này. ' + tien],
      ['🔢', 'Thần số học: số chủ đạo ' + d.soChuDao, 'Giải thích ý nghĩa Số chủ đạo ' + d.soChuDao + ' và Năm cá nhân ' + d.namCaNhan + ' trong Thần số học Pythagoras: điểm mạnh, thử thách, lời khuyên cho năm này. ' + tien],
      ['🏠', 'Hướng nhà/bàn làm việc theo Bát Trạch', 'Tôi thuộc cung phi ' + bz.cungPhi + ' (' + bz.nhomHuong + '). Hãy giải thích Bát Trạch là gì và gợi ý cách bố trí hướng giường, bàn làm việc, bếp theo cung phi này, kèm cách xử lý khi không thể đổi hướng. ' + tien],
      ['💞', 'Xem mức bổ trợ với một người khác (nhập thông tin người đó bên AI)', nen + 'Tôi muốn xem hai người bổ trợ cho nhau thế nào. Hãy hỏi tôi lần lượt ngày, tháng, năm, giờ sinh, giới tính và tỉnh/thành Việt Nam của người kia, rồi so sánh theo Bát Tự (ngũ hành, Dụng Thần), Thần số học, cung hoàng đạo và Bát Trạch. Chỉ ra điểm hợp, điểm cần lưu ý và gợi ý cách giao tiếp, cách hai người bù đắp cho nhau. Không đưa ra phán quyết "hợp" hay "không hợp để kết hôn" và không dọa dẫm; đây chỉ là góc nhìn tham khảo, các quyết định quan trọng phải dựa trên sự hiểu nhau thực tế. ' + tien],
      ['🌟', 'Bộ ba Mặt Trời–Mặt Trăng–Cung Mọc', 'Cung Mặt Trời ' + d.zodiacSign + ', Mặt Trăng ' + d.moonSign + ', Cung Mọc ' + d.ascendant + '. Hãy giải thích ý nghĩa từng vị trí và cách chúng kết hợp, bằng lời dễ hiểu. ' + tien]
    ];
  }
  window.__xayLoiNhac = xayLoiNhac;

  function moGoogleAI(p) {
    try { navigator.clipboard && navigator.clipboard.writeText(p); } catch (e) {}       // dự phòng: dán vào Gemini/ChatGPT
    window.open('https://www.google.com/search?udm=50&q=' + encodeURIComponent(p), '_blank', 'noopener');
  }
  function dongPanel() { if (panel) { panel.remove(); panel = null; } }
  function moPanel() {
    dongPanel(); if (!lastData) return;
    var ds = xayLoiNhac(lastData);
    panel = document.createElement('div'); panel.className = 'tro-ly-panel';
    panel.innerHTML = '<div class="tlp-head"><b>🤖 Tra cứu thêm với Google AI</b><button type="button" class="tlp-x" aria-label="Đóng">✕</button></div>' +
      '<p class="tlp-note">Chọn một mục: lời nhắc đã được điền sẵn (mục "người khác" sẽ hỏi bạn thông tin ngay bên AI, app không lưu thông tin đó). Khi bấm, nội dung (chỉ gồm đặc điểm lá số, không có họ tên hay ngày sinh) sẽ được gửi sang Google.</p><ul>' +
      ds.map(function (x, i) { return '<li><button type="button" data-i="' + i + '"><span>' + x[0] + '</span><em>' + esc(x[1]) + '</em><i>↗</i></button></li>'; }).join('') +
      '</ul><button type="button" class="tlp-copy">📋 Sao chép lời nhắc (dán vào Gemini, ChatGPT…)</button>';
    document.body.appendChild(panel);
    var r = btn.getBoundingClientRect(), pw = panel.offsetWidth, ph = panel.offsetHeight;
    var left = Math.min(Math.max(8, r.left + r.width / 2 - pw / 2), window.innerWidth - pw - 8);
    var top = (r.top > ph + 16) ? r.top - ph - 10 : Math.min(r.bottom + 10, window.innerHeight - ph - 8);
    panel.style.left = left + 'px'; panel.style.top = Math.max(8, top) + 'px';
    panel.querySelector('.tlp-x').onclick = dongPanel;
    panel.querySelectorAll('li button').forEach(function (b) { b.onclick = function () { moGoogleAI(ds[+b.getAttribute('data-i')][2]); }; });
    panel.querySelector('.tlp-copy').onclick = function (e) { var all = ds[0][2]; try { navigator.clipboard.writeText(all); e.target.textContent = '✅ Đã sao chép lời nhắc đầu tiên'; } catch (x) { e.target.textContent = 'Không sao chép được'; } };
  }
  function kep(x, y) { var s = btn.offsetWidth; return { x: Math.min(Math.max(6, x), window.innerWidth - s - 6), y: Math.min(Math.max(6, y), window.innerHeight - s - 6) }; }
  function dat(x, y) { var p = kep(x, y); btn.style.left = p.x + 'px'; btn.style.top = p.y + 'px'; btn.style.right = btn.style.bottom = 'auto'; return p; }
  function tao() {
    if (btn) return;
    btn = document.createElement('button'); btn.type = 'button'; btn.className = 'tro-ly'; btn.setAttribute('aria-label', 'Trợ lý tra cứu thêm — kéo để di chuyển, bấm để mở'); btn.innerHTML = '<span>🤖</span><i>AI</i>';
    document.body.appendChild(btn);
    var v = doc(); if (v) dat(v.x, v.y); else dat(window.innerWidth - 74, window.innerHeight - 160);
    btn.addEventListener('pointerdown', function (e) { drag = { dx: e.clientX - btn.getBoundingClientRect().left, dy: e.clientY - btn.getBoundingClientRect().top, sx: e.clientX, sy: e.clientY }; moved = false; try { btn.setPointerCapture(e.pointerId); } catch (x) {} });
    btn.addEventListener('pointermove', function (e) { if (!drag) return; if (Math.abs(e.clientX - drag.sx) + Math.abs(e.clientY - drag.sy) > 6) { moved = true; dongPanel(); btn.classList.add('keo'); } if (moved) dat(e.clientX - drag.dx, e.clientY - drag.dy); });
    btn.addEventListener('pointerup', function () { if (!drag) return; btn.classList.remove('keo'); if (moved) luu({ x: parseFloat(btn.style.left), y: parseFloat(btn.style.top) }); else (panel ? dongPanel() : moPanel()); drag = null; });
    btn.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); panel ? dongPanel() : moPanel(); } });
    window.addEventListener('resize', function () { dat(parseFloat(btn.style.left) || 0, parseFloat(btn.style.top) || 0); dongPanel(); });
    document.addEventListener('click', function (e) { if (panel && !e.target.closest('.tro-ly-panel') && !e.target.closest('.tro-ly')) dongPanel(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') dongPanel(); });
  }
  sauKhiTai(function (data) { try { if (data && data.success !== false) { lastData = data; tao(); } } catch (e) { console.error(e); } });
})();


/* === bo-sung-2.js === */
/* bo-sung-2.js — (1) Cách tính minh bạch, (3) Vận hạn 12 tháng, (5) Chế độ Dễ hiểu / Chuyên sâu, (6) Dòng phiên bản. */
(function () {
  // ===== (6) Thông tin phiên bản — điền REVIEW khi có người rà soát thật sự đồng ý được nêu tên =====
  var PHIEN_BAN = '2026.11.1', NGAY_CAP_NHAT = '11/11/2026', REVIEW = '';   // ví dụ: 'Phần phép tính được đối chiếu bởi …, ngày …'
  function pick(a, seed) { return a[seed % a.length]; }

  // ===== (1) Cách tính minh bạch =====
  function theMinhBach(d) {
    var m = d.minhBach || {}, t = m.tiet || {}, bt = d.batTu || {}, dg = d.chiTietDanhGia || {};
    var khoi = function (tt, nd) { return '<details class="mb-in"><summary>' + tt + '</summary><div>' + nd + '</div></details>'; };
    return '<section class="mb-card no-print" id="cachTinh"><details><summary>🔍 Cách tính minh bạch — app tính lá số của bạn như thế nào</summary><div class="mb-body">' +
      '<p class="mb-intro">Mọi con số đều tính trực tiếp trên máy bạn từ vị trí thật của Mặt Trời và Mặt Trăng, không tra bảng sơ lược. Bấm từng mục để xem.</p>' +
      khoi('🕰️ Giờ sinh của bạn', 'Giờ đồng hồ bạn nhập: <b>' + esc(m.gioDongHo) + '</b> tại <b>' + esc(m.viTri) + '</b>. Do kinh độ khác kinh tuyến múi giờ, giờ mặt trời địa phương lệch <b>' + esc(m.phutLech) + ' phút</b>, nên giờ đã hiệu chỉnh là <b>' + esc(m.gioDaBu) + '</b> (ngày ' + esc(m.ngayDaBu) + '). Giờ này mới dùng để lập Trụ Giờ.') +
      khoi('🌞 Mốc Tiết Khí quanh ngày sinh', 'Bát Tự chia tháng theo <b>Tiết Khí</b> (vị trí Mặt Trời mỗi 30°), không theo tháng dương lịch. Tiết gần nhất trước ngày sinh: <b>' + esc(t.truoc && t.truoc.ten) + '</b> lúc ' + esc(t.truoc && t.truoc.gio) + '. Tiết kế tiếp: <b>' + esc(t.sau && t.sau.ten) + '</b> lúc ' + esc(t.sau && t.sau.gio) + '. Năm Bát Tự đổi tại <b>Lập Xuân</b> (' + esc(t.lapXuan) + '), vì vậy năm Bát Tự của bạn là <b>' + esc(m.namBatTu) + '</b>. Kinh độ Mặt Trời lúc sinh: <b>' + esc(m.kinhDoMatTroi) + '°</b>. Mốc giờ có thể lệch vài phút so với lịch in sẵn.') +
      khoi('🧱 Từng bước ra Tứ Trụ', 'Năm <b>' + esc(bt.canChiNam) + '</b> (theo Lập Xuân) • Tháng <b>' + esc(bt.canChiThang) + '</b> (theo Tiết Khí, Can tháng suy từ Can năm) • Ngày <b>' + esc(bt.canChiNgay) + '</b> (đếm liên tục theo số ngày Julius) • Giờ <b>' + esc(bt.canChiGio) + '</b> (Chi theo khung 2 giờ, Can suy từ Can ngày). Đại Vận đi <b>' + (m.thuan ? 'thuận' : 'nghịch') + '</b>, cách Tiết <b>' + esc(m.soNgayToiTiet) + ' ngày</b>, cứ 3 ngày tính 1 tuổi.') +
      khoi('☯️ Cách chọn Dụng Thần', 'Trạng thái: <b>' + esc(dg.trangThai) + '</b>. Dụng Thần chính: <b>' + esc(d.dungThan) + '</b>, Hỷ Thần: <b>' + esc(d.hyThan) + '</b>' + (dg.dungThanPhu ? ', Dụng Thần phụ (xét theo tỷ lệ %): <b>' + esc(dg.dungThanPhu) + '</b>' : '') + '. Hành được chọn có xét mùa sinh (điều hậu); trong khoảng 3% lá số, điều hậu được ưu tiên hơn quy tắc mạnh–yếu thông thường.') +
      khoi('📅 Vận hạn theo tháng', 'Mỗi tháng Bát Tự được chấm bằng cách so hành của Can–Chi tháng với Dụng Thần, Hỷ Thần và hành kỵ (<i>tạm quy ước là hành khắc Dụng Thần</i>), cộng trừ thêm khi Chi tháng hợp hoặc xung với Chi ngày sinh của bạn. Đây là quy ước tham khảo, không phải dự báo chắc chắn.') +
      khoi('⚖️ Giới hạn & quy ước', 'Múi giờ GMT+7 cho mọi năm; phạm vi 1900–2100. Ngày đổi lúc 0h. Cung Mặt Trăng và Cung Mọc là tính xấp xỉ (sai số vài độ; vĩ độ Cung Mọc lấy theo tỉnh). Âm lịch theo múi giờ GMT+7 nên một vài năm có thể lệch lịch Trung Quốc. Kết quả chỉ mang tính tham khảo.') +
      '<p class="mb-ver">Phiên bản ' + PHIEN_BAN + ' • cập nhật ' + NGAY_CAP_NHAT + (REVIEW ? ' • ' + esc(REVIEW) : '') + '</p></div></details></section>';
  }

  // ===== (3) Vận hạn 12 tháng =====
  var HANH_Y = { 'Mộc': ['khơi mầm, mở rộng', 'học hỏi, kết nối'], 'Hỏa': ['chủ động, nhiệt huyết', 'nổi bật, truyền cảm hứng'], 'Thổ': ['ổn định, tích lũy', 'chăm lo nền tảng'], 'Kim': ['dứt khoát, chắt lọc', 'kỷ luật, chuẩn hóa'], 'Thủy': ['linh hoạt, lắng nghe', 'nghiên cứu, thích nghi'] };
  var MUC = { thuan: ['Tháng thuận — hợp đẩy các việc quan trọng bạn đã cân nhắc kỹ.', 'Năng lượng đang hỗ trợ bạn; nên tận dụng để bắt tay vào việc đã chuẩn bị.'],
    binhOn: ['Tháng bình ổn — giữ nhịp đều, làm đúng kế hoạch.', 'Không quá nổi bật cũng ít trở ngại; hợp với việc thường ngày.'],
    canTrong: ['Tháng cần cẩn trọng — tránh quyết định vội, kiểm tra kỹ trước khi cam kết.', 'Nhịp hơi ngược với Dụng Thần; chậm lại, ưu tiên nghỉ ngơi và việc nhỏ.'] };
  var NHAN = { thuan: 'Thuận', binhOn: 'Bình ổn', canTrong: 'Cẩn trọng' };
  var SOTHANG = ['', 'khởi đầu', 'hợp tác', 'sáng tạo', 'nền tảng', 'thay đổi', 'chăm sóc', 'chiêm nghiệm', 'thành tựu', 'khép lại'];
  function theLichThang(d) {
    var lt = d.lichThang || [], goc = [d.batTu && d.batTu.canChiNgay, d.nhatChu, d.dungThan, d.namCaNhan].join('|');
    var nay = new Date(), nam = d.huyenKhong && d.huyenKhong.nam, hienTai = -1;
    if (nam === nay.getFullYear()) { lt.forEach(function (m, i) { var p = (m.tu || '').split('/'), q = (m.den || '').split('/'); if (!p[1]) return; var bd = new Date(nam, +p[1] - 1, +p[0]), kt = new Date(nam + (+q[1] < +p[1] ? 1 : 0), +q[1] - 1, +q[0]); if (nay >= bd && nay < kt) hienTai = i; }); }
    var chips = lt.map(function (m, i) { return '<button type="button" class="lt-chip ' + m.muc + (i === hienTai ? ' nay' : '') + '" data-i="' + i + '"><b>T' + (i + 1) + '</b><span>' + esc(m.canChi) + '</span><small>' + esc(m.tu) + '</small></button>'; }).join('');
    var chiTiet = lt.map(function (m, i) {
      var s = hash(goc + '|' + i), hy = HANH_Y[m.hanhChi] || HANH_Y['Thổ'];
      return '<div class="lt-ct" data-i="' + i + '" hidden><h4>Tháng ' + esc(m.tiet) + ' (' + esc(m.tu) + ' → ' + esc(m.den) + ') — <span class="lt-' + m.muc + '">' + NHAN[m.muc] + '</span></h4>' +
        '<p>Can–Chi tháng <b>' + esc(m.canChi) + '</b> (Can ' + esc(m.hanhCan) + ', Chi ' + esc(m.hanhChi) + '). Chủ đề của tháng: <b>' + pick(hy, s) + '</b>.</p><p>' + pick(MUC[m.muc], s >>> 3) + '</p>' +
        (m.soThang ? '<p class="lt-sub">Thần số học: số tháng cá nhân <b>' + m.soThang + '</b> — ' + SOTHANG[m.soThang] + '.</p>' : '') + '</div>';
    }).join('');
    return '<div class="nd-tab lt-card" id="lichThangCard"><h3>🗓️ Nhịp 12 tháng năm ' + esc(nam) + '</h3><p>Bấm một tháng để xem gợi ý. Tháng tính theo <b>Tiết Khí</b> (ngày bắt đầu hiện dưới mỗi ô), không trùng tháng dương lịch.</p>' +
      '<div class="lt-grid">' + chips + '</div><div class="lt-legend"><span class="thuan">Thuận</span><span class="binhOn">Bình ổn</span><span class="canTrong">Cẩn trọng</span>' + (hienTai >= 0 ? '<span class="nay">Tháng hiện tại</span>' : '') + '</div>' +
      '<div class="lt-panel" id="ltPanel"><p class="lt-hint">👆 Chọn một tháng ở trên.</p>' + chiTiet + '</div><p class="nd-meo">💡 Đây là gợi ý về nhịp năng lượng theo quy ước tham khảo, không phải dự báo chắc chắn. Việc quan trọng nên dựa trên tình hình thực tế của bạn.</p></div>';
  }
  document.addEventListener('click', function (e) {
    var c = e.target.closest && e.target.closest('.lt-chip'); if (!c) return;
    var p = document.getElementById('ltPanel'); if (!p) return;
    document.querySelectorAll('.lt-chip').forEach(function (x) { x.classList.toggle('chon', x === c); });
    p.querySelector('.lt-hint').hidden = true;
    p.querySelectorAll('.lt-ct').forEach(function (x) { x.hidden = x.getAttribute('data-i') !== c.getAttribute('data-i'); });
  });

  // ===== (5) Chế độ Dễ hiểu / Chuyên sâu =====
  var KHO = 'menhly.chedo';
  function docChe() { try { return localStorage.getItem(KHO) || 'de-hieu'; } catch (e) { return 'de-hieu'; } }
  function apChe(che, nguoiBam) {
    document.body.classList.toggle('de-hieu', che === 'de-hieu'); document.body.classList.toggle('chuyen-sau', che === 'chuyen-sau');
    document.querySelectorAll('.che-do button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-che') === che ? 'true' : 'false'); });
    if (nguoiBam) { document.querySelectorAll('details.gon,details.dn-fold').forEach(function (d) { d.open = (che === 'chuyen-sau'); }); try { localStorage.setItem(KHO, che); } catch (e) {} }
  }
  function dungCongTac() {
    var h = document.querySelector('.app-header'); if (!h || h.querySelector('.che-do')) return;
    var w = document.createElement('div'); w.className = 'che-do'; w.setAttribute('role', 'group'); w.setAttribute('aria-label', 'Chế độ đọc');
    w.innerHTML = '<button type="button" data-che="de-hieu">Dễ hiểu</button><button type="button" data-che="chuyen-sau">Chuyên sâu</button>';
    w.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) apChe(b.getAttribute('data-che'), true); });
    h.appendChild(w); apChe(docChe(), false);
  }
  function khoiTao() { dungCongTac(); /* Bỏ footer thứ 2 dư thừa — dùng footer gốc */ }
  if (document.readyState !== 'loading') khoiTao(); else document.addEventListener('DOMContentLoaded', khoiTao);

  sauKhiTai(function (data) {
      try {
        if (!data || data.success === false) return;
        var tab = document.getElementById('tab-luunien');
        if (tab) { var c = document.getElementById('lichThangCard'); if (c) c.remove(); var nd = tab.querySelector('.nd-tab'); var html = theLichThang(data); nd ? nd.insertAdjacentHTML('afterend', html) : tab.insertAdjacentHTML('afterbegin', html); var el = document.getElementById('lichThangCard'); if (el) { el.classList.add('rv'); setTimeout(function () { el.classList.add('hien'); }, 40); if (window.__danhDauTuNgu) window.__danhDauTuNgu(el); } }
        var r = document.getElementById('resultSection'), cu = document.getElementById('cachTinh'); if (cu) cu.remove();
        if (r) r.insertAdjacentHTML('beforeend', theMinhBach(data));
        apChe(docChe(), true);
      } catch (e) { console.error(e); } });
})();


/* === giai-thich-goc.js === */
/* giai-thich-goc.js — "Bạn là ai & vì sao": đặc điểm theo Nhật Chủ, bảng đối chiếu 4 trụ, và "nếu chỉ khác 1 dữ liệu"; cùng dòng "Căn cứ" cho từng thẻ nội dung. */
(function () {
  var H = ['Mộc', 'Hỏa', 'Thổ', 'Kim', 'Thủy'], ICON = { 'Mộc': '🌳', 'Hỏa': '🔥', 'Thổ': '⛰️', 'Kim': '⚔️', 'Thủy': '🌊' };
  var CAN = { 'Giáp': ['Cây đại thụ', 'Thẳng thắn, có chí hướng rõ ràng', 'Thích đi đầu và che chở người khác', 'Khó cúi đầu, đôi khi cứng nhắc'], 'Ất': ['Dây leo, hoa cỏ', 'Mềm mại, khéo thích nghi', 'Giỏi kết nối, biết nhún nhường đúng lúc', 'Dễ bị ảnh hưởng bởi người xung quanh'],
    'Bính': ['Mặt trời', 'Rộng rãi, nhiệt tình', 'Thích soi sáng và giúp đỡ người khác', 'Dễ nóng, muốn mọi việc diễn ra nhanh'], 'Đinh': ['Ngọn đèn, ánh nến', 'Ấm áp, tinh tế', 'Tập trung sâu vào điều mình quan tâm', 'Dễ để tâm và nghĩ nhiều'],
    'Mậu': ['Núi lớn', 'Vững chãi, đáng tin', 'Ít nói nhưng gánh vác tốt', 'Chậm thay đổi, hơi bảo thủ'], 'Kỷ': ['Ruộng vườn', 'Kiên nhẫn, chu đáo', 'Giỏi nuôi dưỡng và vun đắp', 'Hay lo xa, ngại va chạm'],
    'Canh': ['Thanh kiếm, sắt thép', 'Dứt khoát, trọng nghĩa', 'Thẳng thắn, rạch ròi đúng sai', 'Lời nói dễ làm người khác phật lòng'], 'Tân': ['Ngọc, trang sức', 'Tinh tế, có gu riêng', 'Tự trọng và cầu toàn', 'Dễ nhạy cảm với lời chê'],
    'Nhâm': ['Sông lớn', 'Phóng khoáng, tầm nhìn rộng', 'Nhiều ý tưởng, thích tự do', 'Dễ thiếu kiên định, chạy theo nhiều hướng'], 'Quý': ['Mưa, suối nguồn', 'Nhạy bén, giàu trực giác', 'Lặng lẽ nhưng bền bỉ', 'Dễ lo lắng, hay giấu cảm xúc'] };
  var MUA = { 'Dần': 'xuân', 'Mão': 'xuân', 'Thìn': 'xuân', 'Tỵ': 'hạ', 'Ngọ': 'hạ', 'Mùi': 'hạ', 'Thân': 'thu', 'Dậu': 'thu', 'Tuất': 'thu', 'Hợi': 'đông', 'Tý': 'đông', 'Sửu': 'đông' };

  function chip(hanh, chu) { return '<span class="gt-chip h-' + hanh + '"><b>' + esc(chu) + '</b><i>' + ICON[hanh] + ' ' + hanh + '</i></span>'; }
  function xuLy(d) {
    var bt = d.batTu, cot = [['Năm', bt.canChiNam], ['Tháng', bt.canChiThang], ['Ngày', bt.canChiNgay], ['Giờ', bt.canChiGio]], dem = { 'Mộc': 0, 'Hỏa': 0, 'Thổ': 0, 'Kim': 0, 'Thủy': 0 };
    var ct = cot.map(function (c, i) {
      var p = c[1].split(' '), hc = CAN_HANH_[p[0]], hz = CHI_HANH_[p[1]]; dem[hc]++; dem[hz]++;
      return '<div class="gt-tru' + (i === 2 ? ' ban' : '') + '"><em>' + (i === 2 ? '⭐ BẠN (Nhật Chủ)' : 'Trụ ' + c[0]) + '</em>' + chip(hc, p[0]) + chip(hz, p[1]) + '</div>';
    }).join('');
    var canNgay = bt.canChiNgay.split(' ')[0], mo = CAN[canNgay] || CAN['Giáp'], me = d.nguHanh, chiThang = bt.canChiThang.split(' ')[1], hThang = CHI_HANH_[chiThang];
    var pc = d.phanTramNguHanhMang, mx = 0, mn = 0, i; for (i = 1; i < 5; i++) { if (pc[i] > pc[mx]) mx = i; if (pc[i] < pc[mn]) mn = i; }
    var top = H[mx], low = H[mn], tt = d.chiTietDanhGia ? d.chiTietDanhGia.trangThai : '';
    var dongHo = H.map(function (h) { return '<span class="gt-dem h-' + h + '">' + ICON[h] + ' ' + h + ': <b>' + dem[h] + '</b>/8 chữ • ' + pc[H.indexOf(h)] + '%</span>'; }).join('');
    var kl = (top === me)
      ? 'Bản chất của bạn là <b>' + me + '</b> và lá số cũng nghiêng nhiều nhất về <b>' + me + '</b>: bản chất và hoàn cảnh cùng một hướng.'
      : 'Bản chất của bạn là <b>' + me + '</b> (nhìn chữ được đánh dấu ⭐), nhưng cả lá số nghiêng nhiều nhất về <b>' + top + '</b> (' + pc[mx] + '%). Hãy hiểu: <b>' + me + '</b> là con người bạn, còn <b>' + top + '</b> là "bối cảnh" bao quanh bạn.';
    var html = '<section class="gt-card" id="giaiThichGoc"><h3>🧬 Bạn là ai — và vì sao app nói vậy?</h3>' +
      '<div class="gt-b1"><h4>① Đặc điểm của bạn</h4><p>Chữ đầu tiên của <b>cột Ngày sinh</b> gọi là <b>Nhật Chủ</b> — chính là "bạn" trong lá số. Của bạn là <b>' + esc(canNgay) + '</b>, hình ảnh: <b>' + mo[0] + '</b> (hành <b>' + esc(me) + '</b>).</p>' +
      '<ul><li>👍 ' + mo[1] + '</li><li>👍 ' + mo[2] + '</li><li>⚠️ ' + mo[3] + '</li></ul></div>' +
      '<div class="gt-b2"><h4>② Lá số của bạn là…</h4><p>Lá số gồm 4 cột thời gian sinh, mỗi cột có 2 chữ (chữ trên là Can, chữ dưới là Chi). Mỗi chữ thuộc một trong năm hành. Hãy nhìn màu và tên hành bên dưới:</p>' +
      '<div class="gt-tru-grid">' + ct + '</div><div class="gt-dems">' + dongHo + '</div>' +
      '<p class="gt-ghichu">ℹ️ Số chữ chỉ đếm các chữ nhìn thấy. Tỷ lệ % còn tính cả các Can "ẩn" bên trong mỗi Chi và sức nặng của tháng sinh, nên một hành có thể 0 chữ nhưng vẫn có vài %.</p>' +
      '<p>📍 <b>Vì sao bạn thuộc hành ' + esc(me) + '?</b> Vì Can ngày sinh (' + esc(canNgay) + ') thuộc hành ' + esc(me) + '.</p>' +
      '<p>📍 <b>Vì sao hành ' + top + ' nhiều nhất?</b> Vì đếm các chữ có ' + dem[top] + '/8 chữ thuộc ' + top + ', và <b>tháng sinh</b> (' + esc(chiThang) + ', mùa ' + MUA[chiThang] + ') thuộc hành ' + hThang + ' — tháng sinh có sức nặng lớn nhất trong lá số.</p>' +
      '<p>📍 <b>Kết luận:</b> ' + kl + ' Hành ít nhất là <b>' + low + '</b> (' + pc[mn] + '%)' + (tt ? ', và lá số thuộc mẫu <b>' + esc(tt.toLowerCase().replace(/^./, function (c) { return c.toUpperCase(); })) + '</b>' : '') + '.</p></div>' +
      '<div class="gt-b3"><h4>③ Chỉ khác một chút dữ liệu thì sao?</h4><p>Hai người giống nhau gần hết nhưng khác một thông tin vẫn có thể có lá số khác. Bấm để xem lá số của <b>chính bạn</b> thay đổi thế nào:</p>' + theKichBan(d) + '</div></section>';
    return html;
  }
  function cong(g, ph, dn) { var t = new Date(Date.UTC(g.nam, g.thang - 1, g.ngay + dn)); return { ngay: t.getUTCDate(), thang: t.getUTCMonth() + 1, nam: t.getUTCFullYear() }; }
  function dong(d) {
    var p = d.phanTramNguHanhMang, mx = 0; for (var i = 1; i < 5; i++) if (p[i] > p[mx]) mx = i;
    return [['Trụ Giờ', d.batTu.canChiGio], ['Trụ Ngày', d.batTu.canChiNgay], ['Nhật Chủ (bạn)', d.nhatChu + ' – ' + d.nguHanh], ['Hành nhiều nhất', H[mx]], ['Thân Vượng / Nhược', d.chiTietDanhGia.trangThai], ['Dụng Thần (nên bổ sung)', d.dungThan], ['Cung Mọc', d.ascendant], ['Cung Phi (hướng nhà)', d.batTrach.cungPhi], ['Đại Vận', 'khởi ' + d.tuoiKhoiDaiVanThucTe + ' tuổi, đi ' + (d.batTu.thuan ? 'thuận' : 'nghịch')]];
  }
  function theKichBan(d) {
    var g = d.nhapGoc; if (!g || typeof getAllData !== 'function') return '';
    var gioMoi = g.gio + 2, ngayGio = gioMoi >= 24 ? cong(g, 0, 1) : { ngay: g.ngay, thang: g.thang, nam: g.nam };
    var kb = [['⏰ Sinh muộn hơn 2 giờ', { gio: gioMoi % 24, ngay: ngayGio.ngay, thang: ngayGio.thang, nam: ngayGio.nam }], ['📅 Sinh sau 1 ngày', cong(g, 0, 1)], ['⚧ Giới tính ngược lại', { gioitinh: g.gioitinh === 'Nam' ? 'Nữ' : 'Nam' }]];
    var goc = dong(d);
    return kb.map(function (k) {
      var inp = { hoten: 'x', ngay: String(g.ngay), thang: String(g.thang), nam: String(g.nam), gio: g.gio, phut: g.phut, gioitinh: g.gioitinh, vitri: g.vitri, namXemHan: g.namXemHan };
      Object.keys(k[1]).forEach(function (x) { inp[x] = typeof k[1][x] === 'number' && x !== 'gio' ? String(k[1][x]) : k[1][x]; });
      var r = getAllData(inp); if (!r || r.success === false) return '';
      var kq = dong(r), so = 0, hang = goc.map(function (x, j) { var khac = x[1] !== kq[j][1]; if (khac) so++; return '<tr class="' + (khac ? 'khac' : '') + '"><td>' + x[0] + '</td><td>' + esc(x[1]) + '</td><td>' + (khac ? '🔄 ' : '') + esc(kq[j][1]) + '</td></tr>'; }).join('');
      return '<details class="gt-kb"><summary>' + k[0] + ' → đổi <b>' + so + '/' + goc.length + '</b> mục</summary><table><tr><th></th><th>Của bạn</th><th>Nếu thay đổi</th></tr>' + hang + '</table></details>';
    }).join('');
  }

  // ---- Dòng "Căn cứ" cho từng thẻ ----
  function canCu(d) {
    var bt = d.batTu, pc = d.phanTramNguHanhMang, mx = 0, mn = 0, i; for (i = 1; i < 5; i++) { if (pc[i] > pc[mx]) mx = i; if (pc[i] < pc[mn]) mn = i; }
    var top = H[mx], low = H[mn], me = d.nguHanh, can = bt.canChiNgay.split(' ')[0], chiGio = bt.canChiGio.split(' ')[1], chiThang = bt.canChiThang.split(' ')[1], nam = d.huyenKhong ? d.huyenKhong.nam : '';
    return [
      ['Điểm nhấn riêng', 'Nhật Chủ ' + d.nhatChu + ' (hành ' + me + ') và hành nhiều nhất là ' + top + ' (' + pc[mx] + '%)'], ['Bộ ba chiêm tinh', 'Cung Mọc ' + d.ascendant + ', Mặt Trăng ' + d.moonSign + ', Mặt Trời ' + d.zodiacSign + ' — tính từ ngày, giờ và nơi sinh'],
      ['Nhịp năm cá nhân', 'ngày–tháng sinh cộng năm đang xem (' + nam + ') → năm cá nhân ' + d.namCaNhan], ['Nhịp năm', 'ngày–tháng sinh cộng năm đang xem (' + nam + ') → năm cá nhân ' + d.namCaNhan + '; chữ số ngày sinh → số chủ đạo ' + d.soChuDao],
      ['Việc nhỏ nên làm', 'Dụng Thần ' + d.dungThan], ['Dấu ấn giờ sinh', 'Chi giờ ' + chiGio + ' (giờ đã hiệu chỉnh ' + (d.minhBach ? d.minhBach.gioDaBu : '') + ') và vị trí trong khung 2 giờ'],
      ['Bên ngoài – bên trong', 'Can ngày ' + can + ', Cung Mọc ' + d.ascendant + ', Mặt Trăng ' + d.moonSign], ['Trong các mối quan hệ', 'hành của Nhật Chủ (' + me + ')'], ['Phong cách làm việc', 'hành của Nhật Chủ (' + me + ')'], ['Tiền bạc', 'hành của Nhật Chủ (' + me + ')'],
      ['Thế mạnh nổi bật', 'hành nhiều nhất: ' + top + ' (' + pc[mx] + '%)'], ['Điều cần để ý', 'hành ít nhất: ' + low + ' (' + pc[mn] + '%) và Dụng Thần ' + d.dungThan], ['Tình cảm', 'cung Mặt Trăng ' + d.moonSign],
      ['Số chủ đạo', 'cộng từng chữ số của ngày–tháng–năm sinh → ' + d.soChuDao], ['Tháng sinh', 'Chi tháng Bát Tự ' + chiThang + ' (tính theo Tiết Khí)'],
      ['Hiểu nhanh lá số', '4 trụ Bát Tự và tỷ lệ năm hành'], ['Hiểu nhanh Thần số học', 'ngày sinh dương lịch và họ tên'], ['Hiểu nhanh năm', 'năm sinh âm lịch (Tam Tai, Kim Lâu…) và năm cá nhân']
    ];
  }
  function gan(d) {
    var ds = canCu(d), nodes = document.querySelectorAll('#resultSection .dn-card h3, #resultSection .dn-grid h4, #resultSection .dn-extra h4, #resultSection .nd-tab > h3');
    nodes.forEach(function (h) {
      var box = h.closest('article') || h.closest('.nd-tab') || h.closest('.dn-card'); if (!box || box.querySelector(':scope > .can-cu, .can-cu')) return;
      var tx = (h.textContent || ''), hit = null; ds.forEach(function (x) { if (!hit && tx.indexOf(x[0]) !== -1) hit = x; }); if (!hit) return;
      var s = document.createElement('small'); s.className = 'can-cu'; s.innerHTML = '🔎 <b>Căn cứ:</b> ' + esc(hit[1]);
      if (h.tagName === 'H3' && box.classList.contains('dn-card')) { var hd = box.querySelector('.dn-head'); if (hd) hd.insertAdjacentElement('afterend', s); } else box.appendChild(s);
    });
  }
  sauKhiTai(function (data) {
      try {
        if (!data || data.success === false) return;
        var tab = document.getElementById('tab-tongquan'); if (!tab) return;
        var cu = document.getElementById('giaiThichGoc'); if (cu) cu.remove();
        var bar = tab.querySelector('.gon-tools'); var html = xuLy(data);
        bar ? bar.insertAdjacentHTML('afterend', html) : tab.insertAdjacentHTML('afterbegin', html);
        var el = document.getElementById('giaiThichGoc'); if (el) { el.classList.add('rv'); setTimeout(function () { el.classList.add('hien'); }, 40); if (window.__danhDauTuNgu) window.__danhDauTuNgu(el); }
        gan(data);
      } catch (e) { console.error(e); } });
})();



/* === TÍNH NĂNG MỚI v2: Hồ sơ đã lưu, Tử Vi 12 cung, Ngày/Giờ tốt, Hiểu nhau hơn & Phối hợp === */
(function initYouV2() {
  const PROFILE_KEY = "menh_ly_profiles_v1";
  const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
  const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  const HANH_CAN = ["Mộc", "Mộc", "Hỏa", "Hỏa", "Thổ", "Thổ", "Kim", "Kim", "Thủy", "Thủy"];
  const HANH_SINH = { "Mộc": "Hỏa", "Hỏa": "Thổ", "Thổ": "Kim", "Kim": "Thủy", "Thủy": "Mộc" };
  const HANH_DUOC_SINH = { "Mộc": "Thủy", "Hỏa": "Mộc", "Thổ": "Hỏa", "Kim": "Thổ", "Thủy": "Kim" };
  const HANH_KHAC = { "Mộc": "Thổ", "Thổ": "Thủy", "Thủy": "Hỏa", "Hỏa": "Kim", "Kim": "Mộc" };
  const GIO_KHUNG = [
    { chi: "Tý", gio: "23:00–01:00", hanh: "Thủy" },
    { chi: "Sửu", gio: "01:00–03:00", hanh: "Thổ" },
    { chi: "Dần", gio: "03:00–05:00", hanh: "Mộc" },
    { chi: "Mão", gio: "05:00–07:00", hanh: "Mộc" },
    { chi: "Thìn", gio: "07:00–09:00", hanh: "Thổ" },
    { chi: "Tỵ", gio: "09:00–11:00", hanh: "Hỏa" },
    { chi: "Ngọ", gio: "11:00–13:00", hanh: "Hỏa" },
    { chi: "Mùi", gio: "13:00–15:00", hanh: "Thổ" },
    { chi: "Thân", gio: "15:00–17:00", hanh: "Kim" },
    { chi: "Dậu", gio: "17:00–19:00", hanh: "Kim" },
    { chi: "Tuất", gio: "19:00–21:00", hanh: "Thổ" },
    { chi: "Hợi", gio: "21:00–23:00", hanh: "Thủy" }
  ];

  // 4x4 grid positions (row, col) -> Chi index (0=Tý..11=Hợi)
  const GRID_ORDER = [
    5, 6, 7, 8,
    4, -1, -2, 9,
    3, -3, -4, 10,
    2, 1, 0, 11
  ];

  let tuviState = { data: null, selectedChi: null, listMode: false, namXem: new Date().getFullYear() };
  let ngayRange = 14;
  let ngayMucDich = "all";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }
  function docHanh(str) {
    const s = String(str || "");
    for (const h of ["Kim", "Mộc", "Thủy", "Hỏa", "Thổ"]) {
      if (s.indexOf(h) !== -1) return h;
    }
    return "Thổ";
  }
  function reduceNum(n) {
    while (n > 9 && n !== 11 && n !== 22 && n !== 33) {
      n = String(n).split("").reduce((a, b) => a + Number(b), 0);
    }
    return n;
  }
  function duongDoiTuNgay(d, m, y) {
    return reduceNum(reduceNum(d) + reduceNum(m) + reduceNum(y));
  }
  function readInputForm() {
    const g = id => { const el = document.getElementById(id); return el ? el.value : ""; };
    const ten = g("hoTen") || g("hoten") || g("ten") || g("inpTen") || "";
    const ngay = parseInt(g("ngay") || g("inpNgay"), 10);
    const thang = parseInt(g("thang") || g("inpThang"), 10);
    const nam = parseInt(g("nam") || g("inpNam"), 10);
    const gio = parseInt(g("gio") || g("inpGio"), 10) || 0;
    const gioitinh = g("gioiTinh") || g("gioitinh") || g("inpGioiTinh") || "Nam";
    if (window.globalData && window.globalData.nhapGoc) {
      const n = window.globalData.nhapGoc;
      const mb = window.globalData.minhBach;
      let dOut = n.ngay || ngay, mOut = n.thang || thang, yOut = n.nam || nam;
      let hOut = n.gio != null ? n.gio : gio;
      let daBu = false;
      if (mb && mb.ngayDaBu && mb.gioDaBu) {
        const pD = String(mb.ngayDaBu).split("/");
        const pH = String(mb.gioDaBu).split(":");
        if (pD.length === 3 && pH.length >= 1) {
          const dn = parseInt(pD[0], 10), mn = parseInt(pD[1], 10), yn = parseInt(pD[2], 10);
          const hn = parseInt(pH[0], 10);
          if (dn && mn && yn && !isNaN(hn)) {
            dOut = dn; mOut = mn; yOut = yn; hOut = hn;
            daBu = true;
          }
        }
      }
      return {
        hoTen: ten || n.hoTen || "Hồ sơ",
        ngay: dOut, thang: mOut, nam: yOut,
        gio: hOut, gioitinh: n.gioitinh || gioitinh,
        daBuGioMatTroi: daBu,
        phutLech: (mb && typeof mb.phutLech === "number") ? mb.phutLech : 0
      };
    }
    if (ngay && thang && nam) return { hoTen: ten || "Hồ sơ", ngay, thang, nam, gio, gioitinh };
    return null;
  }

  // ---- 1. HỒ SƠ ĐÃ LƯU (localStorage) ----
  function loadProfiles() {
    try { const arr = JSON.parse(localStorage.getItem(PROFILE_KEY) || "[]"); return Array.isArray(arr) ? arr : []; }
    catch (e) { return []; }
  }
  function saveProfiles(arr) {
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(arr.slice(0, 10))); } catch (e) {}
  }
  function renderProfilesBar() {
    const bar = document.getElementById("v2ProfilesBar");
    if (!bar) return;
    const list = loadProfiles();
    let html = '<strong><span aria-hidden="true">🗂️</span> Hồ sơ nhanh:</strong> ';
    if (!list.length) {
      html += '<span style="opacity:.7">Chưa có hồ sơ đã lưu.</span>';
    } else {
      html += list.map((p, i) =>
        '<span class="profile-chip" data-idx="' + i + '" title="Nhấn để nạp hồ sơ">' +
          esc(p.hoTen) + ' (' + p.ngay + '/' + p.thang + '/' + p.nam + ')' +
          '<span class="profile-del" data-del="' + i + '" title="Xóa">&times;</span>' +
        '</span>'
      ).join("");
    }
    html += ' <button type="button" class="v2-btn" id="btnSaveProfile">+ Lưu hồ sơ hiện tại</button>';
    bar.innerHTML = html;

    const btnSave = document.getElementById("btnSaveProfile");
    if (btnSave) {
      btnSave.addEventListener("click", () => {
        const cur = readInputForm();
        if (!cur || !cur.ngay || !cur.thang || !cur.nam) {
          alert("Hãy nhập ngày sinh và bấm Phân tích trước khi lưu hồ sơ.");
          return;
        }
        const name = prompt("Đặt tên gợi nhớ cho hồ sơ:", cur.hoTen || "Người thân");
        if (!name) return;
        const arr = loadProfiles().filter(x => x.hoTen !== name);
        arr.unshift({ hoTen: name.trim(), ngay: cur.ngay, thang: cur.thang, nam: cur.nam, gio: cur.gio, gioitinh: cur.gioitinh });
        saveProfiles(arr);
        renderProfilesBar();
        renderPhoiHopProfiles();
      });
    }
    bar.querySelectorAll(".profile-chip").forEach(el => {
      el.addEventListener("click", e => {
        if (e.target.dataset.del != null) {
          const arr = loadProfiles();
          arr.splice(Number(e.target.dataset.del), 1);
          saveProfiles(arr);
          renderProfilesBar();
          renderPhoiHopProfiles();
          return;
        }
        const p = loadProfiles()[Number(el.dataset.idx)];
        if (!p) return;
        const setVal = (ids, val) => ids.forEach(id => { const node = document.getElementById(id); if (node) node.value = val; });
        setVal(["hoTen", "hoten", "ten", "inpTen"], p.hoTen);
        setVal(["ngay", "inpNgay"], p.ngay);
        setVal(["thang", "inpThang"], p.thang);
        setVal(["nam", "inpNam"], p.nam);
        if (activeModal === "profiles") closeModal();
        setVal(["gio", "inpGio"], p.gio);
        setVal(["gioiTinh", "gioitinh", "inpGioiTinh"], p.gioitinh);
        const submit = document.querySelector('button[type="submit"], #btnPhanTich, .btn-primary');
        if (submit) submit.click();
        setTimeout(() => renderAllV2(), 350);
      });
    });
  }

  // ---- 2. LÁ SỐ TỬ VI 12 CUNG ----
  function renderTuVi() {
    const host = document.getElementById("tuviContainer");
    if (!host || !window.TuViEngine) return;
    const inp = readInputForm();
    if (!inp) {
      host.innerHTML = '<p class="v2-sub">Nhập ngày giờ sinh và bấm Phân tích ở trên để lập lá số Tử Vi 12 cung.</p>';
      return;
    }
    /* Cùng ngày giờ đã bù kinh độ như màn hình chính, tránh lệch ngày âm quanh nửa đêm */
    const bu = window.tinhDuongLich(Object.assign({}, inp, {
      phut: inp.phut || document.getElementById('phut').value || 0,
      vitri: inp.vitri || document.getElementById('vitri').value
    }));
    const ls = window.TuViEngine.lapLaSoTuVi({
      ngay: bu.ngay, thang: bu.thang, nam: bu.nam,
      gio: bu.gio, gioitinh: inp.gioitinh, namXem: tuviState.namXem
    });
    tuviState.data = ls;
    if (tuviState.selectedChi == null) {
      const m = ls.cungs.find(c => c.isMenh);
      tuviState.selectedChi = m ? m.chiIdx : 0;
    }
    const sel = ls.cungs[tuviState.selectedChi] || ls.cungs[0];
    const tb = ls.thienBan;

    const yearSelect = '<label style="font-size:.82rem">Năm xem Lưu Niên: <input type="number" id="tuviYearInput" min="1920" max="2100" value="' + tuviState.namXem + '" class="tuvi-year-input"></label>';
    const modeBtn = '<button type="button" class="v2-btn" id="tuviToggleMode">' + (tuviState.listMode ? '▦ Dạng lưới 4×4' : '☰ Dạng danh sách') + '</button>';

    let gridHtml = '<div class="tuvi-toolbar">' + yearSelect + modeBtn + '<span class="tuvi-hint">Nhấn vào cung để xem Tam Hợp (vàng), Xung Chiếu (xanh) và giải nghĩa.</span></div>';
    gridHtml += '<div class="tuvi-grid' + (tuviState.listMode ? ' list-mode' : '') + '">';

    const centerHtml = '<div class="tuvi-center">' +
      '<h3>THIÊN BÀN TỬ VI</h3>' +
      '<div><strong>' + esc(inp.hoTen || "Lá số") + '</strong> · ' + esc(tb.amDuong) + '</div>' +
      '<div>Dương lịch: ' + esc(tb.duongLich) + ' (giờ ' + esc(tb.gioChi) + ')</div>' +
      '<div>Âm lịch: ' + esc(tb.amLich) + ' · ' + esc(tb.canChiNam) + '</div>' +
      '<div><strong>' + esc(tb.cucTen) + '</strong> · Mệnh tại ' + esc(tb.menhTai) + ' · Thân tại ' + esc(tb.thanTai) + '</div>' +
      '<div>Năm xem: <strong>' + tb.namXem + ' (' + esc(tb.canChiNamXem) + ')</strong> · ' + tb.tuoiMu + ' tuổi mụ · Tiểu hạn: ' + esc(tb.tieuHanTai) + '</div>' +
      '<div style="font-size:.76rem;opacity:.88">Lưu Tứ Hóa: ' + tb.luuTuHoa.map(x => '<span class="tuvi-badge ln">' + esc(x.hoa.replace("Hóa ", "")) + ': ' + esc(x.sao) + '</span>').join("") + '</div>' +
      '<div style="font-size:.72rem;color:#64748b">An sao Nam phái Việt Nam (tham khảo)' + (inp.daBuGioMatTroi ? ' · Đồng bộ giờ mặt trời thực (' + (inp.phutLech >= 0 ? '+' : '') + inp.phutLech + ' phút)' : '') + '</div>' +
    '</div>';

    if (tuviState.listMode) {
      gridHtml += centerHtml;
      ls.cungs.forEach(c => { gridHtml += renderCungCell(c, sel); });
    } else {
      let centerAdded = false;
      GRID_ORDER.forEach(chiIdx => {
        if (chiIdx < 0) {
          if (!centerAdded) { gridHtml += centerHtml; centerAdded = true; }
          return;
        }
        gridHtml += renderCungCell(ls.cungs[chiIdx], sel);
      });
    }
    gridHtml += '</div>';

    // Detail box for selected palace
    const chinhDetails = sel.chinhTinh.length
      ? sel.chinhTinh.map(s => '<li><strong>' + esc(s) + ':</strong> ' + esc(ls.moTaSao[s] || "") + '</li>').join("")
      : '<li><em>Vô chính diệu</em> — xem mượn chính tinh từ cung xung chiếu (' + esc(ls.cungs[sel.xungChieu].ten) + ': ' + esc(ls.cungs[sel.xungChieu].chinhTinh.join(", ") || "Vô chính diệu") + ').</li>';

    gridHtml += '<div class="tuvi-detail-box">' +
      '<div><strong>Cung ' + esc(sel.ten) + ' (' + esc(sel.canChi) + ' · ' + esc(sel.hanhCung) + ')</strong>' +
        (sel.isMenh ? ' <span class="tuvi-badge">MỆNH</span>' : '') +
        (sel.isThan ? ' <span class="tuvi-badge">THÂN</span>' : '') +
        (sel.isLuuNien ? ' <span class="tuvi-badge ln">LƯU NIÊN ' + tb.namXem + '</span>' : '') +
        (sel.isTieuHan ? ' <span class="tuvi-badge ln">TIỂU HẠN</span>' : '') +
        ' — Đại vận từ <strong>' + sel.daiVan + '</strong> tuổi' +
      '</div>' +
      '<div style="margin:4px 0 8px;opacity:.85">' + esc(sel.moTaCung) + '</div>' +
      '<ul style="margin:0 0 6px 18px;padding:0">' + chinhDetails + '</ul>' +
      '<div style="font-size:.82rem;opacity:.85"><strong>Tam hợp:</strong> ' +
        sel.tamHop.map(i => esc(ls.cungs[i].ten + " (" + ls.cungs[i].chi + ")")).join(" & ") +
        ' · <strong>Xung chiếu:</strong> ' + esc(ls.cungs[sel.xungChieu].ten + " (" + ls.cungs[sel.xungChieu].chi + ")") +
      '</div>' +
    '</div>';

    host.innerHTML = gridHtml;

    const yInput = document.getElementById("tuviYearInput");
    if (yInput) {
      yInput.addEventListener("change", () => {
        const v = parseInt(yInput.value, 10);
        if (v >= 1920 && v <= 2100) { tuviState.namXem = v; renderTuVi(); }
      });
    }
    const tBtn = document.getElementById("tuviToggleMode");
    if (tBtn) {
      tBtn.addEventListener("click", () => { tuviState.listMode = !tuviState.listMode; renderTuVi(); });
    }
    host.querySelectorAll(".tuvi-cell").forEach(el => {
      el.addEventListener("click", () => {
        tuviState.selectedChi = Number(el.dataset.chi);
        renderTuVi();
      });
    });
  }

  function renderCungCell(c, sel) {
    const classes = ["tuvi-cell"];
    if (c.chiIdx === sel.chiIdx) classes.push("selected");
    else if (sel.tamHop.includes(c.chiIdx)) classes.push("tam-hop");
    else if (sel.xungChieu === c.chiIdx) classes.push("xung-chieu");

    const chinhHtml = c.chinhTinh.length
      ? c.chinhTinh.map(s => '<div class="tuvi-sao-' + (window.TuViEngine.HANH_SAO[s] || "Thổ") + '">' + esc(s) + '</div>').join("")
      : '<div style="opacity:.55;font-style:italic">Vô chính diệu</div>';
    const hoaHtml = c.tuHoa.map(h => '<span class="tuvi-badge' + (h.loai === "ky" ? " ky" : "") + '">' + esc(h.hoa.replace("Hóa ", "H.")) + '</span>').join("");
    const ttHtml = c.tuanTriet.map(t => '<span class="tuvi-badge ky">' + esc(t) + '</span>').join("");

    return '<div class="' + classes.join(" ") + '" data-chi="' + c.chiIdx + '">' +
      '<div class="tuvi-cell-head">' +
        '<span class="tuvi-ten">' + esc(c.ten) + (c.isThan ? " (Thân)" : "") + '</span>' +
        '<span class="tuvi-chi">' + esc(c.canChi) + '</span>' +
      '</div>' +
      '<div class="tuvi-chinh">' + chinhHtml + '</div>' +
      '<div>' + hoaHtml + ttHtml + (c.isLuuNien ? '<span class="tuvi-badge ln">LN</span>' : '') + (c.isTieuHan ? '<span class="tuvi-badge ln">TH</span>' : '') + '</div>' +
      (c.phuTinh.length ? '<div class="tuvi-phu">' + esc(c.phuTinh.join(", ")) + '</div>' : '') +
      (c.saoXau.length ? '<div class="tuvi-xau">' + esc(c.saoXau.join(", ")) + '</div>' : '') +
      '<div class="tuvi-foot"><span>' + esc(c.trangSinh) + '</span><span>ĐV ' + c.daiVan + '</span><span>' + esc(c.thaiTue) + '</span></div>' +
    '</div>';
  }

  // ---- 3. LỌC NGÀY / GIỜ TỐT THEO NHẬT CHỦ, DỤNG THẦN, LỤC XUNG & GIỜ HOÀNG ĐẠO ----
  const HANH_CHI = ["Thủy", "Thổ", "Mộc", "Mộc", "Thổ", "Hỏa", "Hỏa", "Thổ", "Kim", "Kim", "Thổ", "Thủy"];
  // Lục xung Địa Chi: Tý-Ngọ (0-6), Sửu-Mùi (1-7), Dần-Thân (2-8), Mão-Dậu (3-9), Thìn-Tuất (4-10), Tỵ-Hợi (5-11)
  const LUC_XUNG = { 0: 6, 1: 7, 2: 8, 3: 9, 4: 10, 5: 11, 6: 0, 7: 1, 8: 2, 9: 3, 10: 4, 11: 5 };
  // 6 Giờ Hoàng Đạo theo Địa Chi ngày (truyền thống: Tý/Ngọ, Sửu/Mùi, Dần/Thân, Mão/Dậu, Thìn/Tuất, Tỵ/Hợi)
  const GIO_HOANG_DAO = {
    0: [0, 1, 3, 6, 8, 9],
    1: [2, 3, 5, 8, 10, 11],
    2: [0, 1, 4, 5, 7, 10],
    3: [0, 2, 3, 6, 7, 9],
    4: [2, 4, 5, 8, 9, 11],
    5: [1, 4, 6, 7, 10, 11]
  };
  const TAM_NUONG = [3, 7, 13, 18, 22, 27];
  const NGUYET_KY = [5, 14, 23];

  function renderNgayTot() {
    const host = document.getElementById("ngayTotContainer");
    if (!host || typeof window.tinhJDNChuan !== "function") return;
    const gd = window.globalData;
    const dungThanRaw = gd && (gd.dungThan || gd.dungThanDong || (gd.tongQuan && gd.tongQuan.dungThan)) || "Thủy";
    const hyThanRaw = gd && (gd.hyThan || (gd.tongQuan && gd.tongQuan.hyThan)) || "";
    const dungThan = docHanh(dungThanRaw);
    const hyThan = hyThanRaw ? docHanh(hyThanRaw) : HANH_DUOC_SINH[dungThan];

    // Lấy Chi năm sinh để xét Lục xung ngày với tuổi
    const inp = readInputForm();
    let chiTuoiIdx = null;
    if (inp && inp.nam) {
      let namAL = inp.nam;
      if (typeof window.sangAmLich === "function" && inp.ngay && inp.thang) {
        const alTuoi = window.sangAmLich(inp.ngay, inp.thang, inp.nam);
        if (alTuoi && (alTuoi.year || alTuoi.nam)) namAL = alTuoi.year || alTuoi.nam;
      }
      chiTuoiIdx = ((namAL - 4) % 12 + 12) % 12;
    }

    const mucDichList = [
      { key: "all", label: "Tất cả" },
      { key: "hop", label: "Họp & ký kết" },
      { key: "khoi-dau", label: "Khởi đầu mới" },
      { key: "di-xa", label: "Đi xa" },
      { key: "nghi-ngoi", label: "Nghỉ ngơi" }
    ];

    let html = '<div class="v2-toolbar">' +
      '<span class="ngaytot-ref">Dụng thần: <strong class="ref-dung">' + esc(dungThan) + '</strong> · Hỷ thần: <strong class="ref-hy">' + esc(hyThan) + '</strong>' +
      (chiTuoiIdx != null ? ' · Tuổi: <strong>' + CHI[chiTuoiIdx] + '</strong>' : '') + '</span>' +
      [7, 14, 30].map(n => '<button type="button" class="v2-btn' + (ngayRange === n ? ' active' : '') + '" data-range="' + n + '">' + n + ' ngày tới</button>').join("") +
    '</div>' +
    '<div class="v2-toolbar">' +
      mucDichList.map(m => '<button type="button" class="v2-btn' + (ngayMucDich === m.key ? ' active' : '') + '" data-md="' + m.key + '">' + m.label + '</button>').join("") +
    '</div>' +
    '<div class="ngaytot-legend" role="note" aria-label="Chú thích màu thẻ ngày">' +
      '<span class="lg-item"><span class="nt-badge xau">Xấu</span><span class="lg-desc">≤ -1đ · Khắc / Xung / Kỵ</span></span>' +
      '<span class="lg-item"><span class="nt-badge trung-hoa">Trung hòa</span><span class="lg-desc">0đ · Việc thường</span></span>' +
      '<span class="lg-item"><span class="nt-badge kha">Tốt</span><span class="lg-desc">1–2đ · Hỗ trợ</span></span>' +
      '<span class="lg-item"><span class="nt-badge tot-nhat">Rất hợp</span><span class="lg-desc">≥ 3đ · Đắc Dụng thần</span></span>' +
    '</div><div class="ngaytot-grid">';

    const today = new Date();
    const thuNames = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
    let shown = 0;

    for (let i = 0; i < ngayRange; i++) {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
      const dd = d.getDate(), mm = d.getMonth() + 1, yy = d.getFullYear();
      const jdn = window.tinhJDNChuan(dd, mm, yy);
      const canIdx = ((jdn + 9) % 10 + 10) % 10;
      const chiIdx = ((jdn + 1) % 12 + 12) % 12;
      const hanhCan = HANH_CAN[canIdx];
      const hanhChi = HANH_CHI[chiIdx];

      // Tính điểm tổng hợp (Can ngày + Chi ngày + Lục xung tuổi + Tam Nương / Nguyệt Kỵ)
      let score = 0;
      const reasons = [];

      if (hanhCan === dungThan) {
        score += 2;
        reasons.push("Can " + CAN[canIdx] + " trùng Dụng thần (+2)");
      } else if (HANH_SINH[hanhCan] === dungThan || hanhCan === hyThan) {
        score += 1;
        reasons.push("Can " + CAN[canIdx] + " sinh/hỗ trợ (+1)");
      } else if (HANH_KHAC[hanhCan] === dungThan) {
        score -= 2;
        reasons.push("Can " + CAN[canIdx] + " khắc Dụng thần (-2)");
      }

      if (hanhChi === dungThan || HANH_SINH[hanhChi] === dungThan) {
        score += 1;
        reasons.push("Chi " + CHI[chiIdx] + " (" + hanhChi + ") trợ lực (+1)");
      } else if (hanhChi === hyThan) {
        score += 1;
        reasons.push("Chi " + CHI[chiIdx] + " trùng Hỷ thần (+1)");
      } else if (HANH_KHAC[hanhChi] === dungThan) {
        score -= 1;
        reasons.push("Chi " + CHI[chiIdx] + " (" + hanhChi + ") khắc (-1)");
      }

      if (chiTuoiIdx != null && LUC_XUNG[chiTuoiIdx] === chiIdx) {
        score -= 1;
        reasons.push("Lục xung tuổi " + CHI[chiTuoiIdx] + " (-1)");
      }

      let amLabel = "";
      if (typeof window.sangAmLich === "function") {
        const al = window.sangAmLich(dd, mm, yy);
        const alDay = al && (al.day || al.ngay);
        const alMonth = al && (al.month || al.thang);
        const alLeap = al && (al.isLeap || al.nhuan);
        if (alDay && alMonth) {
          amLabel = alDay + "/" + alMonth + (alLeap ? "N" : "") + " ÂL";
          if (NGUYET_KY.includes(alDay)) {
            score -= 1;
            reasons.push("Ngày Nguyệt Kỵ (" + alDay + " ÂL, -1)");
          } else if (TAM_NUONG.includes(alDay)) {
            score -= 1;
            reasons.push("Ngày Tam Nương (" + alDay + " ÂL, -1)");
          }
        }
      }

      let cls = "trung-hoa", tag = "Trung hòa", tier = 1;
      if (score >= 3) { cls = "tot-nhat"; tag = "Rất hợp"; tier = 3; }
      else if (score >= 1) { cls = "kha"; tag = "Tốt"; tier = 2; }
      else if (score <= -1) { cls = "xau"; tag = "Xấu"; tier = 0; }

      if (ngayMucDich === "hop" && tier < 2) continue;
      if (ngayMucDich === "khoi-dau" && tier < 3) continue;
      if (ngayMucDich === "di-xa" && tier < 2) continue;
      if (ngayMucDich === "nghi-ngoi" && tier > 1) continue;

      // Chọn 3 giờ Hoàng Đạo theo Địa Chi ngày, ưu tiên giờ có hành trùng/hỗ trợ Dụng thần & Hỷ thần
      const hdIndices = GIO_HOANG_DAO[chiIdx % 6] || [0, 1, 3, 6, 8, 9];
      const hdSorted = hdIndices.map(idx => GIO_KHUNG[idx]).sort((a, b) => {
        const rank = g => (g.hanh === dungThan ? 3 : (g.hanh === hyThan || HANH_SINH[g.hanh] === dungThan ? 2 : (HANH_KHAC[g.hanh] === dungThan ? 0 : 1)));
        return rank(b) - rank(a);
      });
      const gioTot = hdSorted.slice(0, 3);

      const lyDo = reasons.length ? reasons.join(" · ") : "Năng lượng cân bằng, phù hợp công việc thường nhật.";
      shown++;
      html += '<div class="ngaytot-card ' + cls + '">' +
        '<div class="ngaytot-head"><strong>' + thuNames[d.getDay()] + ', ' + dd + '/' + mm + '</strong><span class="nt-badge ' + cls + '">' + tag + ' · ' + (score > 0 ? '+' + score : score) + 'đ</span></div>' +
        '<div class="nt-meta">Ngày <strong>' + CAN[canIdx] + ' ' + CHI[chiIdx] + '</strong>' + (amLabel ? ' · ' + amLabel : '') + ' · ' + hanhCan + '/' + hanhChi + '</div>' +
        '<div class="nt-desc">' + esc(lyDo) + '</div>' +
        '<div class="nt-gio-wrap">' + gioTot.map(g => '<span class="gio-pill">Giờ ' + g.chi + ' (' + g.gio + ')</span>').join("") + '</div>' +
      '</div>';
    }
    if (!shown) html += '<p class="v2-sub">Không có ngày khớp bộ lọc này trong ' + ngayRange + ' ngày tới. Hãy mở rộng sang 30 ngày.</p>';
    html += '</div>';
    host.innerHTML = html;

    host.querySelectorAll("[data-range]").forEach(btn => btn.addEventListener("click", () => { ngayRange = Number(btn.dataset.range); renderNgayTot(); }));
    host.querySelectorAll("[data-md]").forEach(btn => btn.addEventListener("click", () => { ngayMucDich = btn.dataset.md; renderNgayTot(); }));
  }

  // ---- 4. HIỂU NHAU HƠN & PHỐI HỢP (KHÔNG CHẤM % HỢP/KHẮC) ----
  function renderPhoiHopProfiles() {
    const sel = document.getElementById("phoiProfilePick");
    if (!sel) return;
    const list = loadProfiles();
    sel.innerHTML = '<option value="">— Chọn từ hồ sơ đã lưu —</option>' +
      list.map((p, i) => '<option value="' + i + '">' + esc(p.hoTen) + ' (' + p.ngay + '/' + p.thang + '/' + p.nam + ')</option>').join("");
  }

  function hanhTuNam(nam) {
    return HANH_CAN[((nam - 4) % 10 + 10) % 10];
  }

  function runPhoiHop() {
    const out = document.getElementById("phoiHopResult");
    if (!out) return;
    const p1 = readInputForm();
    if (!p1) { out.innerHTML = '<p class="v2-sub">Hãy phân tích hồ sơ của bạn trước.</p>'; return; }
    const d2 = parseInt(document.getElementById("phoiNgay").value, 10);
    const m2 = parseInt(document.getElementById("phoiThang").value, 10);
    const y2 = parseInt(document.getElementById("phoiNam").value, 10);
    const ten2 = document.getElementById("phoiTen").value.trim() || "Người đồng hành";
    const vaiTro = document.getElementById("phoiVaiTro").value;
    if (!d2 || !m2 || !y2) { out.innerHTML = '<p class="v2-sub">Hãy nhập ngày/tháng/năm sinh của người kia.</p>'; return; }

    const h1 = hanhTuNam(p1.nam);
    const h2 = hanhTuNam(y2);
    const dd1 = duongDoiTuNgay(p1.ngay, p1.thang, p1.nam);
    const dd2 = duongDoiTuNgay(d2, m2, y2);

    let boTro = "";
    if (h1 === h2) boTro = "Hai người cùng thiên hướng " + h1 + " nên dễ đồng điệu về nhịp suy nghĩ và ưu tiên chung.";
    else if (HANH_SINH[h1] === h2 || HANH_SINH[h2] === h1) boTro = "Năng lượng " + h1 + " và " + h2 + " bổ trợ tự nhiên: một người khởi tạo động lực, người kia giúp giữ nhịp và phát triển.";
    else boTro = "Khác biệt giữa " + h1 + " và " + h2 + " mang lại góc nhìn đa chiều — đặc biệt hữu ích khi phối hợp giải quyết vấn đề mới.";

    const khacBiet = dd1 === dd2
      ? "Cùng Đường Đời số " + dd1 + ": dễ hiểu nhau nhưng cũng dễ cùng nóng vội hoặc cùng chững lại một lúc."
      : "Đường Đời số " + dd1 + " và số " + dd2 + " thường tiếp cận vấn đề theo hai tốc độ khác nhau — nên nói rõ kỳ vọng ngay từ đầu.";

    const goiYMap = {
      "dong-nghiep": "Thống nhất rõ đầu việc và người chốt cuối cùng; định kỳ 1 tuần trao đổi ngắn để tránh lệch nhịp.",
      "tinh-cam": "Dành thời gian lắng nghe không phán xét, tôn trọng khoảng riêng và chia sẻ mong muốn trực tiếp thay vì đoán ý.",
      "gia-dinh": "Giữ tinh thần mềm mỏng, tách bạch cảm xúc cá nhân với vấn đề cần giải quyết để cả hai đều thoải mái."
    };

    out.innerHTML =
      '<div class="phoi-cards">' +
        '<div class="phoi-card"><h4>✨ Điểm bổ trợ</h4><p style="margin:0">' + esc(boTro) + '</p><div style="margin-top:6px;font-size:.78rem;opacity:.75">' + esc(p1.hoTen) + ' (' + h1 + ' · Số ' + dd1 + ') &amp; ' + esc(ten2) + ' (' + h2 + ' · Số ' + dd2 + ')</div></div>' +
        '<div class="phoi-card"><h4>🔎 Khác biệt dễ gặp</h4><p style="margin:0">' + esc(khacBiet) + '</p></div>' +
        '<div class="phoi-card"><h4>🤝 Gợi ý dung hòa</h4><p style="margin:0">' + esc(goiYMap[vaiTro] || goiYMap["tinh-cam"]) + '</p></div>' +
      '</div>' +
      '<p class="v2-sub" style="margin:10px 0 0;font-size:.76rem"><em>Góc nhìn này không chấm điểm hợp/khắc — mọi mối quan hệ bền vững đều dựa trên giao tiếp và sự thấu hiểu thực tế.</em></p>';
  }

  function renderAllV2() {
    renderProfilesBar();
    renderTuVi();
    renderNgayTot();
    renderPhoiHopProfiles();
  }

  function bindPhoiHopUI() {
    renderAllV2();
    const pick = document.getElementById("phoiProfilePick");
    if (pick) {
      pick.addEventListener("change", () => {
        const p = loadProfiles()[Number(pick.value)];
        if (!p) return;
        document.getElementById("phoiTen").value = p.hoTen;
        document.getElementById("phoiNgay").value = p.ngay;
        document.getElementById("phoiThang").value = p.thang;
        document.getElementById("phoiNam").value = p.nam;
      });
    }
    const btnPhoi = document.getElementById("btnRunPhoiHop");
    if (btnPhoi) btnPhoi.addEventListener("click", runPhoiHop);

    // Tự cập nhật khi người dùng bấm Phân tích ở biểu mẫu chính
    document.addEventListener("click", e => {
      if (e.target.closest('button[type="submit"], #btnPhanTich, button[onclick*="xuLyHeThong"]')) {
        setTimeout(() => renderAllV2(), 450);
      }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bindPhoiHopUI);
  else bindPhoiHopUI();

  // ---- ĐIỀU KHIỂN MODAL ĐỘC LẬP TỪ CỤM NÚT LƠ LỬNG ----
  let activeModal = null;
  function closeModal() {
    document.querySelectorAll(".v2-modal-backdrop.show").forEach(el => el.classList.remove("show"));
    document.querySelectorAll(".v2-fab-btn.is-open").forEach(el => el.classList.remove("is-open"));
    document.body.style.overflow = "";
    activeModal = null;
  }
  function openModal(key) {
    const target = document.getElementById("v2Modal-" + key);
    if (!target) return;
    if (activeModal === key) { closeModal(); return; }
    closeModal();
    target.classList.add("show");
    const fab = document.querySelector('.v2-fab-btn[data-v2-open="' + key + '"]');
    if (fab) fab.classList.add("is-open");
    document.body.style.overflow = "hidden";
    activeModal = key;
    if (key === "profiles") renderProfilesBar();
    else if (key === "tuvi") renderTuVi();
    else if (key === "ngaytot") renderNgayTot();
    else if (key === "phoihop") { renderPhoiHopProfiles(); }
  }
  document.addEventListener("click", e => {
    const openBtn = e.target.closest("[data-v2-open]");
    if (openBtn) {
      e.preventDefault();
      openModal(openBtn.getAttribute("data-v2-open"));
      return;
    }
    const closeBtn = e.target.closest("[data-v2-close]");
    if (closeBtn) {
      e.preventDefault();
      closeModal();
      return;
    }
    if (e.target && e.target.classList && e.target.classList.contains("v2-modal-backdrop")) {
      closeModal();
    }
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && activeModal) closeModal();
  });

  window.YouV2 = { openModal, closeModal, renderAllV2, renderTuVi, renderNgayTot, runPhoiHop };
})();
