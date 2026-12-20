/**
 * Ngân hàng 200 câu hỏi trắc nghiệm môn Kỹ thuật Thi công 1 (KTTC1 — HUCE)
 * Nguồn: 6 tài liệu bài giảng gốc (Chương 1–10, TS. Lưu Văn Thực) trong sổ tay NotebookLM "Kttc1".
 * Đã rà soát theo đề cương Chương 1–5 và cân bằng độ dài 4 phương án (chống lộ đáp án dài nhất).
 * Phân bố: 60 dễ / 90 vận dụng / 50 chuyên sâu · Đáp án cân bằng 50/50/50/50.
 */
window.KTTC1_CHAPTERS = [
  {
    "id": "ch1-3",
    "code": "C1–3",
    "label": "Chương 1–3: Công tác đất & Chuẩn bị",
    "shortLabel": "Đất & Chuẩn bị",
    "standards": "TCVN 4447:2012",
    "description": "Phân loại & tính chất đất, khối lượng đất, tiêu/hạ nước ngầm, định vị giác móng, chống vách."
  },
  {
    "id": "ch4",
    "code": "C4",
    "label": "Chương 4: Công tác đào đất",
    "shortLabel": "Đào đất",
    "standards": "TCVN 4447:2012",
    "description": "Đào thủ công, máy đào gầu thuận/nghịch/dây, máy ủi, máy cạp, sơ đồ đào & năng suất."
  },
  {
    "id": "ch5",
    "code": "C5",
    "label": "Chương 5: Đắp và đầm đất",
    "shortLabel": "Đắp & Đầm đất",
    "standards": "TCVN 4447:2012",
    "description": "Xử lý bề mặt, độ ẩm khống chế, đầm thủ công & cơ giới, kiểm tra dao đai K ≥ 0,95."
  },
  {
    "id": "ch6",
    "code": "C6",
    "label": "Chương 6: Đóng cọc và ván cừ",
    "shortLabel": "Cọc & Ván cừ",
    "standards": "TCXDVN 286:2003",
    "description": "Cọc tre/gỗ/BTCT, ván cừ, chọn búa & giá búa, độ chối, xử lý sự cố, thí nghiệm PDA."
  },
  {
    "id": "ch7-9",
    "code": "C7–9",
    "label": "Chương 7–9: Ván khuôn & Cốt thép",
    "shortLabel": "Ván khuôn & Thép",
    "standards": "TCVN 4453:1995 · TCVN 1651",
    "description": "Độ sụt, cấu tạo & thiết kế ván khuôn, tháo dỡ 2,5 tầng giáo, gia công, nối & nghiệm thu thép."
  },
  {
    "id": "ch10",
    "code": "C10",
    "label": "Chương 10: Công tác bê tông",
    "shortLabel": "Công tác bê tông",
    "standards": "TCVN 4453 · 8828 · 9345",
    "description": "Trộn, vận chuyển, bơm, đổ liên tục, mạch ngừng, đầm dùi/bàn/cạnh, bảo dưỡng & khuyết tật."
  }
];

window.KTTC1_QUESTIONS = [
  {
    "id": 1,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Phân loại công trình đất",
    "difficulty": "easy",
    "question": "Theo cách phân loại công trình đất theo thời gian sử dụng trong bài giảng Kỹ thuật Thi công I, nhóm nào dưới đây chỉ gồm các công trình đất tạm thời?",
    "options": [
      "Đê, nền đường, mương dẫn nước",
      "Đập đất, đường tạm, mương thoát nước",
      "Hố móng, nền đường, đê bao công trình",
      "Hố móng, rãnh thoát nước, đường tạm"
    ],
    "answer": 3,
    "explanation": "Theo Chương 1 (Bài 1, mục 1.1), phân loại theo thời gian sử dụng gồm: công trình tạm thời (hố móng, rãnh thoát nước, đường tạm...) và công trình vĩnh cửu (đê, nền đường, mương...).",
    "sourceRef": "Chương 1 — Bài 1, Mục 1.1"
  },
  {
    "id": 2,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Tính chất đất — Độ ẩm",
    "difficulty": "easy",
    "question": "Theo công thức độ ẩm của đất W = (G_u − G_kh)/G_kh × 100%, đất được phân loại là \"đất ẩm\" (cho năng suất và hiệu quả thi công đào đất cao) khi giá trị W nằm trong khoảng nào?",
    "options": [
      "10% < W ≤ 45%",
      "W ≤ 5%",
      "5% < W ≤ 30%",
      "W > 30%"
    ],
    "answer": 2,
    "explanation": "Theo Chương 1 (Bài 2), đất được phân loại theo độ ẩm thành: đất khô (W ≤ 5%, khó đào cần tưới nước), đất ẩm (5% < W ≤ 30%, đạt năng suất và hiệu quả thi công cao) và đất ướt (W > 30%, gây dính cần hạ nước và điện thấm).",
    "sourceRef": "Chương 1 — Bài 2"
  },
  {
    "id": 3,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Tính chất đất — Độ tơi xốp",
    "difficulty": "medium",
    "question": "6 m³ đất nguyên thổ đào lên đo được 6,8 m³ dưới dạng đổ đống, độ tơi xốp của đất là?",
    "options": [
      "88,2%",
      "13,3%",
      "Không xác định được",
      "25%"
    ],
    "answer": 1,
    "explanation": "Theo Chương 1 (Bài 2), độ tơi xốp của đất được tính bằng ρ = (V − V₀)/V₀ × 100%. Với V₀ = 6 m³ và V = 6,8 m³, ta có ρ = (6,8 − 6) / 6 × 100% ≈ 13,3%.",
    "sourceRef": "Chương 1 — Bài 2 (Câu 25)"
  },
  {
    "id": 4,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Tính chất đất — Độ dốc tự nhiên & Độ soải",
    "difficulty": "medium",
    "question": "Một hố đào mở mái dốc có chiều cao hố đào H = 4 m và chiều rộng mái dốc theo phương ngang B = 2 m. Giá trị độ dốc tự nhiên i và độ soải (hệ số mái dốc) m của hố đào lần lượt là bao nhiêu?",
    "options": [
      "i = 0,5 và m = 2,0",
      "i = 0,25 và m = 4,0",
      "i = 2,0 và m = 2,0",
      "i = 2,0 và m = 0,5"
    ],
    "answer": 3,
    "explanation": "Theo Chương 1 (Bài 2), độ dốc tự nhiên i = tgα = H/B = 4/2 = 2,0; độ soải (hệ số mái dốc) m = 1/i = B/H = cotgα = 2/4 = 0,5.",
    "sourceRef": "Chương 1 — Bài 2"
  },
  {
    "id": 5,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Phân cấp đất",
    "difficulty": "easy",
    "question": "Trong Kỹ thuật Thi công I (Phụ lục B, TCVN 4447:2012), đất được phân cấp dựa trên tiêu chí nào và chia thành mấy nhóm khi thi công thủ công, mấy cấp khi đào bằng máy đào (cơ giới)?",
    "options": [
      "Độ ẩm, thành phần hạt; thủ công 4 nhóm, máy đào 9 cấp",
      "Chiều sâu đào và nước ngầm; thủ công 6 nhóm, máy đào 6 cấp (cấp 1–6)",
      "Tiêu hao sức lao động; thủ công 9 nhóm, máy đào 4 cấp (cấp 1–4)",
      "Độ dốc tự nhiên và lưu tốc; thủ công 12 nhóm, máy đào 5 cấp (cấp 1–5)"
    ],
    "answer": 2,
    "explanation": "Theo Chương 1 (Bài 3), phân cấp đất dựa trên sự tiêu hao sức lao động vào quá trình thi công đất và theo phương pháp thi công (thủ công và cơ giới). Thi công thủ công chia thành 9 nhóm; thi công cơ giới tham khảo Phụ lục B, TCVN 4447:2012, trong đó đất đào bằng máy đào chia thành 4 cấp (cấp 1 đến cấp 4).",
    "sourceRef": "Chương 1 — Bài 3, Phụ lục B TCVN 4447:2012"
  },
  {
    "id": 6,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Nguyên tắc xác định kích thước hố đào",
    "difficulty": "medium",
    "question": "Khi tính khối lượng cho công trình đất phục vụ công trình khác như hố móng hoặc đường hầm, khoảng mở rộng kích thước hố đào phụ thuộc phương pháp thi công được lấy theo giá trị nào dưới đây?",
    "options": [
      "Thi công thủ công mở rộng 20 – 30 cm; thi công cơ giới mở rộng 2 – 5 m",
      "Thi công thủ công mở rộng 50 – 80 cm; thi công cơ giới mở rộng 1 – 2 m",
      "Thi công thủ công mở rộng 10 – 15 cm; thi công cơ giới mở rộng 0,5 – 1 m",
      "Lấy đúng bằng kích thước kết cấu móng thiết kế, không cần mở rộng hố đào"
    ],
    "answer": 0,
    "explanation": "Theo Chương 2 (Bài 1 — Nguyên tắc tính), đối với đường, mương, mặt nền thì kích thước tính toán lấy bằng kích thước công trình; còn với hố móng, đường hầm phải mở rộng tùy dụng cụ, máy móc: thủ công mở rộng 20 – 30 cm, cơ giới mở rộng 2 – 5 m.",
    "sourceRef": "Chương 2 — Bài 1"
  },
  {
    "id": 7,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Khối lượng công trình đất tập trung",
    "difficulty": "hard",
    "question": "Một hố móng đơn đào mở có kích thước đáy hố đào a = 4 m, b = 6 m, chiều sâu đào H = 3 m và hệ số mái dốc m = 0,5. Áp dụng công thức tính khối lượng công trình đất tập trung, thể tích đất đào nguyên thổ của hố móng bằng bao nhiêu?",
    "options": [
      "96,75 m³",
      "114,0 m³",
      "126,0 m³",
      "130,5 m³"
    ],
    "answer": 2,
    "explanation": "Theo Chương 2 (Bài 1, mục 1.1), kích thước miệng hố đào là c = a + 2mH = 4 + 2×0,5×3 = 7 m và d = b + 2mH = 6 + 2×0,5×3 = 9 m. Thể tích hố đào V = (H/6)·[a·b + c·d + (a + c)·(b + d)] = (3/6)·[4×6 + 7×9 + 11×15] = 0,5 × 252 = 126,0 m³.",
    "sourceRef": "Chương 2 — Bài 1, Mục 1.1"
  },
  {
    "id": 8,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Khối lượng công trình chạy dài — Phương pháp Winkler",
    "difficulty": "hard",
    "question": "Một đoạn kênh đào chạy dài có chiều dài l = 60 m (> 50 m), hệ số mái dốc m = 1,0, tiết diện đầu F₁ = 12 m² (chiều sâu H₁ = 2 m) và tiết diện cuối F₂ = 32 m² (chiều sâu H₂ = 4 m). Áp dụng phương pháp Winkler, thể tích đất đào của đoạn kênh bằng bao nhiêu?",
    "options": [
      "1260 m³",
      "1320 m³",
      "1360 m³",
      "1280 m³"
    ],
    "answer": 3,
    "explanation": "Theo Chương 2 (Bài 1, mục 1.2), khi l > 50 m áp dụng công thức Winkler: V = [(F₁ + F₂)/2]·l − (1/6)·m·(H₁ − H₂)²·l = [(12 + 32)/2]×60 − (1/6)×1,0×(2 − 4)²×60 = 1320 − 40 = 1280 m³ (thỏa mãn V₁ > V > V₂).",
    "sourceRef": "Chương 2 — Bài 1, Mục 1.2"
  },
  {
    "id": 9,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Tiêu nước bề mặt hố móng",
    "difficulty": "easy",
    "question": "Khi bố trí hệ thống mương rãnh tiêu nước bề mặt nhằm ngăn nước chảy vào hố móng công trình, yêu cầu kỹ thuật về tốc độ dòng chảy và độ dốc mương rãnh là gì?",
    "options": [
      "Tốc độ dòng chảy lớn hơn tốc độ gây xói lở đất và độ dốc mương rãnh ≤ 0,003",
      "Tốc độ dòng chảy ≤ tốc độ gây xói lở đất và độ dốc mương rãnh trong khoảng 0,03 ÷ 0,04",
      "Tốc độ dòng chảy ≤ tốc độ gây xói lở đất và độ dốc mương rãnh > 0,003",
      "Không giới hạn tốc độ dòng chảy nhưng độ dốc mương rãnh phải đạt tối thiểu 0,05"
    ],
    "answer": 2,
    "explanation": "Theo Chương 3 (Bài 1, mục 2), hệ mương rãnh tiêu nước mặt yêu cầu tốc độ chảy ≤ tốc độ gây xói lở đất (lưu tốc cho phép V_cp: đất cát 0,45 ÷ 0,8 m/s; đất thịt chắc 0,8 ÷ 1,8 m/s; đất đá 2 ÷ 3,5 m/s) và độ dốc mương rãnh > 0,003 (0,03 ÷ 0,04 là độ dốc rãnh ngầm).",
    "sourceRef": "Chương 3 — Bài 1, Mục 2"
  },
  {
    "id": 10,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Hạ mực nước ngầm — Yêu cầu & Mao dẫn",
    "difficulty": "medium",
    "question": "Khi hố móng nằm dưới mực nước ngầm, công tác hạ mực nước ngầm phải hạ thấp cục bộ xuống dưới mặt móng một khoảng bao nhiêu và chiều dày lớp đất ướt do hiện tượng mao dẫn đối với cát mịn, đất pha là bao nhiêu?",
    "options": [
      "Cách mặt móng 0,5 – 1 m; lớp đất ướt mao dẫn của cát mịn, đất pha dày 0,5 m",
      "Cách mặt móng 0,2 – 0,3 m; lớp đất ướt mao dẫn của cát mịn, đất pha dày 0,3 m",
      "Cách mặt móng 1,5 – 2 m; lớp đất ướt mao dẫn của cát mịn, đất pha dày 0,5 m",
      "Cách mặt móng 0,5 – 1 m; lớp đất ướt mao dẫn của cát mịn, đất pha dày 0,1 m"
    ],
    "answer": 0,
    "explanation": "Theo Chương 3 (Bài 2, mục 1.1), phải hạ mực nước ngầm cục bộ cách mặt móng 0,5 – 1 m và lưu ý lớp đất ướt trên mực nước ngầm do mao dẫn: cát thô/trung/nhỏ dày 0,3 m; cát mịn, đất pha dày 0,5 m; đất sét pha, đất sét và hoàng thổ dày 0,1 m.",
    "sourceRef": "Chương 3 — Bài 2, Mục 1.1"
  },
  {
    "id": 11,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Lựa chọn biện pháp hạ mực nước ngầm",
    "difficulty": "hard",
    "question": "Một dự án thi công phần ngầm nằm dưới mực nước ngầm có chiều sâu cần hạ mực nước ngầm không lớn, nhưng lưu lượng nước ngầm rất lớn và thời gian thi công kéo dài. Biện pháp hạ mực nước ngầm nào dưới đây phù hợp nhất theo bài giảng?",
    "options": [
      "Đào rãnh ngầm ở chân hố móng sâu 0,8 – 1 m với lớp dễ thấm gồm 50% cát to + 50% sỏi nhỏ",
      "Hệ thống ống kim lọc hút nông bố trí sít nhau quanh hố móng kết hợp ống gom và máy bơm",
      "Đào giếng thấm xung quanh hố móng kết hợp ván gỗ chống sụt lở cho hố móng nhỏ",
      "Đào rãnh lộ thiên kết hợp đắp con trạch xung quanh bờ ngoài hố móng"
    ],
    "answer": 1,
    "explanation": "Theo Chương 3 (Bài 2, mục 1.2), ống kim lọc hút nông áp dụng khi chiều sâu hạ nước ngầm không lớn, lưu lượng nước ngầm lớn và thời gian thi công dài. Rãnh ngầm chỉ dùng khi lưu lượng nhỏ; giếng thấm dùng cho hố móng nhỏ (hạ ≤ 4 – 5 m); còn ống giếng lọc thép (D = 200 – 450 mm, phần lọc 6 – 15 m) dùng với bơm hút sâu.",
    "sourceRef": "Chương 3 — Bài 2, Mục 1.2"
  },
  {
    "id": 12,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Định vị công trình — Công tác bàn giao trước khi thi công",
    "difficulty": "medium",
    "question": "Trước khi tiến hành định vị công trình (mục 3.5, TCVN 4447:2012) phải làm gì?",
    "options": [
      "Đào xong toàn bộ hố móng rồi mới cắm cọc mốc và rải vôi theo chu vi",
      "Lập tức hạ mực nước ngầm bằng kim lọc hút nông và lắp ván lát dọc",
      "Dựng sẵn hệ thống giá ngựa quanh khu đất và hoàn thiện san phẳng mặt bằng thi công",
      "Bàn giao cọc mốc, tim cọc; nhận mốc giới hiện trường, cốt chuẩn, mốc chuẩn"
    ],
    "answer": 3,
    "explanation": "Theo Chương 3 (Bài 3, mục 3.1 — tham khảo mục 3.5, TCVN 4447:2012), trước khi tiến hành định vị công trình phải bàn giao cọc mốc và tim cọc; đồng thời nhận bàn giao mốc giới ở hiện trường, cốt chuẩn và mốc chuẩn để đảm bảo xác định đúng các vị trí, tim, trục công trình.",
    "sourceRef": "Chương 3 — Bài 3, Mục 3.1 & Mục 3.5 TCVN 4447:2012"
  },
  {
    "id": 13,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Giác móng công trình",
    "difficulty": "medium",
    "question": "Khi tiến hành giác móng công trình (xác định diện tích hố đào, đỉnh hố đào và rải vôi bột theo chu vi hố đào), việc triển khai đường tim, trục móng căn cứ vào đâu và sử dụng nhóm dụng cụ nào dưới đây?",
    "options": [
      "Từ mép đường tạm; dùng máy ủi, dây dù và cọc tre đóng sâu",
      "Từ các trục định vị; dùng máy trắc đạc, thước thép, ni vô, quả dọi, dây thép",
      "Sau khi đào xong hố móng; dùng cuốc chim, xẻng, mai đào đất và xe rùa vận chuyển đất",
      "Từ tim rãnh thoát nước mặt; dùng máy bơm hút nước, ống gom nước và thước gỗ dài"
    ],
    "answer": 1,
    "explanation": "Theo Chương 3 (Bài 3, mục 3.1 và 3.3), dụng cụ định vị và giác móng gồm máy trắc đạc, thước thép, ni vô, quả dọi, dây thép. Trình tự giác móng gồm kiểm tra cọc mốc chuẩn, từ các trục định vị triển khai đường tim, trục móng, xác định đỉnh hố đào, rải vôi bột theo chu vi và kiểm tra cao trình hố đào.",
    "sourceRef": "Chương 3 — Bài 3, Mục 3.1 & 3.3"
  },
  {
    "id": 14,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Chống vách đất hố đào",
    "difficulty": "medium",
    "question": "Trong các biện pháp chống vách đất hố đào, điều kiện áp dụng đúng của chống vách bằng ván dọc và chống vách bằng thanh giằng là gì?",
    "options": [
      "Ván dọc: ẩm ướt, bùn/cát chảy, sâu 2–4 m; giằng: sâu > 2 m, hố rộng, còn đất",
      "Ván dọc: rãnh sâu 3–5 m, ít nước ngầm, đất dính; thanh giằng: hố hẹp sát nhà lân cận",
      "Ván dọc: hố sâu nhiều tầng hầm; thanh giằng: rãnh cạn khô không nước",
      "Ván dọc: đất khô cứng dính kết cao, sâu > 5 m; thanh giằng: đất bùn chảy, bề rộng hẹp"
    ],
    "answer": 0,
    "explanation": "Theo Chương 3 (Bài 4, mục 4.2), ván dọc áp dụng cho đất ẩm ướt, có bùn/cát chảy sâu 2 – 4 m; thanh giằng áp dụng cho hố sâu > 2 m, chiều rộng quá lớn và quanh hố còn đất rộng để đóng cọc giữ; ván ngang dùng cho rãnh sâu 3 – 5 m, ít nước ngầm, đất độ dính kết nhỏ; còn hố sâu dùng tường vây (khoan neo hoặc topdown), cừ lasen hoặc cừ bê tông.",
    "sourceRef": "Chương 3 — Bài 4, Mục 4.2"
  },
  {
    "id": 15,
    "chapter": "ch4",
    "chapterLabel": "Chương 4: Công tác đào đất",
    "topic": "Khoang đào — Khái niệm và phân loại",
    "difficulty": "easy",
    "question": "Khái niệm khoang đào trong thi công đào đất bằng máy đào là gì?",
    "options": [
      "Bãi tập kết đất đào tạm thời ngoài mép hố móng trước khi vận chuyển đi đổ",
      "Không gian hố đào giới hạn bởi bán kính đào từ máy đứng, phân loại theo B và R₀",
      "Khoảng cách an toàn giữa hai máy đào chạy song song trên cùng tuyến hố móng thi công",
      "Thể tích đất nguyên thổ quy đổi sang đất tơi cho một ca xe tự đổ"
    ],
    "answer": 1,
    "explanation": "Theo Chương 4 (Bài 3, mục 3.3), khoang đào là không gian/diện tích hố đào giới hạn bởi bán kính đào đất tính từ vị trí máy đứng khi khai thác trong một dải làm việc liên tục. Với R₀ = 0,9·R_max, khoang đào gồm: hẹp B = (0,8 ÷ 1,5)·R₀, tiêu chuẩn B = (1,5 ÷ 1,9)·R₀ và mở rộng B = (2 ÷ 2,5)·R₀.",
    "sourceRef": "Chương 4 — Bài 3, Mục 3.3"
  },
  {
    "id": 16,
    "chapter": "ch4",
    "chapterLabel": "Chương 4: Công tác đào đất",
    "topic": "An toàn & Nguyên tắc máy đào 1 gầu",
    "difficulty": "easy",
    "question": "Theo nguyên tắc đào đất bằng máy đào một gầu (TCVN 4447:2012), quy định về khoảng cách từ gầu đào đến mặt đất khi di chuyển và khoảng cách từ gầu đến thùng xe khi đổ đất là bao nhiêu?",
    "options": [
      "Cách mặt đất khi di chuyển ≥ 0,5 m; cách thùng xe khi đổ đất ≤ 0,7 m",
      "Cách mặt đất khi di chuyển ≤ 0,5 m; cách thùng xe khi đổ đất ≥ 0,7 m",
      "Cách mặt đất khi di chuyển ≥ 1,0 m; cách thùng xe khi đổ đất ≤ 1,2 m",
      "Cách mặt đất khi di chuyển ≥ 0,3 m; cách thùng xe khi đổ đất ≤ 0,5 m"
    ],
    "answer": 0,
    "explanation": "Theo Chương 4 (Bài 2, mục 2.2 — TCVN 4447:2012), máy đào 1 gầu phải giữ khoảng cách gầu với mặt đất khi di chuyển ≥ 0,5 m và khoảng cách gầu với thùng xe khi đổ đất ≤ 0,7 m.",
    "sourceRef": "Chương 4 — Bài 2, Mục 2.2 & TCVN 4447:2012"
  },
  {
    "id": 17,
    "chapter": "ch4",
    "chapterLabel": "Chương 4: Công tác đào đất",
    "topic": "Máy đào gầu thuận — Đặc điểm",
    "difficulty": "easy",
    "question": "Phát biểu nào mô tả đúng đặc điểm và điều kiện làm việc hiệu quả của máy đào gầu thuận?",
    "options": [
      "Đứng cao hơn cao trình đào; thích hợp hố móng độc lập, nông, mặt bằng hẹp và nền có nước ngầm cao",
      "Dùng sức nặng gầu và lực căng cáp; chuyên đào hố ngập nước, nạo vét lòng sông",
      "Tay gầu dài, xúc ngược về phía máy; năng suất thấp hơn gầu nghịch nhưng đào sâu hơn 15 m dưới nước",
      "Tay gầu ngắn, xúc thuận, năng suất cao; đứng đáy ổn định khô, đào cao hơn máy, rộng, sâu > 5 m"
    ],
    "answer": 3,
    "explanation": "Theo Chương 4 (Bài 3, mục 3.1), máy đào gầu thuận có tay gầu ngắn, xúc thuận nên năng suất cao; máy đứng dưới đáy hố đào (cao trình đào đất luôn cao hơn cao trình máy đứng); hiệu quả khi đáy hố ổn định, không có nước ngầm, mặt bằng thi công rộng, chiều sâu hố > 5 m và V_đào lớn.",
    "sourceRef": "Chương 4 — Bài 3, Mục 3.1"
  },
  {
    "id": 18,
    "chapter": "ch4",
    "chapterLabel": "Chương 4: Công tác đào đất",
    "topic": "Máy đào gầu thuận — Sơ đồ khoang đào",
    "difficulty": "medium",
    "question": "Đối với máy đào gầu thuận (bán kính đào tối ưu R₀ = 0,9·R_max), sơ đồ đào dọc đổ bên (máy di chuyển dích dắc bước < 0,8·R₀, xe bố trí dọc bên máy để quay góc nhỏ tăng năng suất) được áp dụng cho khoang đào nào?",
    "options": [
      "Khoang đào hẹp có chiều rộng B = (0,8 ÷ 1,5)·R₀",
      "Khoang đào mở rộng có chiều rộng B = (2 ÷ 2,5)·R₀",
      "Khoang đào tiêu chuẩn có chiều rộng B = (1,5 ÷ 1,9)·R₀",
      "Khoang đào rất rộng có chiều rộng B > 2,5·R₀"
    ],
    "answer": 1,
    "explanation": "Theo Chương 4 (Bài 3, mục 3.3), máy đào gầu thuận dùng sơ đồ đào dọc đổ sau cho khoang đào hẹp B = (0,8 ÷ 1,5)·R₀ và tiêu chuẩn B = (1,5 ÷ 1,9)·R₀; dùng đào dọc đổ bên cho khoang đào mở rộng B = (2 ÷ 2,5)·R₀; còn khi B > 2,5·R₀ dùng sơ đồ đào ngang.",
    "sourceRef": "Chương 4 — Bài 3, Mục 3.3"
  },
  {
    "id": 19,
    "chapter": "ch4",
    "chapterLabel": "Chương 4: Công tác đào đất",
    "topic": "Máy đào gầu thuận — Đào nhiều lớp & Phối hợp ô tô",
    "difficulty": "hard",
    "question": "Khi dùng máy đào gầu thuận đào hố sâu theo sơ đồ đào nhiều lớp (đào theo bậc), biết chiều cao đổ đất của máy h_đổ = 6,2 m và chiều cao thùng ô tô vận chuyển h_ôtô = 2,6 m. Theo công thức trong bài giảng, chiều sâu mỗi bậc đào H_đ bằng bao nhiêu?",
    "options": [
      "2,0 m",
      "3,6 m",
      "4,4 m",
      "2,8 m"
    ],
    "answer": 3,
    "explanation": "Theo Chương 4 (Bài 3, mục 3.3 — Đào nhiều lớp), chiều sâu mỗi bậc đào được xác định bằng H_đ = h_đổ − (h_ôtô + 0,8 m) = 6,2 − (2,6 + 0,8) = 2,8 m (trong đó 0,8 m là khoảng an toàn e = 0,8 – 1 m).",
    "sourceRef": "Chương 4 — Bài 3, Mục 3.3"
  },
  {
    "id": 20,
    "chapter": "ch4",
    "chapterLabel": "Chương 4: Công tác đào đất",
    "topic": "Máy đào gầu nghịch — Sơ đồ đào đất",
    "difficulty": "medium",
    "question": "Đối với máy đào gầu nghịch (dung tích gầu phổ biến 0,15 – 0,5 m³, cao trình máy đứng cao hơn cao trình đào), nhận định nào sau đây đúng về sơ đồ đào dọc và đào ngang?",
    "options": [
      "Đào dọc: máy tiến thẳng, B_max = 2·R_max; đào ngang: đứng giữa hố với B ≤ 2·R_max",
      "Đào dọc: máy lùi theo trục, B = (1,42÷1,73)·R_max (tối đa 2·R_max); đào ngang: đứng cạnh, B ≤ R_max",
      "Đào dọc: máy chạy dích dắc bước < 0,8·R₀; đào ngang: áp dụng cho hố móng rộng có bề rộng B > 2,5·R₀",
      "Đào dọc: ô tô vận chuyển chỉ đỗ ở đáy khoang đào; đào ngang: không thể chia thành nhiều đường đào đất"
    ],
    "answer": 1,
    "explanation": "Theo Chương 4 (Bài 4, mục 4.3), khi đào dọc máy đào gầu nghịch dịch chuyển thụt lùi theo trục hố đào, B = (1,42 ÷ 1,73)·R_max (B_max = 2·R_max), ô tô bố trí ở đáy khoang đào hoặc cao trình máy đứng; khi đào ngang máy đứng bên cạnh hố, di chuyển song song trục hố với B ≤ R_max (hố rộng đào nhiều đường đào).",
    "sourceRef": "Chương 4 — Bài 4, Mục 4.3"
  },
  {
    "id": 21,
    "chapter": "ch4",
    "chapterLabel": "Chương 4: Công tác đào đất",
    "topic": "Máy đào gầu dây",
    "difficulty": "easy",
    "question": "Đặc điểm làm việc và phạm vi áp dụng nổi bật của máy đào gầu dây trong thi công đào đất là gì?",
    "options": [
      "Tay gầu cứng ngắn đào đất cứng cấp IV–V; năng suất cao nhất nhóm máy đào một gầu",
      "Chỉ đào hố nông < 2 m trên nền đất khô ráo; bán kính đào lớn nhất không vượt quá 10 m",
      "Dùng sức nặng gầu và lực căng dây; R_max = 60 m, H_max(-) = 15 m, đào hố ngập nước, bùn lầy, nạo vét",
      "Hoạt động liên tục theo kiểu nhiều gầu; chuyên bóc lớp đất thực vật trên các mặt bằng giao thông rất rộng"
    ],
    "answer": 2,
    "explanation": "Theo Chương 4 (Bài 5, mục 5.1), máy đào gầu dây dùng sức nặng gầu và lực căng dây để đào, có bán kính và chiều sâu đào rất lớn (R_max = 60 m, H_max(-) = 15 m) nhưng năng suất thấp; áp dụng đào hố móng sâu, ngập nước, bùn lầy, nền đất yếu và nạo vét lòng sông, hồ.",
    "sourceRef": "Chương 4 — Bài 5, Mục 5.1"
  },
  {
    "id": 22,
    "chapter": "ch4",
    "chapterLabel": "Chương 4: Công tác đào đất",
    "topic": "Năng suất máy đào 1 gầu",
    "difficulty": "hard",
    "question": "Một máy đào một gầu có dung tích gầu q = 0,5 m³, các thành phần thời gian trong chu kỳ gồm t₁ = 6 s, t₂ = 5 s, t₃ = 4 s, t₄ = 5 s, hệ số xúc đất K_s = 1,0 và độ tơi ban đầu của đất ρ₀ = 1,2. Biết một ca làm việc Z = 8 giờ với hệ số sử dụng thời gian K_t = 0,8, năng suất thực tế P_TD của máy đào bằng bao nhiêu?",
    "options": [
      "480 m³/ca",
      "576 m³/ca",
      "600 m³/ca",
      "691,2 m³/ca"
    ],
    "answer": 0,
    "explanation": "Theo Chương 4 (Bài 5, mục 5.4), chu kỳ hoạt động T_ck = t₁ + t₂ + t₃ + t₄ = 6 + 5 + 4 + 5 = 20 s. Năng suất kỹ thuật P_KT = (3600/T_ck)·q·(K_s/ρ₀) = (3600/20)×0,5×(1,0/1,2) = 75 m³/h. Năng suất thực tế P_TD = P_KT·Z·K_t = 75 × 8 × 0,8 = 480 m³/ca (với K_t = 0,8 ÷ 0,85).",
    "sourceRef": "Chương 4 — Bài 5, Mục 5.4"
  },
  {
    "id": 23,
    "chapter": "ch4",
    "chapterLabel": "Chương 4: Công tác đào đất",
    "topic": "Máy ủi — Biện pháp tăng năng suất",
    "difficulty": "medium",
    "question": "Khi thi công bằng máy ủi (phù hợp đất cấp I – III, chiều sâu đào/đắp ≤ 2 m, cự ly ≤ 100 – 180 m), để hạn chế đất rơi vãi ra hai bên và tăng năng suất, biện pháp đào kiểu rãnh và ghép nhiều máy ủi được thực hiện với thông số nào?",
    "options": [
      "Đào rãnh sâu 1,5 – 2 m; ghép 2 – 3 máy ủi chạy song song cách nhau 0,8 ÷ 1,0 m",
      "Đào rãnh sâu 0,2 – 0,4 m; ghép 2 – 3 máy ủi chạy nối đuôi nhau cách nhau khoảng 1,0 ÷ 1,5 m",
      "Đào rãnh sâu 0,6 – 1 m (rộng bằng lưỡi); ghép 2 – 3 máy chạy song song/so le cách nhau 0,3 ÷ 0,5 m",
      "Đào rãnh sâu 0,6 – 1 m (rộng gấp đôi chiều rộng lưỡi); ghép 2 – 3 máy chạy sát khít nhau không chừa khe"
    ],
    "answer": 2,
    "explanation": "Theo Chương 4 (Bài 6, mục 6.4), để tăng năng suất máy ủi và giảm đất rơi vãi hai bên có thể đào kiểu rãnh (rộng bằng chiều rộng lưỡi, sâu 0,6 – 1 m), lắp thêm hai cánh vào bàn gạt, chạy giật lùi tránh quay đầu, ủi thành đợt ngắn hoặc ghép 2 – 3 máy chạy song song/so le cách nhau 0,3 ÷ 0,5 m.",
    "sourceRef": "Chương 4 — Bài 6, Mục 6.4"
  },
  {
    "id": 24,
    "chapter": "ch4",
    "chapterLabel": "Chương 4: Công tác đào đất",
    "topic": "Năng suất thực dụng máy ủi",
    "difficulty": "hard",
    "question": "Một máy ủi thi công theo sơ đồ đào thẳng về lùi có quãng đường đào l_d = 10 m (v_d = 1,0 m/s), quãng đường vận chuyển l_vc = 30 m (v_vc = 1,5 m/s), vận tốc chạy về v₀ = 2,0 m/s và thời gian thao tác t₀ = 10 s. Biết lượng đất chứa trước bàn gạt q = 2,5 m³, K_s = 0,9, K_i = 1,0, K_t = 0,8 và Z = 8 giờ/ca. Năng suất thực dụng P_TD của máy ủi bằng bao nhiêu?",
    "options": [
      "864 m³/ca",
      "942,5 m³/ca",
      "1036,8 m³/ca",
      "1080 m³/ca"
    ],
    "answer": 0,
    "explanation": "Theo Chương 4 (Bài 6, mục 6.3), chu kỳ hoạt động T_ck = l_d/v_d + l_vc/v_vc + (l_d + l_vc)/v₀ + t₀ = 10/1,0 + 30/1,5 + (10 + 30)/2,0 + 10 = 10 + 20 + 20 + 10 = 60 s. Năng suất thực dụng P_TD = (3600·Z·q·K_s·K_i·K_t)/T_ck = (3600×8×2,5×0,9×1,0×0,8)/60 = 864 m³/ca.",
    "sourceRef": "Chương 4 — Bài 6, Mục 6.3"
  },
  {
    "id": 25,
    "chapter": "ch4",
    "chapterLabel": "Chương 4: Công tác đào đất",
    "topic": "Máy cạp — Đặc điểm & Cách xúc đất",
    "difficulty": "medium",
    "question": "Máy cạp (dung tích gầu 3 – 15 m³, lưỡi rộng 1,65 – 2,75 m) phù hợp với đất cấp mấy, và cách xúc đất \"hình chêm\" cùng \"hình răng cưa\" được áp dụng tương ứng cho điều kiện đất nào?",
    "options": [
      "Đất cấp I–IV; hình chêm cho đất sét dính ẩm, hình răng cưa cho cát rời",
      "Đất cấp III–IV; hình chêm cho mặt bằng thi công hẹp, hình răng cưa cho đất bùn chảy ngập nước",
      "Đất cấp I–III; hình chêm cho các loại đất dính khác nhau, hình răng cưa cho đất có lực dính nhỏ",
      "Đất cấp I – II; hình chêm: đất ít dính, mặt bằng rộng; răng cưa: đất sét, á sét tơi khô"
    ],
    "answer": 3,
    "explanation": "Theo Chương 4 (Bài 7, mục 7.1 và 7.2), máy cạp phù hợp với đất cấp I – II (mềm). Cách xúc hình chêm dùng cho đất có lực dính nhỏ, mặt bằng thi công rộng; hình răng cưa dùng cho đất sét, á sét tơi khô; còn xúc lớp mỏng đều hình thang dùng cho các loại đất dính khác nhau.",
    "sourceRef": "Chương 4 — Bài 7, Mục 7.1 & 7.2"
  },
  {
    "id": 26,
    "chapter": "ch4",
    "chapterLabel": "Chương 4: Công tác đào đất",
    "topic": "Máy cạp — Sơ đồ đào đất",
    "difficulty": "medium",
    "question": "Trong các sơ đồ di chuyển đào đất của máy cạp, sơ đồ nào đổi chiều vòng quay để bánh xe lâu bị hư hỏng và sơ đồ nào áp dụng cho công trình chạy dài có cự ly vận chuyển > 300 m nhằm giảm góc quay xe?",
    "options": [
      "Hình elip (bánh xe lâu hư) và hình con thoi (công trình chạy dài, > 300 m)",
      "Hình số tám (đổi chiều quay, bền bánh xe) và hình dích dắc (chạy dài, vận chuyển > 300 m)",
      "Hình con thoi (bánh xe lâu hư hỏng do đổi chiều) và hình elip (công trình chạy dài, cự ly > 300 m)",
      "Hình dích dắc (bánh xe lâu hư hỏng) và hình số tám (chạy dài, vận chuyển > 300 m)"
    ],
    "answer": 1,
    "explanation": "Theo Chương 4 (Bài 7, mục 7.3), sơ đồ hình số tám (2 lần xúc, 2 lần đổ) đổi chiều vòng quay nên bánh xe lâu hư hỏng hơn hình elip (quay 1 chiều); sơ đồ hình dích dắc dùng cho công trình chạy dài với cự ly vận chuyển > 300 m để giảm góc quay xe; còn hình con thoi áp dụng khi bóc lớp đất thực vật đem đổ nơi khác.",
    "sourceRef": "Chương 4 — Bài 7, Mục 7.3"
  },
  {
    "id": 27,
    "chapter": "ch5",
    "chapterLabel": "Chương 5: Đắp và đầm đất",
    "topic": "Xử lý bề mặt nền trước khi đắp",
    "difficulty": "easy",
    "question": "Trong quy trình thi công đắp và đầm đất, mục đích chính của việc làm sạch bề mặt kết hợp đánh sờm bề mặt hoặc cấu tạo giật cấp trước khi đắp đất là gì?",
    "options": [
      "Giảm độ ẩm tự nhiên của nền xuống dưới 8% trước khi rải lớp đất đắp đầu tiên",
      "Tăng chiều dày mỗi lớp đất đắp trên 1 m để rút ngắn tiến độ thi công toàn bộ nền",
      "Tạo bề mặt sạch, nhám hoặc giật cấp để khối đất đắp mới liên kết tốt với nền đất cũ",
      "Thay thế hoàn toàn công tác đầm thí nghiệm xác định số lượt đầm và độ ẩm tối ưu đất tại hiện trường"
    ],
    "answer": 2,
    "explanation": "Theo Mục 1.3 (Xử lý bề mặt), trước khi đắp đất phải làm sạch bề mặt, đánh sờm bề mặt hoặc cấu tạo giật cấp nhằm tạo bề mặt để khối đất đắp liên kết tốt với nền đất sẵn có.",
    "sourceRef": "Chương 5 — Bài 1, Mục 1.2 & 1.3"
  },
  {
    "id": 28,
    "chapter": "ch5",
    "chapterLabel": "Chương 5: Đắp và đầm đất",
    "topic": "Kỹ thuật đắp đất không đồng nhất",
    "difficulty": "medium",
    "question": "Khi đắp nền bằng các loại đất không đồng nhất, nguyên tắc bố trí các lớp đất nào sau đây đúng với kỹ thuật thi công đắp đất?",
    "options": [
      "Đất khó thoát nước dưới, dễ thoát nước trên; nếu ngược lại thì lớp thoát nước có H > H_md",
      "Đất dễ thoát nước dưới, khó thoát nước trên; lớp thoát nước dưới dày nhỏ hơn độ dày mao dẫn",
      "Trộn đều đất khó và dễ thoát nước rồi đắp một lần đến cao trình thiết kế mới đầm nén tổng thể nền đất",
      "Chỉ xen vài lớp đất không thoát nước mỏng khi toàn khối đắp dùng cát dễ thoát nước"
    ],
    "answer": 0,
    "explanation": "Theo Mục 1.6 (Kỹ thuật đắp đất), khi đất đắp không đồng nhất thì đất khó thoát nước đắp dưới, đất dễ thoát nước đắp trên; khi đắp một loại đất không thoát nước thì xen kẽ một vài lớp thoát nước mỏng; nếu buộc phải bố trí lớp thoát nước dưới lớp không thoát nước thì chiều dày lớp thoát nước phải lớn hơn độ dày mao dẫn (H > H_md).",
    "sourceRef": "Chương 5 — Bài 1, Mục 1.6"
  },
  {
    "id": 29,
    "chapter": "ch5",
    "chapterLabel": "Chương 5: Đắp và đầm đất",
    "topic": "Đầm thí nghiệm tại hiện trường",
    "difficulty": "easy",
    "question": "Công tác đầm thí nghiệm tại hiện trường trước khi đắp đầm đại trà được thực hiện nhằm mục đích nào sau đây?",
    "options": [
      "Xác định thành phần hóa học và hàm lượng hữu cơ của các mỏ đất đắp nền",
      "Đo trực tiếp cao trình mực nước ngầm và chiều dày tầng mao dẫn của nền tự nhiên",
      "Kiểm định sức chịu tải của móng cọc và xác định chiều cao rơi thích hợp của búa đóng cọc",
      "Hiệu chỉnh chiều dày lớp đất đầm theo máy đầm, xác định số lượt đầm và độ ẩm tối ưu"
    ],
    "answer": 3,
    "explanation": "Theo Mục 1.5 (Đầm thí nghiệm tại hiện trường), mục đích của đầm thí nghiệm là hiệu chỉnh chiều dày lớp đất đầm cho phù hợp với thiết bị đầm, xác định số lượt đầm cần thiết và độ ẩm tối ưu của đất.",
    "sourceRef": "Chương 5 — Bài 1, Mục 1.5"
  },
  {
    "id": 30,
    "chapter": "ch5",
    "chapterLabel": "Chương 5: Đắp và đầm đất",
    "topic": "Độ ẩm khống chế theo loại đất",
    "difficulty": "medium",
    "question": "Dựa trên bản chất ảnh hưởng của độ ẩm và bảng độ ẩm khống chế theo loại đất khi đầm nén, nhận định nào sau đây là chính xác?",
    "options": [
      "Cát có độ ẩm 18–25%, cao hơn sét (8–12%) vì hạt cát rời cần nhiều nước tăng ma sát",
      "Cát: 8 – 12%; sét: 18 – 25%; đất quá ướt thì lực đầm tác dụng lên nước nên khó đạt độ chặt",
      "Đất càng khô ma sát hạt càng giảm nên càng dễ đầm chặt, không cần khống chế cận dưới",
      "Ở độ ẩm khống chế, đất sét có khối lượng thể tích (1,85–1,95) cao hơn đất cát pha (1,55–1,75)"
    ],
    "answer": 1,
    "explanation": "Theo Mục 2.1, khi đất khô ma sát hạt đất lớn gây tốn công đầm, còn khi đất ướt lực đầm tác dụng lên nước thay vì trực tiếp lên hạt đất nên khó đạt độ chặt. Bảng độ ẩm khống chế ghi rõ: cát 8 – 12% (khối lượng thể tích lớn nhất 1,75 – 1,95), đất cát pha 9 – 15% (1,85 – 1,95) và sét 18 – 25% (1,55 – 1,75).",
    "sourceRef": "Chương 5 — Bài 2, Mục 2.1"
  },
  {
    "id": 31,
    "chapter": "ch5",
    "chapterLabel": "Chương 5: Đắp và đầm đất",
    "topic": "Kỹ thuật đầm đất thủ công",
    "difficulty": "medium",
    "question": "Khi đầm đất thủ công bằng đầm gỗ loại 4 người đầm (trọng lượng 60 – 70 kg) và xử lý các vị trí góc, chật hẹp bằng đầm gang (trọng lượng 5 – 8 kg), cặp thông số chiều dày lớp đất đầm và chiều cao nâng đầm nào sau đây đúng?",
    "options": [
      "Đầm gỗ 60–70 kg lớp 25 cm, đầm gang 5–8 kg lớp 15 cm; nâng cao 50–60 cm thả rơi tự do",
      "Đầm gỗ 60–70 kg lớp 15 cm, đầm gang 5–8 kg lớp 5 cm; nâng cao 15–20 cm thả rơi",
      "Đầm gỗ dày 20 cm, đầm gang dày 10 cm; nâng cao 30 – 40 cm thả rơi tự do và đầm không bỏ sót",
      "Đầm gỗ 60–70 kg lớp 30 cm, đầm gang 5–8 kg lớp 20 cm; nâng cao 60–70 cm để tăng lực nện xuống đất"
    ],
    "answer": 2,
    "explanation": "Theo Mục 2.2 (Kỹ thuật đầm đất thủ công): đầm gang nặng 5 – 8 kg (1 người đầm cho vị trí góc, chật hẹp) thuộc nhóm 5 ÷ 10 kg tương ứng chiều dày lớp đầm 10 cm; đầm gỗ 4 người nặng 60 – 70 kg tương ứng chiều dày lớp đầm 20 cm; thao tác nâng đầm cao 30 – 40 cm thả rơi tự do và đầm nhiều lượt không bỏ sót.",
    "sourceRef": "Chương 5 — Bài 2, Mục 2.2"
  },
  {
    "id": 32,
    "chapter": "ch5",
    "chapterLabel": "Chương 5: Đắp và đầm đất",
    "topic": "Đầm rung (đầm chấn động)",
    "difficulty": "easy",
    "question": "Cơ chế làm việc và phạm vi áp dụng đặc trưng của đầm rung (đầm chấn động) trong thi công đầm đất cơ giới là gì?",
    "options": [
      "Động cơ lệch tâm rung hạt cát lấp lỗ rỗng; hợp đất rời/ẩm cao, đầm rung mặt dày 0,3÷1,5 m",
      "Quả lăn rỗng chứa nước/cát nén tĩnh; chỉ hợp đất sét ẩm dưới 10%, lớp dày 10÷20 cm",
      "Dùng cần trục nâng quả nặng thép hoặc bê tông lên cao 3–5 m thả rơi; hợp đất sét nặng dày 0,6–0,8 m",
      "Bánh lốp bơm hơi chạy lặp 5–8 lượt; hợp riêng đất dính khô, không tưới nước"
    ],
    "answer": 0,
    "explanation": "Theo Mục 2.3 (Đầm rung - đầm chấn động), thiết bị dùng động cơ lệch tâm tạo lực chấn động làm hạt cát di chuyển lấp đầy lỗ rỗng, rất thích hợp đầm đất rời hoặc đất rời có độ ẩm cao (cần tưới nước cho đất rời khi dùng đầm rung). Đầm rung mặt cho cát có chiều dày đầm 0,3 ÷ 1,5 m và sỏi cuội có thể đạt 1 ÷ 1,2 m.",
    "sourceRef": "Chương 5 — Bài 2, Mục 2.3"
  },
  {
    "id": 33,
    "chapter": "ch5",
    "chapterLabel": "Chương 5: Đắp và đầm đất",
    "topic": "Thông số các loại máy đầm cơ giới",
    "difficulty": "medium",
    "question": "Khi so sánh các loại máy đầm đất cơ giới (đầm lăn nhẵn mặt, đầm chân cừu, đầm chày và đầm bánh hơi), phát biểu nào sau đây đúng với thông số trong bài giảng?",
    "options": [
      "Đầm lăn nhẵn mặt Q = 15÷20 tấn chỉ đầm dày 10÷20 cm và không đổi được tải quả lăn",
      "Đầm bánh hơi đầm được cả đất dính và rời, dày 25 – 50 cm, 4 – 6 lượt (rời), 5 – 8 lượt (dính)",
      "Đầm chày (đầm nện) nâng quả nặng Q = 1,5–4 tấn cao 0,5–1 m đầm đất dính dày tới 1,5–2,0 m",
      "Đầm lăn có vấu (chân cừu) tạo áp suất tiếp xúc lên mặt đất nhỏ hơn đầm lăn nhẵn mặt cùng trọng lượng"
    ],
    "answer": 1,
    "explanation": "Theo Mục 2.3: đầm bánh hơi đầm được cả đất dính và đất rời, chiều sâu lớp đầm 25 – 50 cm, số lượt đầm 4 – 6 lượt (đất rời) và 5 – 8 lượt (đất dính). Các phương án khác sai vì: đầm lăn nhẵn mặt chứa cát/nước để tăng giảm tải trọng và loại Q = 15 ÷ 20 tấn đầm lớp 25 ÷ 35 cm; đầm chày nâng cao 3 – 5 m đầm đất dính dày 0,6 – 0,8 m (cát 0,8 – 1 m); đầm chân cừu tạo áp suất cao hơn đầm nhẵn mặt.",
    "sourceRef": "Chương 5 — Bài 2, Mục 2.3"
  },
  {
    "id": 34,
    "chapter": "ch5",
    "chapterLabel": "Chương 5: Đắp và đầm đất",
    "topic": "Sơ đồ và nguyên tắc kỹ thuật đầm cơ giới",
    "difficulty": "hard",
    "question": "Một nhà thầu sử dụng đầm lăn tự hành để thi công đầm nền đất đắp trên mặt bằng rộng. Phương án tổ chức thi công nào sau đây tuân thủ đúng các nguyên tắc kỹ thuật đầm đất cơ giới?",
    "options": [
      "Sơ đồ quay tròn, đầm giữa ra biên, đè vệt 5÷10 cm, bố trí đường đầm dài tăng năng suất",
      "Sơ đồ tiến lùi, lượt đầu chạy tốc độ lớn nhất, không chồng vệt và giảm dần tải trọng ở các lượt sau",
      "Quay tròn, duy trì ứng suất đầm vượt cường độ chịu tải của đất ngay lượt đầu",
      "Tiến lùi, đầm biên vào giữa, đè vệt 15÷25 cm, đầu/cuối chậm, tăng tải dần, đường không quá dài"
    ],
    "answer": 3,
    "explanation": "Theo Mục 2.3: đầm lăn tự hành áp dụng sơ đồ tiến lùi (sơ đồ quay tròn dùng cho đầm lăn máy kéo), đầm từ hai phía vào giữa thành từng dải; đường lu sau đè lên đường lu trước 15 ÷ 25 cm; tải trọng đầm tăng từ từ sao cho ứng suất đầm nhỏ hơn cường độ chịu tải lớn nhất của đất; lượt đầu và lượt cuối đầm tốc độ chậm; không để đường đầm quá dài vì đất dễ bị khô, phải tăng số lượt đầm hoặc tưới nước.",
    "sourceRef": "Chương 5 — Bài 2, Mục 2.3"
  },
  {
    "id": 35,
    "chapter": "ch5",
    "chapterLabel": "Chương 5: Đắp và đầm đất",
    "topic": "Kiểm tra độ chặt bằng dao đai (TCVN 4447:2012)",
    "difficulty": "hard",
    "question": "Kiểm tra chất lượng một lớp đất đắp theo TCVN 4447:2012 bằng dao đai có thể tích V = 1000 cm³, khối lượng mẫu đất ẩm cân được q_ẩm = 1980 g, sau khi sấy khô hoàn toàn cân được q_khô = 1650 g. Biết dung trọng khô lớn nhất thí nghiệm γ_kmax = 1,80 g/cm³. Giá trị độ ẩm W, dung trọng khô thực tế γ_khô, hệ số đầm chặt K và kết luận nào sau đây chính xác?",
    "options": [
      "W = 16,7%; γ_khô = 1,65 g/cm³; K ≈ 0,92 — đạt yêu cầu nghiệm thu vì độ ẩm nằm trong vùng khống chế",
      "W = 20,0%; γ_khô = 1,65 g/cm³; K ≈ 0,92 < 0,95 — chưa đạt yêu cầu đầm chặt, cần tăng số lần đầm",
      "W = 20,0%; γ_khô = 1,98 g/cm³; K = 1,10 ≥ 0,95 — đạt yêu cầu đầm chặt và cho phép đắp lớp tiếp theo",
      "W = 16,7%; γ_khô = 1,98 g/cm³; K = 1,10 ≥ 0,95 — đất bị đầm quá chặt, cần xới tơi đầm lại"
    ],
    "answer": 1,
    "explanation": "Áp dụng các công thức ở Mục 2.4 (TCVN 4447:2012): γ_khô = q_khô / V = 1650 / 1000 = 1,65 g/cm³; W = (q_ẩm - q_khô) / q_khô = (1980 - 1650) / 1650 = 330 / 1650 = 0,20 = 20,0%; K = γ_ktt / γ_kmax = 1,65 / 1,80 ≈ 0,92. Do yêu cầu nghiệm thu là K ≥ 0,95 nên lớp đất chưa đạt độ chặt và phải tăng số lần đầm.",
    "sourceRef": "Chương 5 — Bài 2, Mục 2.4 (TCVN 4447:2012)"
  },
  {
    "id": 36,
    "chapter": "ch5",
    "chapterLabel": "Chương 5: Đắp và đầm đất",
    "topic": "Tần suất lấy mẫu nghiệm thu và điều chỉnh độ ẩm",
    "difficulty": "hard",
    "question": "Khi thi công đắp nền đất sét có tổng khối lượng 1200 m³, trời mưa làm đất bị ướt vượt mức độ ẩm khống chế (18 – 25%). Biện pháp xử lý hiện trường và kế hoạch lấy mẫu dao đai kiểm tra chất lượng nào sau đây đúng với quy định trong bài giảng?",
    "options": [
      "Xới làm khô về độ ẩm 18–25%; lấy mẫu mỗi 300–400 m³ (3–4 mẫu) bằng dao đai ~1000 cm³",
      "Tăng tốc máy đầm ngay khi đất ướt; lấy 1 mẫu dao đai 100 cm³ cho cả 1200 m³",
      "Rải lớp đất sét dày 50 cm lên trên rồi đầm rung mặt; lấy mẫu mỗi 1000 m³ bằng dao đai 300–400 cm³",
      "Tưới bão hòa rồi dùng đầm lăn nhẵn mặt đầm nhanh; đo độ chối thay cho dao đai"
    ],
    "answer": 0,
    "explanation": "Theo Mục 2.1 & 2.2, đất ướt không thể đầm đạt độ chặt (lực đầm tác dụng lên nước) nên phải xử lý bằng cách xới lên làm khô để đưa về độ ẩm khống chế của đất sét (18 – 25%). Theo Mục 2.4 (TCVN 4447:2012), sau khi đầm 300 – 400 m³ đất phải lấy mẫu bằng dao đai có thể tích khoảng 1000 cm³, với 1200 m³ tương ứng 3 – 4 mẫu kiểm tra.",
    "sourceRef": "Chương 5 — Bài 2, Mục 2.1, 2.2 & 2.4 (TCVN 4447:2012)"
  },
  {
    "id": 37,
    "chapter": "ch6",
    "chapterLabel": "Chương 6: Đóng cọc và ván cừ",
    "topic": "Phân loại cọc: Cọc tre và cọc gỗ",
    "difficulty": "easy",
    "question": "Khi sử dụng cọc tre để gia cố nền trong điều kiện đất ẩm ướt, mực nước ngầm cao và ít thay đổi, yêu cầu kích thước và gia công đầu cọc nào sau đây đúng với tài liệu bài giảng?",
    "options": [
      "Tre non đã phơi khô, dài 4 – 6 m, đường kính dưới 50 mm; đầu trên và đầu dưới đều cưa sát mấu tre, không cần vát nhọn mũi",
      "Tre già còn tươi, dài 8 – 12 m, đường kính 200 – 300 mm; mũi cọc bọc thép hình nón và đầu cọc bịt đai thép chống dập nát khi đóng",
      "Tre già đã sấy khô, dài 1 – 1,5 m, đường kính trên 40 mm; đầu trên cách mấu 200 mm, đầu dưới vát nhọn cách mấu 50 mm",
      "Tre già, thân tươi, thẳng, dài 2 – 3 m, đường kính > 60 mm; đầu trên cách mấu 50 mm, đầu dưới vát nhọn cách mấu 200 mm"
    ],
    "answer": 3,
    "explanation": "Theo Bài 1 — Mục 1.1, cọc tre dùng gia cố nền ở vùng đất ẩm ướt, mực nước ngầm cao và ít thay đổi phải là tre già, thân tươi, thẳng, chiều dài L = 2 – 3 m, đường kính D > 60 mm; đầu trên cách mấu 50 mm, đầu dưới vát nhọn cưa cách mấu 200 mm (còn L = 8 – 12 m, D = 20 – 30 cm, mũi bọc thép và đầu bịt đai thép là thông số của cọc gỗ).",
    "sourceRef": "Chương 6 — Bài 1, Mục 1.1"
  },
  {
    "id": 38,
    "chapter": "ch6",
    "chapterLabel": "Chương 6: Đóng cọc và ván cừ",
    "topic": "Phân loại ván cừ theo vật liệu",
    "difficulty": "easy",
    "question": "So với các loại ván cừ khác, ván cừ bê tông có đặc điểm ưu, nhược điểm và phạm vi áp dụng đặc trưng nào sau đây?",
    "options": [
      "Dễ nhổ lên tái sử dụng nhiều lần, chịu uốn và chống va đập rất tốt, thích hợp làm tường chắn tạm thời cho hố đào nhỏ và nông",
      "Chống ăn mòn tốt nhưng dài hạn chế, khó nối, chịu uốn và chống va đập thấp, khó dùng lại; hợp cảng, kè ven bờ, ván giữ lại",
      "Có chiều dày tiêu chuẩn 8 ÷ 15 mm, chiều dài 12 ÷ 25 m, chế tạo dạng phẳng, khum, lac-sen hoặc hình chữ I, liên kết bằng khóa thép",
      "Phải ngâm nước từ 24 giờ trở lên trước khi đóng nếu bảo quản khô, liên kết các tấm bằng mộng vuông hoặc mộng én cùng khung định vị"
    ],
    "answer": 1,
    "explanation": "Theo Bài 1 — Mục 1.1, ván cừ bê tông có ưu điểm chống ăn mòn, nhưng nhược điểm là chiều dài hạn chế, khó nối, tính chịu uốn và chống va đập thấp, khó sử dụng lại; thường áp dụng cho công trình cảng, kè ven bờ và các tường ván giữ lại.",
    "sourceRef": "Chương 6 — Bài 1, Mục 1.1"
  },
  {
    "id": 39,
    "chapter": "ch6",
    "chapterLabel": "Chương 6: Đóng cọc và ván cừ",
    "topic": "Thiết bị búa đóng cọc và ứng dụng",
    "difficulty": "medium",
    "question": "Loại búa đóng cọc nào đạt năng suất 200 – 300 nhát/phút và được sử dụng để khắc phục hiện tượng cọc đóng trước bị trương nổi lên khi đóng cọc gần nhau trong đất dính?",
    "options": [
      "Búa treo thả rơi tự do (Q = 500 – 2000 kg, chiều cao nâng 2,5 – 4 m)",
      "Búa hơi đơn động (Q = 1,5 – 8 tấn, chiều cao nâng 0,9 – 1,5 m, năng suất 25 – 30 nhát/phút)",
      "Búa hơi song động (Q = 0,2 – 2,2 tấn, chiều cao nâng 2,5 – 4,0 m)",
      "Búa diezen (Q = 0,6 – 1,2 tấn, chiều cao nâng 0,6 – 1,8 m, năng suất 35 – 100 nhát/phút)"
    ],
    "answer": 2,
    "explanation": "Theo Bài 2 (Thiết bị & máy đóng cọc), búa hơi song động có Q = 0,2 – 2,2 tấn, chiều cao nâng H = 2,5 – 4,0 m và năng suất cao nhất đạt 200 – 300 nhát/phút. Theo Mục 3.6, dùng búa hơi song động có tần số lớn là biện pháp khắc phục sự cố cọc đóng trước bị trương nổi khi đóng cọc gần nhau trong đất dính.",
    "sourceRef": "Chương 6 — Bài 2 & Bài 3, Mục 3.6"
  },
  {
    "id": 40,
    "chapter": "ch6",
    "chapterLabel": "Chương 6: Đóng cọc và ván cừ",
    "topic": "Bài toán lựa chọn búa đóng cọc",
    "difficulty": "hard",
    "question": "Để đóng cọc BTCT có sức chịu tải P = 80.000 kg và trọng lượng cọc (kể cả mũ và đệm) q = 4.500 kg, nhà thầu dự kiến chọn búa diezen kiểu ống có trọng lượng phần chày Q_chày = 1.800 kg, chiều cao rơi h = 1,5 m và trọng lượng tổng búa Q_tổng = 3.500 kg. Biết trị số hệ số thích dụng K tra bảng cho cọc BTCT với búa diezen kiểu ống là 6, kết quả kiểm tra nào sau đây đúng theo bài giảng?",
    "options": [
      "E = 2.430 > En = 2.000 kgm (đạt năng lượng), nhưng K = 4,0 < 6 nên búa thiếu nặng, dễ vỡ cọc và cọc không xuống, cần chọn búa nặng hơn",
      "E = 1.080 < En = 2.000 kgm (chưa đạt năng lượng) và K = 4,0 < 6 nên chỉ cần tăng chiều cao rơi búa lên gấp đôi mà không phải đổi sang búa khác",
      "E = 2.700 > En = 2.000 kgm và K = 4,0 < 6 nên búa quá nặng so với yêu cầu, làm cọc xuống quá nhanh và khó kiểm soát cao trình mũi cọc thiết kế",
      "E = 2.430 > En = 2.000 kgm và K = 6,25 > 6 nên búa đã thỏa mãn đầy đủ mọi điều kiện kỹ thuật để đưa vào thi công đại trà ngay tại công trường"
    ],
    "answer": 0,
    "explanation": "Theo Bài 3 — Mục 3.1: năng lượng tối thiểu En = 0,025 × P = 0,025 × 80.000 = 2.000 kgm; năng lượng tính toán của búa diezen kiểu ống E = 0,9 × Q_chày × h = 0,9 × 1.800 × 1,5 = 2.430 kgm > En (đạt). Tuy nhiên, hệ số thích dụng K = (Q_tổng + q) / En = (3.500 + 4.500) / 2.000 = 4,0 < 6. Theo bài giảng, khi K nhỏ hơn trị số bảng thì búa không đủ nặng khiến cọc không xuống và bị vỡ khi đóng, phải chọn búa có trọng lượng lớn hơn.",
    "sourceRef": "Chương 6 — Bài 3, Mục 3.1 (TCXDVN 286:2003)"
  },
  {
    "id": 41,
    "chapter": "ch6",
    "chapterLabel": "Chương 6: Đóng cọc và ván cừ",
    "topic": "Chọn chiều cao giá búa đóng cọc",
    "difficulty": "medium",
    "question": "Khi đóng một đoạn cọc BTCT có chiều dài l = 10 m bằng búa có chiều cao h = 3,2 m, chiều cao nâng búa d = 1,8 m và đoạn đầu giá treo các thiết bị cẩu búa, cọc (ròng rọc, móc cẩu...) z = 1,5 m, chiều cao H của giá búa đóng cọc tính theo công thức bài giảng bằng bao nhiêu?",
    "options": [
      "H = 13,2 m (chỉ cộng chiều dài cọc l và chiều cao búa h)",
      "H = 15,0 m (chỉ cộng chiều dài cọc l, chiều cao búa h và chiều cao nâng búa d)",
      "H = 16,5 m (tính theo công thức H = l + h + d + z)",
      "H = 18,3 m (tính theo công thức H = l + h + 2d + z để dự phòng độ nẩy búa)"
    ],
    "answer": 2,
    "explanation": "Theo Bài 3 — Mục 3.2 (Chọn giá búa), chiều cao H của giá búa được xác định bằng công thức H = l + h + d + z = 10 + 3,2 + 1,8 + 1,5 = 16,5 m.",
    "sourceRef": "Chương 6 — Bài 3, Mục 3.2"
  },
  {
    "id": 42,
    "chapter": "ch6",
    "chapterLabel": "Chương 6: Đóng cọc và ván cừ",
    "topic": "Định nghĩa độ chối của cọc",
    "difficulty": "easy",
    "question": "Trong kỹ thuật đóng cọc bê tông cốt thép, đại lượng \"độ chối\" dùng để kiểm tra khi kết thúc đóng cọc được định nghĩa là gì?",
    "options": [
      "Tổng chiều sâu mũi cọc hạ xuống đất tính từ mặt đất tự nhiên đến cao trình thiết kế",
      "Độ lệch lớn nhất cho phép giữa tim cọc sau khi đóng so với tim cọc định vị ban đầu",
      "Tỷ số giữa năng lượng tính toán của búa đóng và sức chịu tải thiết kế của một cọc",
      "Độ lún của cọc do một nhát búa đóng hoặc một phút làm việc của búa rung"
    ],
    "answer": 3,
    "explanation": "Theo Bài 3 — Mục 3.5 (Kỹ thuật đóng cọc), trong quá trình đóng cọc phải đo độ lún theo từng đợt để kiểm tra độ chối, trong đó độ chối là độ lún của cọc dưới tác động của một nhát búa đóng hoặc 1 phút làm việc của búa rung.",
    "sourceRef": "Chương 6 — Bài 3, Mục 3.5 (TCXDVN 286:2003)"
  },
  {
    "id": 43,
    "chapter": "ch6",
    "chapterLabel": "Chương 6: Đóng cọc và ván cừ",
    "topic": "Sơ đồ trình tự đóng cọc",
    "difficulty": "medium",
    "question": "Về các sơ đồ trình tự đóng cọc BTCT trong thi công nền móng, nhận định nào sau đây đúng với phạm vi áp dụng và hướng đóng trong bài giảng?",
    "options": [
      "Khóm cọc dùng cho móng băng chịu tải; ruộng cọc dùng cho móng trụ cầu và bắt buộc đóng tuần tự từ chu vi ngoài tiến vào tâm đài",
      "Cọc chạy dài cho móng băng; khóm cọc (móng độc lập, trụ cầu) và ruộng cọc (móng bè, gia cố nền) đều đóng từ giữa ra xung quanh",
      "Cọc chạy dài dùng cho móng bè; khóm cọc dùng cho móng băng và luôn đóng đồng thời từ hai đầu biên ngoài tiến vào vị trí trung tâm",
      "Ruộng cọc dùng cho móng đơn độc lập; khóm cọc dùng cho gia cố nền rộng và bắt buộc đóng tuần tự từ mép ngoài vào chính giữa tâm đài"
    ],
    "answer": 1,
    "explanation": "Theo Bài 3 — Mục 3.5 (Sơ đồ đóng cọc): sơ đồ cọc chạy dài áp dụng cho cọc dưới móng băng; sơ đồ khóm cọc áp dụng cho cọc dưới móng độc lập hoặc móng trụ cầu (đóng từ cọc giữa ra xung quanh); sơ đồ ruộng cọc áp dụng cho cọc dưới móng bè hoặc gia cố nền (đóng từ giữa ra).",
    "sourceRef": "Chương 6 — Bài 3, Mục 3.5"
  },
  {
    "id": 44,
    "chapter": "ch6",
    "chapterLabel": "Chương 6: Đóng cọc và ván cừ",
    "topic": "Xử lý sự cố độ chối giả",
    "difficulty": "hard",
    "question": "Khi đang đóng cọc BTCT với tốc độ nhanh trong nền đất bị lèn ép chặt, kỹ sư nhận thấy độ chối đo được đã đạt hoặc nhỏ hơn độ chối thiết kế mặc dù mũi cọc vẫn chưa xuống tới cao trình thiết kế (búa đóng không bị nẩy lên bất thường). Đây là sự cố gì và cần xử lý như thế nào?",
    "options": [
      "Sự cố độ chối giả do đất bị lèn ép quá chặt và tốc độ đóng nhanh; biện pháp khắc phục là tạm dừng đóng cọc",
      "Sự cố cọc gặp vật cản cứng; biện pháp khắc phục là tiếp tục tăng chiều cao rơi búa tối đa để đập vỡ vật cản dưới mũi cọc",
      "Sự cố cọc bị lệch khỏi vị trí thiết kế; biện pháp khắc phục là uốn, néo cọc về đúng tim rồi tăng tốc độ đóng tiếp",
      "Cọc đã đạt sức chịu tải thiết kế sớm hơn dự kiến; tiến hành cắt đầu cọc ngay và nghiệm thu hoàn thành cọc"
    ],
    "answer": 0,
    "explanation": "Theo bảng Mục 3.6 (Sự cố thường gặp & xử lý), hiện tượng độ chối đạt hoặc nhỏ hơn độ chối thiết kế khi chưa tới cao trình thiết kế là độ chối giả, nguyên nhân do đất bị lèn ép quá chặt và tốc độ đóng nhanh; biện pháp khắc phục là tạm dừng đóng cọc.",
    "sourceRef": "Chương 6 — Bài 3, Mục 3.6 (TCXDVN 286:2003)"
  },
  {
    "id": 45,
    "chapter": "ch6",
    "chapterLabel": "Chương 6: Đóng cọc và ván cừ",
    "topic": "Xử lý sự cố vỡ đầu cọc",
    "difficulty": "medium",
    "question": "Khi đóng cọc BTCT xuất hiện sự cố vỡ đầu cọc, nguyên nhân và nhóm biện pháp khắc phục nào sau đây đúng với bảng tổng hợp sự cố trong bài giảng?",
    "options": [
      "Các cọc bố trí quá gần nhau trong nền đất dính bão hòa; khắc phục bằng cách chuyển sang dùng búa hơi song động có tần số lớn",
      "Đất xung quanh bị lèn ép quá chặt khi đóng tốc độ nhanh; khắc phục bằng cách tạm dừng chờ đất hồi phục độ bền rồi mới đóng tiếp",
      "Búa quá nhỏ so với sức chịu tải cọc hoặc chiều cao rơi búa chưa hợp lý; chọn lại búa, đổi chiều cao rơi và thay đệm đầu cọc",
      "Mũi cọc gặp vật cản cứng làm búa đóng bị nẩy lên liên tục; khắc phục bằng cách uốn, néo thân cọc về vị trí thiết kế rồi đóng tiếp"
    ],
    "answer": 2,
    "explanation": "Theo Mục 3.6 (và Mục 3.1), nguyên nhân gây vỡ đầu cọc là do búa quá nhỏ so với sức chịu tải của cọc hoặc chiều cao rơi búa không hợp lý; biện pháp khắc phục gồm chọn lại búa, thay đổi chiều cao rơi búa và thay đệm đầu cọc.",
    "sourceRef": "Chương 6 — Bài 3, Mục 3.1 & 3.6"
  },
  {
    "id": 46,
    "chapter": "ch6",
    "chapterLabel": "Chương 6: Đóng cọc và ván cừ",
    "topic": "Kỹ thuật đóng ván cừ gỗ",
    "difficulty": "medium",
    "question": "Yêu cầu vật liệu và cấu tạo kỹ thuật nào sau đây đúng khi thi công tường ván cừ gỗ cho hố móng nông, công trình nhỏ có áp lực đất yếu?",
    "options": [
      "Bắt buộc dùng gỗ sấy khô kiệt để chống trương nở; dày tối thiểu 30 mm, rộng 200–300 mm, ghép đối đầu và không cần bố trí khung định vị",
      "Chỉ dùng gỗ khô không ngâm nước; liên kết các tấm ván bằng hàn bản mã thép dày và hạ cừ bằng máy ép thủy lực công suất 600–800 tấn",
      "Dùng gỗ tươi dày 8÷15 mm, chiều dài tiêu chuẩn 12÷25 m; cố định ván cừ bằng các khung thép hàn sẵn, không dùng cọc trụ và bulông",
      "Gỗ tươi (gỗ khô ngâm nước ≥ 24 giờ), dày ≥ 70 mm, rộng 100–150 mm; ghép mộng vuông hoặc mộng én, khung định vị 1 hoặc 2 cọc trụ"
    ],
    "answer": 3,
    "explanation": "Theo Bài 1 — Mục 1.1 và Bài 4 — Mục 4.1, ván cừ gỗ dùng cho công trình nhỏ, hố móng nông, áp lực đất yếu; dùng gỗ tươi (gỗ khô phải ngâm nước từ 24h trở lên), dày tối thiểu 70 mm, rộng 100 – 150 mm, có 2 loại mộng ghép là mộng vuông và mộng én; khi đóng sử dụng khung định vị loại 1 cọc trụ hoặc 2 cọc trụ gồm nẹp ngang, cọc trụ và bulông liên kết.",
    "sourceRef": "Chương 6 — Bài 1, Mục 1.1 & Bài 4, Mục 4.1"
  },
  {
    "id": 47,
    "chapter": "ch6",
    "chapterLabel": "Chương 6: Đóng cọc và ván cừ",
    "topic": "Kỹ thuật đóng ván cừ thép và hỗ trợ hạ cọc",
    "difficulty": "hard",
    "question": "Khi thi công đóng tường ván cừ thép (dày 8 ÷ 15 mm, dài 12 ÷ 25 m; dạng phẳng, khum, lac-sen hoặc chữ I), thao tác kỹ thuật gia công đầu cừ, lựa chọn thiết bị hạ cừ và phương pháp hỗ trợ đóng cọc nào sau đây đúng theo tài liệu?",
    "options": [
      "Cắt vát đầu dưới ván cừ thép về phía ngoài giống hệt ván cừ gỗ; hạ cừ bằng búa treo thả rơi tự do và hỗ trợ làm chặt đất nền xung quanh bằng đầm lăn chân cừu",
      "Kiểm tra mép, đánh dấu vị trí và thứ tự; cắt vát đầu dưới về phía trong (ngược cừ gỗ); hạ bằng búa rung/máy ép thủy lực; hỗ trợ khoan dẫn, xói nước",
      "Không cắt vát đầu dưới ván cừ thép để tránh xoắn khóa cừ; chỉ hạ bằng búa diezen kiểu cần công suất lớn và hỗ trợ bằng đầm rung mặt quanh chu vi hố đào móng",
      "Cắt vát đầu dưới ván cừ thép về phía trong giống như ván cừ gỗ; đóng các tấm cừ theo thứ tự ngẫu nhiên không cần đánh dấu trước và hỗ trợ bằng thí nghiệm động PDA"
    ],
    "answer": 1,
    "explanation": "Theo Bài 4 — Mục 4.2, khi đóng ván cừ thép phải dùng búa rung hoặc máy ép thủy lực, kiểm tra mép ván cừ, đánh dấu vị trí và thứ tự các tấm cừ, cắt vát đầu dưới ván cừ thép về phía trong (ngược lại với ván cừ gỗ) và đóng theo đúng thứ tự, chiều vát. Theo Mục 4.5, hai phương pháp hỗ trợ đóng cọc là khoan dẫn và xói nước.",
    "sourceRef": "Chương 6 — Bài 1, Mục 1.1 & Bài 4, Mục 4.2, 4.5"
  },
  {
    "id": 48,
    "chapter": "ch6",
    "chapterLabel": "Chương 6: Đóng cọc và ván cừ",
    "topic": "Kiểm tra sức chịu tải của cọc",
    "difficulty": "medium",
    "question": "Trong công tác kiểm tra nghiệm thu sức chịu tải của cọc, phát biểu nào sau đây phân biệt đúng nguyên lý của thí nghiệm PDA so với thí nghiệm nén tĩnh cọc và thí nghiệm Osterberg?",
    "options": [
      "Thí nghiệm PDA sử dụng hệ thống các cục bê tông xếp làm đối trọng trên mặt đất kết hợp hệ kích thủy lực nén lên đầu cọc để đo chuyển vị tĩnh tương ứng theo từng cấp tải",
      "Thí nghiệm nén tĩnh cọc dựa trên lý thuyết truyền sóng ứng suất trong thanh đàn hồi, thu năng lượng búa đập về máy tính xử lý trực tiếp mà không cần lắp đặt hệ đối trọng",
      "PDA theo truyền sóng ứng suất thanh đàn hồi (thu năng lượng búa về máy tính tính kháng bên, mũi), khác nén tĩnh (đối trọng bê tông, kích thủy lực) và Osterberg",
      "Thí nghiệm Osterberg chỉ kiểm tra được sức chịu tải tổng của các loại cọc đường kính nhỏ dưới 50 tấn và hoàn toàn không tách riêng được ma sát bên với sức kháng mũi cọc"
    ],
    "answer": 2,
    "explanation": "Theo Bài 4 — Mục 4.3: (1) Thí nghiệm nén tĩnh dùng hệ thống cục bê tông làm đối trọng và hệ kích thủy lực tác dụng lên đầu cọc để xác định chuyển vị, biến dạng, tải trọng; (2) Thí nghiệm Osterberg (Loadtest) có thể thí nghiệm cọc lớn tới D3000, SCT đến 27.900 tấn và xác định được cả ma sát bên lẫn kháng mũi; (3) Thí nghiệm PDA dựa trên lý thuyết truyền sóng ứng suất trong thanh đàn hồi, năng lượng do búa tạo ra trên cọc truyền về máy tính xử lý cho biết sức kháng bên và sức chống mũi cọc.",
    "sourceRef": "Chương 6 — Bài 4, Mục 4.3"
  },
  {
    "id": 49,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Độ sụt (tính lưu động) của hỗn hợp bê tông",
    "difficulty": "easy",
    "question": "Theo bài giảng Kỹ thuật Thi công 1, yêu cầu về độ sụt (SN) của hỗn hợp bê tông dùng cho thi công đổ bơm và thi công cọc khoan nhồi lần lượt là bao nhiêu?",
    "options": [
      "Đổ bơm: SN = 6 (±2) cm; cọc khoan nhồi: SN = 14 (±2) cm",
      "Đổ bơm: SN = 10 (±2) cm; cọc khoan nhồi: SN = 18 (±2) cm",
      "Đổ bơm: SN = 14 (±2) cm; cọc khoan nhồi: SN = 22 (±2) cm",
      "Đổ bơm: SN = 8 (±2) cm; cọc khoan nhồi: SN = 12 (±2) cm"
    ],
    "answer": 1,
    "explanation": "Trong bài giảng, tính lưu động (độ sụt SN) của hỗn hợp bê tông được phân biệt theo phương pháp thi công: đổ bê tông thông thường SN = 6 (±2) cm, đổ bơm SN = 10 (±2) cm và cọc khoan nhồi SN = 18 (±2) cm.",
    "sourceRef": "Chương 7 — Mục 1: Khái niệm bê tông (Slide 4)"
  },
  {
    "id": 50,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Yêu cầu kinh tế và số lần luân chuyển ván khuôn",
    "difficulty": "easy",
    "question": "Theo yêu cầu về kinh tế đối với hệ ván khuôn, số lần tái sử dụng điển hình của ván khuôn gỗ và ván khuôn kim loại nằm trong khoảng nào?",
    "options": [
      "Ván khuôn gỗ: 5 ÷ 7 lần; ván khuôn kim loại: 50 ÷ 200 lần",
      "Ván khuôn gỗ: 2 ÷ 3 lần; ván khuôn kim loại: 20 ÷ 40 lần",
      "Ván khuôn gỗ: 10 ÷ 15 lần; ván khuôn kim loại: 30 ÷ 80 lần",
      "Ván khuôn gỗ: 15 ÷ 20 lần; ván khuôn kim loại: 250 ÷ 500 lần"
    ],
    "answer": 0,
    "explanation": "Để hạ giá thành công tác ván khuôn, hệ ván khuôn cần sử dụng được nhiều lần: ván khuôn gỗ luân chuyển được 5 ÷ 7 lần, còn ván khuôn kim loại sử dụng được 50 ÷ 200 lần.",
    "sourceRef": "Chương 8 — Bài 1, Mục 3: Yêu cầu kỹ thuật của hệ ván khuôn (Slide 14)"
  },
  {
    "id": 51,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Phân loại ván khuôn theo kỹ thuật tháo lắp",
    "difficulty": "easy",
    "question": "Loại ván khuôn nào không tháo rời từng bộ phận sau mỗi chu kỳ thi công mà giữ nguyên để di chuyển sang vị trí tiếp theo theo phương ngang?",
    "options": [
      "Ván khuôn cố định bằng gỗ ván có chiều dày 2,5 – 4,0 cm",
      "Ván khuôn định hình luân chuyển chế tạo từ thép hoặc nhôm",
      "Ván khuôn tuynel thuộc nhóm ván khuôn di động",
      "Ván khuôn gạch dùng trong thi công kết cấu móng – giằng"
    ],
    "answer": 2,
    "explanation": "Ván khuôn di động chỉ lắp dựng một lần trước khi thi công cấu kiện và giữ nguyên sang vị trí chu kỳ tiếp theo theo phương đứng hoặc phương ngang; ván khuôn tuynel là loại di động theo phương ngang.",
    "sourceRef": "Chương 8 — Bài 2, Mục 2.3: Ván khuôn di động (Slide 24)"
  },
  {
    "id": 52,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Cấu tạo và chức năng bộ phận ván khuôn dầm",
    "difficulty": "medium",
    "question": "Trong cấu tạo hệ ván khuôn dầm đơn, phạm vi chiều cao dầm h nào áp dụng thanh chống xiên và khi nào phải bổ sung giằng chống phình?",
    "options": [
      "Thanh chống xiên dùng khi h < 300 mm; bổ sung giằng chống phình khi h > 500 mm",
      "Thanh chống xiên dùng khi 200 < h < 500 mm; bổ sung giằng chống phình khi h > 600 mm",
      "Thanh chống xiên dùng khi 400 < h < 800 mm; bổ sung giằng chống phình khi h > 900 mm",
      "Thanh chống xiên dùng khi 300 < h < 700 mm; bổ sung giằng chống phình khi h > 700 mm"
    ],
    "answer": 3,
    "explanation": "Trong hệ ván khuôn dầm đơn, thanh chống xiên dùng để gia cố ván thành và truyền tải về cột chống khi 300 < h < 700 mm; khi chiều cao dầm h > 700 mm phải bổ sung giằng chống phình.",
    "sourceRef": "Chương 8 — Bài 3: Chức năng các bộ phận hệ ván khuôn (Slide 27–28)"
  },
  {
    "id": 53,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Cấu tạo ván khuôn cột bê tông cốt thép",
    "difficulty": "medium",
    "question": "Khi thi công cột bê tông cốt thép có chiều cao > 2,5 m (đổ thủ công) và kích thước cạnh cột > 60 cm, hệ ván khuôn cột cần đáp ứng yêu cầu cấu tạo nào?",
    "options": [
      "Bố trí cửa đổ bê tông (chiều cao trút < 1,5 m) và thêm bu lông xuyên giữa hai gông cột",
      "Tăng chiều dày ván khuôn gỗ lên trên 4,0 cm và bỏ khung định vị chân cột để dễ chỉnh tim",
      "Chỉ dùng nẹp đứng liên kết tấm khuôn và lắp gông cột theo khoảng cách cố định không cần tính",
      "Không bố trí cửa vệ sinh chân cột khi dùng ván gỗ và thay gông cột bằng thanh diễu ngang"
    ],
    "answer": 0,
    "explanation": "Khi cột cao > 2,5 m đổ thủ công phải để cửa đổ để chiều cao trút bê tông < 1,5 m tránh phân tầng; khi cạnh cột > 60 cm cần tăng cường bu lông xuyên giữa 2 gông để chịu áp lực ngang chống phình.",
    "sourceRef": "Chương 8 — Bài 5, Mục 5.1: Ván khuôn cột (Slide 37–38, 40)"
  },
  {
    "id": 54,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Cấu tạo ván khuôn móng đơn giật cấp",
    "difficulty": "medium",
    "question": "Trong cấu tạo ván khuôn gỗ cho móng đơn giật cấp, kích thước cặp tấm khuôn ngoài và chiều cao mỗi tấm khuôn so với bậc móng được bố trí như thế nào?",
    "options": [
      "Tấm ngoài dài hơn cạnh móng 10 ÷ 15 cm; chiều cao tấm bằng đúng chiều cao bậc móng",
      "Tấm ngoài dài hơn cạnh móng 30 ÷ 40 cm; chiều cao tấm cao hơn bậc móng khoảng 10 cm",
      "Tấm ngoài dài hơn cạnh móng 20 ÷ 25 cm; chiều cao tấm cao hơn bậc móng khoảng 5 cm",
      "Tấm ngoài dài bằng đúng kích thước cạnh móng; chiều cao tấm cao hơn bậc móng khoảng 15 cm"
    ],
    "answer": 2,
    "explanation": "Ván khuôn móng đơn giật cấp gồm 2 cặp tấm ngoài dài hơn chiều dài cạnh móng 20 ÷ 25 cm, 2 cặp tấm trong dài bằng cạnh còn lại, và chiều cao mỗi tấm cao hơn bậc móng khoảng 5 cm để thuận tiện đổ bê tông.",
    "sourceRef": "Chương 8 — Bài 4, Mục 4.1: Ván khuôn móng đơn giật cấp (Slide 31)"
  },
  {
    "id": 55,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Kiểm tra điều kiện bền và biến dạng ván khuôn",
    "difficulty": "medium",
    "question": "Theo quy trình thiết kế ván khuôn (căn cứ Phụ lục A, TCVN 4453-1995), loại tải trọng nào được sử dụng để kiểm tra điều kiện bền (M, N, Q) và điều kiện biến dạng (độ võng f)?",
    "options": [
      "Dùng tải trọng tiêu chuẩn (qtc) cho cả kiểm tra điều kiện bền (M, N, Q) lẫn kiểm tra biến dạng độ võng f",
      "Tải trọng tính toán (qtt = n·qtc) kiểm tra bền và tải trọng tiêu chuẩn (qtc) kiểm tra độ võng f",
      "Dùng tải trọng tính toán (qtt = n·qtc) cho cả kiểm tra điều kiện bền (M, N, Q) lẫn kiểm tra biến dạng độ võng f",
      "Dùng tải trọng tiêu chuẩn (qtc) kiểm tra bền và tải trọng tính toán (qtt = n·qtc) kiểm tra độ võng f"
    ],
    "answer": 1,
    "explanation": "Trong tính toán thiết kế ván khuôn, điều kiện bền (kiểm tra nội lực M, N, Q) sử dụng tải trọng tính toán qtt = n·qtc (với n là hệ số vượt tải), còn điều kiện biến dạng (kiểm tra độ võng f) sử dụng tải trọng tiêu chuẩn qtc.",
    "sourceRef": "Chương 8 — Bài 8, Mục 8.2 & 8.5: Thiết kế ván khuôn (Slide 60, 63)"
  },
  {
    "id": 56,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Tải trọng gió thi công và lựa chọn vật liệu ván khuôn",
    "difficulty": "hard",
    "question": "Khi thiết kế hệ ván khuôn cho một công trình nhà cao tầng theo Phụ lục A của TCVN 4453-1995, nếu tải trọng gió tiêu chuẩn lấy theo TCVN 2337:1990 là 95 daN/m², giá trị tải trọng gió đưa vào tính toán thi công và định hướng chọn trọng lượng riêng γ của vật liệu ván khuôn là gì?",
    "options": [
      "Lấy 95 daN/m² (100% tải trọng gió tiêu chuẩn) và ưu tiên vật liệu có γ càng lớn càng tốt",
      "Lấy 47,5 daN/m² (50% tải trọng gió tiêu chuẩn) và ưu tiên vật liệu có γ càng lớn càng tốt để chống lật",
      "Lấy 71,25 daN/m² (75% tải trọng gió tiêu chuẩn) và ưu tiên vật liệu có γ càng nhỏ càng tốt",
      "Lấy 47,5 daN/m² (50% tải trọng gió tiêu chuẩn) và ưu tiên vật liệu có γ càng nhỏ càng tốt"
    ],
    "answer": 3,
    "explanation": "Theo bài giảng (Phụ lục A, TCVN 4453-1995), tải trọng gió trong giai đoạn thi công lấy bằng 50% tải trọng gió tiêu chuẩn theo TCVN 2337:1990 (50% × 95 = 47,5 daN/m²). Về vật liệu, đối với nhà cao tầng cần ưu tiên trọng lượng riêng γ càng nhỏ càng tốt để giảm tải cho công trình, vận chuyển và kho bãi.",
    "sourceRef": "Chương 8 — Bài 8, Mục 8.1 & 8.2.1: Thiết kế ván khuôn (Slide 56, 58–59)"
  },
  {
    "id": 57,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Tháo dỡ ván khuôn dầm liền sàn và nguyên tắc giáo chống",
    "difficulty": "hard",
    "question": "Khi thi công nhà nhiều tầng bằng bê tông toàn khối và tổ chức tháo dỡ ván khuôn dầm liền sàn theo TCVN 4453-1995, giải pháp nào dưới đây là ĐÚNG nhằm tránh sự cố sập giàn giáo như vụ sập trường mầm non Vườn Xanh (2017)?",
    "options": [
      "Giữ 2,5 tầng giáo chống; tháo dầm liền sàn: hạ kích/nêm cột chống 10–15 cm, rút ván sàn và xà gồ trước rồi mới tháo dầm phụ, dầm chính",
      "Chỉ cần giữ 1 tầng giáo chống ngay dưới sàn đang đổ; khi tháo dầm liền sàn phải tháo ván đáy dầm chính và cột chống trước rồi mới rút ván sàn",
      "Tháo toàn bộ ván khuôn và cột chống tầng dưới ngay khi đổ xong; khi tháo chỉ cần hạ kích xuống 30–40 cm rồi rút đồng loạt ván dầm và ván sàn",
      "Duy trì 1,5 tầng giáo chống cố định; tháo dầm liền sàn thực hiện theo nguyên tắc bộ phận nào lắp trước thì tháo trước, lắp sau thì tháo sau"
    ],
    "answer": 0,
    "explanation": "Sự cố sập trường mầm non Vườn Xanh (2017) xảy ra do thi công tầng 2 khi đã tháo hết ván khuôn và cột chống tầng 1. Khi thi công nhiều tầng phải đảm bảo nguyên tắc 2,5 tầng giáo chống; tháo dỡ theo nguyên tắc lắp trước tháo sau: hạ kích/nêm cột chống xuống 10–15 cm → rút ván sàn & hạ xà gồ → thành dầm phụ → đáy dầm phụ + cột chống → thành dầm chính → đáy dầm chính → cột chống.",
    "sourceRef": "Chương 8 — Bài 1 (Slide 11), Bài 7 (Slide 51) & Bài 9 (Slide 67–69, TCVN 4453-1995)"
  },
  {
    "id": 58,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Tính chất và thành phần thép làm cốt bê tông",
    "difficulty": "easy",
    "question": "Vì sao cốt thép và bê tông có thể làm việc đồng thời với nhau trong kết cấu BTCT, và hàm lượng cacbon trong thép làm cốt bê tông được quy định như thế nào?",
    "options": [
      "Mô đun đàn hồi bằng nhau; thép làm cốt bê tông là loại cacbon trung bình có lượng cacbon 0,5%–1,2%",
      "Khối lượng riêng tương đương nhau; thép làm cốt bê tông là loại thép có hàm lượng cacbon lớn hơn 1,7%",
      "Tính chống thấm giống nhau; thép làm cốt bê tông là thép hợp kim cao có hàm lượng hợp kim trên 2,5%",
      "Hệ số giãn nở nhiệt gần giống nhau; thép làm cốt là thép cacbon thấp, lượng cacbon < 0,22%"
    ],
    "answer": 3,
    "explanation": "Cốt thép và bê tông làm việc đồng thời nhờ có hệ số giãn nở nhiệt gần giống nhau. Thép nói chung có lượng cacbon < 1,7% và hợp kim < 2,5%, riêng thép làm cốt bê tông là thép cacbon thấp với hàm lượng cacbon nhỏ hơn 0,22%.",
    "sourceRef": "Chương 9 — Bài 1, Mục 1.1 & 1.2: Đặc điểm công nghệ & tính chất cốt thép (Slide 72)"
  },
  {
    "id": 59,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Phân loại cốt thép theo cường độ (TCVN 1651:1985)",
    "difficulty": "easy",
    "question": "Theo bảng phân loại cốt thép xây dựng theo cường độ (TCVN 1651:1985), cốt thép nhóm CIII (tương đương AIII) có giới hạn chảy (cường độ tiêu chuẩn) và độ giãn dài tương đối không nhỏ hơn bao nhiêu?",
    "options": [
      "Giới hạn chảy 2200 kG/cm² và độ giãn dài tương đối không nhỏ hơn 25%",
      "Giới hạn chảy 3000 kG/cm² và độ giãn dài tương đối không nhỏ hơn 19%",
      "Giới hạn chảy 4000 kG/cm² và độ giãn dài tương đối không nhỏ hơn 14%",
      "Giới hạn chảy 6000 kG/cm² và độ giãn dài tương đối không nhỏ hơn 6%"
    ],
    "answer": 2,
    "explanation": "Theo bảng TCVN 1651:1985: CI có giới hạn chảy 2200 kG/cm² (độ giãn dài ≥ 25%), CII là 3000 kG/cm² (≥ 19%), CIII là 4000 kG/cm² (cực hạn 6000 kG/cm², độ giãn dài ≥ 14%), và CIV là 6000 kG/cm² (≥ 6%).",
    "sourceRef": "Chương 9 — Bài 1, Mục 1.4: Phân loại thép xây dựng (Slide 76)"
  },
  {
    "id": 60,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Độ giãn dài khi uốn cốt thép trong gia công thủ công",
    "difficulty": "hard",
    "question": "Khi gia công thủ công một thanh cốt thép đường kính d = 16 mm có 2 góc uốn 45° và 2 góc uốn 90°, tổng độ giãn dài của thanh thép tại các vị trí uốn cần xét đến khi đo lấy mốc là bao nhiêu?",
    "options": [
      "32 mm",
      "48 mm",
      "24 mm",
      "64 mm"
    ],
    "answer": 1,
    "explanation": "Khi đo lấy mốc gia công thủ công: uốn cong 45° thép giãn dài 0,5d; uốn cong 90° thép giãn dài 1d; uốn cong 180° giãn dài 1,5d. Với 2 góc 45° và 2 góc 90°, tổng độ giãn dài là: 2 × 0,5d + 2 × 1d = 3d = 3 × 16 = 48 mm.",
    "sourceRef": "Chương 9 — Bài 2, Mục 2.2: Đo lấy mốc khi gia công thủ công (Slide 84)"
  },
  {
    "id": 61,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Kỹ thuật cắt và uốn cốt thép theo đường kính",
    "difficulty": "medium",
    "question": "Trong công tác gia công cốt thép theo phương pháp thủ công, việc lựa chọn dụng cụ cắt và uốn theo đường kính thanh thép nào sau đây là đúng với bài giảng?",
    "options": [
      "≤ 8 mm cắt kéo, uốn vam; > 8 mm uốn bàn uốn; > 18 mm cắt bằng máy cắt, máy hàn hoặc cưa",
      "≤ 12 mm cắt kéo và uốn bằng vam; > 12 mm uốn bằng bàn uốn; > 22 mm mới cắt bằng máy cắt cầm tay",
      "≤ 8 mm cắt đục búa, uốn bàn uốn; ≤ 18 mm uốn bằng vam tay; > 25 mm cắt bằng cưa tay hoặc kìm cộng lực",
      "≤ 10 mm cắt bằng kéo; ≤ 16 mm cắt bằng đục búa và uốn bằng vam; > 16 mm uốn bằng bàn uốn thủ công"
    ],
    "answer": 0,
    "explanation": "Theo quy định gia công thủ công trong bài giảng: cắt thép ≤ 8 mm dùng kéo, ≤ 18 mm dùng đục và búa, > 18 mm dùng máy cắt, máy hàn hoặc cưa; uốn thép ≤ 8 mm dùng vam, > 8 mm dùng bàn uốn.",
    "sourceRef": "Chương 9 — Bài 2, Mục 2.2: Cắt thép và uốn thép thủ công (Slide 84–85)"
  },
  {
    "id": 62,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Chiều dài nối buộc và tỷ lệ nối cốt thép trên một tiết diện",
    "difficulty": "hard",
    "question": "Tại công trường cần nối buộc cốt thép có gờ cán nóng đường kính d = 14 mm trong vùng chịu kéo của một dầm BTCT (mặt cắt có 4 thanh chịu lực cùng đường kính). Theo yêu cầu kỹ thuật nối buộc, chiều dài nối chồng tối thiểu và số thanh tối đa được phép nối trên cùng một tiết diện cắt ngang là bao nhiêu?",
    "options": [
      "Chiều dài nối tối thiểu 420 mm (30d) và nối tối đa 1 thanh (≤ 25% diện tích cốt thép)",
      "Chiều dài nối tối thiểu 280 mm (20d) và nối tối đa 2 thanh (≤ 50% diện tích cốt thép)",
      "Chiều dài nối tối thiểu 560 mm (40d) và nối tối đa 2 thanh (≤ 50% diện tích cốt thép)",
      "Chiều dài nối tối thiểu 630 mm (45d) và nối tối đa 1 thanh (≤ 25% diện tích cốt thép)"
    ],
    "answer": 2,
    "explanation": "Theo bảng chiều dài nối buộc, cốt thép có gờ cán nóng trong vùng chịu kéo của dầm/tường yêu cầu 40d = 40 × 14 = 560 mm (> Lmin = 250 mm ở vùng kéo). Trên mỗi tiết diện cắt ngang không nối quá 50% diện tích cốt thép có gờ (50% × 4 = tối đa 2 thanh; chỉ thép tròn trơn mới giới hạn 25%).",
    "sourceRef": "Chương 9 — Bài 3, Mục 3.2: Yêu cầu kỹ thuật nối buộc cốt thép (Slide 90–91)"
  },
  {
    "id": 63,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Đặc điểm mối nối hàn và phương pháp hàn đối đầu",
    "difficulty": "medium",
    "question": "Trong công tác nối hàn cốt thép, vì sao mối nối hàn được gọi là \"mối nối khô\" và điện áp thứ cấp sau khi hạ từ 380 V ở phương pháp hàn đối đầu nằm trong khoảng nào?",
    "options": [
      "Vì không sử dụng que hàn hay nước làm mát; điện áp thứ cấp hàn đối đầu được hạ xuống 12 – 24 V",
      "Vì mối nối có khả năng chịu lực ngay sau khi hàn; điện áp thứ cấp hàn đối đầu được hạ xuống 1,2 – 9 V",
      "Vì chỉ áp dụng cho cốt thép khô ráo đã cạo sạch rỉ; điện áp thứ cấp hàn đối đầu được hạ xuống 36 – 48 V",
      "Vì phải chờ bê tông ninh kết khô mới truyền được lực; điện áp thứ cấp hàn đối đầu được hạ xuống 110 – 220 V"
    ],
    "answer": 1,
    "explanation": "Mối nối hàn được gọi là mối nối khô vì chịu lực ngay sau khi nối, giúp tiết kiệm thép và đổ bê tông dễ dàng. Với phương pháp hàn đối đầu, máy biến áp hạ điện áp từ 380 V xuống 1,2 – 9 V (còn hàn tiếp điểm hạ từ 380 V xuống 3 – 9 V).",
    "sourceRef": "Chương 9 — Bài 3, Mục 3.3: Nối hàn cốt thép (Slide 93, 95–96)"
  },
  {
    "id": 64,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Kiểm tra nghiệm thu cốt thép nhập kho và hiện trường",
    "difficulty": "medium",
    "question": "Về công tác buộc lưới thép và kiểm tra nghiệm thu cốt thép giai đoạn nhập kho (TCVN 1651:2008) cũng như ở hiện trường, nhận định nào sau đây là CHÍNH XÁC?",
    "options": [
      "Cứ mỗi 20 tấn thép nhập kho lấy mẫu thử theo TCVN 1651:2008; lưới thép chỉ cần buộc so le toàn bộ cả chu vi ngoài lẫn bên trong",
      "Cứ mỗi 100 tấn thép nhập kho lấy mẫu thử theo TCVN 1651:2008; ở hiện trường chỉ nghiệm thu chủng loại, không cần kiểm tra con kê",
      "Không cần lấy mẫu thử khi nhập kho nếu có chứng chỉ xuất xưởng; mọi vị trí góc đai giao thép chịu lực chỉ cần buộc so le tạm thời",
      "Mỗi 50 tấn lấy mẫu (TCVN 1651:2008); kiểm tra con kê, dày lớp bê tông bảo vệ; lưới thép buộc hết chu vi, bên trong so le"
    ],
    "answer": 3,
    "explanation": "Theo TCVN 1651:2008, cứ 50 tấn thép nhập về kho phải lấy mẫu thử. Khi buộc lưới thép, các điểm giao theo chu vi phải buộc toàn bộ và bên trong buộc so le (góc đai giao với thép chịu lực phải buộc); khi nghiệm thu hiện trường bắt buộc kiểm tra con kê và chiều dày lớp bê tông bảo vệ.",
    "sourceRef": "Chương 9 — Bài 3 (Slide 92) & Bài 5, Mục 5.2–5.3 (Slide 106, TCVN 1651:2008)"
  },
  {
    "id": 65,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Phân loại máy trộn bê tông tự do và cưỡng bức",
    "difficulty": "easy",
    "question": "So sánh giữa máy trộn tự do và máy trộn cưỡng bức trong bài giảng, đặc điểm nào sau đây mô tả ĐÚNG về máy trộn cưỡng bức?",
    "options": [
      "Thùng cố định, cánh trộn quay; trộn nhanh, chất lượng vữa cao, trộn nhiều loại vữa khác độ sụt, tỷ lệ N/X",
      "Thùng trộn hình quả lê quay quanh trục, dung tích 100 – 250 lít, tốn ít năng lượng nhưng trộn chậm, hợp công trình nhỏ",
      "Thùng trộn quay ngược chiều cánh trộn, suất đầu tư ban đầu thấp nhưng tốc độ trộn chậm và chất lượng vữa không cao",
      "Thùng trộn cố định không có cánh trộn, chỉ dùng cho hỗn hợp vữa nhão độ sụt lớn, không trộn được vữa khô"
    ],
    "answer": 0,
    "explanation": "Máy trộn cưỡng bức gồm thùng trộn cố định và cánh trộn quay, cho tốc độ trộn nhanh, chất lượng bê tông tốt hơn máy trộn tự do và trộn được các loại vữa có độ sụt, tỷ lệ N/X khác nhau (nhược điểm là giá thành và suất đầu tư ban đầu lớn).",
    "sourceRef": "Chương 10 — Bài 2, Mục 2.2: Phân loại máy trộn bê tông (Slide 12–13)"
  },
  {
    "id": 66,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Kỹ thuật trộn thủ công và vệ sinh máy trộn",
    "difficulty": "easy",
    "question": "Thời gian trộn tối đa cho một cối vữa bê tông thủ công và chu kỳ làm sạch thùng máy trộn cơ giới (theo TCVN 4453-1995) được quy định như thế nào?",
    "options": [
      "Trộn thủ công không quá 5 – 10 phút/cối; làm sạch thùng máy trộn sau mỗi 4 giờ làm việc bằng cát mịn và nước",
      "Trộn thủ công không quá 15 – 20 phút/cối; làm sạch máy trộn sau mỗi 2 giờ bằng cốt liệu lớn và nước",
      "Trộn thủ công không quá 30 – 45 phút/cối; làm sạch thùng máy trộn sau mỗi ca 8 giờ bằng bàn chải sắt và nước",
      "Trộn thủ công không quá 20 – 30 phút/cối; làm sạch máy sau mỗi 1 giờ bằng nước sạch không cho cốt liệu"
    ],
    "answer": 1,
    "explanation": "Khi trộn thủ công, thời gian trộn một cối vữa không quá 15 – 20 phút (sau khi cào luống vòng tròn cao 20 cm và đổ nước từ từ). Với máy trộn cơ giới theo TCVN 4453-1995, cứ sau 2 giờ làm việc cần đổ cốt liệu lớn và nước vào quay máy để làm sạch.",
    "sourceRef": "Chương 10 — Bài 2, Mục 2.1 & 2.2: Kỹ thuật trộn bê tông (Slide 10, 14)"
  },
  {
    "id": 67,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Tính năng suất máy trộn bê tông",
    "difficulty": "hard",
    "question": "Một máy trộn bê tông có dung tích hình học V0 = 0,8 m³ hoạt động với chu kỳ một mẻ trộn Tck = 90 giây. Lấy hệ số thành phẩm k1 = 0,7 và hệ số sử dụng máy theo thời gian k2 = 0,9. Theo công thức trong bài giảng, năng suất giờ P của máy trộn là bao nhiêu?",
    "options": [
      "20,16 m³/h",
      "16,80 m³/h",
      "15,12 m³/h",
      "21,60 m³/h"
    ],
    "answer": 2,
    "explanation": "Dung tích hữu ích V = 0,75·V0 = 0,75 × 0,8 = 0,6 m³; số mẻ trộn trong 1 giờ n = 3600 / Tck = 3600 / 90 = 40 mẻ/h. Năng suất máy trộn P = V·n·k1·k2 = 0,6 × 40 × 0,7 × 0,9 = 15,12 m³/h.",
    "sourceRef": "Chương 10 — Bài 2, Mục 2.2: Năng suất máy trộn (Slide 15)"
  },
  {
    "id": 68,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Vận chuyển vữa bê tông bằng băng chuyền",
    "difficulty": "medium",
    "question": "Khi vận chuyển hỗn hợp bê tông trong công trường bằng băng chuyền (áp dụng khối lượng lớn 100 – 200 m³/ca), các thông số về khoảng cách con lăn, tốc độ băng và tính chất vữa phải đạt yêu cầu nào?",
    "options": [
      "Khoảng cách con lăn ≤ 2,0 m, tốc độ băng ≤ 2,5 m/s, mặt băng dốc lớn và dùng vữa bê tông nhão có độ sụt cao",
      "Khoảng cách con lăn ≤ 1,5 m, tốc độ băng ≤ 1,5 m/s, mặt băng ngang và không cần che chắn vữa khi tải",
      "Khoảng cách con lăn ≤ 0,8 m, tốc độ băng ≥ 1,5 m/s để rút ngắn tối đa thời gian bê tông nằm trên băng",
      "Khoảng cách con lăn ≤ 1,1 m, tốc độ băng ≤ 1 m/s, mặt băng nghiêng đều, vữa bê tông dẻo, không nhão"
    ],
    "answer": 3,
    "explanation": "Vận chuyển bê tông bằng băng chuyền yêu cầu khoảng cách con lăn ≤ 1,1 m, tốc độ băng chuyền ≤ 1 m/s, mặt băng nghiêng đều; vữa bê tông phải dẻo, không nhão và có biện pháp che chắn.",
    "sourceRef": "Chương 10 — Bài 3, Mục 3.2: Vận chuyển bằng băng chuyền (Slide 25)"
  },
  {
    "id": 69,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Thông số chọn cần trục tháp vận chuyển bê tông",
    "difficulty": "medium",
    "question": "Trong các công thức tính chiều cao vận chuyển yêu cầu Hy/c = HL + h1 + h2 + h3 và độ xa vận chuyển yêu cầu Ry/c = lđ + lAT + atc của cần trục tháp, giá trị chiều cao an toàn h1 và khoảng cách an toàn lAT được lấy bằng bao nhiêu?",
    "options": [
      "Chiều cao an toàn h1 = 0,5 ÷ 1 m và khoảng cách an toàn lAT = 1 m",
      "Chiều cao an toàn h1 = 1,5 ÷ 2 m và khoảng cách an toàn lAT = 0,5 m",
      "Chiều cao an toàn h1 = 0,2 ÷ 0,5 m và khoảng cách an toàn lAT = 2,5 m",
      "Chiều cao an toàn h1 = 2 ÷ 3 m và khoảng cách an toàn lAT = 1,5 m"
    ],
    "answer": 0,
    "explanation": "Theo công thức chọn cần trục tháp trong bài giảng, chiều cao an toàn khi vận chuyển h1 lấy bằng 0,5 ÷ 1 m và khoảng cách an toàn lAT (tính từ đối trọng tới công trình/khu vực thi công) lấy bằng 1 m.",
    "sourceRef": "Chương 10 — Bài 3, Mục 3.2: Cần trục tháp (Slide 28–29)"
  },
  {
    "id": 70,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Chiều cao rơi tự do, máng nghiêng và ống vòi voi",
    "difficulty": "easy",
    "question": "Để tránh phân tầng làm giảm độ đồng nhất của bê tông, chiều cao rơi tự do cho phép là bao nhiêu và khi chiều cao đổ h ≥ 5,0 m cần áp dụng biện pháp kỹ thuật nào?",
    "options": [
      "Rơi tự do ≤ 2,5 m; khi h ≥ 5,0 m dùng máng nghiêng bằng thép có độ dốc lớn để vữa trượt nhanh xuống đáy",
      "Rơi tự do ≤ 1,5 m; khi h ≥ 5,0 m dùng ống vòi voi lệch < 0,25 m/m phương đứng, đoạn dưới cùng thẳng",
      "Rơi tự do ≤ 1,0 m; khi h ≥ 5,0 m dùng ống vòi voi lệch ≤ 0,5 m/m và uốn cong đoạn ống dưới cùng",
      "Rơi tự do ≤ 2,0 m; khi h ≥ 5,0 m đổ thủ công bằng xô xách tay từ sàn công tác cao hơn mặt bê tông"
    ],
    "answer": 1,
    "explanation": "Nguyên tắc 1 khi đổ bê tông quy định chiều cao rơi tự do ≤ 1,5 m; khi 1,5 m < h < 5,0 m dùng máng nghiêng kín nhẵn không quá dốc; khi h ≥ 5,0 m dùng ống vòi voi lệch so với phương đứng < 0,25 m/m và đoạn ống dưới cùng phải thẳng.",
    "sourceRef": "Chương 10 — Bài 4, Mục 4.2: Nguyên tắc 1 – Chiều cao đổ bê tông (Slide 41–42)"
  },
  {
    "id": 71,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Tính diện tích rải liên tục và chọn sơ đồ đổ bê tông",
    "difficulty": "hard",
    "question": "Một đài móng có diện tích mặt bằng F0 = 120 m² được đổ nhiều lớp, mỗi lớp dày h = 0,3 m. Biết công suất đổ Q = 25 m³/h, thời gian ninh kết xi măng t0 = 2,0 h, thời gian vận chuyển và rải một đợt t = 0,5 h, hệ số vận chuyển không đều k = 0,8. Diện tích rải cho phép F để đổ liên tục và sơ đồ đổ cần áp dụng là gì?",
    "options": [
      "F ≤ 100 m²; do F0 > F nên áp dụng sơ đồ xếp chồng",
      "F ≤ 125 m²; do F0 < F nên áp dụng sơ đồ xếp chồng",
      "F ≤ 133,3 m²; do F0 < F nên áp dụng sơ đồ lớp xiên",
      "F ≤ 100 m²; do F0 > F nên áp dụng sơ đồ bậc thang"
    ],
    "answer": 3,
    "explanation": "Diện tích rải tối đa để đổ liên tục: F ≤ k·Q·(t0 − t) / h = 0,8 × 25 × (2,0 − 0,5) / 0,3 = 100 m². Vì diện tích cần đổ F0 = 120 m² > F = 100 m² và móng đổ nhiều lớp, theo bài giảng phải áp dụng sơ đồ đổ theo bậc thang (sơ đồ xếp chồng dùng khi F0 < F; sơ đồ lớp xiên dùng khi đổ 1 lớp và F0 > F).",
    "sourceRef": "Chương 10 — Bài 4, Mục 4.2: Nguyên tắc 4 – Đổ bê tông liên tục (Slide 45–46)"
  },
  {
    "id": 72,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Kỹ thuật đổ bê tông dầm, sàn và cột toàn khối",
    "difficulty": "medium",
    "question": "Khi đổ bê tông cột – dầm – sàn toàn khối trong cùng một đợt và thi công bằng máy bơm bê tông, yêu cầu kỹ thuật nào sau đây là ĐÚNG?",
    "options": [
      "Đổ dầm sàn nối tiếp ngay sau khi đổ cột; khi bơm đặt ống thép trực tiếp lên lưới thép sàn để chống rung",
      "Đổ cột xong dừng 20 – 24 giờ mới đổ dầm sàn; đổ bằng cần trục tháp mở cửa xả cách mặt sàn 1,0 – 1,5 m",
      "Đổ cột dừng 1 – 2 giờ cho co ngót rồi đổ dầm sàn; bơm từ xa nhất, ngắt dần ống, kê cách thép 20 cm",
      "Chiều cao dầm > 40 cm bắt buộc tách riêng dầm và sàn; khi bơm đổ từ vị trí gần máy bơm nối dần ra xa"
    ],
    "answer": 2,
    "explanation": "Khi đổ cột – dầm – sàn toàn khối một đợt, sau khi đổ cột phải dừng 1 – 2 giờ để bê tông co ngót ổn định rồi mới đổ dầm sàn (dầm cao > 80 cm có thể đổ riêng có mạch ngừng). Khi bơm phải đổ từ xa về gần, ngắt dần ống và kê ống bơm cách cốt thép 20 cm (cần trục tháp hạ thùng cách mặt sàn 20 – 30 cm mới mở cửa xả).",
    "sourceRef": "Chương 10 — Bài 4, Mục 4.2 & 4.3: Đổ bê tông dầm, sàn (Slide 44, 48)"
  },
  {
    "id": 73,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Yêu cầu đổ bê tông cột và tường",
    "difficulty": "medium",
    "question": "Theo hướng dẫn đổ bê tông cột và tường trong bài giảng, chiều cao giới hạn để đổ liên tục đối với cột, tường và chiều cao đoạn đổ liên tục khi cột có cạnh < 40 cm hoặc tường dày < 15 cm là bao nhiêu?",
    "options": [
      "Cột h < 3 m, tường h < 5 m đổ liên tục; khi cạnh cột < 40 cm hoặc tường dày < 15 cm đổ liên tục từng đoạn 2,5 m",
      "Cột h < 5 m, tường h < 3 m đổ liên tục; khi cạnh cột < 40 cm hoặc tường dày < 15 cm đổ liên tục từng đoạn 1,5 m",
      "Cột h < 6 m, tường h < 4 m đổ liên tục; khi cạnh cột < 40 cm hoặc tường dày < 15 cm đổ liên tục từng đoạn 2,0 m",
      "Cột h < 4 m, tường h < 2 m đổ liên tục; khi cạnh cột < 40 cm hoặc tường dày < 15 cm đổ liên tục từng đoạn 1,0 m"
    ],
    "answer": 1,
    "explanation": "Theo bài giảng, cột có chiều cao h < 5 m và tường h < 3 m nên đổ liên tục (nếu lớn hơn thì chia đợt đổ); riêng cột có cạnh < 40 cm hoặc tường dày < 15 cm thì đổ liên tục theo từng đoạn 1,5 m và trước khi đổ phải vệ sinh chân cột.",
    "sourceRef": "Chương 10 — Bài 4, Mục 4.3: Đổ bê tông cột, tường (Slide 47)"
  },
  {
    "id": 74,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Thời gian ngừng thi công tại mạch ngừng",
    "difficulty": "medium",
    "question": "Trong thi công bê tông có bố trí mạch ngừng, thời gian ngừng thích hợp và cường độ lớp bê tông đổ trước cần đạt được để khi thi công lớp sau không gây nứt, sứt mẻ lớp cũ là bao nhiêu?",
    "options": [
      "Thời gian ngừng t = 20 – 24 giờ, khi lớp bê tông đổ trước đạt cường độ R1 = 20 kG/cm²",
      "Thời gian ngừng t = 2,5 – 5 giờ, khi lớp bê tông đổ trước đạt cường độ R1 = 5 kG/cm²",
      "Thời gian ngừng t = 6 – 8 giờ, khi lớp bê tông đổ trước đạt cường độ R1 = 15 kG/cm²",
      "Thời gian ngừng t = 48 – 72 giờ, khi lớp bê tông đổ trước đạt cường độ R1 = 50 kG/cm²"
    ],
    "answer": 0,
    "explanation": "Nếu thời gian ngừng quá ngắn, cường độ lớp đổ trước còn nhỏ nên việc đầm và đi lại khi đổ lớp sau sẽ làm nứt, sứt mẻ lớp cũ. Thời gian ngừng thích hợp là t = 20 – 24 giờ để lớp trước đạt cường độ R1 = 20 kG/cm².",
    "sourceRef": "Chương 10 — Bài 5, Mục 5.2: Thời gian ngừng (Slide 55)"
  },
  {
    "id": 75,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Xử lý kỹ thuật tại vị trí mạch ngừng",
    "difficulty": "easy",
    "question": "Biện pháp xử lý kỹ thuật nào sau đây là ĐÚNG tại vị trí mạch ngừng để đảm bảo liên kết khối bê tông cũ – mới và khả năng chống thấm?",
    "options": [
      "Xoa phẳng, đánh bóng bề mặt bê tông cũ, rải lớp cát khô mỏng rồi tưới nước xi măng loãng trước khi đổ lớp bê tông mới",
      "Quét lớp dầu chống dính lên bề mặt bê tông cũ nhằm tránh co ngót gây nứt dọc khe tiếp giáp giữa hai đợt đổ bê tông",
      "Dùng bàn chải sắt/xịt nước áp lực làm sạch, nhám trơ đá; quét phụ gia/vữa không co mác cao; đặt lưới thép chịu cắt, băng cản nước",
      "Chỉ cần tưới ẩm nước lã lên bề mặt bê tông cũ, tuyệt đối không làm trơ đá và không bố trí thêm chi tiết thép hay băng cản nước chống thấm"
    ],
    "answer": 2,
    "explanation": "Xử lý mạch ngừng gồm: làm sạch và làm nhám trơ đá bề mặt cũ bằng bàn chải sắt/xịt nước áp lực; quét phụ gia kết dính hoặc vữa không co mác cao rồi đổ bê tông mới; đặt sẵn lưới thép (hoặc thép tấm sóng) chịu lực cắt và bố trí băng cản nước chống thấm.",
    "sourceRef": "Chương 10 — Bài 5, Mục 5.4: Xử lý mạch ngừng (Slide 59–60)"
  },
  {
    "id": 76,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Thông số kỹ thuật khi đầm bê tông bằng đầm dùi",
    "difficulty": "medium",
    "question": "Khi đầm bê tông bằng đầm dùi có chiều dài phần làm việc Lđầm, đường kính D và bán kính ảnh hưởng r0, tổ hợp thông số kỹ thuật nào sau đây tuân thủ ĐÚNG bài giảng?",
    "options": [
      "Chiều dày lớp đổ ≤ 1,25 Lđầm, cắm sâu lớp dưới 3 – 5 cm, bước di chuyển ≤ 2,0 r0, cách khuôn 3D < l1 < 2r0 và đầm 50 – 90 s",
      "Chiều dày lớp đổ < 1/2 Lđầm, không cắm vào lớp đổ trước, bước di chuyển < 1,0 r0, cách khuôn l1 > r0 và đầm 5 – 10 s/vị trí",
      "Chiều dày lớp đổ < 3/4 Lđầm, đặt đầm sát ván khuôn (l1 < D), cắm lớp dưới 20 cm, bước di chuyển = 2,5 r0, đầm 20 – 60 s",
      "Lớp đổ < 3/4 Lđầm, cắm lớp dưới 10 cm, cách hai vị trí < 1,5 r0, cách khuôn 2D < l1 < r0, đầm 15 – 60 giây/vị trí"
    ],
    "answer": 3,
    "explanation": "Kỹ thuật đầm dùi quy định: chiều dày lớp đổ < 3/4 Lđầm; đặt đầm vuông góc mặt cần đầm; cắm vào lớp bê tông đổ trước 10 cm; thời gian đầm 15 – 60 giây/vị trí; khoảng cách tới ván khuôn 2D < l1 < r0; khoảng cách giữa 2 vị trí đầm < 1,5 r0; và l2 > 2R.",
    "sourceRef": "Chương 10 — Bài 6, Mục 6.2: Kỹ thuật đầm dùi (Slide 67)"
  },
  {
    "id": 77,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Tính năng suất hữu ích của đầm dùi",
    "difficulty": "hard",
    "question": "Một đầm dùi có bán kính ảnh hưởng r0 = 0,3 m đầm lớp bê tông dày δ = 0,3 m. Thời gian đầm tại mỗi vị trí là t1 = 30 giây, thời gian di chuyển đầm là t2 = 10 giây, hệ số hữu ích k = 0,7. Theo công thức trong bài giảng, năng suất hữu ích P1 của đầm dùi bằng bao nhiêu?",
    "options": [
      "3,402 m³/h",
      "4,860 m³/h",
      "4,536 m³/h",
      "1,701 m³/h"
    ],
    "answer": 0,
    "explanation": "Năng suất lý thuyết của đầm dùi: P = 2·r0²·δ·3600 / (t1 + t2) = 2 × 0,3² × 0,3 × 3600 / (30 + 10) = 194,4 / 40 = 4,86 m³/h. Năng suất hữu ích: P1 = k·P = 0,7 × 4,86 = 3,402 m³/h.",
    "sourceRef": "Chương 10 — Bài 6, Mục 6.2: Năng suất đầm dùi (Slide 68)"
  },
  {
    "id": 78,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Kỹ thuật đầm bàn, đầm cạnh và đầm thủ công",
    "difficulty": "medium",
    "question": "Khi so sánh kỹ thuật thi công của đầm bàn (đầm mặt), đầm cạnh (đầm ngoài) và đầm thủ công, phát biểu nào sau đây là CHÍNH XÁC theo bài giảng?",
    "options": [
      "Đầm bàn dày tối ưu 25 – 40 cm, không chồng mép, đầm 10 – 15 s/vị trí; đầm cạnh kẹp dùng cho móng khối lớn trong 15 – 30 s/vị trí",
      "Đầm bàn dày tối ưu 3 – 20 cm, lợp ngói chồng 3 – 5 cm, 20 – 60 s/vị trí; đầm cạnh cho kết cấu mỏng, đúc sẵn, 50 – 90 s",
      "Đầm que sắt dùng thép D ≤ 8 mm cho vữa độ sụt 2 – 4 cm, cắm lớp dưới 10 – 15 cm; đầm bàn đầm theo sơ đồ xếp chồng từng lớp",
      "Đầm cạnh kẹp trực tiếp vào cốt thép chủ trong 20 – 40 s/vị trí; đầm gang nặng 15 – 20 kg dùng cho vách mỏng và cột cao"
    ],
    "answer": 1,
    "explanation": "Theo bài giảng, đầm bàn có chiều dày tối ưu 3 – 20 cm, di chuyển theo sơ đồ lợp ngói với hai nhát đầm chồng nhau 3 – 5 cm, thời gian 20 – 60 s/vị trí; đầm cạnh treo vào sườn ván khuôn dùng cho kết cấu mỏng/đúc sẵn với thời gian 50 – 90 s (còn đầm que sắt dùng D ≥ 12 mm, độ sụt ≥ 7 cm, chọc lớp dưới 3 – 5 cm; đầm gang nặng 8 – 10 kg).",
    "sourceRef": "Chương 10 — Bài 6, Mục 6.2: Đầm thủ công, đầm mặt & đầm cạnh (Slide 64, 70, 73)"
  },
  {
    "id": 79,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Các giai đoạn và thời gian bảo dưỡng ẩm bê tông",
    "difficulty": "easy",
    "question": "Theo nội dung bảo dưỡng bê tông (tham chiếu TCVN 8828:2011 & TCVN 9345:2012), ở khu vực phía Bắc, giai đoạn bảo dưỡng ban đầu kéo dài đến khi bê tông đạt cường độ bao nhiêu và giai đoạn tiếp theo tưới nước liên tục trong mấy ngày?",
    "options": [
      "Ban đầu đến khi đạt 20 kG/cm² (20 – 24 giờ cho hai mùa); tiếp theo tưới nước 7 ngày (mùa hè), 14 ngày (mùa đông)",
      "Ban đầu đến khi đạt 10 kG/cm² (1 – 2 giờ hè; 3 – 4 giờ đông); tiếp theo tưới nước 1 ngày (hè) và 2 ngày (mùa đông)",
      "Ban đầu chỉ cần che phủ vào mùa đông trong 12 – 18 giờ; tiếp theo tưới nước ngắt quãng 10 ngày cho cả hai mùa",
      "Ban đầu đạt 5 kG/cm² (2,5 – 5 giờ hè; 5 – 8 giờ đông); sau đó tưới nước liên tục 3 ngày (hè), 4 ngày (đông)"
    ],
    "answer": 3,
    "explanation": "Trong phương pháp bảo dưỡng ẩm (TCVN 8828:2011 & TCVN 9345:2012), giai đoạn bảo dưỡng ban đầu che phủ đến khi bê tông đạt 5 kG/cm² (khu vực phía Bắc khoảng 2,5 – 5 giờ mùa hè và 5 – 8 giờ mùa đông) để hạn chế nứt bề mặt; giai đoạn tiếp theo tưới nước liên tục 3 ngày (mùa hè) và 4 ngày (mùa đông).",
    "sourceRef": "Chương 10 — Bài 7, Mục 7.1 & 7.2: Bản chất & phương pháp bảo dưỡng (Slide 76–77)"
  },
  {
    "id": 80,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Phân loại và xử lý khuyết tật bê tông tại công trường",
    "difficulty": "hard",
    "question": "Sau khi tháo ván khuôn một dầm BTCT, kỹ sư phát hiện hai khuyết tật ở hai vị trí khác nhau: (1) vết nứt chạy vuông góc với trục dầm và (2) vùng bê tông bị rỗ sâu qua lớp cốt thép chịu lực (chưa thấu suốt). Biện pháp xử lý ĐÚNG cho cả hai khuyết tật theo bài giảng là gì?",
    "options": [
      "Nứt vuông góc trục dầm chỉ quét nước xi măng như nứt chân chim bề mặt; rỗ sâu chỉ xịt nước ẩm, giữ nguyên đá rời, trát vữa xi măng mác cao ra mặt ngoài",
      "Nứt vuông góc trục dầm phủ bao tải tưới nước 5 – 7 ngày cho tự liền kín; rỗ sâu giữ nguyên đá rời, không cạo rỉ thép rồi bơm hồ xi măng loãng vào các khe rỗ sâu",
      "Nứt vuông góc trục: kiểm định kết cấu (gia cường cacbon, ứng lực ngoài, đục đổ lại); rỗ sâu: đục đến BT tốt, đánh sờn, rửa, đợi khô, cạo rỉ, đổ BT mác cao",
      "Cả hai khuyết tật không ảnh hưởng khả năng chịu lực của dầm nên chỉ cần chà phẳng mặt ngoài, trát hồ xi măng rồi phun màng Sika bảo dưỡng khô liên tục trong 3 ngày"
    ],
    "answer": 2,
    "explanation": "Nứt vuông góc trục kết cấu (thường do tính toán hoặc tháo ván khuôn sớm) ảnh hưởng trực tiếp đến sự làm việc của kết cấu nên cần kiểm định lại và xử lý phù hợp (trát xi măng/đục to đổ lại/gia cường sợi cacbon/ứng lực ngoài). Rỗ sâu (qua lớp thép chịu lực) phải đục hết đến bê tông tốt, đánh sờn bằng bàn chải sắt, rửa sạch, đợi khô, cạo rỉ thép rồi đổ bê tông mác cao hơn.",
    "sourceRef": "Chương 10 — Bài 7, Mục 7.3: Khuyết tật bê tông (Slide 80, 82–83)"
  },
  {
    "id": 81,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Các loại công tác đất",
    "difficulty": "easy",
    "question": "Theo phân loại các loại công tác đất trong bài giảng Kỹ thuật Thi công I, san đất là gì?",
    "options": [
      "Lấy lớp đất mùn, đất thực vật hoặc đất ô nhiễm ở trên bề mặt",
      "Làm chỗ đất trũng cao bằng xung quanh, luôn phụ thuộc độ cao tự nhiên khu vực lân cận",
      "Làm phẳng một diện tích đất (đào, đắp); giữ nguyên hoặc chở đi, chở đến",
      "Hạ độ cao tự nhiên xuống cốt đáy móng thiết kế và ký hiệu thể tích đất đào là V+"
    ],
    "answer": 2,
    "explanation": "Theo Chương 1 (Bài 1, mục 1.2), san đất là làm phẳng một diện tích đất, bao gồm đào và đắp; lượng đất có thể được giữ nguyên tại chỗ hoặc kết hợp với đào/đắp để lượng đất tổng mặt bằng có thể lấy đi hoặc chở đến. Trong khi đó, hớt (bóc) đất là lấy lớp đất không sử dụng ở trên (đất mùn, thực vật, ô nhiễm); lấp đất là làm chỗ trũng cao bằng khu vực xung quanh; đào đất (V+) hạ cao trình và đắp đất (V−) nâng cao trình.",
    "sourceRef": "Chương 1 — Bài 1, Mục 1.2"
  },
  {
    "id": 82,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Phân loại công trình đất theo phân bố khối lượng",
    "difficulty": "easy",
    "question": "Theo cách phân loại công trình đất theo phân bố khối lượng trong Chương 1, nhóm nào dưới đây chỉ gồm các công trình đất chạy dài?",
    "options": [
      "Đê, đập, nền đường",
      "Hố móng, hố đào, nền đường",
      "Hố móng, đê, đập",
      "Hố đào, hố móng, đường hầm ngắn tập trung"
    ],
    "answer": 0,
    "explanation": "Theo Chương 1 (Bài 1, mục 1.1), phân loại công trình đất theo phân bố khối lượng gồm hai nhóm: công trình tập trung (hố móng, hố đào) và công trình chạy dài (đê, đập, nền đường).",
    "sourceRef": "Chương 1 — Bài 1, Mục 1.1"
  },
  {
    "id": 83,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Tính chất đất — Trọng lượng riêng & Độ ẩm",
    "difficulty": "medium",
    "question": "Một mẫu đất ở trạng thái tự nhiên có trọng lượng G_u = 1,96 kg và thể tích V = 0,001 m³. Sau khi sấy khô hoàn toàn, trọng lượng mẫu đất còn G_kh = 1,40 kg. Trọng lượng riêng tự nhiên γ, độ ẩm W và biện pháp xử lý phù hợp khi thi công đào loại đất này là gì?",
    "options": [
      "γ = 1400 kg/m³; W = 28,6% (đất ẩm), không cần biện pháp xử lý",
      "γ = 1960 kg/m³; W = 40% (đất ướt), cần hạ nước và điện thấm giảm dính",
      "γ = 1960 kg/m³; W = 28,6% (đất ẩm), cần tưới thêm nước bề mặt để giảm độ cứng đất",
      "γ = 1400 kg/m³; W = 40% (đất ướt), cần tưới thêm nước mặt để tăng năng suất đào"
    ],
    "answer": 1,
    "explanation": "Theo Chương 1 (Bài 2), trọng lượng riêng của đất ở trạng thái tự nhiên γ = G/V = 1,96 / 0,001 = 1960 kg/m³ (γ càng lớn càng khó thi công, chi phí càng cao). Độ ẩm của đất W = (G_u − G_kh)/G_kh × 100% = (1,96 − 1,40)/1,40 × 100% = 40%. Vì W > 30% nên thuộc loại đất ướt, gây dính, khó di chuyển và thi công, cần áp dụng biện pháp hạ nước và điện thấm.",
    "sourceRef": "Chương 1 — Bài 2"
  },
  {
    "id": 84,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Khả năng chống xói lở — Lưu tốc cho phép",
    "difficulty": "medium",
    "question": "Một tuyến mương dẫn nước có lưu tốc dòng chảy thiết kế v = 1,2 m/s. Căn cứ bảng lưu tốc cho phép V_cp của các loại đất trong bài giảng Kỹ thuật Thi công I, nhận xét nào dưới đây là đúng?",
    "options": [
      "Đất cát chống xói tốt vì lưu tốc cho phép V_cp = 0,8 ÷ 1,8 m/s",
      "Cả đất cát và đất thịt chắc đều bị xói, phải thi công trong đất đá (V_cp = 2 ÷ 3,5 m/s)",
      "Đất thịt chắc bị xói lở vì có lưu tốc cho phép V_cp = 0,45 ÷ 0,8 m/s",
      "Đất cát bị xói (0,45 ÷ 0,8 m/s); thịt chắc (0,8 ÷ 1,8) và đá đạt yêu cầu"
    ],
    "answer": 3,
    "explanation": "Theo Chương 1 (Bài 2), lưu tốc cho phép V_cp là tốc độ tối đa của dòng chảy không gây xói lở đất: đất cát có V_cp = 0,45 ÷ 0,8 m/s; đất thịt chắc có V_cp = 0,8 ÷ 1,8 m/s; đất đá có V_cp = 2 ÷ 3,5 m/s. Với dòng chảy v = 1,2 m/s, đất cát sẽ bị xói lở còn đất thịt chắc và đất đá đảm bảo chống xói lở.",
    "sourceRef": "Chương 1 — Bài 2"
  },
  {
    "id": 85,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Kích thước đáy và miệng hố đào tập trung",
    "difficulty": "hard",
    "question": "Một móng đơn hình chữ nhật có kích thước kết cấu móng a_m = 2,4 m, b_m = 3,2 m; khoảng mở rộng mỗi bên a_1 = 0,3 m; chiều sâu chôn móng đến đáy móng h = 2,2 m, lớp đệm lót dày h_1 = 0,1 m và hệ số mái dốc m = 0,5. Áp dụng công thức xác định thông số hố đào tập trung trong Chương 2, kích thước đáy hố đào (a × b) và miệng hố đào (c × d) lần lượt là bao nhiêu?",
    "options": [
      "Đáy hố đào 3,2 m × 4,0 m; miệng hố đào 5,5 m × 6,3 m",
      "Đáy hố đào 3,0 m × 3,8 m; miệng hố đào 5,3 m × 6,1 m",
      "Đáy hố đào 3,2 m × 4,0 m; miệng hố đào 4,35 m × 5,15 m",
      "Đáy hố đào 2,9 m × 3,7 m; miệng hố đào 5,1 m × 5,9 m"
    ],
    "answer": 0,
    "explanation": "Theo Chương 2 (Bài 1, mục 1.1), chiều sâu đào đất H = h + h_1 = 2,2 + 0,1 = 2,3 m. Kích thước đáy hố đào: a = a_m + 2a_1 + 0,2 = 2,4 + 2×0,3 + 0,2 = 3,2 m; b = b_m + 2a_1 + 0,2 = 3,2 + 2×0,3 + 0,2 = 4,0 m. Kích thước miệng hố đào: c = a + 2mH = 3,2 + 2×0,5×2,3 = 5,5 m; d = b + 2mH = 4,0 + 2×0,5×2,3 = 6,3 m.",
    "sourceRef": "Chương 2 — Bài 1, Mục 1.1"
  },
  {
    "id": 86,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Khối lượng công trình chạy dài — Phương pháp gần đúng",
    "difficulty": "hard",
    "question": "Một đoạn mương đào chạy dài có chiều dài l = 40 m (< 50 m), bề rộng đáy b = 2 m, hệ số mái dốc m = 1,0; chiều sâu đào tại tiết diện đầu là H₁ = 2,0 m và tiết diện cuối là H₂ = 2,4 m. Tính V₁ theo diện tích trung bình hai đầu, V₂ theo diện tích tiết diện trung bình F_TB và xác định quan hệ đúng với thể tích thực V của đoạn mương?",
    "options": [
      "V₁ = 369,6 m³, V₂ = 371,2 m³ và V₂ > V > V₁",
      "V₁ = 371,2 m³, V₂ = 369,6 m³ và V > V₁ > V₂",
      "V₁ = 371,2 m³, V₂ = 369,6 m³ và V₁ > V > V₂",
      "V₁ = 376,0 m³, V₂ = 369,6 m³ và V₁ = V = V₂"
    ],
    "answer": 2,
    "explanation": "Theo Chương 2 (Bài 1, mục 1.2), diện tích tiết diện hình thang F = (b + mH)·H: F₁ = (2 + 1,0×2,0)×2,0 = 8,0 m²; F₂ = (2 + 1,0×2,4)×2,4 = 10,56 m² ⇒ V₁ = [(F₁ + F₂)/2]·l = [(8,0 + 10,56)/2]×40 = 371,2 m³. Chiều cao trung bình H_TB = (2,0 + 2,4)/2 = 2,2 m ⇒ F_TB = (2 + 1,0×2,2)×2,2 = 9,24 m² ⇒ V₂ = F_TB·l = 9,24×40 = 369,6 m³. Theo phương pháp gần đúng luôn có quan hệ V₁ > V > V₂ (với V thực theo Winkler bằng 370,13 m³).",
    "sourceRef": "Chương 2 — Bài 1, Mục 1.2"
  },
  {
    "id": 87,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Hệ thống thoát nước bề mặt hố móng",
    "difficulty": "easy",
    "question": "Theo Chương 3 (Bài 1, mục 2 — Tiêu nước bề mặt), một hệ thống thoát nước mặt cho hố móng công trình gồm 3 bộ phận cơ bản nào dưới đây?",
    "options": [
      "Ống kim lọc, ống gom nước và máy bơm hút sâu",
      "Rãnh thoát nước, hố gom nước và máy bơm nước",
      "Giếng thấm, ván gỗ chống sụt lở và rãnh ngầm",
      "Cừ lasen, thanh văng ngang và ống dẫn nước cao áp"
    ],
    "answer": 1,
    "explanation": "Theo Chương 3 (Bài 1, mục 2), biện pháp tiêu nước bề mặt gồm đào rãnh, đắp con trạch, rãnh đào lộ thiên và bố trí hệ thống thoát nước mặt cho hố móng gồm 3 bộ phận: (1) Rãnh thoát nước, (2) Hố gom nước và (3) Máy bơm nước.",
    "sourceRef": "Chương 3 — Bài 1, Mục 2"
  },
  {
    "id": 88,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Hạ mực nước ngầm — Đào rãnh ngầm",
    "difficulty": "medium",
    "question": "Khi hạ mực nước ngầm bằng biện pháp đào rãnh ngầm ở chân hố móng, các thông số kỹ thuật và điều kiện áp dụng nào sau đây là ĐÚNG theo bài giảng?",
    "options": [
      "Sâu 0,3–0,5 m, dốc > 0,003; lớp thấm đất sét, dùng cho mọi hố",
      "Sâu 1,5–2,0 m, dốc 0,003–0,005; lớp thấm gồm 70% cát mịn trộn 30% đất pha dẻo",
      "Sâu 0,8–1 m, dốc 0,03–0,04; hiệu quả nhất khi lưu lượng rất lớn và thi công kéo dài",
      "Sâu 0,8–1 m, dốc 0,03–0,04; 50% cát to + 50% sỏi nhỏ, lưu lượng nhỏ"
    ],
    "answer": 3,
    "explanation": "Theo Chương 3 (Bài 2, mục 1.2), biện pháp đào rãnh ngầm ở chân hố móng có chiều sâu 0,8 – 1 m, độ dốc 0,03 – 0,04; lớp dễ thấm cấu tạo gồm 50% cát hạt to + 50% sỏi nhỏ để nước hai bên thấm vào rãnh và theo lớp dẫn nước chảy ra hố thu; áp dụng khi lưu lượng nước nhỏ.",
    "sourceRef": "Chương 3 — Bài 2, Mục 1.2"
  },
  {
    "id": 89,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Hạ mực nước ngầm — Giếng thấm",
    "difficulty": "medium",
    "question": "Trong biện pháp hạ mực nước ngầm bằng giếng thấm đào xung quanh hố móng, phạm vi áp dụng và các yếu tố quyết định độ sâu giếng là gì?",
    "options": [
      "Hố nhỏ, hạ ≤ 4–5 m; sâu phụ thuộc độ cao hút bơm và chiều sâu hạ MNN",
      "Hố diện tích lớn, hạ trên 10 m; sâu chỉ phụ thuộc đường kính ống thép giếng lọc",
      "Mọi hố lưu lượng lớn; sâu giếng cố định 6–15 m không theo máy bơm",
      "Rãnh hẹp không có nước ngầm; sâu giếng lấy bằng dày lớp mao dẫn (0,1–0,5 m)"
    ],
    "answer": 0,
    "explanation": "Theo Chương 3 (Bài 2, mục 1.2), biện pháp giếng thấm đào giếng xung quanh hố móng (có máy bơm và ván gỗ chống sụt lở) có độ sâu giếng phụ thuộc vào độ cao hút nước của máy bơm và chiều sâu hạ mực nước ngầm, áp dụng khi hố móng nhỏ và độ sâu hạ nước ngầm không quá 4 – 5 m.",
    "sourceRef": "Chương 3 — Bài 2, Mục 1.2"
  },
  {
    "id": 90,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Ống giếng lọc & bơm hút sâu",
    "difficulty": "hard",
    "question": "Đối với biện pháp hạ mực nước ngầm bằng ống giếng lọc kết hợp máy bơm hút sâu, thông số cấu tạo ống giếng lọc và trình tự thi công hạ ống giếng nào dưới đây là ĐÚNG theo bài giảng?",
    "options": [
      "Ống nhựa D = 50–100 mm, lọc 1–2 m; đặt ống giếng trước rồi mới khoan lỗ, lắp ống bao ngoài",
      "Thép D = 200–450 mm, lọc 6–15 m; khoan/xói → ống bao → ống giếng → cát sỏi",
      "Thép D = 200–450 mm, lọc 6–15 m; đổ cát sỏi đầy hố khoan rồi đóng ống giếng xuyên qua",
      "Thép D = 500–800 mm, lọc 2–4 m; hạ trực tiếp không cần ống bao"
    ],
    "answer": 1,
    "explanation": "Theo Chương 3 (Bài 2, mục 1.2), giếng lọc có máy bơm hút sâu dùng ống giếng lọc bằng thép D = 200 – 450 mm, phần lọc dài 6 – 15 m (gồm ống bơm, ống bao, ống giếng, lớp dây thép, lưới lọc, cát lọc). Trình tự thi công: đào đất hạ giếng bằng khoan lỗ hoặc xói nước áp lực (nước phun phá lở đất làm ống tự tụt xuống) → đặt ống bao → đặt ống giếng trong ống bao → đổ cát sỏi vào khoảng trống giữa ống bao và ống giếng.",
    "sourceRef": "Chương 3 — Bài 2, Mục 1.2"
  },
  {
    "id": 91,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Ống kim lọc hút nông — Nguyên lý hoạt động",
    "difficulty": "medium",
    "question": "Trong biện pháp hạ mực nước ngầm bằng hệ thống ống kim lọc hút nông, quá trình hạ ống kim lọc vào đất và quá trình hút nước ở giai đoạn sử dụng diễn ra theo nguyên lý nào?",
    "options": [
      "Hạ: đào rãnh đặt kim nằm ngang; dùng: nước tự chảy ra hố thu",
      "Hạ: dùng búa đóng ép kim khô không xói nước; sử dụng: đặt bơm hút sâu bên trong từng kim",
      "Hạ: búa gõ kết hợp phun nước xói lở; sử dụng: bơm hút qua hệ lọc, ống gom",
      "Hạ: khoan lỗ D = 450 mm đặt ống bao ngoài; sử dụng: phun nước đẩy nước ngầm lên mặt đất"
    ],
    "answer": 2,
    "explanation": "Theo Chương 3 (Bài 2, mục 1.2), nguyên lý hoạt động của hệ thống ống kim lọc hút nông gồm 2 giai đoạn: (1) Hạ ống kim lọc: dùng búa gõ để kim cắm vào đất → phun nước xói lở đất ở đầu kim lọc → kim lọc chìm xuống; (2) Sử dụng: bơm hút nước làm nước ngầm ngấm qua hệ thống lọc vào ống hút, được hút lên qua hệ ống gom ra ngoài.",
    "sourceRef": "Chương 3 — Bài 2, Mục 1.2"
  },
  {
    "id": 92,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Làm mốc & quản lý cọc mốc định vị (cọc đơn, giá ngựa)",
    "difficulty": "easy",
    "question": "Trong công tác làm mốc và quản lý cọc mốc định vị công trình (mục 3.2, Chương 3), phát biểu nào sau đây đúng về cọc đơn và giá ngựa?",
    "options": [
      "Cọc đơn gồm 2 cột gỗ nối ván ngang, chính xác nhưng cản trở đi lại",
      "Cọc đơn dùng 1 cọc cho 2 trục giao nhau, ít bị đóng lệch nhưng rất khó bảo quản khi đào",
      "Giá ngựa gồm 2 cọc rời cho mỗi trục, rất ít vướng thi công nhưng dễ bị máy đóng xô lệch",
      "Cọc đơn (2 cọc/trục): ít vướng, dễ lệch; giá ngựa: chính xác, cản trở đi lại"
    ],
    "answer": 3,
    "explanation": "Theo Chương 3 (Bài 3, mục 3.2), có 2 cách làm mốc và quản lý cọc mốc chính: (1) Cọc đơn xác định mỗi trục bởi 2 cọc, ưu điểm ít vướng trong quá trình thi công và dễ bảo quản nhưng nhược điểm dễ bị đóng lệch; (2) Giá ngựa gồm 2 cột gỗ và 1 tấm ván ngang, ưu điểm định vị dễ dàng và chính xác nhưng nhược điểm gây cản trở giao thông phục vụ thi công.",
    "sourceRef": "Chương 3 — Bài 3, Mục 3.2 & TCVN 4447:2012"
  },
  {
    "id": 93,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Chống vách đất — Thi công ván ngang",
    "difficulty": "medium",
    "question": "Khi thi công chống vách đất bằng ván ngang (áp dụng cho rãnh sâu 3 – 5 m, không có hoặc ít nước ngầm, đất có độ dính kết nhỏ), trình tự thực hiện nào sau đây là ĐÚNG theo bài giảng?",
    "options": [
      "Đào 0,5–1 m → ép ván, thanh ngang → hạ từng thân ván, nẹp tạm → thanh văng → tháo nẹp",
      "Đào một lần đạt hết chiều sâu 3–5 m → dựng thanh đứng chính → ghép ván từ đáy lên → lắp văng",
      "Đóng cọc giữ ngoài hố trước → đào hết chiều sâu → ghép ván, thanh giằng",
      "Đào sâu 0,5–1 m → đóng ván dọc xuống đáy → liên kết nẹp ngang → đào tiếp đóng tầng ván dọc"
    ],
    "answer": 0,
    "explanation": "Theo Chương 3 (Bài 4, mục 4.2), trình tự thi công chống vách bằng ván ngang là: đào hố sâu 0,5 – 1 m → ép ván vào 2 bên vách → chống bằng thanh ngang → đào được 1 thân ván thì hạ ván + cọc chống tới đó + sử dụng nẹp đứng tạm thời → hết chiều sâu, đặt nẹp đứng cạnh nẹp tạm thời → chống ngang bằng thanh văng → tháo nẹp tạm thời.",
    "sourceRef": "Chương 3 — Bài 4, Mục 4.2"
  },
  {
    "id": 94,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Chống vách đất cho hố đào sâu",
    "difficulty": "medium",
    "question": "Một công trình nhà cao tầng có nhiều tầng hầm nằm sát các công trình lân cận, có mực nước ngầm cao hơn chiều sâu chôn móng và không thể đào mở mái dốc tự nhiên. Nhóm giải pháp chống vách đất nào dưới đây được bài giảng nêu ra cho trường hợp hố đào sâu?",
    "options": [
      "Chống vách bằng ván ngang kết hợp thanh duỗi và cọc thế đóng ngoài",
      "Chống vách bằng ván dọc gỗ kết hợp nẹp ngang và gối tựa",
      "Tường vây (khoan neo hoặc topdown), cừ lasen hoặc cừ bê tông",
      "Chống vách bằng thanh giằng neo vào hệ cọc giữ đóng quanh hố đào"
    ],
    "answer": 2,
    "explanation": "Theo Chương 3 (Bài 4, mục 4.1 và 4.2), cần chống vách đất khi hố đào sâu không thể đào mở tự nhiên, có công trình lân cận hoặc mực nước ngầm cao hơn chiều sâu chôn móng. Đối với trường hợp hố đào sâu, các biện pháp áp dụng gồm: tường vây + khoan neo, tường vây thi công topdown, cừ lasen hoặc cừ bê tông.",
    "sourceRef": "Chương 3 — Bài 4, Mục 4.1 & 4.2"
  },
  {
    "id": 95,
    "chapter": "ch4",
    "chapterLabel": "Chương 4: Công tác đào đất",
    "topic": "So sánh 4 loại máy làm đất cơ bản",
    "difficulty": "easy",
    "question": "Nhận định nào so sánh đúng phạm vi áp dụng của 4 loại máy làm đất chủ yếu (máy đào gầu thuận, gầu nghịch, máy ủi, máy cạp)?",
    "options": [
      "Gầu thuận đào hố nông ngập nước; gầu nghịch sâu > 5 m khô; máy ủi đất I–II; máy cạp leo dốc lớn",
      "Gầu thuận: sâu > 5 m khô; gầu nghịch: nông, có nước; máy ủi: cấp I–III ≤ 2 m; máy cạp: đất mềm",
      "Gầu thuận và gầu nghịch đều đứng trên bờ; máy ủi chuyển xa > 300 m; máy cạp đào đá cứng cấp IV–V",
      "Máy ủi đào sâu > 5 m mặt bằng hẹp; máy cạp đào dưới nước ngầm; gầu thuận bóc đất thực vật chuyển xa > 300 m"
    ],
    "answer": 1,
    "explanation": "Theo Chương 4: máy đào gầu thuận đứng dưới đáy hố, hiệu quả khi sâu > 5 m, V lớn, không nước ngầm; máy đào gầu nghịch đứng cao hơn cao trình đào, hợp hố móng độc lập, nông và nơi có nước ngầm; máy ủi hợp đất cấp I–III, đào/đắp ≤ 2 m, cự ly ≤ 100–180 m; máy cạp hợp đất cấp I–II (mềm), không leo dốc lớn nên chỉ đào hố nông (đào, vận chuyển, san, đầm sơ bộ).",
    "sourceRef": "Chương 4 — Bài 3, 4, 6 & 7"
  },
  {
    "id": 96,
    "chapter": "ch4",
    "chapterLabel": "Chương 4: Công tác đào đất",
    "topic": "Phân loại máy đào đất",
    "difficulty": "easy",
    "question": "Theo Chương 4 (Bài 2, mục 2.1), phân loại máy đào đất lần lượt theo tính năng làm việc, theo cấu tạo bộ phận di chuyển và theo tính năng của gầu gồm những nhóm nào?",
    "options": [
      "Chu kỳ (1 gầu) và liên tục (nhiều gầu); bánh hơi và bánh xích; gầu thuận và gầu nghịch",
      "Chạy điện và chạy dầu diesel; cố định và tự hành; máy đào gầu cạp đất và bàn gạt mặt bằng",
      "Hạng nhẹ và hạng nặng theo tải trọng; cầu trục và cần trục; máy đào gầu xúc và máy đào gầu ngoạm",
      "Đào nông và đào sâu; bánh thép và bánh hơi; máy đào sơ đồ ngang và sơ đồ dọc"
    ],
    "answer": 0,
    "explanation": "Theo Chương 4 (Bài 2, mục 2.1), máy đào được phân loại theo 3 tiêu chí: (1) Theo tính năng làm việc: hoạt động theo chu kỳ (loại một gầu) và hoạt động liên tục (loại nhiều gầu); (2) Theo cấu tạo bộ phận di chuyển: bánh hơi và bánh xích; (3) Theo tính năng của gầu: máy đào gầu thuận và máy đào gầu nghịch.",
    "sourceRef": "Chương 4 — Bài 2, Mục 2.1"
  },
  {
    "id": 97,
    "chapter": "ch4",
    "chapterLabel": "Chương 4: Công tác đào đất",
    "topic": "Chu trình làm việc của máy đào 1 gầu",
    "difficulty": "easy",
    "question": "Trình tự 6 bước trong một chu kỳ làm việc cơ bản của máy đào một gầu được nêu trong Chương 4 (Bài 2, mục 2.2) là gì?",
    "options": [
      "Hạ gầu → Quay đến vị trí đổ → Xúc đất → Nâng gầu → Đổ đất → Di chuyển sang khoang mới",
      "Xúc đất vào gầu → Quay máy đến vị trí đổ → Nâng gầu → Hạ gầu → Đổ đất vào xe → Quay máy ngược lại",
      "Nâng gầu → Xúc đất vào gầu → Đổ vào xe → Quay máy ngược lại → Hạ gầu → Dừng kiểm tra",
      "Xúc đất → Nâng gầu → Quay đến vị trí đổ → Đổ vào xe → Quay ngược lại → Hạ gầu vào vị trí xúc"
    ],
    "answer": 3,
    "explanation": "Theo Chương 4 (Bài 2, mục 2.2), một chu kỳ làm việc của máy đào một gầu gồm đúng 6 bước tuần tự: Xúc đất vào gầu → Nâng gầu → Quay máy đến vị trí đổ → Đổ đất vào xe vận chuyển → Quay máy ngược lại đến vị trí làm việc → Hạ gầu vào vị trí xúc.",
    "sourceRef": "Chương 4 — Bài 2, Mục 2.2"
  },
  {
    "id": 98,
    "chapter": "ch4",
    "chapterLabel": "Chương 4: Công tác đào đất",
    "topic": "Thông số kỹ thuật máy đào 1 gầu",
    "difficulty": "medium",
    "question": "Một máy đào một gầu có bán kính đào lớn nhất R_max = 10 m, phối hợp đổ đất lên ô tô vận chuyển có chiều cao thùng xe h_xe = 2,7 m. Biết khoảng an toàn giữa gầu và thùng xe là e = 0,8 – 1 m. Giá trị bán kính đào tối ưu R₀ và chiều cao đổ đất tối thiểu h_đổ cần có của máy đào (lấy e = 1,0 m) lần lượt là bao nhiêu?",
    "options": [
      "R₀ = 8,5 m và h_đổ ≥ 3,5 m",
      "R₀ = 9,0 m và h_đổ ≥ 3,7 m",
      "R₀ = 9,0 m và h_đổ ≥ 3,4 m",
      "R₀ = 10,0 m và h_đổ ≥ 3,7 m"
    ],
    "answer": 1,
    "explanation": "Theo Chương 4 (Bài 3, mục 3.2 và Bài 4, mục 4.2), bán kính đào tối ưu của máy đào R₀ = 0,9·R_max = 0,9 × 10 = 9,0 m (dùng để tính chiều rộng khoang đào); điều kiện chiều cao đổ đất lên xe vận chuyển là h_xe + e ≤ h_đổ, với e = 1,0 m suy ra h_đổ ≥ 2,7 + 1,0 = 3,7 m.",
    "sourceRef": "Chương 4 — Bài 3, Mục 3.2 & Bài 4, Mục 4.2"
  },
  {
    "id": 99,
    "chapter": "ch4",
    "chapterLabel": "Chương 4: Công tác đào đất",
    "topic": "Máy đào gầu thuận — Sơ đồ đào dọc đổ sau",
    "difficulty": "hard",
    "question": "Một máy đào gầu thuận có bán kính đào tối ưu R₀ = 10 m thi công theo sơ đồ đào dọc đổ sau, với khoảng di chuyển máy khi đến vị trí đào mới l_n = 6 m. Áp dụng công thức tính chiều rộng khoang đào tiêu chuẩn B = 2·√(R₀² − l_n²), giá trị B bằng bao nhiêu và đặc điểm ảnh hưởng tới năng suất của sơ đồ này là gì?",
    "options": [
      "B = 8 m; máy đào quay góc nhỏ nên tăng năng suất làm việc",
      "B = 16 m; máy đào quay góc nhỏ nên tăng năng suất",
      "B = 16 m; quay góc lớn nên tăng thời gian đổ, giảm năng suất",
      "B = 20 m; máy đào di chuyển dích dắc với bước nhỏ hơn 0,8·R₀ ở khoang mở rộng"
    ],
    "answer": 2,
    "explanation": "Theo Chương 4 (Bài 3, mục 3.3), chiều rộng khoang đào tiêu chuẩn khi đào dọc đổ sau là B = 2·√(R₀² − l_n²) = 2·√(10² − 6²) = 2·√64 = 16 m (tỷ số B/R₀ = 1,6 nằm trong khoảng tiêu chuẩn 1,5 ÷ 1,9·R₀). Nhược điểm của sơ đồ đào dọc đổ sau là máy đào phải quay góc lớn làm tăng thời gian đổ và giảm năng suất.",
    "sourceRef": "Chương 4 — Bài 3, Mục 3.3"
  },
  {
    "id": 100,
    "chapter": "ch4",
    "chapterLabel": "Chương 4: Công tác đào đất",
    "topic": "Máy đào gầu thuận — Sơ đồ đào ngang",
    "difficulty": "medium",
    "question": "Đối với máy đào gầu thuận, sơ đồ đào ngang được áp dụng cho khoang đào rộng B > 2,5·R₀. Phát biểu nào dưới đây mô tả ĐÚNG đặc điểm làm việc của sơ đồ đào ngang?",
    "options": [
      "Máy đi ngang, trục gầu ⊥ trục đi; xe // hoặc ⊥ trục đi; năng suất thấp, độ ổn định nhỏ",
      "Máy đi dích dắc dọc hố đào, trục gầu song song trục máy; năng suất cao nhất",
      "Máy đứng trên bờ hố lùi theo trục, xe chỉ đỗ sau máy; độ ổn định khi làm việc rất cao",
      "Máy đào tuần tự theo bậc từ trên xuống dưới với chiều sâu mỗi bậc H_đ = h_đổ − (h_ôtô + 0,8 m)"
    ],
    "answer": 0,
    "explanation": "Theo Chương 4 (Bài 3, mục 3.3), khi khoang đào rộng B > 2,5·R₀, máy đào gầu thuận dùng sơ đồ đào ngang: máy di chuyển theo phương ngang, trục gầu vuông góc (⊥) trục di chuyển máy, xe vận chuyển bố trí song song (//) hoặc vuông góc (⊥) trục di chuyển; sơ đồ này có năng suất thấp và độ ổn định khi đứng làm việc nhỏ.",
    "sourceRef": "Chương 4 — Bài 3, Mục 3.3"
  },
  {
    "id": 101,
    "chapter": "ch4",
    "chapterLabel": "Chương 4: Công tác đào đất",
    "topic": "Lựa chọn máy đào theo điều kiện công trường",
    "difficulty": "medium",
    "question": "Trên công trường có 3 hạng mục đào đất: (I) Hố móng lớn sâu 7 m, mặt bằng rộng, đáy hố ổn định, không có nước ngầm; (II) Các hố móng độc lập, nông, có nước ngầm; (III) Nạo vét lòng hồ, nền bùn lầy ngập nước cần tầm với lớn. Thứ tự lựa chọn loại máy đào một gầu phù hợp nhất cho (I), (II), (III) lần lượt là gì?",
    "options": [
      "(I) Máy đào gầu nghịch — (II) Máy đào gầu thuận — (III) Máy đào gầu dây",
      "(I) Máy đào gầu dây — (II) Máy đào gầu thuận — (III) Máy đào gầu nghịch",
      "(I) Máy đào gầu thuận — (II) Máy đào gầu dây — (III) Máy đào gầu nghịch",
      "(I) Máy đào gầu thuận — (II) Máy đào gầu nghịch — (III) Máy đào gầu dây"
    ],
    "answer": 3,
    "explanation": "Theo Chương 4 (Bài 3, 4 và 5): máy đào gầu thuận hiệu quả khi mặt bằng rộng, đáy hố ổn định, không có nước ngầm, sâu > 5 m và khối lượng lớn (I); máy đào gầu nghịch đứng cao hơn cao trình đào nên phù hợp hố móng độc lập, nông và dùng được nơi có nước ngầm (II); máy đào gầu dây có bán kính và độ sâu lớn (R_max = 60 m, H_max(-) = 15 m), phù hợp hố ngập nước, bùn lầy, đất yếu và nạo vét sông hồ (III).",
    "sourceRef": "Chương 4 — Bài 3 (3.1), Bài 4 (4.1) & Bài 5 (5.1)"
  },
  {
    "id": 102,
    "chapter": "ch4",
    "chapterLabel": "Chương 4: Công tác đào đất",
    "topic": "Máy đào gầu dây — Thông số & Sơ đồ đào",
    "difficulty": "medium",
    "question": "Đối với máy đào gầu dây, ý nghĩa các thông số kỹ thuật R₁, R₂, H₁, H₂ và cách xử lý đất đào theo các sơ đồ đào ngang, đào dọc, đào nhiều rãnh trong bài giảng là gì?",
    "options": [
      "R₁: bán kính đào min, H₁: cao đào dương; đổ thẳng vào xe ở đáy hố ngập nước",
      "R₁: quăng gầu max, R₂: đổ đất, H₁: sâu đào max, H₂: cao đổ max; đổ đống rồi xúc lên xe",
      "R₁ là bán kính đào tối ưu 0,9·R_max, H₁ là chiều cao bậc; chỉ dùng sơ đồ đào dọc đổ bên",
      "R₁ là bước di chuyển của máy, H₂ là chiều cao thùng xe vận chuyển; đất san bằng bàn gạt trước máy"
    ],
    "answer": 1,
    "explanation": "Theo Chương 4 (Bài 5, mục 5.2 và 5.3), máy đào gầu dây có các thông số: R₁ — bán kính quăng gầu lớn nhất, R₂ — bán kính đổ đất, H₁ — chiều sâu đào lớn nhất, H₂ — chiều cao đổ đất lớn nhất. Theo các sơ đồ đào ngang, đào dọc, đào theo nhiều rãnh, đất đào được đổ thành đống sau máy hoặc dọc khoang đào rồi xúc lên xe vận chuyển.",
    "sourceRef": "Chương 4 — Bài 5, Mục 5.2 & 5.3"
  },
  {
    "id": 103,
    "chapter": "ch4",
    "chapterLabel": "Chương 4: Công tác đào đất",
    "topic": "Tối ưu chu kỳ & Số ca máy đào 1 gầu",
    "difficulty": "hard",
    "question": "Một hố móng có khối lượng đất đào nguyên thổ V = 2880 m³ được thi công bằng một máy đào một gầu có q = 0,6 m³, hệ số xúc đất K_s = 1,0, độ tơi ban đầu ρ₀ = 1,2, hệ số sử dụng thời gian K_t = 0,8 và Z = 8 giờ/ca. Khi cải thiện vị trí đỗ ô tô giúp giảm chu kỳ hoạt động T_ck từ 24 s xuống 20 s, năng suất thực tế P_TD tăng thêm bao nhiêu m³/ca và số ca máy cần thiết giảm đi mấy ca?",
    "options": [
      "Năng suất thực tế tăng thêm 96 m³/ca (từ 480 lên 576 m³/ca); số ca máy giảm đi 1 ca (từ 6 xuống 5 ca)",
      "Năng suất thực tế tăng thêm 120 m³/ca (từ 600 lên 720 m³/ca); số ca máy giảm đi 0,8 ca (từ 4,8 xuống 4 ca)",
      "Năng suất thực tế tăng thêm 15 m³/ca (từ 75 lên 90 m³/ca); số ca máy giảm đi 6 ca",
      "Năng suất thực tế tăng thêm 115,2 m³/ca (từ 576 lên 691,2 m³/ca); số ca máy giảm đi 1 ca"
    ],
    "answer": 0,
    "explanation": "Theo Chương 4 (Bài 5, mục 5.4), P_KT = (3600/T_ck)·q·(K_s/ρ₀) và P_TD = P_KT·Z·K_t. Khi T_ck = 24 s: P_KT1 = (3600/24)×0,6×(1,0/1,2) = 75 m³/h ⇒ P_TD1 = 75×8×0,8 = 480 m³/ca, số ca máy N₁ = 2880/480 = 6 ca. Khi T_ck = 20 s: P_KT2 = (3600/20)×0,6×(1,0/1,2) = 90 m³/h ⇒ P_TD2 = 90×8×0,8 = 576 m³/ca, số ca máy N₂ = 2880/576 = 5 ca. Vậy năng suất tăng thêm 576 − 480 = 96 m³/ca và giảm được 6 − 5 = 1 ca máy.",
    "sourceRef": "Chương 4 — Bài 5, Mục 5.4"
  },
  {
    "id": 104,
    "chapter": "ch4",
    "chapterLabel": "Chương 4: Công tác đào đất",
    "topic": "Máy ủi — Sơ đồ đào đất",
    "difficulty": "medium",
    "question": "Trong các sơ đồ làm việc của máy ủi (Chương 4, Bài 6, mục 6.2), điều kiện áp dụng đúng của sơ đồ 'đào thẳng về lùi', 'đào đổ bên' và 'đào hình số tám' là gì?",
    "options": [
      "Thẳng về lùi: > 300 m; đổ bên: đắp giữa hai đào; số tám: san đồi, làm đường",
      "Thẳng về lùi: đào giữa hai đắp; đổ bên: 10÷50 m; số tám: chỉ dùng đất cứng cấp IV",
      "Thẳng về lùi: 10÷50 m đổ/lấp hố; đổ bên: san đồi/mặt bằng; số tám: đào-đắp xen kẽ hai đầu",
      "Cả ba sơ đồ đều áp dụng cho công trình có cự ly vận chuyển > 180 m và chiều sâu đào vượt trên 5 m"
    ],
    "answer": 2,
    "explanation": "Theo Chương 4 (Bài 6, mục 6.2), máy ủi có 3 sơ đồ đào đất chính: (1) Đào thẳng về lùi: đào và vận chuyển đất 10 ÷ 50 m để đổ hay lấp các hố sâu, rãnh đào; (2) Đào đổ bên: san đồi, làm đường, lấp vũng sâu, rãnh đào, san bằng mặt đất; (3) Đào hình số tám: nơi đắp nằm giữa hai nơi đào hoặc nơi đào nằm giữa hai nơi đắp.",
    "sourceRef": "Chương 4 — Bài 6, Mục 6.2"
  },
  {
    "id": 105,
    "chapter": "ch4",
    "chapterLabel": "Chương 4: Công tác đào đất",
    "topic": "Máy cạp — Đặc điểm, cách xúc hình thang & sơ đồ con thoi",
    "difficulty": "easy",
    "question": "Phát biểu nào dưới đây là ĐÚNG về đặc điểm, cách xúc đất và sơ đồ di chuyển của máy cạp theo Chương 4 (Bài 7)?",
    "options": [
      "Leo dốc rất tốt nên chuyên dùng đào hố móng sâu trên 5 m trong khu vực đô thị",
      "Sơ đồ đào hình elip giúp bánh xe lâu hư hỏng nhất vì máy liên tục đổi chiều quay",
      "Xúc hình thang chỉ cho cát rời; sơ đồ con thoi áp dụng cho cự ly vận chuyển > 300 m ở công trình dài",
      "Đào, vận chuyển, san, đầm sơ bộ; hình thang: đất dính; con thoi: bóc đất thực vật đổ đi"
    ],
    "answer": 3,
    "explanation": "Theo Chương 4 (Bài 7, mục 7.1, 7.2 và 7.3), máy cạp thực hiện tổng hợp: đào đất, vận chuyển/đem đi đổ, san bằng và đầm sơ bộ nền đất đắp (không leo được dốc lớn nên chỉ đào hố nông, gồm loại rơ-moóc và tự hành). Cách xúc lớp mỏng đều hình thang dùng cho các loại đất dính khác nhau. Sơ đồ hình elip quay 1 chiều nên bánh xe chóng hư hỏng; còn sơ đồ hình con thoi (2 lần xúc, 2 lần đổ) áp dụng khi bóc lớp đất thực vật trên mặt nền công trình đem đổ nơi khác.",
    "sourceRef": "Chương 4 — Bài 7, Mục 7.1, 7.2 & 7.3"
  },
  {
    "id": 106,
    "chapter": "ch4",
    "chapterLabel": "Chương 4: Công tác đào đất",
    "topic": "Năng suất thực dụng & Biện pháp tăng năng suất máy cạp",
    "difficulty": "hard",
    "question": "Một máy cạp có dung tích gầu q = 10 m³, hệ số đầy gầu K_s = 0,9, hệ số tơi ban đầu ρ₀ = 1,2, làm việc Z = 8 giờ/ca với K_t = 0,8. Các đoạn đường và vận tốc trong một chu kỳ gồm: cạp l₁ = 20 m (v₁ = 1,0 m/s), vận chuyển l₂ = 160 m (v₂ = 4,0 m/s), rải đất l₃ = 30 m (v₃ = 1,5 m/s), trở về l₄ = 150 m (v₄ = 5,0 m/s) và t₀ = 10 s. Năng suất thực dụng P_TD của máy cạp bằng bao nhiêu và biện pháp nào giúp tăng năng suất máy cạp?",
    "options": [
      "P_TD = 1728 m³/ca; tăng năng suất bằng cách cho máy vừa cạp đất vừa leo dốc",
      "P_TD = 1440 m³/ca; cạp xuống dốc, đào sâu nhất, tăng sức kéo, san đường, xới đất cứng",
      "P_TD = 1200 m³/ca; chạy giật lùi tránh quay đầu và lắp thêm hai cánh vào bàn gạt phía trước",
      "P_TD = 1440 m³/ca; giảm chiều sâu cạp nhỏ nhất và tăng độ dốc đường vận chuyển"
    ],
    "answer": 1,
    "explanation": "Theo Chương 4 (Bài 7, mục 7.4 và 7.5), chu kỳ hoạt động T_ck = l₁/v₁ + l₂/v₂ + l₃/v₃ + l₄/v₄ + t₀ = 20/1,0 + 160/4,0 + 30/1,5 + 150/5,0 + 10 = 20 + 40 + 20 + 30 + 10 = 120 s. Năng suất thực dụng P_TD = (3600·Z·q·K_s·K_t)/(T_ck·ρ₀) = (3600×8×10×0,9×0,8)/(120×1,2) = 207360 / 144 = 1440 m³/ca. Các biện pháp tăng năng suất máy cạp gồm: vừa cạp đất vừa xuống dốc, làm việc với chiều sâu đào lớn nhất có thể, tăng sức kéo, san phẳng đường đi, chọn máy cạp phù hợp và xới tơi đất cứng trước.",
    "sourceRef": "Chương 4 — Bài 7, Mục 7.4 & 7.5"
  },
  {
    "id": 107,
    "chapter": "ch5",
    "chapterLabel": "Chương 5: Đắp và đầm đất",
    "topic": "Nguyên tắc đắp đất theo từng lớp",
    "difficulty": "easy",
    "question": "Tại sao khi san và đắp đất nền phải đắp thành từng lớp kết hợp với đầm chặt?",
    "options": [
      "Giảm khối lượng đất vận chuyển về công trường và giữ nguyên độ ẩm tự nhiên",
      "Vì chiều sâu tác dụng của đầm có hạn; đổ dày thì lớp dưới rỗng, gây lún lệch và mất ổn định",
      "Ngăn nước ngầm dâng mao dẫn vượt quá cao trình mặt nền thiết kế sau khi thi công xong công trình",
      "Để máy đào di chuyển trực tiếp lên mặt khối đắp mà không cần làm đường công vụ"
    ],
    "answer": 1,
    "explanation": "Theo Chương 5 (Bài 1, mục 1.6), khi san/đắp đất phải đắp thành từng lớp, đầm đạt yêu cầu rồi mới đắp lớp tiếp theo đến cao trình thiết kế vì chiều sâu tác dụng của thiết bị đầm có giới hạn; nếu đổ dày một lần thì lớp đất phía dưới không chặt, để lại nhiều lỗ rỗng gây lún không đều và mất ổn định công trình sau này.",
    "sourceRef": "Chương 5 — Bài 1, Mục 1.6"
  },
  {
    "id": 108,
    "chapter": "ch5",
    "chapterLabel": "Chương 5: Đắp và đầm đất",
    "topic": "Quy trình thi công đắp và đầm đất",
    "difficulty": "easy",
    "question": "Trình tự 6 bước đúng của quy trình thi công đắp và đầm đất theo bài giảng là gì?",
    "options": [
      "Chuẩn bị đất đắp → Xử lý bề mặt → Đắp đất theo lớp và đầm → Xác định độ ẩm và đầm thí nghiệm → Kiểm tra chất lượng → Nghiệm thu",
      "Xử lý bề mặt → Xác định độ ẩm và đầm thí nghiệm → Chuẩn bị đất đắp → Đắp đất theo lớp và đầm → Nghiệm thu → Kiểm tra chất lượng",
      "Xử lý bề mặt → Chuẩn bị đất đắp → Xác định độ ẩm và đầm thí nghiệm → Đắp đất theo lớp và đầm → Kiểm tra chất lượng → Nghiệm thu",
      "Chuẩn bị đất đắp → Xác định độ ẩm và đầm thí nghiệm → Xử lý bề mặt → Đắp đất theo lớp và đầm → Kiểm tra chất lượng → Nghiệm thu"
    ],
    "answer": 2,
    "explanation": "Theo sơ đồ quy trình thi công đắp và đầm đất tại Mục 1.2, 6 bước thực hiện lần lượt là: (1) Xử lý bề mặt → (2) Chuẩn bị đất đắp → (3) Xác định độ ẩm + Đầm thí nghiệm → (4) Đắp đất theo lớp + Đầm → (5) Kiểm tra chất lượng → (6) Nghiệm thu.",
    "sourceRef": "Chương 5 — Bài 1, Mục 1.2"
  },
  {
    "id": 109,
    "chapter": "ch5",
    "chapterLabel": "Chương 5: Đắp và đầm đất",
    "topic": "Yêu cầu và các loại đất dùng để đắp",
    "difficulty": "easy",
    "question": "Đất dùng để đắp nền công trình cần đáp ứng yêu cầu kỹ thuật nào và thường bao gồm những loại đất nào?",
    "options": [
      "Ổn định, đủ cường độ, sạch tạp chất, đủ ẩm, nhanh chặt; cát, sét, pha, đất lẫn sỏi",
      "Độ ẩm bão hòa > 30%, cho phép lẫn rễ cây < 10%; dùng đất bùn, than bùn, hữu cơ",
      "Chỉ cần tơi xốp ban đầu lớn, bỏ qua ẩm và tạp chất; chỉ dùng sét dẻo và đất bụi khô",
      "Không thấm nước hoàn toàn ở mọi chiều sâu, không cần đầm lớp; dùng đất thực vật, cát chảy, đá hộc"
    ],
    "answer": 0,
    "explanation": "Theo Mục 1.4 (Đất dùng để đắp), đất đắp phải đảm bảo ổn định và cường độ, không lẫn tạp chất, có độ ẩm thích hợp và khi đầm nén nhanh chóng đạt đến độ chặt thiết kế; các loại đất thường dùng gồm cát, sét, sét pha cát, cát pha sét và đất lẫn sỏi.",
    "sourceRef": "Chương 5 — Bài 1, Mục 1.4"
  },
  {
    "id": 110,
    "chapter": "ch5",
    "chapterLabel": "Chương 5: Đắp và đầm đất",
    "topic": "Bản chất đầm đất và thông số đất pha sét",
    "difficulty": "medium",
    "question": "Về bản chất của công tác đầm đất và bảng trị số độ ẩm khống chế cùng khối lượng thể tích lớn nhất khi đầm nén đối với nhóm đất pha sét, nhận định nào sau đây chính xác?",
    "options": [
      "Đẩy hạt đất ra ngoài tăng rỗng; pha sét nhẹ W = 17–23% (1,58–1,78), cao hơn bụi (12–18%)",
      "Tăng biến dạng, giảm mật độ hạt; pha sét nặng W = 8–12%, khối lượng thể tích max 1,75–1,95",
      "Chỉ đẩy khí, không ảnh hưởng nước; cả ba loại đất pha sét nhẹ, nặng, bụi đều có chung W = 15–22% khi đầm nén",
      "Đẩy khí/nước tăng chặt, cường độ; nhẹ 12–18% (1,65–1,85), nặng 15–22% (1,6–1,8), bụi 17–23% (1,58–1,78)"
    ],
    "answer": 3,
    "explanation": "Theo Mục 2.1 (Bản chất đầm đất), tải trọng thiết bị đầm tác dụng lên bề mặt đất giúp đẩy không khí, nước ra ngoài → tăng độ chặt → tăng mật độ hạt → cường độ đất tăng và biến dạng giảm. Theo bảng độ ẩm khống chế: đất pha sét nhẹ 12 – 18% (1,65 – 1,85), đất pha sét nặng 15 – 22% (1,6 – 1,8) và đất pha sét bụi 17 – 23% (1,58 – 1,78).",
    "sourceRef": "Chương 5 — Bài 2, Mục 2.1"
  },
  {
    "id": 111,
    "chapter": "ch5",
    "chapterLabel": "Chương 5: Đắp và đầm đất",
    "topic": "Các yếu tố ảnh hưởng đến công tác đầm",
    "difficulty": "medium",
    "question": "Theo bài giảng, 5 yếu tố cơ bản ảnh hưởng trực tiếp đến hiệu quả của công tác đầm đất là gì?",
    "options": [
      "Độ ẩm, hướng gió, diện tích mặt bằng đắp, chiều cao công trình và loại máy đào vận chuyển đất",
      "Độ ẩm, các thông số tải trọng, tốc độ đầm, thời gian đầm và loại đất đầm",
      "Nhiệt độ không khí, hàm lượng hữu cơ, tốc độ đầm, chiều sâu mực nước ngầm và chiều dài tuyến đầm",
      "Các thông số tải trọng, chiều dài rơ-moóc vận chuyển, độ sâu hố đào, thời gian đầm và hệ số tơi ban đầu"
    ],
    "answer": 1,
    "explanation": "Theo Mục 2.2 (Các yếu tố ảnh hưởng đến công tác đầm — Slide 12), có 5 yếu tố ảnh hưởng đến công tác đầm đất: độ ẩm, các thông số tải trọng, tốc độ đầm, thời gian đầm và loại đất đầm.",
    "sourceRef": "Chương 5 — Bài 2, Mục 2.2"
  },
  {
    "id": 112,
    "chapter": "ch5",
    "chapterLabel": "Chương 5: Đắp và đầm đất",
    "topic": "Đầm thủ công: Đầm gỗ 2 người & chiều dày lớp đầm",
    "difficulty": "medium",
    "question": "Trong kỹ thuật đầm đất thủ công, thông số trọng lượng của đầm gỗ 2 người đầm, chiều dày lớp đất đầm tương ứng với các cấp trọng lượng đầm 30 ÷ 40 kg và 75 ÷ 100 kg, cùng yêu cầu chuẩn bị đất trước khi đầm nào sau đây là đúng?",
    "options": [
      "Gỗ 2 người: 20–25 kg; 30÷40 kg: 15 cm; 75÷100 kg: 25 cm; nhặt tạp chất, tưới nếu khô",
      "Gỗ 2 người 35–45 kg; 30÷40 kg dày 20 cm, 75÷100 kg dày 35 cm; đất khô không cần tưới",
      "Gỗ 2 người 10–15 kg; 30÷40 kg dày 10 cm, 75÷100 kg dày 20 cm; rải dày đầm một lượt",
      "Gỗ 2 người nặng 20–25 kg; 30÷40 kg lớp 25 cm, 75÷100 kg lớp 40 cm; đất ướt được phép đầm ngay"
    ],
    "answer": 0,
    "explanation": "Theo Mục 2.2 (Kỹ thuật đầm đất thủ công): đầm gỗ 2 người đầm có trọng lượng 20 – 25 kg; bảng chiều dày lớp đầm quy định trọng lượng 5 ÷ 10 kg → 10 cm, 30 ÷ 40 kg → 15 cm, 60 ÷ 70 kg → 20 cm và 75 ÷ 100 kg → 25 cm. Kỹ thuật đầm yêu cầu rải từng lớp mỏng, vệ sinh đất (nhặt rễ cây, tạp chất), điều chỉnh độ ẩm (đất khô tưới nước, đất ướt xới lên làm khô) và đầm nhiều lượt không bỏ sót.",
    "sourceRef": "Chương 5 — Bài 2, Mục 2.2"
  },
  {
    "id": 113,
    "chapter": "ch5",
    "chapterLabel": "Chương 5: Đắp và đầm đất",
    "topic": "Đầm lăn nhẵn mặt và sơ đồ quay tròn",
    "difficulty": "medium",
    "question": "Khi sử dụng đầm lăn nhẵn mặt (và đầm lăn có vấu) với tải trọng Q = 4 – 20 tấn trong thi công đầm đất cơ giới, đặc điểm điều chỉnh tải trọng, chiều dày lớp đầm và sơ đồ di chuyển cho đầm lăn máy kéo nào sau đây là đúng?",
    "options": [
      "Quả lăn đúc đặc không đổi tải; 3÷4 tấn: 25÷35 cm; 15÷20 tấn: 40÷50 cm; đi tiến lùi",
      "Chứa cát/nước; chỉ dùng sét bão hòa; 3÷4 tấn: 5÷10 cm; máy kéo dùng sơ đồ tiến lùi",
      "Đổi tải bằng gắn thêm đối trọng bê tông ngoài; 15÷20 tấn dày 10÷20 cm; máy kéo đi theo sơ đồ quay tròn",
      "Chứa cát/nước đổi tải, đất rời/ít dính; 3÷4 tấn: 10÷20 cm; 15÷20 tấn: 25÷35 cm; quay tròn"
    ],
    "answer": 3,
    "explanation": "Theo Mục 2.3 (Kỹ thuật đầm đất cơ giới), đầm lăn nhẵn mặt có quả lăn chứa cát/nước để tăng hoặc giảm tải trọng, Q = 4 – 20 tấn phù hợp đầm đất rời/ít dính, trong đó loại Q = 3 ÷ 4 tấn đầm lớp dày 10 ÷ 20 cm và loại Q = 15 ÷ 20 tấn đầm lớp dày 25 ÷ 35 cm. Về sơ đồ đầm, sơ đồ quay tròn áp dụng cho đầm lăn máy kéo (còn sơ đồ tiến lùi áp dụng cho đầm lăn tự hành).",
    "sourceRef": "Chương 5 — Bài 2, Mục 2.3"
  },
  {
    "id": 114,
    "chapter": "ch5",
    "chapterLabel": "Chương 5: Đắp và đầm đất",
    "topic": "Thông số kỹ thuật của đầm chày (đầm nện)",
    "difficulty": "medium",
    "question": "Đầm chày (đầm nện) trong thi công đầm đất cơ giới có cấu tạo, nguyên lý làm việc, phạm vi loại đất và chiều dày lớp đất đầm như thế nào?",
    "options": [
      "Quả nặng 0,5–1 tấn treo cần trục, nâng 1–2 m thả rơi; chỉ đầm đất rời 0,3–0,5 m",
      "Quả nặng 5–8 tấn gắn động cơ lệch tâm rung mặt; chỉ đầm đất dính dày 1,2–1,5 m",
      "Thép/bê tông 1,5–4 tấn + cần trục, rơi 3–5 m; rời/dính/đá; cát 0,8–1 m, dính 0,6–0,8 m",
      "Quả nặng thép 1,5–4 tấn nâng cao 3–5 m thả rơi; chỉ đầm đất đá, dính 0,8–1 m và cát 0,6–0,8 m"
    ],
    "answer": 2,
    "explanation": "Theo Mục 2.3 (Đầm chày - đầm nện), thiết bị sử dụng quả nặng bằng thép hoặc bê tông Q = 1,5 – 4 tấn kết hợp cần trục, nâng lên độ cao 3 – 5 m rồi thả rơi xuống đất; đầm được cả đất rời, đất dính và đất đá đắp; độ dày lớp đất đầm đối với cát là 0,8 – 1 m và đối với đất dính là 0,6 – 0,8 m.",
    "sourceRef": "Chương 5 — Bài 2, Mục 2.3"
  },
  {
    "id": 115,
    "chapter": "ch5",
    "chapterLabel": "Chương 5: Đắp và đầm đất",
    "topic": "Tình huống đầm rung sỏi cuội, đắp đất không thoát nước & kiểm tra chất lượng",
    "difficulty": "hard",
    "question": "Trên công trường cần thi công hai hạng mục: (1) đầm nền sỏi cuội dày 1 ÷ 1,2 m và xử lý tầng đất rời sâu hơn; (2) đắp toàn bộ một khu nền bằng một loại đất không thoát nước. Giải pháp thi công và phương pháp kiểm tra độ chặt, độ ẩm theo TCVN 4447:2012 nào sau đây đúng với bài giảng?",
    "options": [
      "(1) Chân cừu 3÷4 tấn không tưới; (2) đắp liên tục một lần; kiểm tra bằng mắt thường",
      "(1) Đầm rung mặt/sâu, tưới nước; (2) xen kẽ lớp thoát nước mỏng; kiểm tra dao đai hoặc đốt cồn",
      "(1) Đầm gỗ 4 người 60–70 kg; (2) lớp không thoát nước trên cát mỏng hơn mao dẫn; thử PDA",
      "(1) Bánh hơi 5–8 lượt đất khô; (2) không xen lớp thoát nước, chạy nhanh đầu/cuối; kiểm tra bằng đo độ chối"
    ],
    "answer": 1,
    "explanation": "Theo Mục 1.6, khi đắp một loại đất không thoát nước cần bố trí xen kẽ một vài lớp thoát nước mỏng. Theo Mục 2.3, đầm rung gồm đầm rung mặt (đầm sỏi cuội đạt chiều dày 1 ÷ 1,2 m; cát 0,3 ÷ 1,5 m) và đầm rung sâu, đồng thời phải tưới nước cho đất rời khi dùng đầm rung. Theo Mục 2.4 (TCVN 4447:2012), các phương pháp xác định độ chặt và độ ẩm đất là dao đai, đốt cồn…",
    "sourceRef": "Chương 5 — Bài 1, Mục 1.6 & Bài 2, Mục 2.3, 2.4 (TCVN 4447:2012)"
  },
  {
    "id": 116,
    "chapter": "ch5",
    "chapterLabel": "Chương 5: Đắp và đầm đất",
    "topic": "Bài toán kiểm tra độ chặt đất pha sét nhẹ bằng dao đai",
    "difficulty": "hard",
    "question": "Lấy mẫu kiểm tra một lớp nền đất pha sét nhẹ đã đầm theo TCVN 4447:2012 bằng dao đai có thể tích V = 1000 cm³. Khối lượng mẫu đất trước khi sấy khô q_ẩm = 1932 g, sau khi sấy khô q_khô = 1680 g; biết dung trọng khô lớn nhất thí nghiệm γ_kmax = 1,75 g/cm³. Kết quả tính dung trọng khô thực tế γ_khô, độ ẩm W, hệ số đầm chặt K và đánh giá nào sau đây là chính xác?",
    "options": [
      "γ_khô = 1,932 g/cm³; W = 13,0%; K ≈ 1,10 ≥ 0,95 — đạt nhưng phải xới lên phơi khô đất",
      "γ_khô = 1,68 g/cm³; W = 13,0%; K = 0,96 — chưa đạt vì độ ẩm ngoài vùng đất pha sét nhẹ",
      "γ_khô = 1,68 g/cm³; W = 15,0%; K = 0,96 — chưa đạt do K < 0,98, cần tăng số lượt đầm",
      "γ_khô = 1,68 g/cm³; W = 15,0%; K = 0,96 ≥ 0,95 — đạt độ ẩm (12–18%) và đạt độ chặt"
    ],
    "answer": 3,
    "explanation": "Áp dụng các công thức tại Mục 2.4 (TCVN 4447:2012): γ_khô = q_khô / V = 1680 / 1000 = 1,68 g/cm³; W = (q_ẩm - q_khô) / q_khô = (1932 - 1680) / 1680 = 252 / 1680 = 0,15 = 15,0% (nằm trong khoảng độ ẩm khống chế 12 – 18% của đất pha sét nhẹ ở Mục 2.1); hệ số đầm chặt K = γ_ktt / γ_kmax = 1,68 / 1,75 = 0,96 ≥ 0,95 nên lớp đất đầm đạt yêu cầu nghiệm thu.",
    "sourceRef": "Chương 5 — Bài 2, Mục 2.1 & 2.4 (TCVN 4447:2012)"
  },
  {
    "id": 117,
    "chapter": "ch6",
    "chapterLabel": "Chương 6: Đóng cọc và ván cừ",
    "topic": "Phân loại cọc theo mục đích và phương pháp thi công",
    "difficulty": "easy",
    "question": "Theo bài giảng Chương 6, cách phân loại cọc theo mục đích sử dụng và theo phương pháp thi công nào sau đây là đầy đủ và chính xác?",
    "options": [
      "Mục đích: cọc gia cố nền, chịu lực; thi công: cọc ép, cọc đóng (đóng rung), cọc rung, cọc nhồi (khô, ướt, baret)",
      "Mục đích sử dụng gồm cọc chống thấm và cọc ván cừ; thi công chỉ gồm hai loại chính là cọc đóng búa treo và cọc khoan nhồi khô",
      "Mục đích sử dụng gồm cọc gỗ và cọc bê tông cốt thép; thi công gồm cọc tiết diện vuông, cọc tròn và cọc thép hình chữ I cán nóng",
      "Mục đích sử dụng gồm cọc tạm thời và cọc vĩnh cửu; thi công chỉ gồm hai nhóm là cọc ép thủy lực và cọc khoan dẫn bằng nước"
    ],
    "answer": 0,
    "explanation": "Theo Chương 6 (Bài 1, Mục 1.1), phân loại cọc theo mục đích sử dụng gồm cọc gia cố nền và cọc chịu lực; phân loại theo phương pháp thi công gồm cọc ép, cọc đóng (cọc đóng rung), cọc rung và cọc nhồi (nhồi khô, nhồi ướt, cọc baret).",
    "sourceRef": "Chương 6 — Bài 1, Mục 1.1"
  },
  {
    "id": 118,
    "chapter": "ch6",
    "chapterLabel": "Chương 6: Đóng cọc và ván cừ",
    "topic": "Đặc điểm, kích thước và cấu tạo cọc gỗ",
    "difficulty": "easy",
    "question": "Khi sử dụng cọc gỗ trong thi công nền móng, mục đích sử dụng, điều kiện áp dụng và yêu cầu kích thước, cấu tạo nào sau đây đúng với tài liệu bài giảng?",
    "options": [
      "Làm cọc chịu lực nhà cao tầng trên nền đất khô ráo; dùng gỗ sấy khô, D = 10–15 cm, L = 2–3 m, đầu cọc cưa cách mấu tre 50 mm",
      "Làm cọc chống thấm công trình cảng; dùng gỗ khô ngâm dầu, D = 40–50 cm, L = 15–20 m, đầu trên vát nhọn và không cần bọc đai thép",
      "Gia cố nền vùng ẩm ướt quanh năm, gỗ tốt tươi thẳng, D = 20–30 cm, L = 8–12 m; mũi bọc thép, đầu bịt đai thép tránh dập nát",
      "Dùng cho cầu cảng và bến bốc dỡ nơi mực nước dao động mạnh; cọc ghép mộng vuông, D = 60–80 mm, L = 4–6 m, chỉ bọc thép đầu trên"
    ],
    "answer": 2,
    "explanation": "Theo Bài 1 — Mục 1.1, cọc gỗ dùng để gia cố nền, áp dụng ở vùng ẩm ướt quanh năm, chọn gỗ tốt còn tươi, thân thẳng, kích thước D = 20 – 30 cm, L = 8 – 12 m; mũi cọc bọc thép và đầu cọc bịt đai thép để tránh dập nát khi đóng.",
    "sourceRef": "Chương 6 — Bài 1, Mục 1.1"
  },
  {
    "id": 119,
    "chapter": "ch6",
    "chapterLabel": "Chương 6: Đóng cọc và ván cừ",
    "topic": "Đặc điểm và phạm vi áp dụng cọc thép và cọc BTCT",
    "difficulty": "easy",
    "question": "Nhận định nào sau đây phân biệt đúng đặc điểm và phạm vi áp dụng của cọc thép với cọc bê tông cốt thép theo bài giảng?",
    "options": [
      "Cọc thép chỉ được chế tạo tại hiện trường bằng thép vuông, dùng riêng cho nhà dân dụng thấp tầng; cọc BTCT chỉ được phép dùng cho các công trình bến bốc dỡ, đê kè chắn sóng và cầu cảng lớn",
      "Cọc thép (ống, hình cán nóng) cho cầu, bến bốc dỡ, cảng; cọc BTCT chế tạo xưởng/hiện trường, vuông/tròn, cho móng dân dụng, công nghiệp (tránh hư hỏng khi vận chuyển, cẩu lắp)",
      "Cọc thép và cọc BTCT đều chỉ dùng cho mục đích gia cố nền tạm thời trên vùng đất ẩm ướt quanh năm giống cọc tre và cọc gỗ; không áp dụng cho móng công trình cầu cảng hay công nghiệp nặng",
      "Cọc BTCT chỉ được đúc tại nhà máy với tiết diện chữ I và không cần lưu ý hư hỏng khi vận chuyển, cẩu lắp; cọc thép chỉ chế tạo bằng thép tấm mỏng 8÷15 mm, không dùng thép ống cán nóng"
    ],
    "answer": 1,
    "explanation": "Theo Bài 1 — Mục 1.1, cọc thép (thép ống / thép hình cán nóng) áp dụng cho công trình cầu, bến bốc dỡ và cầu cảng; còn cọc bê tông cốt thép có thể chế tạo tại xưởng hoặc tại hiện trường, thường có tiết diện vuông hoặc tròn, áp dụng cho móng công trình dân dụng và công nghiệp, đồng thời phải chú ý tránh hư hỏng trong quá trình vận chuyển, cẩu lắp.",
    "sourceRef": "Chương 6 — Bài 1, Mục 1.1"
  },
  {
    "id": 120,
    "chapter": "ch6",
    "chapterLabel": "Chương 6: Đóng cọc và ván cừ",
    "topic": "Mục đích tường ván cừ và ứng dụng ván cừ bê tông",
    "difficulty": "easy",
    "question": "Trong thi công hố đào mở không có tường trong đất, ván cừ đóng theo chu vi hố nhằm mục đích gì, và bài giảng dẫn chứng ví dụ thực tế nào về thi công cừ bê tông cho tầng hầm?",
    "options": [
      "Tăng độ ẩm của nền đất xung quanh hố đào; ví dụ cừ bê tông dài 8 m được đóng bằng búa treo thả rơi 2 tấn để thi công 1 tầng hầm",
      "Thay thế hoàn toàn hệ cọc chịu lực dưới đài móng; ví dụ cừ bê tông dài 12 m đóng bằng búa diezen 1,2 tấn để thi công 2 tầng hầm",
      "Thoát nước mặt nhanh vào lòng hố móng; ví dụ cừ bê tông dài 30 m được hạ bằng búa hơi đơn động 8 tấn để thi công 5 tầng hầm",
      "Chống thấm, chống sụt lở thành hố đào; ví dụ Bê tông Xuân Mai dùng cừ bê tông dài 20 m, máy ép 600–800 tấn làm 3 tầng hầm"
    ],
    "answer": 3,
    "explanation": "Theo Bài 1 — Mục 1.1 (Slide 11 và Slide 17), khi đào mở mà không có tường trong đất sẽ dùng ván cừ đóng theo chu vi hố để chống thấm và bảo vệ sụt lở. Bài giảng nêu ví dụ Công ty Bê tông Xuân Mai sử dụng cừ bê tông dài 20 m, thi công bằng máy ép 600 – 800 tấn để thi công 3 tầng hầm.",
    "sourceRef": "Chương 6 — Bài 1, Mục 1.1"
  },
  {
    "id": 121,
    "chapter": "ch6",
    "chapterLabel": "Chương 6: Đóng cọc và ván cừ",
    "topic": "Giá búa và thông số búa treo, búa đơn động, búa diezen",
    "difficulty": "medium",
    "question": "Về vai trò của giá búa đóng cọc và các thông số đặc trưng của búa treo, búa hơi đơn động và búa diezen, phát biểu nào sau đây đúng với bài giảng?",
    "options": [
      "Giá búa treo, giữ, dẫn hướng búa và cọc (ray/cần trục); treo Q=500–2000 kg (H=2,5–4 m); đơn động Q=1,5–8 T (H=0,9–1,5 m, 25–30 nhát/ph); diezen Q=0,6–1,2 T (H=0,6–1,8 m, 35–100 nhát/ph)",
      "Giá búa chỉ dùng vận chuyển cọc từ nhà máy đến công trường; búa hơi đơn động đạt năng suất 200–300 nhát/phút (H=2,5–4 m), còn búa diezen chỉ đạt 10–15 nhát/phút và không có phần chày dẫn hướng",
      "Giá búa chỉ lắp cố định tại một vị trí không thể di chuyển trên công trường; búa treo có Q=1,5–8 T và H=0,9–1,5 m (25–30 nhát/phút); búa hơi đơn động có Q=0,2–2,2 T và chiều cao rơi 0,6–1,8 m",
      "Giá búa chỉ dùng dẫn hướng cho ván cừ gỗ; búa diezen có Q=1,5–8 T, chiều cao nâng 2,5–4,0 m và năng suất 200–300 nhát/phút; búa treo chỉ đạt 50–100 kg và bắt buộc lắp cố định trên xe bánh lốp"
    ],
    "answer": 0,
    "explanation": "Theo Bài 2 (Thiết bị & máy đóng cọc — Slide 19–20): giá búa là bộ phận treo búa, giữ cọc, dẫn hướng cho búa và cọc (chạy trên ray hoặc gắn vào cần trục); búa treo (thả rơi tự do) có Q = 500 – 2000 kg, H = 2,5 – 4 m; búa hơi đơn động có Q = 1,5 – 8 T, H = 0,9 – 1,5 m, năng suất 25 – 30 nhát/phút; búa diezen có Q = 0,6 – 1,2 T, H = 0,6 – 1,8 m, năng suất 35 – 100 nhát/phút.",
    "sourceRef": "Chương 6 — Bài 2 (Slide 19 – 20)"
  },
  {
    "id": 122,
    "chapter": "ch6",
    "chapterLabel": "Chương 6: Đóng cọc và ván cừ",
    "topic": "Công thức năng lượng tính toán E và bảng hệ số thích dụng K",
    "difficulty": "medium",
    "question": "Trong tính toán chọn búa đóng cọc theo TCXDVN 286:2003, bộ công thức năng lượng tính toán E (với Q là trọng lượng phần chày búa, h là chiều cao rơi phần động) và bảng trị số hệ số thích dụng K (ứng với cọc gỗ / cọc thép / cọc BTCT) nào sau đây là chính xác?",
    "options": [
      "Treo và đơn động: E=0,9·Q·h; diezen kiểu ống: E=Q·h; diezen kiểu cần: E=0,6·Q·h; búa treo có K = 5 / 5,5 / 6, còn búa song động và diezen kiểu ống chỉ có K = 2 / 2,5 / 3 (gỗ/thép/BTCT)",
      "Mọi loại búa đều tính chung công thức E = Q·h; hệ số thích dụng K chỉ phụ thuộc loại vật liệu cọc mà không phụ thuộc loại búa (cọc gỗ = 2; cọc thép = 4; cọc BTCT = 6 cho tất cả các búa)",
      "Treo, đơn động: E = Q·h; diezen ống: E = 0,9·Q·h; diezen cần: E = 0,4·Q·h; K (gỗ/thép/BTCT): 2/2,5/3 (treo), 3,5/4/5 (đơn động, diezen cột), 5/5,5/6 (song động, diezen ống)",
      "Treo và đơn động: E=0,4·Q·h; diezen kiểu ống: E=0,9·Q·h; diezen kiểu cần: E=Q·h; búa đơn động và diezen kiểu cột có K = 2 / 2,5 / 3, còn búa treo có K = 3,5 / 4 / 5 (áp dụng chung cho gỗ)"
    ],
    "answer": 2,
    "explanation": "Theo Bài 3 — Mục 3.1 (Slide 23–24), năng lượng tính toán E được xác định là: búa treo & đơn động E = Q·h (kgm); diezen kiểu ống E = 0,9·Q·h (kgm); diezen kiểu cần E = 0,4·Q·h (kgm). Bảng trị số hệ số thích dụng K ứng với (cọc gỗ / cọc thép / cọc BTCT): búa treo là 2 / 2,5 / 3; búa đơn động & diezen kiểu cột là 3,5 / 4 / 5; búa song động & diezen kiểu ống là 5 / 5,5 / 6.",
    "sourceRef": "Chương 6 — Bài 3, Mục 3.1 (TCXDVN 286:2003)"
  },
  {
    "id": 123,
    "chapter": "ch6",
    "chapterLabel": "Chương 6: Đóng cọc và ván cừ",
    "topic": "Vận chuyển, cẩu lắp và công tác chuẩn bị đóng cọc BTCT",
    "difficulty": "medium",
    "question": "Nội dung nào sau đây mô tả đúng phương tiện vận chuyển cọc và các yêu cầu công tác chuẩn bị trước khi đóng cọc BTCT?",
    "options": [
      "Vận chuyển cọc trên đường bằng máy ủi, trong công trường bằng xe ben tự đổ; chỉ cần kiểm tra bằng mắt thường mà không yêu cầu phiếu kiểm định chất lượng thiết bị đóng cọc hay cấu kiện cọc đúc sẵn",
      "Đường: rơ-moóc, công trường: cần trục; có phiếu kiểm định chất lượng thiết bị và cọc; kiểm tra BPTC (mặt bằng, nền, xếp cọc, sơ đồ máy và cần trục); định vị tim, đưa giá búa, lắp cọc vào giá",
      "Chỉ định vị tim cọc sau khi đã đưa giá búa và lắp dựng cọc vào vị trí đóng; không cần lập sơ đồ di chuyển máy đóng cọc, cần trục phục vụ hay kiểm tra sức chịu tải của nền đất đặt máy trên mặt bằng",
      "Lắp cọc vào giá búa chỉ sử dụng duy nhất một sợi dây cáp treo chung cho cả búa lẫn cọc để đồng bộ tốc độ nâng hạ; vận chuyển cọc trên đường bộ bằng xe tải ben và không cần phiếu kiểm định chất lượng"
    ],
    "answer": 1,
    "explanation": "Theo Bài 3 — Mục 3.3 và 3.4: cọc được vận chuyển trên đường bằng rơ-moóc và trong công trường bằng cần trục; công tác chuẩn bị gồm kiểm tra thiết bị đóng và cọc (phải có phiếu kiểm định chất lượng), kiểm tra biện pháp thi công (mặt bằng xây dựng, nền đất, vị trí xếp cọc, sơ đồ di chuyển của máy đóng cọc & cần trục phục vụ), xác định vị trí & định vị tim cọc, đưa giá búa vào vị trí và lắp cọc vào giá búa (có dây cáp treo cọc và dây cáp treo búa riêng).",
    "sourceRef": "Chương 6 — Bài 3, Mục 3.3 & 3.4"
  },
  {
    "id": 124,
    "chapter": "ch6",
    "chapterLabel": "Chương 6: Đóng cọc và ván cừ",
    "topic": "Trình tự kỹ thuật đóng cọc BTCT và nối cọc",
    "difficulty": "medium",
    "question": "Trong kỹ thuật đóng cọc bê tông cốt thép tại Mục 3.5, trình tự thao tác hạ cọc ban đầu, điều chỉnh lực đóng và biện pháp nối cọc nào sau đây là chính xác?",
    "options": [
      "Giữ nguyên cọc gỗ định vị trong lòng đất rồi hạ cọc BTCT đè trực tiếp lên trên; đóng bằng lực tối đa từ những nhát búa đầu tiên để cọc nhanh xuyên qua các lớp đất cứng phía dưới mặt nền",
      "Đưa cọc vào vị trí trước khi dựng vào giá búa; chỉ kiểm tra độ thẳng đứng duy nhất một lần trước khi bắt đầu đóng; nối các đoạn cọc BTCT bằng kiểu mộng vuông hoặc mộng én gỗ đóng chốt nêm",
      "Đóng cọc với lực lớn nhất ở đầu cọc rồi giảm dần lực đóng khi cọc xuống sâu hơn; nối các đoạn cọc BTCT bằng đai thép tròn bọc ngoài kết hợp vữa chèn mà không cần hàn bản mã chịu lực",
      "Dựng cọc vào giá, rút cọc gỗ định vị, đưa vào tim; kiểm tra phương, cố định thiết bị; đóng từ từ, kiểm tra độ thẳng rồi tăng lực và liên tục kiểm tra; nối cọc bằng hàn kết hợp bản mã"
    ],
    "answer": 3,
    "explanation": "Theo Bài 3 — Mục 3.5 (Kỹ thuật đóng cọc), trình tự chuẩn là: dựng cọc vào giá búa → rút cọc gỗ định vị → đưa cọc vào vị trí định vị; kiểm tra phương và cố định thiết bị; đóng cọc từ từ, kiểm tra độ thẳng → tăng lực đóng → liên tục kiểm tra độ thẳng; nối cọc bằng hàn + bản mã; đo độ lún theo từng đợt để kiểm tra độ chối.",
    "sourceRef": "Chương 6 — Bài 3, Mục 3.5 (TCXDVN 286:2003)"
  },
  {
    "id": 125,
    "chapter": "ch6",
    "chapterLabel": "Chương 6: Đóng cọc và ván cừ",
    "topic": "Quy trình đóng ván cừ và cố định cừ trước khi đóng",
    "difficulty": "medium",
    "question": "Trình tự thi công chung của công tác đóng ván cừ (gỗ, thép) và các bộ phận cố định ván cừ gỗ trước khi đóng theo bài giảng gồm những nội dung nào?",
    "options": [
      "Định vị → trắc đạc → đưa cừ (riêng lẻ/kết hợp) → hạ cừ → kiểm tra → kết thúc → nghiệm thu → nhổ cừ; cố định cừ gỗ: thanh cừ đang đóng, đã đóng, cọc nêm, nẹp ngang, đinh mốc",
      "Hạ cừ trước rồi mới dùng máy trắc đạc định vị hàng cừ → kiểm tra → nhổ cừ → nghiệm thu; cố định cừ gỗ trước khi đóng chỉ cần dùng dây cáp treo cọc và bản mã hàn nối các tấm lại với nhau",
      "Định vị hàng cừ → hạ cừ đồng loạt toàn bộ chu vi → kết thúc → không cần kiểm tra và không nhổ cừ; hệ cố định cừ gỗ trước khi đóng chỉ gồm duy nhất đinh mốc đóng trực tiếp trên mặt đất",
      "Đưa cừ vào vị trí → cắt vát đầu trên → hạ cừ bằng búa treo thả rơi → nghiệm thu kết thúc; hệ cố định cừ gỗ gồm mũ cọc, đệm đầu cọc bằng gỗ và bulông neo thẳng xuống đáy hố đào sâu"
    ],
    "answer": 0,
    "explanation": "Theo Bài 4 — Mục 4.1 và 4.2, trình tự đóng cừ gỗ và cừ thép là: Định vị hàng cừ → máy trắc đạc → đưa cừ vào vị trí (riêng lẻ / kết hợp) → Hạ cừ → kiểm tra → kết thúc → nghiệm thu → Nhổ cừ. Hình minh họa cố định cừ gỗ trước khi đóng (Slide 33) gồm 5 bộ phận: (1) thanh cừ đang đóng, (2) thanh cừ đã đóng, (3) cọc nêm, (4) thanh nẹp ngang và (5) đinh mốc.",
    "sourceRef": "Chương 6 — Bài 4, Mục 4.1 & 4.2"
  },
  {
    "id": 126,
    "chapter": "ch6",
    "chapterLabel": "Chương 6: Đóng cọc và ván cừ",
    "topic": "Bài toán chọn búa diezen kiểu cần đóng cọc BTCT",
    "difficulty": "hard",
    "question": "Để đóng cọc BTCT có khả năng chịu tải P = 60.000 kg và trọng lượng cọc (kể cả mũ và đệm) q = 4.200 kg, nhà thầu dự kiến chọn búa diezen kiểu cần (kiểu cột) có trọng lượng phần chày Q_chày = 2.500 kg, chiều cao rơi phần động h = 1,8 m và trọng lượng tổng búa Q_tổng = 4.800 kg. Biết hệ số thích dụng K tra bảng cho cọc BTCT với búa diezen kiểu cột bằng 5, kết quả kiểm tra và nhận xét nào sau đây đúng?",
    "options": [
      "E = 4.050 > En = 1.500 kgm và K = 4,47 < 5 nên búa không đủ nặng, dễ gây vỡ đầu cọc khi đóng đại trà",
      "E = 4.500 > En = 1.500 kgm và K = 6,0 > 5 nên búa không đạt năng lượng tối thiểu, cần đổi sang búa treo",
      "E = 1.800 > En = 1.500 kgm (đạt năng lượng) và K = 6,0 > 5 nên búa quá nặng, cọc xuống nhanh",
      "E = 1.800 < En = 2.400 kgm (thiếu năng lượng) và K = 3,75 < 5 nên búa quá nhẹ, cọc không xuống được"
    ],
    "answer": 2,
    "explanation": "Theo Bài 3 — Mục 3.1 (TCXDVN 286:2003): năng lượng cần thiết tối thiểu En = 0,025 × P = 0,025 × 60.000 = 1.500 kgm. Đối với búa diezen kiểu cần, năng lượng tính toán E = 0,4 × Q_chày × h = 0,4 × 2.500 × 1,8 = 1.800 kgm > En (đạt). Hệ số thích dụng K = (Q_tổng + q) / En = (4.800 + 4.200) / 1.500 = 9.000 / 1.500 = 6,0 > 5 (trị số bảng cho cọc BTCT dùng búa đơn động & diezen kiểu cột). Theo bài giảng, khi K lớn hơn trị số bảng thì búa quá nặng và cọc sẽ xuống nhanh.",
    "sourceRef": "Chương 6 — Bài 3, Mục 3.1 (TCXDVN 286:2003)"
  },
  {
    "id": 127,
    "chapter": "ch6",
    "chapterLabel": "Chương 6: Đóng cọc và ván cừ",
    "topic": "Tình huống xử lý sự cố cọc gặp vật cản và cọc bị lệch vị trí",
    "difficulty": "hard",
    "question": "Trong quá trình đóng đại trà cọc BTCT trên công trường xảy ra hai tình huống riêng biệt: (1) tại tim cọc C12, cọc đột ngột xuống rất chậm kèm hiện tượng búa đóng bị nẩy lên; (2) tại tim cọc C18, do kiểm tra định vị ban đầu không kỹ dẫn đến cọc bị lệch khỏi vị trí thiết kế. Biện pháp chẩn đoán và khắc phục đúng theo bảng tổng hợp sự cố của bài giảng là gì?",
    "options": [
      "C12 bị độ chối giả nên tạm dừng chờ đất hồi phục rồi đóng tiếp; C18 thay đệm đầu cọc và giảm chiều cao rơi búa",
      "C12 gặp vật cản: dừng đóng, nhổ cọc và phá vật cản; C18: uốn, néo về vị trí thiết kế hoặc nhổ đóng lại",
      "C12 gặp vật cản nên tăng tối đa chiều cao rơi để phá vật cản tại chỗ; C18 dùng búa song động kéo về đúng tim",
      "C12 bị trương nổi trong đất dính nên dùng búa song động đóng lại; C18 giữ nguyên vị trí lệch và mở rộng đài"
    ],
    "answer": 1,
    "explanation": "Theo Bảng Mục 3.6 (Sự cố thường gặp & xử lý): hiện tượng cọc xuống chậm kèm búa đóng bị nẩy lên là do cọc gặp vật cản, cách khắc phục là dừng đóng, nhổ cọc và phá vật cản; sự cố cọc lệch khỏi vị trí thiết kế (do kiểm tra không kỹ hoặc quá trình đóng lệch cọc) được khắc phục bằng cách uốn, néo cọc về vị trí thiết kế hoặc nhổ cọc lên đóng lại.",
    "sourceRef": "Chương 6 — Bài 3, Mục 3.6 (TCXDVN 286:2003)"
  },
  {
    "id": 128,
    "chapter": "ch6",
    "chapterLabel": "Chương 6: Đóng cọc và ván cừ",
    "topic": "Thí nghiệm Osterberg và thí nghiệm nén tĩnh kiểm tra sức chịu tải cọc",
    "difficulty": "hard",
    "question": "Khi cần kiểm tra sức chịu tải cho cọc đường kính siêu lớn (tới D3000) có sức chịu tải cực lớn và muốn xác định được cả ma sát bên lẫn sức kháng mũi, phương pháp thí nghiệm nào trong bài giảng đáp ứng được yêu cầu này và có thông số, ví dụ ứng dụng thực tế nào?",
    "options": [
      "Thí nghiệm nén tĩnh dùng cục bê tông làm đối trọng và kích thủy lực tác dụng lên đầu cọc; thí nghiệm được cọc D3000, SCT 27.900 tấn tại Cầu Mỹ Thuận mà không cần gia tải lớn",
      "Thí nghiệm PDA dựa trên lý thuyết truyền sóng ứng suất trong thanh đàn hồi; do công ty Loadtest độc quyền và đã thí nghiệm cọc D3000, SCT 27.900 tấn tại dự án khu đô thị Nhà Bè",
      "Thí nghiệm Osterberg dùng hệ thống cục bê tông đối trọng trên mặt đất đặt lên đầu cọc; chỉ xác định được tổng độ lún đầu cọc mà không tách riêng được ma sát bên và sức kháng mũi",
      "Osterberg (bán bản quyền cho Loadtest): thí nghiệm cọc tới D3000, SCT 27.900 tấn, tách ma sát bên và kháng mũi; đã dùng tại Cầu Mỹ Thuận, 27 Láng Hạ, Vietcombank"
    ],
    "answer": 3,
    "explanation": "Theo Bài 4 — Mục 4.3 (Slide 38–39): thí nghiệm nén tĩnh dùng hệ thống cục bê tông làm đối trọng kết hợp hệ kích thủy lực tác dụng lên đầu cọc để đo chuyển vị, biến dạng, tải trọng; còn thí nghiệm Osterberg do giáo sư Osterberg độc quyền phát minh, bán bản quyền cho công ty Loadtest, có thể thí nghiệm cọc lớn tới D3000 với sức chịu tải tới 27.900 tấn, xác định được cả ma sát bên và kháng mũi, đã được thực hiện tại các công trình như Cầu Mỹ Thuận, 27 Láng Hạ và Vietcombank.",
    "sourceRef": "Chương 6 — Bài 4, Mục 4.3"
  },
  {
    "id": 129,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Khái niệm mác bê tông và cấp phối bê tông",
    "difficulty": "easy",
    "question": "Theo bài giảng Chương 7, mác bê tông (M) được xác định dựa trên cường độ chịu nén ở bao nhiêu ngày tuổi, kích thước mẫu nén chuẩn và khái niệm cấp phối bê tông là gì?",
    "options": [
      "Chịu nén 28 ngày (M100–M600), mẫu lập phương 150×150×150 mm hoặc trụ 150×300 mm; cấp phối là tỷ lệ vật liệu cho 1 m³ bê tông",
      "Cường độ chịu kéo 14 ngày tuổi (M150–M500), mẫu lập phương 100×100×100 mm; cấp phối là khối lượng xi măng khô cho 1 mẻ trộn máy",
      "Cường độ chịu nén 7 ngày tuổi (M100–M400), mẫu trụ tròn 100×200 mm; cấp phối là tỷ lệ nước trên xi măng tính theo phần trăm khối lượng",
      "Cường độ chịu uốn 28 ngày tuổi (M200–M800), mẫu lập phương 200×200×200 mm; cấp phối là tỷ lệ đá và cát trong 1 tấn vữa bê tông tươi"
    ],
    "answer": 0,
    "explanation": "Theo Slide 4 (Chương 7), mác bê tông (M) là cường độ chịu nén 28 ngày tuổi, từ M100 đến M600, xác định trên mẫu nén lập phương 150×150×150 mm hoặc mẫu trụ tròn 150×300 mm; cấp phối bê tông là tỷ lệ vật liệu cho 1 m³ bê tông.",
    "sourceRef": "Chương 7 — Mục 1: Khái niệm bê tông (Slide 3–4)"
  },
  {
    "id": 130,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Nhược điểm và biện pháp khắc phục công nghệ bê tông toàn khối",
    "difficulty": "easy",
    "question": "Nhóm nhược điểm của phương pháp thi công bê tông toàn khối và các biện pháp khắc phục tương ứng được trình bày trong bài giảng là gì?",
    "options": [
      "Nhược điểm: độ cứng nhỏ, không đúc được hình dạng phức tạp; khắc phục: chuyển hoàn toàn sang kết cấu thép tiền chế và tăng chiều dày lớp bê tông bảo vệ",
      "Nhược điểm: chờ chịu lực lâu, phụ thuộc thời tiết, tốn ván khuôn – cột chống; khắc phục: phụ gia đông cứng nhanh, bê tông ứng lực trước, bán lắp ghép",
      "Nhược điểm: vật liệu chế tạo khó kiếm, không cơ giới hóa được khi thi công; khắc phục: tăng hàm lượng xi măng và chỉ được phép đổ bê tông vào mùa khô ráo",
      "Nhược điểm: trọng lượng riêng cố định không thay đổi được, khó tạo đặc tính riêng; khắc phục: dùng ván khuôn cố định bằng gỗ xẻ đóng thủ công tại công trường"
    ],
    "answer": 1,
    "explanation": "Theo Mục 3.2 & Mục 4 (Chương 7), 3 nhược điểm của thi công bê tông toàn khối là: thời gian chờ kết cấu chịu lực khá lâu, phụ thuộc điều kiện thời tiết và tốn kém vật liệu ván khuôn, cột chống. Biện pháp khắc phục gồm: dùng phụ gia đông cứng nhanh, áp dụng bê tông ứng lực trước và áp dụng giải pháp bán lắp ghép (ví dụ 1 sàn lắp ghép + 1 sàn toàn khối) để đẩy nhanh tiến độ và giảm số lượng hệ ván khuôn cột chống.",
    "sourceRef": "Chương 7 — Mục 3 & Mục 4: Ưu, nhược điểm & Biện pháp khắc phục (Slide 5–7)"
  },
  {
    "id": 131,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Dây chuyền công nghệ thi công bê tông toàn khối",
    "difficulty": "medium",
    "question": "Trong dây chuyền công nghệ thi công bê tông toàn khối gồm 3 dây chuyền bộ phận (13 công đoạn), trình tự đúng của 4 công đoạn cuối (từ công đoạn 10 đến 13) trong dây chuyền bê tông là gì?",
    "options": [
      "Đổ, đầm bê tông → Tháo dỡ ván khuôn → Bảo dưỡng bê tông → Xử lý khuyết tật trong bê tông",
      "Trộn vữa bê tông → Đổ, đầm bê tông → Tháo dỡ ván khuôn → Bảo dưỡng bê tông",
      "Đổ, đầm bê tông → Bảo dưỡng bê tông → Tháo dỡ ván khuôn → Xử lý khuyết tật trong bê tông",
      "Đổ, đầm bê tông → Xử lý khuyết tật trong bê tông → Bảo dưỡng bê tông → Tháo dỡ ván khuôn"
    ],
    "answer": 2,
    "explanation": "Theo sơ đồ dây chuyền công nghệ thi công bê tông toàn khối (Slide 8), dây chuyền bê tông gồm các công đoạn: (7) Chuẩn bị vật liệu → (8) Trộn vữa bê tông → (9) Vận chuyển vữa bê tông → (10) Đổ, đầm bê tông → (11) Bảo dưỡng bê tông → (12) Tháo dỡ ván khuôn → (13) Xử lý khuyết tật trong bê tông.",
    "sourceRef": "Chương 7 — Mục 5: Dây chuyền công nghệ thi công bê tông toàn khối (Slide 8)"
  },
  {
    "id": 132,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Sự cố ván khuôn điển hình và yêu cầu chất lượng hệ ván khuôn",
    "difficulty": "medium",
    "question": "Theo phân tích các sự cố ván khuôn thực tế và yêu cầu kỹ thuật của hệ ván khuôn trong Chương 8, nhận định nào sau đây là ĐÚNG?",
    "options": [
      "Sự cố sập nhịp cầu Cần Thơ (26/9/2007) do tháo ván khuôn sớm trước 7 ngày tuổi; hệ ván khuôn chỉ cần đảm bảo đủ cứng mà không yêu cầu kín khít hay chống mất nước xi măng khi đổ bê tông",
      "Sự cố sập giàn giáo khách sạn Sailing Hà Tĩnh (2011) do dùng cốp pha nhôm định hình quá nhẹ; ván khuôn gỗ càng hút nước mạnh càng làm tăng cường độ chịu nén của bê tông sau khi đông cứng",
      "Đà giáo là lớp ván tiếp xúc trực tiếp với mặt bê tông tươi; hệ ván khuôn ghép không kín khít chỉ làm ảnh hưởng nhẹ tới thẩm mỹ ngoài mà hoàn toàn không gây rỗ hay suy giảm chất lượng bê tông",
      "Cầu Cần Thơ (26/9/2007): giàn giáo dịch chuyển; Sailing Hà Tĩnh (2011): cột chống gỗ mái sảnh cao mất ổn định; ván khuôn phải kín khít, không mất nước xi măng, không hút nước tránh rỗ"
    ],
    "answer": 3,
    "explanation": "Theo Bài 1 (Chương 8): đà giáo là kết cấu chống đỡ ván khuôn ở độ cao nhất định; sự cố sập 2 nhịp cầu Cần Thơ ngày 26/9/2007 (50 người thiệt mạng) có nguyên nhân do giàn giáo bị dịch chuyển; sự cố khách sạn Sailing Hà Tĩnh (2011) do cột chống bằng gỗ, mái sảnh cao gây mất ổn định. Về chất lượng, ván khuôn phải bền, cứng, ổn định và kín khít, không chảy mất nước xi măng, không hút nước (nếu không kín khít sẽ làm mất nước xi măng, gây rỗ bề mặt bê tông).",
    "sourceRef": "Chương 8 — Bài 1, Mục 1–3: Khái niệm, sự cố & yêu cầu kỹ thuật ván khuôn (Slide 10–14)"
  },
  {
    "id": 133,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Phân loại ván khuôn theo vật liệu và kỹ thuật tháo lắp",
    "difficulty": "easy",
    "question": "Khi phân loại ván khuôn theo vật liệu chế tạo và theo kỹ thuật tháo lắp, phát biểu nào sau đây đúng với tài liệu bài giảng?",
    "options": [
      "Hệ khuôn đất dùng cho nhà nhiều tầng thi công theo phương pháp bottom-up; hệ khuôn gạch có số lần luân chuyển rất cao từ 50 đến 200 lần trên nhiều công trình",
      "Ván khuôn cố định chủ yếu chế tạo từ thép tấm dày 1,0–2,0 cm, gia công sẵn tại nhà máy nên rất dễ luân chuyển tái sử dụng sang nhiều công trình dân dụng khác nhau",
      "Khuôn đất dùng nền đất làm khuôn (nền sàn top-down); khuôn gạch cho móng – giằng, thường không dùng lại; ván khuôn cố định chủ yếu gỗ ván dày 2,5–4,0 cm",
      "Ván khuôn định hình chỉ chế tạo từ gỗ xẻ cắt vụn ngay tại công trường, không tổ hợp được bằng phụ kiện tiêu chuẩn và có tốc độ thi công chậm 15–20 ngày mỗi sàn"
    ],
    "answer": 2,
    "explanation": "Theo Bài 2 (Chương 8): hệ khuôn đất dùng chính nền đất để làm khuôn trong thi công nền sàn top-down (ví dụ dự án H3 – Đại học Xây dựng); hệ khuôn gạch sử dụng trong kết cấu móng – giằng và thường không tái sử dụng lại; ván khuôn cố định chủ yếu làm bằng gỗ ván dày 2,5 – 4,0 cm, gia công ngay tại công trường nên tốn gỗ và ít dùng lại được cho công trình khác (khác với ván khuôn định hình như cốp pha PERI đạt tốc độ 4 – 5 ngày/sàn).",
    "sourceRef": "Chương 8 — Bài 2, Mục 1 & Mục 2: Phân loại ván khuôn (Slide 19–23)"
  },
  {
    "id": 134,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Chức năng các bộ phận trong hệ ván khuôn dầm đơn",
    "difficulty": "medium",
    "question": "Trong cấu tạo hệ ván khuôn dầm đơn, chức năng của các bộ phận: thanh cữ, con bọ, nêm và bản đế lần lượt là gì?",
    "options": [
      "Thanh cữ giữ kích thước dọc dầm; con bọ giữ chân chống xiên; nêm vi chỉnh cao độ, dễ tháo cột chống; bản đế giảm ứng suất cục bộ, tạo mặt bằng cột chống",
      "Thanh cữ liên kết cột chống đảm bảo ổn định; con bọ chịu trực tiếp tải trọng bê tông; nêm chịu áp lực ngang ván thành; bản đế giữ ổn định ván thành dầm cao",
      "Thanh cữ giữ chân thanh chống xiên; con bọ giảm ứng suất cục bộ xuống nền; nêm đảm bảo kích thước rộng đáy dầm; bản đế liên kết các tấm ván thành với nhau",
      "Thanh cữ tạo mặt bằng cho cột chống; con bọ vi chỉnh chiều cao cột chống; nêm liên kết các cột chống với nhau; bản đế chịu áp lực ngang khi dầm cao > 700 mm"
    ],
    "answer": 0,
    "explanation": "Theo Bài 3 (Slide 27–28), trong hệ ván khuôn dầm đơn: thanh cữ (6) đảm bảo kích thước cấu kiện và bố trí dọc dầm; con bọ (7) giữ chân thanh chống xiên; nêm (9) dùng để vi chỉnh chiều cao cột chống và giúp tháo cột chống dễ dàng; bản đế (10) giảm ứng suất cục bộ và tạo mặt bằng cho cột chống.",
    "sourceRef": "Chương 8 — Bài 3: Chức năng các bộ phận hệ ván khuôn (Slide 27–28)"
  },
  {
    "id": 135,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Trình tự lắp dựng và tháo dỡ ván khuôn móng đơn giật cấp",
    "difficulty": "medium",
    "question": "Theo bài giảng Chương 8, trình tự lắp dựng ván khuôn móng đơn giật cấp nào dưới đây là ĐÚNG?",
    "options": [
      "Hộp VK bậc trên trước → lắp thanh ghìm, dây thép giằng, văng tạm → lắp chống xiên, văng ngang, bản đệm → sau cùng mới lắp hộp ván khuôn bậc dưới móng cổ cột",
      "Hộp VK bậc dưới → kiểm tra, điều chỉnh → chống xiên, văng ngang, bản đệm → VK bậc trên → kiểm tra, điều chỉnh → văng tạm, dây thép giằng, thanh ghìm",
      "Lắp chống xiên, bản đệm, văng ngang trước → lắp đồng thời cả hộp ván khuôn bậc dưới và bậc trên → tháo thanh ghìm rồi kiểm tra điều chỉnh tim móng",
      "Hộp VK bậc dưới → lắp ngay hộp VK bậc trên cùng thanh ghìm, dây thép giằng → sau cùng mới kiểm tra điều chỉnh cao độ tim móng và lắp bản đệm, chống xiên"
    ],
    "answer": 1,
    "explanation": "Theo Mục 4.1 (Slide 33), trình tự lắp dựng ván khuôn móng đơn giật cấp là: lắp hộp ván khuôn bậc dưới → kiểm tra, điều chỉnh → lắp chống xiên, văng ngang, bản đệm → lắp ván khuôn bậc trên → kiểm tra, điều chỉnh → lắp thanh văng tạm, dây thép giằng, thanh ghìm. Khi tháo dỡ thực hiện theo trình tự ngược lại (cái nào lắp trước tháo sau).",
    "sourceRef": "Chương 8 — Bài 4, Mục 4.1: Ván khuôn móng đơn giật cấp (Slide 33)"
  },
  {
    "id": 136,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Tình huống công trường: Cửa vệ sinh chân cột và căn chỉnh ván khuôn cột",
    "difficulty": "hard",
    "question": "Một công trường thi công hai nhóm cột: nhóm A dùng ván khuôn gỗ, nhóm B dùng ván khuôn thép định hình. Kỹ sư cần chỉ đạo biện pháp vệ sinh chân cột và vai trò của hệ thanh chống – tăng đơ như thế nào cho đúng kỹ thuật?",
    "options": [
      "Cả ván khuôn gỗ và ván khuôn thép đều tuyệt đối không để cửa vệ sinh chân cột; hệ thanh chống và tăng đơ chỉ dùng để treo đỡ các gông cột khỏi trượt chứ không dùng chỉnh độ thẳng đứng cột",
      "Chỉ ván khuôn thép mới phải để cửa vệ sinh chân cột sau khi lắp dựng kín; ván khuôn gỗ đã kín khít nên không cần vệ sinh; tăng đơ dùng để chịu áp lực ngang thay thế hoàn toàn cho gông cột",
      "Ván khuôn gỗ phải vệ sinh, nghiệm thu trước khi ghép kín và không mở cửa vệ sinh; ván khuôn thép khoan mở cửa vệ sinh sau khi ghép; thanh chống và tăng đơ chỉ đỡ ván thành khỏi tụt xuống",
      "VK gỗ: để cửa vệ sinh chân cột (tránh mùn cưa rơi khi gia công sau ghép); VK thép: vệ sinh, nghiệm thu trước khi lắp; thanh chống, tăng đơ chịu tải ngang và chỉnh độ thẳng đứng cột"
    ],
    "answer": 3,
    "explanation": "Theo Mục 5.1 (Slide 40), đối với ván khuôn gỗ nên để cửa vệ sinh chân cột vì sau khi ghép vẫn có thể gia công một số công tác khác (như khoan lỗ) làm mùn cưa rơi vào trong; còn với khuôn thép phải vệ sinh trước, nghiệm thu xong mới lắp dựng ván khuôn. Hệ thanh chống (6) và tăng đơ (7) dùng để tiếp nhận tải trọng ngang và căn chỉnh độ thẳng đứng của cột.",
    "sourceRef": "Chương 8 — Bài 5, Mục 5.1: Ván khuôn cột (Slide 40 & 43)"
  },
  {
    "id": 137,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Quy trình lắp dựng ván khuôn dầm liền sàn và hệ giáo PAL",
    "difficulty": "medium",
    "question": "Trong quy trình lắp dựng ván khuôn dầm liền sàn (cột chống đơn bằng gỗ) và cấu tạo cột chống tổ hợp (hệ giáo PAL), nhận định nào sau đây là CHÍNH XÁC?",
    "options": [
      "Kê tạm xà gồ lên 2 thanh diễu định vị cao độ rồi lắp cột chống; đầu dầm phụ tựa cửa đón dầm chính; giáo PAL gồm kích chân/bản đế, kích đầu/mũ đỡ, khung tam giác chuẩn, thanh giằng",
      "Khi lắp xà gồ sàn phải rải kín ván sàn và ván diềm trước rồi mới luồn thanh diễu và cột chống xuống dưới; hệ giáo PAL chỉ gồm khung chữ nhật hàn liền và hoàn toàn không có kích đầu hay bản đế",
      "Lắp dựng hoàn chỉnh hệ dầm phụ và sàn trước rồi mới lắp hệ dầm chính để dễ căn chỉnh cao độ; thanh diễu dùng để khóa chặt chân cột chống chữ T dưới đáy dầm chính và liên kết với ván thành",
      "Hệ cột chống tổ hợp giáo PAL có nhược điểm lớn là độ ổn định thấp và tốc độ tháo lắp chậm hơn hẳn cột chống gỗ đơn nên thường chỉ áp dụng cho nhà thấp tầng có chiều cao thông thủy nhỏ"
    ],
    "answer": 0,
    "explanation": "Theo Bài 7 (Slide 50 & 52): khi lắp ván khuôn dầm liền sàn phải lắp hệ dầm chính trước, sau đó lắp hệ dầm phụ (2 đầu được đỡ bởi cửa đón sẵn của dầm chính); xà gồ sàn được kê tạm lên 2 thanh diễu ở 2 đầu để định vị chiều cao trước khi lắp cột chống xà gồ, rồi mới rải ván sàn & ván diềm. Hệ cột chống tổ hợp giáo PAL (ưu điểm ổn định cao, chịu lực lớn, tháo lắp nhanh, độ bền cao) gồm kích chân & bản đế, kích đầu & mũ đỡ, khung tam giác tiêu chuẩn và thanh giằng.",
    "sourceRef": "Chương 8 — Bài 7: Ván khuôn dầm liền sàn (Slide 50 & 52)"
  },
  {
    "id": 138,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Thiết kế ván khuôn: vật liệu, tải trọng ngang và sơ đồ tính",
    "difficulty": "hard",
    "question": "Khi thiết kế hệ ván khuôn theo TCVN 4453-1995, tổ hợp phát biểu nào sau đây phản ánh ĐÚNG ảnh hưởng của thông số vật liệu, nhóm tải trọng ngang và sơ đồ tính?",
    "options": [
      "Mô đun đàn hồi E ảnh hưởng trực tiếp tới khả năng chống thấm nước của ván khuôn; tải trọng ngang chỉ gồm tải trọng gió tiêu chuẩn; ván khuôn cột và thành dầm thuộc nhóm sơ đồ tính ván khuôn nằm gối lên xà gồ",
      "Cường độ vật liệu ảnh hưởng trực tiếp tới khối lượng vận chuyển hệ ván khuôn; tải trọng ngang chỉ gồm áp lực ngang bê tông tươi; mục đích tổ hợp tải trọng nhằm giảm tải trọng thiết kế xuống giá trị trung bình",
      "E ảnh hưởng biến dạng VK; tải ngang gồm gió thi công, áp lực ngang BT mới đổ (bảng A.1), chấn động đổ BT (bảng A.2); sơ đồ tính: VK nằm (đáy dầm, sàn gối xà gồ), VK đứng (thành cột, dầm gối gông)",
      "Trọng lượng riêng chỉ ảnh hưởng đến biến dạng đàn hồi của tấm khuôn; không cần tổ hợp tải trọng khi thiết kế ván khuôn đứng; ván đáy dầm và sàn được tính theo sơ đồ ván khuôn đứng gối lên các gông thép"
    ],
    "answer": 2,
    "explanation": "Theo Bài 8 (Slide 56, 58–62): mô đun đàn hồi E ảnh hưởng trực tiếp tới biến dạng của hệ ván khuôn; tải trọng ngang gồm tải trọng gió (50% theo TCVN 2337:1990), áp lực ngang bê tông mới đổ (bảng A.1) và tải trọng chấn động khi đổ bê tông (bảng A.2). Mục đích tổ hợp tải trọng là chọn tổ hợp nguy hiểm nhất; sơ đồ tính phân thành ván khuôn nằm (ván đáy dầm, sàn gối lên xà gồ đỡ) và ván khuôn đứng (ván cột, thành dầm gối lên gông).",
    "sourceRef": "Chương 8 — Bài 8, Mục 8.1–8.4: Thiết kế ván khuôn (Slide 56, 58–62)"
  },
  {
    "id": 139,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Ảnh hưởng nhiệt độ đến cơ tính thép và quy trình luyện thép",
    "difficulty": "easy",
    "question": "Theo Bài 1 Chương 9, giá thép thường chiếm khoảng bao nhiêu phần trăm giá trị công trình và tính chất cơ học của cốt thép biến đổi như thế nào khi chịu tác động của nhiệt độ cao hoặc nhiệt độ rất thấp (−30°C)?",
    "options": [
      "Chiếm 25–30% giá trị công trình; khi nung nóng cường độ tăng cao đột biến còn ở −30°C thép trở nên dẻo dai hơn bình thường",
      "10–13% giá trị công trình; nung nóng làm đổi cấu trúc khiến cường độ và mô đun E giảm; ở −30°C thép giòn do cứng nguội",
      "Chiếm 3–5% giá trị công trình; cường độ và mô đun đàn hồi E của thép không đổi từ nhiệt độ −30°C cho tới lúc nóng chảy",
      "Chiếm 15–20% giá trị công trình; ở −30°C thép mất hoàn toàn hàm lượng cacbon còn khi nung nóng mô đun đàn hồi E tăng rất mạnh"
    ],
    "answer": 1,
    "explanation": "Theo Mục 1.1 & 1.2 (Slide 72 & 74), giá thép chiếm khoảng 10 – 13% giá trị công trình. Thép thay đổi cấu trúc do nhiệt độ: khi nung nóng sẽ làm thay đổi cấu trúc khiến cường độ và mô đun đàn hồi E giảm xuống; ở nhiệt độ −30°C thép trở nên giòn do cứng nguội.",
    "sourceRef": "Chương 9 — Bài 1, Mục 1.1 & 1.2: Đặc điểm công nghệ & tính chất cốt thép (Slide 72, 74)"
  },
  {
    "id": 140,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Phân loại cốt thép theo hình dạng và cường độ (CI, CII, CIV)",
    "difficulty": "medium",
    "question": "Theo phân loại thép xây dựng trong Chương 9 (kết hợp bảng TCVN 1651:1985), nhận định nào sau đây về kích thước thép cuộn/thép cây và sự biến thiên tính chất cơ học giữa các nhóm CI, CII và CIV là ĐÚNG?",
    "options": [
      "Thép cuộn có d=10–40 mm, thép cây có d=4–10 mm; nhóm CIV có độ giãn dài tương đối lớn nhất (≥25%) và giới hạn chảy thấp nhất (2200 kG/cm²)",
      "Thép cuộn có d=6–16 mm, thép cây có d=18–40 mm; nhóm CI có giới hạn chảy 3000 kG/cm² và cường độ cực hạn đạt 5000 kG/cm² (độ giãn dài ≥19%)",
      "Thép cuộn có d=4–10 mm, thép cây có d=10–40 mm; từ nhóm CI đến CIV cả giới hạn chảy lẫn độ giãn dài tương đối khi kéo đứt đều tăng dần liên tục",
      "Cuộn d=4–10 mm, cây d=10–40 mm; CI chảy 2200 kG/cm² (giãn dài ≥25%), CII 3000 kG/cm² (≥19%), CIV 6000 kG/cm² (giãn dài giảm còn ≥6%)"
    ],
    "answer": 3,
    "explanation": "Theo Mục 1.4 (Slide 76): theo hình dạng bên ngoài có thép cuộn (d = 4 – 10 mm) và thép cây (d = 10 – 40 mm). Theo bảng TCVN 1651:1985: nhóm CI (d = 6–40 mm) có giới hạn chảy 2200 kG/cm², cực hạn 3800 kG/cm², độ giãn dài ≥ 25%; nhóm CII (d = 10–40 mm) là 3000 / 5000 kG/cm², ≥ 19%; nhóm CIV (d = 10–32 mm) là 6000 / 9000 kG/cm², độ giãn dài ≥ 6%.",
    "sourceRef": "Chương 9 — Bài 1, Mục 1.4: Phân loại thép xây dựng (Slide 76)"
  },
  {
    "id": 141,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Bài toán đo lấy mốc cắt phôi khi uốn móc 180° và góc 45°",
    "difficulty": "hard",
    "question": "Tại bãi gia công cốt thép thủ công, một thanh thép tròn trơn đường kính d = 12 mm cần tạo hình gồm 2 móc uốn 180° ở hai đầu và 2 góc uốn 45° ở giữa, với tổng chiều dài các đoạn thiết kế sau khi uốn là 3200 mm. Xét đến độ giãn dài khi uốn theo bài giảng, tổng độ giãn dài ΔL và chiều dài phôi thép cần đo cắt trước khi uốn là bao nhiêu?",
    "options": [
      "ΔL = 48 mm; chiều dài phôi cần cắt là 3152 mm",
      "ΔL = 36 mm; chiều dài phôi cần cắt là 3164 mm",
      "ΔL = 48 mm; chiều dài phôi cần cắt là 3248 mm",
      "ΔL = 60 mm; chiều dài phôi cần cắt là 3140 mm"
    ],
    "answer": 0,
    "explanation": "Theo Mục 2.2 (Slide 84), khi uốn cong 180° thép giãn dài 1,5d và khi uốn cong 45° thép giãn dài 0,5d. Tổng độ giãn dài của thanh thép là: ΔL = 2 × 1,5d + 2 × 0,5d = 4d = 4 × 12 = 48 mm. Để đạt đúng chiều dài thiết kế 3200 mm sau khi uốn, chiều dài phôi cần đo cắt trước khi uốn là: 3200 − 48 = 3152 mm.",
    "sourceRef": "Chương 9 — Bài 2, Mục 2.2: Đo lấy mốc gia công thủ công (Slide 84)"
  },
  {
    "id": 142,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Bài toán kiểm tra chiều dài nối buộc tối thiểu Lmin vùng nén và vùng kéo",
    "difficulty": "hard",
    "question": "Tại công trường cần nối buộc cốt thép có gờ cán nóng đường kính nhỏ d = 8 mm cho hai vị trí: (1) vùng chịu nén (thép không móc) và (2) vùng chịu kéo của bản sàn (thuộc nhóm kết cấu khác dầm/tường). Theo bảng chiều dài nối buộc và điều kiện Lmin trong bài giảng, chiều dài nối buộc tối thiểu cho hai vị trí này lần lượt là bao nhiêu?",
    "options": [
      "Nén: 160 mm (theo đúng 20d); kéo bản sàn: 240 mm (theo đúng 30d), không xét Lmin",
      "Nén: 200 mm (20d=160 < Lmin=200); kéo sàn: 250 mm (30d=240 < Lmin=250)",
      "Nén: 240 mm (tính theo 30d); kéo bản sàn: 320 mm (tính theo 40d), bỏ qua điều kiện Lmin",
      "Nén: 250 mm (lấy bằng Lmin vùng kéo); kéo bản sàn: 300 mm (áp dụng cho dầm chịu uốn)"
    ],
    "answer": 1,
    "explanation": "Theo bảng chiều dài nối buộc (Slide 91), cốt thép có gờ cán nóng yêu cầu 20d ở vùng chịu nén (không móc) và 30d ở vùng chịu kéo các kết cấu khác (sàn). Với d = 8 mm: 20d = 160 mm và 30d = 240 mm. Tuy nhiên, quy định yêu cầu L > max(Lmin; Lyêu cầu), với Lmin = 200 mm cho vùng nén và Lmin = 250 mm cho vùng kéo. Do đó phải lấy tối thiểu 200 mm (vùng nén) và 250 mm (vùng kéo bản sàn).",
    "sourceRef": "Chương 9 — Bài 3, Mục 3.2: Nối buộc cốt thép (Slide 90–91)"
  },
  {
    "id": 143,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Phương pháp hàn tiếp điểm, hàn hồ quang và nối cơ khí cốt thép",
    "difficulty": "medium",
    "question": "Khi so sánh các phương pháp nối cốt thép trong Chương 9 (nối buộc, nối hàn, nối bằng ống dập nguội và nối bằng ren), phát biểu nào sau đây là ĐÚNG?",
    "options": [
      "Hàn tiếp điểm hạ điện áp từ 380 V xuống 12–24 V nhờ biến thế và không dùng lực ép hai thanh thép vào nhau; hàn hồ quang chỉ dùng dòng điện yếu không chảy que hàn và thép",
      "Nối hàn giúp tốc độ thi công nhanh hơn hẳn nối buộc nhưng lại tốn nhiều thép chồng hơn nên ít được lựa chọn; nối bằng ống dập nguội chỉ áp dụng được cho thép trơn Ø6",
      "Hàn tiếp điểm hạ áp 380 V xuống 3–9 V đốt đỏ rồi ép hai thanh; hàn hồ quang dùng dòng cường độ cao chảy que hàn và thép; ngoài buộc, hàn còn nối ống dập nguội, nối ren",
      "Nối buộc chỉ áp dụng cho cốt thép đường kính lớn hơn 20 mm, dùng dây thép Ø2 mm buộc ít nhất 2 điểm và không cần bẻ cổ chai; không có phương pháp nối bằng ống dập nguội hay ren"
    ],
    "answer": 2,
    "explanation": "Theo Bài 3 (Slide 90, 93–97): nối buộc áp dụng tốt cho thép ≤ 16 mm (buộc dây Ø1 mm ít nhất 3 điểm, nối đồng trục bẻ cổ chai); nối hàn tuy tiết kiệm thép nhưng tiến độ chậm; hàn hồ quang dùng dòng điện cường độ cao làm chảy que hàn và thép; hàn tiếp điểm hạ điện áp 380 V → 3–9 V đốt đỏ rồi ép hai thanh thép; ngoài ra còn có nối bằng ống dập nguội (Mục 3.4) và nối bằng ren (Mục 3.5).",
    "sourceRef": "Chương 9 — Bài 3, Mục 3.2–3.5: Hàn nối & nối cơ khí cốt thép (Slide 90, 93–97)"
  },
  {
    "id": 144,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Các phương pháp lắp dựng và hồ sơ nghiệm thu cốt thép",
    "difficulty": "easy",
    "question": "Trong 3 phương pháp lắp dựng cốt thép (lắp từng thanh, lắp từng bộ phận, lắp đặt toàn bộ), đặc điểm và phạm vi áp dụng của phương pháp lắp từng thanh là gì?",
    "options": [
      "Gia công thành khung lưới hoàn chỉnh trước trên bãi rồi cẩu vào khuôn, giúp giảm tối đa số lượng công nhân nhưng yêu cầu trình độ cẩu lắp và thiết bị nâng lớn",
      "Tiến độ lắp dựng rất nhanh và giảm mạnh nhân công trên công trường, áp dụng chủ yếu cho các kết cấu lồng thép cọc khoan nhồi đường kính lớn và vách tầng hầm cao",
      "Bắt buộc sử dụng cần trục tháp sức nâng lớn để vận chuyển từng thanh rời rạc vào ván khuôn cột và dầm chính; đặc biệt không phù hợp cho các kết cấu móng và sàn",
      "Đưa từng thanh vào khuôn rồi buộc/hàn; không cần vận chuyển lớn nhưng tốn nhân công, chậm, an toàn kém khi làm cao; hợp kết cấu rộng, thép thưa (móng, sàn)"
    ],
    "answer": 3,
    "explanation": "Theo Bài 4, Mục 4.2 (Slide 101), phương pháp lắp từng thanh đưa cốt thép vào khuôn từng thanh rồi buộc/hàn tạo khung; không cần phương tiện vận chuyển lớn nhưng đòi hỏi nhiều nhân công, tiến độ chậm, an toàn lao động không đảm bảo khi làm việc trên cao, nên áp dụng cho các kết cấu mặt bằng rộng, mật độ thép thưa như móng và sàn.",
    "sourceRef": "Chương 9 — Bài 4, Mục 4.2: Phương pháp lắp dựng cốt thép (Slide 101–103)"
  },
  {
    "id": 145,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Yêu cầu chất lượng vữa bê tông và xác định cấp phối",
    "difficulty": "easy",
    "question": "Theo Bài 1 Chương 10, yêu cầu về thời gian thi công vữa bê tông, biện pháp kéo dài thời gian ninh kết và trình tự xác định cấp phối theo phương pháp tra bảng kết hợp thực nghiệm là gì?",
    "options": [
      "Thời gian trộn→đổ, đầm < thời gian ninh kết xi măng (kéo dài bằng phụ gia); tra bảng sơ bộ 1 m³ → thí nghiệm thực tế → xác định lại khối lượng thực tế/m³",
      "Thời gian từ lúc trộn đến khi đổ, đầm phải lớn hơn thời gian ninh kết của xi măng; chỉ cần tra bảng định mức là dùng ngay, không cần thí nghiệm kiểm tra thực tế",
      "Thời gian từ lúc trộn đến đổ, đầm kéo dài tùy ý bằng cách thêm nước lã trực tiếp tại công trường; kiểm tra thực nghiệm trước rồi mới tra bảng sơ bộ cho 1 m³ bê tông",
      "Độ chảy của vữa bê tông chỉ cần thiết khi đổ móng khối lớn không cốt thép; quy trình xác định cấp phối chỉ gồm bước cân tay xi măng với nước sạch tại công trường"
    ],
    "answer": 0,
    "explanation": "Theo Bài 1 (Slide 4–6): thời gian từ lúc trộn đến khi đổ, đầm bê tông phải nhỏ hơn thời gian ninh kết của xi măng (có thể kéo dài thời gian ninh kết bằng phụ gia). Phương pháp tra bảng kết hợp thực nghiệm gồm 3 bước: tra bảng xác định sơ bộ thành phần vật liệu cho 1 m³ → kiểm tra bằng thực nghiệm với nguyên liệu thực tế sẽ thi công → xác định lại khối lượng vật liệu thực tế cho 1 m³ bê tông.",
    "sourceRef": "Chương 10 — Bài 1: Khái niệm về công tác bê tông (Slide 4–6)"
  },
  {
    "id": 146,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Trình tự trộn bê tông thủ công và ưu điểm trộn cơ giới",
    "difficulty": "easy",
    "question": "Khi trộn bê tông bằng phương pháp thủ công và so sánh với trộn cơ giới, trình tự thao tác và ưu điểm nào sau đây là ĐÚNG theo bài giảng?",
    "options": [
      "Trộn đá với nước sạch trước rồi rắc xi măng và cát khô lên trên mặt đống vữa; cào luống thẳng cao 40 cm; trộn cơ giới tốn nhiều xi măng hơn vì dùng vữa nhão hơn",
      "Tưới ướt sân cứng không thấm; trộn cát+xi măng → đổ đá trộn đều → cào luống tròn cao 20 cm, đổ từ từ nước (hòa phụ gia) trộn đồng màu; cơ giới tiết kiệm xi măng do trộn vữa khô hơn",
      "Đổ toàn bộ cát, đá, xi măng và nước vào cùng lúc trên sân đất khô tự nhiên; cào thành luống vòng tròn cao 50 cm rồi hòa phụ gia khô trực tiếp với đá dăm trước khi gạt đều cả đống vữa",
      "Trộn thủ công trên sân cát khô không tưới nước để giảm độ sụt ban đầu; trộn thủ công luôn cho cường độ bê tông cao hơn trộn cơ giới và không cần kiểm tra độ chính xác dụng cụ định lượng"
    ],
    "answer": 1,
    "explanation": "Theo Bài 2 (Slide 9–11): trước khi trộn thủ công phải chuẩn bị sân nền cứng, bằng phẳng, không thấm và tưới ướt sân; trộn đều cát + xi măng → đổ đá vào trộn đều → cào thành luống vòng tròn cao 20 cm, đổ từ từ nước (hòa phụ gia đều vào nước) vào giữa và trộn đến khi đồng đều, đồng màu. Trộn cơ giới tiết kiệm xi măng so với trộn thủ công bởi có thể trộn vữa bê tông khô hơn.",
    "sourceRef": "Chương 10 — Bài 2, Mục 2.1 & 2.2: Kỹ thuật trộn bê tông (Slide 9–11)"
  },
  {
    "id": 147,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Đặc điểm, cấu tạo và phạm vi áp dụng máy trộn tự do",
    "difficulty": "easy",
    "question": "Phát biểu nào sau đây mô tả ĐÚNG về cấu tạo, dung tích phổ biến và ưu nhược điểm của máy trộn bê tông tự do (hình quả lê/quả táo)?",
    "options": [
      "Thùng trộn cố định kết hợp cánh trộn quay tốc độ cao, dung tích 500 – 1500 lít; năng suất lớn, chất lượng đồng nhất nhưng suất đầu tư rất cao nên chỉ dùng tại trạm trộn lớn",
      "Thùng trộn quay quanh trục, dung tích 100 – 250 lít, trộn rất nhanh và chất lượng vữa cao nhất; nhược điểm tốn nhiều điện năng nên chuyên dùng cho kết cấu nhà siêu cao tầng",
      "Thùng quay quanh trục (có/không cánh trộn), đưa lên tự rơi, 100 – 250 lít; đơn giản, dễ vận hành, tốn ít năng lượng; trộn chậm, chất lượng không cao, hợp công trình nhỏ",
      "Thùng trộn đứng yên không cần động cơ điện, dung tích 50 – 80 lít; ưu điểm đầu tư thấp, dễ di chuyển nhưng chỉ trộn được vữa siêu khô có tỷ lệ N/X cực thấp ở sân trộn nhỏ"
    ],
    "answer": 2,
    "explanation": "Theo Bài 2, Mục 2.2 (Slide 12), máy trộn tự do (hình quả lê/quả táo) có thùng trộn quay quanh trục, phía trong có/không có cánh trộn; khi thùng quay, hỗn hợp được đưa lên trên rồi rơi tự do xuống. Dung tích phổ biến 100 – 250 lít; ưu điểm: cấu tạo đơn giản, dễ vận hành, tốn ít năng lượng; nhược điểm: tốc độ trộn chậm, chất lượng vữa không cao, phù hợp với công trình nhỏ.",
    "sourceRef": "Chương 10 — Bài 2, Mục 2.2: Phân loại máy trộn bê tông (Slide 12)"
  },
  {
    "id": 148,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Chu kỳ mẻ trộn và ý nghĩa hệ số thành phẩm khi tính năng suất máy trộn",
    "difficulty": "medium",
    "question": "Trong công thức tính năng suất máy trộn P = V·n·k1·k2 (m³/h), ý nghĩa và khoảng giá trị của hệ số k1, k2 cùng phạm vi thời gian một chu kỳ mẻ trộn Tck = t1 + t2 + t3 + t4 + t5 là gì?",
    "options": [
      "k1 là hệ số sử dụng máy theo thời gian (0,9 ÷ 0,95); k2 là hệ số thành phẩm (0,67 ÷ 0,72) do hao hụt rơi vãi; Tck = 10 – 30 giây gồm 3 khâu nạp liệu, trộn đều, xả vữa ra",
      "k1 là hệ số thành phẩm (0,85 ÷ 0,95) biểu thị sự tăng thể tích vữa sau trộn nước; k2 là hệ số dung tích hữu ích (0,75); Tck = 180 – 300 giây cho mọi máy trộn cơ giới lớn",
      "k1 là hệ số độ sụt vữa (0,5 ÷ 0,6) phụ thuộc tỷ lệ N/X; k2 là hệ số tổn thất rơi vãi (0,8 ÷ 0,9); Tck = 30 – 50 giây chỉ gồm hai khâu chính là đổ cốt liệu và quay trộn",
      "k1: thành phẩm (0,67 ÷ 0,72, giảm V bê tông so với cốt liệu); k2: sử dụng thời gian (0,9 ÷ 0,95); Tck = 60 – 120 s (5 khâu: trút cốt liệu → quay thùng về)"
    ],
    "answer": 3,
    "explanation": "Theo Slide 15 (Chương 10), trong công thức P = V·n·k1·k2: V = 0,75·V0 là dung tích hữu ích; k1 = 0,67 ÷ 0,72 là hệ số thành phẩm (do sụt giảm thể tích bê tông so với thể tích cốt liệu rời); k2 = 0,9 ÷ 0,95 là hệ số sử dụng máy theo thời gian; chu kỳ Tck = t1 + t2 + t3 + t4 + t5 = 60 – 120 giây (trút cốt liệu, trộn, nghiêng thùng, trút vữa ra, quay thùng về vị trí ban đầu).",
    "sourceRef": "Chương 10 — Bài 2, Mục 2.2: Năng suất máy trộn (Slide 15)"
  },
  {
    "id": 149,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Vận chuyển vữa bê tông ngoài công trường và theo phương đứng",
    "difficulty": "medium",
    "question": "Theo phân loại kỹ thuật vận chuyển hỗn hợp bê tông ở Bài 3 Chương 10, nhận định nào sau đây về phương tiện vận chuyển cự ly lớn (ngoài công trường) và vận chuyển theo phương đứng trong công trường là ĐÚNG?",
    "options": [
      "Ngoài công trường: ôtô tự đổ không chuyên dùng, tốt nhất là xe bồn; phương đứng thủ công kết hợp cơ giới gồm thăng tải (vận thăng nâng hàng), cần trục thiếu nhi",
      "Ngoài công trường: xe ôtô tự đổ là phương tiện chuyên dùng tốt nhất cho mọi mác bê tông; phương đứng thủ công kết hợp cơ giới gồm băng chuyền nghiêng và xe rùa đẩy sàn",
      "Vận chuyển theo phương đứng bằng ròng rọc, tời tay cho năng suất rất cao nên thường áp dụng đại trà cho khối lượng bê tông lớn khoảng 100 – 200 m³/ca thi công liên tục",
      "Thời gian vận chuyển vữa bê tông được quy định cố định là 3 giờ cho mọi loại xi măng và điều kiện thời tiết nóng hay lạnh, không cần làm thí nghiệm kiểm tra độ sụt lại"
    ],
    "answer": 0,
    "explanation": "Theo Bài 3 (Slide 18–19, 23–24): thời gian vận chuyển cần thí nghiệm theo điều kiện thời tiết, loại xi măng và phụ gia (càng ngắn càng tốt); ở cự ly lớn ngoài công trường, xe ôtô tự đổ không phải phương tiện chuyên dùng và tốt nhất là xe bồn. Trong công trường theo phương đứng: thủ công dùng ròng rọc/tời (khối lượng ít); thủ công kết hợp cơ giới gồm thăng tải (vận thăng nâng hàng) và cần trục thiếu nhi.",
    "sourceRef": "Chương 10 — Bài 3, Mục 3.1 & 3.2: Vận chuyển hỗn hợp bê tông (Slide 18–19, 23–24)"
  },
  {
    "id": 150,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Bài toán tính chiều cao và độ xa vận chuyển yêu cầu của cần trục tháp",
    "difficulty": "hard",
    "question": "Một công trình sử dụng cần trục tháp cẩu thùng vữa bê tông lên sàn thi công có chiều cao tối đa HL = 28,0 m. Biết chiều cao thùng vữa h2 = 1,8 m, chiều cao thiết bị treo buộc h3 = 1,2 m, chọn chiều cao an toàn h1 = 1,0 m; khoảng cách từ tâm đường ray đến mép ngoài đối trọng lđ = 3,5 m, khoảng cách an toàn lAT = 1,0 m và chiều rộng thi công công trình atc = 22,5 m. Chiều cao vận chuyển yêu cầu Hy/c và độ xa vận chuyển yêu cầu Ry/c lần lượt bằng bao nhiêu?",
    "options": [
      "Hy/c = 31,0 m; Ry/c = 26,0 m",
      "Hy/c = 32,0 m; Ry/c = 27,0 m",
      "Hy/c = 30,8 m; Ry/c = 27,0 m",
      "Hy/c = 32,0 m; Ry/c = 23,5 m"
    ],
    "answer": 1,
    "explanation": "Theo công thức chọn cần trục tháp (Slide 28–29): chiều cao vận chuyển yêu cầu Hy/c = HL + h1 + h2 + h3 = 28,0 + 1,0 + 1,8 + 1,2 = 32,0 m; độ xa vận chuyển yêu cầu Ry/c = lđ + lAT + atc = 3,5 + 1,0 + 22,5 = 27,0 m.",
    "sourceRef": "Chương 10 — Bài 3, Mục 3.2: Chọn thông số cần trục tháp (Slide 28–29)"
  },
  {
    "id": 151,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Bài toán tính năng suất ca của cần trục tháp vận chuyển bê tông",
    "difficulty": "hard",
    "question": "Một cần trục tháp cẩu thùng đựng vữa bê tông có thể tích V = 1,0 m³/lần cẩu, làm việc t = 8 giờ/ca với hệ số sử dụng theo thời gian Ktg = 0,75. Thời gian các khâu trong một chu kỳ gồm: rót vữa trv = 2 phút, neo buộc tb = 1 phút, vận chuyển đi và về tvc = 4 phút, đổ bê tông vào cấu kiện lớn tđ = 2 phút. Theo công thức trong bài giảng, năng suất ca Qsd của cần trục tháp là bao nhiêu?",
    "options": [
      "36,0 m³/ca",
      "53,3 m³/ca",
      "40,0 m³/ca",
      "45,0 m³/ca"
    ],
    "answer": 2,
    "explanation": "Thời gian một chu kỳ làm việc của cần trục: Tck = trv + tb + tvc + tđ = 2 + 1 + 4 + 2 = 9 phút. Năng suất ca của cần trục tháp: Qsd = (60 · Ktg · t · V) / Tck = (60 × 0,75 × 8 × 1,0) / 9 = 360 / 9 = 40,0 m³/ca.",
    "sourceRef": "Chương 10 — Bài 3, Mục 3.2: Năng suất cần trục tháp (Slide 30)"
  },
  {
    "id": 152,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Phân loại máy bơm bê tông và giải pháp bơm nhà cao tầng",
    "difficulty": "easy",
    "question": "Theo bài giảng Chương 10, máy bơm bê tông được phân thành hai loại cơ bản nào và khi thi công nhà cao tầng (như dự án Lotte Hà Nội) thường kết hợp thêm thiết bị gì?",
    "options": [
      "Máy bơm ly tâm và máy bơm chân không; nhà cao tầng kết hợp thêm hệ băng chuyền nghiêng nhiều tầng",
      "Máy bơm thủ công và máy bơm bán cơ giới; nhà cao tầng kết hợp thêm xe rùa vận chuyển trên sàn",
      "Máy bơm vữa khô và máy bơm vữa dẻo; nhà cao tầng kết hợp thêm vận thăng nâng người chuyên dụng",
      "Bơm tự hành và bơm cố định; nhà cao tầng dùng bơm cố định kết hợp cần phân phối thủy lực"
    ],
    "answer": 3,
    "explanation": "Theo Bài 3, Mục 3.2 (Slide 31, 34–36), máy bơm bê tông có năng suất cao và gồm 2 loại chính: máy bơm tự hành và máy bơm cố định; trong thi công nhà cao tầng (minh họa dự án Lotte Hà Nội) sử dụng máy bơm cố định kết hợp cần phân phối thủy lực.",
    "sourceRef": "Chương 10 — Bài 3, Mục 3.2: Bơm bê tông (Slide 31, 34–36)"
  },
  {
    "id": 153,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Nguyên tắc 2 và Nguyên tắc 3 trong công tác đổ bê tông",
    "difficulty": "medium",
    "question": "Nội dung, mục đích và biện pháp thực hiện của Nguyên tắc 2 (hướng đổ theo phương đứng) và Nguyên tắc 3 (hướng đổ theo phương ngang) khi đổ bê tông là gì?",
    "options": [
      "NT2: đổ từ trên xuống đảm bảo NSLĐ (sàn công tác cao hơn mặt BT); NT3: đổ từ xa về gần tránh đi lên BT vừa đổ (sàn lắp ghép, đổ xong tháo ván)",
      "NT2: đổ từ dưới lên để chống phân tầng cốt liệu (bơm trực tiếp qua đáy khuôn); NT3: đổ từ gần ra xa để rút ngắn chiều dài ống bơm và hệ sàn công tác",
      "NT2: bắc sàn công tác thấp hơn mặt bê tông cần đổ để giảm chiều cao rơi tự do; NT3: bố trí sàn công tác cố định không tháo rời suốt quá trình đổ sàn",
      "NT2: chỉ áp dụng khi đổ bằng máy bơm tự hành có cần vươn dài; NT3: cho phép công nhân và xe rùa đi trực tiếp trên mặt bê tông vừa đổ để đầm mặt"
    ],
    "answer": 0,
    "explanation": "Theo Bài 4, Mục 4.2 (Slide 43–44): Nguyên tắc 2 yêu cầu đổ từ trên xuống để đảm bảo năng suất lao động bằng cách bắc hệ sàn công tác cao hơn mặt bê tông kết cấu cần đổ; Nguyên tắc 3 yêu cầu đổ từ xa về gần so với vị trí tiếp nhận vữa để người và phương tiện không đi lại trên kết cấu vừa đổ xong, thực hiện bằng sàn công tác lắp ghép (đổ đến đâu tháo ván sàn đến đó).",
    "sourceRef": "Chương 10 — Bài 4, Mục 4.2: Nguyên tắc 2 & Nguyên tắc 3 đổ bê tông (Slide 43–44)"
  },
  {
    "id": 154,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Điều kiện áp dụng sơ đồ đổ xếp chồng và sơ đồ lớp xiên",
    "difficulty": "medium",
    "question": "Khi tổ chức đổ bê tông liên tục (Nguyên tắc 4) với diện tích cần đổ F0 và diện tích cho phép đổ liên tục F, điều kiện áp dụng và đối tượng cấu kiện điển hình của sơ đồ xếp chồng và sơ đồ lớp xiên là gì?",
    "options": [
      "Xếp chồng dùng khi F0 > F cho dầm, sàn mỏng; lớp xiên dùng khi F0 < F cho cột, tường có chiều cao lớn",
      "Xếp chồng: cấu kiện cao, F0 < F (cột, tường); lớp xiên: cấu kiện đổ 1 lớp, F0 > F (dầm, sàn)",
      "Cả xếp chồng và lớp xiên đều chỉ áp dụng khi F0 < F đối với móng bè hoặc khối lớn đổ nhiều lớp",
      "Sơ đồ xếp chồng áp dụng cho sàn mỏng đổ 1 lớp; sơ đồ lớp xiên áp dụng cho cột cao có F0 < F"
    ],
    "answer": 1,
    "explanation": "Theo Slide 46 (Chương 10), các sơ đồ đổ bê tông liên tục gồm: (1) Sơ đồ xếp chồng: cấu kiện có chiều cao lớn, F0 < F (cột, tường...); (2) Sơ đồ bậc thang: khi đổ nhiều lớp và F0 > F (móng, khối lớn); (3) Sơ đồ lớp xiên: cấu kiện cần đổ 1 lớp bê tông và F0 > F (dầm, sàn).",
    "sourceRef": "Chương 10 — Bài 4, Mục 4.2: Các sơ đồ đổ bê tông liên tục (Slide 46)"
  },
  {
    "id": 155,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Phân loại lý do bố trí mạch ngừng và mạch ngừng dầm – sàn",
    "difficulty": "medium",
    "question": "Theo Bài 4 và Bài 5 Chương 10, sự khác biệt giữa \"mạch ngừng kỹ thuật\" với \"mạch ngừng tổ chức\" là gì, và khi nào có thể đổ riêng dầm và sàn có bố trí mạch ngừng phù hợp?",
    "options": [
      "Mạch ngừng kỹ thuật do thiếu nhân lực, thiết bị; mạch ngừng tổ chức nhằm giảm co ngót, ứng suất nhiệt; chiều cao dầm > 40 cm bắt buộc tách đổ riêng với sàn",
      "Mạch ngừng kỹ thuật chỉ xảy ra bất ngờ do mưa bão hoặc mất điện; với mọi chiều cao dầm, dầm và sàn tuyệt đối không tách đổ riêng hay để mạch ngừng",
      "Kỹ thuật: giảm phức tạp thi công, giảm co ngót, ứng suất nhiệt; tổ chức: thiếu nhân lực/thiết bị/nguồn cung; dầm > 80 cm có thể đổ riêng sàn",
      "Mạch ngừng tổ chức là mặt tiếp giáp hai lớp bê tông chưa ninh kết; khi dầm > 50 cm phải luôn để mạch ngừng nằm ngang chạy dọc giữa thân dầm"
    ],
    "answer": 2,
    "explanation": "Theo Mục 4.3 (Slide 48) và Mục 5.1 (Slide 53): mạch ngừng là mặt liên kết giữa lớp bê tông đã đông cứng và lớp mới; mạch ngừng kỹ thuật nhằm giảm độ phức tạp thi công kết cấu phức tạp, giảm co ngót và ứng suất nhiệt; mạch ngừng tổ chức do nhân lực, thiết bị, nguồn cung cấp bê tông không đủ để đổ liên tục (ngoài ra còn do thời tiết). Với dầm – sàn toàn khối, khi chiều cao dầm > 80 cm có thể đổ riêng và bố trí mạch ngừng phù hợp.",
    "sourceRef": "Chương 10 — Bài 4 (Slide 48) & Bài 5, Mục 5.1 (Slide 53)"
  },
  {
    "id": 156,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Bản chất quá trình đầm bê tông và dấu hiệu nhận biết đầm đạt",
    "difficulty": "medium",
    "question": "Bản chất vật lý của quá trình đầm rung bê tông là gì và dấu hiệu trực quan nào tại hiện trường cho biết vữa bê tông tại một vị trí đã được đầm đủ?",
    "options": [
      "Rung động làm giảm áp suất hỗn hợp để hút thêm không khí tạo độ xốp; dừng đầm ngay khi đá lớn nổi toàn bộ lên trên mặt bê tông và sủi bọt mạnh",
      "Rung động làm bê tông đông cứng tức thì ngay khi đang đầm; dừng đầm khi thấy mặt bê tông khô cứng lại, không còn vữa ướt và có vết nứt nhẹ",
      "Rung động chỉ làm phẳng lớp vữa mặt mà không tác động đến cốt liệu bên trong; dừng đầm sau đúng 5 giây cố định bất kể độ sụt hay bọt khí",
      "Rung động làm bê tông \"loãng\" lấp đầy khuôn, tăng áp suất đẩy bọt khí giúp đặc chắc; dừng khi không lún nữa và nước xi măng nổi bề mặt"
    ],
    "answer": 3,
    "explanation": "Theo Mục 6.1 & 6.2 (Slide 63–64, 67), đầm rung truyền rung động tới cốt liệu và nước làm bê tông \"loãng\" ra chảy lấp đầy ván khuôn; trong phạm vi đầm, áp suất hỗn hợp tăng lên đẩy bọt khí ra ngoài giúp bê tông đặc chắc và bám tốt cốt thép. Dấu hiệu nhận biết đã đầm đủ là bê tông không lún xuống nữa và nước xi măng (nước bê tông) nổi lên trên bề mặt.",
    "sourceRef": "Chương 10 — Bài 6, Mục 6.1 & 6.2: Bản chất & kỹ thuật đầm bê tông (Slide 63–64, 67)"
  },
  {
    "id": 157,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Cấu tạo đầm dùi và kỹ thuật thi công đầm gang thủ công",
    "difficulty": "medium",
    "question": "Theo Bài 6 Chương 10, thông số kích thước cấu tạo của đầu đầm dùi (đầm chấn động trong) và yêu cầu thao tác khi sử dụng đầm gang thủ công là gì?",
    "options": [
      "Đầm dùi vỏ gang, L=40–50 cm, D=30–40 mm (đầu rung, lõi nón, trục quay cứng, lò xo, dây mềm, động cơ); đầm gang 8–10 kg, sụt ≥ 6 cm, nâng 10–20 cm thả vuông góc, chồng 5 cm",
      "Đầm dùi vỏ nhựa chịu lực, L=80–100 cm, D=100–120 mm gồm động cơ rời và dây kéo dài; đầm gang nặng 20–25 kg dùng cho vữa khô độ sụt ≤ 2 cm, nâng cao 50 cm thả xiên góc 45°",
      "Đầm dùi vỏ gang, L=15–20 cm, D=10–15 mm gồm bản đế phẳng và đai thép siết; đầm gang nặng 3–5 kg dùng cho vữa độ sụt ≤ 3 cm, nâng cao 40 cm thả tự do không cần chồng nhát đầm lại",
      "Đầm dùi không có động cơ hay dây mềm mà truyền rung qua sườn ván khuôn; đầm gang nặng 15–18 kg chuyên dùng để đầm cột hẹp có cốt thép ken dày thay thế cho que sắt gõ thủ công"
    ],
    "answer": 0,
    "explanation": "Theo Bài 6, Mục 6.2 (Slide 64–65): đầm chấn động trong (đầm dùi) có vỏ gang, L = 40 – 50 cm, D = 30 – 40 mm, gồm đầu rung, lõi hình nón, trục quay cứng, lò xo, dây mềm và động cơ, dùng cho kết cấu chiều dày lớn. Đầm gang thủ công nặng 8 – 10 kg, áp dụng cho nền, sàn có độ sụt bê tông ≥ 6 cm, nâng cao 10 – 20 cm thả vuông góc, nhát sau chồng nhát trước 5 cm không bỏ sót.",
    "sourceRef": "Chương 10 — Bài 6, Mục 6.2: Đầm thủ công & đầm chấn động trong (Slide 64–65)"
  },
  {
    "id": 158,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Bài toán tính năng suất lý thuyết và hữu ích của đầm bàn",
    "difficulty": "hard",
    "question": "Một đầm mặt (đầm bàn) có diện tích mặt đầm F = 0,25 m² thi công đầm bản sàn dày δ = 0,15 m. Thời gian đầm tại mỗi vị trí t1 = 35 giây, thời gian di chuyển đầm t2 = 10 giây, hệ số hữu ích k = 0,75. Theo công thức trong bài giảng, năng suất lý thuyết P và năng suất hữu ích P1 của đầm bàn lần lượt là bao nhiêu?",
    "options": [
      "P = 3,86 m³/h; P1 = 2,89 m³/h",
      "P = 3,00 m³/h; P1 = 2,25 m³/h",
      "P = 6,00 m³/h; P1 = 4,50 m³/h",
      "P = 2,25 m³/h; P1 = 1,69 m³/h"
    ],
    "answer": 1,
    "explanation": "Theo công thức năng suất đầm mặt (Slide 71): năng suất lý thuyết P = F · δ · 3600 / (t1 + t2) = 0,25 × 0,15 × 3600 / (35 + 10) = 135 / 45 = 3,00 m³/h. Năng suất hữu ích P1 = k · P = 0,75 × 3,00 = 2,25 m³/h.",
    "sourceRef": "Chương 10 — Bài 6, Mục 6.2: Năng suất đầm mặt (Slide 71)"
  },
  {
    "id": 159,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Bản chất bảo dưỡng bê tông và phương pháp bảo dưỡng khô",
    "difficulty": "easy",
    "question": "Theo Bài 7 Chương 10 (tham chiếu TCVN 8828:2011 & TCVN 9345:2012), biện pháp thực hiện và thời gian bảo dưỡng của phương pháp \"bảo dưỡng khô\" ở khu vực phía Bắc được quy định như thế nào?",
    "options": [
      "Để bề mặt bê tông phơi nắng tự nhiên không che phủ trong 7 ngày mùa hè và 10 ngày mùa đông giúp thoát ẩm nhanh",
      "Tưới nước ngập mặt sàn liên tục trong 1 ngày mùa hè và 2 ngày mùa đông rồi dùng quạt công nghiệp sấy khô mặt",
      "Hoàn thiện mặt xong phủ nilon hoặc phun màng Sika giữ ẩm; phía Bắc: 3 ngày (hè), 4 ngày (đông)",
      "Chỉ phủ màng nilon vào ban đêm trong 12 giờ đầu sau đổ, ban ngày tháo bỏ màng để bê tông thoát ẩm sớm hơn"
    ],
    "answer": 2,
    "explanation": "Theo Mục 7.1 & 7.2 (Slide 76 & 78), bảo dưỡng là quá trình kiểm soát sự bay hơi nước một cách khoa học để tạo trường nhiệt – ẩm thuận lợi phát triển cường độ bê tông. Với phương pháp bảo dưỡng khô, sau khi hoàn thiện bề mặt tiến hành phủ màng nilon hoặc phun màng Sika; thời gian bảo dưỡng ở khu vực phía Bắc là 3 ngày (mùa hè) và 4 ngày (mùa đông).",
    "sourceRef": "Chương 10 — Bài 7, Mục 7.1 & 7.2: Bản chất & bảo dưỡng khô (Slide 76, 78)"
  },
  {
    "id": 160,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Tình huống công trường: Nguyên nhân và xử lý nứt chân chim, trắng mặt và rỗ thấu suốt",
    "difficulty": "hard",
    "question": "Trong quá trình nghiệm thu hoàn thiện phần thô tại công trường, kỹ sư ghi nhận 3 dạng khuyết tật bê tông khác nhau ở 3 cấu kiện: (1) nứt chân chim li ti không theo hướng xuất hiện vài giờ sau đổ, (2) hiện tượng trắng mặt bê tông, và (3) rỗ thấu suốt xuyên qua kết cấu. Nguyên nhân và biện pháp xử lý ĐÚNG cho cả 3 khuyết tật này theo bài giảng là gì?",
    "options": [
      "Cả 3 khuyết tật đều do thiếu thép chịu lực và tính sai nội lực nên bắt buộc đập bỏ toàn bộ cả 3 cấu kiện bị lỗi rồi đổ lại bê tông mới hoàn toàn từ đầu cho an toàn kết cấu",
      "Nứt chân chim và trắng mặt đều phải đục bỏ toàn bộ lớp bê tông bảo vệ đến cốt thép rồi bơm vữa mác cao; rỗ thấu suốt xuyên kết cấu chỉ cần quét nước xi măng bịt kín mặt ngoài",
      "Nứt chân chim do tháo ván khuôn quá sớm nên gia cường sợi cacbon; trắng mặt do trộn dư nước nên sấy khô bề mặt; rỗ thấu suốt chỉ cần trát phẳng vữa xi măng ở cả hai mặt ngoài",
      "Chân chim (mất nước do bảo dưỡng sai): quét/trát hồ XM; trắng mặt: bao tải tưới 5÷7 ngày hoặc đục/chà trát XM; rỗ thấu suốt: tẩy đến BT tốt, ghép VK, bơm BT mác cao"
    ],
    "answer": 3,
    "explanation": "Theo Bài 7, Mục 7.3 (Slide 79, 81–83): (1) Nứt bề mặt (chân chim) xuất hiện vài giờ sau đổ do bảo dưỡng sai làm mất nước, biến dạng dẻo vượt giới hạn cho phép → xử lý bằng quét nước xi măng hoặc trát hồ xi măng; (2) Trắng mặt do bảo dưỡng không đúng cách → che phủ bao tải tưới nước thường xuyên 5 ÷ 7 ngày hoặc đục bỏ/chà bề mặt trát lại bằng xi măng; (3) Rỗ thấu suốt (xuyên qua kết cấu) → tẩy chỗ rỗ đến bê tông tốt, ghép ván khuôn và bơm vữa bê tông mác cao.",
    "sourceRef": "Chương 10 — Bài 7, Mục 7.3: Khuyết tật bê tông (Slide 79, 81–83)"
  },
  {
    "id": 161,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Các loại công tác đất — Ký hiệu thể tích & Lấp đất",
    "difficulty": "easy",
    "question": "Theo Chương 1 (Bài 1, mục 1.2) bài giảng Kỹ thuật Thi công I, phát biểu nào dưới đây là đúng về ký hiệu thể tích của công tác đào, đắp đất và đặc điểm của công tác lấp đất, san đất?",
    "options": [
      "Đào ký hiệu V−, đắp V+; lấp đất không phụ thuộc độ cao xung quanh",
      "Đào ký hiệu V+, đắp ký hiệu V−; san đất luôn giữ nguyên đất, không bao giờ chở đến, lấy đi",
      "Đào là V+, đắp là V−; lấp đất làm chỗ trũng cao bằng xung quanh tự nhiên",
      "Đào và đắp đều ký hiệu V+; lấp đất chỉ là bóc bỏ lớp đất mùn, thực vật ở trên bề mặt"
    ],
    "answer": 2,
    "explanation": "Theo Bài 1 mục 1.2 (Chuong1-3, trang 4–6): đào đất hạ độ cao mặt đất tự nhiên xuống độ cao thiết kế (thể tích V+); đắp đất nâng độ cao mặt đất tự nhiên lên độ cao thiết kế (thể tích V−); san đất có thể kết hợp với đào hoặc đắp nên lượng đất tổng mặt bằng có thể lấy đi hoặc chở đến; lấp đất làm cho chỗ đất trũng cao bằng khu vực xung quanh và phụ thuộc độ cao tự nhiên của khu vực xung quanh.",
    "sourceRef": "KTTC1, Chương 1, Bài 1, mục 1.2 (slide 4–6)"
  },
  {
    "id": 162,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Giải phóng mặt bằng (TCVN 4447:2012)",
    "difficulty": "easy",
    "question": "Theo nội dung Giải phóng mặt bằng tại Chương 3 (Bài 1, mục 1 — tham khảo Mục 3, TCVN 4447:2012), nhóm công việc nào dưới đây gồm đúng các nội dung của công tác giải phóng mặt bằng?",
    "options": [
      "Phá nhà cũ; dời hạ tầng, mồ mả; dọn cây cỏ, đá mồ côi; giao mốc giới",
      "Phá nhà cũ; đào rãnh ngầm; rải vôi chu vi hố; hạ cây to; giao mốc",
      "Dời hạ tầng, mồ mả; dọn thảm cỏ thấp; đóng cọc thế lắp ván ngang; phá đá mồ côi",
      "Dọn thảm cỏ thấp; hạ nước kim lọc nông; hạ cây to; dời đá mồ côi; giao cốt chuẩn"
    ],
    "answer": 0,
    "explanation": "Theo Bài 1 mục 1 (Chuong1-3, slide 27 — tham khảo Mục 3. Công tác chuẩn bị, TCVN 4447:2012), giải phóng mặt bằng gồm 6 công việc: phá dỡ công trình cũ; di chuyển hệ thống kỹ thuật, mồ mả; xử lý hệ thảm thực vật thấp; chặt, hạ, di chuyển cây to; phá bỏ, di chuyển đá mồ côi; và bàn giao mốc giới.",
    "sourceRef": "KTTC1, Chương 3, Bài 1, mục 1; Mục 3, TCVN 4447:2012 (slide 27)"
  },
  {
    "id": 163,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Chống vách đất — Lựa chọn biện pháp khi có nước ngầm",
    "difficulty": "medium",
    "question": "Đào hố móng sâu 3 m, mực nước ngầm ở độ sâu -1,4 m. Nên sử dụng biện pháp chống vách đất nào sau đây?",
    "options": [
      "Tường chắn đất bằng cừ thép",
      "Giằng neo giữ mái đất",
      "Chống bằng ván lát ngang",
      "Chống bằng ván lát dọc"
    ],
    "answer": 0,
    "explanation": "Theo Chương 3 (Bài 4), hố móng sâu 3 m có mực nước ngầm ở độ sâu -1,4 m cao hơn đáy hố đào nên cần dùng tường chắn đất bằng cừ thép (như cừ lasen) để vừa chắn nước ngầm vừa giữ ổn định vách đất.",
    "sourceRef": "KTTC1, Chương 3, Bài 4 (Câu 1)"
  },
  {
    "id": 164,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Nguyên tắc xác định kích thước & Tính khối lượng đất",
    "difficulty": "easy",
    "question": "Theo Chương 2 (Bài 1, slide 21) về nguyên tắc xác định kích thước và tính khối lượng công trình đất, nhận định nào dưới đây là chính xác?",
    "options": [
      "Đường, mương, mặt nền bắt buộc phải mở rộng kích thước thêm 2–5 m như hố móng thi công cơ giới",
      "Đúng dạng dùng công thức sẵn, khác thì chia nhỏ; đường, mương lấy bằng thiết kế",
      "Không đúng dạng hình học vẫn dùng công thức hộp, nón, không chia nhỏ",
      "Tính khối lượng đất chỉ dùng công thức thủ công, không được dùng các phần mềm CAD hay Revit"
    ],
    "answer": 1,
    "explanation": "Theo nguyên tắc tính ở Bài 1 Chương 2 (Chuong1-3, slide 21): phương pháp dựa vào công thức hình học hoặc công cụ (Revit, CAD…); hình dạng đúng hình học thông thường (trụ, hộp, nón...) áp dụng công thức sẵn; không đúng dạng thì chia nhỏ; công trình đường, mương, mặt nền… lấy kích thước tính toán bằng kích thước công trình.",
    "sourceRef": "KTTC1, Chương 2, Bài 1 (slide 21)"
  },
  {
    "id": 165,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Hạ mực nước ngầm — Chiều dày lớp mao dẫn & Yêu cầu chung",
    "difficulty": "medium",
    "question": "Khi thi công hố móng nằm dưới mực nước ngầm trên hai khu vực có địa chất khác nhau là (1) cát hạt trung và (2) đất sét, hoàng thổ, chiều dày lớp đất ướt trên mực nước ngầm do hiện tượng mao dẫn lần lượt là bao nhiêu và yêu cầu bắt buộc nào phải thực hiện?",
    "options": [
      "Cát hạt trung: 0,5 m; đất sét, hoàng thổ: 0,3 m; chỉ cần hạ mực nước ngầm và không cần lập thiết kế riêng cho công tác hạ nước.",
      "Cát hạt trung: 0,1 m; đất sét, hoàng thổ: 0,5 m; cần kết hợp tiêu nước mặt với tiêu nước ngầm và có thiết kế hạ mực nước ngầm.",
      "Cát hạt trung: 0,3 m; đất sét, hoàng thổ: 0,1 m; cần kết hợp tiêu nước mặt với tiêu nước ngầm và có thiết kế hạ mực nước ngầm.",
      "Cát hạt trung: 0,3 m; đất sét, hoàng thổ: 0,3 m; chỉ cần tiêu nước mặt cục bộ và không để đọng nước, ngập hố móng."
    ],
    "answer": 2,
    "explanation": "Theo bảng chiều dày lớp đất ướt nằm trên mực nước ngầm do mao dẫn (Chuong1-3, Chương 3, Bài 2, mục 1.1, slide 32): cát thô, cát hạt trung và cát hạt nhỏ là 0,3 m; cát mịn, đất pha là 0,5 m; đất sét pha, đất sét và hoàng thổ là 0,1 m. Khi hố móng dưới mực nước ngầm phải kết hợp tiêu nước mặt với tiêu nước ngầm và phải có thiết kế cho công tác hạ mực nước ngầm.",
    "sourceRef": "KTTC1, Chương 3, Bài 2, mục 1.1 (slide 32)"
  },
  {
    "id": 166,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Đào thẳng đứng không chống vách & phạm vi áp dụng ván ngang",
    "difficulty": "medium",
    "question": "Yếu tố nào quan trọng nhất khi xét chiều sâu đào đất thẳng đứng không cần chống vách (TCVN 4447:2012) và chống vách bằng ván ngang áp dụng trong điều kiện nào?",
    "options": [
      "Tính chất của đất; ván ngang: rãnh sâu 3–5 m, ít nước ngầm, đất dính kết nhỏ",
      "Độ sâu móng và loại máy đào; ván ngang: hố đào sâu trên 8 m có mực nước ngầm cao",
      "Bề rộng đáy hố; ván ngang: đất bùn ẩm ướt, cát chảy sâu 2–4 m",
      "Lưu tốc nước mưa và khoảng lùi; ván ngang: hố sâu nhiều tầng hầm sát nhà lân cận"
    ],
    "answer": 0,
    "explanation": "Theo Chương 3 (Bài 4, mục 4.1 và 4.2, tham khảo TCVN 4447:2012), yếu tố quan trọng nhất ảnh hưởng đến chiều sâu cho phép đào đất thẳng đứng không cần chống vách là tính chất của đất (đất chảy dẻo, cát chảy gần như không đào thẳng đứng được). Chống vách bằng ván ngang áp dụng cho rãnh sâu 3 – 5 m, không có hoặc ít nước ngầm, đất có độ dính kết nhỏ.",
    "sourceRef": "KTTC1, Chương 3, Bài 4, mục 4.1 & 4.2 (slide 52–53)"
  },
  {
    "id": 167,
    "chapter": "ch1-3",
    "chapterLabel": "Chương 1–3: Công tác đất & Chuẩn bị",
    "topic": "Khối lượng hố đào tập trung — Các khối thành phần V₁, V₂, V₃, V₄",
    "difficulty": "hard",
    "question": "Một hố đào tập trung mở mái dốc có kích thước đáy a = 5 m, b = 8 m, chiều sâu đào H = 3 m và hệ số mái dốc m = 0,5 (suy ra miệng hố c = 8 m, d = 11 m). Áp dụng công thức tách khối V = V₁ + 2V₂ + 2V₃ + 4V₄, các giá trị V₁, V₂, V₃, V₄ và tổng thể tích V lần lượt là bao nhiêu?",
    "options": [
      "V₁ = 120 m³; V₂ = 18 m³; V₃ = 11,25 m³; V₄ = 2,25 m³; tổng V = 187,5 m³.",
      "V₁ = 120 m³; V₂ = 11,25 m³; V₃ = 18 m³; V₄ = 2,25 m³; tổng V = 151,5 m³.",
      "V₁ = 120 m³; V₂ = 11,25 m³; V₃ = 18 m³; V₄ = 9,0 m³; tổng V = 214,5 m³.",
      "V₁ = 120 m³; V₂ = 11,25 m³; V₃ = 18 m³; V₄ = 2,25 m³; tổng V = 187,5 m³."
    ],
    "answer": 3,
    "explanation": "Theo Chương 2, mục 1.1 (Chuong1-3, slide 23–24): V₁ = a·b·H = 5×8×3 = 120 m³; V₂ = H·(d−b)·a/4 = 3×(11−8)×5/4 = 11,25 m³; V₃ = H·(c−a)·b/4 = 3×(8−5)×8/4 = 18 m³; V₄ = H·(c−a)·(d−b)/12 = 3×(8−5)×(11−8)/12 = 2,25 m³. Tổng V = 120 + 2×11,25 + 2×18 + 4×2,25 = 187,5 m³ (kiểm chứng lại bằng H[ab + cd + (a+c)(b+d)]/6 = 3×(40 + 88 + 247)/6 = 187,5 m³).",
    "sourceRef": "KTTC1, Chương 2, Bài 1, mục 1.1 (slide 23–24)"
  },
  {
    "id": 168,
    "chapter": "ch4",
    "chapterLabel": "Chương 4: Công tác đào đất",
    "topic": "Máy đào 1 gầu — Nguyên tắc chuẩn bị hiện trường (TCVN 4447:2012)",
    "difficulty": "easy",
    "question": "Ngoài quy định về khoảng cách từ gầu đào đến mặt đất khi di chuyển và đến thùng xe khi đổ đất, nhóm yêu cầu nào dưới đây thuộc đúng nguyên tắc đào đất bằng máy đào một gầu theo TCVN 4447:2012?",
    "options": [
      "Máy luôn đứng cao hơn hố đào; bỏ thoát nước; giữ nguyên vật cản làm cữ quay gầu.",
      "Chọn khoang đầu, đường đi hợp lý; dọn vật cản; thoát nước; chiều cao khoang phù hợp máy.",
      "Chỉ chọn đường đi ngắn nhất, bỏ qua khoang đầu; luôn đào sâu vượt tầm với giảm di chuyển.",
      "Ưu tiên đào từ vùng trũng lên cao; bỏ thoát nước mặt khi dùng máy đào bánh xích trên nền đất sét ướt."
    ],
    "answer": 1,
    "explanation": "Theo Chương 4, Bài 2, mục 2.2 (Chuong4, slide 9 — TCVN 4447:2012), các nguyên tắc đào đất bằng máy đào 1 gầu gồm: chọn khoang đào đầu tiên và đường di chuyển của máy hợp lý; dọn chướng ngại vật; có biện pháp thoát nước; khoảng cách gầu với mặt đất khi di chuyển ≥ 0,5 m; khoảng cách gầu với thùng xe khi đổ đất ≤ 0,7 m; và chiều cao khoang thích hợp với máy đào.",
    "sourceRef": "KTTC1, Chương 4, Bài 2, mục 2.2; TCVN 4447:2012 (slide 9)"
  },
  {
    "id": 169,
    "chapter": "ch4",
    "chapterLabel": "Chương 4: Công tác đào đất",
    "topic": "Máy đào gầu thuận — Khái niệm & Phân loại khoang đào theo R₀",
    "difficulty": "medium",
    "question": "Một máy đào gầu thuận có bán kính đào lớn nhất R_max = 10 m (bán kính đào tối ưu R₀ = 0,9·R_max = 9 m) được dùng để đào 3 khoang có chiều rộng lần lượt là B₁ = 11 m, B₂ = 15 m và B₃ = 20 m. Theo quy định phân loại khoang đào ở Bài 3 Chương 4, ba khoang đào này lần lượt thuộc loại nào?",
    "options": [
      "B₁ là khoang đào hẹp; B₂ là khoang đào hẹp; B₃ là khoang đào tiêu chuẩn.",
      "B₁ là khoang đào tiêu chuẩn; B₂ là khoang đào mở rộng; B₃ là khoang đào ngang.",
      "B₁ là khoang đào hẹp; B₂ là khoang đào tiêu chuẩn; B₃ là khoang đào mở rộng.",
      "B₁ là khoang đào hẹp; B₂ là khoang đào mở rộng; B₃ là khoang đào mở rộng."
    ],
    "answer": 2,
    "explanation": "Theo Chương 4, Bài 3, mục 3.3 (Chuong4, slide 15), với R₀ = 0,9·R_max = 9 m: khoang đào hẹp có B = 0,8 ÷ 1,5·R₀ (7,2 ÷ 13,5 m) nên B₁ = 11 m là khoang hẹp; khoang đào tiêu chuẩn có B = 1,5 ÷ 1,9·R₀ (13,5 ÷ 17,1 m) nên B₂ = 15 m là khoang tiêu chuẩn; khoang đào mở rộng có B = 2 ÷ 2,5·R₀ (18 ÷ 22,5 m) nên B₃ = 20 m là khoang mở rộng.",
    "sourceRef": "KTTC1, Chương 4, Bài 3, mục 3.3 (slide 15)"
  },
  {
    "id": 170,
    "chapter": "ch4",
    "chapterLabel": "Chương 4: Công tác đào đất",
    "topic": "Máy đào gầu thuận — Đào dọc đổ bên & Bước di chuyển",
    "difficulty": "hard",
    "question": "Một máy đào gầu thuận thi công theo sơ đồ đào dọc đổ bên có bán kính đào tối ưu R₀ = 10 m, bán kính đào tại vị trí máy đứng Rđ = 3 m và khoảng di chuyển máy khi đến vị trí đào mới l_n = 6 m. Nhận định nào dưới đây đúng về bước di chuyển tối đa cho phép, chiều rộng khoang đào B và phân loại khoang đào?",
    "options": [
      "Bước di chuyển phải nhỏ hơn 8 m (l_n = 6 m đạt yêu cầu); B = 22 m, nằm trong phạm vi khoang đào mở rộng (20 ÷ 25 m).",
      "Bước di chuyển phải nhỏ hơn 8 m (l_n = 6 m đạt yêu cầu); B = 16 m, nằm trong phạm vi khoang đào tiêu chuẩn (15 ÷ 19 m).",
      "Bước di chuyển phải nhỏ hơn 8 m (l_n = 6 m đạt yêu cầu); B = 19 m, nằm trong phạm vi khoang đào tiêu chuẩn (15 ÷ 19 m).",
      "Bước di chuyển phải nhỏ hơn 9 m (l_n = 6 m đạt yêu cầu); B = 22 m, vượt quá phạm vi khoang đào mở rộng (15 ÷ 19 m)."
    ],
    "answer": 0,
    "explanation": "Theo Chương 4, Bài 3, mục 3.3 (Chuong4, slide 15 & 17), sơ đồ đào dọc đổ bên áp dụng cho khoang đào mở rộng (B = 2 ÷ 2,5·R₀ = 20 ÷ 25 m), máy di chuyển dích dắc với bước < 0,8·R₀ = 8 m (l_n = 6 m đạt). Chiều rộng khoang đào B = 2·√(R₀² − l_n²) + 2·Rđ = 2·√(10² − 6²) + 2×3 = 2×8 + 6 = 22 m, nằm trong khoảng 20 ÷ 25 m.",
    "sourceRef": "KTTC1, Chương 4, Bài 3, mục 3.3 (slide 15, 17)"
  },
  {
    "id": 171,
    "chapter": "ch4",
    "chapterLabel": "Chương 4: Công tác đào đất",
    "topic": "Máy đào gầu nghịch — Giới hạn chiều rộng khoang đào theo R_max",
    "difficulty": "medium",
    "question": "Sử dụng máy đào gầu nghịch có bán kính đào lớn nhất R_max = 8 m (R₀ = 7,2 m). Căn cứ các thông số sơ đồ đào dọc và đào ngang tại Bài 4 Chương 4, giới hạn chiều rộng hố đào cho sơ đồ đào ngang một đường đào, dải chiều rộng đào dọc phổ biến và B_max đào dọc lần lượt là bao nhiêu?",
    "options": [
      "Đào ngang: B ≤ 7,2 m; đào dọc phổ biến: 10,22 ÷ 12,46 m; B_max đào dọc: 14,4 m.",
      "Đào ngang: B ≤ 8 m; đào dọc phổ biến: 12,0 ÷ 15,2 m; B_max đào dọc: 20,0 m.",
      "Đào ngang: B ≤ 8 m; đào dọc phổ biến: 6,4 ÷ 12,0 m; B_max đào dọc: 14,4 m.",
      "Đào ngang: B ≤ 8 m; đào dọc phổ biến: 11,36 ÷ 13,84 m; B_max đào dọc: 16,0 m."
    ],
    "answer": 3,
    "explanation": "Theo Chương 4, Bài 4, mục 4.3 (Chuong4, slide 24–25), các giới hạn chiều rộng của máy đào gầu nghịch được tính theo R_max (không dùng R₀): đào ngang một đường đào có B ≤ R_max = 8 m; đào dọc phổ biến có B = 1,42·R_max ~ 1,73·R_max = 11,36 ÷ 13,84 m; và chiều rộng đào dọc cực đại B_max = 2·R_max = 16,0 m.",
    "sourceRef": "KTTC1, Chương 4, Bài 4, mục 4.3 (slide 24–25)"
  },
  {
    "id": 172,
    "chapter": "ch4",
    "chapterLabel": "Chương 4: Công tác đào đất",
    "topic": "Máy ủi — Biện pháp chạy giật lùi & Năng suất thực dụng P_TD",
    "difficulty": "hard",
    "question": "Một máy ủi thi công theo sơ đồ đào thẳng về lùi với quãng đường đào l_d = 12 m (v_d = 1,0 m/s), vận chuyển l_vc = 24 m (v_vc = 1,5 m/s), vận tốc chạy về v₀ = 2,0 m/s; các thông số Z = 8 giờ/ca, q = 2,0 m³, K_s = 0,8, K_i = 1,0, K_t = 0,8. Khi áp dụng biện pháp chạy giật lùi tránh quay đầu giúp giảm thời gian thao tác t₀ từ 14 s xuống 4 s, chu kỳ T_ck và năng suất P_TD thay đổi như thế nào?",
    "options": [
      "T_ck giảm từ 54 s xuống 44 s; P_TD tăng từ 682,67 lên 837,82 m³/ca (155,15 m³/ca).",
      "T_ck giảm 60→50 s; P_TD tăng 614,4→737,28 m³/ca (tăng 122,88 m³/ca, 20%).",
      "T_ck giảm từ 60 s xuống 50 s; P_TD tăng từ 768,0 lên 921,6 m³/ca (20%).",
      "T_ck giảm từ 66 s xuống 56 s; P_TD tăng từ 558,55 lên 658,29 m³/ca (99,74 m³/ca)."
    ],
    "answer": 1,
    "explanation": "Theo Chương 4, Bài 6, mục 6.3 & 6.4 (Chuong4, slide 38–39): T_ck = l_d/v_d + l_vc/v_vc + (l_d + l_vc)/v₀ + t₀ = 12/1,0 + 24/1,5 + (12+24)/2,0 + t₀ = 46 + t₀. Với t₀ = 14 s thì T_ck1 = 60 s; khi chạy giật lùi tránh quay đầu (t₀ = 4 s) thì T_ck2 = 50 s. Tử số = 3600×Z×q×K_s×K_i×K_t = 3600×8×2,0×0,8×1,0×0,8 = 36.864. Do đó P_TD1 = 36.864/60 = 614,4 m³/ca; P_TD2 = 36.864/50 = 737,28 m³/ca (tăng thêm 122,88 m³/ca, tương đương 20%).",
    "sourceRef": "KTTC1, Chương 4, Bài 6, mục 6.3–6.4 (slide 38–39)"
  },
  {
    "id": 173,
    "chapter": "ch4",
    "chapterLabel": "Chương 4: Công tác đào đất",
    "topic": "Máy cạp — Sơ đồ đào hình elip, phân loại & hạn chế làm việc",
    "difficulty": "medium",
    "question": "Theo Chương 4 (Bài 7, mục 7.1 & 7.3), phát biểu nào dưới đây mô tả đúng về đặc điểm làm việc, phân loại máy cạp và sơ đồ đào hình elip?",
    "options": [
      "Rơ mooc và tự hành; leo dốc lớn đào hố sâu; elip có hai lần xúc và đổ trong vòng.",
      "Chỉ loại tự hành; chỉ đào và vận chuyển; elip đổi chiều quay nên bánh xe lâu hư.",
      "Rơ mooc và tự hành; đào hố nông (không leo dốc lớn); elip chạy kín 1 chiều làm mòn bánh.",
      "Bánh hơi và bánh xích; chuyên công trình dân dụng nhỏ; elip dùng cho cự ly trên 300 m để giảm góc quay."
    ],
    "answer": 2,
    "explanation": "Theo Chương 4, Bài 7, mục 7.1 & 7.3 (Chuong4, slide 41 & 43): máy cạp thực hiện đào đất, vận chuyển/đem đi đổ, san bằng và đầm sơ bộ nền đất đắp; không leo được dốc lớn nên chỉ đào hố nông; gồm máy cạp rơ mooc và máy cạp tự hành. Sơ đồ đào hình elip là sơ đồ vòng kín chạy dọc công trình, chạy liên tục và quay theo một chiều nên bánh xe chóng bị hư hỏng.",
    "sourceRef": "KTTC1, Chương 4, Bài 7, mục 7.1 & 7.3 (slide 41, 43)"
  },
  {
    "id": 174,
    "chapter": "ch5",
    "chapterLabel": "Chương 5: Đắp và đầm đất",
    "topic": "Kỹ thuật đắp lớp đất thoát nước và không thoát nước",
    "difficulty": "medium",
    "question": "Theo kỹ thuật đắp đất (Mục 1.6, Chương 5), khi phải đắp một loại đất thoát nước nằm phía dưới lớp đất không thoát nước thì chiều dày của lớp đất thoát nước phải đáp ứng yêu cầu nào?",
    "options": [
      "Lớn hơn chiều dày của lớp đất không thoát nước phía trên để ổn định.",
      "Bằng chiều dày tối đa của một lớp đất đầm cơ giới tiêu chuẩn.",
      "Lớn hơn độ dày mao dẫn (H > H_md) của lớp thoát nước nằm dưới.",
      "Nhỏ hơn độ dày mao dẫn để không tạo tầng chứa nước bên dưới."
    ],
    "answer": 2,
    "explanation": "Theo Mục 1.6 (Slide 9), nếu đắp một loại đất thoát nước nằm dưới và lớp không thoát nước nằm trên thì chiều dày lớp thoát nước phải lớn hơn độ dày mao dẫn (H > H_md) để ngăn nước mao dẫn thấm lên lớp đất phía trên.",
    "sourceRef": "Chương 5, Mục 1.6, Slide 9"
  },
  {
    "id": 175,
    "chapter": "ch5",
    "chapterLabel": "Chương 5: Đắp và đầm đất",
    "topic": "Bảng độ ẩm khống chế và khối lượng thể tích lớn nhất theo loại đất",
    "difficulty": "medium",
    "question": "Theo bảng trị số khi đầm nén đất (Mục 2.1, Chương 5), bộ giá trị độ ẩm khống chế (%) và khối lượng thể tích lớn nhất tương ứng của đất cát pha, đất pha sét nặng và đất pha sét bụi là phương án nào?",
    "options": [
      "Cát pha: 9–15% (1,85–1,95); pha sét nặng: 15–22% (1,6–1,8); pha sét bụi: 17–23% (1,58–1,78).",
      "Cát pha: 8–12% (1,75–1,95); pha sét nặng: 12–18% (1,65–1,85); pha sét bụi: 18–25% (1,55–1,75).",
      "Cát pha: 9–15% (1,85–1,95); pha sét nặng: 17–23% (1,58–1,78); pha sét bụi: 15–22% (1,6–1,8).",
      "Cát pha: 12–18% (1,65–1,85); pha sét nặng: 15–22% (1,6–1,8); pha sét bụi: 17–23% (1,55–1,75)."
    ],
    "answer": 0,
    "explanation": "Theo bảng ở Mục 2.1 (Slide 11): đất cát pha có W = 9–15% và khối lượng thể tích lớn nhất 1,85–1,95; đất pha sét nặng là 15–22% và 1,6–1,8; đất pha sét bụi là 17–23% và 1,58–1,78.",
    "sourceRef": "Chương 5, Mục 2.1, Slide 11"
  },
  {
    "id": 176,
    "chapter": "ch5",
    "chapterLabel": "Chương 5: Đắp và đầm đất",
    "topic": "Phương pháp kiểm tra và ngưỡng hệ số đầm chặt K (TCVN 4447:2012)",
    "difficulty": "easy",
    "question": "Theo nội dung kiểm tra chất lượng đầm đất (TCVN 4447:2012, Mục 2.4 Chương 5), ngoài phương pháp dao đai, phương pháp nào khác được nêu để xác định độ chặt và độ ẩm; ngưỡng hệ số đầm chặt K và cách xử lý khi dung trọng khô chưa đạt yêu cầu là gì?",
    "options": [
      "Phương pháp xuyên động; K ≥ 0,90; phải bóc bỏ toàn bộ lớp đất đã đầm.",
      "Phương pháp đốt cồn; K ≥ 0,98; phải thay bằng đất rời khác rồi đầm lại.",
      "Phương pháp nén tĩnh; K ≥ 0,95; phải dừng đầm và chờ đất tự ổn định.",
      "Phương pháp đốt cồn; K ≥ 0,95; phải tiếp tục tăng số lần đầm đất."
    ],
    "answer": 3,
    "explanation": "Mục 2.4 (Slide 23–24) quy định xác định độ chặt và độ ẩm bằng dao đai, đốt cồn...; hệ số đầm chặt K = γ_ktt / γ_kmax ≥ 0,95; khi chưa đạt γ_c thì tăng số lần đầm.",
    "sourceRef": "Chương 5, Mục 2.4, Slide 23–24 (TCVN 4447:2012)"
  },
  {
    "id": 177,
    "chapter": "ch5",
    "chapterLabel": "Chương 5: Đắp và đầm đất",
    "topic": "Thông số đầm rung mặt và giới hạn chiều dài đường đầm cơ giới",
    "difficulty": "medium",
    "question": "Theo kỹ thuật đầm đất cơ giới (Mục 2.3, Chương 5), tổ hợp thông số và lưu ý thi công nào sau đây là đúng đối với đầm rung mặt, đầm lăn và đầm bánh hơi?",
    "options": [
      "Đầm rung mặt cát dày 1,5–2,5 m; đường đầm lăn kéo dài tối đa tăng năng suất.",
      "Đầm rung mặt: cát dày 0,3 – 1,5 m; đường đầm lăn/bánh hơi không quá dài vì dễ khô.",
      "Đầm rung mặt không tưới nước đất rời; ứng suất đầm được vượt cường độ chịu tải của đất.",
      "Đầm rung sâu chỉ dùng cho đất sét dẻo; lượt đầm đầu và cuối chạy với tốc độ lớn nhất."
    ],
    "answer": 1,
    "explanation": "Slide 20 nêu đầm rung mặt dùng cho cát có chiều dày đầm 0,3 ÷ 1,5 m. Slide 21 nêu đường đầm của đầm lăn và đầm bánh hơi không được dài vì đất dễ bị khô, phải tăng số lần đầm hoặc tưới nước.",
    "sourceRef": "Chương 5, Mục 2.3, Slide 20–21"
  },
  {
    "id": 178,
    "chapter": "ch5",
    "chapterLabel": "Chương 5: Đắp và đầm đất",
    "topic": "Bài toán nghiệm thu ngược dao đai đối với đất pha sét bụi",
    "difficulty": "hard",
    "question": "Đắp nền bằng đất pha sét bụi (độ ẩm khống chế 17 – 23%) có γ_kmax thí nghiệm bằng 1,68 g/cm³. Nghiệm thu bằng dao đai V = 1000 cm³ thu được một mẫu đất có q_ẩm = 1872 g và q_khô = 1560 g. Khối lượng khô tối thiểu q_khô,min để đạt K ≥ 0,95, kết quả kiểm tra W và K cùng hướng xử lý đúng là gì?",
    "options": [
      "q_khô,min = 1.560 g; W = 20% (chưa đạt); K = 0,93 (< 0,95) nên cần xới đất phơi khô.",
      "q_khô,min = 1.596 g; W = 16,7% (chưa đạt); K = 0,93 (< 0,95) nên cần tưới thêm nước.",
      "q_khô,min = 1.596 g; W = 20% (đạt); K = 0,93 (< 0,95) nên cần tăng số lần đầm.",
      "q_khô,min = 1.680 g; W = 20% (đạt); K = 0,95 (đạt) nên đủ điều kiện nghiệm thu lớp đắp."
    ],
    "answer": 2,
    "explanation": "Từ K = γ_ktt / γ_kmax ≥ 0,95 suy ra γ_ktt,min = 0,95 × 1,68 = 1,596 g/cm³ nên q_khô,min = 1.596 g. Mẫu thực tế có W = (1872 − 1560) / 1560 = 20% (nằm trong khoảng 17–23% của đất pha sét bụi), γ_khô = 1560 / 1000 = 1,56 g/cm³, K = 1,56 / 1,68 ≈ 0,93 < 0,95 nên cần tăng số lần đầm.",
    "sourceRef": "Chương 5, Mục 2.1 Slide 11 & Mục 2.4 Slide 23–24 (TCVN 4447:2012)"
  },
  {
    "id": 179,
    "chapter": "ch6",
    "chapterLabel": "Chương 6: Đóng cọc và ván cừ",
    "topic": "Thiết bị thi công đóng ván cừ thép thực tế",
    "difficulty": "easy",
    "question": "Trong Chương 6 (Mục 4.2, dẫn chứng thi công thực tế dự án nhà ở cao tầng tại Nhà Bè, TP. Hồ Chí Minh do nhà thầu Hòa Bình thực hiện), hai loại thiết bị nào được sử dụng để hạ ván cừ thép?",
    "options": [
      "Búa rung và robot đóng cừ.",
      "Búa treo và búa hơi đơn động.",
      "Búa diezen và cần trục gầu dây.",
      "Đầm rung mặt và búa hơi song động."
    ],
    "answer": 0,
    "explanation": "Tại Mục 4.2 (Slide 36–37), bài giảng minh họa hai phương pháp hạ ván cừ thép tại dự án High rise residential building (Nhà Bè, TP.HCM) của nhà thầu Hòa Bình là đóng cừ bằng búa rung và đóng cừ bằng robot.",
    "sourceRef": "Chương 6, Mục 4.2, Slide 36–37"
  },
  {
    "id": 180,
    "chapter": "ch6",
    "chapterLabel": "Chương 6: Đóng cọc và ván cừ",
    "topic": "Thông số trọng lượng và chiều cao nâng của búa hơi song động",
    "difficulty": "easy",
    "question": "Theo thông số thiết bị đóng cọc được trình bày trong Bài 2 Chương 6, búa hơi song động có trọng lượng búa Q và chiều cao nâng búa H nằm trong khoảng nào?",
    "options": [
      "Q = 1,5 – 8 T và H nâng búa = 0,9 – 1,5 m.",
      "Q = 0,6 – 1,2 T và H nâng búa = 0,6 – 1,8 m.",
      "Q = 500 – 2000 kg và H nâng búa = 2,5 – 4 m.",
      "Q = 0,2 – 2,2 T và H nâng búa = 2,5 – 4,0 m."
    ],
    "answer": 3,
    "explanation": "Slide 20 ghi rõ búa hơi song động có Q = 0,2 – 2,2 T, H nâng búa = 2,5 – 4,0 m và năng suất 200 – 300 nhát/phút (khác với búa đơn động 1,5–8 T, búa diezen 0,6–1,2 T và búa treo 500–2000 kg).",
    "sourceRef": "Chương 6, Bài 2, Slide 20"
  },
  {
    "id": 181,
    "chapter": "ch6",
    "chapterLabel": "Chương 6: Đóng cọc và ván cừ",
    "topic": "Cấu tạo khung định vị để đóng ván cừ gỗ",
    "difficulty": "medium",
    "question": "Theo cấu tạo khung định vị dùng để đóng ván cừ gỗ (Mục 4.1, Chương 6), có hai dạng khung định vị nào và bộ phận liên kết chính gồm những chi tiết nào?",
    "options": [
      "Loại khung chữ U và khung chữ H; gồm bản mã hàn, đinh mốc và cáp neo giữ ván.",
      "Loại 1 cọc trụ và 2 cọc trụ; gồm nẹp ngang, cọc trụ, bulông liên kết.",
      "Loại cố định và di động trên ray; gồm thanh cữ, con bọ và nêm giữ chặt ván.",
      "Loại khung 2 thanh đứng và 4 thanh đứng; gồm cọc nêm, dây dọi và khóa chốt."
    ],
    "answer": 1,
    "explanation": "Slide 32 (Mục 4.1) trình bày khung định vị đóng ván cừ gỗ gồm loại có 1 cọc trụ và loại có 2 cọc trụ; cấu tạo gồm nẹp ngang, cọc trụ, bulông liên kết và ván cừ gỗ.",
    "sourceRef": "Chương 6, Mục 4.1, Slide 32"
  },
  {
    "id": 182,
    "chapter": "ch6",
    "chapterLabel": "Chương 6: Đóng cọc và ván cừ",
    "topic": "Bài toán ngược tính chiều dài đoạn cọc theo giá búa",
    "difficulty": "medium",
    "question": "Một công trường có sẵn giá búa đóng cọc chiều cao H = 18,5 m, sử dụng búa cao h = 3,5 m, chiều cao nâng búa d = 2,0 m và đoạn đầu giá treo thiết bị cẩu búa, cọc z = 1,8 m. Theo công thức chọn giá búa (Mục 3.2, Chương 6), chiều dài tối đa l của một đoạn cọc có thể đưa vào giá búa là bao nhiêu?",
    "options": [
      "13,0 m",
      "13,2 m",
      "14,7 m",
      "11,2 m"
    ],
    "answer": 3,
    "explanation": "Từ công thức H = l + h + d + z tại Mục 3.2 (Slide 25), suy ra l = H − (h + d + z) = 18,5 − (3,5 + 2,0 + 1,8) = 11,2 m.",
    "sourceRef": "Chương 6, Mục 3.2, Slide 25"
  },
  {
    "id": 183,
    "chapter": "ch6",
    "chapterLabel": "Chương 6: Đóng cọc và ván cừ",
    "topic": "Kiểm tra búa hơi đơn động đóng cọc thép theo TCXDVN 286:2003",
    "difficulty": "hard",
    "question": "Dự kiến dùng búa hơi đơn động (Q_chày = 3.000 kg, chiều cao rơi phần động h = 1,2 m, trọng lượng tổng Q_tổng = 5.500 kg) để đóng cọc thép có sức chịu tải P = 100.000 kg và trọng lượng cọc (cả mũ, đệm) q = 3.500 kg. Kết quả kiểm tra năng lượng tính toán E và hệ số thích dụng K theo Mục 3.1 Chương 6 là gì?",
    "options": [
      "E = 3.600 kgm (> E_n); K = 3,6 < 4 nên búa không đủ nặng, cần chọn búa lớn hơn.",
      "E = 3.600 kgm (> E_n); K = 3,6 > 3,5 nên đạt yêu cầu và cọc sẽ xuống nhanh.",
      "E = 3.600 kgm (> E_n); K = 2,6 < 4 nên búa không đủ nặng, cần chọn búa lớn hơn.",
      "E = 3.600 kgm (> E_n); K = 2,5 < 4 nên búa không đủ nặng, cần chọn búa lớn hơn."
    ],
    "answer": 0,
    "explanation": "Với búa hơi đơn động: E = Q_chày × h = 3.000 × 1,2 = 3.600 kgm; E_n = 0,025 × P = 0,025 × 100.000 = 2.500 kgm (E > E_n đạt). Hệ số K = (Q_tổng + q) / E_n = (5.500 + 3.500) / 2.500 = 3,6. Tra bảng Slide 24, búa đơn động đóng cọc thép yêu cầu K = 4 (cọc gỗ là 3,5; cọc BTCT là 5); do 3,6 < 4 nên búa không đủ nặng và cần chọn búa lớn hơn.",
    "sourceRef": "Chương 6, Mục 3.1, Slide 23–24 (TCXDVN 286:2003)"
  },
  {
    "id": 184,
    "chapter": "ch6",
    "chapterLabel": "Chương 6: Đóng cọc và ván cừ",
    "topic": "So sánh hệ số thích dụng K của búa treo cho cọc gỗ và cọc thép",
    "difficulty": "hard",
    "question": "Một búa treo có Q_chày = 1.000 kg, chiều cao rơi h = 2,5 m và trọng lượng tổng Q_tổng = 1.200 kg. Cọc dự kiến đóng có P = 40.000 kg và trọng lượng (cả mũ, đệm) q = 1.000 kg. Theo bảng hệ số thích dụng K (Mục 3.1, Chương 6), kết luận nào đúng nếu dùng búa này để đóng cọc gỗ và cọc thép?",
    "options": [
      "K = 2,2: búa chưa đủ nặng với cọc gỗ, nhưng quá nặng với cọc thép (xuống nhanh).",
      "K = 2,0: vừa đạt chuẩn với cọc gỗ, nhưng không đủ nặng để đóng loại cọc thép.",
      "K = 2,2: quá nặng với cọc gỗ (xuống nhanh), chưa đủ nặng với cọc thép.",
      "K = 2,2: chưa đủ nặng cho cả cọc gỗ lẫn cọc thép, bắt buộc tăng trọng lượng búa."
    ],
    "answer": 2,
    "explanation": "Với búa treo: E = Q_chày × h = 1.000 × 2,5 = 2.500 kgm > E_n = 0,025 × 40.000 = 1.000 kgm; K = (Q_tổng + q) / E_n = (1.200 + 1.000) / 1.000 = 2,2. Bảng Slide 24 với búa treo cho K = 2 (cọc gỗ) và K = 2,5 (cọc thép), nên K = 2,2 lớn hơn 2 (búa quá nặng, cọc gỗ xuống nhanh) và nhỏ hơn 2,5 (búa không đủ nặng cho cọc thép).",
    "sourceRef": "Chương 6, Mục 3.1, Slide 23–24 (TCXDVN 286:2003)"
  },
  {
    "id": 185,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Ván khuôn đất và ván khuôn gạch",
    "difficulty": "easy",
    "question": "Theo phân loại ván khuôn theo vật liệu chế tạo trong Chương 8, phạm vi ứng dụng và đặc điểm sử dụng của hệ ván khuôn đất và hệ ván khuôn gạch lần lượt là gì?",
    "options": [
      "Khuôn đất dùng cho kết cấu móng – giằng tháo lắp nhiều lần; khuôn gạch dùng cho sàn top–down dự án H3",
      "Khuôn đất dùng cho cột tròn và vách tầng hầm; khuôn gạch dùng cho dầm sàn nhịp lớn vượt tầng",
      "Khuôn đất: nền sàn top–down (dự án H3); khuôn gạch: móng – giằng, thường không tái sử dụng",
      "Khuôn đất dùng cho kết cấu mái vỏ mỏng dốc; khuôn gạch dùng cho cầu thang bộ và dầm công xôn"
    ],
    "answer": 2,
    "explanation": "Theo Chương 8, Bài 2 mục 1.1 (tr. 19–20): hệ khuôn đất dùng chính nền đất để làm khuôn trong thi công nền sàn top–down (VD: dự án H3 – Đại học Xây dựng); hệ khuôn gạch sử dụng trong kết cấu móng – giằng và thường không tái sử dụng lại.",
    "sourceRef": "Chương 8, Bài 2, mục 1.1 (tr. 19–20)"
  },
  {
    "id": 186,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Nhận biết thép giả (thép nhái, thép âm)",
    "difficulty": "easy",
    "question": "Trong công tác nhận biết thép giả (thép nhái, thép âm) tại Chương 9, nhóm dấu hiệu nhận biết trực quan và hai dạng gian lận phổ biến được bài giảng nêu ra là gì?",
    "options": [
      "Dựa vào màu sắc, ký hiệu nổi/gân sắc nét, độ đồng đều tiết diện; gian lận sai chủng loại hoặc thiếu đường kính",
      "Dựa vào độ nhám bề mặt, chiều dài cây thép, khối lượng bó thép; gian lận trộn thép cuộn hoặc hàn nối đầu thanh",
      "Dựa vào tiếng vang khi gõ, độ bóng lớp dầu, mã vạch nhà máy; gian lận tăng hàm lượng cacbon hoặc thay thép hình",
      "Dựa vào mùi kim loại, số lượng gân chéo, trọng lượng riêng; gian lận dùng thép kéo nguội hoặc giảm mác thép"
    ],
    "answer": 0,
    "explanation": "Theo Chương 9, Bài 1 mục 1.6 (sau tr. 79): nhận biết thép giả dựa vào màu sắc, ký hiệu nổi – gân sắc nét và đồng đều về tiết diện; các gian lận gồm đủ đường kính nhưng sai chủng loại, hoặc đúng chủng loại nhưng thiếu đường kính.",
    "sourceRef": "Chương 9, Bài 1, mục 1.6"
  },
  {
    "id": 187,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Cấu tạo và trình tự lắp dựng ván khuôn tường, vách",
    "difficulty": "medium",
    "question": "Trong cấu tạo và trình tự lắp dựng hệ ván khuôn tường, vách theo Chương 8 (mục 6), bộ phận nào tạo khoảng trống rút bu lông giằng qua tường và trình tự thi công đúng là gì?",
    "options": [
      "Dùng nẹp ngang tạo lỗ rút bu lông; trình tự dựng chống xiên trước, lắp khung định vị sau rồi mới xiết bu lông giằng ngang",
      "Dùng mẩu gỗ chôn sẵn làm lỗ rút bu lông; trình tự lắp tấm ván khuôn trước, xác định vị trí tường sau cùng mới đóng thanh cữ",
      "Dùng thanh cữ bê tông làm lỗ rút bu lông; trình tự xiết chặt bu lông giằng trước, dựng khung định vị rồi mới lắp tấm khuôn",
      "Ống nhựa kèm bu lông giằng; xác định vị trí → khung định vị → tấm khuôn → đóng cữ, xiết bu lông → chống xiên, tăng đơ"
    ],
    "answer": 3,
    "explanation": "Theo Chương 8, mục 6 (tr. 44–45 và slide kế tiếp): ván khuôn tường, vách gồm sườn ngang, sườn dọc (sườn kép), bu lông giằng, ống nhựa, thanh cữ BT/gỗ... Trình tự lắp dựng: xác định vị trí VK tường → lắp khung định vị → lắp tấm VK tường liên kết khung định vị → đóng thanh cữ & xiết ốc bu lông → lắp cột chống, tăng đơ & chỉnh độ thẳng đứng.",
    "sourceRef": "Chương 8, mục 6 (tr. 44–46)"
  },
  {
    "id": 188,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Chức năng nẹp đứng, nẹp giữ chân, cột chống và hệ giằng",
    "difficulty": "medium",
    "question": "Trong cấu tạo hệ ván khuôn dầm đơn (Bài 3, Chương 8), cặp chức năng của các bộ phận: nẹp đứng (3), nẹp giữ chân (4), cột chống chữ T (8) và hệ giằng (11) lần lượt là gì?",
    "options": [
      "Nẹp đứng: giữ ổn định ván thành dầm; nẹp giữ chân: liên kết các tấm khuôn; cột chống: tăng áp lực ngang; hệ giằng: đỡ bản đế truyền xuống nền đất",
      "Nẹp đứng: liên kết tấm, chịu áp lực ngang; nẹp giữ chân: ổn định thành, truyền tải xuống cột; cột chống: truyền xuống đất; giằng: ổn định cột",
      "Nẹp đứng: đảm bảo kích thước dọc dầm; nẹp giữ chân: giữ chân thanh chống xiên; cột chống: vi chỉnh cao độ; hệ giằng: giảm ứng suất cục bộ nền",
      "Nẹp đứng: tạo hình trực tiếp kết cấu dầm; nẹp giữ chân: chống phình dầm trên 700 mm; cột chống: liên kết nêm gỗ; hệ giằng: truyền tải sang ván đáy"
    ],
    "answer": 1,
    "explanation": "Theo Chương 8, Bài 3 (tr. 27–28): nẹp đứng (3) liên kết các tấm VK và chịu áp lực ngang; nẹp giữ chân (4) giữ ổn định ván thành và truyền tải xuống cột chống; cột chống (8) chống đỡ VK và truyền tải xuống đất; hệ giằng (11) liên kết cột chống với nhau đảm bảo ổn định cho cột chống.",
    "sourceRef": "Chương 8, Bài 3 (tr. 27–28)"
  },
  {
    "id": 189,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Dây chuyền gia công thép cuộn – thép thanh và nắn thẳng, cạo rỉ",
    "difficulty": "medium",
    "question": "Theo sơ đồ gia công thép xây dựng và kỹ thuật thủ công tại Chương 9, sự khác biệt ở nhánh tạo hình sau công đoạn đo, cắt giữa thép cuộn và thép thanh cùng biện pháp nắn thẳng, cạo rỉ thủ công là gì?",
    "options": [
      "Cuộn: uốn/làm đai; thanh: hàn nối/uốn tạo hình; nắn tời (cuộn) hoặc vam, búa (thanh); cạo rỉ bàn chải sắt hoặc tuốt cát",
      "Cuộn: hàn nối/uốn tạo hình; thanh: làm đai; nắn bằng bàn uốn hai chốt, cạo rỉ bằng máy mài góc và hóa chất tẩy dầu mỡ",
      "Cuộn: bỏ qua bước nắn để uốn trực tiếp; thanh: phải gia nhiệt nóng đỏ; cạo rỉ hoàn toàn bằng nước áp lực cao trước khi nhập kho",
      "Cả thép cuộn lẫn thép thanh đều bắt buộc hàn nối trước khi đo cắt; nắn bằng kích thủy lực cầm tay, cạo rỉ bằng xấn và búa tạ sắt"
    ],
    "answer": 0,
    "explanation": "Theo Chương 9, Bài 1 mục 1.3 (tr. 75) và Bài 2 mục 2.2 (tr. 83): sau đo, cắt thì thép cuộn đi theo nhánh uốn/làm đai rồi hàn buộc khung lưới, còn thép thanh đi theo nhánh hàn nối/uốn tạo hình rồi hàn buộc khung; thủ công dùng tời nắn thép cuộn, vam/búa nắn thép thanh và cạo rỉ bằng bàn chải sắt hoặc tuốt thép trong cát.",
    "sourceRef": "Chương 9, Bài 1 mục 1.3 (tr. 75) & Bài 2 mục 2.2 (tr. 83)"
  },
  {
    "id": 190,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "So sánh lắp dựng cốt thép từng bộ phận và toàn bộ",
    "difficulty": "medium",
    "question": "So với phương pháp lắp đặt từng bộ phận (lưới, khung), phương pháp lắp đặt cốt thép toàn bộ tại mục 4.2 Chương 9 có đặc điểm tổ chức và yêu cầu kỹ thuật nổi bật nào?",
    "options": [
      "Không cần phương tiện cẩu lắp nhưng đòi hỏi rất nhiều nhân công trên cao, chủ yếu áp dụng cho sàn có mật độ cốt thép thưa và rộng",
      "Cốt thép được đưa vào khuôn từng thanh rời rạc rồi buộc tạo khung tại chỗ, chỉ phù hợp kết cấu cọc khoan nhồi và vách hầm sâu",
      "Gia công khung, lưới hoàn chỉnh cho cả cấu kiện rồi cẩu vào khuôn; giảm tối đa nhân công, đòi hỏi trình độ và cẩu phù hợp",
      "Buộc từng mảng nhỏ trên bãi rồi hàn ghép tại chỗ, hạn chế cho kết cấu móng, cột, dầm, sàn nhưng không cần mặt bằng đứng cần cẩu"
    ],
    "answer": 2,
    "explanation": "Theo Chương 9, Bài 4 mục 4.2 (tr. 102–103): lắp từng bộ phận buộc thành từng lưới/khung rồi cẩu vào khuôn liên kết (áp dụng móng, vách, cột, cọc khoan nhồi); lắp đặt toàn bộ gia công khung/lưới hoàn chỉnh cho cả một cấu kiện rồi cẩu vào khuôn, lắp nhanh, giảm tối đa công nhân nhưng đòi hỏi trình độ lắp dựng cao và phương tiện cẩu lắp thích hợp (áp dụng móng, cột, dầm, sàn, vách).",
    "sourceRef": "Chương 9, Bài 4, mục 4.2 (tr. 102–103)"
  },
  {
    "id": 191,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Bài toán nối buộc thép tròn trơn vùng nén và thép kéo nguội vùng kéo",
    "difficulty": "hard",
    "question": "Tại công trường cần nối buộc hai vị trí: (1) cốt thép tròn trơn d = 16 mm trong vùng chịu nén (không móc) ở mặt cắt có 8 thanh chịu lực cùng đường kính; (2) cốt thép kéo nguội d = 10 mm trong vùng chịu kéo của dầm. Căn cứ bảng nối buộc Chương 9, chiều dài nối tối thiểu của hai vị trí, số thanh tối đa được nối trên một tiết diện của vị trí (1) và yêu cầu dây buộc là gì?",
    "options": [
      "Vị trí (1) nối 320 mm (tối đa 4 thanh); vị trí (2) nối 350 mm; buộc tối thiểu 2 điểm bằng dây thép đường kính 1 mm",
      "Vị trí (1) nối 320 mm (tối đa 2 thanh); vị trí (2) nối 400 mm; buộc tối thiểu 3 điểm bằng dây thép đường kính 2 mm",
      "Vị trí (1) nối 480 mm (tối đa 4 thanh); vị trí (2) nối 450 mm; buộc tối thiểu 2 điểm bằng dây thép đường kính 1 mm",
      "Vị trí (1) nối 480 mm (tối đa 2 thanh); vị trí (2) nối 450 mm; buộc tối thiểu 3 điểm bằng dây thép đường kính 1 mm"
    ],
    "answer": 3,
    "explanation": "Theo Chương 9, Bài 3 mục 3.2 (tr. 90–91): thép tròn trơn vùng nén không móc có chiều dài nối 30d = 30 × 16 = 480 mm (> Lmin = 200 mm) và không nối quá 25% diện tích trên một tiết diện (25% × 8 = 2 thanh); thép kéo nguội vùng kéo dầm, tường nối 45d = 45 × 10 = 450 mm (> Lmin = 250 mm); dùng dây thép ∅1 mm buộc ít nhất 3 điểm.",
    "sourceRef": "Chương 9, Bài 3, mục 3.2 (tr. 90–91)"
  },
  {
    "id": 192,
    "chapter": "ch7-9",
    "chapterLabel": "Chương 7–9: Ván khuôn & Cốt thép",
    "topic": "Tình huống lắp dựng VK cột, tháo dỡ VK dầm liền sàn và TCVN 4453-1995",
    "difficulty": "hard",
    "question": "Khi kiểm tra hiện trường công tác ván khuôn cột và dầm liền sàn đối chiếu TCVN 4453-1995 trong Chương 8, tổ hợp thao tác và điều khoản viện dẫn nào sau đây là ĐÚNG?",
    "options": [
      "VK cột: dựng chống xiên trước khi lắp gông; tháo dầm liền sàn: tháo đáy dầm chính trước rồi mới hạ kích 10–15 cm; nghiệm thu theo mục 3.6 của tiêu chuẩn",
      "VK cột: lắp gông, kiểm thẳng đứng rồi mới dựng chống xiên, tăng đơ; dầm liền sàn: hạ chống 10–15 cm, rút ván sàn, xà gồ trước; nghiệm thu mục 3.5",
      "VK cột: dựng mảng VK trước khi xác định tim cột; tháo dầm liền sàn: tháo toàn bộ cột chống sàn cùng lúc rút ván; tháo dỡ thực hiện theo mục 3.5 tiêu chuẩn",
      "VK cột: đổ mốc chân cột sau khi lắp hệ chống xiên; tháo dầm liền sàn: tháo thành dầm chính trước thành dầm phụ; công tác tháo dỡ theo mục 3.4 tiêu chuẩn"
    ],
    "answer": 1,
    "explanation": "Theo Chương 8: trình tự lắp VK cột (tr. 43) là xác định tim & cao độ → mốc/cữ hoặc khung định vị chân cột → gia công mảng → dựng mảng → lắp gông → kiểm tra độ thẳng đứng → dựng chống xiên, chống chân, tăng đơ; tháo VK dầm liền sàn (tr. 51) bắt đầu bằng dỡ kích, nêm hạ cột chống 10–15 cm → rút ván sàn & hạ xà gồ (chưa tháo cột chống) → thành dầm phụ → đáy dầm phụ + cột chống → thành dầm chính → đáy dầm chính → cột chống; nghiệm thu VK, đà giáo theo mục 3.5 và tháo dỡ theo mục 3.6 TCVN 4453-1995 (tr. 65, 67).",
    "sourceRef": "Chương 8, mục 5.1 (tr. 43), mục 7 (tr. 51), mục 9 (tr. 65, 67)"
  },
  {
    "id": 193,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Chuẩn bị sân trộn, luống vữa và hòa phụ gia khi trộn thủ công",
    "difficulty": "easy",
    "question": "Khi trộn bê tông bằng phương pháp thủ công theo Bài 2 Chương 10, yêu cầu chuẩn bị sân trộn, chiều cao luống vữa vòng tròn và cách đưa phụ gia vào hỗn hợp là gì?",
    "options": [
      "Sân cứng, phẳng, không thấm và tưới ướt trước khi trộn; cào luống vòng tròn cao 20 cm; hòa phụ gia đều vào nước",
      "Sân đất đầm chặt và rải bạt khô trước khi trộn; cào luống vòng tròn cao 35 cm; trộn phụ gia khô cùng đá dăm",
      "Sân bê tông để khô hoàn toàn tránh tăng lượng nước; cào luống thẳng cao 15 cm; rắc trực tiếp phụ gia lên vữa ẩm",
      "Sân cát san phẳng có độ dốc thoát nước lớn; cào luống vòng tròn cao 10 cm; đổ phụ gia sau khi trộn xong cối vữa"
    ],
    "answer": 0,
    "explanation": "Theo Chương 10, Bài 2 mục 2.1 (tr. 9–10): sân nền phải cứng, bằng phẳng, không bị thấm và tưới ướt trước khi trộn; hỗn hợp cát + xi măng + đá được cào thành luống vòng tròn cao 20 cm rồi đổ từ từ nước trộn đều vào giữa; hòa phụ gia đều vào nước rồi đổ đều trong quá trình trộn.",
    "sourceRef": "Chương 10, Bài 2, mục 2.1 (tr. 9–10)"
  },
  {
    "id": 194,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Máng nghiêng, ống vòi voi và các phương pháp đổ bê tông móng",
    "difficulty": "easy",
    "question": "Theo Bài 4 Chương 10, biện pháp đổ bê tông phù hợp khi chiều cao rơi 1,5 m < h < 5,0 m, yêu cầu đoạn cuối ống vòi voi khi h ≥ 5,0 m và các phương pháp đổ bê tông móng là gì?",
    "options": [
      "Dùng ống vòi voi có đoạn cuối uốn cong góc 45°; đổ móng chỉ gồm hai cách là trút bằng xe cải tiến và dùng băng chuyền ngang",
      "Dùng máng nghiêng mở rộng miệng đặt dốc đứng; đổ móng gồm đổ thủ công bằng gầu dây, trút từ xe ben trực tiếp và bơm tự hành",
      "Cho vữa rơi tự do trực tiếp sát lưới cốt thép; đổ móng gồm đổ bằng máng hở gồ ghề, xô xách tay và cần trục thiếu nhi cố định",
      "Máng nghiêng kín, nhẵn, không dốc quá; ống vòi voi dưới thẳng; đổ móng: thúng/xe cải tiến, máng nghiêng, thùng cẩu, bơm"
    ],
    "answer": 3,
    "explanation": "Theo Chương 10, Bài 4 mục 4.2 (tr. 41–42) và mục 4.3 (tr. 46): khi 1,5 m < h < 5,0 m dùng máng nghiêng kín, nhẵn, không dốc quá; khi h ≥ 5,0 m dùng ống vòi voi lệch < 0,25 m/m và đoạn ống dưới cùng phải thẳng; đổ BT móng gồm 4 phương pháp: thúng đội/xe cải tiến, xe vận chuyển → máng nghiêng → móng, thùng đựng vữa bằng cần cẩu → móng, và bơm.",
    "sourceRef": "Chương 10, Bài 4, mục 4.2–4.3 (tr. 41–42, 46)"
  },
  {
    "id": 195,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Tính công tác vữa bê tông và phương pháp xác định cấp phối",
    "difficulty": "medium",
    "question": "Theo Bài 1 Chương 10, hai khía cạnh của tính công tác vữa bê tông và hai phương pháp xác định thành phần cấp phối cho 1 m³ bê tông là gì?",
    "options": [
      "Độ sụt (chống mất nước) và độ khô (tăng mác sớm); phương pháp thí nghiệm hiện trường và phương pháp ước lượng kinh nghiệm",
      "Độ đặc chắc (giảm rỗng) và độ cứng (chống mài mòn); phương pháp cân tay tại bãi và phương pháp lấy mẫu kiểm tra sau 28 ngày",
      "Độ sụt (dễ đổ, đầm, trút), độ chảy (lấp kín thép dày, góc khuôn); tính toán hoặc tra bảng kết hợp thực nghiệm",
      "Độ dẻo (kéo dài ninh kết) và độ dính (bám mặt ván khuôn); phương pháp nội suy tuyến tính và phương pháp đầm thí nghiệm"
    ],
    "answer": 2,
    "explanation": "Theo Chương 10, Bài 1 (tr. 4–6): tính công tác gồm đảm bảo độ sụt (độ lưu động) để dễ đổ, đầm, trút ra khỏi phương tiện và đảm bảo độ chảy để lấp kín chỗ cốt thép ken dày, góc cạnh VK; có 2 phương pháp xác định thành phần cấp phối là tính toán kết hợp với thực nghiệm và tra bảng kết hợp với thực nghiệm.",
    "sourceRef": "Chương 10, Bài 1 (tr. 4–6)"
  },
  {
    "id": 196,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Kỹ thuật đầm thủ công bằng que sắt, đầm gang và đầm cơ giới",
    "difficulty": "medium",
    "question": "Theo Bài 6 Chương 10, thông số kỹ thuật khi đầm bê tông thủ công bằng que sắt và đầm gang cùng đặc điểm độ sụt vữa khi chuyển sang đầm cơ giới là gì?",
    "options": [
      "Que sắt D ≥ 12 mm, độ sụt ≥ 7, chọc lớp dưới 3–5 cm kèm búa gõ khuôn; đầm gang sụt ≥ 6; đầm cơ giới sụt nhỏ hơn",
      "Que sắt D ≥ 8 mm, độ sụt ≥ 5, chọc xuống lớp dưới 10–15 cm không gõ khuôn; đầm gang sụt ≥ 10; đầm cơ giới cần sụt lớn hơn",
      "Que sắt D ≥ 16 mm cho bản sàn độ sụt ≥ 4, chọc ngập toàn bộ chiều cao cột; đầm gang sụt ≥ 8; đầm cơ giới ít khi dùng",
      "Que sắt D ≥ 10 mm cho móng đơn độ sụt ≥ 6, chọc cách lớp dưới 5 cm; đầm gang dùng độ sụt ≥ 4; đầm cơ giới chỉ dùng vữa nhão"
    ],
    "answer": 0,
    "explanation": "Theo Chương 10, Bài 6 mục 6.2 (tr. 64–65): đầm gang áp dụng nền, sàn với độ sụt BT ≥ 6; đầm que sắt dùng que D ≥ 12 mm ở vị trí hẹp, thép dày, độ sụt ≥ 7 (cột, tường, dầm), khi nhiều lớp phải chọc xuống lớp dưới 3–5 cm kết hợp búa gõ ván khuôn; đầm cơ giới áp dụng khối lượng lớn, chất lượng cao và đầm được vữa có độ sụt nhỏ hơn đầm thủ công.",
    "sourceRef": "Chương 10, Bài 6, mục 6.2 (tr. 64–65)"
  },
  {
    "id": 197,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Cấu tạo bộ phận của đầm dùi và đầm chấn động ngoài (đầm cạnh)",
    "difficulty": "medium",
    "question": "Theo sơ đồ cấu tạo các loại máy đầm cơ giới tại Bài 6 Chương 10, tổ hợp bộ phận nào đúng với đầm chấn động trong (đầm dùi) và đầm chấn động ngoài (đầm cạnh)?",
    "options": [
      "Đầm dùi gồm bản đế, dây kéo, lò xo nổi, đai thép, sườn ngang và động cơ đầm; đầm cạnh gồm lõi hình nón, dây mềm, trục quay cứng, mặt đầm và nguồn điện",
      "Đầm dùi gồm động cơ, mặt đầm phẳng, sườn ngang, sườn đứng và bulông liên kết; đầm cạnh gồm đầu rung vỏ gang, lõi hình nón, dây mềm, lò xo và đai thép",
      "Đầm dùi gồm trục quay cứng, đai thép, bản đế, sườn đứng và bulông neo thép; đầm cạnh gồm đầu rung, lõi hình nón, lò xo nổi, dây kéo và động cơ rời ngoài",
      "Đầm dùi: đầu rung, lõi hình nón, trục quay cứng, lò xo nổi, dây mềm, động cơ; đầm cạnh: động cơ đầm, bản đế, đai thép, bulông, sườn ngang, sườn đứng"
    ],
    "answer": 3,
    "explanation": "Theo Chương 10, Bài 6 mục 6.2 (tr. 65 và slide đầm cạnh): đầm dùi có 6 bộ phận (đầu rung, lõi hình nón, trục quay cứng, lò xo nổi, dây mềm, động cơ); đầm cạnh có 6 bộ phận (động cơ đầm, bản đế đầm, đai thép, bulông liên kết, sườn ngang, sườn đứng).",
    "sourceRef": "Chương 10, Bài 6, mục 6.2 (tr. 65, 71)"
  },
  {
    "id": 198,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Bài toán tính ngược dung tích hình học máy trộn bê tông",
    "difficulty": "hard",
    "question": "Một trạm trộn cần đạt năng suất giờ P = 17,01 m³/h bằng máy trộn có chu kỳ Tck = 100 giây. Lấy hệ số thành phẩm k1 = 0,70 và hệ số sử dụng máy theo thời gian k2 = 0,90. Áp dụng công thức năng suất máy trộn ở Bài 2 Chương 10 (V = 0,75·V0), dung tích hình học V0 cần có của máy trộn bằng bao nhiêu?",
    "options": [
      "0,56 m³",
      "0,75 m³",
      "1,00 m³",
      "0,90 m³"
    ],
    "answer": 2,
    "explanation": "Theo Chương 10, Bài 2 mục 2.2 (tr. 15): n = 3600 / Tck = 3600 / 100 = 36 mẻ/h. Từ P = V·n·k1·k2 suy ra V = 17,01 / (36 × 0,70 × 0,90) = 17,01 / 22,68 = 0,75 m³. Vì V = 0,75·V0 nên dung tích hình học V0 = 0,75 / 0,75 = 1,00 m³.",
    "sourceRef": "Chương 10, Bài 2, mục 2.2 (tr. 15)"
  },
  {
    "id": 199,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Bài toán tải trọng yêu cầu Qy/c và năng suất ca Qsd cần trục tháp",
    "difficulty": "hard",
    "question": "Một cần trục tháp cẩu thùng vữa bê tông (trọng lượng đầy vữa Qck = 2,2 tấn, thể tích V = 0,8 m³, thiết bị treo buộc qtb = 0,3 tấn) để đổ cấu kiện mỏng trong ca t = 8 giờ với Ktg = 0,75. Biết trv = 2 phút, tb = 1 phút, tvc = 5 phút và chọn tđ = 4 phút (phù hợp cấu kiện mỏng 3–5 phút). Giá trị Qy/c và năng suất ca Qsd của cần trục tháp lần lượt là bao nhiêu?",
    "options": [
      "Qy/c = 2,2 tấn và Qsd = 24,0 m³/ca",
      "Qy/c = 2,5 tấn và Qsd = 24,0 m³/ca",
      "Qy/c = 2,5 tấn và Qsd = 28,8 m³/ca",
      "Qy/c = 2,5 tấn và Qsd = 32,0 m³/ca"
    ],
    "answer": 1,
    "explanation": "Theo Chương 10, Bài 3 mục 3.2 (tr. 27 và slide năng suất cần trục tháp sau tr. 29): Qy/c = Qck + qtb = 2,2 + 0,3 = 2,5 tấn; Tck = trv + tb + tvc + tđ = 2 + 1 + 5 + 4 = 12 phút; Qsd = (60 × Ktg × t × V) / Tck = (60 × 0,75 × 8 × 0,8) / 12 = 288 / 12 = 24,0 m³/ca. (28,8 m³/ca là nhầm tđ = 2 phút của cấu kiện lớn; 32,0 m³/ca là bỏ qua Ktg).",
    "sourceRef": "Chương 10, Bài 3, mục 3.2 (tr. 27, 30)"
  },
  {
    "id": 200,
    "chapter": "ch10",
    "chapterLabel": "Chương 10: Công tác bê tông",
    "topic": "Tình huống đổ dầm sàn bằng cần trục tháp, mạch ngừng thời tiết và xử lý rỗ mặt",
    "difficulty": "hard",
    "question": "Khi chỉ đạo thi công bê tông dầm sàn có sử dụng cần trục tháp, gặp mưa lớn buộc phải ngừng đổ rồi sau khi tháo khuôn phát hiện một vùng bê tông bị rỗ ngoài (chỉ rỗ lớp bảo vệ cốt thép). Tổ hợp yêu cầu kỹ thuật, phân loại nguyên nhân mạch ngừng và biện pháp xử lý đúng theo Chương 10 là gì?",
    "options": [
      "Hạ thùng cách sàn 50–60 cm khi mở cửa xả; mạch ngừng kỹ thuật; đục tới bê tông tốt, cạo rỉ thép rồi đổ bù bê tông mác cao hơn",
      "Hạ thùng cách sàn 50–60 cm khi mở cửa xả; mạch ngừng tổ chức; ghép ván khuôn rồi bơm vữa bê tông mác cao vào vị trí rỗ ngoài",
      "Hạ thùng cách sàn 20–30 cm khi mở cửa xả; mạch ngừng tổ chức; tẩy rỗ xong dùng ngay nước xi măng loãng quét phủ khi còn ướt",
      "Hạ thùng cách sàn 20–30 cm khi xả; ngừng do thời tiết; tẩy sạch đá rỗ, xịt nước, đợi khô, trát vữa XM mác cao"
    ],
    "answer": 3,
    "explanation": "Theo Chương 10: đổ BT dầm, sàn bằng cần trục tháp phải hạ thùng cách mặt sàn 20–30 cm mới mở cửa xả (tr. 48); dừng đổ do mưa thuộc lý do thời tiết (tr. 53); rỗ ngoài/rỗ mặt (rỗ ngoài lớp bảo vệ cốt thép) xử lý bằng cách tẩy sạch đá vùng rỗ → xịt nước → đợi khô → trát vữa xi măng mác cao (tr. 82–83).",
    "sourceRef": "Chương 10, Bài 4 (tr. 48), Bài 5 (tr. 53), Bài 7 (tr. 82–83)"
  }
];
