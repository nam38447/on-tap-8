window.registerSubject({
  id: "gdcd-8",
  title: "GDCD 8",
  term: "Cuối kì 1",
  icon: "⚖️",
  accent: "#ca8a04",
  description: "Đề cương ôn thi HK1: 54 câu trắc nghiệm + 5 bài tự luận tình huống (Truyền thống, Đa dạng văn hóa, Cần cù – sáng tạo, Lẽ phải, Môi trường, Mục tiêu cá nhân).",
  notice: "<strong>Ghi chú nhỏ:</strong> Trên trang 3 tờ đề gốc (ngay dưới Câu 28) bị in thừa 4 đáp án lẻ về tài nguyên thiên nhiên nhưng thiếu câu hỏi gốc nên không đưa vào trắc nghiệm. Đã cập nhật đủ <strong>54 câu trắc nghiệm + 5 câu tự luận tình huống</strong>.",
  tags: {
    tt:   { label: "Truyền thống & VH", fg: "#9a3412", bg: "#ffedd5", darkFg: "#fdba74", darkBg: "#431407" },
    lc:   { label: "Cần cù & ST",       fg: "#6d28d9", bg: "#ede9fe", darkFg: "#c4b5fd", darkBg: "#2e1065" },
    lp:   { label: "Bảo vệ lẽ phải",    fg: "#1d4ed8", bg: "#dbeafe", darkFg: "#93c5fd", darkBg: "#1e3a5f" },
    mt:   { label: "Môi trường & TN",   fg: "#047857", bg: "#d1fae5", darkFg: "#6ee7b7", darkBg: "#064e3b" },
    mtcn: { label: "Mục tiêu cá nhân",  fg: "#b45309", bg: "#fef3c7", darkFg: "#fcd34d", darkBg: "#451a03" }
  },
  clusters: [
    {
      subject: "tt",
      title: "Truyền thống dân tộc & Đa dạng văn hóa (Câu 1 – 16)",
      items: [
        "Truyền thống dân tộc: những giá trị tốt đẹp hình thành và lưu truyền qua nhiều thế hệ (vd: 27/7 = uống nước nhớ nguồn; Tết = hiếu thảo; giúp bạn khó khăn = tương thân tương ái).",
        "Bảo vệ truyền thống: trân trọng dân ca, nhắc bạn bỏ rác đúng nơi ở di tích, không chen lấn/xả rác tại lễ hội.",
        "Đa dạng văn hóa: giúp thế giới hòa bình, hợp tác, phát triển; học hỏi làm phong phú văn hóa dân tộc. KHÔNG chế giễu trang phục/phong tục hay cho rằng chỉ văn hóa mình tốt."
      ]
    },
    {
      subject: "lc",
      title: "Cần cù, Sáng tạo trong lao động (Câu 17 – 20)",
      items: [
        "Sáng tạo: tìm nhiều cách giải toán, làm đồ dùng học tập từ vật liệu tái chế.",
        "Cần cù: kiên trì tự tìm cách giải bài khó — KHÔNG ỷ lại, chơi điện thoại chờ bạn làm giúp."
      ]
    },
    {
      subject: "lp",
      title: "Bảo vệ lẽ phải (Câu 21 – 28, Tự luận 1 – 2)",
      items: [
        "Khái niệm: tôn trọng, ủng hộ, tuân theo và bảo vệ những điều đúng đắn.",
        "Ý nghĩa: nhận được sự tin tưởng, tôn trọng; hạn chế sai trái, bất công.",
        "Hành động đúng: tố giác hàng giả, khuyên bạn gian lận nhận lỗi, nói rõ sự thật bảo vệ bạn bị đổ lỗi oan (không im lặng/hùa theo)."
      ]
    },
    {
      subject: "mt",
      title: "Bảo vệ môi trường & Tài nguyên thiên nhiên (Câu 29 – 38, Tự luận 3 & 5)",
      items: [
        "Khai thác quá mức → tài nguyên cạn kiệt, môi trường suy thoái. Bảo vệ hôm nay = giữ gìn cho thế hệ mai sau.",
        "Trách nhiệm của MỌI NGƯỜI vì ảnh hưởng trực tiếp đến cuộc sống tất cả.",
        "Việc làm đúng: bỏ rác đúng nơi, phân loại rác, trồng cây, báo vòi nước rò rỉ, báo cơ quan chức năng khi thấy kích điện bắt cá, hạn chế túi ni-lông."
      ]
    },
    {
      subject: "mtcn",
      title: "Xác định mục tiêu cá nhân (Câu 39 – 54, Tự luận 4)",
      items: [
        "Mục tiêu cá nhân: điều mong muốn đạt được trong thời gian nhất định để phấn đấu thực hiện.",
        "Chọn mục tiêu: CỤ THỂ, PHÙ HỢP năng lực/điều kiện thực tế và CÓ THỜI HẠN.",
        "Thực hiện: lập kế hoạch cụ thể, hành động kiên trì, thường xuyên đánh giá và điều chỉnh kế hoạch khi chưa phù hợp."
      ]
    }
  ],
  mcq: [
    // ===== TRUYỀN THỐNG & ĐA DẠNG VĂN HÓA (1–16) =====
    {
      id: "gd1", num: 1, subject: "tt", topic: "Truyền thống dân tộc",
      question: "Vào ngày 27/7, gia đình Nam đến thăm viếng nghĩa trang liệt sĩ để tưởng nhớ những người đã hi sinh vì Tổ quốc. Đây là biểu hiện của truyền thống nào?",
      options: ["Hiếu học.", "Cần cù lao động.", "Uống nước nhớ nguồn.", "Tôn trọng sự khác biệt."],
      answer: 2, tip: "Tưởng nhớ công lao người đi trước (ngày Thương binh – Liệt sĩ 27/7) = Uống nước nhớ nguồn."
    },
    {
      id: "gd2", num: 2, subject: "tt", topic: "Truyền thống dân tộc",
      question: "Vào dịp Tết Nguyên đán, gia đình Lan thường sum họp, chúc Tết ông bà, cha mẹ. Đây là biểu hiện của truyền thống nào?",
      options: ["Tôn sư trọng đạo.", "Hiếu thảo với ông bà, cha mẹ.", "Lao động cần cù.", "Đoàn kết quốc tế."],
      answer: 1, tip: "Kính trọng, chúc Tết ông bà, cha mẹ = Hiếu thảo."
    },
    {
      id: "gd3", num: 3, subject: "tt", topic: "Truyền thống dân tộc",
      question: "Trong buổi sinh hoạt lớp, cô giáo yêu cầu học sinh tìm hiểu về truyền thống dân tộc Việt Nam. Theo em, truyền thống dân tộc Việt Nam là gì?",
      options: [
        "Những thói quen mới xuất hiện trong cuộc sống.",
        "Những giá trị tốt đẹp được hình thành và lưu truyền từ thế hệ này sang thế hệ khác.",
        "Những phong tục chỉ có ở gia đình.",
        "Những hoạt động vui chơi của giới trẻ."
      ],
      answer: 1, tip: "Từ khóa: giá trị tốt đẹp + lưu truyền từ thế hệ này sang thế hệ khác."
    },
    {
      id: "gd4", num: 4, subject: "tt", topic: "Truyền thống dân tộc",
      question: "Khi tìm hiểu về truyền thống dân tộc, Lan biết rằng lòng yêu nước đã được các thế hệ người Việt Nam gìn giữ và phát huy. Điều này thể hiện đặc điểm nào của truyền thống dân tộc?",
      options: [
        "Được hình thành trong thời gian ngắn.",
        "Chỉ tồn tại trong một thế hệ.",
        "Được lưu truyền qua nhiều thế hệ.",
        "Chỉ xuất hiện trong thời chiến."
      ],
      answer: 2, tip: "Đặc điểm cốt lõi: lưu truyền qua nhiều thế hệ."
    },
    {
      id: "gd5", num: 5, subject: "tt", topic: "Truyền thống dân tộc",
      question: "Nam cho rằng các làn điệu dân ca Việt Nam không còn phù hợp với giới trẻ nên không muốn tìm hiểu. Em nhận xét thế nào về việc làm của Nam?",
      options: [
        "Thể hiện lòng tự hào dân tộc.",
        "Chưa biết trân trọng và tự hào về truyền thống dân tộc.",
        "Thể hiện sự trân trọng văn hóa.",
        "Góp phần phát huy văn hóa dân tộc."
      ],
      answer: 1, tip: "Quay lưng với dân ca = chưa biết trân trọng, tự hào truyền thống."
    },
    {
      id: "gd6", num: 6, subject: "tt", topic: "Truyền thống dân tộc",
      question: "Khi tham gia lễ hội truyền thống ở địa phương, một số bạn có hành vi chen lấn, xả rác. Em đánh giá thế nào về hành vi đó?",
      options: [
        "Thể hiện ý thức văn minh, lịch sự.",
        "Góp phần giữ gìn truyền thống.",
        "Thể hiện sự tự hào dân tộc.",
        "Thiếu tôn trọng và làm ảnh hưởng đến nét đẹp truyền thống."
      ],
      answer: 3, tip: "Chen lấn, xả rác làm xấu hình ảnh lễ hội truyền thống."
    },
    {
      id: "gd7", num: 7, subject: "tt", topic: "Truyền thống dân tộc",
      question: "Khi tham quan di tích lịch sử, em thấy một số bạn xả rác. Em sẽ làm gì?",
      options: [
        "Nhắc các bạn bỏ rác đúng nơi quy định.",
        "Cùng các bạn xả rác.",
        "Bỏ đi và không quan tâm.",
        "Chụp ảnh đăng lên mạng."
      ],
      answer: 0, tip: "Nhẹ nhàng nhắc nhở bạn giữ gìn vệ sinh nơi di tích."
    },
    {
      id: "gd8", num: 8, subject: "tt", topic: "Truyền thống dân tộc",
      question: "Khi thấy một người bạn có hoàn cảnh khó khăn, em sẽ làm gì để phát huy truyền thống tương thân tương ái?",
      options: [
        "Tránh tiếp xúc với bạn.",
        "Chia sẻ, động viên và giúp đỡ bạn phù hợp với khả năng.",
        "Chế giễu hoàn cảnh của bạn.",
        "Chờ người khác giúp đỡ."
      ],
      answer: 1, tip: "Tương thân tương ái = chia sẻ, động viên, giúp đỡ vừa sức."
    },
    {
      id: "gd9", num: 9, subject: "tt", topic: "Đa dạng văn hóa",
      question: "Tôn trọng sự đa dạng của các dân tộc và các nền văn hóa trên thế giới có ý nghĩa gì?",
      options: [
        "Góp phần xây dựng thế giới hòa bình, hợp tác và phát triển.",
        "Làm gia tăng mâu thuẫn giữa các quốc gia.",
        "Làm mất đi bản sắc văn hóa của mỗi dân tộc.",
        "Khuyến khích phân biệt đối xử."
      ],
      answer: 0, tip: "Từ khóa: hòa bình, hợp tác và phát triển."
    },
    {
      id: "gd10", num: 10, subject: "tt", topic: "Đa dạng văn hóa",
      question: "Khi tìm hiểu về lễ hội truyền thống của một quốc gia khác, Hoa nhận thấy mỗi dân tộc đều có nét văn hóa riêng. Điều này giúp Hoa:",
      options: [
        "Cho rằng văn hóa nước mình là duy nhất.",
        "Từ chối giao lưu với người nước ngoài.",
        "Hiểu và trân trọng sự phong phú của các nền văn hóa.",
        "Có thái độ coi thường văn hóa khác."
      ],
      answer: 2, tip: "Nhận ra nét riêng → hiểu và trân trọng sự phong phú văn hóa."
    },
    {
      id: "gd11", num: 11, subject: "tt", topic: "Đa dạng văn hóa",
      question: "Việc tôn trọng sự đa dạng văn hóa trên thế giới giúp mỗi dân tộc:",
      options: [
        "Từ bỏ hoàn toàn bản sắc văn hóa của mình.",
        "Học hỏi những giá trị tốt đẹp và làm phong phú văn hóa dân tộc.",
        "Chỉ tiếp nhận văn hóa của các nước phát triển.",
        "Không cần giữ gìn truyền thống của dân tộc mình."
      ],
      answer: 1, tip: "Học hỏi tinh hoa, làm phong phú văn hóa (không đánh mất bản sắc)."
    },
    {
      id: "gd12", num: 12, subject: "tt", topic: "Đa dạng văn hóa",
      question: "Trong buổi giao lưu quốc tế, Lan tìm hiểu về trang phục truyền thống của các nước. Việc làm này có ý nghĩa gì?",
      options: [
        "Giúp hiểu biết thêm về các nền văn hóa khác nhau.",
        "Làm mất bản sắc văn hóa dân tộc.",
        "Tạo sự phân biệt giữa các dân tộc.",
        "Làm giảm tình đoàn kết quốc tế."
      ],
      answer: 0, tip: "Tìm hiểu trang phục → mở rộng hiểu biết về các nền văn hóa."
    },
    {
      id: "gd13", num: 13, subject: "tt", topic: "Đa dạng văn hóa",
      question: "Việc làm nào thể hiện tôn trọng sự đa dạng văn hóa?",
      options: [
        "Tìm hiểu phong tục của các dân tộc khác.",
        "Chê bai trang phục dân tộc khác.",
        "Coi thường tiếng nói nước ngoài.",
        "Phủ nhận phong tục khác biệt."
      ],
      answer: 0, tip: "Chủ động tìm hiểu phong tục là tôn trọng đa dạng văn hóa."
    },
    {
      id: "gd14", num: 14, subject: "tt", topic: "Đa dạng văn hóa",
      question: "Hành vi nào thể hiện thiếu tôn trọng văn hóa dân tộc khác?",
      options: [
        "Tìm hiểu lễ hội truyền thống.",
        "Chế giễu trang phục dân tộc khác.",
        "Học hỏi ngôn ngữ nước ngoài.",
        "Tôn trọng phong tục tập quán."
      ],
      answer: 1, tip: "Chế giễu trang phục là hành vi thiếu tôn trọng."
    },
    {
      id: "gd15", num: 15, subject: "tt", topic: "Đa dạng văn hóa",
      question: "Trong buổi thảo luận, Minh cho rằng chỉ có văn hóa nước mình là tốt đẹp, còn văn hóa các nước khác đều lạc hậu. Em đánh giá thế nào về ý kiến của Minh?",
      options: [
        "Ý kiến đúng vì cần đề cao văn hóa dân tộc.",
        "Ý kiến đúng vì mỗi nước có văn hóa riêng.",
        "Ý kiến chưa đúng vì cần tôn trọng các nền văn hóa khác nhau.",
        "Ý kiến đúng vì không cần tìm hiểu văn hóa nước ngoài."
      ],
      answer: 2, tip: "Mỗi nền văn hóa đều có giá trị riêng cần được tôn trọng."
    },
    {
      id: "gd16", num: 16, subject: "tt", topic: "Đa dạng văn hóa",
      question: "Thấy một số bạn đăng hình ảnh chế giễu trang phục truyền thống của một dân tộc trên mạng xã hội, em sẽ nhận xét thế nào?",
      options: [
        "Đây là cách thể hiện sự hài hước bình thường.",
        "Đây là việc làm đáng khuyến khích.",
        "Đây là hành vi thiếu tôn trọng sự đa dạng văn hóa.",
        "Đây là cách thể hiện sự hiểu biết về văn hóa."
      ],
      answer: 2, tip: "Chế giễu trên MXH vẫn là thiếu tôn trọng đa dạng văn hóa."
    },

    // ===== CẦN CÙ & SÁNG TẠO (17–20) =====
    {
      id: "gd17", num: 17, subject: "lc", topic: "Cần cù & Sáng tạo",
      question: "Trong giờ học, Mai luôn tìm nhiều cách khác nhau để giải một bài toán và lựa chọn cách giải phù hợp nhất. Việc làm của Mai thể hiện điều gì?",
      options: ["Học tập thụ động.", "Sáng tạo trong học tập.", "Lười suy nghĩ.", "Phụ thuộc vào bạn bè."],
      answer: 1, tip: "Tìm nhiều cách giải mới, chọn cách tối ưu = Sáng tạo."
    },
    {
      id: "gd18", num: 18, subject: "lc", topic: "Cần cù & Sáng tạo",
      question: "Trong khi các bạn đang tích cực hoàn thành nhiệm vụ được giao, Tuấn lại chơi điện thoại và chờ các bạn làm xong. Em nhận xét thế nào về hành vi của Tuấn?",
      options: [
        "Thể hiện sự cần cù, sáng tạo.",
        "Thể hiện tinh thần hợp tác.",
        "Thể hiện sự chủ động trong công việc.",
        "Thiếu cần cù, thiếu trách nhiệm với công việc chung."
      ],
      answer: 3, tip: "Ỷ lại vào nhóm, chơi điện thoại = thiếu cần cù, thiếu trách nhiệm."
    },
    {
      id: "gd19", num: 19, subject: "lc", topic: "Cần cù & Sáng tạo",
      question: "Khi làm đồ dùng học tập từ vật liệu đã qua sử dụng, em đã thể hiện:",
      options: ["Sự lười biếng.", "Tính ỷ lại.", "Thiếu trách nhiệm.", "Sự cần cù, sáng tạo."],
      answer: 3, tip: "Tự tay tái chế thành đồ dùng hữu ích = cần cù, sáng tạo."
    },
    {
      id: "gd20", num: 20, subject: "lc", topic: "Cần cù & Sáng tạo",
      question: "Khi gặp bài tập khó, em nên làm gì?",
      options: ["Bỏ qua bài tập.", "Kiên trì tìm cách giải.", "Chép bài của bạn.", "Không làm bài."],
      answer: 1, tip: "Cần cù = kiên trì tìm cách giải (không chép bài/bỏ cuộc)."
    },

    // ===== BẢO VỆ LẼ PHẢI (21–28) =====
    {
      id: "gd21", num: 21, subject: "lp", topic: "Bảo vệ lẽ phải",
      question: "Bảo vệ lẽ phải là gì?",
      options: [
        "Tôn trọng, ủng hộ, tuân theo và bảo vệ những điều đúng đắn.",
        "Bảo vệ ý kiến của bản thân trong mọi trường hợp.",
        "Đồng tình với những việc làm có lợi cho mình.",
        "Chấp nhận mọi ý kiến của người khác."
      ],
      answer: 0, tip: "Tôn trọng + ủng hộ + tuân theo + bảo vệ điều đúng đắn."
    },
    {
      id: "gd22", num: 22, subject: "lp", topic: "Bảo vệ lẽ phải",
      question: "Nội dung nào sau đây thể hiện đúng khái niệm bảo vệ lẽ phải?",
      options: [
        "Bênh vực người thân dù họ làm sai.",
        "Tôn trọng và bảo vệ những điều đúng đắn.",
        "Làm theo số đông trong mọi tình huống.",
        "Im lặng trước những việc làm sai trái."
      ],
      answer: 1, tip: "Không bênh mù quáng, không chạy theo số đông — luôn chọn điều đúng."
    },
    {
      id: "gd23", num: 23, subject: "lp", topic: "Bảo vệ lẽ phải",
      question: "Người biết bảo vệ lẽ phải thường nhận được điều gì?",
      options: [
        "Sự sợ hãi của mọi người.",
        "Sự xa lánh của tập thể.",
        "Sự tin tưởng, tôn trọng của mọi người.",
        "Sự ưu tiên trong mọi công việc."
      ],
      answer: 2, tip: "Người bảo vệ lẽ phải được tin tưởng, tôn trọng."
    },
    {
      id: "gd24", num: 24, subject: "lp", topic: "Bảo vệ lẽ phải",
      question: "Việc bảo vệ lẽ phải góp phần hạn chế điều gì trong xã hội?",
      options: [
        "Những hành vi sai trái, bất công.",
        "Những hành động giúp đỡ người khác.",
        "Những việc làm có ích cho cộng đồng.",
        "Những ý kiến đóng góp tích cực."
      ],
      answer: 0, tip: "Đẩy lùi cái sai, cái bất công."
    },
    {
      id: "gd25", num: 25, subject: "lp", topic: "Bảo vệ lẽ phải",
      question: "Phát hiện cửa hàng bán hàng giả, chị Hoa chủ động phản ánh với cơ quan chức năng. Việc làm của chị Hoa thể hiện:",
      options: [
        "Biết bảo vệ lẽ phải vì đấu tranh với hành vi sai trái.",
        "Chưa biết bảo vệ lẽ phải vì can thiệp việc người khác.",
        "Thiếu tôn trọng người kinh doanh.",
        "Gây ảnh hưởng đến cộng đồng."
      ],
      answer: 0, tip: "Báo cơ quan chức năng khi thấy hàng giả là dũng cảm đấu tranh với cái sai."
    },
    {
      id: "gd26", num: 26, subject: "lp", topic: "Bảo vệ lẽ phải",
      question: "Khi chứng kiến một người bị đối xử bất công, Bình làm ngơ vì sợ liên lụy. Em nhận xét thế nào về hành vi của Bình?",
      options: [
        "Biết bảo vệ lẽ phải vì tránh mâu thuẫn.",
        "Có trách nhiệm với bản thân.",
        "Chưa biết bảo vệ lẽ phải vì thiếu tinh thần đấu tranh bảo vệ điều đúng.",
        "Biết bảo vệ lẽ phải vì không can thiệp chuyện người khác."
      ],
      answer: 2, tip: "Làm ngơ vì sợ liên lụy = thiếu tinh thần bảo vệ lẽ phải."
    },
    {
      id: "gd27", num: 27, subject: "lp", topic: "Bảo vệ lẽ phải",
      question: "Bạn thân của em có hành vi gian lận trong giờ kiểm tra và nhờ em che giấu. Em sẽ làm gì?",
      options: [
        "Đồng ý giúp bạn vì là bạn thân.",
        "Im lặng để giữ tình bạn.",
        "Khuyên bạn nhận lỗi và không tái phạm.",
        "Tìm cách giúp bạn gian lận tốt hơn."
      ],
      answer: 2, tip: "Giúp bạn đúng cách = khuyên bạn nhận lỗi và sửa sai."
    },
    {
      id: "gd28", num: 28, subject: "lp", topic: "Bảo vệ lẽ phải",
      question: "Trong lớp, một bạn bị các bạn khác đổ lỗi oan. Em biết rõ sự thật, em sẽ làm gì?",
      options: [
        "Im lặng để tránh phiền phức.",
        "Hùa theo các bạn để không bị cô lập.",
        "Nói rõ sự thật và bảo vệ bạn bằng những bằng chứng mình biết.",
        "Tránh xa bạn bị đổ lỗi."
      ],
      answer: 2, tip: "Nói rõ sự thật kèm bằng chứng để minh oan cho bạn."
    },

    // ===== BẢO VỆ MÔI TRƯỜNG & TÀI NGUYÊN THIÊN NHIÊN (29–38) =====
    {
      id: "gd29", num: 29, subject: "mt", topic: "Môi trường & TN",
      question: "Việc khai thác tài nguyên thiên nhiên quá mức có thể dẫn đến hậu quả nào?",
      options: [
        "Tài nguyên ngày càng phong phú.",
        "Môi trường ngày càng trong lành.",
        "Hệ sinh thái ngày càng cân bằng.",
        "Tài nguyên bị cạn kiệt, môi trường bị suy thoái."
      ],
      answer: 3, tip: "Khai thác quá mức → cạn kiệt tài nguyên, suy thoái môi trường."
    },
    {
      id: "gd30", num: 30, subject: "mt", topic: "Môi trường & TN",
      question: "Bảo vệ môi trường và tài nguyên thiên nhiên có ý nghĩa gì đối với thế hệ tương lai?",
      options: [
        "Làm giảm chất lượng cuộc sống.",
        "Đảm bảo nguồn tài nguyên và môi trường sống tốt đẹp.",
        "Làm tăng nguy cơ thiên tai.",
        "Hạn chế sự phát triển kinh tế."
      ],
      answer: 1, tip: "Đảm bảo tài nguyên + môi trường sống tốt cho thế hệ sau."
    },
    {
      id: "gd31", num: 31, subject: "mt", topic: "Môi trường & TN",
      question: "Bảo vệ tài nguyên thiên nhiên hôm nay có ý nghĩa như thế nào đối với thế hệ mai sau?",
      options: [
        "Giúp thế hệ mai sau khai thác tài nguyên tùy ý.",
        "Không có ảnh hưởng đến cuộc sống tương lai.",
        "Góp phần giữ gìn nguồn tài nguyên phục vụ cuộc sống của các thế hệ sau.",
        "Làm cho tài nguyên thiên nhiên nhanh chóng cạn kiệt."
      ],
      answer: 2, tip: "Giữ gìn nguồn tài nguyên phục vụ các thế hệ sau."
    },
    {
      id: "gd32", num: 32, subject: "mt", topic: "Môi trường & TN",
      question: "Vì sao bảo vệ môi trường và tài nguyên thiên nhiên là trách nhiệm của mọi người?",
      options: [
        "Vì chỉ cơ quan nhà nước mới có trách nhiệm bảo vệ môi trường.",
        "Vì chỉ những người làm nghề khai thác tài nguyên mới cần bảo vệ môi trường.",
        "Vì bảo vệ môi trường chỉ mang lại lợi ích cho một số cá nhân.",
        "Vì môi trường và tài nguyên thiên nhiên có ảnh hưởng trực tiếp đến cuộc sống của tất cả mọi người."
      ],
      answer: 3, tip: "Môi trường ảnh hưởng trực tiếp đến cuộc sống của TẤT CẢ mọi người."
    },
    {
      id: "gd33", num: 33, subject: "mt", topic: "Môi trường & TN",
      question: "Bạn Nam nhắc nhở bạn bè để rác đúng nơi quy định. Hành vi của Nam là:",
      options: [
        "Đúng, vì góp phần bảo vệ môi trường.",
        "Sai, vì không phải trách nhiệm của Nam.",
        "Sai, vì làm ảnh hưởng người khác.",
        "Không cần thiết."
      ],
      answer: 0, tip: "Nhắc bỏ rác đúng nơi = hành vi đúng bảo vệ môi trường."
    },
    {
      id: "gd34", num: 34, subject: "mt", topic: "Môi trường & TN",
      question: "Học sinh tham gia trồng cây xanh ở trường là hành vi:",
      options: [
        "Đúng, góp phần bảo vệ môi trường.",
        "Sai, vì mất thời gian học tập.",
        "Không có ý nghĩa.",
        "Chỉ là hoạt động hình thức."
      ],
      answer: 0, tip: "Trồng cây xanh góp phần làm sạch không khí, bảo vệ môi trường."
    },
    {
      id: "gd35", num: 35, subject: "mt", topic: "Môi trường & TN",
      question: "Khi thấy vòi nước ở trường bị rò rỉ, em nên làm gì?",
      options: [
        "Để nước chảy tự do.",
        "Báo thầy cô hoặc người có trách nhiệm sửa chữa.",
        "Không quan tâm.",
        "Mở vòi nước lớn hơn."
      ],
      answer: 1, tip: "Tiết kiệm tài nguyên nước → báo sửa chữa kịp thời."
    },
    {
      id: "gd36", num: 36, subject: "mt", topic: "Môi trường & TN",
      question: "Nếu phát hiện người sử dụng xung điện để đánh bắt cá, em nên làm gì?",
      options: [
        "Tham gia đánh bắt cùng.",
        "Báo cho người lớn hoặc cơ quan chức năng.",
        "Cổ vũ người đánh bắt.",
        "Làm ngơ trước sự việc."
      ],
      answer: 1, tip: "Xung điện hủy diệt thủy sản & nguy hiểm tính mạng → báo người lớn/cơ quan chức năng."
    },
    {
      id: "gd37", num: 37, subject: "mt", topic: "Môi trường & TN",
      question: "Khi gia đình có rác thải sinh hoạt, em nên lựa chọn cách xử lí nào?",
      options: [
        "Đổ rác xuống ao, hồ.",
        "Vứt rác ra đường.",
        "Đốt tất cả các loại rác.",
        "Phân loại, bỏ rác đúng nơi quy định."
      ],
      answer: 3, tip: "Phân loại rác và bỏ đúng nơi quy định."
    },
    {
      id: "gd38", num: 38, subject: "mt", topic: "Môi trường & TN",
      question: "Gia đình em có thói quen sử dụng nhiều túi ni-lông. Em nên khuyên gia đình làm gì?",
      options: [
        "Tiếp tục sử dụng túi ni-lông dùng một lần.",
        "Vứt túi ni-lông xuống kênh, rạch.",
        "Sử dụng túi thân thiện với môi trường, tái sử dụng túi phù hợp.",
        "Đốt túi ni-lông sau khi sử dụng."
      ],
      answer: 2, tip: "Dùng túi vải/túi thân thiện môi trường và tái sử dụng."
    },

    // ===== XÁC ĐỊNH MỤC TIÊU CÁ NHÂN (39–54) =====
    {
      id: "gd39", num: 39, subject: "mtcn", topic: "Mục tiêu cá nhân",
      question: "Mục tiêu cá nhân là gì?",
      options: [
        "Những điều cá nhân mong muốn đạt được trong một khoảng thời gian nhất định.",
        "Những việc người khác yêu cầu thực hiện.",
        "Những công việc không cần có kế hoạch.",
        "Những mong muốn không thể thực hiện."
      ],
      answer: 0, tip: "Mong muốn đạt được + trong một khoảng thời gian nhất định."
    },
    {
      id: "gd40", num: 40, subject: "mtcn", topic: "Mục tiêu cá nhân",
      question: "Mục tiêu cá nhân là những điều mỗi người:",
      options: [
        "Đặt ra để phấn đấu thực hiện và đạt được.",
        "Làm theo ý muốn của người khác.",
        "Thực hiện mà không cần cố gắng.",
        "Nghĩ đến nhưng không cần hành động."
      ],
      answer: 0, tip: "Tự đặt ra để phấn đấu thực hiện và đạt được."
    },
    {
      id: "gd41", num: 41, subject: "mtcn", topic: "Mục tiêu cá nhân",
      question: "Mục tiêu cá nhân có ý nghĩa gì đối với mỗi người?",
      options: [
        "Giúp mỗi người có định hướng trong cuộc sống.",
        "Làm cho cuộc sống không có khó khăn.",
        "Giúp con người không cần cố gắng.",
        "Làm tăng sự phụ thuộc vào người khác."
      ],
      answer: 0, tip: "Ý nghĩa số 1: có định hướng rõ ràng trong cuộc sống."
    },
    {
      id: "gd42", num: 42, subject: "mtcn", topic: "Mục tiêu cá nhân",
      question: "Vì sao mỗi người cần xác định mục tiêu cá nhân?",
      options: [
        "Để sống phụ thuộc vào người khác.",
        "Để không phải thực hiện nhiệm vụ.",
        "Để tránh tham gia các hoạt động xã hội.",
        "Để định hướng cuộc sống và đạt được những điều mong muốn."
      ],
      answer: 3, tip: "Định hướng cuộc sống + đạt điều mong muốn."
    },
    {
      id: "gd43", num: 43, subject: "mtcn", topic: "Mục tiêu cá nhân",
      question: "Việc xác định mục tiêu cá nhân giúp chúng ta:",
      options: [
        "Sống không có kế hoạch.",
        "Có động lực phấn đấu và vươn lên.",
        "Tránh mọi trách nhiệm.",
        "Không cần học hỏi thêm."
      ],
      answer: 1, tip: "Có động lực phấn đấu và vươn lên."
    },
    {
      id: "gd44", num: 44, subject: "mtcn", topic: "Mục tiêu cá nhân",
      question: "Mục tiêu cá nhân giúp con người hình thành phẩm chất nào?",
      options: [
        "Tính tự giác và tinh thần trách nhiệm.",
        "Tính ỷ lại và lười biếng.",
        "Sự thụ động và thiếu kiên trì.",
        "Thói quen trì hoãn công việc."
      ],
      answer: 0, tip: "Rèn tính tự giác + tinh thần trách nhiệm."
    },
    {
      id: "gd45", num: 45, subject: "mtcn", topic: "Mục tiêu cá nhân",
      question: "An đặt mục tiêu học tốt môn Toán và lập kế hoạch ôn tập mỗi ngày. Em đánh giá hành vi của An như thế nào?",
      options: [
        "Đúng, vì biết xác định mục tiêu và lập kế hoạch thực hiện.",
        "Sai, vì không cần lập kế hoạch học tập.",
        "Sai, vì chỉ cần học khi có kiểm tra.",
        "Đúng, nhưng không cần thực hiện thường xuyên."
      ],
      answer: 0, tip: "Có mục tiêu + có kế hoạch cụ thể hàng ngày = rất đúng."
    },
    {
      id: "gd46", num: 46, subject: "mtcn", topic: "Mục tiêu cá nhân",
      question: "Bình đặt mục tiêu đạt điểm cao nhưng không chịu học tập, rèn luyện. Hành vi của Bình là:",
      options: [
        "Đúng, vì có mục tiêu là đủ.",
        "Sai, vì mục tiêu phải đi đôi với hành động và sự cố gắng.",
        "Đúng, vì kết quả phụ thuộc vào may mắn.",
        "Không ảnh hưởng đến kết quả học tập."
      ],
      answer: 1, tip: "Mục tiêu phải đi đôi với hành động và sự cố gắng."
    },
    {
      id: "gd47", num: 47, subject: "mtcn", topic: "Mục tiêu cá nhân",
      question: "Hùng đặt mục tiêu trở thành học sinh giỏi nhưng không quan tâm đến khả năng và điều kiện thực tế. Hành vi của Hùng chưa đúng vì:",
      options: [
        "Mục tiêu cá nhân không cần thiết.",
        "Mục tiêu cần phù hợp với năng lực và điều kiện thực tế.",
        "Không nên đặt mục tiêu cao.",
        "Chỉ cần làm theo mục tiêu của bạn bè."
      ],
      answer: 1, tip: "Phải phù hợp năng lực và điều kiện thực tế."
    },
    {
      id: "gd48", num: 48, subject: "mtcn", topic: "Mục tiêu cá nhân",
      question: "Mai thường xuyên đánh giá kết quả và điều chỉnh kế hoạch khi chưa đạt mục tiêu. Việc làm này là:",
      options: [
        "Sai, vì không nên thay đổi kế hoạch.",
        "Sai, vì mục tiêu không cần đánh giá.",
        "Đúng, vì giúp phát hiện hạn chế và thực hiện mục tiêu hiệu quả hơn.",
        "Không có tác dụng."
      ],
      answer: 2, tip: "Đánh giá + điều chỉnh giúp phát hiện hạn chế và hiệu quả hơn."
    },
    {
      id: "gd49", num: 49, subject: "mtcn", topic: "Mục tiêu cá nhân",
      question: "An muốn đạt học sinh giỏi nhưng chưa có kế hoạch học tập. An nên làm gì?",
      options: [
        "Lập kế hoạch học tập cụ thể.",
        "Chờ thầy cô nhắc nhở.",
        "Học tùy theo sở thích.",
        "Từ bỏ mục tiêu."
      ],
      answer: 0, tip: "Muốn đạt mục tiêu phải lập kế hoạch cụ thể."
    },
    {
      id: "gd50", num: 50, subject: "mtcn", topic: "Mục tiêu cá nhân",
      question: "Bình đặt mục tiêu quá cao so với khả năng. Bình nên làm gì?",
      options: [
        "Tiếp tục bất chấp khó khăn.",
        "Điều chỉnh mục tiêu phù hợp với bản thân.",
        "Bỏ học để thực hiện mục tiêu.",
        "Làm theo mục tiêu của bạn bè."
      ],
      answer: 1, tip: "Quá cao → điều chỉnh cho vừa sức, phù hợp bản thân."
    },
    {
      id: "gd51", num: 51, subject: "mtcn", topic: "Mục tiêu cá nhân",
      question: "Nam gặp khó khăn khi thực hiện mục tiêu. Nam nên làm gì?",
      options: [
        "Bỏ cuộc ngay lập tức.",
        "Đổ lỗi cho người khác.",
        "Không quan tâm đến kết quả.",
        "Kiên trì tìm cách khắc phục khó khăn."
      ],
      answer: 3, tip: "Gặp khó khăn → kiên trì tìm cách khắc phục."
    },
    {
      id: "gd52", num: 52, subject: "mtcn", topic: "Mục tiêu cá nhân",
      question: "Hoa muốn rèn luyện sức khỏe. Hoa nên:",
      options: [
        "Tập thể dục thường xuyên.",
        "Ngủ càng nhiều càng tốt.",
        "Không cần vận động.",
        "Chỉ tập khi có người nhắc."
      ],
      answer: 0, tip: "Rèn sức khỏe → tập thể dục thường xuyên."
    },
    {
      id: "gd53", num: 53, subject: "mtcn", topic: "Mục tiêu cá nhân",
      question: "Khi đặt mục tiêu cá nhân, em nên chọn mục tiêu:",
      options: [
        "Quá sức bản thân.",
        "Cụ thể, phù hợp và có thời hạn.",
        "Không cần thực hiện.",
        "Giống hoàn toàn mục tiêu của bạn."
      ],
      answer: 1, tip: "3 tiêu chí vàng: Cụ thể – Phù hợp – Có thời hạn."
    },
    {
      id: "gd54", num: 54, subject: "mtcn", topic: "Mục tiêu cá nhân",
      question: "Sau một thời gian, Mai thấy kế hoạch chưa phù hợp. Mai nên:",
      options: [
        "Bỏ mục tiêu ngay.",
        "Không cần thay đổi.",
        "Điều chỉnh kế hoạch cho phù hợp.",
        "Đổ lỗi cho hoàn cảnh."
      ],
      answer: 2, tip: "Linh hoạt điều chỉnh kế hoạch cho phù hợp thực tế."
    }
  ],
  essays: [
    {
      id: "gde1", num: 1, pts: "Tự luận", subject: "lp",
      question: "Một người bạn của em đăng tải thông tin sai sự thật về một bạn học trong lớp lên mạng xã hội. Nhiều người đã chia sẻ và bình luận tiêu cực về bạn đó.\na) Em có nhận xét gì về hành vi đăng tải thông tin sai sự thật của người bạn?\nb) Hành vi đó có ảnh hưởng như thế nào đến người bị đưa thông tin sai sự thật?",
      mnemonic: "SAI & VI PHẠM → Tổn thương tinh thần, uy tín, đoàn kết",
      bullets: [
        "a) Nhận xét: Đây là hành vi {{sai trái, thiếu trung thực, thiếu tôn trọng người khác}}, đi ngược lại lẽ phải và có thể {{vi phạm pháp luật}} (bịa đặt, xúc phạm danh dự trên mạng).",
        "b) Ảnh hưởng: Khiến bạn bị đưa tin sai {{bị tổn thương tinh thần, xấu hổ, căng thẳng}}, mất {{uy tín và danh dự}}, bị bạn bè hiểu lầm/xa lánh, ảnh hưởng xấu đến {{học tập và sự đoàn kết trong lớp}}."
      ],
      shortPlain: "a) Hành vi sai trái, thiếu trung thực, trái lẽ phải và có thể vi phạm pháp luật.\nb) Gây tổn thương tinh thần, mất uy tín/danh dự, bị xa lánh, ảnh hưởng học tập & đoàn kết lớp."
    },
    {
      id: "gde2", num: 2, pts: "Tự luận", subject: "lp",
      question: "Trong lớp, một nhóm bạn thường xuyên nói xấu và đổ lỗi cho Minh về những việc Minh không làm. Em biết rõ sự thật nhưng sợ bị các bạn trong nhóm xa lánh.\na) Em hãy nhận xét hành vi của nhóm bạn.\nb) Hành vi đó có ảnh hưởng như thế nào đối với Minh và tập thể lớp?",
      mnemonic: "BẤT CÔNG / BẮT NẠT → Hại Minh + mất đoàn kết lớp (nên nói thật, báo GVCN)",
      bullets: [
        "a) Nhận xét: Hành vi nói xấu, đổ lỗi oan là {{sai trái, bất công, thiếu trung thực}} và là biểu hiện của {{bắt nạt tinh thần}}, cần phê phán.",
        "b) Ảnh hưởng đối với Minh: Khiến Minh {{bị oan ức, buồn bã, tự ti, mất niềm tin}} vào bạn bè và giảm sút học tập. Đối với tập thể lớp: Gây {{mất đoàn kết}}, tạo bầu không khí {{nghi ngờ, căng thẳng}}, làm xấu phong trào lớp.",
        "Mở rộng xử lí đúng: Em nên dũng cảm {{nói rõ sự thật}} hoặc {{báo giáo viên chủ nhiệm}} để minh oan cho Minh."
      ],
      shortPlain: "a) Sai trái, bất công, thiếu trung thực (bắt nạt tinh thần).\nb) Minh: oan ức, buồn bã, tự ti, giảm sút học tập. Lớp: mất đoàn kết, căng thẳng, thiếu tin tưởng.\n(Nên dũng cảm nói sự thật hoặc nhờ GVCN hỗ trợ.)"
    },
    {
      id: "gde3", num: 3, pts: "Tự luận", subject: "mt",
      question: "Gia đình Tuấn có thói quen sử dụng nhiều túi ni-lông khi đi chợ. Sau khi sử dụng, mọi người thường vứt bỏ túi ni-lông cùng với rác sinh hoạt, gây ảnh hưởng đến môi trường. Nếu là Tuấn, em sẽ làm gì để góp phần thay đổi thói quen trên?",
      mnemonic: "KHUYÊN – THAY – TÁI – PHÂN LOẠI",
      bullets: [
        "{{Giải thích tác hại}}: Khuyên người thân hiểu túi ni-lông {{rất khó phân hủy}}, gây ô nhiễm đất, nước và ảnh hưởng sức khỏe.",
        "{{Thay thế}}: Đề xuất dùng {{làn/giỏ đi chợ, túi vải, túi giấy}} thân thiện với môi trường thay cho túi ni-lông dùng một lần.",
        "{{Tái sử dụng}}: Giữ lại các túi sạch còn tốt để {{tái sử dụng nhiều lần}}.",
        "{{Phân loại rác}}: Rác ni-lông cần {{phân loại riêng}} và bỏ đúng nơi quy định, làm gương để cả nhà cùng thực hiện."
      ],
      shortPlain: "1. Giải thích tác hại khó phân hủy của túi ni-lông.\n2. Thay bằng giỏ/làn, túi vải, túi thân thiện môi trường.\n3. Tái sử dụng túi sạch nhiều lần.\n4. Phân loại riêng và bỏ rác đúng nơi quy định."
    },
    {
      id: "gde4", num: 4, pts: "Tự luận", subject: "mtcn",
      question: "Lan thường xuyên học tập không có kế hoạch, thích làm việc gì thì làm việc đó. Vì vậy, kết quả học tập giảm sút. Lan cho rằng không cần đặt mục tiêu cá nhân vì chỉ cần cố gắng là đủ. Em có đồng tình với suy nghĩ của Lan không? Em sẽ khuyên Lan như thế nào?",
      mnemonic: "KHÔNG ĐỒNG TÌNH → Đặt mục tiêu (cụ thể, phù hợp, thời hạn) + Kế hoạch + Kiên trì + Đánh giá",
      bullets: [
        "Quan điểm: {{Không đồng tình}} với suy nghĩ của Lan vì chỉ cố gắng mà không có mục tiêu sẽ {{thiếu định hướng}}, dễ làm việc tùy hứng và không đạt hiệu quả cao.",
        "Lời khuyên: Lan nên {{đặt mục tiêu học tập}} {{cụ thể, phù hợp năng lực và có thời hạn}}.",
        "Lập {{kế hoạch học tập/thời gian biểu}} rõ ràng từng ngày (ưu tiên môn còn yếu).",
        "{{Kiên trì thực hiện}}, hạn chế sao nhãng, đồng thời thường xuyên {{tự đánh giá và điều chỉnh kế hoạch}} cho phù hợp."
      ],
      shortPlain: "• KHÔNG đồng tình: cố gắng không có mục tiêu sẽ thiếu định hướng, học tùy hứng.\n• Khuyên: Đặt mục tiêu cụ thể, phù hợp, có thời hạn → lập kế hoạch từng ngày → kiên trì thực hiện → đánh giá & điều chỉnh."
    },
    {
      id: "gde5", num: 5, pts: "Tự luận", subject: "mt",
      question: "Trên đường về quê, Hoa nhìn thấy một số người dùng kích điện để bắt cá dưới sông. Việc làm này có thể gây nguy hiểm cho con người và làm ảnh hưởng đến các loài thủy sản. Nếu chứng kiến sự việc trên, em sẽ làm gì để góp phần bảo vệ tài nguyên thiên nhiên?",
      mnemonic: "AN TOÀN – BÁO NGAY – TUYÊN TRUYỀN",
      bullets: [
        "{{Giữ an toàn cho bản thân}}: Tuyệt đối {{không tự ý lại gần, ngăn cản trực tiếp}} hoặc tham gia bắt cá bằng kích điện.",
        "{{Báo người lớn / cơ quan chức năng}}: Nhanh chóng báo cho {{bố mẹ, người lớn hoặc chính quyền địa phương / công an}} để kịp thời xử lí (có thể ghi nhớ vị trí, thời gian, không tự mạo hiểm).",
        "{{Tuyên truyền}}: Nhắc nhở, tuyên truyền người thân và mọi người xung quanh về {{tác hại hủy diệt nguồn lợi thủy sản}} và {{nguy cơ điện giật}} chết người để cùng bảo vệ tài nguyên thiên nhiên."
      ],
      shortPlain: "1. Giữ an toàn (không tự ý can thiệp trực tiếp hay tham gia).\n2. Báo ngay cho người lớn hoặc cơ quan chức năng xử lí.\n3. Tuyên truyền tác hại hủy diệt thủy sản & nguy cơ mất an toàn để cùng bảo vệ tài nguyên."
    }
  ]
});
