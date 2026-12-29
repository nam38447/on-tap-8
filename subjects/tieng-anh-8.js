window.registerSubject({
  id: "tieng-anh-8",
  title: "Tiếng Anh 8",
  term: "Cuối kì 1",
  icon: "🎧",
  accent: "#7c3aed",
  description: "Gồm 4 đề cương (BHT, NVK, THT 1, THT 2) + 4 bài Nói mẫu có FILE NGHE MP3 gốc để luyện nghe – nhại theo.",
  notice: "<strong>Về phần file nghe:</strong> 4 file MP3 bạn gửi là <strong>4 bài Speaking Part 2</strong> (đã gắn thẳng trình phát ở tab <strong>Nghe &amp; Nói</strong>, chỉnh được tốc độ 0.75× / 1× / 1.25×). Các câu <em>Listening</em> trên tờ đề giấy (Ok Om Bok, xôi ngũ sắc, Trung thu, stress) chưa có file MP3 nên được ghi rõ <strong>(tham khảo — cần file nghe)</strong>; gửi thêm MP3 nếu có nhé!",
  tags: {
    bht:  { label: "Đề BHT",   fg: "#6d28d9", bg: "#ede9fe", darkFg: "#c4b5fd", darkBg: "#2e1065" },
    nvk:  { label: "Đề NVK",   fg: "#0369a1", bg: "#e0f2fe", darkFg: "#7dd3fc", darkBg: "#0c4a6e" },
    tht1: { label: "Đề THT 1", fg: "#b45309", bg: "#fef3c7", darkFg: "#fcd34d", darkBg: "#451a03" },
    tht2: { label: "Đề THT 2", fg: "#be123c", bg: "#ffe4e6", darkFg: "#fda4af", darkBg: "#4c0519" },
    spk:  { label: "Speaking", fg: "#047857", bg: "#d1fae5", darkFg: "#6ee7b7", darkBg: "#064e3b" }
  },
  clusters: [
    {
      subject: "bht",
      title: "Ngữ pháp trọng tâm Cuối kì 1",
      items: [
        "Gerund (V-ing): enjoy / fancy / be interested in / be keen on / look forward to + V-ing.",
        "Câu điều kiện loại 1: If + S + V(s/es), S + will/won't + V. Unless = If ... not (động từ sau Unless luôn khẳng định).",
        "So sánh hơn trạng từ: faster / harder / more carefully / more hospitably / more slowly (+ than).",
        "Mạo từ & giới từ: by coach (không mạo từ), in the future, in the habit of + V-ing, an amazing trip.",
        "Từ nối: ; therefore, (vì vậy) | Although (mặc dù) | whereas (trong khi đó)."
      ]
    },
    {
      subject: "nvk",
      title: "Từ vựng hay ra trong bài đọc",
      items: [
        "balance = combine different activities in a healthy way | control = limit or manage | concentrate = focus.",
        "maintain = preserve (duy trì, bảo tồn) | joyful ≠ sad | longevity ≠ short life.",
        "chase away = drive away (xua đuổi) | gratitude = thankfulness (lòng biết ơn).",
        "Ethnic groups: 54 dân tộc; Kinh ~86%; stilt house (nhà sàn), overlook terraced fields, weave (dệt), communal house (nhà rông)."
      ]
    },
    {
      subject: "spk",
      title: "Mẹo thuộc 4 bài Speaking (tab Nghe & Nói)",
      items: [
        "Bật tốc độ 0.75× nghe 1 lần + nhìn chữ → chuyển sang 1× → bấm Che từ khóa rồi tự nói theo audio!",
        "Topic 1 (Countryside): peaceful, quiet, fresh air, friendly, simple & healthy.",
        "Topic 2 (Hmong): northern mountains (Ha Giang, Lao Cai), terraced fields, buffaloes, handicrafts, khen, Gau Tao festival.",
        "Topic 3 (Tet): Jan/Feb, grandparents' house, clean, sticky rice cakes, big dinner, lucky money, family together.",
        "Topic 4 (Lifestyle): 8h sleep (10pm–6am), vegetables/fruit/water, badminton & bike, bad habit: stay up late playing games."
      ]
    }
  ],
  audioTopics: [
    {
      id: "spk1",
      subject: "spk",
      title: "Topic 1: Life in the Countryside",
      prompt: "Talk about the countryside: (1) Why it is peaceful, (2) Why it is friendly, (3) Your opinion.",
      audioSrc: "audio/country-life.mp3",
      script: "{{Country life is peaceful}} because it is {{quiet}}. There is not much {{traffic}} and not much {{noise}}. The air is {{fresh}} and there are {{green fields and trees}}. The countryside is {{friendly}} because the people {{know each other}}. They often {{help each other}} and {{share food}}. In my opinion, country life is {{wonderful}}. It is {{simple and healthy}}. I like living there.",
      qa: [
        { part: "Part 1", q: "Do you prefer country life or city life?", a: "I prefer country life. It is quiet and the air is fresh." },
        { part: "Part 1", q: "Do you think countryside is a good place for everyone to live?", a: "No, I don't. Some people like the city because it has more jobs and shops." },
        { part: "Part 3", q: "What can people enjoy if they live in the countryside?", a: "They can enjoy fresh air, green fields and quiet life. They can also fly kites and ride buffaloes." },
        { part: "Part 3", q: "What should you do to make the countryside better and better?", a: "We should keep the village clean. We should plant trees and not throw rubbish." },
        { part: "Part 3", q: "What do you wish your grandparents on New Year?", a: "I wish them good health and a happy new year." }
      ]
    },
    {
      id: "spk2",
      subject: "spk",
      title: "Topic 2: Ethnic Groups of Viet Nam (The Hmong)",
      prompt: "Talk about an ethnic minority group: (1) Where they live, (2) What they do for a living, (3) Traditional culture.",
      audioSrc: "audio/ethnic-group.mp3",
      script: "I am interested in the {{Hmong people}}. They mainly live in the {{mountains in the north}} of Viet Nam, such as {{Ha Giang and Lao Cai}}. They are {{farmers}}. They grow {{rice and corn}} on the {{terraced fields}}. They also raise {{buffaloes}} and make {{handicrafts}}. Their culture is special. They wear {{colourful clothes}} and play the {{khen}}. They have a famous festival called the {{Gau Tao festival}}.",
      qa: [
        { part: "Part 1", q: "How many ethnic groups are there in Viet Nam?", a: "There are 54 ethnic groups in Viet Nam." },
        { part: "Part 1", q: "Which one has the largest population?", a: "The Kinh people have the largest population." },
        { part: "Part 3", q: "What do you think about life of the ethnic group?", a: "I think their life is simple, but sometimes it is hard. They live in the mountains and travel far. Their culture is very interesting." },
        { part: "Part 3", q: "Is music a major form of entertainment among minority peoples?", a: "Yes, it is. They love singing and dancing. They play musical instruments at festivals." }
      ]
    },
    {
      id: "spk3",
      subject: "spk",
      title: "Topic 3: Customs and Traditions (Tet)",
      prompt: "Talk about a normal family event: (1) What, (2) Where & when, (3) Who joins, (4) What you do, (5) Why you like it.",
      audioSrc: "audio/tet.mp3",
      script: "The event is {{Tet, the Lunar New Year}}. It happens in {{January or February}}, at my {{grandparents' house}}. My parents, my brother and my {{relatives}} join with me. We {{clean the house}} and make {{sticky rice cakes}}. We eat a {{big dinner}} together and give {{lucky money}}. I like Tet because my family is {{together}}. We are happy and have a lot of {{fun}}.",
      qa: [
        { part: "Part 1", q: "Does your family have any customs/traditions? What are they?", a: "Yes, it does. My family celebrates Tet. We clean the house, make sticky rice cakes and give lucky money." },
        { part: "Part 1", q: "Do you think these customs/traditions should be kept?", a: "Yes, I do. They are part of our culture. They bring our family together." },
        { part: "Part 3", q: "Do you think the event is important?", a: "Yes, I do. Tet is important. It brings our family together and helps us remember our ancestors." },
        { part: "Part 3", q: "How do people in Vietnam value the event?", a: "Vietnamese people love Tet very much. They go home to be with their families. They also decorate their houses and give lucky money." }
      ]
    },
    {
      id: "spk4",
      subject: "spk",
      title: "Topic 4: Lifestyle",
      prompt: "Talk about your lifestyle: (1) Hours of sleep, (2) How you stay healthy, (3) Unhealthy habits.",
      audioSrc: "audio/lifestyles.mp3",
      script: "I need about {{eight hours of sleep}} every day. I go to bed at {{ten}} and get up at {{six}}. I keep myself healthy in many ways. I eat {{vegetables and fruit}}, drink a lot of {{water}} and do {{exercise}}. I play {{badminton}} and ride my {{bike}}. I have one {{unhealthy habit}}. I sometimes {{stay up late}} to play games. I want to {{stop it}}.",
      qa: [
        { part: "Part 1", q: "How are you?", a: "I am fine, thank you. And you?" },
        { part: "Part 1", q: "Do you often exercise?", a: "Yes, I do. I play badminton three times a week." },
        { part: "Part 1", q: "Do you like eating fast food?", a: "No, I don't. It is not healthy. I prefer rice, fish and vegetables." },
        { part: "Part 3", q: "In what ways do you try to stay in healthy life?", a: "I eat healthy food, do exercise and sleep enough. I also try not to use my phone too much." },
        { part: "Part 3", q: "What do you think is more important, eating healthy or doing exercise?", a: "I think both are important. But eating healthy is more important, because food gives us energy." }
      ]
    }
  ],
  mcq: [
    // ===== ĐỀ BHT (Q5-Q24) =====
    {
      id: "bht5", num: "BHT-5", subject: "bht",
      question: "[Listening – tham khảo] What is another name of the Ok Om Bok Festival?",
      options: ["The Water Festival", "The Moon Worshipping Festival", "The Harvest Festival", "The Boat Racing Festival"],
      answer: 1, tip: "Ok Om Bok = Lễ hội Cúng Trăng (Moon Worshipping Festival). (Chưa có MP3 gốc.)"
    },
    {
      id: "bht6", num: "BHT-6", subject: "bht",
      question: "[Listening – tham khảo] Why do the Khmer people celebrate the Ok Om Bok Festival?",
      options: ["To welcome the new year", "To thank the Moon God for a good harvest", "To remember their ancestors", "To attract tourists"],
      answer: 1, tip: "Cảm ơn Thần Mặt Trăng vì vụ mùa bội thu. (Chưa có MP3 gốc.)"
    },
    {
      id: "bht7", num: "BHT-7", subject: "bht",
      question: "[Listening – tham khảo] Who offer young rice and fruits to the Moon God?",
      options: ["Tourists", "Children", "Monks and elders", "Villagers"],
      answer: 2, tip: "Thường là nhà sư và người lớn tuổi (cần đối chiếu file nghe gốc)."
    },
    {
      id: "bht8", num: "BHT-8", subject: "bht",
      question: "[Listening – tham khảo] What should tourists NOT do at the religious ceremony?",
      options: ["Join traditional games", "Watch boat races", "Wear shorts or sleeveless shirts", "Take photos"],
      answer: 2, tip: "Không mặc quần ngắn / áo sát nách khi dự lễ tôn giáo. (Chưa có MP3 gốc.)"
    },
    {
      id: "bht9", num: "BHT-9", subject: "bht",
      passage: "In Viet Nam, (9) ___ death anniversary is called giỗ. It is a festive occasion, at which members of an extended family gather together. Female family members traditionally spend the entire day cooking an elaborate banquet in honour of the deceased individual, which will then (10) ___ enjoyed by all the family members. In addition, sticks of incense are burned in (11) ___ and commemoration of the deceased person. It is not unusual for a family to celebrate several giỗ per year, (12) ___ the ceremony serves as a time for families to reunite, much like the Vietnamese new year, Tết.",
      question: "Choose the best word for (9): “In Viet Nam, (9) ___ death anniversary is called giỗ.”",
      options: ["a", "an", "the", "Ø"],
      answer: 0, tip: "death bắt đầu bằng phụ âm /d/ → mạo từ “a”."
    },
    {
      id: "bht10", num: "BHT-10", subject: "bht",
      passage: "In Viet Nam, (9) ___ death anniversary is called giỗ. ... an elaborate banquet in honour of the deceased individual, which will then (10) ___ enjoyed by all the family members.",
      question: "Choose the best word for (10): “...which will then (10) ___ enjoyed by all the family members.”",
      options: ["must", "should", "be", "been"],
      answer: 2, tip: "Bị động tương lai: will + be + V3/ed (will then be enjoyed)."
    },
    {
      id: "bht11", num: "BHT-11", subject: "bht",
      passage: "In addition, sticks of incense are burned in (11) ___ and commemoration of the deceased person.",
      question: "Choose the best word for (11): “...in (11) ___ and commemoration of...”",
      options: ["expectation", "honour", "wish", "admiration"],
      answer: 1, tip: "Cụm cố định: in honour and commemoration of (tưởng nhớ và tôn vinh)."
    },
    {
      id: "bht12", num: "BHT-12", subject: "bht",
      passage: "It is not unusual for a family to celebrate several giỗ per year, (12) ___ the ceremony serves as a time for families to reunite...",
      question: "Choose the best word for (12): “...several giỗ per year, (12) ___ the ceremony serves as a time...”",
      options: ["and", "but", "so", "or"],
      answer: 0, tip: "Hai vế bổ sung ý cho nhau → “and”."
    },
    {
      id: "bht13", num: "BHT-13", subject: "bht",
      passage: "Last summer, my family decided to visit a remote village in the northern mountains of Viet Nam to explore the unique life of the Hmong people. Before the trip, I asked my father (13) ___ we would stay there... During our stay, a friendly local guide showed us around their wooden stilt houses, (14) ___ we learned how they weave beautiful fabrics by hand... if we return during the spring festival, we (15) ___ a great chance to join exciting folk games. It was truly (16) ___ that I will never forget in my life.",
      question: "Choose the best phrase for (13): “I asked my father (13) ___ we would stay there...”",
      options: ["how many days", "how much days", "how many day", "how much day"],
      answer: 0, tip: "days đếm được số nhiều → how many days."
    },
    {
      id: "bht14", num: "BHT-14", subject: "bht",
      passage: "a friendly local guide showed us around their wooden stilt houses, (14) ___ we learned how they weave beautiful fabrics by hand.",
      question: "Choose the best phrase for (14):",
      options: ["and then", "but then", "so then", "or then"],
      answer: 0, tip: "Diễn tả trình tự nối tiếp: và sau đó (and then)."
    },
    {
      id: "bht15", num: "BHT-15", subject: "bht",
      passage: "if we return during the spring festival, we (15) ___ a great chance to join exciting folk games.",
      question: "Choose the best verb for (15):",
      options: ["had had", "would have", "are having", "will have"],
      answer: 3, tip: "Điều kiện loại 1: If + V(hiện tại), S + will + V."
    },
    {
      id: "bht16", num: "BHT-16", subject: "bht",
      passage: "It was truly (16) ___ that I will never forget in my life.",
      question: "Choose the best phrase for (16):",
      options: ["the amazing", "a amazing trip", "amazing trips", "an amazing trip"],
      answer: 3, tip: "It was (số ít) + amazing (nguyên âm) → an amazing trip."
    },
    {
      id: "bht17", num: "BHT-17", subject: "bht",
      passage: "In modern life, teenagers' lifestyles are strongly influenced by technology. ... too much screen time can cause health problems such as poor eyesight, lack of sleep, and stress. Lan, a grade 8 student, tries to balance her lifestyle. She usually wakes up early to do yoga and help her mother prepare breakfast. At school, she is active in class and often joins outdoor activities. After finishing her homework in the evening, she sometimes uses her phone to chat with friends, but she never stays up late. Lan believes that a balanced lifestyle is the key to good health and effective study.",
      question: "What is the main idea of the passage about Lan?",
      options: [
        "Teenagers should stop using technology completely",
        "Technology has no effect on teenagers' health",
        "A balanced lifestyle is important for teenagers",
        "Students should spend all their free time studying"
      ],
      answer: 2, tip: "Ý chính: lối sống cân bằng quan trọng với thanh thiếu niên."
    },
    {
      id: "bht18", num: "BHT-18", subject: "bht",
      passage: "too much screen time can cause health problems such as poor eyesight, lack of sleep, and stress.",
      question: "According to the passage, what problem can too much screen time cause?",
      options: ["Better communication skills", "Poor eyesight and lack of sleep", "Better school results", "More outdoor activities"],
      answer: 1, tip: "Trích nguyên văn: poor eyesight, lack of sleep, and stress."
    },
    {
      id: "bht19", num: "BHT-19", subject: "bht",
      passage: "Lan, a grade 8 student, tries to balance her lifestyle.",
      question: "What does the word “balance” in paragraph 2 mean?",
      options: ["Use technology as much as possible", "Avoid using technology", "Combine different activities in a healthy way", "Spend time only on schoolwork"],
      answer: 2, tip: "balance = cân bằng (kết hợp lành mạnh các hoạt động)."
    },
    {
      id: "bht20", num: "BHT-20", subject: "bht",
      passage: "At school, she is active in class and often joins outdoor activities. ... she sometimes uses her phone to chat with friends, but she never stays up late.",
      question: "Which of the following is TRUE about Lan?",
      options: ["She goes to bed late every night", "She never uses her phone", "She is active in class and outdoor activities", "She dislikes doing exercise"],
      answer: 2, tip: "Đoạn 2 nói rõ Lan năng nổ trên lớp và hoạt động ngoài trời."
    },
    {
      id: "bht21", num: "BHT-21", subject: "bht",
      passage: "Nowadays, many teenagers spend a lot of time using electronic devices ... Nam, an eighth-grade student, tries to live a healthy lifestyle. He usually goes to bed early and gets up in time to do morning exercise. At school, he pays attention to his lessons and enjoys playing sports with his friends. In the evening, after finishing his homework, he uses his phone for a short time and then reads books or talks with his family. Nam believes that students should control their screen time and balance studying with physical activities.",
      question: "What is the main idea of the passage about Nam?",
      options: [
        "Teenagers should avoid using technology",
        "Technology is always harmful to students",
        "A healthy and balanced lifestyle is important for teenagers",
        "Students should only focus on studying"
      ],
      answer: 2, tip: "Lối sống lành mạnh và cân bằng rất quan trọng."
    },
    {
      id: "bht22", num: "BHT-22", subject: "bht",
      passage: "using it too much can lead to health problems like tired eyes, poor sleep, and less physical activity.",
      question: "According to the passage, what can too much screen time cause?",
      options: ["Better sleep", "Health problems", "More free time", "Better learning results"],
      answer: 1, tip: "Quá nhiều thời gian màn hình gây các vấn đề sức khỏe (health problems)."
    },
    {
      id: "bht23", num: "BHT-23", subject: "bht",
      passage: "Nam believes that students should control their screen time...",
      question: "What does the word “control” in paragraph 3 mean?",
      options: ["Use more", "Stop using", "Limit or manage", "Ignore"],
      answer: 2, tip: "control = kiểm soát = limit or manage."
    },
    {
      id: "bht24", num: "BHT-24", subject: "bht",
      passage: "At school, he pays attention to his lessons and enjoys playing sports with his friends.",
      question: "Which of the following is TRUE about Nam?",
      options: ["He stays up late every night", "He never uses electronic devices", "He plays sports and pays attention in class", "He spends most of his time playing online game."],
      answer: 2, tip: "Đúng trực tiếp theo câu về Nam ở trường."
    },

    // ===== ĐỀ NVK (Q5-Q32) =====
    {
      id: "nvk5", num: "NVK-5", subject: "nvk",
      question: "[Listening] How many ethnic groups are there in Viet Nam?",
      options: ["53", "54", "86", "63"],
      answer: 1, tip: "Việt Nam có 54 dân tộc."
    },
    {
      id: "nvk6", num: "NVK-6", subject: "nvk",
      question: "[Listening] Which ethnic group has the largest population in Viet Nam?",
      options: ["The Tay", "The Khmer", "The Kinh", "The Hmong"],
      answer: 2, tip: "Người Kinh đông dân nhất."
    },
    {
      id: "nvk7", num: "NVK-7", subject: "nvk",
      question: "[Listening] The Viet (or Kinh) account for about ___ of the population.",
      options: ["53%", "54%", "86%", "90%"],
      answer: 2, tip: "Người Kinh chiếm khoảng 86% (SGK Global Success 8)."
    },
    {
      id: "nvk8", num: "NVK-8", subject: "nvk",
      question: "[Listening] Where do the Cham, Khmer, and Ede mainly live?",
      options: [
        "In the northern mountainous regions",
        "In the Central Highlands and some southern provinces",
        "Along the central coast",
        "In all mountainous areas of the north"
      ],
      answer: 1, tip: "Chăm, Khmer, Ê-đê chủ yếu ở Tây Nguyên và một số tỉnh phía Nam (cần đối chiếu MP3)."
    },
    {
      id: "nvk9", num: "NVK-9", subject: "nvk",
      question: "[Listening – tham khảo] Besides having their own languages, what else do ethnic minority peoples have?",
      options: [
        "Their own ways of life, customs and traditions",
        "Their own festivals and modern clothes",
        "Their own schools and hospitals",
        "Their own agricultural tools and houses"
      ],
      answer: 0, tip: "Lối sống, phong tục và truyền thống riêng (cần đối chiếu MP3 gốc)."
    },
    {
      id: "nvk10", num: "NVK-10", subject: "nvk",
      question: "[Listening – tham khảo] What is the main purpose of their visit in the conversation?",
      options: [
        "To buy traditional clothes from different ethnic minorities",
        "To learn more about the cultural groups of Viet Nam",
        "To take a tour of the northern mountainous regions",
        "To interview the Kinh people about their customs"
      ],
      answer: 1, tip: "Tìm hiểu thêm về các nhóm văn hóa ở VN (cần đối chiếu MP3 gốc)."
    },
    {
      id: "nvk11", num: "NVK-11", subject: "nvk",
      passage: "our teacher asked us, \"(11) ___ builds the traditional stilt houses in these villages?\" She explained that local men usually work together to build them... These houses often (12) ___ green terraced fields and high mountains. ... if the weather (13) ___ nice, we will walk to the local market... We can also watch women (14) ___ colourful traditional costumes... Unless we respect their local customs, we (15) ___ fully enjoy this meaningful experience. Everyone is looking forward (16) ___ tasting five-colour sticky rice...",
      question: "Choose the best word for (11): “___ builds the traditional stilt houses?”",
      options: ["Who", "Whom", "Whose", "Which"],
      answer: 0, tip: "Hỏi chủ ngữ chỉ người → Who."
    },
    {
      id: "nvk12", num: "NVK-12", subject: "nvk",
      passage: "These houses often (12) ___ green terraced fields and high mountains.",
      options: ["raise", "weave", "overlook", "enrich"],
      question: "Choose the best verb for (12):",
      answer: 2, tip: "overlook terraced fields = nhìn xuống / hướng ra ruộng bậc thang."
    },
    {
      id: "nvk13", num: "NVK-13", subject: "nvk",
      passage: "if the weather (13) ___ nice, we will walk to the local market...",
      question: "Choose the best verb for (13):",
      options: ["is", "will be", "was", "be"],
      answer: 0, tip: "Điều kiện loại 1: mệnh đề If chia hiện tại đơn → is."
    },
    {
      id: "nvk14", num: "NVK-14", subject: "nvk",
      passage: "We can also watch women (14) ___ colourful traditional costumes...",
      question: "Choose the best verb for (14):",
      options: ["growing", "weaving", "catching", "attending"],
      answer: 1, tip: "weave costumes = dệt trang phục."
    },
    {
      id: "nvk15", num: "NVK-15", subject: "nvk",
      passage: "Unless we respect their local customs, we (15) ___ fully enjoy this meaningful experience.",
      question: "Choose the best word for (15):",
      options: ["don't", "won't", "didn't", "aren't"],
      answer: 1, tip: "Unless + V(HTĐ), S + won't + V."
    },
    {
      id: "nvk16", num: "NVK-16", subject: "nvk",
      passage: "Everyone is looking forward (16) ___ tasting five-colour sticky rice...",
      question: "Choose the best preposition for (16):",
      options: ["in", "on", "at", "to"],
      answer: 3, tip: "Cụm cố định: look forward to + V-ing."
    },
    {
      id: "nvk17", num: "NVK-17", subject: "nvk",
      passage: "In Vietnam, Tet is the most important occasion for family reunions. ... people prepare special offerings of steamed chicken, spring rolls, and sticky rice to worship their ancestors. They believe this shows deep respect and brings good luck... During the first days of Tet, people dress up in traditional clothes and visit relatives... Children receive lucky money in red envelopes. ... boat races and lion dances at the local communal house... joyful atmosphere... Vietnamese people still try to maintain these meaningful traditions...",
      question: "What is the passage mainly about?",
      options: [
        "Traditional Vietnamese foods during Tet",
        "Customs and traditions during Tet in Vietnam",
        "Boat races in coastal villages",
        "How children celebrate New Year's Eve"
      ],
      answer: 1, tip: "Bao quát toàn bài: phong tục & truyền thống dịp Tết ở Việt Nam."
    },
    {
      id: "nvk18", num: "NVK-18", subject: "nvk",
      passage: "On New Year's Eve, people prepare special offerings ... to worship their ancestors. They believe this shows deep respect and brings good luck for the coming year.",
      question: "Why do Vietnamese families prepare special offerings on New Year's Eve?",
      options: [
        "To decorate their communal houses",
        "To worship ancestors and wish for good luck",
        "To welcome festival goers to their village",
        "To win prizes in traditional boat races"
      ],
      answer: 1, tip: "Thờ cúng tổ tiên và cầu may mắn năm mới."
    },
    {
      id: "nvk19", num: "NVK-19", subject: "nvk",
      passage: "On New Year's Eve, people prepare special offerings... They believe this shows deep respect...",
      question: "The word “They” in paragraph 1 refers to ___.",
      options: ["ancestors", "offerings", "people", "spring rolls"],
      answer: 2, tip: "They = people (chủ ngữ câu trước)."
    },
    {
      id: "nvk20", num: "NVK-20", subject: "nvk",
      passage: "Vietnamese people still try to maintain these meaningful traditions...",
      question: "The word “maintain” in paragraph 2 is CLOSEST in meaning to ___.",
      options: ["preserve", "chase away", "release", "admire"],
      answer: 0, tip: "maintain = preserve (duy trì, giữ gìn)."
    },
    {
      id: "nvk21", num: "NVK-21", subject: "nvk",
      passage: "creating a joyful atmosphere filled with laughter.",
      question: "The word “joyful” in paragraph 2 is OPPOSITE in meaning to ___.",
      options: ["sad", "coastal", "decorative", "traditional"],
      answer: 0, tip: "joyful (vui vẻ) ≠ sad (buồn)."
    },
    {
      id: "nvk22", num: "NVK-22", subject: "nvk",
      passage: "Although modern life is busy, Vietnamese people still try to maintain these meaningful traditions...",
      question: "Which of the following is NOT true according to the passage?",
      options: [
        "Families decorate their homes with lanterns and ornamental trees.",
        "Children receive lucky money in red envelopes during Tet.",
        "Boat races and lion dances take place in many coastal villages.",
        "Modern busy life has stopped Vietnamese people from keeping traditions."
      ],
      answer: 3, tip: "Sai vì bài nói dù bận rộn người Việt VẪN cố giữ truyền thống."
    },
    {
      id: "nvk23", num: "NVK-23", subject: "nvk",
      passage: "SPRING VILLAGE FESTIVAL – JOIN THE CELEBRATION!\n(23) ___ you want to experience our local customs and traditions this weekend? Come to the communal house on Sunday morning! (24) ___ will perform the traditional lion dance and martial arts? Local young contestants! We (25) ___ exciting boat races and release carp at the river. (26) ___ you join us early, you will get free lanterns and young rice!",
      question: "Choose the best word for (23): “___ you want to experience...?”",
      options: ["Are", "Does", "Do", "Have"],
      answer: 2, tip: "Câu hỏi HTĐ với chủ ngữ you + động từ want → Do."
    },
    {
      id: "nvk24", num: "NVK-24", subject: "nvk",
      passage: "(24) ___ will perform the traditional lion dance and martial arts? Local young contestants!",
      question: "Choose the best word for (24):",
      options: ["Whom", "Who", "Where", "When"],
      answer: 1, tip: "Trả lời là người làm chủ ngữ (Local young contestants) → Who."
    },
    {
      id: "nvk25", num: "NVK-25", subject: "nvk",
      passage: "We (25) ___ exciting boat races and release carp at the river.",
      question: "Choose the best verb for (25):",
      options: ["will hold", "hold", "held", "holding"],
      answer: 0, tip: "Sự kiện cuối tuần sắp tới → will hold."
    },
    {
      id: "nvk26", num: "NVK-26", subject: "nvk",
      passage: "(26) ___ you join us early, you will get free lanterns and young rice!",
      question: "Choose the best word for (26):",
      options: ["Who", "Unless", "Where", "If"],
      answer: 3, tip: "Điều kiện tích cực → If (nếu đến sớm sẽ được tặng lồng đèn)."
    },
    {
      id: "nvk27", num: "NVK-27", subject: "nvk",
      passage: "In Alaska, the weather is freezing, so local residents often travel by dogsled instead of cars, and living in a nomadic community gives young people valuable (27) ___ of nature. Meanwhile, in Vietnam, people are in the (28) ___ of eating street food... Many students prefer online learning because it is convenient and gives them more (29) ___. However, if you spend too much time on the internet, it (30) ___ harmful to your eyes... (31) ___ you balance your screen time well, you will not stay healthy. Every culture has its own common practices and native art... (32) ___",
      question: "Choose the best option for (27): “valuable ___ of nature”",
      options: ["an experience", "the experience", "experience", "experiences"],
      answer: 2, tip: "experience (kinh nghiệm/sự trải nghiệm nói chung) là danh từ không đếm được."
    },
    {
      id: "nvk28", num: "NVK-28", subject: "nvk",
      passage: "people are in the (28) ___ of eating street food...",
      question: "Choose the best word for (28):",
      options: ["habit", "lifestyle", "practice", "interaction"],
      answer: 0, tip: "Cụm cố định: be in the habit of + V-ing (có thói quen)."
    },
    {
      id: "nvk29", num: "NVK-29", subject: "nvk",
      passage: "online learning ... is convenient and gives them more (29) ___.",
      question: "Choose the best word for (29):",
      options: ["equipment", "difference", "power", "freedom"],
      answer: 3, tip: "Học online mang lại nhiều sự tự do, linh hoạt (freedom)."
    },
    {
      id: "nvk30", num: "NVK-30", subject: "nvk",
      passage: "if you spend too much time on the internet, it (30) ___ harmful to your eyes...",
      question: "Choose the best verb for (30):",
      options: ["is", "will be", "was", "would be"],
      answer: 1, tip: "Điều kiện loại 1: If + HTĐ, S + will be."
    },
    {
      id: "nvk31", num: "NVK-31", subject: "nvk",
      passage: "(31) ___ you balance your screen time well, you will not stay healthy.",
      question: "Choose the best word for (31):",
      options: ["If", "When", "Unless", "Because"],
      answer: 2, tip: "“Trừ khi cân bằng thời gian màn hình, bạn sẽ không khỏe” → Unless."
    },
    {
      id: "nvk32", num: "NVK-32", subject: "nvk",
      passage: "Every culture has its own common practices and native art, such as weaving baskets or performing tribal dances. (32) ___",
      question: "Choose the best closing sentence for (32):",
      options: [
        "Therefore, everyone should buy a new computer to study algebra at home.",
        "Maintaining these unique traditions helps communities keep their cultural identity alive.",
        "The waiter served spaghetti and curry to the tourists in a hurry.",
        "How many bags are there on the table in the school lab?"
      ],
      answer: 1, tip: "Câu duy nhất khớp chủ đề bảo tồn truyền thống văn hóa."
    },

    // ===== ĐỀ THT 1 (Q1-Q24) =====
    {
      id: "tht1_1", num: "THT1-1", subject: "tht1",
      question: "[Listening] Tet Holiday is celebrated on the ___ of the Lunar New Year in Viet Nam.",
      options: ["last day", "first day", "second day", "full moon day"],
      answer: 1, tip: "Ngày mùng 1 (first day) của năm mới âm lịch."
    },
    {
      id: "tht1_2", num: "THT1-2", subject: "tht1",
      question: "[Listening – tham khảo] What do Vietnamese people usually make one or two days before Tet?",
      options: ["Mooncakes", "Bread and milk", "Chung cake and jam", "Candies and ice cream"],
      answer: 2, tip: "Bánh chưng và mứt Tết (Chung cake and jam)."
    },
    {
      id: "tht1_3", num: "THT1-3", subject: "tht1",
      question: "[Listening – tham khảo] Why do Vietnamese people eat sweet things during Tet holiday?",
      options: ["Because they are cheap", "Because children like them", "Because they believe it will bring them luck", "Because guests ask for them"],
      answer: 2, tip: "Tin rằng ăn đồ ngọt đầu năm mang lại may mắn (cần đối chiếu MP3)."
    },
    {
      id: "tht1_4", num: "THT1-4", subject: "tht1",
      question: "[Listening] What do children receive on the New Year morning?",
      options: ["New clothes", "Chung cake", "Fruits", "Lucky money"],
      answer: 3, tip: "Tiền lì xì = Lucky money."
    },
    {
      id: "tht1_9", num: "THT1-9", subject: "tht1",
      passage: "In the centre of the village, there is (9) ___ communal house where people meet and hold festivals. During festivals, young people wear traditional costumes, play the gong, and some enjoy (10) ___ the flute together. ... people often work (11) ___ than those in the lowlands... If the weather is good, they (12) ___ have a rich harvest...",
      question: "Choose the best word for (9): “there is (9) ___ communal house”",
      options: ["a", "an", "the", "Ø"],
      answer: 0, tip: "Nhắc lần đầu, communal bắt đầu bằng phụ âm → “a”."
    },
    {
      id: "tht1_10", num: "THT1-10", subject: "tht1",
      passage: "some enjoy (10) ___ the flute together.",
      question: "Choose the best verb for (10):",
      options: ["play", "to play", "playing", "played"],
      answer: 2, tip: "enjoy + V-ing → playing."
    },
    {
      id: "tht1_11", num: "THT1-11", subject: "tht1",
      passage: "people often work (11) ___ than those in the lowlands...",
      question: "Choose the best word for (11):",
      options: ["hard", "harder", "hardest", "hardly"],
      answer: 1, tip: "So sánh hơn với than → harder (chăm chỉ hơn)."
    },
    {
      id: "tht1_12", num: "THT1-12", subject: "tht1",
      passage: "If the weather is good, they (12) ___ have a rich harvest...",
      question: "Choose the best word for (12):",
      options: ["will", "would", "are", "were"],
      answer: 0, tip: "Điều kiện loại 1: will + V."
    },
    {
      id: "tht1_13", num: "THT1-13", subject: "tht1",
      passage: "villagers set up a bamboo pole in front of their houses to chase away bad spirits. At temples, people bring offerings, light incense, and pray for health and longevity. ... Children often carry colourful lanterns... These customs are not only for fun but also help young generations understand and respect their culture.",
      question: "The word “chase away” is closest in meaning to:",
      options: ["keep", "decorate", "drive away", "admire"],
      answer: 2, tip: "chase away = drive away (xua đuổi)."
    },
    {
      id: "tht1_14", num: "THT1-14", subject: "tht1",
      passage: "pray for health and longevity.",
      question: "The word “longevity” is OPPOSITE in meaning to:",
      options: ["health", "short life", "happiness", "success"],
      answer: 1, tip: "longevity (trường thọ) ≠ short life (tuổi thọ ngắn)."
    },
    {
      id: "tht1_15", num: "THT1-15", subject: "tht1",
      passage: "Children often carry colourful lanterns, while adults admire the contestants in traditional costume contests.",
      question: "Which of the following is NOT TRUE according to the passage?",
      options: [
        "People decorate their houses during Tet.",
        "People release carp in coastal festivals.",
        "Children dislike carrying lanterns at festivals.",
        "Festivals help young people learn about tradition."
      ],
      answer: 2, tip: "Sai vì trẻ em thường rước đèn lồng (không phải dislike)."
    },
    {
      id: "tht1_16", num: "THT1-16", subject: "tht1",
      passage: "These customs are not only for fun but also help young generations understand and respect their culture.",
      question: "The word “These customs” in the last sentence refers to:",
      options: ["food and clothes", "family members", "traditional festivals and activities", "coastal areas"],
      answer: 2, tip: "Chỉ các lễ hội và hoạt động truyền thống nhắc trước đó."
    },
    {
      id: "tht1_17", num: "THT1-17", subject: "tht1",
      passage: "EXPLORE A NOMADIC LIFESTYLE!\nIf you enjoy (17) ___ new cultures, this trip is perfect for you. Our guides move (18) ___ than normal tour groups so you will have more time to explore. (19) ___ will greet you at the camp? Friendly local people! The tour (20) ___ start this Saturday if the weather is good.",
      question: "Choose the best verb for (17): “enjoy ___ new cultures”",
      options: ["discover", "to discover", "discovering", "discovered"],
      answer: 2, tip: "enjoy + V-ing → discovering."
    },
    {
      id: "tht1_18", num: "THT1-18", subject: "tht1",
      passage: "Our guides move (18) ___ than normal tour groups...",
      question: "Choose the best word for (18):",
      options: ["slowly", "slow", "slower", "slowest"],
      answer: 2, tip: "So sánh hơn với than → slower."
    },
    {
      id: "tht1_19", num: "THT1-19", subject: "tht1",
      passage: "(19) ___ will greet you at the camp? Friendly local people!",
      question: "Choose the best word for (19):",
      options: ["Who", "When", "Where", "Which"],
      answer: 0, tip: "Trả lời là người → Who."
    },
    {
      id: "tht1_20", num: "THT1-20", subject: "tht1",
      passage: "The tour (20) ___ start this Saturday if the weather is good.",
      question: "Choose the best word for (20):",
      options: ["is", "will", "was", "would"],
      answer: 1, tip: "Điều kiện loại 1 → will start."
    },
    {
      id: "tht1_21", num: "THT1-21", subject: "tht1",
      passage: "A WARM FAMILY REUNION FESTIVAL\nEarly in the morning, my mother cleans the house and prepares (21) ___ for our ancestors. ... I really enjoy (22) ___ young rice with my grandparents... my grandparents feel very happy, (23) ___ the night is busy; the atmosphere is warm and peaceful. ... these traditions will continue (24) ___ the future...",
      question: "Choose the best word for (21): “prepares ___ for our ancestors”",
      options: ["offering", "offerings", "offer", "offered"],
      answer: 1, tip: "Danh từ số nhiều: offerings (lễ vật cúng)."
    },
    {
      id: "tht1_22", num: "THT1-22", subject: "tht1",
      passage: "I really enjoy (22) ___ young rice with my grandparents...",
      question: "Choose the best verb for (22):",
      options: ["eat", "to eat", "eating", "ate"],
      answer: 2, tip: "enjoy + V-ing → eating."
    },
    {
      id: "tht1_23", num: "THT1-23", subject: "tht1",
      passage: "my grandparents feel very happy, (23) ___ the night is busy; the atmosphere is warm and peaceful.",
      question: "Choose the best word for (23):",
      options: ["Because", "Although", "If", "So"],
      answer: 1, tip: "Tương phản: mặc dù buổi tối bận rộn nhưng không khí ấm áp → Although."
    },
    {
      id: "tht1_24", num: "THT1-24", subject: "tht1",
      passage: "I believe these traditions will continue (24) ___ the future...",
      question: "Choose the best preposition for (24):",
      options: ["at", "on", "for", "in"],
      answer: 3, tip: "Cụm cố định: in the future."
    },

    // ===== ĐỀ THT 2 (Q9-Q24; Q5-Q8 chờ MP3) =====
    {
      id: "tht2_9", num: "THT2-9", subject: "tht2",
      passage: "JOIN OUR WEEKEND COUNTRYSIDE EXPERIENCE!\nAre you tired of city noise? Do you fancy (9) ___ fresh air and peaceful scenery? ... (10) ___ you join our trip, you will learn how to catch fish... Our villagers always welcome guests (11) ___ than people in busy towns. Remember, we travel there by (12) ___ coach at 7:00 a.m. sharp.",
      question: "Choose the best verb for (9): “Do you fancy ___ fresh air...?”",
      options: ["experience", "to experience", "experiencing", "experienced"],
      answer: 2, tip: "fancy + V-ing → experiencing."
    },
    {
      id: "tht2_10", num: "THT2-10", subject: "tht2",
      passage: "(10) ___ you join our trip, you will learn how to catch fish in canals...",
      question: "Choose the best word for (10):",
      options: ["Unless", "If", "Although", "Because"],
      answer: 1, tip: "Điều kiện tích cực: nếu tham gia sẽ được học → If."
    },
    {
      id: "tht2_11", num: "THT2-11", subject: "tht2",
      passage: "Our villagers always welcome guests (11) ___ than people in busy towns.",
      question: "Choose the best phrase for (11):",
      options: ["more hospitably", "hospitably", "most hospitably", "as hospitable"],
      answer: 0, tip: "Bổ nghĩa động từ welcome + so sánh hơn (than) → more hospitably."
    },
    {
      id: "tht2_12", num: "THT2-12", subject: "tht2",
      passage: "we travel there by (12) ___ coach at 7:00 a.m. sharp.",
      question: "Choose the best article for (12):",
      options: ["a", "an", "the", "Ø (no article)"],
      answer: 3, tip: "Đi lại bằng phương tiện: by + phương tiện (KHÔNG mạo từ)."
    },
    {
      id: "tht2_13", num: "THT2-13", subject: "tht2",
      passage: "In the northern mountainous regions, many minority people live in stilt houses made from natural materials like wood and bamboo. (13) ___. Inside the house, the kitchen with an open fire is the most important space...",
      question: "Choose the best sentence for (13):",
      options: [
        "These houses stand on strong posts to keep people safe from wild animals",
        "Modern apartments in big cities are becoming much more expensive",
        "Tourists rarely visit mountainous areas because of the cold weather",
        "Farmers usually use combine harvesters to collect rice in the Mekong Delta"
      ],
      answer: 0, tip: "Nối tiếp ý stilt houses (nhà sàn đứng trên cột vững)."
    },
    {
      id: "tht2_14", num: "THT2-14", subject: "tht2",
      passage: "During the day, villagers work hard on terraced fields (14) ___.",
      question: "Choose the best clause for (14):",
      options: [
        "or they surf the Internet in cyber cafes",
        "and raise livestock such as buffaloes and pigs",
        "but they never grow vegetables or fruit trees",
        "so they can buy fast food at convenience stores"
      ],
      answer: 1, tip: "Khớp hoạt động nông nghiệp vùng cao: chăn nuôi trâu, lợn."
    },
    {
      id: "tht2_15", num: "THT2-15", subject: "tht2",
      passage: "Young girls learn how to weave colourful traditional costumes from their mothers, (15) ___.",
      question: "Choose the best clause for (15):",
      options: [
        "whereas boys often help their fathers mend farm tools",
        "because weaving is no longer popular in Viet Nam",
        "unless they want to live in tall concrete buildings",
        "therefore nobody wears traditional clothes at weddings"
      ],
      answer: 0, tip: "Đối chiếu con gái dệt vải — trong khi đó (whereas) con trai sửa nông cụ."
    },
    {
      id: "tht2_16", num: "THT2-16", subject: "tht2",
      passage: "Although modern technology has brought many changes to remote villages, (16) ___.",
      question: "Choose the best clause for (16):",
      options: [
        "ethnic communities have completely forgotten their customs",
        "local residents try their best to keep their traditions alive",
        "children do not go to boarding schools anymore",
        "people stop greeting each other during New Year holidays"
      ],
      answer: 1, tip: "Although mang ý tương phản → vẫn cố giữ gìn truyền thống."
    },
    {
      id: "tht2_17", num: "THT2-17", subject: "tht2",
      passage: "Many students enjoy this way of learning [online learning] because it is convenient and saves travelling time. They can also watch recorded lessons again... However, online learning has several disadvantages. Sitting in front of a computer screen for hours is harmful to students' eyes and causes backache. Moreover, some teenagers find it hard to concentrate...",
      question: "What is the best title for the passage?",
      options: ["How to Use Social Media Safely", "The Pros and Cons of Online Learning", "Modern Technology in Rural Schools", "Ways to Protect Teenagers' Eyesight"],
      answer: 1, tip: "Nói cả ưu điểm và nhược điểm → Pros and Cons of Online Learning."
    },
    {
      id: "tht2_18", num: "THT2-18", subject: "tht2",
      passage: "Many students enjoy this way of learning because it is convenient and saves travelling time.",
      question: "According to the passage, why do many students like online learning?",
      options: ["They do not have to take final exams.", "They can chat with friends during lessons.", "It saves time on travelling and is convenient.", "Teachers give them less homework to do."],
      answer: 2, tip: "Tiện lợi và tiết kiệm thời gian đi lại."
    },
    {
      id: "tht2_19", num: "THT2-19", subject: "tht2",
      passage: "Many students enjoy this way of learning... They can also watch recorded lessons again...",
      question: "The word “They” in line 4 refers to ___.",
      options: ["recorded lessons", "virtual classes", "smartphones", "students"],
      answer: 3, tip: "They = many students."
    },
    {
      id: "tht2_20", num: "THT2-20", subject: "tht2",
      passage: "some teenagers find it hard to concentrate because there are many distractions on social media.",
      question: "The word “concentrate” in line 6 is closest in meaning to ___.",
      options: ["focus", "relax", "connect", "complain"],
      answer: 0, tip: "concentrate = focus (tập trung)."
    },
    {
      id: "tht2_21", num: "THT2-21", subject: "tht2",
      passage: "Worshipping ancestors is one of the most important traditions in Vietnamese culture. Almost every Vietnamese family has an ancestral altar in the most respectful place in their house. On special occasions... family members prepare offerings... They light incense and pray to show their gratitude and respect to their ancestors...",
      question: "What is the main idea of the passage?",
      options: ["How to cook traditional dishes for Tet", "The tradition of ancestor worship in Viet Nam", "Different festivals in the lunar calendar", "Ways to decorate a Vietnamese house"],
      answer: 1, tip: "Truyền thống thờ cúng tổ tiên ở Việt Nam."
    },
    {
      id: "tht2_22", num: "THT2-22", subject: "tht2",
      passage: "Almost every Vietnamese family has an ancestral altar in the most respectful place in their house.",
      question: "Where do Vietnamese families usually place their ancestral altar?",
      options: ["Near the front gate of the house", "In the kitchen next to the open fire", "In the most respectful area of the home", "Inside the communal house of the village"],
      answer: 2, tip: "Nơi trang trọng nhất trong nhà."
    },
    {
      id: "tht2_23", num: "THT2-23", subject: "tht2",
      passage: "family members prepare offerings... They light incense and pray...",
      question: "The word “They” in line 4 refers to ___.",
      options: ["offerings", "ancestors", "lunar months", "family members"],
      answer: 3, tip: "They = family members (thành viên gia đình)."
    },
    {
      id: "tht2_24", num: "THT2-24", subject: "tht2",
      passage: "show their gratitude and respect to their ancestors",
      question: "The word “gratitude” in line 4 is closest in meaning to ___.",
      options: ["thankfulness", "longevity", "excitement", "pressure"],
      answer: 0, tip: "gratitude = thankfulness (lòng biết ơn)."
    }
  ],
  shortAnswers: [
    // BHT Listening (tham khảo — chưa có MP3 gốc)
    { id: "bht_l1", num: "BHT-1..4", subject: "bht", blurNote: false,
      question: "[Listening – chưa có MP3 gốc] BHT Part 1: (1) ___ houses | (2) ___ communal house | (3) skillful at ___ | (4) ___ and flute",
      answerHtml: "Tham khảo theo SGK: (1) {{stilt}} · (2) {{rong}} · (3) {{weaving}} · (4) {{gong}} (cần đối chiếu MP3 gốc).",
      answerPlain: "(1) stilt · (2) rong · (3) weaving · (4) gong (cần đối chiếu MP3)",
      tip: "Gửi thêm file nghe bài Listening nếu có để mình kiểm tra 100%." },
    { id: "nvk_l1", num: "NVK-1..4", subject: "nvk",
      question: "[Listening – chưa có MP3 gốc] NVK Part 1 (Xôi ngũ sắc): (1) ___ the northern... | (2) instead of ___ | (3) ___ basic elements | (4) black or ___",
      answerHtml: "Tham khảo: (1) {{in}} · (2) {{chemicals}} · (3) {{five}} · (4) {{purple / dark blue}} (cần đối chiếu MP3 gốc).",
      answerPlain: "(1) in · (2) chemicals · (3) five · (4) purple (cần đối chiếu MP3)",
      tip: "Xôi ngũ sắc tượng trưng ngũ hành (five basic elements)." },
    { id: "tht1_l5", num: "THT1-5..8", subject: "tht1",
      question: "[Listening – chưa có MP3 gốc] THT1 Part 2 (Mid-Autumn): (5) lanterns, snacks, and ___ | (6) Families and friends ___ | (7) special ___ | (8) can be ___ for months",
      answerHtml: "Tham khảo: (5) {{mooncakes}} · (6) {{gather}} · (7) {{food / treat}} · (8) {{kept}} (cần đối chiếu MP3 gốc).",
      answerPlain: "(5) mooncakes · (6) gather · (7) food/treat · (8) kept (cần đối chiếu MP3)",
      tip: "Cần file nghe gốc để chốt chính xác từng từ." },
    { id: "tht2_l1", num: "THT2-1..4", subject: "tht2",
      question: "[Listening – chưa có MP3 gốc] THT2 Part 1 (Ok Om Bok): (1) ___ calendar | (2) good ___ | (3) young green rice, ___ and flowers | (4) Ngo Boat ___",
      answerHtml: "Tham khảo: (1) {{lunar}} (hoặc Khmer) · (2) {{harvest}} · (3) {{fruits}} · (4) {{Race}} (cần đối chiếu MP3 gốc).",
      answerPlain: "(1) lunar/Khmer · (2) harvest · (3) fruits · (4) Race (cần đối chiếu MP3)",
      tip: "Các câu Q5–Q8 (Minh & Lan stress) cũng cần file MP3 gốc để chọn chính xác." }
  ],
  essays: [
    {
      id: "en_w_bht", num: "Viết BHT", pts: "4 câu", subject: "bht",
      question: "Viết lại câu giữ nguyên nghĩa (Section B – Đề BHT):",
      mnemonic: "Unless = If not | How many + N(s) | fancy + V-ing | A and B",
      bullets: [
        "1. If you don't hurry up, you will be late. → Unless {{you hurry up, you will be late}}.",
        "2. There are 54 ethnic groups in Viet Nam. → How many {{ethnic groups are there in Viet Nam}}?",
        "3. I am interested in reading comic books. → I fancy {{reading comic books}}.",
        "4. Jack likes playing football. He also likes playing badminton. → Jack likes {{playing football and badminton}}."
      ],
      shortPlain: "1. Unless you hurry up, you will be late.\n2. How many ethnic groups are there in Viet Nam?\n3. I fancy reading comic books.\n4. Jack likes playing football and badminton."
    },
    {
      id: "en_w_nvk", num: "Viết NVK", pts: "4 câu", subject: "nvk",
      question: "Viết lại câu giữ nguyên nghĩa (Section B – Đề NVK):",
      mnemonic: "Where do + S + live? | Do + S + V? | Unless | If ... don't",
      bullets: [
        "1. The Hmong people live mainly in the northern mountainous provinces. → Where {{do the Hmong people mainly live}}?",
        "2. Ethnic minority students wear traditional costumes during the spring festival. → Do {{ethnic minority students wear traditional costumes during the spring festival}}?",
        "3. If we do not save electricity at home, our monthly bill will be very high. → Unless {{we save electricity at home, our monthly bill will be very high}}.",
        "4. Eat less fast food, or you will gain weight easily. → If {{you don't eat less fast food, you will gain weight easily}}."
      ],
      shortPlain: "1. Where do the Hmong people mainly live?\n2. Do ethnic minority students wear traditional costumes during the spring festival?\n3. Unless we save electricity at home, our monthly bill will be very high.\n4. If you don't eat less fast food, you will gain weight easily."
    },
    {
      id: "en_w_tht1", num: "Viết THT 1", pts: "4 câu", subject: "tht1",
      question: "Viết lại câu giữ nguyên nghĩa (Section B – Đề THT 1):",
      mnemonic: "Unless | or | How did + S + V? | less ... than",
      bullets: [
        "1. If they don't practise a lot, they will lose the game. → Unless {{they practise a lot, they will lose the game}}.",
        "2. Would you like a cake? Would you like an ice cream? (or) → Would {{you like a cake or an ice cream}}?",
        "3. We went to school by bus. → How {{did you go to school}}?",
        "4. Mai drives more carefully than Tony. → Tony drives {{less carefully than Mai}} (hoặc more carelessly than Mai)."
      ],
      shortPlain: "1. Unless they practise a lot, they will lose the game.\n2. Would you like a cake or an ice cream?\n3. How did you go to school?\n4. Tony drives less carefully than Mai."
    },
    {
      id: "en_w_tht2", num: "Viết THT 2", pts: "4 câu + Đoạn văn", subject: "tht2",
      question: "Viết lại câu dùng từ gợi ý (Q25–Q28, Đề THT 2) & gợi ý viết đoạn văn về Stress (80–100 từ):",
      mnemonic: "keen on + V-ing | more slowly than | unless | ; therefore,",
      bullets: [
        "25. My brother is crazy about playing badminton... (KEEN) → My brother {{is keen on playing badminton with his friends after school}}.",
        "26. A combine harvester harvests rice much faster than farmers do by hand. (SLOWLY) → Farmers harvest rice by hand {{much more slowly than a combine harvester}}.",
        "27. If you don't hurry up, you will miss the opening ceremony... (UNLESS) → You will miss {{the opening ceremony of the festival unless you hurry up}}.",
        "28. Mai wanted to concentrate on her midterm test, so she turned off her phone. (THEREFORE) → Mai wanted to concentrate on her midterm test; {{therefore, she turned off her phone}}.",
        "Đoạn văn mẫu (Stress ~85 từ): Nowadays, many teenagers feel stressed because of {{exams, too much homework, and parents' expectations}}. Stress makes me feel {{tired, worried, and unable to sleep well}}. To reduce stress, I usually {{make a weekly study schedule}} to manage my time better. I also {{play badminton}}, listen to music, and talk with my friends or parents. Moreover, I try to {{get enough sleep}} and limit my screen time. These habits help me stay calm and study more effectively."
      ],
      shortPlain: "25. ...is keen on playing badminton with his friends after school.\n26. ...much more slowly than a combine harvester.\n27. ...the opening ceremony of the festival unless you hurry up.\n28. ...; therefore, she turned off her phone.\nĐoạn văn: Causes (exams, homework, expectations) → Effects (tired, poor sleep) → Solutions (schedule, sports, sleep, talk to family)."
    }
  ],
  writingTopics: [
    {
      id: "en_wt_online",
      subject: "tht1",
      title: "Disadvantages of online learning",
      points: "1,5 điểm",
      targetWords: [80, 100],
      prompt: "Write a paragraph (80 - 100 words) about the disadvantages of online learning (1,5 points).",
      ideas: [
        "Students are easily distracted at home.",
        "It is hard to concentrate on online lessons.",
        "There is little interaction between teachers and students.",
        "Studying online is bad for students’ eyes. (ý gốc trong phiếu ghi 'eye' — nên viết 'eyes')"
      ],
      mnemonic: "Mở (many disadvantages) → Firstly (easily distracted: phones, TV, games, family) → Secondly (hard to concentrate: bored, computer) → Finally (little interaction: communicate directly) → Kết (To sum up)",
      sampleText: "There are many disadvantages of online learning. Firstly, students are easily distracted at home. For example, there are many distractions such as mobile phones, television, games or family members. Secondly, it is hard to concentrate on online lessons. For example, students may feel bored or lose their attention when studying in front of a computer for a long time. Finally, there is little interaction between teachers and students. Students cannot communicate directly with their teachers or classmates. To sum up, we have a lot of disadvantages of online learning.",
      clozeText: "There are many {{disadvantages of online learning}}. {{Firstly}}, students are {{easily distracted at home}}. For example, there are many distractions such as {{mobile phones, television, games or family members}}. {{Secondly}}, it is {{hard to concentrate}} on online lessons. For example, students may {{feel bored or lose their attention}} when studying in front of a computer for a long time. {{Finally}}, there is {{little interaction}} between teachers and students. Students cannot {{communicate directly}} with their teachers or classmates. {{To sum up}}, we have a lot of disadvantages of online learning.",
      translation: "Có nhiều bất lợi của việc học trực tuyến. Thứ nhất, học sinh dễ bị xao nhãng ở nhà. Ví dụ, có nhiều thứ gây mất tập trung như điện thoại di động, ti vi, trò chơi điện tử hoặc các thành viên trong gia đình. Thứ hai, rất khó để tập trung vào các bài học trực tuyến. Ví dụ, học sinh có thể cảm thấy chán hoặc mất sự chú ý khi học trước máy tính trong thời gian dài. Cuối cùng, có ít sự tương tác giữa giáo viên và học sinh. Học sinh không thể giao tiếp trực tiếp với giáo viên hoặc bạn cùng lớp. Tóm lại, chúng ta gặp rất nhiều bất lợi của việc học trực tuyến.",
      note: "Đã chỉnh nhẹ lỗi viết hoa sau dấu phẩy (Firstly, students...) và thêm dấu chấm cuối đoạn cho chuẩn ngữ pháp bài thi."
    },
    {
      id: "en_wt_stress",
      subject: "tht2",
      title: "Teenage stress (Causes & Solutions)",
      points: "Đề THT 2",
      targetWords: [80, 100],
      prompt: "Write a paragraph (80 - 100 words) about stress that teenagers face and how you reduce it.",
      ideas: [
        "Causes: exams, too much homework, parents' expectations.",
        "Effects: tired, worried, unable to sleep well.",
        "Solutions: weekly study schedule, play sports, listen to music, get enough sleep."
      ],
      mnemonic: "Mở (stressed because of...) → Effects (tired, worried, sleep) → Solutions (schedule + badminton/music/talk + sleep/limit screen) → Kết (stay calm, study effectively)",
      sampleText: "Nowadays, many teenagers feel stressed because of exams, too much homework, and parents' expectations. Stress makes me feel tired, worried, and unable to sleep well. To reduce stress, I usually make a weekly study schedule to manage my time better. I also play badminton, listen to music, and talk with my friends or parents. Moreover, I try to get enough sleep and limit my screen time. These habits help me stay calm and study more effectively.",
      clozeText: "Nowadays, many teenagers feel stressed because of {{exams, too much homework, and parents' expectations}}. Stress makes me feel {{tired, worried, and unable to sleep well}}. To reduce stress, I usually {{make a weekly study schedule}} to manage my time better. I also {{play badminton}}, listen to music, and talk with my friends or parents. Moreover, I try to {{get enough sleep}} and limit my screen time. These habits help me {{stay calm and study more effectively}}.",
      translation: "Ngày nay, nhiều thanh thiếu niên cảm thấy căng thẳng vì kỳ thi, quá nhiều bài tập về nhà và kỳ vọng của cha mẹ. Căng thẳng khiến em cảm thấy mệt mỏi, lo lắng và không ngủ ngon. Để giảm căng thẳng, em thường lập thời khóa biểu học tập hàng tuần để quản lý thời gian tốt hơn. Em cũng chơi cầu lông, nghe nhạc và trò chuyện với bạn bè hoặc cha mẹ. Hơn nữa, em cố gắng ngủ đủ giấc và hạn chế thời gian dùng màn hình. Những thói quen này giúp em giữ bình tĩnh và học tập hiệu quả hơn."
    }
  ]
});
