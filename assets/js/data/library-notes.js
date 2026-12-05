/* Sổ tay ôn thi B1 – tổng hợp từ tài liệu đã mua + định dạng chính thức.
   Nội dung diễn giải lại, không sao chép nguyên văn. */
(function () {
  var VNU = (typeof window !== "undefined" ? window : globalThis).VNU;
  VNU.library = VNU.library || {};

  VNU.library.notes = [
    {
      id: "format",
      title: "Cấu trúc đề & cách tính điểm",
      skill: "reference",
      body:
        "VNU Tests Bậc 3 (B1) – 4 kỹ năng, thang 10 từng kỹ năng:\n" +
        "• Đọc: 25 câu / 40 phút – 7 biển báo, 8 cloze, 5 True/False, 5 trắc nghiệm.\n" +
        "• Nghe: 20 câu / khoảng 25 phút – 7 độc thoại, 7 hội thoại ngắn, 2 recording dài × 3 True/False; nghe 2 lần.\n" +
        "• Viết: 2 bài / 40 phút – Task 1 ≥ 80 từ theo gợi ý, Task 2 ≥ 100 từ (chọn 1 trong 2).\n" +
        "• Nói: 2 phần / 8 phút – Part 1 tương tác xã hội, Part 2 mô tả theo thẻ gợi ý.\n\n" +
        "Điểm tổng = trung bình 4 kỹ năng. Đạt khi tổng ≥ 6.0 và không kỹ năng nào < 2.0.\n\n" +
        "Đối chiếu Quyết định 3176/QĐ-ĐHNN: Bậc 3 có Đọc 25 câu/40 phút, Nghe 20 câu/~25 phút (2 lần), Viết 2 phần/40 phút (80 và 100 từ), Nói 2 phần/8 phút. Đề minh họa 2024 khớp đúng cấu trúc này.\n\n" +
        "Lưu ý: một số slide Speaking trong tài liệu mua dạy format VSTEP 3 phần (giải pháp + mind map). Đó là VSTEP, không phải VNU B1; chỉ nên dùng để luyện thêm, không áp vào bài Nói VNU."
    },
    {
      id: "reading",
      title: "Đọc – 4 dạng bài & cách xử lý",
      skill: "reading",
      body:
        "1) Biển báo / thông báo (7 câu)\n" +
        "• Xác định từ khóa trong biển: only, free, until, without, selected, residents, permit…\n" +
        "• Đáp án đúng là câu paraphrase sát nghĩa nhất, không phải câu chứa nhiều từ giống đề.\n" +
        "• Loại đáp án đổi một từ khóa (all → some, free → pay, until → after) hoặc suy diễn thêm.\n\n" +
        "2) Cloze (8 câu)\n" +
        "• Đọc cả câu, xác định loại từ cần điền (danh/tính/động/giới từ/liên từ).\n" +
        "• Học cụm cố định: filled with, famous for, depend on, instead of, rather than, be likely to, suggest + V-ing, avoid + V-ing.\n" +
        "• Phân biệt another + N số ít / other + N số nhiều / others đứng một mình.\n\n" +
        "3) True/False (5 câu)\n" +
        "• Câu hỏi thường đi theo thứ tự bài đọc. Gạch chân từ khóa rồi tìm đúng câu chứa thông tin.\n" +
        "• Cảnh giác từ tuyệt đối: all, any, only, always, never, free, every – chúng thường là bẫy.\n\n" +
        "4) Trắc nghiệm (5 câu)\n" +
        "• Câu hỏi ý chính: đọc câu đầu + câu kết mỗi đoạn.\n" +
        "• Câu hỏi từ vựng: đọc cả câu, thay từ vào và kiểm tra nghĩa.\n" +
        "• Câu hỏi suy luận: đáp án phải được bài đọc hỗ trợ, không phải điều bạn nghĩ là hợp lý."
    },
    {
      id: "listening",
      title: "Nghe – bẫy thường gặp",
      skill: "listening",
      body:
        "• Đề VNU B1 nghe mỗi phần 2 lần; tranh thủ đọc câu hỏi trước khi nghe.\n" +
        "• Đáp án nhiễu thường được nhắc trước, sau đó người nói đổi ý bằng: actually, but, however, in fact, well…\n" +
        "• Câu hỏi giờ/ngày/giá: nghe hết câu vì người nói có thể nêu giờ dự kiến rồi chốt giờ thật.\n" +
        "• Part 3 True/False: ghi nhanh con số, tên, địa điểm; câu đúng thường là paraphrase, câu sai thường đổi một chi tiết.\n" +
        "• Khi luyện với VSTEP 35 câu: đây là dạng khó hơn (nghe 1 lần, 4 lựa chọn). Dùng để luyện phản xạ, đừng lấy làm chuẩn độ khó của VNU B1."
    },
    {
      id: "writing",
      title: "Viết – khung bài & mẫu câu",
      skill: "writing",
      body:
        "Task 1 (≥ 80 từ) – các dạng thường gặp:\n" +
        "• Vinh danh nhân viên/học sinh: We are delighted to introduce [Name], who has recently been honoured with the title of… As a [position], he/she has… Regarding his/her achievements, firstly… In addition… We are extremely proud of…\n" +
        "• Thư mời/đón khách: I’m very glad to hear that you are going to visit… I have received your flight details… I will pick you up at the airport… During your stay, we can…\n" +
        "• Thư khiếu nại: I am writing to express my disappointment regarding [product], which I purchased on [date]… Although I was satisfied at first, I am now disappointed because… I would like to request a refund/replacement…\n" +
        "• Báo cáo sản phẩm: We are pleased to report the arrival of [product]… Regarding its specifications, firstly… In addition… Overall, we believe…\n\n" +
        "Task 2 (≥ 100 từ) – 5 khung:\n" +
        "• Advantages/Disadvantages: On the one hand… On the other hand… In conclusion…\n" +
        "• Causes/Solutions: There are two main reasons… To solve this, governments/individuals should…\n" +
        "• Agree/Disagree: I strongly agree… Firstly… Secondly… Therefore…\n" +
        "• Positive/Negative development: This trend brings both… However, I believe…\n" +
        "• Preference: I would prefer… because…\n\n" +
        "Checklist trước khi nộp: đủ số từ, trả lời đúng câu hỏi, có 2–3 ý, dùng từ nối, kiểm tra thì và chủ ngữ – động từ."
    },
    {
      id: "speaking",
      title: "Nói – công thức trả lời",
      skill: "speaking",
      body:
        "Part 1 – ARE:\n" +
        "• Answer: trả lời thẳng câu hỏi.\n" +
        "• Reason: nêu lý do.\n" +
        "• Example/Feeling: ví dụ hoặc cảm xúc cá nhân.\n" +
        "Ví dụ: Do you prefer the city or the countryside? – I prefer the city (A). It is convenient because everything is close (R). For example, I can walk to the supermarket in five minutes (E).\n\n" +
        "Part 2 – cue card (2 phần theo đề minh họa):\n" +
        "• Mở: I’d like to talk about…\n" +
        "• Thân: trả lời đủ 3–4 gợi ý, mỗi ý 2–3 câu, dùng thì quá khứ nếu kể trải nghiệm.\n" +
        "• Kết: I enjoyed it because… / It was special to me because…\n\n" +
        "Nếu luyện thêm format VSTEP 3 phần (tham khảo, không thuộc VNU B1):\n" +
        "• Part 2 – IEEC: Intro → Explain ưu điểm phương án chọn → Example/Compare với 2 phương án còn lại → Conclusion.\n" +
        "• Part 3 – mind map: mỗi nhánh trả lời What/Why/How, thêm 1 ý riêng, dùng In the first place / Moreover / As a consequence.\n\n" +
        "Mẹo: ghi âm lại, nghe tốc độ và lỗi thì; không học thuộc lòng bài mẫu, chỉ học khung và cụm từ."
    },
    {
      id: "mistakes",
      title: "Lỗi diễn đạt thường gặp (Việt → Anh)",
      skill: "writing",
      body:
        "• join air → breathe polluted air\n" +
        "• live in air pollution → live in polluted areas\n" +
        "• machine to clear air → air purifier\n" +
        "• risk problems → health problems\n" +
        "• spend big money → spend a lot of money\n" +
        "• participants (khi nói người dân nói chung) → people / residents\n" +
        "• the air is really long → because of polluted air\n\n" +
        "Nguyên tắc: dịch ý, không dịch từng chữ; kiểm tra cụm động từ + giới từ; ưu tiên câu ngắn đúng hơn câu dài sai."
    },
    {
      id: "plan",
      title: "Lộ trình 4 tuần (gợi ý)",
      skill: "reference",
      body:
        "Tuần 1 – Nắm format + chẩn đoán:\n" +
        "• Làm đề minh họa chính thức (app) trong điều kiện thời gian thật.\n" +
        "• Ghi lại dạng câu sai nhiều nhất; đọc mục Đọc/Nghe trong Sổ tay.\n\n" +
        "Tuần 2 – Luyện từng dạng:\n" +
        "• Mỗi ngày 1 phần Đọc (7 biển báo / 8 cloze / 5 T-F / 5 MCQ) và 1 phần Nghe.\n" +
        "• Học 20–30 từ trong mục Từ vựng mỗi ngày, ưu tiên từ gặp trong đề.\n\n" +
        "Tuần 3 – Viết & Nói:\n" +
        "• Viết 1 Task 1 + 1 Task 2 mỗi ngày; đối chiếu checklist và bài mẫu.\n" +
        "• Ghi âm 2 cue card mỗi ngày; nghe lại và sửa 1 lỗi cụ thể.\n\n" +
        "Tuần 4 – Thi thử:\n" +
        "• Làm 2–3 đề full B1 trong app, đúng giờ, không tra từ.\n" +
        "• Chỉ ôn lại câu sai và các cụm từ hay quên; giữ nhịp ngủ và làm quen giờ thi."
    }
  ];
})();
