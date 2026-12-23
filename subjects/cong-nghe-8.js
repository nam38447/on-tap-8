window.registerSubject({
  id: "cong-nghe-8",
  title: "Công nghệ 8",
  term: "Cuối kì 1",
  icon: "⚙️",
  accent: "#475569",
  description: "Đề cương cuối kì 1: 51 câu trắc nghiệm + 4 câu tự luận (Bản vẽ kỹ thuật, Cơ khí & Gia công, Ngành nghề cơ khí).",
  tags: {
    bv: { label: "Bản vẽ KT", fg: "#1d4ed8", bg: "#dbeafe", darkFg: "#93c5fd", darkBg: "#1e3a5f" },
    ck: { label: "Cơ khí & GC", fg: "#b45309", bg: "#fef3c7", darkFg: "#fcd34d", darkBg: "#451a03" },
    nn: { label: "Ngành nghề", fg: "#0f766e", bg: "#ccfbf1", darkFg: "#5eead4", darkBg: "#134e4a" }
  },
  clusters: [
    {
      subject: "bv",
      title: "Bản vẽ kỹ thuật (Câu 1 – 15)",
      items: [
        "Khổ giấy chính: A0 → dãy khổ giấy: A0, A1, A2, A3, A4. Tỉ lệ 1:1 = nguyên hình.",
        "Khối hình học: quả bóng = hình cầu | viên gạch = hộp chữ nhật.",
        "3 hình chiếu vuông góc cơ bản: đứng, bằng, cạnh.",
        "Bản vẽ chi tiết: chế tạo & kiểm tra; gồm hình biểu diễn, kích thước, yêu cầu KT, khung tên (tên gọi, tỉ lệ, vật liệu chế tạo).",
        "Đọc bản vẽ lắp (6 bước): Khung tên → Bảng kê → Hình biểu diễn → Kích thước → Phân tích chi tiết → Tổng hợp (đầu: khung tên; cuối: tổng hợp).",
        "Đọc bản vẽ nhà (4 bước): Khung tên (tên ngôi nhà, tỉ lệ) → Hình biểu diễn → Kích thước → Các bộ phận."
      ]
    },
    {
      subject: "ck",
      title: "Vật liệu, Truyền động & Gia công (Câu 16 – 39)",
      items: [
        "2 nhóm vật liệu: kim loại & phi kim loại (chất dẻo, cao su). Kim loại đen phân theo tỉ lệ C: gang > 2,14% | thép ≤ 2,14%.",
        "Truyền động: xích (xích, đĩa dẫn, đĩa bị dẫn — KHÔNG có dây đai) | bánh răng (2 bộ phận) | đai (bánh dẫn, bánh bị dẫn, dây đai — KHÔNG có bánh răng) | tay quay–con trượt (tay quay, thanh truyền, con trượt, giá đỡ).",
        "Công thức đai: i = n₂/n₁ = D₁/D₂ → n₂ = n₁ × D₁/D₂.",
        "Dụng cụ: đo/kiểm tra (thước lá, thước cuộn >1000 mm, thước cặp đo đường kính trong; KHÔNG gồm mũi vạch) | gia công tay (dũa, đục, kìm, cưa, búa; KHÔNG gồm tua vít; cưa tay KHÔNG có ổ trục).",
        "Số liệu gia công nhớ nhanh: cầm đục cách ngón trỏ 20–30 mm | mặt cần dũa cách ê tô 10–20 mm | chân thuận hợp ê tô 75° | chặt đứt đặt đục 90° | ê tô vừa tầm vóc người đứng.",
        "An toàn: cưa gần đứt KHÔNG đẩy mạnh; dũa PHẢI kẹp phôi; tư thế cưa KHÔNG tập trung hết khối lượng vào chân trước."
      ]
    },
    {
      subject: "nn",
      title: "Ngành nghề cơ khí (Câu 40 – 51)",
      items: [
        "Thuộc cơ khí: kĩ sư cơ khí (nghiên cứu, thiết kế), kĩ thuật viên KT cơ khí (hỗ trợ kĩ thuật), thợ cơ khí & sửa chữa máy (lắp ráp, bảo trì, thay phụ tùng, khắc phục sự cố), thợ lắp đặt máy. KHÔNG thuộc: thợ luyện kim loại.",
        "Môn học cần xem xét: Toán, Khoa học tự nhiên, Công nghệ."
      ]
    }
  ],
  mcq: [
    // ===== BẢN VẼ KỸ THUẬT (1–15) =====
    {
      id: "cn1", num: 1, subject: "bv",
      question: "Khổ giấy nào thuộc hệ thống khổ giấy chính dùng trong bản vẽ kỹ thuật?",
      options: ["A0", "B0", "C0", "D0"],
      answer: 0, tip: "Bản vẽ kỹ thuật dùng hệ khổ giấy A (lớn nhất là A0)."
    },
    {
      id: "cn2", num: 2, subject: "bv",
      question: "Dãy khổ giấy nào được sử dụng trong bản vẽ kỹ thuật?",
      options: [
        "A0, A1, A2, A3, A4",
        "A0, A1, A2, B3, B4",
        "A1, A2, A3, A4, A5",
        "B0, B1, B2, B3, B4"
      ],
      answer: 0, tip: "5 khổ chính: A0 → A4 (chia đôi liên tiếp)."
    },
    {
      id: "cn3", num: 3, subject: "bv",
      question: "Tỉ lệ 1:1 trong bản vẽ kỹ thuật thuộc loại tỉ lệ nào?",
      options: ["Tỉ lệ phóng to.", "Tỉ lệ thu nhỏ.", "Tỉ lệ nguyên hình.", "Tỉ lệ quy đổi."],
      answer: 2, tip: "1:1 = nguyên hình; 2:1 = phóng to; 1:2 = thu nhỏ."
    },
    {
      id: "cn4", num: 4, subject: "bv",
      question: "Trong các vật thể sau, vật thể nào có dạng khối hình cầu?",
      options: ["Quả bóng.", "Viên gạch.", "Nón lá.", "Quyển tập."],
      answer: 0, tip: "Quả bóng ↔ khối cầu."
    },
    {
      id: "cn5", num: 5, subject: "bv",
      question: "Trong các vật thể sau, vật thể nào có dạng khối hộp chữ nhật?",
      options: ["Quả bóng.", "Viên gạch.", "Nón lá.", "Chai nước."],
      answer: 1, tip: "Viên gạch ↔ hình hộp chữ nhật."
    },
    {
      id: "cn6", num: 6, subject: "bv",
      question: "Ba hình chiếu vuông góc cơ bản của vật thể gồm những hình chiếu nào?",
      options: [
        "Hình chiếu đứng, hình chiếu bằng, hình chiếu cạnh.",
        "Hình chiếu trước, hình chiếu sau, hình chiếu dưới.",
        "Hình chiếu bằng, hình chiếu cạnh, hình chiếu sau.",
        "Hình chiếu đứng, hình chiếu xiên, hình chiếu trục đo."
      ],
      answer: 0, tip: "Đứng – Bằng – Cạnh."
    },
    {
      id: "cn7", num: 7, subject: "bv",
      question: "Công dụng chủ yếu của bản vẽ chi tiết là gì?",
      options: [
        "Dùng để mô tả vị trí lắp ghép của các chi tiết.",
        "Dùng để chế tạo và kiểm tra chi tiết máy.",
        "Dùng để trình bày hình dạng bên ngoài của sản phẩm.",
        "Dùng để xác định số lượng các chi tiết trong sản phẩm."
      ],
      answer: 1, tip: "Chi tiết ↔ chế tạo & kiểm tra chi tiết máy."
    },
    {
      id: "cn8", num: 8, subject: "bv",
      question: "Bản vẽ chi tiết thường gồm những nội dung nào sau đây?",
      options: [
        "Hình biểu diễn, kích thước, yêu cầu kỹ thuật và khung tên.",
        "Hình chiếu, bảng kê, khung tên và yêu cầu kỹ thuật.",
        "Hình biểu diễn, bảng kê, kích thước và khung tên.",
        "Hình biểu diễn, kích thước, bảng kê và yêu cầu kỹ thuật."
      ],
      answer: 0, tip: "Bản vẽ chi tiết KHÔNG có bảng kê (bảng kê thuộc bản vẽ lắp)."
    },
    {
      id: "cn9", num: 9, subject: "bv",
      question: "Nội dung khung tên của bản vẽ chi tiết gồm",
      options: [
        "tên gọi, tỉ lệ, hình vẽ.",
        "vật liệu chế tạo, hình vẽ.",
        "tỉ lệ, tên gọi, hình chiếu.",
        "tên gọi, tỉ lệ, vật liệu chế tạo."
      ],
      answer: 3, tip: "Khung tên chi tiết: tên gọi, tỉ lệ, vật liệu chế tạo."
    },
    {
      id: "cn10", num: 10, subject: "bv",
      question: "Trình tự đọc bản vẽ lắp đơn giản gồm các bước nào sau đây?",
      options: [
        "Khung tên → hình biểu diễn → kích thước → bảng kê → tổng hợp.",
        "Bảng kê → khung tên → kích thước → hình biểu diễn → tổng hợp → phân tích chi tiết.",
        "Hình biểu diễn → bảng kê → khung tên → kích thước → tổng hợp.",
        "Khung tên → bảng kê → hình biểu diễn → kích thước → phân tích chi tiết → tổng hợp."
      ],
      answer: 3, tip: "Khung → Bảng → Hình → Kích thước → Phân tích → Tổng hợp."
    },
    {
      id: "cn11", num: 11, subject: "bv",
      question: "Khi đọc bản vẽ lắp, bước đầu tiên là đọc nội dung nào?",
      options: ["Khung tên.", "Bảng kê.", "Hình biểu diễn.", "Phân tích chi tiết."],
      answer: 0, tip: "Mọi bản vẽ đều đọc Khung tên đầu tiên."
    },
    {
      id: "cn12", num: 12, subject: "bv",
      question: "Khi đọc bản vẽ lắp, nội dung cuối cùng cần đọc là gì?",
      options: ["Khung tên.", "Tổng hợp.", "Phân tích chi tiết.", "Hình biểu diễn."],
      answer: 1, tip: "Bước 6 (cuối cùng) của bản vẽ lắp = Tổng hợp."
    },
    {
      id: "cn13", num: 13, subject: "bv",
      question: "Đâu là trình tự đọc bản vẽ nhà đúng?",
      options: [
        "Hình biểu diễn → Khung tên → Kích thước → Các bộ phận.",
        "Khung tên → Kích thước → Các bộ phận → Hình biểu diễn.",
        "Khung tên → Hình biểu diễn → Kích thước → Các bộ phận.",
        "Khung tên → Kích thước → Hình biểu diễn → Các bộ phận."
      ],
      answer: 2, tip: "4 bước: Khung tên → Hình biểu diễn → Kích thước → Các bộ phận."
    },
    {
      id: "cn14", num: 14, subject: "bv",
      question: "Khi đọc bản vẽ nhà, nội dung khi đọc khung tên là",
      options: [
        "tên gọi các hình biểu diễn.",
        "số cửa đi và cửa sổ.",
        "kích thước từng bộ phận.",
        "tên gọi ngôi nhà, tỉ lệ."
      ],
      answer: 3, tip: "Khung tên nhà: tên gọi ngôi nhà, tỉ lệ."
    },
    {
      id: "cn15", num: 15, subject: "bv",
      question: "Khi đọc bản vẽ nhà, bước đầu tiên cần đọc nội dung nào sau đây?",
      options: ["Các bộ phận.", "Hình biểu diễn.", "Kích thước.", "Khung tên."],
      answer: 3, tip: "Bước 1 luôn là Khung tên."
    },

    // ===== CƠ KHÍ & GIA CÔNG (16–39) =====
    {
      id: "cn16", num: 16, subject: "ck",
      question: "Hai nhóm vật liệu cơ khí là:",
      options: [
        "vật liệu tổng hợp, vật liệu hóa học.",
        "vật liệu kim loại, vật liệu phi kim loại.",
        "vật liệu kim loại, vật liệu tổng hợp.",
        "vật liệu phi kim loại, vật liệu hóa học."
      ],
      answer: 1, tip: "Kim loại và Phi kim loại."
    },
    {
      id: "cn17", num: 17, subject: "ck",
      question: "Vật liệu nào sau đây thuộc nhóm vật liệu phi kim loại?",
      options: ["Đồng và nhôm.", "Gang và thép.", "Sắt và đồng.", "Chất dẻo và cao su."],
      answer: 3, tip: "Phi kim loại: chất dẻo, cao su."
    },
    {
      id: "cn18", num: 18, subject: "ck",
      question: "Cấu tạo bộ truyền động xích không có bộ phận nào?",
      options: ["Xích.", "Đĩa dẫn.", "Đĩa bị dẫn.", "Dây đai."],
      answer: 3, tip: "Truyền động xích dùng XÍCH, không dùng dây đai."
    },
    {
      id: "cn19", num: 19, subject: "ck",
      question: "Cấu tạo bộ truyền động bánh răng gồm mấy bộ phận?",
      options: ["1", "2", "3", "4"],
      answer: 1, tip: "2 bộ phận: bánh răng dẫn và bánh răng bị dẫn."
    },
    {
      id: "cn20", num: 20, subject: "ck",
      question: "Cơ cấu tay quay – con trượt gồm:",
      options: [
        "tay quay, thanh truyền, con trượt, xi lanh.",
        "tay quay, pít tông, thanh truyền, giá đỡ.",
        "tay quay, thanh truyền, con trượt, giá đỡ.",
        "con trượt, xi lanh, pít tông, thanh truyền."
      ],
      answer: 2, tip: "4 phần: tay quay, thanh truyền, con trượt, giá đỡ."
    },
    {
      id: "cn21", num: 21, subject: "ck",
      question: "Cấu tạo bộ truyền động đai không có bộ phận nào?",
      options: ["Bánh răng.", "Bánh dẫn.", "Bánh bị dẫn.", "Dây đai."],
      answer: 0, tip: "Truyền động đai dùng bánh đai + dây đai, không có bánh răng."
    },
    {
      id: "cn22", num: 22, subject: "ck",
      question: "Đâu không phải dụng cụ đo và kiểm tra?",
      options: ["Thước lá.", "Mũi vạch.", "Thước cuộn.", "Thước cặp."],
      answer: 1, tip: "Mũi vạch là dụng cụ vạch dấu, không phải đo/kiểm tra."
    },
    {
      id: "cn23", num: 23, subject: "ck",
      question: "Trong các dụng cụ sau, dụng cụ nào không phải là dụng cụ gia công?",
      options: ["Cưa.", "Đục.", "Tua vít.", "Dũa."],
      answer: 2, tip: "Tua vít là dụng cụ tháo lắp."
    },
    {
      id: "cn24", num: 24, subject: "ck",
      question: "Để đo đường kính trong của một kích thước không lớn lắm, cần sử dụng dụng cụ nào?",
      options: ["Thước lá.", "Mũi đột.", "Thước cuộn.", "Thước cặp."],
      answer: 3, tip: "Đường kính trong / ngoài / chiều sâu nhỏ → thước cặp."
    },
    {
      id: "cn25", num: 25, subject: "ck",
      question: "Để đo độ dài của các chi tiết có kích thước lớn hơn 1000 mm ta dùng",
      options: ["thước lá.", "mũi vạch.", "thước cuộn.", "thước cặp."],
      answer: 2, tip: "Kích thước lớn (> 1000 mm = 1 m) → thước cuộn."
    },
    {
      id: "cn26", num: 26, subject: "ck",
      question: "Cấu tạo cưa tay không có bộ phận nào?",
      options: ["Khung cưa.", "Ổ trục.", "Cán cưa.", "Lưỡi cưa."],
      answer: 1, tip: "Cưa tay gồm khung, cán, lưỡi (và chốt/đai ốc), không có ổ trục."
    },
    {
      id: "cn27", num: 27, subject: "ck",
      question: "Các dụng cụ nào thường dùng để gia công cơ khí bằng tay?",
      options: [
        "Máy tiện, máy phay, máy khoan.",
        "Máy cắt, máy mài, máy hàn.",
        "Kìm điện, tua vít, mỏ lết.",
        "Dũa, đục, kìm, cưa, búa."
      ],
      answer: 3, tip: "Dụng cụ gia công tay: dũa, đục, kìm, cưa, búa."
    },
    {
      id: "cn28", num: 28, subject: "ck",
      question: "Phương pháp gia công nào sử dụng búa và đục để bóc đi lớp vật liệu trên phôi?",
      options: [
        "Cưa kim loại bằng tay.",
        "Dũa kim loại bằng tay.",
        "Đục kim loại bằng tay.",
        "Khoan kim loại bằng tay."
      ],
      answer: 2, tip: "Búa + đục → Đục kim loại bằng tay (đáp án C)."
    },
    {
      id: "cn29", num: 29, subject: "ck",
      question: "Để cắt đứt vật liệu kim loại thành từng đoạn, ta sử dụng phương pháp gia công nào?",
      options: [
        "Dũa kim loại bằng tay.",
        "Cưa kim loại bằng tay.",
        "Đục kim loại bằng tay.",
        "Khoan kim loại bằng tay."
      ],
      answer: 1, tip: "Cắt đứt thành từng đoạn → cưa kim loại bằng tay."
    },
    {
      id: "cn30", num: 30, subject: "ck",
      question: "Để làm mòn chi tiết hoặc tạo độ nhẵn, phẳng trên các bề mặt, ta dùng phương pháp gia công nào?",
      options: ["Dũa.", "Cưa.", "Đục.", "Khoan."],
      answer: 0, tip: "Làm mòn / nhẵn / phẳng bề mặt → dũa."
    },
    {
      id: "cn31", num: 31, subject: "ck",
      question: "Khái niệm dũa kim loại là gì?",
      options: [
        "Dũa xác định ranh giới giữa chi tiết cần gia công với phần lượng dư.",
        "Là dùng lực tác động làm lưỡi cưa chuyển động qua lại để cắt vật liệu.",
        "Dũa để làm mòn chi tiết hoặc để tạo độ nhẵn, phẳng trên các bề mặt.",
        "Là dùng búa và đục tác động để loại bỏ phần thừa trên bề mặt chi tiết."
      ],
      answer: 2, tip: "Từ khóa dũa: làm mòn + nhẵn, phẳng."
    },
    {
      id: "cn32", num: 32, subject: "ck",
      question: "Khi cầm đục, cần để đầu đục cách ngón tay trỏ một khoảng bao nhiêu?",
      options: ["20 – 30 cm.", "20 – 30 mm.", "10 – 20 mm.", "Bất kì vị trí nào."],
      answer: 1, tip: "Cầm đục: đầu đục cách ngón trỏ 20–30 mm (mm, không phải cm!)."
    },
    {
      id: "cn33", num: 33, subject: "ck",
      question: "Mặt phẳng cần dũa cách mặt ê tô bao nhiêu?",
      options: ["Dưới 10 mm.", "Trên 20 mm.", "Từ 10 – 20 mm.", "Ngang bằng."],
      answer: 2, tip: "Phân biệt: cầm đục 20–30 mm | dũa cách mặt ê tô 10–20 mm."
    },
    {
      id: "cn34", num: 34, subject: "ck",
      question: "Trong tư thế đứng đục, chân thuận hợp với trục ngang ê tô một góc khoảng bao nhiêu?",
      options: ["45°", "60°", "75°", "90°"],
      answer: 2, tip: "Chân thuận hợp trục ngang ê tô ≈ 75°."
    },
    {
      id: "cn35", num: 35, subject: "ck",
      question: "Trong quá trình đục, khi muốn chặt đứt, cần đặt đục so với mặt phẳng nằm ngang bao nhiêu độ?",
      options: ["45°", "60°", "75°", "90°"],
      answer: 3, tip: "Chặt đứt đặt thẳng đứng 90° so với mặt phẳng nằm ngang."
    },
    {
      id: "cn36", num: 36, subject: "ck",
      question: "Phát biểu nào sau đây là sai khi nói về an toàn khi cưa?",
      options: [
        "Sử dụng đồ bảo hộ an toàn lao động khi cưa.",
        "Không sử dụng cưa không có tay nắm hoặc tay nắm vỡ.",
        "Khi cưa gần đứt phải đẩy cưa mạnh hơn.",
        "Không dùng tay gạt mạt cưa hoặc thổi vào mạch cưa."
      ],
      answer: 2, tip: "Gần đứt phải đẩy NHẸ và đỡ vật cắt tránh gãy lưỡi/văng phôi."
    },
    {
      id: "cn37", num: 37, subject: "ck",
      question: "Phát biểu nào sau đây sai khi nói về an toàn khi dũa?",
      options: [
        "Sử dụng bảo hộ an toàn lao động khi dũa.",
        "Không cần phải kẹp phôi dũa.",
        "Không dùng miệng thổi phoi.",
        "Sử dụng dũa đảm bảo yêu cầu kỹ thuật."
      ],
      answer: 1, tip: "BẮT BUỘC kẹp chặt phôi trên ê tô khi dũa."
    },
    {
      id: "cn38", num: 38, subject: "ck",
      question: "Phát biểu nào sau đây sai khi nói về tư thế đứng của người cưa?",
      options: [
        "Người cưa đứng thẳng.",
        "Đứng thật thoải mái.",
        "Khối lượng cơ thể tập trung vào chân trước.",
        "Khối lượng cơ thể phân bố đều lên hai chân."
      ],
      answer: 2, tip: "Khối lượng phải phân bố ĐỀU lên hai chân."
    },
    {
      id: "cn39", num: 39, subject: "ck",
      question: "Khi chọn và lắp ê tô cần chú ý điều gì?",
      options: [
        "Thấp hơn tầm vóc người đứng.",
        "Song song với tầm vóc người đứng.",
        "Vừa tầm vóc người đứng.",
        "Cao hơn tầm vóc người đứng."
      ],
      answer: 2, tip: "Lắp ê tô vừa tầm vóc người đứng."
    },

    // ===== NGÀNH NGHỀ CƠ KHÍ (40–51) =====
    {
      id: "cn40", num: 40, subject: "nn",
      question: "Trong các ngành nghề dưới đây, ngành nghề nào thuộc lĩnh vực cơ khí?",
      options: ["Kĩ sư cơ khí.", "Thợ luyện kim loại.", "Kĩ sư cơ học.", "Kĩ sư nông nghiệp."],
      answer: 0, tip: "Kĩ sư cơ khí thuộc lĩnh vực cơ khí."
    },
    {
      id: "cn41", num: 41, subject: "nn",
      question: "Đâu không phải là ngành nghề thuộc lĩnh vực cơ khí?",
      options: [
        "Kĩ thuật viên cơ khí hàng không.",
        "Kĩ thuật viên máy tự động.",
        "Thợ cơ khí và sửa chữa máy móc.",
        "Thợ luyện kim loại."
      ],
      answer: 3, tip: "Thợ luyện kim loại thuộc luyện kim, không phải cơ khí."
    },
    {
      id: "cn42", num: 42, subject: "nn",
      question: "Người lắp ráp, lắp đặt, bảo trì, sửa chữa các động cơ, thiết bị cơ khí là đặc điểm của ngành nghề nào thuộc lĩnh vực cơ khí?",
      options: [
        "Kĩ thuật viên máy của tàu thủy.",
        "Kĩ thuật viên kĩ thuật cơ khí.",
        "Thợ cơ khí và sửa chữa máy móc.",
        "Kĩ thuật viên cơ khí hàng không."
      ],
      answer: 2, tip: "Lắp ráp, bảo trì, sửa chữa động cơ → thợ cơ khí và sửa chữa máy móc."
    },
    {
      id: "cn43", num: 43, subject: "nn",
      question: "Người tiến hành nghiên cứu, tư vấn, thiết kế và sản xuất trực tiếp máy móc, thiết bị, hệ thống công nghiệp là đặc điểm của ngành nghề nào?",
      options: ["Kĩ sư cơ học.", "Kĩ sư cơ khí.", "Kĩ sư luyện kim.", "Thợ luyện kim loại."],
      answer: 1, tip: "Nghiên cứu, tư vấn, thiết kế máy móc → kĩ sư cơ khí."
    },
    {
      id: "cn44", num: 44, subject: "nn",
      question: "Người thực hiện các nhiệm vụ kĩ thuật để hỗ trợ nghiên cứu và thiết kế sản xuất, lắp ráp, xây dựng, vận hành, sửa chữa máy móc, thiết bị là đặc điểm của ngành nghề nào?",
      options: [
        "Kĩ thuật viên máy tự động.",
        "Kĩ thuật viên kĩ thuật cơ khí.",
        "Thợ cơ khí và sửa chữa máy móc.",
        "Thợ lắp đặt máy móc thiết bị."
      ],
      answer: 1, tip: "Từ khóa “hỗ trợ nghiên cứu và thiết kế” → kĩ thuật viên kĩ thuật cơ khí."
    },
    {
      id: "cn45", num: 45, subject: "nn",
      question: "Thay đổi phụ tùng máy móc đơn giản bị hỏng, mòn là công việc của ngành nghề nào trong lĩnh vực cơ khí?",
      options: [
        "Kĩ sư cơ khí.",
        "Kĩ thuật viên kĩ thuật cơ khí.",
        "Thợ cơ khí và sửa chữa máy móc.",
        "Thợ lắp đặt máy móc thiết bị."
      ],
      answer: 2, tip: "Thay phụ tùng hỏng, mòn → thợ cơ khí và sửa chữa máy móc."
    },
    {
      id: "cn46", num: 46, subject: "nn",
      question: "Người làm nghề kĩ sư cơ khí thường thực hiện công việc nào sau đây?",
      options: [
        "Thiết kế, nghiên cứu và phát triển máy móc, thiết bị cơ khí.",
        "Lắp đặt, sửa chữa và bảo dưỡng hệ thống điện dân dụng.",
        "Khám chữa bệnh, chăm sóc và theo dõi sức khỏe con người.",
        "Trồng trọt, chăm sóc và thu hoạch các loại cây nông nghiệp."
      ],
      answer: 0, tip: "Thiết kế, nghiên cứu, phát triển máy móc."
    },
    {
      id: "cn47", num: 47, subject: "nn",
      question: "Đặc điểm cơ bản của nghề sửa chữa máy móc, thiết bị cơ khí là gì?",
      options: [
        "Thiết kế bản vẽ và tính toán kết cấu các sản phẩm cơ khí.",
        "Chế tạo phôi, cắt gọt và tạo hình các chi tiết kim loại.",
        "Lắp ráp các bộ phận thành máy móc theo bản vẽ kĩ thuật.",
        "Kiểm tra, phát hiện hư hỏng và khắc phục sự cố máy móc."
      ],
      answer: 3, tip: "Sửa chữa = kiểm tra, phát hiện hỏng, khắc phục sự cố."
    },
    {
      id: "cn48", num: 48, subject: "nn",
      question: "Bạn Minh thích sửa chữa máy móc, có tính kiên trì, khéo léo và thích tìm hiểu nguyên nhân hư hỏng của thiết bị cơ khí. Minh phù hợp với ngành nghề nào?",
      options: [
        "Kĩ thuật viên trồng trọt và bảo vệ thực vật.",
        "Thợ cơ khí và sửa chữa máy móc cơ khí.",
        "Nhân viên chế biến và kiểm tra thực phẩm.",
        "Kĩ thuật viên chăm sóc và nuôi dưỡng vật nuôi."
      ],
      answer: 1, tip: "Thích sửa chữa, tìm nguyên nhân hỏng → thợ cơ khí và sửa chữa."
    },
    {
      id: "cn49", num: 49, subject: "nn",
      question: "Bạn Hùng có sức khỏe tốt, cẩn thận, có khả năng tập trung và yêu thích công việc lắp ráp máy móc. Ngành nghề nào phù hợp nhất với bạn Hùng?",
      options: [
        "Kĩ thuật viên chăm sóc cây trồng.",
        "Nhân viên kiểm nghiệm thực phẩm.",
        "Kĩ thuật viên chăn nuôi và thú y.",
        "Thợ lắp đặt máy móc, thiết bị."
      ],
      answer: 3, tip: "Yêu thích lắp ráp máy móc → thợ lắp đặt máy móc, thiết bị."
    },
    {
      id: "cn50", num: 50, subject: "nn",
      question: "Sở thích, khả năng nào sau đây không phù hợp với ngành nghề trong lĩnh vực cơ khí?",
      options: [
        "Có hứng thú khi tham gia các hoạt động gia công cơ khí.",
        "Muốn tương lai sẽ làm một nghề cụ thể thuộc lĩnh vực cơ khí.",
        "Có khả năng sửa chữa một số vật dụng cơ khí trong gia đình.",
        "Yêu thích âm nhạc, ca hát và biểu diễn trước công chúng."
      ],
      answer: 3, tip: "Âm nhạc, ca hát, biểu diễn thuộc nghệ thuật."
    },
    {
      id: "cn51", num: 51, subject: "nn",
      question: "Khi lựa chọn nghề nghiệp trong lĩnh vực cơ khí, cần xem xét khả năng và kết quả học tập ở các môn học nào?",
      options: [
        "Toán, khoa học tự nhiên, công nghệ.",
        "Văn, lịch sử địa lý, âm nhạc.",
        "Lịch sử, âm nhạc, nghệ thuật.",
        "Văn, khoa học tự nhiên, âm nhạc."
      ],
      answer: 0, tip: "Bộ 3 môn nền tảng cơ khí: Toán, KHTN, Công nghệ."
    }
  ],
  essays: [
    {
      id: "cne1", num: 1, pts: "Tự luận", subject: "ck",
      question: "Tại sao gang và thép có màu xám hoặc trắng sáng nhưng lại được xếp vào nhóm kim loại đen?",
      mnemonic: "Tỉ lệ carbon + nguyên tố tham gia (không theo màu sắc)",
      bullets: [
        "Người ta dựa vào {{tỉ lệ carbon}} và {{các nguyên tố tham gia}} để phân loại kim loại đen chứ {{không phải dựa vào màu sắc}} của sản phẩm."
      ],
      shortPlain: "Phân loại dựa vào tỉ lệ carbon và các nguyên tố tham gia, không dựa vào màu sắc."
    },
    {
      id: "cne2", num: 2, pts: "Tự luận", subject: "ck",
      question: "Gang và thép đều nằm trong nhóm kim loại đen, dựa vào đâu để phân biệt gang và thép?",
      mnemonic: "Mốc 2,14% carbon: Gang > | Thép ≤",
      bullets: [
        "Dựa vào {{tỉ lệ carbon}} trong thành phần của nó:",
        "• Gang có tỉ lệ carbon {{> 2,14%}}.",
        "• Thép có tỉ lệ carbon {{≤ 2,14%}}."
      ],
      shortPlain: "Dựa vào tỉ lệ carbon:\n• Gang: C > 2,14%\n• Thép: C ≤ 2,14%"
    },
    {
      id: "cne3", num: 3, pts: "Tự luận", subject: "ck",
      question: "Em hãy kể tên một số vật dụng trong gia đình được làm từ vật liệu cơ khí. Vật dụng em vừa nêu được làm từ vật liệu gì?",
      mnemonic: "Rổ/áo mưa/can → dẻo nhiệt | Nồi/khung cửa → hợp kim nhôm | Cánh quạt → dẻo nhiệt rắn",
      bullets: [
        "Rổ nhựa → {{chất dẻo nhiệt}}; Nồi nhôm → {{hợp kim nhôm}}; Khung cửa sổ → {{hợp kim nhôm}}.",
        "Áo mưa → {{chất dẻo nhiệt}}; Can nhựa → {{chất dẻo nhiệt}}; Cánh quạt bàn → {{chất dẻo nhiệt rắn}}."
      ],
      shortPlain: "Rổ nhựa, áo mưa, can nhựa → chất dẻo nhiệt.\nNồi nhôm, khung cửa sổ → hợp kim nhôm.\nCánh quạt bàn → chất dẻo nhiệt rắn."
    },
    {
      id: "cne4", num: 4, pts: "Bài tập", subject: "ck",
      question: "Bài tập về tính tỉ số truyền, tốc độ quay của bộ truyền động đai. (Đề cương chỉ ghi dạng bài — ôn công thức & ví dụ mẫu dưới đây)",
      mnemonic: "i = n₂ / n₁ = D₁ / D₂",
      bullets: [
        "Công thức tỉ số truyền: {{i = n₂ / n₁ = D₁ / D₂}} (trong đó D₁, n₁ là đường kính và tốc độ quay {{bánh dẫn}}; D₂, n₂ là đường kính và tốc độ quay {{bánh bị dẫn}}).",
        "Tính tốc độ quay bánh bị dẫn: {{n₂ = n₁ × (D₁ / D₂) = n₁ × i}}.",
        "Ví dụ mẫu: D₁ = 20 cm, D₂ = 10 cm, n₁ = 300 vòng/phút → i = 20/10 = {{2}}; n₂ = 300 × 2 = {{600 vòng/phút}}."
      ],
      shortPlain: "i = n₂ / n₁ = D₁ / D₂\nn₂ = n₁ × (D₁ / D₂) = n₁ × i\n(Nếu i > 1: tăng tốc; i < 1: giảm tốc)."
    }
  ]
});
