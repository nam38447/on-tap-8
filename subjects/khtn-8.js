window.registerSubject({
  id: "khtn-8",
  title: "KHTN 8",
  term: "Cuối kì 1",
  icon: "🔬",
  accent: "#0d9488",
  description: "Đề cương đủ 3 phân môn: Hóa học (25 TN + 5 TL), Vật lí (18 TN + 6 TL), Sinh học (30 TN + 4 TL).",
  tags: {
    chem: { label: "Hóa học", fg: "#0f766e", bg: "#ccfbf1", darkFg: "#5eead4", darkBg: "#134e4a" },
    phys: { label: "Vật lí",  fg: "#1d4ed8", bg: "#dbeafe", darkFg: "#93c5fd", darkBg: "#1e3a5f" },
    bio:  { label: "Sinh học", fg: "#15803d", bg: "#dcfce7", darkFg: "#86efac", darkBg: "#052e16" }
  },
  clusters: [
    {
      subject: "chem",
      title: "Hóa học — Công thức & Định luật vàng",
      items: [
        "1 mol = 6,022 × 10²³ hạt. Khí ở đkc (25°C, 1 bar): n = V / 24,79 ↔ V = n × 24,79.",
        "Nồng độ: C% = (m_ct / m_dd) × 100% | C_M = n / V (lít). Độ tan = số gam tối đa trong 100 g nước (bão hòa).",
        "Bảo toàn khối lượng: m_tham_gia = m_sản_phẩm. Số nguyên tử mỗi nguyên tố bảo toàn (liên kết thay đổi).",
        "5 yếu tố tốc độ PƯ: nhiệt độ, nồng độ, áp suất (khí), diện tích bề mặt, chất xúc tác (tăng tốc, không bị tiêu hao).",
        "Hiệu suất: H% = (thực tế / lí thuyết) × 100%."
      ]
    },
    {
      subject: "phys",
      title: "Vật lí — Khối lượng riêng, Áp suất & Archimedes",
      items: [
        "An toàn: biểu tượng ngọn lửa = chất dễ cháy; lấy lỏng lượng nhỏ = ống hút nhỏ giọt.",
        "Đòn bẩy: vật rắn quay quanh điểm tựa (trục quay cố định). Ví dụ: cánh quạt, kim đồng hồ.",
        "Khối lượng riêng: D = m / V (kg/m³). Đổi: 1 dm³ = 0,001 m³.",
        "Áp suất: p = F / S (N/m² hay Pa); lực là N. Đổi: 1 dm² = 0,01 m²; 1 cm² = 0,0001 m².",
        "Chất lỏng gây áp suất theo MỌI PHƯƠNG. Áp suất khí quyển → hút ống hút, bẹp hộp sữa.",
        "Vật chìm: D_vật > D_lỏng (F_A < P). Vật nổi: D_vật < D_lỏng. Trong nước chịu P + F_A."
      ]
    },
    {
      subject: "bio",
      title: "Sinh học — Cơ thể người & Miễn dịch",
      items: [
        "Vận động: nâng đỡ, bảo vệ, vận động (loãng xương → xương yếu, dễ gãy).",
        "Tiêu hóa: dạ dày co bóp + tiêu hóa một phần protein. Khẩu phần ăn: đủ năng lượng, cân đối chất.",
        "Hô hấp: Mũi → Họng (lympho) → Thanh quản → Khí quản → Phế quản → Phế nang (trao đổi khí). Hb + O₂ = đỏ tươi.",
        "Máu & Miễn dịch: huyết tương không có bạch cầu; nhóm O không mang kháng nguyên A, B; vaccine tạo tế bào ghi nhớ.",
        "Nội tiết & Thần kinh: insulin (tụy) chuyển glucôzơ → glicôgen; thiếu iodine → bướu cổ (tuyến giáp); TKTW gồm não + tủy sống (không gồm hạch TK).",
        "Giác quan & Bài tiết: tai ngoài/giữa ngăn bởi màng nhĩ; tế bào nón = ánh sáng mạnh & màu; ống dẫn nước tiểu (bể thận → bóng đái)."
      ]
    }
  ],
  mcq: [
    // ===== HÓA HỌC (1-25) =====
    {
      id: "ch1", num: "H1", subject: "chem",
      question: "Khi đốt cháy sulfur trong khí oxygen, sản phẩm tạo thành là sulfur dioxide. Chất đầu của phản ứng trên là",
      options: ["sulfur và oxygen.", "sulfur và sulfur dioxide.", "oxygen và sulfur dioxide.", "sulfur dioxide."],
      answer: 0, tip: "Chất đầu = chất tham gia trước mũi tên (S và O₂)."
    },
    {
      id: "ch2", num: "H2", subject: "chem",
      question: "Một mol chất chứa bao nhiêu hạt (nguyên tử, phân tử…) của chất đó?",
      options: ["6,022 × 10²².", "6,022 × 10²³.", "6,022 × 10²⁴.", "6,022 × 10²¹."],
      answer: 1, tip: "Số Avogadro N_A = 6,022 × 10²³."
    },
    {
      id: "ch3", num: "H3", subject: "chem",
      question: "Nồng độ mol cho biết",
      options: [
        "số mol chất tan có trong 1 lít dung dịch.",
        "số gam chất tan trong 1 lít nước.",
        "số mol chất không tan trong 100 gam dung dịch.",
        "số gam chất tan trong 100 gam nước."
      ],
      answer: 0, tip: "C_M = n / V → số mol chất tan trong 1 L dung dịch."
    },
    {
      id: "ch4", num: "H4", subject: "chem",
      question: "Theo định luật bảo toàn khối lượng, trong một phản ứng hóa học, tổng khối lượng của các chất sản phẩm bằng",
      options: [
        "tổng khối lượng của các chất tham gia phản ứng.",
        "tổng khối lượng của các chất tan trong dung dịch.",
        "tổng khối lượng của các chất khí tham gia phản ứng.",
        "tổng khối lượng của các chất rắn tạo thành sau phản ứng."
      ],
      answer: 0, tip: "m(tham gia) = m(sản phẩm)."
    },
    {
      id: "ch5", num: "H5", subject: "chem",
      question: "Cho các yếu tố: nồng độ, nhiệt độ, áp suất, diện tích bề mặt, chất xúc tác. Có bao nhiêu yếu tố ảnh hưởng đến tốc độ phản ứng?",
      options: ["3.", "4.", "2.", "5."],
      answer: 3, tip: "Đủ cả 5 yếu tố: nồng độ, nhiệt độ, áp suất, diện tích, xúc tác."
    },
    {
      id: "ch6", num: "H6", subject: "chem",
      question: "Cho các phát biểu:\n(a) Dầu hỏa thêm vào củi cháy mạnh hơn → dầu hỏa là chất xúc tác.\n(b) Enzyme trong men rượu xúc tác sinh học chuyển tinh bột thành rượu.\n(c) Một chất xúc tác dùng được cho tất cả phản ứng.\n(d) Dùng chất ức chế để giảm tốc độ phản ứng.\nSố phát biểu đúng là",
      options: ["1.", "2.", "3.", "4."],
      answer: 1, tip: "Đúng 2 ý: (b) và (d). Dầu hỏa bị đốt cháy nên không phải xúc tác; xúc tác có tính chọn lọc."
    },
    {
      id: "ch7", num: "H7", subject: "chem",
      question: "Phát biểu nào dưới đây là sai?",
      options: [
        "Thực phẩm bảo quản ở nhiệt độ thấp giữ được lâu hơn.",
        "Than cháy trong oxygen nguyên chất nhanh hơn ngoài không khí.",
        "Nghiền nguyên liệu trước khi nung clinker giúp phản ứng nhanh hơn.",
        "Thêm MnO₂ vào KClO₃ khi đun nóng làm giảm tốc độ phản ứng phân hủy KClO₃."
      ],
      answer: 3, tip: "MnO₂ là chất xúc tác làm TĂNG tốc độ phân hủy KClO₃."
    },
    {
      id: "ch8", num: "H8", subject: "chem",
      question: "Trong phản ứng hóa học, sự biến đổi nào sau đây xảy ra?",
      options: [
        "Số nguyên tử của mỗi nguyên tố thay đổi.",
        "Nguyên tử của nguyên tố này biến thành nguyên tố khác.",
        "Các nguyên tử bị mất đi hoặc được tạo thành.",
        "Sự liên kết giữa các nguyên tử thay đổi, tạo thành chất mới."
      ],
      answer: 3, tip: "Chỉ thay đổi LIÊN KẾT giữa các nguyên tử → tạo chất mới."
    },
    {
      id: "ch9", num: "H9", subject: "chem",
      question: "Độ tan là gì?",
      options: [
        "Số kilogam chất đó tan trong 1 L nước tạo dung dịch bão hòa.",
        "Số gam chất đó tan ít nhất trong 100 g nước tạo dung dịch bão hòa.",
        "Số gam chất đó tan nhiều nhất trong 100 g nước tạo dung dịch bão hòa ở nhiệt độ xác định.",
        "Số gam chất đó không tan trong 100 g nước tạo dung dịch bão hòa."
      ],
      answer: 2, tip: "Độ tan = số gam tối đa (nhiều nhất) trong 100 g nước → bão hòa."
    },
    {
      id: "ch10", num: "H10", subject: "chem",
      question: "Công thức tính số mol chất khí ở điều kiện chuẩn (25°C, 1 bar) là",
      options: ["n = V / 22,4.", "n = V / 24,79.", "n = V × 24,79.", "n = 24,79 / V."],
      answer: 1, tip: "Chương trình mới (25°C, 1 bar): chia 24,79!"
    },
    {
      id: "ch11", num: "H11", subject: "chem",
      question: "Trong một phản ứng hóa học:",
      options: [
        "số nguyên tử của mỗi nguyên tố được bảo toàn.",
        "số nguyên tử trong mỗi chất được bảo toàn.",
        "số phân tử của mỗi chất không đổi.",
        "số chất không đổi."
      ],
      answer: 0, tip: "Bảo toàn số nguyên tử của MỖI nguyên tố."
    },
    {
      id: "ch12", num: "H12", subject: "chem",
      question: "Các biện pháp: (a) tăng nhiệt độ; (b) nghiền nhỏ chất rắn; (c) thêm xúc tác; (d) giảm nồng độ; (e) tăng áp suất chất khí. Có bao nhiêu biện pháp làm TĂNG tốc độ phản ứng?",
      options: ["2.", "3.", "4.", "5."],
      answer: 2, tip: "4 biện pháp tăng: (a), (b), (c), (e). Trừ (d) giảm nồng độ."
    },
    {
      id: "ch13", num: "H13", subject: "chem",
      question: "Cho các phát biểu:\n(a) Quạt không khí vào bếp than giúp than cháy nhanh hơn.\n(b) Chất xúc tác bị tiêu hao hoàn toàn sau phản ứng.\n(c) Tủ lạnh giúp thức ăn lâu hỏng do giảm tốc độ phản ứng hư hỏng.\n(d) Enzyme nước bọt xúc tác phân giải tinh bột.\nSố phát biểu đúng là",
      options: ["1.", "2.", "3.", "4."],
      answer: 2, tip: "3 ý đúng: (a), (c), (d). Xúc tác KHÔNG bị tiêu hao."
    },
    {
      id: "ch14", num: "H14", subject: "chem",
      question: "Phát biểu nào sai khi nói về các yếu tố ảnh hưởng đến tốc độ phản ứng?",
      options: [
        "Củi chẻ nhỏ cháy nhanh hơn củi nguyên khúc.",
        "Nấu bằng nồi áp suất giúp thức ăn nhanh chín hơn.",
        "Kẽm bột phản ứng với HCl nhanh hơn kẽm viên cùng khối lượng.",
        "Giảm nhiệt độ luôn làm tăng tốc độ phản ứng hóa học."
      ],
      answer: 3, tip: "Giảm nhiệt độ làm GIẢM tốc độ phản ứng."
    },
    {
      id: "ch15", num: "H15", subject: "chem",
      question: "“Chất xúc tác là chất làm …(1)… tốc độ phản ứng nhưng …(2)… trong quá trình phản ứng”",
      options: [
        "(1) giảm, (2) không bị tiêu hao.",
        "(1) tăng, (2) không bị tiêu hao.",
        "(1) tăng, (2) bị tiêu hao hoàn toàn.",
        "(1) giảm, (2) bị tiêu hao hoàn toàn."
      ],
      answer: 1, tip: "Tăng tốc + KHÔNG bị tiêu hao."
    },
    {
      id: "ch16", num: "H16", subject: "chem",
      question: "Chất xúc tác là chất",
      options: [
        "làm tăng tốc độ phản ứng và không bị mất đi sau phản ứng.",
        "làm tăng tốc độ phản ứng và bị mất đi sau phản ứng.",
        "làm giảm tốc độ phản ứng và không bị mất đi sau phản ứng.",
        "làm giảm tốc độ phản ứng và bị mất đi sau phản ứng."
      ],
      answer: 0, tip: "Tăng tốc + không bị mất đi (còn nguyên sau PƯ)."
    },
    {
      id: "ch17", num: "H17", subject: "chem",
      question: "Đốt cháy hoàn toàn 5,6 g hỗn hợp X gồm C và S cần dùng hết 9,6 g O₂. Tổng khối lượng CO₂ và SO₂ sinh ra là",
      options: ["10,8 gam", "15,2 gam", "15 gam", "1,52 gam"],
      answer: 1, tip: "BTKL: 5,6 + 9,6 = 15,2 gam."
    },
    {
      id: "ch18", num: "H18", subject: "chem",
      question: "Cho 3,6 g magnesium tác dụng với dung dịch HCl loãng dư. Thể tích khí H₂ thu được ở 25°C, 1 bar là bao nhiêu? (Mg = 24)",
      options: ["22,4 lít", "3,6 lít", "3,7185 lít", "37,185 lít"],
      answer: 2, tip: "n(Mg)=3,6/24=0,15 mol → n(H₂)=0,15 → V=0,15×24,79=3,7185 L."
    },
    {
      id: "ch19", num: "H19", subject: "chem",
      question: "Phương trình đúng của phosphorus cháy trong không khí tạo ra P₂O₅ là",
      options: ["P + O₂ → P₂O₅", "4P + 5O₂ → 2P₂O₅", "P + 2O₂ → P₂O₅", "P + O₂ → P₂O₃"],
      answer: 1, tip: "Cân bằng: 4P + 5O₂ → 2P₂O₅ (4P và 10O mỗi vế)."
    },
    {
      id: "ch20", num: "H20", subject: "chem",
      question: "Các bước lập phương trình hóa học theo đúng thứ tự là",
      options: [
        "Cân bằng số nguyên tử; viết sơ đồ phản ứng; viết PTHH.",
        "Viết PTHH; viết sơ đồ phản ứng; cân bằng số nguyên tử.",
        "Viết sơ đồ phản ứng; cân bằng số nguyên tử mỗi nguyên tố; viết PTHH.",
        "Viết sơ đồ phản ứng; viết PTHH; cân bằng số nguyên tử."
      ],
      answer: 2, tip: "Sơ đồ → Cân bằng → Viết PTHH hoàn chỉnh."
    },
    {
      id: "ch21", num: "H21", subject: "chem",
      question: "Cho CaCO₃ cùng khối lượng phản ứng với HCl: TN1 (viên, 1M, 25°C); TN2 (bột, 1M, 25°C); TN3 (bột, 2M, 25°C); TN4 (bột, 2M, 40°C). Tốc độ ban đầu lớn nhất ở",
      options: ["Thí nghiệm 1.", "Thí nghiệm 2.", "Thí nghiệm 3.", "Thí nghiệm 4."],
      answer: 3, tip: "TN4 tối ưu cả 3: bột (DT lớn) + 2M (nồng độ cao) + 40°C (nóng nhất)."
    },
    {
      id: "ch22", num: "H22", subject: "chem",
      question: "Hòa tan 40 g đường với nước được dung dịch đường 20%. Khối lượng dung dịch đường thu được là",
      options: ["150 gam", "170 gam", "200 gam", "250 gam"],
      answer: 2, tip: "m_dd = (40 × 100) / 20 = 200 g."
    },
    {
      id: "ch23", num: "H23", subject: "chem",
      question: "Trong 200 mL dung dịch có hòa tan 8,5 g NaNO₃. Nồng độ mol của dung dịch là (Na=23, N=14, O=16)",
      options: ["0,2 M.", "0,3 M.", "0,4 M.", "0,5 M."],
      answer: 3, tip: "M=85 → n=8,5/85=0,1 mol; V=0,2 L → C_M=0,1/0,2=0,5 M."
    },
    {
      id: "ch24", num: "H24", subject: "chem",
      question: "Cho PTHH: Ba + 2HCl → BaCl₂ + H₂. Để thu được 4,16 g BaCl₂ cần bao nhiêu mol HCl? (Ba=137, Cl=35,5)",
      options: ["0,04 mol", "0,01 mol", "0,02 mol", "0,5 mol"],
      answer: 0, tip: "M(BaCl₂)=208 → n=4,16/208=0,02 → n(HCl)=2×0,02=0,04 mol."
    },
    {
      id: "ch25", num: "H25", subject: "chem",
      question: "Cho PTHH: 2Al + 6HCl → 2AlCl₃ + 3H₂. Để thu được 7,437 lít khí H₂ ở đkc (25°C, 1 bar) cần bao nhiêu mol Al?",
      options: ["0,3 mol", "0,1 mol", "0,2 mol", "0,5 mol"],
      answer: 2, tip: "n(H₂)=7,437/24,79=0,3 mol → n(Al)=(2/3)×0,3=0,2 mol."
    },

    // ===== VẬT LÍ (1-18) =====
    {
      id: "ph1", num: "L1", subject: "phys",
      question: "Biểu tượng ngọn lửa trên nhãn hóa chất cho biết đặc điểm của hóa chất là",
      options: ["chất oxi hóa.", "chất dễ cháy.", "chất ăn mòn.", "chất độc hại."],
      answer: 1, tip: "Ngọn lửa thường = chất dễ cháy (oxi hóa có chữ O trong ngọn lửa)."
    },
    {
      id: "ph2", num: "L2", subject: "phys",
      question: "Dụng cụ nào dùng để lấy hóa chất lỏng với lượng nhỏ là phù hợp?",
      options: ["Thìa thủy tinh.", "Đũa thủy tinh.", "Bình tam giác.", "Ống hút nhỏ giọt."],
      answer: 3, tip: "Lấy lỏng lượng nhỏ → ống hút nhỏ giọt."
    },
    {
      id: "ph3", num: "L3", subject: "phys",
      question: "Trong các chuyển động sau, chuyển động nào là chuyển động quay của một vật rắn quanh một trục cố định?",
      options: [
        "Quả bóng lăn trên mặt sân trường.",
        "Cánh quạt điện quay quanh trục của nó.",
        "Viên đá được ném theo phương ngang.",
        "Viên đá rơi từ trên cao xuống đất."
      ],
      answer: 1, tip: "Trục cố định → cánh quạt điện quay quanh trục."
    },
    {
      id: "ph4", num: "L4", subject: "phys",
      question: "Ví dụ nào sau đây thể hiện chuyển động quay của một vật rắn quanh một trục cố định?",
      options: [
        "Kim đồng hồ quay quanh trục của đồng hồ.",
        "Một chiếc xe đạp chuyển động trên đường.",
        "Quả bóng rơi thẳng đứng xuống mặt đất.",
        "Dùng tay kéo chiếc hộp trượt trên mặt bàn."
      ],
      answer: 0, tip: "Kim đồng hồ gắn vào trục cố định."
    },
    {
      id: "ph5", num: "L5", subject: "phys",
      question: "Trong cấu tạo của đòn bẩy, bộ phận đóng vai trò làm trục quay được gọi là gì?",
      options: ["Điểm tựa.", "Điểm đặt lực.", "Thanh đòn.", "Vật nặng."],
      answer: 0, tip: "Trục quay của đòn bẩy = Điểm tựa (O)."
    },
    {
      id: "ph6", num: "L6", subject: "phys",
      question: "Đòn bẩy là một vật rắn có thể quay quanh một điểm cố định gọi là",
      options: ["điểm đặt lực.", "điểm tựa.", "cánh tay đòn.", "vật cản."],
      answer: 1, tip: "Điểm cố định = điểm tựa."
    },
    {
      id: "ph7", num: "L7", subject: "phys",
      question: "Áp suất được tính bằng",
      options: [
        "độ lớn của lực tác dụng lên một vật.",
        "độ lớn của áp lực trên một đơn vị diện tích bị ép.",
        "độ lớn của trọng lượng tác dụng lên vật.",
        "độ lớn của lực ma sát giữa hai bề mặt."
      ],
      answer: 1, tip: "p = F / S → áp lực trên một đơn vị diện tích bị ép."
    },
    {
      id: "ph8", num: "L8", subject: "phys",
      question: "Trong các phát biểu sau, phát biểu nào đúng về áp suất?",
      options: [
        "Áp suất là lực tác dụng của con người lên một vật.",
        "Áp suất là độ lớn của trọng lượng lên một vật bất kì.",
        "Áp suất là lực ma sát giữa hai vật có hình dạng khác nhau.",
        "Áp suất là độ lớn áp lực trên một đơn vị diện tích bị ép."
      ],
      answer: 3, tip: "Nhớ cụm chuẩn: “áp lực trên một đơn vị diện tích bị ép”."
    },
    {
      id: "ph9", num: "L9", subject: "phys",
      question: "Đơn vị đo áp suất là:",
      options: ["N/m².", "N/m³.", "kg/m³.", "N/m."],
      answer: 0, tip: "p = F/S → N/m² (= Pa)."
    },
    {
      id: "ph10", num: "L10", subject: "phys",
      question: "Đơn vị của áp lực là:",
      options: ["N/m²", "Pa", "N", "N/cm²"],
      answer: 2, tip: "Áp lực là lực → đơn vị Newton (N)."
    },
    {
      id: "ph11", num: "L11", subject: "phys",
      question: "Đổ nước vào túi nilon mềm rồi chọc lỗ nhỏ ở nhiều vị trí, nước phun ra nhiều hướng. Hiện tượng này chứng tỏ",
      options: [
        "nước chỉ gây áp suất lên đáy của túi nilon.",
        "nước gây áp suất lên thành, đáy và mọi vị trí trong túi.",
        "nước chỉ gây áp suất lên những vị trí có lỗ thủng.",
        "nước gây áp suất theo phương thẳng đứng từ trên xuống."
      ],
      answer: 1, tip: "Chất lỏng gây áp suất lên thành, đáy và mọi vị trí."
    },
    {
      id: "ph12", num: "L12", subject: "phys",
      question: "Điều nào đúng khi nói về áp suất chất lỏng?",
      options: [
        "Chất lỏng gây áp suất theo mọi phương và tác dụng lên các vật tiếp xúc.",
        "Áp suất chất lỏng chỉ tác dụng lên đáy bình.",
        "Áp suất chất lỏng tỉ lệ nghịch với độ sâu.",
        "Áp suất chất lỏng ở cùng độ sâu luôn khác nhau."
      ],
      answer: 0, tip: "Theo MỌI phương; càng sâu càng lớn (tỉ lệ thuận độ sâu)."
    },
    {
      id: "ph13", num: "L13", subject: "phys",
      question: "Khi hút bớt không khí trong vỏ hộp sữa bằng giấy, vỏ hộp bị bẹp lại vì:",
      options: [
        "lực hút của tay làm vỏ hộp biến dạng.",
        "áp suất bên trong hộp tăng lên.",
        "áp suất bên trong hộp giảm, áp suất bên ngoài lớn hơn làm hộp bẹp lại.",
        "thành hộp yếu đi khi hút không khí."
      ],
      answer: 2, tip: "Trong giảm → ngoài (khí quyển) ép bẹp."
    },
    {
      id: "ph14", num: "L14", subject: "phys",
      question: "Hiện tượng nào sau đây do áp suất khí quyển gây ra?",
      options: [
        "Săm ruột xe đạp bơm căng để ngoài nắng bị nổ.",
        "Thổi hơi vào quả bóng bay, quả bóng phồng lên.",
        "Quả bóng bàn bẹp thả vào nước nóng phồng lại.",
        "Dùng ống hút nhỏ hút nước từ cốc vào miệng."
      ],
      answer: 3, tip: "Hút nước bằng ống hút = áp suất khí quyển đẩy nước lên."
    },
    {
      id: "ph15", num: "L15", subject: "phys",
      question: "Một viên bi kim loại thả vào chậu nước bị chìm xuống đáy vì:",
      options: [
        "khối lượng riêng viên bi nhỏ hơn nước.",
        "khối lượng riêng viên bi bằng nước.",
        "khối lượng riêng viên bi lớn hơn khối lượng riêng nước.",
        "khối lượng riêng viên bi không phụ thuộc nước."
      ],
      answer: 2, tip: "Chìm ↔ D_vật > D_lỏng."
    },
    {
      id: "ph16", num: "L16", subject: "phys",
      question: "Một khối gỗ nổi trên mặt nước. Nhận xét nào đúng về khối lượng riêng của gỗ so với nước?",
      options: [
        "Khối lượng riêng của gỗ nhỏ hơn khối lượng riêng của nước.",
        "Khối lượng riêng của gỗ lớn hơn khối lượng riêng của nước.",
        "Khối lượng riêng của gỗ bằng khối lượng riêng của nước.",
        "Không liên quan đến khối lượng riêng của nước."
      ],
      answer: 0, tip: "Nổi ↔ D_gỗ < D_nước."
    },
    {
      id: "ph17", num: "L17", subject: "phys",
      question: "Một vật thả vào chất lỏng và chìm xuống đáy bình. Điều kiện phù hợp là:",
      options: [
        "Lực đẩy Archimedes nhỏ hơn trọng lượng của vật.",
        "Lực đẩy Archimedes lớn hơn trọng lượng của vật.",
        "Lực đẩy Archimedes bằng trọng lượng của vật.",
        "Lực đẩy Archimedes gấp đôi trọng lượng của vật."
      ],
      answer: 0, tip: "Chìm ↔ F_A < P."
    },
    {
      id: "ph18", num: "L18", subject: "phys",
      question: "Một hòn bi ở trong nước chịu tác dụng của những lực nào?",
      options: [
        "Chỉ chịu lực đẩy Archimedes.",
        "Lực đẩy Archimedes và lực ma sát.",
        "Trọng lực và lực đàn hồi.",
        "Trọng lực và lực đẩy Archimedes."
      ],
      answer: 3, tip: "Luôn có 2 lực ngược chiều: Trọng lực P (xuống) + F_A (lên)."
    },

    // ===== SINH HỌC (1-30) =====
    {
      id: "bi1", num: "S1", subject: "bio",
      question: "Hệ vận động ở người có chức năng chủ yếu nào sau đây?",
      options: [
        "Vận chuyển các chất cần thiết đến tế bào.",
        "Điều hòa và phối hợp hoạt động các cơ quan.",
        "Nâng đỡ, bảo vệ và giúp cơ thể vận động.",
        "Tiếp nhận, xử lí và phản hồi các kích thích."
      ],
      answer: 2, tip: "Xương + cơ → nâng đỡ, bảo vệ, vận động."
    },
    {
      id: "bi2", num: "S2", subject: "bio",
      question: "Dinh dưỡng là quá trình nào sau đây?",
      options: [
        "Thu nhận, biến đổi và sử dụng chất dinh dưỡng.",
        "Vận chuyển oxygen và carbon dioxide trong cơ thể.",
        "Tiếp nhận và xử lí kích thích từ môi trường.",
        "Lọc máu và đào thải chất dư thừa ra ngoài."
      ],
      answer: 0, tip: "Thu nhận → biến đổi → sử dụng chất dinh dưỡng."
    },
    {
      id: "bi3", num: "S3", subject: "bio",
      question: "Nguyên tắc lập khẩu phần ăn cho con người là",
      options: [
        "ưu tiên thực phẩm giàu đạm và chất béo.",
        "cung cấp năng lượng cao hơn nhu cầu.",
        "sử dụng chủ yếu thực phẩm giàu tinh bột.",
        "đủ năng lượng, cân đối các chất dinh dưỡng."
      ],
      answer: 3, tip: "Đủ năng lượng + Cân đối các chất."
    },
    {
      id: "bi4", num: "S4", subject: "bio",
      question: "Trong trao đổi khí ở phổi, hemoglobin trong hồng cầu kết hợp với khí nào làm máu có màu đỏ tươi?",
      options: ["N₂", "CO₂", "O₂", "CO"],
      answer: 2, tip: "Hb + O₂ → máu đỏ tươi (Hb + CO₂ → đỏ thẫm)."
    },
    {
      id: "bi5", num: "S5", subject: "bio",
      question: "Bộ phận nào của đường hô hấp có các tổ chức lympho giúp ngăn chặn và tiêu diệt tác nhân gây bệnh?",
      options: ["Phế quản", "Khí quản", "Thanh quản", "Họng"],
      answer: 3, tip: "Họng (tuyến amidan / tổ chức lympho)."
    },
    {
      id: "bi6", num: "S6", subject: "bio",
      question: "Ngăn cách giữa tai ngoài và tai giữa là",
      options: ["màng cơ sở.", "màng tiền đình.", "màng nhĩ.", "màng cửa bầu dục."],
      answer: 2, tip: "Tai ngoài | màng nhĩ | tai giữa."
    },
    {
      id: "bi7", num: "S7", subject: "bio",
      question: "Hormone insulin do tuyến tụy tiết ra có tác dụng sinh lí như thế nào?",
      options: [
        "Chuyển glycogen thành tinh bột dự trữ.",
        "Chuyển glucose thành tinh bột dự trữ.",
        "Chuyển glycogen thành glucose dự trữ.",
        "Chuyển glucôzơ thành glicôgen dự trữ trong gan và cơ."
      ],
      answer: 3, tip: "Insulin HẠ đường huyết: glucose → glycogen (dự trữ ở gan, cơ)."
    },
    {
      id: "bi8", num: "S8", subject: "bio",
      question: "Khi vi khuẩn xâm nhập, một số bạch cầu tạo ra kháng thể. Vì sao hoạt động này góp phần bảo vệ cơ thể?",
      options: [
        "Kháng thể tăng lượng oxygen trong máu.",
        "Kháng thể thúc đẩy đông máu.",
        "Kháng thể liên kết đặc hiệu với kháng nguyên.",
        "Kháng thể vận chuyển dinh dưỡng đến tế bào."
      ],
      answer: 2, tip: "Chìa khóa – ổ khóa: Kháng thể liên kết đặc hiệu kháng nguyên."
    },
    {
      id: "bi9", num: "S9", subject: "bio",
      question: "Sơ đồ: Mũi → Họng → Thanh quản → Khí quản → Phế quản → Phế nang. Sự phối hợp giữa đường dẫn khí và phế nang có vai trò:",
      options: [
        "Dẫn khí và thực hiện trao đổi khí.",
        "Dẫn máu và vận chuyển chất dinh dưỡng.",
        "Tạo máu và điều hòa nhiệt độ cơ thể.",
        "Lọc máu và đào thải chất dư thừa."
      ],
      answer: 0, tip: "Đường dẫn khí = dẫn khí; phế nang = trao đổi khí."
    },
    {
      id: "bi10", num: "S10", subject: "bio",
      question: "Bảng xét nghiệm: Glucose lúc đói 5,2 mmol/L (chuẩn 3,9–5,6); Uric acid 480 µmol/L (chuẩn 200–420). Nhận xét đúng là:",
      options: [
        "Cả hai chỉ số đều vượt khoảng tham chiếu.",
        "Chỉ số uric acid cao hơn khoảng tham chiếu.",
        "Chỉ số glucose thấp hơn khoảng tham chiếu.",
        "Cả hai chỉ số đều nằm trong khoảng tham chiếu."
      ],
      answer: 1, tip: "5,2 bình thường; 480 > 420 → chỉ uric acid cao."
    },
    {
      id: "bi11", num: "S11", subject: "bio",
      question: "Sóng âm → Ống tai → Màng nhĩ → Chuỗi xương tai → Ốc tai. Nếu màng nhĩ tổn thương, khả năng nghe giảm chủ yếu do:",
      options: [
        "vành tai không thu nhận âm thanh.",
        "dao động âm truyền đến tai trong bị giảm.",
        "ốc tai không được cung cấp dinh dưỡng.",
        "dây thần kinh thính giác không nhận oxygen."
      ],
      answer: 1, tip: "Màng nhĩ rách/tổn thương → truyền dao động âm vào trong bị giảm."
    },
    {
      id: "bi12", num: "S12", subject: "bio",
      question: "Khi đi từ nơi ánh sáng yếu ra nơi ánh sáng mạnh, đồng tử của mắt co nhỏ lại để:",
      options: [
        "giảm lượng ánh sáng đi vào mắt.",
        "tăng lượng ánh sáng đi vào mắt.",
        "tăng độ trong suốt của thể thủy tinh.",
        "tăng khoảng cách đến màng lưới."
      ],
      answer: 0, tip: "Sáng mạnh → co nhỏ → giảm ánh sáng bảo vệ võng mạc."
    },
    {
      id: "bi13", num: "S13", subject: "bio",
      question: "Bệnh loãng xương gây ra hậu quả nào sau đây?",
      options: [
        "Tăng mật độ và độ cứng chắc của xương.",
        "Tăng độ đàn hồi và khả năng chịu lực.",
        "Tăng kích thước và khối lượng xương.",
        "Làm xương suy yếu và dễ bị gãy."
      ],
      answer: 3, tip: "Loãng xương → xốp, giòn, dễ gãy."
    },
    {
      id: "bi14", num: "S14", subject: "bio",
      question: "Chức năng chủ yếu của dạ dày trong tiêu hóa thức ăn là",
      options: [
        "hấp thụ phần lớn chất dinh dưỡng.",
        "co bóp, trộn thức ăn và tiêu hóa một phần protein.",
        "tiết dịch mật hỗ trợ tiêu hóa chất béo.",
        "hấp thụ nước và tạo phân thải ra ngoài."
      ],
      answer: 1, tip: "Dạ dày = co bóp, trộn + tiêu hóa một phần protein."
    },
    {
      id: "bi15", num: "S15", subject: "bio",
      question: "Nguyên nhân nào sau đây có thể gây ngộ độc thực phẩm?",
      options: [
        "Sử dụng thực phẩm nấu chín kĩ.",
        "Bảo quản thực phẩm đúng nhiệt độ.",
        "Sử dụng nguồn nước sạch chế biến.",
        "Ăn thực phẩm nhiễm vi sinh vật gây bệnh."
      ],
      answer: 3, tip: "Thực phẩm nhiễm vi sinh vật gây bệnh / chất độc."
    },
    {
      id: "bi16", num: "S16", subject: "bio",
      question: "Trong hệ nhóm máu ABO, nhóm máu nào có hồng cầu không mang kháng nguyên A và không mang kháng nguyên B?",
      options: ["Nhóm máu O", "Nhóm máu A", "Nhóm máu B", "Nhóm máu AB"],
      answer: 0, tip: "O = “không có” kháng nguyên A, B (nhưng có cả kháng thể α, β)."
    },
    {
      id: "bi17", num: "S17", subject: "bio",
      question: "Bệnh nào sau đây thuộc nhóm bệnh về đường hô hấp?",
      options: ["Viêm cầu thận.", "Viêm dạ dày.", "Viêm phế quản.", "Viêm khớp."],
      answer: 2, tip: "Phế quản thuộc hệ hô hấp."
    },
    {
      id: "bi18", num: "S18", subject: "bio",
      question: "Chức năng của giác quan thị giác là",
      options: [
        "thu nhận các kích thích ánh sáng.",
        "thu nhận các kích thích âm thanh.",
        "cảm nhận thay đổi nhiệt độ.",
        "cảm nhận các chất tạo mùi vị."
      ],
      answer: 0, tip: "Thị giác (mắt) = ánh sáng."
    },
    {
      id: "bi19", num: "S19", subject: "bio",
      question: "Bệnh bướu cổ do thiếu iodine liên quan trực tiếp đến hoạt động của tuyến nội tiết nào?",
      options: ["Tuyến giáp.", "Tuyến tụy.", "Tuyến sinh dục.", "Tuyến trên thận."],
      answer: 0, tip: "Thiếu iodine → tuyến giáp phì đại → bướu cổ."
    },
    {
      id: "bi20", num: "S20", subject: "bio",
      question: "Vì sao khi chuỗi xương tai tổn thương, khả năng nghe giảm dù màng nhĩ vẫn dao động?",
      options: [
        "Vành tai không thu nhận sóng âm.",
        "Sự truyền dao động âm đến tai trong bị hạn chế.",
        "Sóng âm không qua ống tai đến màng nhĩ.",
        "Dây thần kinh thính giác không nhận xung từ ốc tai."
      ],
      answer: 1, tip: "Chuỗi xương tai (búa, đe, bàn đạp) truyền dao động từ màng nhĩ → tai trong."
    },
    {
      id: "bi21", num: "S21", subject: "bio",
      question: "Khi vô tình chạm tay vào vật nóng, cơ thể nhanh chóng rụt tay lại. Hiện tượng này thể hiện vai trò nào của hệ thần kinh?",
      options: [
        "Duy trì ổn định nồng độ các chất trong máu.",
        "Tiếp nhận kích thích và điều khiển phản ứng.",
        "Điều hòa vận chuyển chất dinh dưỡng.",
        "Cung cấp năng lượng cho các cơ quan."
      ],
      answer: 1, tip: "Phản xạ = tiếp nhận kích thích → điều khiển phản ứng."
    },
    {
      id: "bi22", num: "S22", subject: "bio",
      question: "Vì sao khi đường dẫn khí bị tắc nghẽn, quá trình trao đổi khí ở phổi bị ảnh hưởng?",
      options: [
        "Máu không vận chuyển oxygen đến tế bào.",
        "Lượng không khí đến phế nang bị giảm.",
        "Diện tích bề mặt trao đổi khí tăng lên.",
        "Tế bào không còn sử dụng oxygen."
      ],
      answer: 1, tip: "Tắc đường dẫn → ít khí tới phế nang."
    },
    {
      id: "bi23", num: "S23", subject: "bio",
      question: "Vì sao người đã tiêm vaccine phù hợp có thể đáp ứng miễn dịch nhanh hơn khi gặp lại tác nhân gây bệnh?",
      options: [
        "Vì cơ thể đã hình thành tế bào ghi nhớ miễn dịch.",
        "Vì vaccine tồn tại lâu dài trực tiếp diệt mầm bệnh.",
        "Vì vaccine tăng số lượng hồng cầu.",
        "Vì vaccine ngăn hoàn toàn tác nhân xâm nhập."
      ],
      answer: 0, tip: "Vaccine → tạo tế bào ghi nhớ (nhớ mặt mầm bệnh)."
    },
    {
      id: "bi24", num: "S24", subject: "bio",
      question: "Người A: Glucose 6,8 (chuẩn 3,9–5,6), Uric acid 320 (200–420). Người B: Glucose 5,1, Uric acid 460. Nhận xét đúng:",
      options: [
        "Cả hai đều có glucose vượt chuẩn.",
        "Cả hai đều có uric acid vượt chuẩn.",
        "Người A có glucose cao, người B có uric acid cao.",
        "Người A có uric acid cao, người B có glucose cao."
      ],
      answer: 2, tip: "A: 6,8 > 5,6 (glucose cao); B: 460 > 420 (uric acid cao)."
    },
    {
      id: "bi25", num: "S25", subject: "bio",
      question: "Môi trường trong cơ thể có vai trò chính là gì?",
      options: [
        "Giúp tế bào thường xuyên trao đổi chất với môi trường ngoài.",
        "Giúp tế bào có hình dạng ổn định.",
        "Giúp tế bào không bị xâm nhập bởi tác nhân hại.",
        "Sinh tổng hợp các chất cần thiết cho tế bào."
      ],
      answer: 0, tip: "Máu, nước mô, bạch huyết → cầu nối trao đổi chất cho tế bào."
    },
    {
      id: "bi26", num: "S26", subject: "bio",
      question: "Huyết tương không bao gồm thành phần nào dưới đây?",
      options: ["Nước", "Muối khoáng", "Bạch cầu", "Kháng thể"],
      answer: 2, tip: "Bạch cầu là TẾ BÀO máu, không nằm trong phần lỏng (huyết tương)."
    },
    {
      id: "bi27", num: "S27", subject: "bio",
      question: "Bộ phận trung ương của hệ thần kinh ở người không bao gồm thành phần nào sau đây?",
      options: ["Tiểu não", "Trụ não", "Tủy sống", "Hạch thần kinh"],
      answer: 3, tip: "Trung ương = não + tủy sống. Hạch TK + dây TK = ngoại biên."
    },
    {
      id: "bi28", num: "S28", subject: "bio",
      question: "Tế bào nón tiếp nhận dạng kích thích nào dưới đây?",
      options: [
        "Ánh sáng yếu và ánh sáng mạnh",
        "Ánh sáng mạnh và màu sắc",
        "Ánh sáng yếu và màu sắc",
        "Cả ánh sáng mạnh, yếu và màu sắc"
      ],
      answer: 1, tip: "Nón = mạnh & màu sắc (Que = ánh sáng yếu)."
    },
    {
      id: "bi29", num: "S29", subject: "bio",
      question: "Bộ phận nào dẫn nước tiểu từ bể thận xuống bóng đái?",
      options: ["Ống dẫn nước tiểu", "Ống thận", "Ống đái", "Ống góp"],
      answer: 0, tip: "Bể thận → ống dẫn nước tiểu → bóng đái → ống đái (ra ngoài)."
    },
    {
      id: "bi30", num: "S30", subject: "bio",
      question: "Vì sao cần xác định nhóm máu và kiểm tra phù hợp trước khi truyền máu?",
      options: [
        "Tăng khả năng vận chuyển oxygen của hồng cầu.",
        "Tránh phản ứng ngưng kết hồng cầu do không tương thích.",
        "Tăng khả năng đông máu tại vết thương.",
        "Duy trì số lượng bạch cầu người nhận."
      ],
      answer: 1, tip: "Ngăn ngưng kết hồng cầu gây tắc mạch, nguy hiểm tính mạng."
    }
  ],
  essays: [
    // ===== HÓA HỌC (5 bài) =====
    {
      id: "che1", num: "H1", pts: "Hóa", subject: "chem",
      question: "Cho 6,5 g zinc (Zn) phản ứng hoàn toàn với 200 mL dung dịch HCl vừa đủ: Zn + 2HCl → ZnCl₂ + H₂. Tính: a) Thể tích H₂ ở 1 bar, 25°C. b) Nồng độ mol dd HCl đã dùng. (Zn = 65)",
      mnemonic: "n = m/M → V = n×24,79 → C_M = n/V",
      bullets: [
        "Số mol kẽm: n(Zn) = 6,5 / 65 = {{0,1 mol}}.",
        "a) Theo PTHH: n(H₂) = n(Zn) = {{0,1 mol}} → V(H₂) = 0,1 × 24,79 = {{2,479 lít}}.",
        "b) Theo PTHH: n(HCl) = 2 × n(Zn) = {{0,2 mol}}. Đổi 200 mL = {{0,2 lít}} → C_M(HCl) = 0,2 / 0,2 = {{1 M}}."
      ],
      shortPlain: "n(Zn) = 0,1 mol\na) V(H₂) = 0,1 × 24,79 = 2,479 L\nb) n(HCl) = 0,2 mol → C_M = 0,2 / 0,2 = 1 M"
    },
    {
      id: "che2", num: "H2", pts: "Hóa", subject: "chem",
      question: "Khử 32 g Fe₂O₃ bằng CO dư (Fe₂O₃ + 3CO → 2Fe + 3CO₂), hiệu suất đạt 85%. Tính: a) m_Fe lí thuyết. b) m_Fe thực tế. (Fe=56, O=16)",
      mnemonic: "M(Fe₂O₃)=160 → nhân 2 mol Fe → ×85%",
      bullets: [
        "M(Fe₂O₃) = 2×56 + 3×16 = {{160 g/mol}} → n(Fe₂O₃) = 32 / 160 = {{0,2 mol}}.",
        "a) Theo PTHH: n(Fe) = 2 × n(Fe₂O₃) = {{0,4 mol}} → m(Fe) lí thuyết = 0,4 × 56 = {{22,4 gam}}.",
        "b) Vì H = 85% → m(Fe) thực tế = 22,4 × 85% = {{19,04 gam}}."
      ],
      shortPlain: "n(Fe₂O₃) = 32/160 = 0,2 mol\na) m(Fe) lí thuyết = 0,4 × 56 = 22,4 g\nb) m(Fe) thực tế = 22,4 × 85% = 19,04 g"
    },
    {
      id: "che3", num: "H3", pts: "Hóa", subject: "chem",
      question: "Cho Mg dư tác dụng 100 mL dd HCl 2M (Mg + 2HCl → MgCl₂ + H₂). Tính: a) m(MgCl₂) lí thuyết. b) m(MgCl₂) thực tế nếu H = 90%. (Mg=24, Cl=35,5)",
      mnemonic: "n(HCl)=0,2 → chia 2 ra MgCl₂ → ×95 → ×90%",
      bullets: [
        "Đổi 100 mL = 0,1 L → n(HCl) = 0,1 × 2 = {{0,2 mol}}.",
        "a) n(MgCl₂) = n(HCl) / 2 = {{0,1 mol}}. M(MgCl₂) = 24 + 71 = {{95 g/mol}} → m(MgCl₂) lí thuyết = {{9,5 gam}}.",
        "b) Với H = 90%: m(MgCl₂) thực tế = 9,5 × 90% = {{8,55 gam}}."
      ],
      shortPlain: "n(HCl) = 0,2 mol → n(MgCl₂) = 0,1 mol\na) m lí thuyết = 0,1 × 95 = 9,5 g\nb) m thực tế = 9,5 × 90% = 8,55 g"
    },
    {
      id: "che4", num: "H4", pts: "Hóa", subject: "chem",
      question: "Phân hủy 17 g H₂O₂ (2H₂O₂ → 2H₂O + O₂), thu thực tế 4,958 L khí O₂ (1 bar, 25°C). Tính: a) V(O₂) lí thuyết. b) Hiệu suất phản ứng. (H=1, O=16)",
      mnemonic: "M(H₂O₂)=34 → n(O₂)=n/2 → H=V_tt/V_lt",
      bullets: [
        "M(H₂O₂) = {{34 g/mol}} → n(H₂O₂) = 17 / 34 = {{0,5 mol}}.",
        "a) n(O₂) = 0,5 / 2 = {{0,25 mol}} → V(O₂) lí thuyết = 0,25 × 24,79 = {{6,1975 lít}}.",
        "b) Hiệu suất: H = (4,958 / 6,1975) × 100% = {{80%}}."
      ],
      shortPlain: "n(H₂O₂) = 0,5 mol → n(O₂) = 0,25 mol\na) V(O₂) lí thuyết = 6,1975 L\nb) H = 4,958 / 6,1975 × 100% = 80%"
    },
    {
      id: "che5", num: "H5", pts: "Hóa", subject: "chem",
      question: "Cho 8 g CuO phản ứng vừa đủ với dd H₂SO₄ 0,5 M (CuO + H₂SO₄ → CuSO₄ + H₂O). Tính: a) m(CuSO₄) thu được. b) V(H₂SO₄) đã dùng. (Cu=64, S=32, O=16)",
      mnemonic: "n(CuO)=0,1 → tỉ lệ 1:1:1",
      bullets: [
        "M(CuO) = 64 + 16 = {{80 g/mol}} → n(CuO) = 8 / 80 = {{0,1 mol}}.",
        "a) n(CuSO₄) = n(CuO) = 0,1 mol. M(CuSO₄) = {{160 g/mol}} → m(CuSO₄) = {{16 gam}}.",
        "b) n(H₂SO₄) = 0,1 mol → V = n / C_M = 0,1 / 0,5 = {{0,2 lít}} ({{200 mL}})."
      ],
      shortPlain: "n(CuO) = 0,1 mol\na) m(CuSO₄) = 0,1 × 160 = 16 g\nb) V(H₂SO₄) = 0,1 / 0,5 = 0,2 L (200 mL)"
    },

    // ===== VẬT LÍ (6 bài) =====
    {
      id: "phe1", num: "L1", pts: "Lí", subject: "phys",
      question: "Công thức tính khối lượng riêng? Chỉ rõ các đại lượng có trong công thức?",
      mnemonic: "D = m / V",
      bullets: [
        "Công thức: {{D = m / V}}.",
        "Trong đó: {{D}} là khối lượng riêng ({{kg/m³}} hoặc g/cm³); {{m}} là khối lượng ({{kg}} hoặc g); {{V}} là thể tích ({{m³}} hoặc cm³)."
      ],
      shortPlain: "D = m / V\n• D: khối lượng riêng (kg/m³)\n• m: khối lượng (kg)\n• V: thể tích (m³)"
    },
    {
      id: "phe2", num: "L2", pts: "Lí", subject: "phys",
      question: "Biết thể tích đá V = 0,5 dm³, khối lượng riêng D = 2 600 kg/m³. Tính khối lượng của đá.",
      mnemonic: "Đổi dm³ → m³ (chia 1 000), rồi m = D × V",
      bullets: [
        "Đổi thể tích: 0,5 dm³ = {{0,0005 m³}}.",
        "Khối lượng đá: m = D × V = 2 600 × 0,0005 = {{1,3 kg}}."
      ],
      shortPlain: "V = 0,5 dm³ = 0,0005 m³\nm = 2 600 × 0,0005 = 1,3 kg"
    },
    {
      id: "phe3", num: "L3", pts: "Lí", subject: "phys",
      question: "Một thùng nước rửa chén Sunlight nặng 6 kg có thể tích 4 dm³. Tính khối lượng riêng theo kg/m³.",
      mnemonic: "V = 0,004 m³ → D = 6 / 0,004",
      bullets: [
        "Đổi thể tích: 4 dm³ = {{0,004 m³}}.",
        "Khối lượng riêng: D = m / V = 6 / 0,004 = {{1 500 kg/m³}}."
      ],
      shortPlain: "V = 0,004 m³\nD = 6 / 0,004 = 1 500 kg/m³"
    },
    {
      id: "phe4", num: "L4", pts: "Lí", subject: "phys",
      question: "Một bịch bột giặt LIX 6,4 kg có thể tích 6 dm³. Tính khối lượng riêng theo kg/m³.",
      mnemonic: "D = 6,4 / 0,006 ≈ 1 066,67 kg/m³",
      bullets: [
        "Đổi thể tích: 6 dm³ = {{0,006 m³}}.",
        "Khối lượng riêng: D = m / V = 6,4 / 0,006 ≈ {{1 066,67 kg/m³}}."
      ],
      shortPlain: "V = 0,006 m³\nD = 6,4 / 0,006 ≈ 1 066,67 kg/m³"
    },
    {
      id: "phe5", num: "L5", pts: "Lí", subject: "phys",
      question: "Người làm vườn cần đóng một chiếc cọc xuống đất. Đề xuất phương án để đóng dễ dàng và giải thích.",
      mnemonic: "Vót NHỌN (giảm S) + Đập MẠNH (tăng F) → tăng p",
      bullets: [
        "Phương án 1: {{Vót nhọn đầu cọc}} cắm xuống đất để {{giảm diện tích bị ép (S)}} → cùng lực đập nhưng {{áp suất tăng lên}}, cọc lún dễ hơn.",
        "Phương án 2: Dùng búa nặng đập mạnh để {{tăng áp lực (F)}} tác dụng lên cọc."
      ],
      shortPlain: "1. Vót nhọn đầu cọc (giảm S → tăng p = F/S).\n2. Đập mạnh / dùng búa nặng (tăng F → tăng p)."
    },
    {
      id: "phe6", num: "L6", pts: "Lí", subject: "phys",
      question: "Xe container nặng 26 000 N, diện tích tiếp xúc 130 dm². So sánh áp suất của xe với người nặng 45 kg (diện tích 2 bàn chân 200 cm²).",
      mnemonic: "p_xe = 20 000 Pa vs p_người = 22 500 Pa",
      bullets: [
        "Xe container: S₁ = 130 dm² = {{1,3 m²}} → p₁ = 26 000 / 1,3 = {{20 000 Pa}}.",
        "Người 45 kg: P₂ = 10 × 45 = {{450 N}}; S₂ = 200 cm² = {{0,02 m²}} → p₂ = 450 / 0,02 = {{22 500 Pa}}.",
        "So sánh: Áp suất của người {{lớn hơn}} xe container ({{22 500 > 20 000 Pa}}, lớn hơn 2 500 Pa hay ~1,125 lần) vì diện tích tiếp xúc 2 bàn chân rất nhỏ."
      ],
      shortPlain: "p_xe = 26 000 / 1,3 = 20 000 Pa\np_người = 450 / 0,02 = 22 500 Pa\n→ Áp suất của người LỚN HƠN xe 2 500 Pa (do S rất nhỏ)."
    },

    // ===== SINH HỌC (4 bài) =====
    {
      id: "bie31", num: "S31", pts: "Sinh", subject: "bio",
      question: "Khảo sát 40 học sinh: Uống ít nước (18 HS), Thường xuyên nhịn tiểu (12 HS), Chưa chú ý vệ sinh cơ quan bài tiết (10 HS). a) Giải thích tác hại của 2 thói quen phổ biến nhất. b) Đề xuất 2 việc nhà trường nên làm.",
      mnemonic: "18 (ít nước) + 12 (nhịn tiểu) → sỏi thận + nhiễm khuẩn",
      bullets: [
        "Hai thói quen phổ biến nhất: {{uống ít nước (18 HS)}} và {{thường xuyên nhịn tiểu (12 HS)}}.",
        "a) Tác hại: Uống ít nước làm nước tiểu cô đặc, chất cặn dễ kết tinh gây {{sỏi thận}}; nhịn tiểu làm nước tiểu ứ đọng, dễ gây {{nhiễm khuẩn đường tiết niệu}} và hại bàng quang, thận.",
        "b) Nhà trường nên: {{lắp đủ bình nước uống sạch}} (nhắc HS uống nước đủ) và đảm bảo {{nhà vệ sinh sạch, thoáng}}, cho HS đi vệ sinh kịp thời."
      ],
      shortPlain: "2 thói quen nhiều nhất: Uống ít nước (18) & Nhịn tiểu (12).\na) Cô đặc nước tiểu → dễ sỏi thận; ứ đọng → nhiễm khuẩn đường tiết niệu.\nb) Cung cấp đủ nước uống sạch + tạo điều kiện vệ sinh sạch, kịp thời."
    },
    {
      id: "bie32", num: "S32", pts: "Sinh", subject: "bio",
      question: "Gia đình hay ăn nhiều nước mắm/thức ăn chế biến sẵn (nhiều muối) và tự ý mua thuốc giảm đau. a) Giải thích tác hại đối với thận. b) Đề xuất 2 biện pháp bảo vệ thận.",
      mnemonic: "Ăn mặn → tăng huyết áp/áp lực lọc; tự uống thuốc → ngộ độc thận",
      bullets: [
        "a) Ăn quá mặn làm tăng lượng muối trong máu, gây {{tăng huyết áp}} và buộc thận {{làm việc quá tải}} để lọc muối; tự ý dùng thuốc (đặc biệt thuốc giảm đau) gây {{tích tụ chất độc}}, tổn thương chức năng lọc của thận.",
        "b) Biện pháp: {{giảm muối}}, hạn chế đồ chế biến sẵn (ăn nhạt, đủ nước); chỉ dùng thuốc {{theo chỉ định của bác sĩ}}, đúng liều lượng."
      ],
      shortPlain: "a) Ăn mặn → tăng huyết áp, thận quá tải; tự ý dùng thuốc → gây độc, hại thận.\nb) Ăn giảm muối + dùng thuốc theo chỉ định bác sĩ."
    },
    {
      id: "bie33", num: "S33", pts: "Sinh", subject: "bio",
      question: "Trong ngày hội thể thao, HS ra nhiều mồ hôi nhưng uống ít nước nên cuối buổi nước tiểu ít, vàng đậm. a) Giải thích. b) Đề xuất 2 biện pháp bảo vệ hệ bài tiết khi hoạt động thể thao.",
      mnemonic: "Mất mồ hôi → thận tái hấp thu nước → tiểu ít, đặc, vàng đậm",
      bullets: [
        "a) Cơ thể mất nhiều nước qua mồ hôi mà không được bù → thận phải {{tăng cường tái hấp thu nước}} giữ nước cho cơ thể → lượng nước tiểu {{giảm đi, cô đặc hơn}} nên có màu {{vàng đậm}}.",
        "b) Biện pháp: {{uống đủ nước}} trước, trong và sau khi tập (từng ngụm nhỏ); {{nghỉ ngơi hợp lí}}, tránh vận động quá sức dưới trời nắng gắt."
      ],
      shortPlain: "a) Mất mồ hôi → thận tăng tái hấp thu nước → nước tiểu ít, cô đặc, vàng đậm.\nb) Bổ sung đủ nước đúng lúc + điều chỉnh chế độ tập luyện, nghỉ ngơi."
    },
    {
      id: "bie34", num: "S34", pts: "Sinh", subject: "bio",
      question: "Giải thích vì sao 2 nhận định sau SAI và đưa ra lời khuyên:\n(1) “Uống càng ít nước thận càng ít phải làm việc nên khỏe hơn.”\n(2) “Chỉ cần uống đủ nước thì tự ý dùng thuốc cũng không hại thận.”",
      mnemonic: "Cần nước để lọc chất thải; thuốc vẫn gây độc dù uống đủ nước",
      bullets: [
        "Nhận định (1) SAI vì thiếu nước làm thận khó đào thải chất cặn bã, nước tiểu cô đặc tăng nguy cơ {{sỏi thận và viêm tiết niệu}}. → Lời khuyên: {{uống đủ nước}} mỗi ngày (1,5–2 lít tùy thể trạng).",
        "Nhận định (2) SAI vì nhiều loại thuốc chứa hoạt chất {{gây độc trực tiếp cho thận}} nếu dùng sai liều hoặc lạm dụng — uống nhiều nước không loại bỏ hết tác hại này. → Lời khuyên: chỉ dùng thuốc {{khi cần và theo đơn bác sĩ}}."
      ],
      shortPlain: "(1) SAI: ít nước → ứ chất thải, dễ sỏi thận → nên uống đủ nước.\n(2) SAI: tự dùng thuốc vẫn gây độc thận → chỉ dùng thuốc theo chỉ định bác sĩ."
    }
  ]
});
