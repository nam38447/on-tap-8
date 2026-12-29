window.registerSubject({
  id: "tin-hoc-8",
  title: "Tin học 8",
  term: "Cuối kì 1",
  icon: "💻",
  accent: "#0284c7",
  description: "Đề cương cuối kì 1 đầy đủ: 24 câu trắc nghiệm + 6 câu Đúng/Sai (12 ý) + 6 câu Tự luận (Câu 31–36).",
  notice: "",
  tags: {
    ls:    { label: "Lịch sử MT & Số", fg: "#7c3aed", bg: "#ede9fe", darkFg: "#c4b5fd", darkBg: "#2e1065" },
    excel: { label: "Bảng tính Excel", fg: "#047857", bg: "#d1fae5", darkFg: "#6ee7b7", darkBg: "#064e3b" },
    word:  { label: "Soạn thảo Word",  fg: "#0369a1", bg: "#e0f2fe", darkFg: "#7dd3fc", darkBg: "#0c4a6e" }
  },
  clusters: [
    {
      subject: "ls",
      title: "Lịch sử máy tính, Thông tin số & Đạo đức số",
      items: [
        "1642: Blaise Pascal sáng chế máy tính cơ học đầu tiên Pascaline.",
        "Thế hệ 1 (1945–1955): đèn điện tử chân không | Thế hệ 4 (1974–1990): mạch tích hợp cỡ rất lớn (VLSI) → bộ vi xử lí.",
        "Thông tin số: dễ nhân bản, lan truyền, khó xóa bỏ hoàn toàn; quyền tác giả được pháp luật bảo hộ.",
        "Nguồn tin cậy: tên miền .gov.vn (cơ quan chính phủ) > blog cá nhân/quảng cáo phóng đại → giúp kết luận, hành động đúng.",
        "Văn hóa số: xin phép & ghi nguồn khi đăng ảnh/trích dẫn; KHÔNG quay lén, livestream bạo lực, dùng phần mềm bẻ khóa."
      ]
    },
    {
      subject: "excel",
      title: "Bảng tính Excel (Địa chỉ, Sắp xếp, Lọc, Biểu đồ)",
      items: [
        "Địa chỉ tương đối (A1): tự đổi khi sao chép (vd C3: =A3+B3 → D4: =B4+C4; C1: =A1*B1 → C2: =A2*B2).",
        "Địa chỉ tuyệt đối ($F$2): giữ nguyên khi sao chép (vd F4: =E4*$F$2 → F5: =E5*$F$2). Phím tắt chuyển nhanh: F4.",
        "Thẻ Data → Sort (thêm tiêu chí thứ 2 bấm Add Level) & Filter (ẩn tạm thời hàng không thỏa điều kiện, không xóa).",
        "Sắp xếp tiếng Việt: bảng mã Unicode KHÔNG phải lúc nào cũng đúng 100% thứ tự chữ cái tiếng Việt (vd chữ Đ).",
        "Chọn biểu đồ: xu hướng theo thời gian → đoạn thẳng | so sánh số lượng → cột | tỉ lệ % trên tổng → quạt tròn.",
        "Tạo biểu đồ cột: Insert → Charts → Insert Column or Bar Chart; thêm Chart Title / Data Labels qua dấu cộng (+) Chart Elements."
      ]
    },
    {
      subject: "word",
      title: "Soạn thảo văn bản Word (Danh sách liệt kê)",
      items: [
        "2 kiểu danh sách: dấu đầu dòng (Bullets) và có thứ tự (Numbering) — nằm ở thẻ Home.",
        "Nhấn Enter cuối dòng 2 trong danh sách 1., 2., 3. → tự tạo mục 3. mới và đẩy mục sau xuống 4., 5.,..."
      ]
    }
  ],
  mcq: [
    // ===== PHẦN TRẮC NGHIỆM (24 câu nhiều lựa chọn) =====
    {
      id: "th1", num: 1, subject: "excel",
      question: "Để quan sát xu hướng tăng hay giảm của lượng mưa trung bình qua các năm từ 2020 đến 2025, loại biểu đồ nào là phù hợp nhất?",
      options: ["Biểu đồ đoạn thẳng.", "Biểu đồ cột.", "Biểu đồ hình quạt tròn.", "Biểu đồ phân tán."],
      answer: 0, tip: "Xu hướng thay đổi theo thời gian → biểu đồ đoạn thẳng."
    },
    {
      id: "th2", num: 2, subject: "excel",
      question: "Để so sánh trực quan số lượng học sinh tham gia 6 câu lạc bộ khác nhau của trường (Âm nhạc, Tin học, Bóng đá, Mĩ thuật, Tiếng Anh, Cờ vua), loại biểu đồ nào phù hợp nhất?",
      options: ["Biểu đồ cột.", "Biểu đồ đoạn thẳng.", "Biểu đồ hình quạt tròn.", "Biểu đồ điểm."],
      answer: 0, tip: "So sánh số lượng giữa các nhóm/đối tượng → biểu đồ cột."
    },
    {
      id: "th3", num: 3, subject: "ls",
      question: "Phát biểu nào sau đây đúng về bản quyền của thông tin số?",
      options: [
        "Thông tin số trên Internet là miễn phí nên ai cũng có quyền tự ý sử dụng làm của riêng.",
        "Khi đã tải ảnh từ mạng về máy thì ảnh đó thuộc quyền sở hữu của người tải.",
        "Quyền tác giả của thông tin số được pháp luật bảo hộ.",
        "Chỉ có sách in mới có bản quyền, còn tệp tin số thì không."
      ],
      answer: 2, tip: "Thông tin số vẫn có bản quyền và được pháp luật bảo hộ."
    },
    {
      id: "th5", num: 5, subject: "excel",
      question: "Đặc điểm nào sau đây là của địa chỉ tương đối trong công thức bảng tính?",
      options: [
        "Chỉ sử dụng được cho các phép tính cộng và trừ.",
        "Luôn có dấu $ đứng trước tên cột và tên hàng.",
        "Tự động thay đổi theo vị trí tương đối khi sao chép công thức sang ô khác.",
        "Không bao giờ thay đổi khi sao chép công thức sang ô khác."
      ],
      answer: 2, tip: "Tương đối = tự đổi khi sao chép; tuyệt đối ($) = giữ nguyên."
    },
    {
      id: "th7", num: 7, subject: "ls",
      question: "Đặc điểm nào sau đây đúng về thông tin số?",
      options: [
        "Dễ dàng được nhân bản, lan truyền nhưng khó bị xóa bỏ hoàn toàn.",
        "Chỉ lưu trữ được trên giấy và không thể chia sẻ từ xa.",
        "Rất dễ bị xóa bỏ hoàn toàn khỏi môi trường Internet.",
        "Mọi thông tin số trên mạng đều có độ tin cậy tuyệt đối như nhau."
      ],
      answer: 0, tip: "Thông tin số: dễ nhân bản/lan truyền, khó xóa hoàn toàn."
    },
    {
      id: "th8", num: 8, subject: "excel",
      question: "Khi thực hiện lọc dữ liệu (Filter) trong bảng tính, những hàng dữ liệu không thỏa mãn điều kiện lọc sẽ như thế nào?",
      options: [
        "Bị xóa vĩnh viễn khỏi bảng tính.",
        "Tự động chuyển sang một trang tính mới.",
        "Bị ẩn đi tạm thời.",
        "Được tô màu đỏ để cảnh báo."
      ],
      answer: 2, tip: "Filter chỉ ẩn tạm thời các hàng không thỏa điều kiện, không xóa."
    },
    {
      id: "th12", num: 12, subject: "ls",
      question: "Khoa chụp một bức ảnh đẹp và gửi cho An. An muốn đăng ảnh đó lên mạng xã hội của mình. Cách làm nào sau đây thể hiện đạo đức và văn hóa số?",
      options: [
        "Xin phép Khoa trước khi đăng và ghi chú rõ người chụp là Khoa.",
        "Tự ý chỉnh sửa ảnh rồi đăng lên với chú thích: “Thật tuyệt khi mình được đến nơi này”.",
        "Xóa tên Khoa trên ảnh để mọi người tưởng An là tác giả.",
        "Đăng ảnh lên và rao bán lấy tiền mà không báo cho Khoa."
      ],
      answer: 0, tip: "Tôn trọng tác giả: xin phép trước khi đăng + ghi nguồn."
    },
    {
      id: "th13", num: 13, subject: "word",
      question: "Phần mềm soạn thảo văn bản cung cấp hai kiểu danh sách dạng liệt kê nào?",
      options: [
        "Danh sách ngang và danh sách dọc.",
        "Danh sách dấu đầu dòng và danh sách có thứ tự.",
        "Danh sách chữ cái và danh sách hình ảnh.",
        "Danh sách bảng biểu và danh sách đoạn văn."
      ],
      answer: 1, tip: "Bullets (dấu đầu dòng) và Numbering (có thứ tự)."
    },
    {
      id: "th14", num: 14, subject: "ls",
      question: "Hành động nào sau đây thể hiện thiếu văn hóa, vi phạm pháp luật khi sử dụng công nghệ kĩ thuật số?",
      options: [
        "Quay phim lén trong rạp chiếu phim hoặc livestream cảnh bạo lực học đường.",
        "Xin phép bạn trước khi đăng ảnh chụp chung lên mạng xã hội.",
        "Ghi rõ tên tác giả khi trích dẫn một bài thơ trên mạng.",
        "Sử dụng ngôn ngữ lịch sự khi bình luận trên diễn đàn học tập."
      ],
      answer: 0, tip: "Quay lén vi phạm bản quyền/quyền riêng tư; livestream bạo lực trái pháp luật."
    },
    {
      id: "th15", num: 15, subject: "ls",
      question: "Công nghệ nào là nền tảng tạo nên bộ vi xử lí của máy tính thế hệ thứ tư (1974 – 1990)?",
      options: [
        "Đèn điện tử chân không.",
        "Rơ le điện cơ.",
        "Bóng bán dẫn đơn lẻ.",
        "Mạch tích hợp cỡ rất lớn (VLSI)."
      ],
      answer: 3, tip: "Thế hệ 1: đèn chân không | Thế hệ 4: VLSI (bộ vi xử lí)."
    },
    {
      id: "th16", num: 16, subject: "excel",
      question: "Trong phần mềm bảng tính, địa chỉ tuyệt đối của ô F2 được viết như thế nào?",
      options: ["$F$2", "F$2", "&F&2", "$F2"],
      answer: 0, tip: "Thêm dấu $ trước cả tên cột (F) và số hàng (2) → $F$2."
    },
    {
      id: "th17", num: 17, subject: "ls",
      question: "Vì sao việc khai thác các nguồn thông tin đáng tin cậy lại quan trọng?",
      options: [
        "Giúp mọi bài viết trên mạng đều trở thành sự thật.",
        "Giúp người dùng không cần phải sử dụng công cụ tìm kiếm nữa.",
        "Giúp đưa ra kết luận đúng, quyết định hành động đúng và giải quyết vấn đề hiệu quả.",
        "Giúp máy tính chạy nhanh hơn và không bị nhiễm virus."
      ],
      answer: 2, tip: "Thông tin tin cậy → kết luận đúng, hành động đúng, hiệu quả."
    },
    {
      id: "th18", num: 18, subject: "excel",
      question: "Tại ô C3 có công thức =A3+B3. Nếu sao chép công thức từ ô C3 sang ô D4, công thức tại ô D4 là:",
      options: ["=B3+C3", "=B4+C4", "=A4+B4", "=A3+B3"],
      answer: 1, tip: "C3 → D4 là +1 cột, +1 hàng: A3→B4 và B3→C4 → =B4+C4."
    },
    {
      id: "th19", num: 19, subject: "word",
      question: "Trong một danh sách có thứ tự (1., 2., 3.), nếu em đặt con trỏ ở cuối dòng thứ 2 rồi nhấn phím Enter, điều gì sẽ xảy ra?",
      options: [
        "Chương trình tự động tạo mục số 3. mới và đẩy các mục phía sau xuống 4., 5.,...",
        "Danh sách bị xóa bỏ toàn bộ số thứ tự.",
        "Chương trình xuống dòng bình thường và không đánh số.",
        "Con trỏ nhảy về đầu dòng thứ 1."
      ],
      answer: 0, tip: "Word tự chèn mục 3. mới và đánh lại số các mục phía sau."
    },
    {
      id: "th20", num: 20, subject: "excel",
      question: "Trong Microsoft Excel, để mở hộp thoại sắp xếp (Sort) hoặc bật nút lọc (Filter), em chọn thẻ nào?",
      options: ["Data.", "Insert.", "Home.", "View."],
      answer: 0, tip: "Sort & Filter nằm trong thẻ Data."
    },
    {
      id: "th21", num: 21, subject: "excel",
      question: "Sau khi nhập địa chỉ tương đối (ví dụ F2) vào công thức trong Excel, em nhấn phím nào để chuyển nhanh thành địa chỉ tuyệt đối ($F$2)?",
      options: ["F5.", "F4.", "F2.", "F12."],
      answer: 1, tip: "Phím tắt vàng trong Excel: F4 → $F$2."
    },
    {
      id: "th22", num: 22, subject: "excel",
      question: "Công thức tại ô C1 là =A1*B1. Khi sao chép công thức từ ô C1 sang ô C2, công thức tại ô C2 sẽ là:",
      options: ["=B2*C2", "=A2*B1", "=A1*B1", "=A2*B2"],
      answer: 3, tip: "C1 → C2 giữ nguyên cột, +1 hàng → =A2*B2."
    },
    {
      id: "th24", num: 24, subject: "ls",
      question: "Hành động nào sau đây là vi phạm pháp luật khi sử dụng công nghệ kĩ thuật số?",
      options: [
        "Tặng đĩa nhạc có bản quyền đã mua cho bạn thân.",
        "Chia sẻ bài viết hướng dẫn học tập tự viết lên blog cá nhân.",
        "Tạo poster tuyên truyền bảo vệ môi trường bằng phần mềm soạn thảo.",
        "Tải và sử dụng phần mềm bẻ khóa trên mạng."
      ],
      answer: 3, tip: "Phần mềm bẻ khóa (crack) là xâm phạm bản quyền, vi phạm pháp luật."
    },
    {
      id: "th25", num: 25, subject: "ls",
      question: "Thành phần điện tử chính của máy tính điện tử thế hệ thứ nhất (1945 – 1955) là gì?",
      options: ["Bộ vi xử lí.", "Bóng bán dẫn.", "Đèn điện tử chân không.", "Mạch tích hợp (IC)."],
      answer: 2, tip: "Thế hệ 1 (1945–1955): đèn điện tử chân không."
    },
    {
      id: "th26", num: 26, subject: "word",
      question: "Trong Microsoft Word, để tạo danh sách có thứ tự (1., 2., 3.) cho các đoạn văn bản đã chọn, em vào thẻ Home và chọn lệnh nào?",
      options: ["Align Left", "Numbering", "Sort", "Bullets"],
      answer: 1, tip: "Có thứ tự (1, 2, 3) → Numbering; dấu chấm đầu dòng → Bullets."
    },
    {
      id: "th27", num: 27, subject: "excel",
      question: "Để so sánh tỉ lệ phần trăm số học sinh yêu thích từng môn học trên tổng số học sinh cả lớp, loại biểu đồ nào trực quan nhất?",
      options: ["Biểu đồ vùng.", "Biểu đồ đoạn thẳng.", "Biểu đồ hình quạt tròn.", "Biểu đồ cột."],
      answer: 2, tip: "Tỉ lệ phần trăm (%) trên tổng thể → biểu đồ hình quạt tròn."
    },
    {
      id: "th28", num: 28, subject: "excel",
      question: "Tại ô F4 có công thức =E4*$F$2. Khi sao chép công thức này xuống ô F5, kết quả công thức tại ô F5 là:",
      options: ["=E4*$F$2", "=E5*$F$2", "=$E$5*$F$2", "=E5*$F$3"],
      answer: 1, tip: "E4 đổi thành E5; $F$2 tuyệt đối nên giữ nguyên → =E5*$F$2."
    },
    {
      id: "th29", num: 29, subject: "excel",
      question: "Trong hộp thoại Sort của Excel, để thêm một tiêu chí sắp xếp thứ hai, em nhấn vào nút lệnh nào?",
      options: ["Options...", "Copy Level", "Delete Level", "Add Level"],
      answer: 3, tip: "Thêm mức/tiêu chí sắp xếp mới → Add Level."
    },
    {
      id: "th30", num: 30, subject: "ls",
      question: "Năm 1642, nhà bác học Blaise Pascal đã sáng chế ra chiếc máy tính cơ học đầu tiên có tên là gì?",
      options: ["UNIVAC.", "ENIAC.", "Pascaline.", "Harvard Mark I."],
      answer: 2, tip: "Blaise Pascal (1642) → máy tính cơ học Pascaline."
    }
  ],
  trueFalse: [
    {
      id: "thtf4", num: 4, subject: "excel",
      title: "Câu 4 — Tạo và chỉnh sửa biểu đồ cột trong Excel",
      quote: "Khi tạo biểu đồ cột trong Excel từ vùng dữ liệu đã chọn:",
      items: [
        { k: "a", text: "Em vào thẻ Insert, chọn nhóm lệnh Charts, chọn Insert Column or Bar Chart.", ans: true, why: "Đúng thao tác chuẩn chèn biểu đồ cột trong Excel." },
        { k: "b", text: "Để thêm tiêu đề biểu đồ (Chart Title) hoặc nhãn dữ liệu (Data Labels), em nháy chọn biểu đồ rồi bấm vào nút dấu cộng (Chart Elements) ở góc trên bên phải.", ans: true, why: "Đúng — dấu (+) mở danh sách Chart Elements." }
      ]
    },
    {
      id: "thtf6", num: 6, subject: "excel",
      title: "Câu 6 — Sắp xếp tiếng Việt & Lọc dữ liệu",
      quote: "Khi sử dụng chức năng sắp xếp bảng dữ liệu tiếng Việt trong phần mềm bảng tính:",
      items: [
        { k: "a", text: "Việc sắp xếp theo thứ tự bảng chữ cái sử dụng bảng mã Unicode sẽ luôn đúng 100% với thứ tự chữ cái tiếng Việt (ví dụ chữ Đ luôn xếp sau chữ D).", ans: false, why: "Sai vì từ “luôn đúng 100%” — theo bảng mã Unicode mặc định, thứ tự chữ cái tiếng Việt (như Đ, Ă, Â, Ê, Ô, Ơ, Ư) có thể bị lệch nếu chưa thiết lập quy tắc tiếng Việt." },
        { k: "b", text: "Chức năng lọc dữ liệu (Filter) giúp chọn và chỉ hiển thị những dòng dữ liệu thỏa mãn điều kiện đặt ra.", ans: true, why: "Đúng bản chất chức năng Filter (ẩn tạm thời các dòng không thỏa mãn)." }
      ]
    },
    {
      id: "thtf9", num: 9, subject: "excel",
      title: "Câu 9 — Ý nghĩa của biểu đồ trong bảng tính",
      quote: "Về ý nghĩa của biểu đồ trong phần mềm bảng tính:",
      items: [
        { k: "a", text: "Mọi bảng dữ liệu đều chỉ nên dùng duy nhất một loại biểu đồ là biểu đồ cột.", ans: false, why: "Sai — tùy mục đích mà chọn đoạn thẳng (xu hướng), cột (so sánh), quạt tròn (tỉ lệ %)." },
        { k: "b", text: "Biểu đồ giúp minh họa dữ liệu một cách trực quan, dễ so sánh và nhận định xu hướng thay đổi của dữ liệu.", ans: true, why: "Đúng ý nghĩa chính của biểu đồ." }
      ]
    },
    {
      id: "thtf10", num: 10, subject: "excel",
      title: "Câu 10 — Sắp xếp theo nhiều tiêu chí",
      quote: "Bạn An có bảng dữ liệu khảo sát học sinh lớp 8A gồm các cột: TT, Họ đệm, Tên, Tổ, Nội dung. Trong lớp có hai bạn cùng tên là Trang (Ngô Hà Trang và Đặng Mai Trang).",
      items: [
        { k: "a", text: "Để xếp đúng thứ tự bảng chữ cái cho cả hai bạn trùng tên, An cần dùng Add Level để thêm tiêu chí sắp xếp thứ hai là cột Họ đệm.", ans: true, why: "Đúng — tiêu chí 1 là Tên, bấm Add Level thêm tiêu chí 2 là Họ đệm." },
        { k: "b", text: "Nếu chỉ sắp xếp tăng dần theo cột Tên, hai bạn cùng tên Trang chắc chắn sẽ tự động xếp đúng thứ tự chữ cái của Họ đệm.", ans: false, why: "Sai — Excel không tự sắp xếp theo cột Họ đệm nếu không thêm tiêu chí thứ hai." }
      ]
    },
    {
      id: "thtf11", num: 11, subject: "ls",
      title: "Câu 11 — Đánh giá độ tin cậy của nguồn thông tin",
      quote: "Khi tìm kiếm thông tin về “Quy hoạch phát triển năng lượng tái tạo ở Việt Nam” trên Internet, bạn Minh tìm thấy hai trang web: trang A có tên miền .gov.vn (của Bộ Công Thương) và trang B là một blog cá nhân không ghi rõ tác giả.",
      items: [
        { k: "a", text: "Mọi bài viết trên blog cá nhân đều có độ tin cậy cao vì tác giả viết dựa trên trải nghiệm thực tế.", ans: false, why: "Sai — blog cá nhân không rõ tác giả/kiểm chứng có thể thiếu chính xác hoặc chủ quan." },
        { k: "b", text: "Thông tin trên trang web có tên miền .gov.vn đáng tin cậy hơn vì đây là trang thông tin của cơ quan chính phủ.", ans: true, why: "Đúng — tên miền .gov.vn thuộc cơ quan nhà nước chính thống." }
      ]
    },
    {
      id: "thtf23", num: 23, subject: "ls",
      title: "Câu 23 — Quảng cáo thiếu kiểm chứng trên mạng",
      quote: "Khi xem một quảng cáo trên mạng: “Thuốc gia truyền cam kết chữa khỏi 100% bệnh cận thị chỉ sau 7 ngày, không cần phẫu thuật”.",
      items: [
        { k: "a", text: "Nếu tin vào quảng cáo thiếu kiểm chứng này, người tiêu dùng có thể vừa mất tiền lãng phí vừa ảnh hưởng xấu đến sức khỏe.", ans: true, why: "Đúng — tiềm ẩn rủi ro tài chính và sức khỏe." },
        { k: "b", text: "Đây là thông tin có độ tin cậy thấp vì nhà sản xuất có thể phóng đại lợi ích sản phẩm và không có chứng cứ khoa học đi kèm.", ans: true, why: "Đúng — quảng cáo thổi phồng “chữa khỏi 100% sau 7 ngày” không có bằng chứng khoa học." }
      ]
    }
  ],
  essays: [
    {
      id: "the31", num: 31, pts: "Tự luận", subject: "excel",
      question: "Một công ti phần mềm quy định tiền thưởng cho nhân viên bán hàng bằng Doanh số × Tỉ lệ thưởng. Trong bảng tính, cột D là Doanh số (từ D4 đến D10), tỉ lệ thưởng 10% được lưu cố định tại ô E2. Em hãy viết công thức tại ô E4 để tính tiền thưởng cho nhân viên đầu tiên sao cho có thể sao chép xuống đến ô E10, và giải thích ngắn gọn vì sao phải dùng địa chỉ tuyệt đối cho E2.",
      mnemonic: "=D4*$E$2 → cố định ô tỉ lệ thưởng 10%",
      bullets: [
        "Công thức tại E4: {{=D4*$E$2}}.",
        "Giải thích: Phải dùng {{địa chỉ tuyệt đối $E$2}} để khi sao chép công thức xuống các hàng dưới, địa chỉ ô chứa {{tỉ lệ thưởng 10% không bị thay đổi}}."
      ],
      shortPlain: "Công thức tại E4: =D4*$E$2.\nGiải thích: Dùng địa chỉ tuyệt đối $E$2 để khi sao chép xuống các hàng dưới, ô chứa tỉ lệ thưởng 10% không bị thay đổi."
    },
    {
      id: "the32", num: 32, pts: "Tự luận", subject: "excel",
      question: "Em hãy nêu một tình huống thực tế cần sử dụng chức năng sắp xếp dữ liệu theo 2 tiêu chí và trình bày tóm tắt các bước thực hiện sắp xếp giảm dần theo 2 tiêu chí đó trong hộp thoại Sort.",
      mnemonic: "Data → Sort → Sort by (Largest to Smallest) → Add Level → Then by → OK",
      bullets: [
        "Tình huống: Xếp hạng học sinh theo {{điểm Tổng kết giảm dần}}, nếu bằng nhau xếp theo {{điểm Toán giảm dần}}.",
        "Bước 1: Chọn vùng dữ liệu → {{Data}} → {{Sort}}.",
        "Bước 2: Chọn tiêu chí 1 ({{Sort by}}) là cột Tổng kết, Order chọn {{Largest to Smallest}}.",
        "Bước 3: Nhấn {{Add Level}} → Chọn tiêu chí 2 ({{Then by}}) là cột Toán, Order chọn {{Largest to Smallest}} → {{OK}}."
      ],
      shortPlain: "Tình huống: Xếp theo Tổng kết giảm dần, trùng thì theo Toán giảm dần.\nCác bước: Chọn vùng → Data → Sort → Sort by (Tổng kết, Largest to Smallest) → Add Level → Then by (Toán, Largest to Smallest) → OK."
    },
    {
      id: "the33", num: 33, pts: "Tự luận", subject: "word",
      question: "Khi làm tờ rơi quảng cáo CLB Tiếng Anh bằng phần mềm soạn thảo văn bản, em muốn chèn một hình mũi tên cong để chỉ vào thời gian sinh hoạt và tô màu vàng cho mũi tên đó. Em hãy nêu các bước thực hiện thao tác vẽ hình đồ họa và đổi màu nền cho hình đó.",
      mnemonic: "Vẽ: Insert → Shapes → Block Arrows | Màu: Format → Shape Fill → Vàng",
      bullets: [
        "Vẽ hình: {{Insert}} → {{Shapes}} → Chọn mẫu mũi tên trong nhóm {{Block Arrows}} → Kéo thả chuột để vẽ.",
        "Đổi màu: Chọn hình → {{Format}} → {{Shape Fill}} → Chọn {{màu vàng}}."
      ],
      shortPlain: "Vẽ hình: Insert → Shapes → nhóm Block Arrows → kéo thả vẽ.\nĐổi màu: Chọn hình → Format → Shape Fill → màu vàng."
    },
    {
      id: "the34", num: 34, pts: "Tự luận", subject: "excel",
      question: "Bạn Nam lập bảng tính chi tiêu mua đồ dùng học tập: cột C là Đơn giá, cột D là Số lượng, ô E2 lưu thuế VAT là 8%. Viết công thức tại ô E5 để tính Tiền thuế VAT (= Đơn giá × Số lượng × Thuế VAT) sao cho khi sao chép công thức xuống các hàng dưới vẫn đúng.",
      mnemonic: "Đơn giá × Số lượng × VAT cố định → =C5*D5*$E$2",
      bullets: [
        "Công thức tại E5: {{=C5*D5*$E$2}}."
      ],
      shortPlain: "Công thức tại E5: =C5*D5*$E$2 (dùng $E$2 để cố định ô thuế VAT 8%)."
    },
    {
      id: "the35", num: 35, pts: "Tự luận", subject: "excel",
      question: "Trong bảng thống kê thời gian sử dụng thiết bị số của các lớp khối 8 (cột Lớp, cột Từ 3-4 giờ), em muốn lọc ra các lớp có số học sinh sử dụng thiết bị số từ 3-4 giờ lớn hơn hoặc bằng 10 học sinh. Em hãy nêu cách sử dụng tùy chọn Number Filters để thực hiện yêu cầu này.",
      mnemonic: "Data → Filter → cột Từ 3-4 giờ → Number Filters → Greater Than Or Equal To… → 10 → OK",
      bullets: [
        "Bước 1: Chọn vùng dữ liệu → {{Data}} → {{Filter}}.",
        "Bước 2: Nháy nút lọc ở cột {{Từ 3-4 giờ}} → Chọn {{Number Filters}}.",
        "Bước 3: Chọn {{Greater Than Or Equal To...}} → Nhập {{10}} → {{OK}}."
      ],
      shortPlain: "Chọn vùng dữ liệu → Data → Filter → nút lọc cột Từ 3-4 giờ → Number Filters → Greater Than Or Equal To... → nhập 10 → OK."
    },
    {
      id: "the36", num: 36, pts: "Tự luận", subject: "word",
      question: "Em hãy trình bày cách kết hợp danh sách có thứ tự và danh sách dấu đầu dòng để soạn thảo bản kế hoạch hoạt động của nhóm (gồm 2 mục lớn: 1) Chuẩn bị, 2) Thực hiện; dưới mỗi mục lớn có 2 công việc nhỏ đánh dấu đầu dòng). Việc sử dụng danh sách liệt kê này mang lại lợi ích gì cho văn bản?",
      mnemonic: "Mục lớn: Numbering | Mục nhỏ: Bullets + Tab / Increase Indent | Lợi ích: Rõ ràng, khoa học, thẩm mĩ",
      bullets: [
        "Cách làm: Nhập các mục lớn chọn {{Home}} → {{Numbering}}; các công việc nhỏ bên dưới chọn {{Home}} → {{Bullets}} (tăng thụt lề bằng phím {{Tab}} hoặc {{Increase Indent}}).",
        "Lợi ích: Giúp văn bản {{rõ ràng, khoa học, dễ theo dõi}} và có {{tính thẩm mĩ cao}}."
      ],
      shortPlain: "Cách làm: Mục lớn → Home → Numbering; công việc nhỏ → Home → Bullets (thụt lề bằng Tab hoặc Increase Indent).\nLợi ích: Văn bản rõ ràng, khoa học, dễ theo dõi, tính thẩm mĩ cao."
    }
  ]
});
