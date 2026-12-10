/**
 * Dữ liệu Ngữ pháp chuẩn HSK 5 & HSK 6 (30 mẫu cấu trúc cao cấp)
 */
(function (root) {
  'use strict';
  root.GrammarData = root.GrammarData || [];
  const items = [
  {
    "id": "gr_hsk5_01",
    "level": "HSK 5",
    "title": "Thà... chứ không...: 宁可...也不... (nìngkě...yě bù...)",
    "formula": "Chủ ngữ + 宁可 + A，也不 + B",
    "usage": "Biểu thị sự lựa chọn dứt khoát giữa hai phương án bất lợi: thà chấp nhận A còn hơn làm B.",
    "note": "Mang sắc thái ý chí kiên quyết.",
    "examples": [
      { "hanzi": "我宁可多花时间复习，也不想考试不及格。", "pinyin": "Wǒ nìngkě duō huā shíjiān fùxí, yě bù xiǎng kǎoshì bù jígé.", "meaning": "Tôi thà dành thêm thời gian ôn tập chứ không muốn thi trượt." },
      { "hanzi": "他宁可自己吃苦，也不让家人受委屈。", "pinyin": "Tā nìngkě zìjǐ chīkǔ, yě bú ràng jiārén shòu wěiqu.", "meaning": "Anh ấy thà tự mình chịu khổ chứ không để người nhà chịu ấm ức." }
    ],
    "quiz": {
      "question": "Hoàn thành câu: '她___走路上班，也不愿意在路上堵车。'",
      "options": ["宁可", "与其", "即使", "固然"],
      "answerIndex": 0,
      "explanation": "Cấu trúc cố định: 宁可...也不..."
    }
  },
  {
    "id": "gr_hsk5_02",
    "level": "HSK 5",
    "title": "Thay vì... chi bằng...: 与其...不如... (yǔqí...bùrú...)",
    "formula": "与其 + A，不如 + B",
    "usage": "So sánh hai lựa chọn và khuyên nên chọn phương án B tốt hơn ('thay vì A, chi bằng B').",
    "note": "Khác với 宁可 (chọn cái ít xấu hơn), 与其...不如... thiên về khuyên giải pháp tối ưu.",
    "examples": [
      { "hanzi": "与其死记硬背，不如在对话中灵活运用。", "pinyin": "Yǔqí sǐjì-yìngbèi, bùrú zài duìhuà zhōng línghuó yùnyòng.", "meaning": "Thay vì học vẹt, chi bằng vận dụng linh hoạt trong hội thoại." },
      { "hanzi": "与其抱怨困难，不如立刻想办法解决。", "pinyin": "Yǔqí bàoyuàn kùnnan, bùrú lìkè xiǎng bànfǎ jiějué.", "meaning": "Thay vì phàn nàn khó khăn, chi bằng lập tức tìm cách giải quyết." }
    ],
    "quiz": {
      "question": "Điền từ tương ứng: '与其在家看手机，___出去运动一下。'",
      "options": ["不如", "也不", "不如说", "倒是"],
      "answerIndex": 0,
      "explanation": "Cấu trúc cố định: 与其...不如..."
    }
  },
  {
    "id": "gr_hsk5_03",
    "level": "HSK 5",
    "title": "Cố nhiên... nhưng...: 固然...但是... (gùrán...dànshì...)",
    "formula": "[Vế 1] 固然 + [Ưu điểm/Sự thật]，但是/然而 + [Mặt hạn chế]",
    "usage": "Thừa nhận mặt đúng hoặc ưu điểm ở vế 1 trước khi chuyển sang nhấn mạnh điểm cần lưu ý ở vế 2 (trang trọng hơn 虽然).",
    "note": "Thường dùng trong văn nghị luận, bình luận.",
    "examples": [
      { "hanzi": "语法规则固然重要，但多开口练习同样关键。", "pinyin": "Yǔfǎ guīzé gùrán zhòngyào, dàn duō kāikǒu liànxí tóngyàng guānjiàn.", "meaning": "Quy tắc ngữ pháp cố nhiên quan trọng, nhưng chịu khó mở miệng luyện tập cũng then chốt không kém." }
    ],
    "quiz": {
      "question": "Chọn cặp liên từ văn viết phù hợp nhất: '分数___重要，然而综合能力更重要。'",
      "options": ["固然", "哪怕", "除非", "何必"],
      "answerIndex": 0,
      "explanation": "固然...然而... thừa nhận điểm đúng rồi chuyển ý."
    }
  },
  {
    "id": "gr_hsk5_04",
    "level": "HSK 5",
    "title": "Trừ phi... nếu không thì...: 除非...否则/才...",
    "formula": "除非 + [Điều kiện duy nhất]，才... / 否则...",
    "usage": "Đưa ra điều kiện duy nhất bắt buộc ('trừ phi... mới...' hoặc 'trừ phi..., nếu không thì...').",
    "note": "Chú ý hai vế đảo nghĩa tùy vào từ nối sau là 才 hay 否则.",
    "examples": [
      { "hanzi": "除非你亲自去问，否则没人知道答案。", "pinyin": "Chúfēi nǐ qīnzì qù wèn, fǒuzé méirén zhīdào dá'àn.", "meaning": "Trừ phi bạn đích thân đi hỏi, nếu không chẳng ai biết đáp án." },
      { "hanzi": "除非每天坚持，才能练就一口流利的中文。", "pinyin": "Chúfēi měitiān jiānchí, cái néng liànjiù yì kǒu liúlì de Zhōngwén.", "meaning": "Trừ phi kiên trì mỗi ngày, mới có thể luyện được khẩu ngữ tiếng Trung lưu loát." }
    ],
    "quiz": {
      "question": "Hoàn thành câu: '___下大雨，否则运动会照常进行。'",
      "options": ["除非", "既然", "无论", "即使"],
      "answerIndex": 0,
      "explanation": "除非...否则... ('trừ phi..., nếu không thì...')."
    }
  },
  {
    "id": "gr_hsk5_05",
    "level": "HSK 5",
    "title": "Hà tất phải: 何必 (hébì) & Đâu có: 何尝 (hécháng)",
    "formula": "何必 + Động từ (+ 呢)？",
    "usage": "何必 dùng trong câu phản vấn mang ý khuyên nhủ ('hà tất phải... làm gì?').",
    "note": "Mang sắc thái phủ định: 何必紧张 = 不必紧张 (không cần phải căng thẳng).",
    "examples": [
      { "hanzi": "既然已经尽力了，何必过分自责呢？", "pinyin": "Jìrán yǐjīng jìnlì le, hébì guòfèn zìzé ne?", "meaning": "Đã cố gắng hết sức rồi, hà tất phải tự trách quá mức chứ?" },
      { "hanzi": "这么近的路，走过去就行，何必打车呢？", "pinyin": "Zhème jìn de lù, zǒu guòqù jiù xíng, hébì dǎchē ne?", "meaning": "Đoạn đường gần thế này, đi bộ qua là được, hà tất phải bắt taxi?" }
    ],
    "quiz": {
      "question": "Câu '何必着急呢？' có ý nghĩa tương đương với:",
      "options": ["没必要着急。", "一定要着急。", "刚才很着急。", "难道不着急吗？"],
      "answerIndex": 0,
      "explanation": "何必 + V = 不必 / 没必要 (không cần thiết phải...)."
    }
  },
  {
    "id": "gr_hsk5_06",
    "level": "HSK 5",
    "title": "Lẽ nào: 难道 (nándào)",
    "formula": "难道 + [Mệnh đề] + (吗)？",
    "usage": "Tăng cường ngữ khí phản vấn ('Lẽ nào... sao?'). Câu khẳng định mang ý phủ định, câu phủ định mang ý khẳng định.",
    "note": "Có thể đứng trước hoặc sau chủ ngữ.",
    "examples": [
      { "hanzi": "难道你忘记明天的演讲比赛了吗？", "pinyin": "Nándào nǐ wàngjì míngtiān de yǎnjiǎng bǐsài le ma?", "meaning": "Lẽ nào bạn quên cuộc thi hùng biện ngày mai rồi sao?" },
      { "hanzi": "难道这不是一个好办法吗？", "pinyin": "Nándào zhè bú shì yígè hǎo bànfǎ ma?", "meaning": "Lẽ nào đây không phải là một cách hay sao? (Khẳng định đây là cách hay)." }
    ],
    "quiz": {
      "question": "Điền từ vào câu phản vấn: '___这么简单的拼音你都不会拼吗？'",
      "options": ["难道", "竟然", "否则", "终于"],
      "answerIndex": 0,
      "explanation": "难道...吗？ dùng để hỏi vặn lại với sắc thái ngạc nhiên."
    }
  },
  {
    "id": "gr_hsk5_07",
    "level": "HSK 5",
    "title": "Cho dù / Ngay cả khi: 哪怕 (nǎpà)",
    "formula": "哪怕 + [Giả thiết khó khăn nhất]，也 + [Kết quả]",
    "usage": "Nhấn mạnh hơn cả 即使, chỉ cần có một tia hy vọng hoặc dù gặp trở ngại lớn nhất cũng vẫn làm.",
    "note": "Thường đi kèm 也 hoặc 都.",
    "examples": [
      { "hanzi": "哪怕每天只学五个词，一年也能记住近两千个。", "pinyin": "Nǎpà měitiān zhǐ xué wǔ ge cí, yì nián yě néng jìzhù jìn liǎngqiān ge.", "meaning": "Cho dù mỗi ngày chỉ học 5 từ, một năm cũng có thể nhớ gần 2.000 từ." }
    ],
    "quiz": {
      "question": "Hoàn thành câu: '___只有百分之一的希望，我们也要全力以赴。'",
      "options": ["哪怕", "既然", "因为", "由于"],
      "answerIndex": 0,
      "explanation": "哪怕...也... nhấn mạnh tình huống cực đoan 'dù chỉ 1% hy vọng'."
    }
  },
  {
    "id": "gr_hsk5_08",
    "level": "HSK 5",
    "title": "Dẫn nguyên nhân trang trọng: 由于 (yóuyú) & 因此 (yīncǐ)",
    "formula": "由于 + [Nguyên nhân]，因此 / 因而 + [Kết quả]",
    "usage": "Cặp từ nhân quả dùng trong văn viết, báo cáo, phát biểu trang trọng ('Do..., vì vậy...').",
    "note": "由于 có thể đi với 所以, nhưng đi với 因此 chuẩn văn phong HSK 5–6 hơn.",
    "examples": [
      { "hanzi": "由于天气原因，航班延误了两小时，因此会议推迟举行。", "pinyin": "Yóuyú tiānqì yuányīn, hángbān yánwù le liǎng xiǎoshí, yīncǐ huìyì tuīchí jǔxíng.", "meaning": "Do lý do thời tiết, chuyến bay bị hoãn hai tiếng, vì vậy cuộc họp dời lại." }
    ],
    "quiz": {
      "question": "Điền từ nối trang trọng: '由于准备充分，___他在面试中表现从容。'",
      "options": ["因此", "但是", "否则", "即使"],
      "answerIndex": 0,
      "explanation": "由于...因此... là cặp liên từ nhân quả chuẩn văn viết."
    }
  },
  {
    "id": "gr_hsk5_09",
    "level": "HSK 5",
    "title": "Miễn cưỡng / Dẫn tới hệ quả: 从而 (cóng'ér) & 进而 (jìn'ér)",
    "formula": "[Hành động/Điều kiện]，从而 / 进而 + [Kết quả/Bước tiến tiếp theo]",
    "usage": "从而 biểu thị kết quả đạt được ('từ đó mà...'). 进而 biểu thị bước phát triển sâu hơn ('tiến thêm một bước nữa mà...').",
    "note": "Chỉ dùng giữa hai vế của một câu, không đứng đầu đoạn.",
    "examples": [
      { "hanzi": "每天跟读模仿，从而显著提高了发音准确率。", "pinyin": "Měitiān gēndú mófǎng, cóng'ér xiǎnzhù tígāo le fāyīn zhǔnquèlǜ.", "meaning": "Mỗi ngày đọc nhại bắt chước, từ đó nâng cao rõ rệt tỷ lệ phát âm chuẩn." }
    ],
    "quiz": {
      "question": "Điền từ biểu thị kết quả đạt được: '通过归纳错题，___避免再次犯错。'",
      "options": ["从而", "然而", "否则", "况且"],
      "answerIndex": 0,
      "explanation": "从而 nối phương pháp với kết quả đạt được."
    }
  },
  {
    "id": "gr_hsk5_10",
    "level": "HSK 5",
    "title": "Huống chi: 何况 (hékuàng) & 况且 (kuàngqiě)",
    "formula": "[Vế 1]，更何况 + [Vế 2 (mức độ cao hơn)]？",
    "usage": "Dùng phép suy luận tăng tiến để nhấn mạnh ('đến A còn như vậy, huống hồ gì B').",
    "note": "Thường dùng trong câu hỏi phản vấn hoặc giải thích lý do bổ sung.",
    "examples": [
      { "hanzi": "连本地人都容易读错，何况是初学者呢？", "pinyin": "Lián běndìrén dōu róngyì dú cuò, hékuàng shì chūxuézhě ne?", "meaning": "Ngay cả người bản địa còn dễ đọc nhầm, huống chi là người mới học?" }
    ],
    "quiz": {
      "question": "Hoàn thành câu: '大人都觉得冷，___小孩子呢？'",
      "options": ["更何况", "除非", "哪怕", "既然"],
      "answerIndex": 0,
      "explanation": "更何况 nhấn mạnh 'huống hồ là...'."
    }
  },
  {
    "id": "gr_hsk5_11",
    "level": "HSK 5",
    "title": "Khó tránh khỏi: 难免 (nánmiǎn)",
    "formula": "Chủ ngữ + 难免 + (会) + Động từ/Tính từ",
    "usage": "Diễn tả điều gì đó khó tránh được trong quá trình thực hiện ('khó tránh khỏi').",
    "note": "Mang tính an ủi, thông cảm khách quan.",
    "examples": [
      { "hanzi": "刚开始开口说外语，难免会有些紧张。", "pinyin": "Gāng kāishǐ kāikǒu shuō wàiyǔ, nánmiǎn huì yǒuxiē jǐnzhāng.", "meaning": "Mới bắt đầu mở miệng nói ngoại ngữ, khó tránh khỏi hơi căng thẳng." }
    ],
    "quiz": {
      "question": "Điền từ thích hợp: '工作忙的时候，___会感到疲劳。'",
      "options": ["难免", "绝对", "居然", "究竟"],
      "answerIndex": 0,
      "explanation": "难免 diễn tả điều tự nhiên khó tránh khỏi."
    }
  },
  {
    "id": "gr_hsk5_12",
    "level": "HSK 5",
    "title": "Cũng may / May mà: 幸亏 (xìngkuī) & 多亏 (duōkuī)",
    "formula": "幸亏 / 多亏 + [Điều may mắn]，不然 / 否则 + [Hậu quả]",
    "usage": "幸亏 nhấn mạnh sự may mắn tránh được điều xấu. 多亏 nhấn mạnh sự biết ơn nhờ có ai/cái gì mà thành công.",
    "note": "Thường đứng đầu câu.",
    "examples": [
      { "hanzi": "多亏了你的提醒，我才没忘记带护照。", "pinyin": "Duōkuī le nǐ de tíxǐng, wǒ cái méi wàngjì dài hùzhào.", "meaning": "Nhờ có lời nhắc của bạn mà tôi không quên mang hộ chiếu." },
      { "hanzi": "幸亏带了雨伞，不然就被淋湿了。", "pinyin": "Xìngkuī dài le yǔsǎn, bùrán jiù bèi lín shī le.", "meaning": "May mà mang theo ô, nếu không đã bị ướt hết rồi." }
    ],
    "quiz": {
      "question": "Biểu thị lòng biết ơn ('Nhờ có thầy giáo hướng dẫn...'):",
      "options": ["多亏了老师的指导", "难免老师的指导", "何必老师的指导", "宁可老师的指导"],
      "answerIndex": 0,
      "explanation": "多亏了... biểu thị 'nhờ có...'."
    }
  },
  {
    "id": "gr_hsk5_13",
    "level": "HSK 5",
    "title": "Mỗi khi / Hễ đến: 每当...总/就...",
    "formula": "每当 + [Thời điểm/Hoàn cảnh]，Chủ ngữ + 总(是) / 就 + Động từ",
    "usage": "Diễn tả một thói quen, quy luật hoặc cảm xúc lặp lại mỗi khi thời điểm/sự kiện đó đến.",
    "note": "Khá trang trọng hơn 每次.",
    "examples": [
      { "hanzi": "每当听到这首歌，我就会想起大学时光。", "pinyin": "Měidāng tīngdào zhè shǒu gē, wǒ jiù huì xiǎngqǐ dàxué shíguāng.", "meaning": "Mỗi khi nghe thấy bài hát này, tôi lại nhớ về thời đại học." }
    ],
    "quiz": {
      "question": "Hoàn thành câu: '___春节来临，大街小巷都张灯结彩。'",
      "options": ["每当", "自从", "由于", "除非"],
      "answerIndex": 0,
      "explanation": "每当 chỉ 'mỗi khi...'."
    }
  },
  {
    "id": "gr_hsk5_14",
    "level": "HSK 5",
    "title": "Kể từ khi: 自从...以来 (zìcóng...yǐlái)",
    "formula": "自从 + [Mốc thời gian/Sự kiện] + 以来，[Sự thay đổi]",
    "usage": "Chỉ khoảng thời gian tính từ một mốc trong quá khứ kéo dài đến hiện tại.",
    "note": "Thường đi kèm 以来 hoặc 以后.",
    "examples": [
      { "hanzi": "自从使用了这个学习软件以来，我的听写成绩进步很大。", "pinyin": "Zìcóng shǐyòng le zhège xuéxí ruǎnjiàn yǐlái, wǒ de tīngxiě chéngjì jìnbù hěn dà.", "meaning": "Kể từ khi dùng phần mềm học tập này, điểm nghe chép của tôi tiến bộ rất nhiều." }
    ],
    "quiz": {
      "question": "Điền từ nối: '___来到北京以后，我交到了很多新朋友。'",
      "options": ["自从", "即使", "与其", "固然"],
      "answerIndex": 0,
      "explanation": "自从...以后 / 以来 diễn tả 'kể từ khi...'."
    }
  },
  {
    "id": "gr_hsk5_15",
    "level": "HSK 5",
    "title": "Tiện thể / Nhân dịp: 顺便 (shùnbiàn)",
    "formula": "Chủ ngữ + Động từ 1，顺便 + Động từ 2",
    "usage": "Nhân tiện làm việc chính thì làm luôn việc phụ khác cho tiết kiệm công sức.",
    "note": "Đứng trước động từ thứ hai.",
    "examples": [
      { "hanzi": "我去超市买菜，顺便帮妈妈寄了封信。", "pinyin": "Wǒ qù chāoshì mǎi cài, shùnbiàn bāng māma jì le fēng xìn.", "meaning": "Tôi đi siêu thị mua rau, tiện thể giúp mẹ gửi một bức thư." }
    ],
    "quiz": {
      "question": "Hoàn thành câu: '你下楼的时候，___把垃圾带下去吧。'",
      "options": ["顺便", "顺手", "几乎", "难道"],
      "answerIndex": 0,
      "explanation": "顺便 mang nghĩa 'tiện thể'."
    }
  },
  {
    "id": "gr_hsk6_01",
    "level": "HSK 6",
    "title": "Sở dĩ... là vì...: 之所以...是因为...",
    "formula": "[Kết quả] 之所以 + [Sự việc]，是因为 + [Nguyên nhân]",
    "usage": "Cấu trúc đảo ngược nhân-quả trang trọng trong văn viết và hùng biện: nêu kết quả trước, sau đó giải thích nguyên nhân sâu xa.",
    "note": "Không dùng 因为 thay cho 是因为 khi có 之所以.",
    "examples": [
      { "hanzi": "他之所以能脱颖而出，是因为平时积累极为扎实。", "pinyin": "Tā zhīsuǒyǐ néng tuōyǐng-érchū, shì yīnwèi píngshí jīlěi jíwéi zhāshi.", "meaning": "Sở dĩ cậu ấy có thể tỏa sáng nổi bật là vì sự tích lũy hằng ngày vô cùng vững chắc." }
    ],
    "quiz": {
      "question": "Hoàn thành cấu trúc văn viết HSK 6: '这部作品之所以经典，___它深刻反映了人性。'",
      "options": ["是因为", "所以", "从而", "尽管"],
      "answerIndex": 0,
      "explanation": "Cấu trúc cố định: 之所以...是因为..."
    }
  },
  {
    "id": "gr_hsk6_02",
    "level": "HSK 6",
    "title": "Không phải là... (phủ định trang trọng): 并非 (bìngfēi)",
    "formula": "Chủ ngữ + 并非 + [Điều phủ nhận]，而是 + [Thực tế]",
    "usage": "Phủ định một nhận định sai lầm phổ biến một cách lịch sự, học thuật ('không phải là / đâu phải').",
    "note": "Tương đương 不是, nhưng sắc thái văn viết cao cấp hơn.",
    "examples": [
      { "hanzi": "记忆词汇并非一朝一夕之功，而需要长期坚持。", "pinyin": "Jìyì cíhuì bìngfēi yìzhāo-yìxī zhī gōng, ér xūyào chángqī jiānchí.", "meaning": "Ghi nhớ từ vựng không phải chuyện một sớm một chiều, mà đòi hỏi sự kiên trì dài lâu." }
    ],
    "quiz": {
      "question": "Điền từ văn viết tương đương 不是: '成功___偶然，而是汗水的结晶。'",
      "options": ["并非", "何必", "未免", "莫非"],
      "answerIndex": 0,
      "explanation": "并非 mang nghĩa 'không phải là', dùng trong văn viết trang trọng."
    }
  },
  {
    "id": "gr_hsk6_03",
    "level": "HSK 6",
    "title": "Thậm chí / Đến mức: 乃至 (nǎizhì) & 甚至于",
    "formula": "A、B 乃至 C",
    "usage": "Mở rộng phạm vi tăng tiến từ nhỏ đến lớn, từ địa phương đến toàn cầu ('cho đến, thậm chí').",
    "note": "Thường nối danh từ hoặc cụm danh từ cấp độ tăng dần.",
    "examples": [
      { "hanzi": "这种教学理念在全国乃至全球范围内得到了推广。", "pinyin": "Zhè zhǒng jiàoxué lǐniàn zài quánguó nǎizhì quánqiú fànwéi nèi dédào le tuīguǎng.", "meaning": "Tư tưởng giảng dạy này đã được nhân rộng trên phạm vi toàn quốc thậm chí toàn cầu." }
    ],
    "quiz": {
      "question": "Hoàn thành câu tăng tiến phạm vi: '这项技术改变了个人、企业___整个社会的生活方式。'",
      "options": ["乃至", "以及", "否则", "即使"],
      "answerIndex": 0,
      "explanation": "乃至 nối phạm vi mở rộng từ cá nhân → doanh nghiệp → toàn xã hội."
    }
  },
  {
    "id": "gr_hsk6_04",
    "level": "HSK 6",
    "title": "Từ đó có thể thấy: 由此可见 (yóucǐ kějiàn)",
    "formula": "[Luận cứ / Dữ liệu]，由此可见，[Kết luận]",
    "usage": "Dùng để tổng kết và rút ra kết luận logic sau khi đã trình bày chứng cứ hoặc ví dụ.",
    "note": "Thường đứng đầu câu kết luận.",
    "examples": [
      { "hanzi": "每天听写二十分钟的学生平均分高出25%，由此可见，听力训练至关重要。", "pinyin": "Měitiān tīngxiě èrshí fēnzhōng de xuésheng píngjūnfēn gāochū 25%, yóucǐ kějiàn, tīnglì xùnliàn zhìguān zhòngyào.", "meaning": "Học sinh nghe chép 20 phút mỗi ngày có điểm TB cao hơn 25%, từ đó có thể thấy việc luyện nghe vô cùng quan trọng." }
    ],
    "quiz": {
      "question": "Cụm từ nào dùng để rút ra kết luận từ bằng chứng phía trước?",
      "options": ["由此可见", "言外之意", "总而言之", "换句话说"],
      "answerIndex": 0,
      "explanation": "由此可见 = 'từ đó có thể thấy'."
    }
  },
  {
    "id": "gr_hsk6_05",
    "level": "HSK 6",
    "title": "Có phần quá...: 未免 (wèimiǎn)",
    "formula": "Chủ ngữ + 未免 + (有点儿) + Tính từ tiêu cực",
    "usage": "Đánh giá một hành động hay nhận xét là hơi quá mức, không thích hợp lắm ('e rằng hơi quá...').",
    "note": "Giảm nhẹ sắc thái phê bình, lịch sự và uyển chuyển.",
    "examples": [
      { "hanzi": "仅仅因为一次失误就全盘否定自己，未免太苛刻了。", "pinyin": "Jǐnjǐn yīnwèi yí cì shīwù jiù quánpán fǒudìng zìjǐ, wèimiǎn tài kēkè le.", "meaning": "Chỉ vì một lần sơ suất mà phủ nhận hoàn toàn bản thân thì e rằng hơi quá khắt khe rồi." }
    ],
    "quiz": {
      "question": "Điền từ mang sắc thái đánh giá nhẹ nhàng 'hơi quá': '只学了三天就想考六级，___太急躁了。'",
      "options": ["未免", "并非", "必然", "究竟"],
      "answerIndex": 0,
      "explanation": "未免 + 太 + Adj: e rằng hơi quá..."
    }
  },
  {
    "id": "gr_hsk6_06",
    "level": "HSK 6",
    "title": "Bàn luận chung / Nói chung: 总而言之 (zǒng'éryánzhī)",
    "formula": "总而言之 / 简而言之，[Câu kết luận tóm gọn]",
    "usage": "总而言之 ('tóm lại mà nói'), 简而言之 ('nói ngắn gọn lại'). Dùng để chốt lại đoạn văn nghị luận hoặc bài thuyết trình.",
    "note": "Đứng đầu câu cuối cùng của đoạn hoặc bài nói.",
    "examples": [
      { "hanzi": "总而言之，兴趣是最好的老师，坚持是最强的动力。", "pinyin": "Zǒng'éryánzhī, xìngqù shì zuìhǎo de lǎoshī, jiānchí shì zuìqiáng de dònglì.", "meaning": "Tóm lại mà nói, hứng thú là người thầy tốt nhất, còn kiên trì là động lực mạnh mẽ nhất." }
    ],
    "quiz": {
      "question": "Cụm thành ngữ nào có nghĩa 'Tóm lại mà nói'?",
      "options": ["总而言之", "除此之外", "不言而喻", "不可思议"],
      "answerIndex": 0,
      "explanation": "总而言之 = Tóm lại mà nói."
    }
  },
  {
    "id": "gr_hsk6_07",
    "level": "HSK 6",
    "title": "Dùng làm cơ sở / Lấy... làm...: 以...为... (yǐ...wéi...)",
    "formula": "以 + A + 为 + B (lấy A làm B)",
    "usage": "Cấu trúc cổ điển súc tích trong văn viết ('lấy A làm tiêu chuẩn/mục tiêu/trọng tâm B').",
    "note": "Ví dụ phổ biến: 以人为本 (lấy con người làm gốc), 以大局为重 (lấy đại cục làm trọng).",
    "examples": [
      { "hanzi": "本课程以培养实际交际能力为主要目标。", "pinyin": "Běn kèchéng yǐ péiyǎng shíjì jiāojì nénglì wéi zhǔyào mùbiāo.", "meaning": "Khóa học này lấy việc bồi dưỡng năng lực giao tiếp thực tế làm mục tiêu chính." }
    ],
    "quiz": {
      "question": "Hoàn thành mẫu câu: '我们要___科学方法为指导。'",
      "options": ["以", "把", "被", "从"],
      "answerIndex": 0,
      "explanation": "Cấu trúc cố định: 以...为..."
    }
  },
  {
    "id": "gr_hsk6_08",
    "level": "HSK 6",
    "title": "Không ngừng... hơn nữa...: 愈发 (yùfā) / 越发",
    "formula": "Chủ ngữ + 愈发 + Tính từ / Động từ tâm lý",
    "usage": "Mang nghĩa 'càng thêm, ngày càng' (sắc thái văn học, trang trọng hơn 越来越).",
    "note": "Thường dùng với tính từ 2 âm tiết.",
    "examples": [
      { "hanzi": "经过系统训练，他的表达愈发从容自信。", "pinyin": "Jīngguò xìtǒng xùnliàn, tā de biǎodá yùfā cóngróng zìxìn.", "meaning": "Sau khi được rèn luyện có hệ thống, cách diễn đạt của cậu ấy càng thêm ung dung tự tin." }
    ],
    "quiz": {
      "question": "Từ nào đồng nghĩa văn viết với 越来越?",
      "options": ["愈发", "未免", "莫非", "幸亏"],
      "answerIndex": 0,
      "explanation": "愈发 = càng thêm, ngày càng."
    }
  },
  {
    "id": "gr_hsk6_09",
    "level": "HSK 6",
    "title": "Chỉ khi... mới...: 唯有...方能... (wéiyǒu...fāngnéng...)",
    "formula": "唯有 + [Điều kiện]，方能 + [Kết quả]",
    "usage": "Biến thể văn viết trang trọng của 只有...才能... ('chỉ có... mới có thể...').",
    "note": "Thường xuất hiện trong châm ngôn, bài luận, diễn văn.",
    "examples": [
      { "hanzi": "唯有厚积薄发，方能在关键时刻脱颖而出。", "pinyin": "Wéiyǒu hòujī-bófā, fāngnéng zài guānjiàn shíkè tuōyǐng-érchū.", "meaning": "Chỉ có tích lũy dày dặn mới có thể tỏa sáng vào thời khắc then chốt." }
    ],
    "quiz": {
      "question": "Cặp từ văn viết tương đương 只有...才能... là:",
      "options": ["唯有...方能...", "固然...但是...", "与其...不如...", "之所以...是因为..."],
      "answerIndex": 0,
      "explanation": "唯有...方能... là dạng trang trọng của 只有...才能..."
    }
  },
  {
    "id": "gr_hsk6_10",
    "level": "HSK 6",
    "title": "Phỏng đoán nghi vấn: 莫非 (mòfēi) - Chẳng lẽ",
    "formula": "莫非 + [Suy đoán bất ngờ] + 不成？",
    "usage": "Đặt câu hỏi phỏng đoán trước một hiện tượng lạ ('chẳng lẽ... hay sao?').",
    "note": "Khác với 难道 (đã biết câu trả lời), 莫非 thiên về suy đoán chưa chắc chắn.",
    "examples": [
      { "hanzi": "这么晚了还没回来，莫非路上堵车了？", "pinyin": "Zhème wǎn le hái méi huílái, mòfēi lùshang dǔchē le?", "meaning": "Muộn thế này rồi mà vẫn chưa về, chẳng lẽ trên đường bị tắc xe rồi?" }
    ],
    "quiz": {
      "question": "Điền từ phỏng đoán: '他平时从不迟到，今天还没来，___生病了？'",
      "options": ["莫非", "何必", "固然", "从而"],
      "answerIndex": 0,
      "explanation": "莫非 dùng để phỏng đoán nguyên nhân."
    }
  },
  {
    "id": "gr_hsk6_11",
    "level": "HSK 6",
    "title": "Lợi dụng nhân cơ hội: 趁 (chèn) / 借着",
    "formula": "趁 + [Thời cơ / Điều kiện thuận lợi] + Động từ",
    "usage": "Nhân lúc điều kiện còn thuận lợi để làm ngay việc gì đó ('tranh thủ lúc...').",
    "note": "Ví dụ hay dùng: 趁热打铁 (rèn sắt khi còn nóng).",
    "examples": [
      { "hanzi": "趁年轻记忆力好，多学几门语言吧。", "pinyin": "Chèn niánqīng jìyìlì hǎo, duō xué jǐ mén yǔyán ba.", "meaning": "Tranh thủ lúc còn trẻ trí nhớ tốt, hãy học thêm vài ngoại ngữ đi." }
    ],
    "quiz": {
      "question": "Hoàn thành thành ngữ: '___热打铁' (Tranh thủ lúc thuận lợi làm ngay).",
      "options": ["趁", "靠", "按", "对"],
      "answerIndex": 0,
      "explanation": "Thành ngữ: 趁热打铁 (chèn rè dǎ tiě)."
    }
  },
  {
    "id": "gr_hsk6_12",
    "level": "HSK 6",
    "title": "Dù thế nào đi nữa: 无论如何 (wúlùn rúhé)",
    "formula": "无论如何，Chủ ngữ + 都 / 也 + Vị ngữ",
    "usage": "Biểu thị quyết tâm không đổi bất chấp mọi tình huống ('dù thế nào đi nữa cũng...').",
    "note": "Có thể thay bằng 不管怎样.",
    "examples": [
      { "hanzi": "无论如何，我们都要把这次汇报做到最好。", "pinyin": "Wúlùn rúhé, wǒmen dōu yào bǎ zhè cì huìbào zuò dào zuìhǎo.", "meaning": "Dù thế nào đi nữa, chúng ta đều phải làm buổi báo cáo lần này thật tốt nhất." }
    ],
    "quiz": {
      "question": "Cụm từ nào mang nghĩa 'Dù thế nào đi nữa'?",
      "options": ["无论如何", "由此可见", "总而言之", "微不足道"],
      "answerIndex": 0,
      "explanation": "无论如何 = Dù thế nào đi nữa."
    }
  },
  {
    "id": "gr_hsk6_13",
    "level": "HSK 6",
    "title": "Ngược lại / Trái lại: 反之 (fǎnzhī) & 相反",
    "formula": "[Tình huống A]...；反之，[Tình huống trái ngược B]",
    "usage": "反之 nghĩa là 'ngược lại thì...', dùng để nối hai vế đối lập trong lập luận logic ngắn gọn.",
    "note": "Thường đứng sau dấu chấm phẩy (;) hoặc dấu phẩy.",
    "examples": [
      { "hanzi": "心态积极就能迎难而上；反之，则容易半途而废。", "pinyin": "Xīntài jījí jiù néng yíngnán-érshàng; fǎnzhī, zé róngyì bàntú-érfèi.", "meaning": "Tâm thái tích cực thì có thể vượt khó đi lên; ngược lại thì dễ bỏ dở giữa chừng." }
    ],
    "quiz": {
      "question": "Điền từ nối đối lập ngắn gọn: '坚持练习就会进步；___，则会逐渐生疏。'",
      "options": ["反之", "从而", "进而", "因此"],
      "answerIndex": 0,
      "explanation": "反之 = ngược lại thì."
    }
  },
  {
    "id": "gr_hsk6_14",
    "level": "HSK 6",
    "title": "Không chỉ có vậy: 非但...反而... (fēidàn...fǎn'ér...)",
    "formula": "Chủ ngữ + 非但没/不 A，反而 + B (kết quả trái ngược)",
    "usage": "Nhấn mạnh kết quả không những không xảy ra như dự kiến (A), mà trái lại còn đi theo hướng B.",
    "note": "Dùng ở trình độ cao cấp để tăng sức biểu cảm.",
    "examples": [
      { "hanzi": "面对质疑，他非但没有退缩，反而更加坚定。", "pinyin": "Miànduì zhìyí, tā fēidàn méiyǒu tuìsuō, fǎn'ér gèngjiā jiāndìng.", "meaning": "Đối mặt với sự nghi ngờ, anh ấy không những không lùi bước, trái lại còn kiên định hơn." }
    ],
    "quiz": {
      "question": "Hoàn thành cặp từ: '天气非但没暖和，___更冷了。'",
      "options": ["反而", "从而", "因此", "否则"],
      "answerIndex": 0,
      "explanation": "Cặp từ cố định: 非但...反而... ('không những không..., trái lại còn...')."
    }
  },
  {
    "id": "gr_hsk6_15",
    "level": "HSK 6",
    "title": "Tính từ lặp lại AABB & ABAB (nhấn mạnh sắc thái)",
    "formula": "AABB (干干净净, 认认真真) | ABAB (雪白雪白, 冰凉冰凉)",
    "usage": "AABB tăng mức độ miêu tả cho tính từ thông thường. ABAB nhấn mạnh mức độ cực đại của tính từ trạng thái.",
    "note": "Khi làm trạng ngữ dùng 地; khi làm bổ ngữ dùng 得.",
    "examples": [
      { "hanzi": "请把所有生词都工工整整地抄写一遍。", "pinyin": "Qǐng bǎ suǒyǒu shēngcí dōu gōnggōng-zhěngzhěng de chāoxiě yí biàn.", "meaning": "Xin hãy chép lại toàn bộ từ mới một cách ngay ngắn chỉnh tề." }
    ],
    "quiz": {
      "question": "Dạng lặp lại đúng của tính từ 认真 (nghiêm túc) là:",
      "options": ["认认真真", "认真认真", "认一认真", "认真了认真"],
      "answerIndex": 0,
      "explanation": "Tính từ 2 âm tiết lặp lại theo dạng AABB: 认认真真."
    }
  }
];

  root.GrammarData = root.GrammarData.concat(items);
  if (typeof module === 'object' && module.exports) {
    module.exports = items;
  }
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
