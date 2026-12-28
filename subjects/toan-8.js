window.registerSubject({
  "id": "toan-8",
  "title": "Toán 8",
  "term": "Cuối kì 1",
  "icon": "📐",
  "accent": "#4f46e5",
  "hasMath": true,
  "description": "Trọn bộ 55 câu trắc nghiệm cuối kì 1: Đại số, Hình học và Thống kê (hiển thị công thức MathJax đẹp mắt).",
  "tags": {
    "ds": {
      "label": "Đại số",
      "fg": "#4338ca",
      "bg": "#eef2ff",
      "darkFg": "#a5b4fc",
      "darkBg": "rgba(79,70,229,0.22)"
    },
    "hh": {
      "label": "Hình học",
      "fg": "#047857",
      "bg": "#ecfdf5",
      "darkFg": "#6ee7b7",
      "darkBg": "rgba(16,185,129,0.18)"
    },
    "tk": {
      "label": "Thống kê",
      "fg": "#b45309",
      "bg": "#fffbeb",
      "darkFg": "#fde68a",
      "darkBg": "rgba(251,191,36,0.18)"
    }
  },
  "clusters": [
    {
      "subject": "ds",
      "title": "Đại số — Đơn thức, Đa thức & 7 Hằng đẳng thức",
      "items": [
        "Đơn thức: chỉ gồm 1 số, 1 biến hoặc tích giữa số và biến (không có +/− ngoài dấu ngoặc, không chia cho biến).",
        "Bậc đa thức = bậc cao nhất trong các hạng tử (vd: $2x^3y$ và $-5x^2y^2$ đều bậc $4$).",
        "$(A + B)^2 = A^2 + 2AB + B^2$ | $(A - B)^2 = A^2 - 2AB + B^2$ | $A^2 - B^2 = (A - B)(A + B)$.",
        "$(A - B)^3 = A^3 - 3A^2B + 3AB^2 - B^3$.",
        "$A^3 + B^3 = (A + B)(A^2 - AB + B^2)$ | $A^3 - B^3 = (A - B)(A^2 + AB + B^2)$."
      ]
    },
    {
      "subject": "hh",
      "title": "Hình học — Tứ giác, Đường trung bình, Thalès & Phân giác",
      "items": [
        "Tổng 4 góc tứ giác lồi = $360^\\circ$.",
        "Hình thang cân: 2 góc kề 1 đáy bằng nhau | Hình bình hành: các cạnh đối song song.",
        "Hình thoi: HBH có 2 đường chéo vuông góc | Hình chữ nhật: 4 góc vuông | Hình vuông: HCN có 2 cạnh kề bằng nhau.",
        "Đường trung bình tam giác: song song cạnh thứ 3 và bằng nửa cạnh ấy ($MN = \\frac{BC}{2}$).",
        "Định lí Thalès ($DE // BC$): $\\frac{AD}{AB} = \\frac{AE}{AC}$ và $\\frac{AD}{DB} = \\frac{AE}{EC}$.",
        "Tính chất đường phân giác $AD$: $\\frac{DB}{DC} = \\frac{AB}{AC}$."
      ]
    },
    {
      "subject": "tk",
      "title": "Thống kê — Phân loại dữ liệu & Chọn biểu đồ",
      "items": [
        "Dữ liệu định lượng là số liệu (vd: chiều cao cm).",
        "Biểu đồ đoạn thẳng: xu hướng thay đổi theo thời gian.",
        "Biểu đồ hình quạt tròn: tỉ lệ phần trăm trên tổng thể (tổng các quạt = $100\\%$)."
      ]
    }
  ],
  "mcq": [
    {
      "id": "to1",
      "num": 1,
      "subject": "ds",
      "topic": "Đơn thức",
      "question": "Biểu thức nào sau đây là đơn thức?",
      "options": [
        "$2x + y$",
        "$-7xy^2z$",
        "$x - 3$",
        "$\\frac{x}{y}$"
      ],
      "answer": 1,
      "tip": "Đơn thức là biểu thức đại số chỉ gồm một số, một biến hoặc một tích giữa các số và biến."
    },
    {
      "id": "to2",
      "num": 2,
      "subject": "ds",
      "topic": "Đa thức",
      "question": "Đa thức $3x^2y - xyz + 4z - 7$ có bao nhiêu hạng tử?",
      "options": [
        "$2$",
        "$3$",
        "$4$",
        "$5$"
      ],
      "answer": 2,
      "tip": "Đa thức gồm 4 hạng tử: $3x^2y$; $-xyz$; $4z$ và $-7$."
    },
    {
      "id": "to3",
      "num": 3,
      "subject": "ds",
      "topic": "Hằng đẳng thức",
      "question": "Khai triển hằng đẳng thức $(x - 3)^2$ ta được:",
      "options": [
        "$x^2 - 6x + 9$",
        "$x^2 - 3x + 9$",
        "$x^2 + 6x + 9$",
        "$x^2 - 9$"
      ],
      "answer": 0,
      "tip": "Áp dụng $(A - B)^2 = A^2 - 2AB + B^2 = x^2 - 2\\cdot x\\cdot 3 + 3^2 = x^2 - 6x + 9$."
    },
    {
      "id": "to4",
      "num": 4,
      "subject": "ds",
      "topic": "Hằng đẳng thức",
      "question": "Đẳng thức nào sau đây là hằng đẳng thức tổng hai lập phương?",
      "options": [
        "$a^3 + b^3 = (a - b)(a^2 + ab + b^2)$",
        "$a^3 + b^3 = (a + b)(a^2 - ab + b^2)$",
        "$a^3 + b^3 = (a + b)(a^2 + ab + b^2)$",
        "$a^3 + b^3 = (a + b)(a^2 - 2ab + b^2)$"
      ],
      "answer": 1,
      "tip": "Hằng đẳng thức tổng hai lập phương là $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$."
    },
    {
      "id": "to5",
      "num": 5,
      "subject": "hh",
      "topic": "Tứ giác",
      "question": "Tổng số đo các góc trong một tứ giác lồi bằng:",
      "options": [
        "$90^\\circ$",
        "$180^\\circ$",
        "$270^\\circ$",
        "$360^\\circ$"
      ],
      "answer": 3,
      "tip": "Tổng số đo 4 góc của một tứ giác lồi luôn bằng $360^\\circ$."
    },
    {
      "id": "to6",
      "num": 6,
      "subject": "hh",
      "topic": "Tứ giác",
      "question": "Tứ giác $ABCD$ có $\\widehat{A} = 80^\\circ$, $\\widehat{B} = 110^\\circ$, $\\widehat{C} = 70^\\circ$. Số đo góc $D$ là:",
      "options": [
        "$80^\\circ$",
        "$90^\\circ$",
        "$100^\\circ$",
        "$120^\\circ$"
      ],
      "answer": 2,
      "tip": "$\\widehat{D} = 360^\\circ - (80^\\circ + 110^\\circ + 70^\\circ) = 100^\\circ$."
    },
    {
      "id": "to7",
      "num": 7,
      "subject": "hh",
      "topic": "Tứ giác",
      "question": "Khẳng định nào sau đây đúng về tứ giác lồi?",
      "options": [
        "Hai đường chéo luôn vuông góc.",
        "Luôn nằm trong một nửa mặt phẳng có bờ là đường thẳng chứa bất kì cạnh nào của tứ giác.",
        "Bốn cạnh luôn bằng nhau.",
        "Có ít nhất hai góc vuông."
      ],
      "answer": 1,
      "tip": "Đây là định nghĩa đúng của tứ giác lồi."
    },
    {
      "id": "to8",
      "num": 8,
      "subject": "hh",
      "topic": "Tứ giác đặc biệt",
      "question": "Tứ giác có hai đường chéo cắt nhau tại trung điểm của mỗi đường và vuông góc với nhau là:",
      "options": [
        "Hình chữ nhật",
        "Hình thoi",
        "Hình thang cân",
        "Hình bình hành"
      ],
      "answer": 1,
      "tip": "Hai đường chéo cắt nhau tại trung điểm mỗi đường tạo thành hình bình hành; thêm vuông góc với nhau là hình thoi."
    },
    {
      "id": "to9",
      "num": 9,
      "subject": "hh",
      "topic": "Tứ giác đặc biệt",
      "question": "Hình chữ nhật có thêm điều kiện nào sau đây thì trở thành hình vuông?",
      "options": [
        "Hai đường chéo bằng nhau",
        "Hai cạnh kề bằng nhau",
        "Các góc bằng nhau",
        "Hai cạnh đối song song"
      ],
      "answer": 1,
      "tip": "Hình chữ nhật có hai cạnh kề bằng nhau là hình vuông."
    },
    {
      "id": "to10",
      "num": 10,
      "subject": "hh",
      "topic": "Hình thang cân",
      "question": "Dấu hiệu nào nhận biết hình thang cân?",
      "options": [
        "Hình thang có hai cạnh bên song song",
        "Hình thang có hai góc kề một đáy bằng nhau",
        "Hình thang có một góc vuông",
        "Tứ giác có hai đường chéo cắt nhau tại trung điểm mỗi đường"
      ],
      "answer": 1,
      "tip": "Hình thang có hai góc kề một đáy bằng nhau là hình thang cân."
    },
    {
      "id": "to11",
      "num": 11,
      "subject": "hh",
      "topic": "Đường trung bình",
      "question": "Khẳng định nào sau đây đúng về đường trung bình của tam giác?",
      "options": [
        "Đường trung bình của tam giác bằng cạnh thứ ba",
        "Đường trung bình của tam giác vuông góc với cạnh thứ ba",
        "Đường trung bình của tam giác thì song song với cạnh thứ ba và bằng nửa cạnh ấy",
        "Mỗi tam giác chỉ có duy nhất một đường trung bình"
      ],
      "answer": 2,
      "tip": "Đường trung bình của tam giác song song với cạnh thứ ba và bằng nửa độ dài cạnh đó."
    },
    {
      "id": "to12",
      "num": 12,
      "subject": "hh",
      "topic": "Định lí Thalès",
      "question": "Theo định lí Thalès, nếu $MN // BC$ (với $M \\in AB, N \\in AC$ trong $\\Delta ABC$) thì:",
      "options": [
        "$\\frac{AM}{AB} = \\frac{CN}{AC}$",
        "$\\frac{AM}{MB} = \\frac{CN}{AC}$",
        "$\\frac{AM}{AB} = \\frac{AN}{AC}$",
        "$\\frac{MB}{AB} = \\frac{AN}{AC}$"
      ],
      "answer": 2,
      "tip": "Định lí Thalès cho ta tỉ lệ tương ứng: $\\frac{AM}{AB} = \\frac{AN}{AC}$."
    },
    {
      "id": "to13",
      "num": 13,
      "subject": "hh",
      "topic": "Định lí Thalès",
      "question": "Phát biểu nào sau đây đúng về định lí Thalès đảo trong $\\Delta ABC$?",
      "options": [
        "Nếu một đường thẳng cắt hai cạnh của tam giác thì song song với cạnh thứ ba.",
        "Nếu một đường thẳng định ra trên hai cạnh của tam giác các đoạn thẳng tỉ lệ thì song song với cạnh thứ ba.",
        "Nếu một đường thẳng vuông góc với một cạnh thì song song với cạnh kia.",
        "Nếu một đường thẳng đi qua trung điểm một cạnh thì song song với cạnh thứ ba."
      ],
      "answer": 1,
      "tip": "Đường thẳng cắt hai cạnh tam giác và định ra các đoạn thẳng tương ứng tỉ lệ thì song song với cạnh thứ ba."
    },
    {
      "id": "to14",
      "num": 14,
      "subject": "tk",
      "topic": "Thống kê",
      "question": "Biểu đồ quạt tròn thường dùng để biểu diễn:",
      "options": [
        "Xu hướng tăng giảm theo thời gian",
        "Tỉ lệ phần trăm của từng thành phần so với toàn thể",
        "Tần số của nhiều nhóm đối tượng song song",
        "Phân bố liên tục của hai biến số"
      ],
      "answer": 1,
      "tip": "Biểu đồ quạt tròn biểu diễn tỉ lệ phần trăm của các thành phần trong một tổng thể."
    },
    {
      "id": "to15",
      "num": 15,
      "subject": "tk",
      "topic": "Thống kê",
      "question": "Số liệu lượng mưa các tháng mùa mưa ở Đồng bằng sông Cửu Long gắn với môn:",
      "options": [
        "Địa lí",
        "Âm nhạc",
        "Mĩ thuật",
        "Tin học văn phòng"
      ],
      "answer": 0,
      "tip": "Số liệu lượng mưa, khí hậu thuộc lĩnh vực Địa lí."
    },
    {
      "id": "to16",
      "num": 16,
      "subject": "tk",
      "topic": "Thống kê",
      "question": "Dãy số liệu nhiệt độ trung bình các tháng 1, 2, 3, 4 lần lượt là $25^\\circ\\text{C}, 26^\\circ\\text{C}, 27^\\circ\\text{C}, 28^\\circ\\text{C}$ có quy luật:",
      "options": [
        "Giảm dần theo thời gian",
        "Tăng dần theo thời gian",
        "Không đổi",
        "Tuần hoàn chu kì 2"
      ],
      "answer": 1,
      "tip": "Nhiệt độ tăng đều mỗi tháng $1^\\circ\\text{C}$ nên tăng dần theo thời gian."
    },
    {
      "id": "to17",
      "num": 17,
      "subject": "ds",
      "topic": "Hằng đẳng thức",
      "question": "Giá trị của biểu thức $x^2 - 6x + 9$ tại $x = 103$ là:",
      "options": [
        "$100$",
        "$1000$",
        "$10000$",
        "$10609$"
      ],
      "answer": 2,
      "tip": "$x^2 - 6x + 9 = (x - 3)^2 = (103 - 3)^2 = 100^2 = 10000$."
    },
    {
      "id": "to18",
      "num": 18,
      "subject": "ds",
      "topic": "Rút gọn biểu thức",
      "question": "Rút gọn biểu thức $(x - 3)(x + 3) - (x - 3)^2$ ta được:",
      "options": [
        "$18$",
        "$-6x + 18$",
        "$6x$",
        "$6x - 18$"
      ],
      "answer": 3,
      "tip": "$(x^2 - 9) - (x^2 - 6x + 9) = x^2 - 9 - x^2 + 6x - 9 = 6x - 18$."
    },
    {
      "id": "to19",
      "num": 19,
      "subject": "ds",
      "topic": "Phân tích đa thức",
      "question": "Viết đa thức $x^3 + 8$ thành tích ta được:",
      "options": [
        "$(x + 2)(x^2 - 4x + 4)$",
        "$(x + 2)(x^2 + 2x + 4)$",
        "$(x - 2)(x^2 + 2x + 4)$",
        "$(x + 2)(x^2 - 2x + 4)$"
      ],
      "answer": 3,
      "tip": "$x^3 + 8 = x^3 + 2^3 = (x + 2)(x^2 - 2x + 4)$."
    },
    {
      "id": "to20",
      "num": 20,
      "subject": "ds",
      "topic": "Tìm x",
      "question": "Tìm $x$ biết $(2x - 1)^2 - 9 = 0$",
      "options": [
        "$x = 2$ hoặc $x = -1$",
        "$x = 5$ hoặc $x = -4$",
        "$x = 2$",
        "$x = -1$"
      ],
      "answer": 0,
      "tip": "$(2x - 1)^2 = 9 \\Rightarrow 2x - 1 = 3$ hoặc $2x - 1 = -3 \\Rightarrow x = 2$ hoặc $x = -1$."
    },
    {
      "id": "to21",
      "num": 21,
      "subject": "ds",
      "topic": "Phân tích đa thức",
      "question": "Viết biểu thức $8x^3 - 1$ dưới dạng tích ta được:",
      "options": [
        "$(2x + 1)(4x^2 + 2x + 1)$",
        "$(2x + 1)^3$",
        "$(2x - 1)(4x^2 - 2x + 1)$",
        "$(2x - 1)(4x^2 + 2x + 1)$"
      ],
      "answer": 3,
      "tip": "$8x^3 - 1 = (2x)^3 - 1^3 = (2x - 1)(4x^2 + 2x + 1)$."
    },
    {
      "id": "to22",
      "num": 22,
      "subject": "ds",
      "topic": "Tính nhanh",
      "question": "Tính nhanh $101 \\cdot 99$ được kết quả:",
      "options": [
        "$9999$",
        "$10001$",
        "$9901$",
        "$10099$"
      ],
      "answer": 0,
      "tip": "$101 \\cdot 99 = (100 + 1)(100 - 1) = 100^2 - 1^2 = 10000 - 1 = 9999$."
    },
    {
      "id": "to23",
      "num": 23,
      "subject": "hh",
      "topic": "Đường trung bình",
      "question": "Cho $\\Delta ABC$ có $M, N$ lần lượt là trung điểm $AB, AC$. Biết $BC = 14\\text{ cm}$, độ dài $MN$ là:",
      "options": [
        "$7\\text{ cm}$",
        "$28\\text{ cm}$",
        "$14\\text{ cm}$",
        "$3{,}5\\text{ cm}$"
      ],
      "answer": 0,
      "tip": "$MN$ là đường trung bình nên $MN = \\frac{BC}{2} = \\frac{14}{2} = 7\\text{ cm}$."
    },
    {
      "id": "to24",
      "num": 24,
      "subject": "hh",
      "topic": "Đường phân giác",
      "question": "Cho $\\Delta ABC$ có $AD$ là phân giác góc $BAC$ ($D \\in BC$). Biết $AB = 6\\text{ cm}, AC = 9\\text{ cm}, BD = 4\\text{ cm}$. Độ dài $DC$ là:",
      "options": [
        "$2{,}67\\text{ cm}$",
        "$6\\text{ cm}$",
        "$8\\text{ cm}$",
        "$13{,}5\\text{ cm}$"
      ],
      "answer": 1,
      "tip": "Theo tính chất đường phân giác: $\\frac{BD}{DC} = \\frac{AB}{AC} \\Rightarrow \\frac{4}{DC} = \\frac{6}{9} \\Rightarrow DC = 6\\text{ cm}$."
    },
    {
      "id": "to25",
      "num": 25,
      "subject": "ds",
      "topic": "Tìm x",
      "question": "Với giá trị nào của $x$ thì đa thức $A = 3x(x + 2) - (3x - 1)(x + 2)$ bằng $0$?",
      "options": [
        "$x = -2$",
        "$x = 0$",
        "$x = -2$ hoặc $x = 0$",
        "$x = 2$"
      ],
      "answer": 0,
      "tip": "$A = (x + 2)[3x - (3x - 1)] = (x + 2) \\cdot 1 = x + 2$. Để $A = 0$ thì $x = -2$."
    },
    {
      "id": "to26",
      "num": 26,
      "subject": "hh",
      "topic": "Định lí Thalès",
      "question": "Cho $\\Delta ABC$ có $DE // BC$ ($D \\in AB, E \\in AC$). Biết $AD = 6\\text{ cm}, DB = 9\\text{ cm}, AE = 8\\text{ cm}$. Độ dài $EC$ là:",
      "options": [
        "$5{,}33\\text{ cm}$",
        "$12\\text{ cm}$",
        "$20\\text{ cm}$",
        "$10\\text{ cm}$"
      ],
      "answer": 1,
      "tip": "$\\frac{AD}{DB} = \\frac{AE}{EC} \\Rightarrow \\frac{6}{9} = \\frac{8}{EC} \\Rightarrow EC = \\frac{9 \\cdot 8}{6} = 12\\text{ cm}$."
    },
    {
      "id": "to27",
      "num": 27,
      "subject": "hh",
      "topic": "Ứng dụng Thalès",
      "question": "Để đo khoảng cách giữa hai điểm $B$ và $C$ bị ngăn cách bởi hồ nước, người ta dựng $MN // BC$ ($M \\in AB, N \\in AC$) với $AM = 12\\text{ m}, AB = 36\\text{ m}, AN = 15\\text{ m}$. Độ dài $AC$ là:",
      "options": [
        "$30\\text{ m}$",
        "$45\\text{ m}$",
        "$54\\text{ m}$",
        "$39\\text{ m}$"
      ],
      "answer": 1,
      "tip": "$\\frac{AM}{AB} = \\frac{AN}{AC} \\Rightarrow \\frac{12}{36} = \\frac{15}{AC} \\Rightarrow AC = 45\\text{ m}$."
    },
    {
      "id": "to28",
      "num": 28,
      "subject": "hh",
      "topic": "Định lí Thalès",
      "question": "Cho $\\Delta ABC$ có $DE // BC$ ($D \\in AB, E \\in AC$). Biết $AD = 3\\text{ cm}, DB = 9\\text{ cm}, AC = 16\\text{ cm}$. Độ dài $AE$ là:",
      "options": [
        "$12\\text{ cm}$",
        "$5{,}33\\text{ cm}$",
        "$6\\text{ cm}$",
        "$4\\text{ cm}$"
      ],
      "answer": 3,
      "tip": "$AB = AD + DB = 12\\text{ cm}$. Theo định lí Thalès: $\\frac{AD}{AB} = \\frac{AE}{AC} \\Rightarrow \\frac{3}{12} = \\frac{AE}{16} \\Rightarrow AE = 4\\text{ cm}$."
    },
    {
      "id": "to29",
      "num": 29,
      "subject": "ds",
      "topic": "Đơn thức",
      "question": "Trong các biểu thức sau, biểu thức nào là đơn thức nhiều biến?",
      "options": [
        "$x + y$",
        "$3xy^2z$",
        "$\\frac{x}{y} + 1$",
        "$x^2 - 2y$"
      ],
      "answer": 1,
      "tip": "$3xy^2z$ là tích giữa số và các biến nên là đơn thức nhiều biến."
    },
    {
      "id": "to30",
      "num": 30,
      "subject": "ds",
      "topic": "Đa thức",
      "question": "Bậc của đa thức $P = 2x^3y - 5x^2y^2 + 3xy - 1$ là bao nhiêu?",
      "options": [
        "$3$",
        "$4$",
        "$5$",
        "$2$"
      ],
      "answer": 1,
      "tip": "Hạng tử có bậc cao nhất là $2x^3y$ (bậc $3 + 1 = 4$) và $-5x^2y^2$ (bậc $2 + 2 = 4$). Vậy bậc của đa thức là $4$."
    },
    {
      "id": "to31",
      "num": 31,
      "subject": "ds",
      "topic": "Giá trị đa thức",
      "question": "Giá trị của biểu thức $A = 2x^2y - xy^2$ tại $x = 1$ và $y = -2$ bằng bao nhiêu?",
      "options": [
        "$-8$",
        "$8$",
        "$0$",
        "$-4$"
      ],
      "answer": 0,
      "tip": "Thay $x = 1, y = -2$: $A = 2\\cdot 1^2\\cdot(-2) - 1\\cdot(-2)^2 = -4 - 4 = -8$."
    },
    {
      "id": "to32",
      "num": 32,
      "subject": "ds",
      "topic": "Hằng đẳng thức",
      "question": "Khai triển của hằng đẳng thức $(a + b)^2$ là:",
      "options": [
        "$a^2 + b^2$",
        "$a^2 - 2ab + b^2$",
        "$a^2 + 2ab + b^2$",
        "$a^2 + ab + b^2$"
      ],
      "answer": 2,
      "tip": "$(a + b)^2 = a^2 + 2ab + b^2$."
    },
    {
      "id": "to33",
      "num": 33,
      "subject": "hh",
      "topic": "Tứ giác",
      "question": "Tổng số đo các góc trong một tứ giác lồi bằng bao nhiêu?",
      "options": [
        "$180^\\circ$",
        "$270^\\circ$",
        "$360^\\circ$",
        "$540^\\circ$"
      ],
      "answer": 2,
      "tip": "Tổng số đo các góc trong một tứ giác lồi bằng $360^\\circ$."
    },
    {
      "id": "to34",
      "num": 34,
      "subject": "hh",
      "topic": "Tứ giác",
      "question": "Tứ giác $ABCD$ có số đo các góc $\\widehat{A} = 70^\\circ, \\widehat{B} = 110^\\circ, \\widehat{C} = 80^\\circ$. Số đo góc $D$ là:",
      "options": [
        "$100^\\circ$",
        "$90^\\circ$",
        "$110^\\circ$",
        "$80^\\circ$"
      ],
      "answer": 0,
      "tip": "$\\widehat{D} = 360^\\circ - (70^\\circ + 110^\\circ + 80^\\circ) = 100^\\circ$."
    },
    {
      "id": "to35",
      "num": 35,
      "subject": "hh",
      "topic": "Hình thang cân",
      "question": "Hình thang cân là hình thang có:",
      "options": [
        "Hai đáy bằng nhau",
        "Hai góc kề một đáy bằng nhau",
        "Hai cạnh bên song song",
        "Hai góc đối bằng nhau"
      ],
      "answer": 1,
      "tip": "Theo định nghĩa, hình thang cân là hình thang có hai góc kề một đáy bằng nhau."
    },
    {
      "id": "to36",
      "num": 36,
      "subject": "hh",
      "topic": "Hình bình hành",
      "question": "Dấu hiệu nào sau đây nhận biết một tứ giác là hình bình hành?",
      "options": [
        "Tứ giác có hai cạnh đối song song",
        "Tứ giác có các cạnh đối song song",
        "Tứ giác có hai góc đối bằng nhau",
        "Tứ giác có hai đường chéo bằng nhau"
      ],
      "answer": 1,
      "tip": "Tứ giác có các cạnh đối song song là hình bình hành."
    },
    {
      "id": "to37",
      "num": 37,
      "subject": "hh",
      "topic": "Hình thoi",
      "question": "Hình bình hành có hai đường chéo vuông góc với nhau là:",
      "options": [
        "Hình chữ nhật",
        "Hình thang cân",
        "Hình thoi",
        "Hình vuông"
      ],
      "answer": 2,
      "tip": "Hình bình hành có hai đường chéo vuông góc với nhau là hình thoi."
    },
    {
      "id": "to38",
      "num": 38,
      "subject": "hh",
      "topic": "Hình chữ nhật",
      "question": "Tứ giác có bốn góc vuông là hình nào dưới đây?",
      "options": [
        "Hình thoi",
        "Hình chữ nhật",
        "Hình thang cân",
        "Hình bình hành"
      ],
      "answer": 1,
      "tip": "Tứ giác có bốn góc vuông là hình chữ nhật."
    },
    {
      "id": "to39",
      "num": 39,
      "subject": "hh",
      "topic": "Đường trung bình",
      "question": "Đoạn thẳng $MN$ nối trung điểm hai cạnh $AB$ và $AC$ của $\\Delta ABC$ được gọi là:",
      "options": [
        "Đường cao",
        "Đường trung tuyến",
        "Đường trung bình",
        "Đường phân giác"
      ],
      "answer": 2,
      "tip": "Đoạn thẳng nối trung điểm hai cạnh của tam giác là đường trung bình của tam giác."
    },
    {
      "id": "to40",
      "num": 40,
      "subject": "hh",
      "topic": "Định lí Thalès",
      "question": "Nếu một đường thẳng song song với một cạnh của tam giác và cắt hai cạnh còn lại thì nó:",
      "options": [
        "Chia hai cạnh đó thành những đoạn thẳng bằng nhau",
        "Định ra trên hai cạnh đó những đoạn thẳng tương ứng tỉ lệ",
        "Vuông góc với cạnh thứ ba",
        "Là đường trung trực của tam giác"
      ],
      "answer": 1,
      "tip": "Đây là nội dung định lí Thalès trong tam giác."
    },
    {
      "id": "to41",
      "num": 41,
      "subject": "hh",
      "topic": "Định lí Thalès đảo",
      "question": "Cho tam giác $ABC$ có $AB = 12\\text{ cm}, AC = 15\\text{ cm}, BC = 18\\text{ cm}$. Điểm $M$ trên $AB$ sao cho $AM = 4\\text{ cm}$, điểm $N$ trên $AC$ sao cho $AN = 5\\text{ cm}$. Khẳng định nào đúng?",
      "options": [
        "$MN$ không song song với $BC$",
        "$MN // BC$",
        "$MN = 9\\text{ cm}$",
        "$MN = 12\\text{ cm}$"
      ],
      "answer": 1,
      "tip": "Ta có $\\frac{AM}{AB} = \\frac{4}{12} = \\frac{1}{3}$ và $\\frac{AN}{AC} = \\frac{5}{15} = \\frac{1}{3}$. Theo định lí Thalès đảo, $MN // BC$."
    },
    {
      "id": "to42",
      "num": 42,
      "subject": "tk",
      "topic": "Thống kê",
      "question": "Để biểu diễn sự thay đổi nhiệt độ trung bình các tháng trong năm tại TP.HCM, dạng biểu đồ nào sau đây thích hợp nhất?",
      "options": [
        "Biểu đồ hình quạt tròn",
        "Biểu đồ đoạn thẳng",
        "Biểu đồ cột kép",
        "Biểu đồ tranh"
      ],
      "answer": 1,
      "tip": "Biểu đồ đoạn thẳng thích hợp nhất để biểu diễn sự thay đổi của dữ liệu theo thời gian."
    },
    {
      "id": "to43",
      "num": 43,
      "subject": "tk",
      "topic": "Thống kê",
      "question": "Dữ liệu nào sau đây là dữ liệu định lượng (dữ liệu số)?",
      "options": [
        "Xếp loại học lực học sinh (Giỏi, Khá, Trung bình)",
        "Chiều cao của các học sinh lớp 8A (cm)",
        "Tên các môn học yêu thích",
        "Mức độ hài lòng dịch vụ"
      ],
      "answer": 1,
      "tip": "Chiều cao (cm) là số liệu nên là dữ liệu định lượng."
    },
    {
      "id": "to44",
      "num": 44,
      "subject": "tk",
      "topic": "Thống kê",
      "question": "Khi điều tra về màu sắc yêu thích của $40$ học sinh, kết quả thu được biểu diễn trên biểu đồ hình quạt tròn. Tổng phần trăm của tất cả các quạt tròn trong biểu đồ bằng:",
      "options": [
        "$360\\%$",
        "$100\\%$",
        "$40\\%$",
        "$180\\%$"
      ],
      "answer": 1,
      "tip": "Tổng tỉ lệ phần trăm của tất cả các hình quạt tròn trong biểu đồ luôn bằng $100\\%$."
    },
    {
      "id": "to45",
      "num": 45,
      "subject": "ds",
      "topic": "Hằng đẳng thức",
      "question": "Biểu thức $x^2 - 9$ được viết dưới dạng tích là:",
      "options": [
        "$(x - 3)^2$",
        "$(x - 3)(x + 3)$",
        "$(x + 3)^2$",
        "$(x - 9)(x + 9)$"
      ],
      "answer": 1,
      "tip": "$x^2 - 9 = x^2 - 3^2 = (x - 3)(x + 3)$."
    },
    {
      "id": "to46",
      "num": 46,
      "subject": "ds",
      "topic": "Hằng đẳng thức",
      "question": "Kết quả của phép tính $(2x - 1)^2$ bằng:",
      "options": [
        "$4x^2 - 1$",
        "$4x^2 - 4x + 1$",
        "$4x^2 + 4x + 1$",
        "$2x^2 - 4x + 1$"
      ],
      "answer": 1,
      "tip": "$(2x - 1)^2 = (2x)^2 - 2\\cdot 2x\\cdot 1 + 1^2 = 4x^2 - 4x + 1$."
    },
    {
      "id": "to47",
      "num": 47,
      "subject": "ds",
      "topic": "Hằng đẳng thức",
      "question": "Điền vào chỗ trống: $(x + 2)(x^2 - 2x + 4) = \\ldots$",
      "options": [
        "$x^3 + 8$",
        "$x^3 - 8$",
        "$x^3 + 6$",
        "$(x + 2)^3$"
      ],
      "answer": 0,
      "tip": "Áp dụng tổng hai lập phương: $(x + 2)(x^2 - 2x + 4) = x^3 + 2^3 = x^3 + 8$."
    },
    {
      "id": "to48",
      "num": 48,
      "subject": "ds",
      "topic": "Phân tích đa thức",
      "question": "Biểu thức $x^3 + 27$ viết dưới dạng tích là:",
      "options": [
        "$(x + 3)(x^2 + 3x + 9)$",
        "$(x + 3)(x^2 - 3x + 9)$",
        "$(x - 3)(x^2 + 3x + 9)$",
        "$(x + 3)^3$"
      ],
      "answer": 1,
      "tip": "$x^3 + 27 = x^3 + 3^3 = (x + 3)(x^2 - 3x + 9)$."
    },
    {
      "id": "to49",
      "num": 49,
      "subject": "ds",
      "topic": "Phân tích đa thức",
      "question": "Phân tích đa thức $x^3 - 3x^2 + 3x - 1$ thành nhân tử được kết quả là:",
      "options": [
        "$(x + 1)^3$",
        "$(x - 1)^3$",
        "$(x - 1)(x^2 + x + 1)$",
        "$x(x - 1)^3$"
      ],
      "answer": 1,
      "tip": "Đây là hằng đẳng thức lập phương của một hiệu: $x^3 - 3x^2 + 3x - 1 = (x - 1)^3$."
    },
    {
      "id": "to50",
      "num": 50,
      "subject": "ds",
      "topic": "Hằng đẳng thức",
      "question": "Biểu thức $a^3 + b^3$ bằng biểu thức nào sau đây?",
      "options": [
        "$(a + b)(a^2 - ab + b^2)$",
        "$(a + b)(a^2 + ab + b^2)$",
        "$(a - b)(a^2 + ab + b^2)$",
        "$(a + b)^3 - 3ab$"
      ],
      "answer": 0,
      "tip": "$a^3 + b^3 = (a + b)(a^2 - ab + b^2)$."
    },
    {
      "id": "to51",
      "num": 51,
      "subject": "hh",
      "topic": "Đường trung bình",
      "question": "Nếu $MN$ là đường trung bình của $\\Delta ABC$ ($M \\in AB, N \\in AC$) và $BC = 12\\text{ cm}$ thì độ dài $MN$ là:",
      "options": [
        "$6\\text{ cm}$",
        "$24\\text{ cm}$",
        "$4\\text{ cm}$",
        "$8\\text{ cm}$"
      ],
      "answer": 0,
      "tip": "$MN = \\frac{BC}{2} = \\frac{12}{2} = 6\\text{ cm}$."
    },
    {
      "id": "to52",
      "num": 52,
      "subject": "hh",
      "topic": "Đường phân giác",
      "question": "Cho $\\Delta ABC$ có $AB = 6\\text{ cm}, AC = 9\\text{ cm}$. Đường phân giác $AD$ cắt $BC$ tại $D$. Tính tỉ số $\\frac{DB}{DC}$.",
      "options": [
        "$\\frac{2}{3}$",
        "$\\frac{3}{2}$",
        "$\\frac{1}{2}$",
        "$\\frac{3}{5}$"
      ],
      "answer": 0,
      "tip": "Theo tính chất đường phân giác: $\\frac{DB}{DC} = \\frac{AB}{AC} = \\frac{6}{9} = \\frac{2}{3}$."
    },
    {
      "id": "to53",
      "num": 53,
      "subject": "ds",
      "topic": "Rút gọn biểu thức",
      "question": "Thu gọn biểu thức $M = (x + 1)^2 + (x - 1)^2$ ta được:",
      "options": [
        "$2x^2 + 2$",
        "$4x$",
        "$2x^2$",
        "$2x^2 - 2$"
      ],
      "answer": 0,
      "tip": "$M = (x^2 + 2x + 1) + (x^2 - 2x + 1) = 2x^2 + 2$."
    },
    {
      "id": "to54",
      "num": 54,
      "subject": "hh",
      "topic": "Ứng dụng Thalès",
      "question": "Để đo chiều rộng $AB$ của một khúc sông mà không cần sang bờ bên kia, biết $BC = 60\\text{ m}, CE = 25\\text{ m}, EF = 15\\text{ m}$ ($EF \\perp BC, AB \\perp BC$, ba điểm $A, C, F$ thẳng hàng). Tính chiều rộng $AB$:",
      "options": [
        "$30\\text{ m}$",
        "$36\\text{ m}$",
        "$48\\text{ m}$",
        "$35\\text{ m}$"
      ],
      "answer": 1,
      "tip": "Vì $AB \\perp BC$ và $EF \\perp BC$ nên $AB // EF$. Theo hệ quả định lí Thalès: $\\frac{AB}{EF} = \\frac{BC}{CE} \\Rightarrow \\frac{AB}{15} = \\frac{60}{25} \\Rightarrow AB = 36\\text{ m}$."
    },
    {
      "id": "to55",
      "num": 55,
      "subject": "hh",
      "topic": "Đường trung bình",
      "question": "Cho $\\Delta ABC$ có $M, N$ lần lượt là trung điểm $AB, AC$. Cho $BC = x + 4$ và $MN = 7$. Giá trị của $x$ là:",
      "options": [
        "$10$",
        "$14$",
        "$3$",
        "$18$"
      ],
      "answer": 0,
      "tip": "Vì $MN$ là đường trung bình nên $BC = 2MN = 14$. Do đó $x + 4 = 14 \\Rightarrow x = 10$."
    }
  ]
});
