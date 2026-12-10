/**
 * Dữ liệu Ngữ pháp chuẩn HSK 3 & HSK 4 (30 mẫu cấu trúc trung cấp)
 */
(function (root) {
  'use strict';
  root.GrammarData = root.GrammarData || [];
  const items = [
  {
    "id": "gr_hsk3_01",
    "level": "HSK 3",
    "title": "Câu chữ 把 (bǎ) - Xử lý đối tượng",
    "formula": "Chủ ngữ + 把 + Tân ngữ + Động từ + Thành phần khác (了 / 在... / 完 / 干净)",
    "usage": "Nhấn mạnh việc chủ thể tác động lên một đối tượng xác định khiến đối tượng đó thay đổi vị trí, trạng thái hoặc kết quả.",
    "note": "Tân ngữ sau 把 phải xác định, và sau động từ BẮT BUỘC có thành phần bổ sung (không dùng động từ trơ).",
    "examples": [
      { "hanzi": "请把门关上。", "pinyin": "Qǐng bǎ mén guān shàng.", "meaning": "Xin hãy đóng cửa lại." },
      { "hanzi": "我把书放在桌子上了。", "pinyin": "Wǒ bǎ shū fàng zài zhuōzi shàng le.", "meaning": "Tôi đã đặt sách lên trên bàn rồi." }
    ],
    "quiz": {
      "question": "Chọn câu chữ 把 đúng ngữ pháp:",
      "options": ["请把房间打扫干净。", "请把房间打扫。", "我把书看。", "把书我放在包里。"],
      "answerIndex": 0,
      "explanation": "Động từ trong câu chữ 把 phải có thành phần bổ ngữ theo sau (như 干净)."
    }
  },
  {
    "id": "gr_hsk3_02",
    "level": "HSK 3",
    "title": "Câu bị động với 被 (bèi) / 叫 / 让",
    "formula": "Đối tượng bị tác động + 被 + (Chủ thể gây ra) + Động từ + Thành phần khác",
    "usage": "Diễn tả chủ ngữ chịu tác động từ hành động của người/vật khác ('bị / được').",
    "note": "Trong câu chữ 被 có thể lược bỏ chủ thể gây ra (我的自行车被偷了), nhưng trong câu 叫/让 bắt buộc phải có chủ thể.",
    "examples": [
      { "hanzi": "蛋糕被弟弟吃光了。", "pinyin": "Dàngāo bèi dìdi chī guāng le.", "meaning": "Bánh kem bị em trai ăn sạch rồi." },
      { "hanzi": "我的手机被借走了。", "pinyin": "Wǒ de shǒujī bèi jiè zǒu le.", "meaning": "Điện thoại của tôi bị mượn đi rồi." }
    ],
    "quiz": {
      "question": "Hoàn thành câu bị động: '雨伞___风吹走了。'",
      "options": ["被", "把", "给", "向"],
      "answerIndex": 0,
      "explanation": "Cây dù bị gió thổi bay: dùng cấu trúc bị động 被."
    }
  },
  {
    "id": "gr_hsk3_03",
    "level": "HSK 3",
    "title": "Bổ ngữ xu hướng đơn (V + 来 / 去)",
    "formula": "Động từ + (Tân ngữ) + 来 / 去",
    "usage": "来 chỉ hướng tiến lại gần người nói; 去 chỉ hướng đi ra xa người nói.",
    "note": "Tân ngữ chỉ nơi chốn đặt giữa Động từ và 来/去 (上楼去); tân ngữ chỉ đồ vật có thể đặt sau hoặc trước.",
    "examples": [
      { "hanzi": "老师走进教室来了。", "pinyin": "Lǎoshī zǒu jìn jiàoshì lái le.", "meaning": "Thầy giáo bước vào trong lớp rồi (người nói ở trong lớp)." },
      { "hanzi": "请把书拿上去。", "pinyin": "Qǐng bǎ shū ná shàng qù.", "meaning": "Xin hãy mang sách lên trên đó." }
    ],
    "quiz": {
      "question": "Nếu bạn đang ở trên tầng 3 và gọi bạn lên, bạn nói:",
      "options": ["快上来吧！", "快上去吧！", "快下来吧！", "快下去吧！"],
      "answerIndex": 0,
      "explanation": "Hướng tiến về phía người nói ở trên tầng dùng 上来."
    }
  },
  {
    "id": "gr_hsk3_04",
    "level": "HSK 3",
    "title": "Bổ ngữ khả năng (V + 得/不 + Bổ ngữ)",
    "formula": "Động từ + 得 / 不 + Bổ ngữ kết quả/xu hướng",
    "usage": "Diễn tả có khả năng thực hiện được (得) hay không thực hiện được (不) kết quả của hành động.",
    "note": "Ví dụ: 听得懂 (nghe hiểu được), 买不到 (không mua được), 看不清楚 (nhìn không rõ).",
    "examples": [
      { "hanzi": "黑板上的字我看不清楚。", "pinyin": "Hēibǎn shàng de zì wǒ kàn bu qīngchu.", "meaning": "Chữ trên bảng đen tôi nhìn không rõ." },
      { "hanzi": "这么多作业你今天写得完吗？", "pinyin": "Zhème duō zuòyè nǐ jīntiān xiě de wán ma?", "meaning": "Nhiều bài tập thế này hôm nay bạn có viết kịp xong không?" }
    ],
    "quiz": {
      "question": "Cách nói 'Tôi nghe không hiểu':",
      "options": ["我听不懂。", "我听没懂。", "我不听懂。", "我听得懂。"],
      "answerIndex": 0,
      "explanation": "Dạng phủ định bổ ngữ khả năng dùng Động từ + 不 + Bổ ngữ."
    }
  },
  {
    "id": "gr_hsk3_05",
    "level": "HSK 3",
    "title": "Trạng ngữ động tác với 地 (de)",
    "formula": "Tính từ / Phó từ + 地 + Động từ",
    "usage": "Dùng 地 để biến tính từ thành trạng ngữ miêu tả cách thức, tâm trạng khi thực hiện động tác.",
    "note": "Phân biệt: 的 + Danh từ | 地 + Động từ | Động từ + 得 + Bổ ngữ.",
    "examples": [
      { "hanzi": "同学们认真地复习生词。", "pinyin": "Tóngxuémen rènzhēn de fùxí shēngcí.", "meaning": "Các bạn học sinh ôn tập từ mới một cách chăm chỉ." },
      { "hanzi": "她高兴地跳了起来。", "pinyin": "Tā gāoxìng de tiào le qǐlái.", "meaning": "Cô ấy vui mừng nhảy cẫng lên." }
    ],
    "quiz": {
      "question": "Điền trợ từ đúng: '老师耐心___解答了我的问题。'",
      "options": ["地", "的", "得", "着"],
      "answerIndex": 0,
      "explanation": "Trước động từ 解答, tính từ 耐心 làm trạng ngữ phải dùng 地."
    }
  },
  {
    "id": "gr_hsk3_06",
    "level": "HSK 3",
    "title": "Càng... càng... với 越...越... (yuè...yuè...)",
    "formula": "越 A 越 B | 越来越 + Tính từ/Động từ tâm lý",
    "usage": "越来越 + Adj biểu thị mức độ tự tăng tiến theo thời gian ('ngày càng...'). 越 A 越 B biểu thị B thay đổi theo mức độ của A ('càng A càng B').",
    "note": "Không dùng 很 trước tính từ sau 越来越.",
    "examples": [
      { "hanzi": "你的汉语说得越来越流利了。", "pinyin": "Nǐ de Hànyǔ shuō de yuèláiyuè liúlì le.", "meaning": "Tiếng Trung của bạn nói ngày càng lưu loát rồi." },
      { "hanzi": "越努力，收获越大。", "pinyin": "Yuè nǔlì, shōuhuò yuè dà.", "meaning": "Càng nỗ lực, thu hoạch càng lớn." }
    ],
    "quiz": {
      "question": "Hoàn thành câu: '雨越下___大。'",
      "options": ["越", "更", "很", "也"],
      "answerIndex": 0,
      "explanation": "Cấu trúc cố định: 越 + Động từ + 越 + Tính từ."
    }
  },
  {
    "id": "gr_hsk3_07",
    "level": "HSK 3",
    "title": "Vừa... vừa... với 一边...一边...",
    "formula": "一边 + Động từ 1，一边 + Động từ 2",
    "usage": "Diễn tả hai hành động diễn ra đồng thời cùng một lúc.",
    "note": "Hai hành động phải có thể làm song song được (ví dụ: vừa nghe nhạc vừa đọc sách).",
    "examples": [
      { "hanzi": "他喜欢一边喝茶一边看报纸。", "pinyin": "Tā xǐhuan yìbiān hē chá yìbiān kàn bàozhǐ.", "meaning": "Ông ấy thích vừa uống trà vừa đọc báo." },
      { "hanzi": "我们一边走一边聊吧。", "pinyin": "Wǒmen yìbiān zǒu yìbiān liáo ba.", "meaning": "Chúng ta vừa đi vừa nói chuyện nhé." }
    ],
    "quiz": {
      "question": "Điền cặp từ chỉ hai hành động song song: '妹妹___唱歌___跳舞。'",
      "options": ["一边...一边...", "虽然...但是...", "因为...所以...", "不但...而且..."],
      "answerIndex": 0,
      "explanation": "一边...一边... diễn tả hai động tác diễn ra đồng thời."
    }
  },
  {
    "id": "gr_hsk3_08",
    "level": "HSK 3",
    "title": "Ngoài... ra còn... với 除了...以外",
    "formula": "除了 A (以外)，还 / 都 / 也 + B",
    "usage": "Khi đi với 还/也 mang nghĩa bổ sung ('Ngoài A ra, còn B'). Khi đi với 都 mang nghĩa loại trừ ('Ngoài A ra, tất cả đều B').",
    "note": "以外 có thể lược bỏ.",
    "examples": [
      { "hanzi": "除了汉语以外，她还会说英语。", "pinyin": "Chúle Hànyǔ yǐwài, tā hái huì shuō Yīngyǔ.", "meaning": "Ngoài tiếng Trung ra, cô ấy còn biết nói tiếng Anh." },
      { "hanzi": "除了小王，大家都来了。", "pinyin": "Chúle Xiǎo Wáng, dàjiā dōu lái le.", "meaning": "Trừ Tiểu Vương ra, mọi người đều đến cả rồi." }
    ],
    "quiz": {
      "question": "Hoàn thành câu mang nghĩa bổ sung: '除了游泳，我___喜欢打羽毛球。'",
      "options": ["还", "都", "就", "才"],
      "answerIndex": 0,
      "explanation": "除了...还... biểu thị sự bổ sung thêm."
    }
  },
  {
    "id": "gr_hsk3_09",
    "level": "HSK 3",
    "title": "Nếu... thì... với 如果...就...",
    "formula": "如果 + [Giả thiết]，(那么) Chủ ngữ + 就 + [Kết quả]",
    "usage": "Đặt câu điều kiện giả thiết trong tương lai hoặc giả định.",
    "note": "Chủ ngữ vế sau đứng TRƯỚC 就.",
    "examples": [
      { "hanzi": "如果明天不下雨，我们就去爬山。", "pinyin": "Rúguǒ míngtiān bú xiàyǔ, wǒmen jiù qù páshān.", "meaning": "Nếu ngày mai trời không mưa, chúng ta sẽ đi leo núi." },
      { "hanzi": "如果你不懂，就可以问老师。", "pinyin": "Rúguǒ nǐ bù dǒng, jiù kěyǐ wèn lǎoshī.", "meaning": "Nếu bạn không hiểu thì có thể hỏi thầy giáo." }
    ],
    "quiz": {
      "question": "Hoàn thành câu giả thiết: '___有时间，我就去图书馆复习。'",
      "options": ["如果", "虽然", "因为", "刚才"],
      "answerIndex": 0,
      "explanation": "Cặp liên từ giả thiết: 如果...就..."
    }
  },
  {
    "id": "gr_hsk3_10",
    "level": "HSK 3",
    "title": "Không những... mà còn... với 不但...而且...",
    "formula": "不但 + A，而且 + B",
    "usage": "Nhấn mạnh mức độ tăng tiến giữa hai đặc điểm hoặc hành động.",
    "note": "Nếu hai vế cùng chủ ngữ, chủ ngữ đứng trước 不但 (他不但聪明，而且勤奋); nếu khác chủ ngữ, chủ ngữ đứng sau 不但.",
    "examples": [
      { "hanzi": "这家餐厅的菜不但好吃，而且很便宜。", "pinyin": "Zhè jiā cāntīng de cài búdàn hǎochī, érqiě hěn piányi.", "meaning": "Món ăn nhà hàng này không những ngon mà còn rất rẻ." },
      { "hanzi": "不仅老师表扬了他，同学们也很佩服他。", "pinyin": "Bùjǐn lǎoshī biǎoyáng le tā, tóngxuémen yě hěn pèifu tā.", "meaning": "Không chỉ thầy giáo khen ngợi cậu ấy, các bạn học cũng rất nể phục cậu ấy." }
    ],
    "quiz": {
      "question": "Chọn cặp liên từ tăng tiến:",
      "options": ["不但...而且...", "一边...一边...", "虽然...但是...", "不是...而是..."],
      "answerIndex": 0,
      "explanation": "不但...而且... biểu thị quan hệ tăng tiến."
    }
  },
  {
    "id": "gr_hsk3_11",
    "level": "HSK 3",
    "title": "Biểu thị 'Mới vừa' với 刚 (gāng) & 刚才 (gāngcái)",
    "formula": "Chủ ngữ + 刚 + Động từ | 刚才 + Chủ ngữ + Động từ",
    "usage": "刚 là phó từ (đứng sau chủ ngữ, trước động từ) chỉ việc vừa mới xảy ra (chỉ thời gian ngắn theo cảm nhận). 刚才 là danh từ chỉ thời gian ('lúc nãy', cách đây vài phút).",
    "note": "Có thể nói 刚才我看见他了, nhưng KHÔNG nói 刚我看见他了.",
    "examples": [
      { "hanzi": "我刚下飞机，现在准备去酒店。", "pinyin": "Wǒ gāng xià fēijī, xiànzài zhǔnbèi qù jiǔdiàn.", "meaning": "Tôi vừa mới xuống máy bay, giờ chuẩn bị về khách sạn." },
      { "hanzi": "刚才谁给你打电话了？", "pinyin": "Gāngcái shéi gěi nǐ dǎ diànhuà le?", "meaning": "Lúc nãy ai gọi điện thoại cho bạn thế?" }
    ],
    "quiz": {
      "question": "Điền từ đúng vào trước chủ ngữ: '___我看见王老师了。'",
      "options": ["刚才", "刚", "才", "就"],
      "answerIndex": 0,
      "explanation": "刚才 có thể đứng đầu câu trước chủ ngữ, còn 刚 phải đứng sau chủ ngữ."
    }
  },
  {
    "id": "gr_hsk3_12",
    "level": "HSK 3",
    "title": "Câu hỏi tu từ 反问句 với 不是...吗？",
    "formula": "不是 + [Sự việc hiển nhiên] + 吗？",
    "usage": "Dùng để nhấn mạnh điều mà người nghe vốn dĩ đã biết hoặc để nhắc nhở ('Chẳng phải... sao?').",
    "note": "Mang sắc thái khẳng định mạnh mẽ.",
    "examples": [
      { "hanzi": "你不是学过这个词吗？", "pinyin": "Nǐ bú shì xué guo zhège cí ma?", "meaning": "Chẳng phải bạn đã học từ này rồi sao?" },
      { "hanzi": "明天不是星期天吗？不用上课。", "pinyin": "Míngtiān bú shì Xīngqītiān ma? Búyòng shàngkè.", "meaning": "Chẳng phải ngày mai là Chủ Nhật sao? Không cần đi học đâu." }
    ],
    "quiz": {
      "question": "Nghĩa của câu '他不是医生吗？' là:",
      "options": ["Chẳng phải anh ấy là bác sĩ sao?", "Anh ấy không phải bác sĩ.", "Anh ấy có phải bác sĩ không?", "Anh ấy sẽ làm bác sĩ."],
      "answerIndex": 0,
      "explanation": "不是...吗？ là câu hỏi tu từ mang ý khẳng định 'Chẳng phải... sao?'."
    }
  },
  {
    "id": "gr_hsk3_13",
    "level": "HSK 3",
    "title": "Phó từ 终于 (zhōngyú) - Cuối cùng cũng",
    "formula": "Chủ ngữ + 终于 + Động từ/Tính từ + 了",
    "usage": "Diễn tả kết quả mong đợi đạt được sau một quá trình lâu dài hoặc nhiều nỗ lực.",
    "note": "Thường đi kèm 了 ở cuối câu.",
    "examples": [
      { "hanzi": "经过半年的努力，我终于通过了考试。", "pinyin": "Jīngguò bàn nián de nǔlì, wǒ zhōngyú tōngguò le kǎoshì.", "meaning": "Sau nửa năm nỗ lực, cuối cùng tôi cũng đã vượt qua kỳ thi." },
      { "hanzi": "雨终于停了。", "pinyin": "Yǔ zhōngyú tíng le.", "meaning": "Trời cuối cùng cũng tạnh mưa rồi." }
    ],
    "quiz": {
      "question": "Điền từ: '等了两个小时，公共汽车___来了。'",
      "options": ["终于", "刚才", "必须", "本来"],
      "answerIndex": 0,
      "explanation": "Đợi lâu mới có kết quả mong muốn dùng 终于."
    }
  },
  {
    "id": "gr_hsk3_14",
    "level": "HSK 3",
    "title": "Hành động lặp lại trong tương lai với 再 (zài) vs Quá khứ 又 (yòu)",
    "formula": "又 + Động từ (đã lặp lại) | 再 + Động từ (sẽ lặp lại)",
    "usage": "Cả hai đều có nghĩa 'lại', nhưng 又 dùng cho việc đã xảy ra ở quá khứ, còn 再 dùng cho việc chưa xảy ra (tương lai, mệnh lệnh).",
    "note": "Ví dụ: 今天他又迟到了 (đã xảy ra) vs 明天我再来 (tương lai).",
    "examples": [
      { "hanzi": "请再听一遍录音。", "pinyin": "Qǐng zài tīng yí biàn lùyīn.", "meaning": "Xin hãy nghe lại bản ghi âm một lượt nữa." },
      { "hanzi": "昨天刚下过雨，今天又下了。", "pinyin": "Zuótiān gāng xià guo yǔ, jīntiān yòu xià le.", "meaning": "Hôm qua vừa mưa xong, hôm nay lại mưa nữa rồi." }
    ],
    "quiz": {
      "question": "Điền từ đúng cho câu tương lai: '明天我___来找你。'",
      "options": ["再", "又", "刚", "还"],
      "answerIndex": 0,
      "explanation": "Hành động lặp lại ở tương lai dùng 再."
    }
  },
  {
    "id": "gr_hsk3_15",
    "level": "HSK 3",
    "title": "Cấu trúc 一...就... (yī...jiù...) - Hễ... là... / Vừa... đã...",
    "formula": "Chủ ngữ + 一 + Động từ 1，就 + Động từ 2",
    "usage": "Diễn tả hai hành động xảy ra nối tiếp sát nhau hoặc điều kiện tất yếu ('hễ... là...', 'vừa mới... liền...').",
    "note": "Nếu hai động tác cùng chủ ngữ, chủ ngữ đứng trước 一.",
    "examples": [
      { "hanzi": "他一回到家就开始做作业。", "pinyin": "Tā yì huídào jiā jiù kāishǐ zuò zuòyè.", "meaning": "Cậu ấy vừa về đến nhà liền bắt đầu làm bài tập." },
      { "hanzi": "我一听音乐就觉得很放松。", "pinyin": "Wǒ yì tīng yīnyuè jiù juéde hěn fàngsōng.", "meaning": "Tôi hễ nghe nhạc là cảm thấy rất thư giãn." }
    ],
    "quiz": {
      "question": "Hoàn thành câu: '老师___进教室，同学们就安静下来了。'",
      "options": ["一", "都", "又", "再"],
      "answerIndex": 0,
      "explanation": "Cấu trúc 一...就... diễn tả hai việc nối tiếp tức thì."
    }
  },
  {
    "id": "gr_hsk4_01",
    "level": "HSK 4",
    "title": "Điều kiện cần và đủ: 只要...就... vs 只有...才...",
    "formula": "只要 A，就 B (Chỉ cần A thì B) | 只有 A，才 B (Chỉ có A mới B)",
    "usage": "只要...就... nêu điều kiện đủ (rất dễ đạt B). 只有...才... nêu điều kiện duy nhất, bắt buộc mới có kết quả B.",
    "note": "Chú ý cặp kết hợp cố định: 只要↔就 | 只有↔才.",
    "examples": [
      { "hanzi": "只要每天坚持练习，汉语就会进步。", "pinyin": "Zhǐyào měitiān jiānchí liànxí, Hànyǔ jiù huì jìnbù.", "meaning": "Chỉ cần mỗi ngày kiên trì luyện tập, tiếng Trung sẽ tiến bộ." },
      { "hanzi": "只有打好基础，才能学得更深。", "pinyin": "Zhǐyǒu dǎhǎo jīchǔ, cái néng xué de gèng shēn.", "meaning": "Chỉ có xây nền tảng vững mới có thể học sâu hơn." }
    ],
    "quiz": {
      "question": "Điền từ tương ứng: '只有认真复习，___能考出好成绩。'",
      "options": ["才", "就", "也", "却"],
      "answerIndex": 0,
      "explanation": "Cấu trúc điều kiện duy nhất: 只有...才..."
    }
  },
  {
    "id": "gr_hsk4_02",
    "level": "HSK 4",
    "title": "Bất kể điều kiện: 无论 / 不管...都...",
    "formula": "无论 / 不管 + [Từ nghi vấn / A 还是 B]，Chủ ngữ + 都 / 也 + Vị ngữ",
    "usage": "Diễn tả kết quả không thay đổi bất chấp mọi điều kiện hoặc tình huống.",
    "note": "Phía sau 无论/不管 thường chứa đại từ nghi vấn (什么, 怎么, 多么) hoặc lựa chọn (还是).",
    "examples": [
      { "hanzi": "无论遇到什么困难，都不要放弃。", "pinyin": "Wúlùn yùdào shénme kùnnan, dōu búyào fàngqì.", "meaning": "Bất kể gặp phải khó khăn gì, đều đừng bỏ cuộc." },
      { "hanzi": "不管天气冷还是热，他都坚持跑步。", "pinyin": "Bùguǎn tiānqì lěng háishi rè, tā dōu jiānchí pǎobù.", "meaning": "Bất kể trời lạnh hay nóng, anh ấy đều kiên trì chạy bộ." }
    ],
    "quiz": {
      "question": "Hoàn thành câu: '不管路多远，我___要去看看。'",
      "options": ["都", "才", "就", "却"],
      "answerIndex": 0,
      "explanation": "不管/无论 đi cặp với 都/也."
    }
  },
  {
    "id": "gr_hsk4_03",
    "level": "HSK 4",
    "title": "Nhượng bộ giả định: 即使...也... (jíshǐ...yě...)",
    "formula": "即使 + [Giả thiết cực đoan]，也 + [Kết quả không đổi]",
    "usage": "Diễn tả 'Cho dù... cũng...' (đưa ra tình huống giả định chưa chắc xảy ra để nhấn mạnh quyết tâm).",
    "note": "Phân biệt với 虽然 (sự thật đã xảy ra) và 即使 (giả thiết).",
    "examples": [
      { "hanzi": "即使再忙，每天也要复习十个生词。", "pinyin": "Jíshǐ zài máng, měitiān yě yào fùxí shí ge shēngcí.", "meaning": "Cho dù bận đến mấy, mỗi ngày cũng phải ôn mười từ mới." },
      { "hanzi": "即使这次失败了，我也不会灰心。", "pinyin": "Jíshǐ zhè cì shībài le, wǒ yě búhuì huīxīn.", "meaning": "Cho dù lần này thất bại, tôi cũng sẽ không nản lòng." }
    ],
    "quiz": {
      "question": "Điền cặp liên từ đúng: '___明天刮大风，比赛也照常举行。'",
      "options": ["即使", "既然", "因为", "由于"],
      "answerIndex": 0,
      "explanation": "Giả thiết 'cho dù...' đi với 也 dùng 即使."
    }
  },
  {
    "id": "gr_hsk4_04",
    "level": "HSK 4",
    "title": "Suy luận từ tiền đề: 既然...就... (jìrán...jiù...)",
    "formula": "既然 + [Sự thật đã xác định]，就 + [Suy luận / Đề nghị]",
    "usage": "Dùng khi dựa trên một sự việc đã rõ ràng hoặc đã quyết định để đưa ra lời khuyên hoặc kết luận ('Đã... thì...').",
    "note": "Khác với 因为 (giải thích nguyên nhân), 既然 nhấn mạnh sự thật đã biết để suy ra hành động tiếp theo.",
    "examples": [
      { "hanzi": "既然决定了，就要认真去做。", "pinyin": "Jìrán juédìng le, jiù yào rènzhēn qù zuò.", "meaning": "Đã quyết định rồi thì phải nghiêm túc bắt tay vào làm." },
      { "hanzi": "你既然不舒服，就在家好好休息吧。", "pinyin": "Nǐ jìrán bù shūfu, jiù zài jiā hǎohāo xiūxi ba.", "meaning": "Bạn đã thấy không khỏe rồi thì cứ ở nhà nghỉ ngơi cho tốt đi." }
    ],
    "quiz": {
      "question": "Hoàn thành câu: '既然大家都同意这个方案，___这么办吧。'",
      "options": ["就", "才", "却", "而"],
      "answerIndex": 0,
      "explanation": "Cấu trúc cố định: 既然...就..."
    }
  },
  {
    "id": "gr_hsk4_05",
    "level": "HSK 4",
    "title": "Không thể không: 不得不 (bùdébù)",
    "formula": "Chủ ngữ + 不得不 + Động từ",
    "usage": "Diễn tả sự bắt buộc phải làm điều gì đó ngoài ý muốn do hoàn cảnh khách quan ('đành phải / không thể không').",
    "note": "Trang trọng và nhấn mạnh tính bất khả kháng hơn 必须.",
    "examples": [
      { "hanzi": "因为突然下暴雨，我们不得不取消郊游。", "pinyin": "Yīnwèi tūrán xià bàoyǔ, wǒmen bùdébù qǔxiāo jiāoyóu.", "meaning": "Vì trời đột nhiên đổ mưa to, chúng tôi đành phải hủy chuyến dã ngoại." },
      { "hanzi": "时间太紧了，我不得不加快速度。", "pinyin": "Shíjiān tài jǐn le, wǒ bùdébù jiākuài sùdù.", "meaning": "Thời gian gấp quá, tôi buộc phải tăng tốc." }
    ],
    "quiz": {
      "question": "Nghĩa của '不得不' trong '我不得不提前离开' là:",
      "options": ["Đành phải / Không thể không", "Không cần phải", "Không được phép", "Vừa mới"],
      "answerIndex": 0,
      "explanation": "不得不 mang nghĩa 'đành phải, không thể không'."
    }
  },
  {
    "id": "gr_hsk4_06",
    "level": "HSK 4",
    "title": "Phó từ ngạc nhiên: 竟然 (jìngrán) - Không ngờ lại",
    "formula": "Chủ ngữ + 竟然 + Động từ / Tính từ",
    "usage": "Diễn tả kết quả trái ngược với dự đoán ban đầu, gây bất ngờ ('không ngờ lại, vậy mà lại').",
    "note": "Thường đi kèm 没想到 ở đầu câu.",
    "examples": [
      { "hanzi": "没想到他竟然用汉语写了一首诗。", "pinyin": "Méi xiǎngdào tā jìngrán yòng Hànyǔ xiě le yì shǒu shī.", "meaning": "Không ngờ cậu ấy lại viết được một bài thơ bằng tiếng Trung." },
      { "hanzi": "这么简单的题他竟然做错了。", "pinyin": "Zhème jiǎndān de tí tā jìngrán zuò cuò le.", "meaning": "Câu dễ như vậy mà cậu ấy lại làm sai." }
    ],
    "quiz": {
      "question": "Điền phó từ chỉ sự ngạc nhiên: '这么冷的天，他___只穿了一件衬衫。'",
      "options": ["竟然", "本来", "按照", "难道"],
      "answerIndex": 0,
      "explanation": "竟然 biểu thị sự bất ngờ ngoài dự đoán."
    }
  },
  {
    "id": "gr_hsk4_07",
    "level": "HSK 4",
    "title": "Không phải... mà là...: 不是...而是...",
    "formula": "Chủ ngữ + 不是 A，而是 B",
    "usage": "Phủ định A để khẳng định B là sự thật chính xác.",
    "note": "Khác với 不是...就是... ('không phải A thì là B' - lựa chọn).",
    "examples": [
      { "hanzi": "学习语言不是靠死记硬背，而是靠每天练习。", "pinyin": "Xuéxí yǔyán bú shì kào sǐjì-yìngbèi, érshì kào měitiān liànxí.", "meaning": "Học ngôn ngữ không phải dựa vào học vẹt, mà là dựa vào luyện tập mỗi ngày." },
      { "hanzi": "他不是不想去，而是实在太忙了。", "pinyin": "Tā bú shì bù xiǎng qù, érshì shízài tài máng le.", "meaning": "Không phải anh ấy không muốn đi, mà là thực sự quá bận." }
    ],
    "quiz": {
      "question": "Hoàn thành câu: '我买的不是苹果，___香蕉。'",
      "options": ["而是", "就是", "但是", "所以"],
      "answerIndex": 0,
      "explanation": "Phủ định A và xác nhận B dùng 不是...而是..."
    }
  },
  {
    "id": "gr_hsk4_08",
    "level": "HSK 4",
    "title": "Giới từ 按照 (ànzhào) & 根据 (gēnjù)",
    "formula": "按照 / 根据 + [Quy định / Yêu cầu / Tình hình]，Chủ ngữ + Động từ",
    "usage": "按照 nhấn mạnh làm theo đúng tiêu chuẩn, quy trình ('chiếu theo, tuân theo'). 根据 nhấn mạnh căn cứ vào cơ sở dữ kiện ('căn cứ vào, dựa trên').",
    "note": "Thường đặt ở đầu câu hoặc trước động từ.",
    "examples": [
      { "hanzi": "请按照要求填写报名表。", "pinyin": "Qǐng ànzhào yāoqiú tiánxiě bàomíngbiǎo.", "meaning": "Xin hãy điền đơn đăng ký theo đúng yêu cầu." },
      { "hanzi": "根据天气预报，明天会降温。", "pinyin": "Gēnjù tiānqì yùbào, míngtiān huì jiàngwēn.", "meaning": "Theo dự báo thời tiết, ngày mai nhiệt độ sẽ giảm." }
    ],
    "quiz": {
      "question": "Điền giới từ đúng: '请___老师说的步骤操作。'",
      "options": ["按照", "对于", "关于", "除了"],
      "answerIndex": 0,
      "explanation": "Làm theo các bước/yêu cầu dùng 按照."
    }
  },
  {
    "id": "gr_hsk4_09",
    "level": "HSK 4",
    "title": "Phân biệt 对于 (duìyú) và 关于 (guānyú)",
    "formula": "对于 + Đối tượng (nêu thái độ) | 关于 + Chủ đề (nêu phạm vi)",
    "usage": "对于 chỉ đối tượng chịu thái độ/quan điểm ('đối với'). 关于 giới thiệu chủ đề bài viết/cuộc thảo luận ('về vấn đề...').",
    "note": "关于 có thể đứng trực tiếp làm định ngữ trước 的 (关于中国历史的书), còn 对于 thì không.",
    "examples": [
      { "hanzi": "对于这个问题，大家有不同的看法。", "pinyin": "Duìyú zhège wèntí, dàjiā yǒu bùtóng de kànfǎ.", "meaning": "Đối với vấn đề này, mọi người có cách nhìn khác nhau." },
      { "hanzi": "这是一部关于环保的纪录片。", "pinyin": "Zhè shì yí bù guānyú huánbǎo de jìlùpiàn.", "meaning": "Đây là một bộ phim tài liệu về bảo vệ môi trường." }
    ],
    "quiz": {
      "question": "Điền từ đúng trước 的: '我想借一本___中国文化的书。'",
      "options": ["关于", "对于", "按照", "把"],
      "answerIndex": 0,
      "explanation": "Định ngữ chỉ chủ đề của sách ('sách về...') dùng 关于."
    }
  },
  {
    "id": "gr_hsk4_10",
    "level": "HSK 4",
    "title": "Rốt cuộc: 到底 (dàodǐ) & 究竟 (jiūjìng)",
    "formula": "Chủ ngữ + 到底 / 究竟 + Câu hỏi?",
    "usage": "Dùng trong câu hỏi (không dùng với 吗) để truy vấn đến cùng ('rốt cuộc là...').",
    "note": "到底 có thể đứng đầu câu trước chủ ngữ; 究竟 văn viết hơn một chút.",
    "examples": [
      { "hanzi": "你到底去不去参加晚会？", "pinyin": "Nǐ dàodǐ qù bu qù cānjiā wǎnhuì?", "meaning": "Rốt cuộc bạn có đi dự tiệc tối không?" },
      { "hanzi": "这件事究竟是怎么回事？", "pinyin": "Zhè jiàn shì jiūjìng shì zěnme huí shì?", "meaning": "Chuyện này rốt cuộc là thế nào vậy?" }
    ],
    "quiz": {
      "question": "Hoàn thành câu truy vấn: '这把钥匙___是谁的？'",
      "options": ["到底", "本来", "否则", "于是"],
      "answerIndex": 0,
      "explanation": "Nhấn mạnh câu hỏi truy đến cùng dùng 到底 / 究竟."
    }
  },
  {
    "id": "gr_hsk4_11",
    "level": "HSK 4",
    "title": "Nếu không thì: 否则 (fǒuzé)",
    "formula": "[Mệnh đề 1]，否则 + [Hậu quả nếu không làm]",
    "usage": "Nêu kết quả bất lợi nếu không thực hiện điều kiện ở vế trước ('nếu không thì, bằng không').",
    "note": "Tương đương với 不然 trong khẩu ngữ.",
    "examples": [
      { "hanzi": "我们要抓紧时间，否则会迟到。", "pinyin": "Wǒmen yào zhuājǐn shíjiān, fǒuzé huì chídào.", "meaning": "Chúng ta phải tranh thủ thời gian, nếu không sẽ bị muộn." },
      { "hanzi": "记得保存文件，否则数据会丢失。", "pinyin": "Jìde bǎocún wénjiàn, fǒuzé shùjù huì diūshī.", "meaning": "Nhớ lưu tệp lại, bằng không dữ liệu sẽ bị mất." }
    ],
    "quiz": {
      "question": "Điền liên từ hợp lý: '每天都要复习生词，___很容易忘记。'",
      "options": ["否则", "因此", "而且", "虽然"],
      "answerIndex": 0,
      "explanation": "Nêu hậu quả ngược lại nếu không thực hiện dùng 否则."
    }
  },
  {
    "id": "gr_hsk4_12",
    "level": "HSK 4",
    "title": "Tuy nhiên / Chuyển ý: 却 (què) & 然而 (rán'ér)",
    "formula": "Chủ ngữ + 却 + Động từ | [Vế 1]，然而 + [Vế 2]",
    "usage": "Đều biểu thị sự chuyển ngoặt trái ngược ('lại / tuy nhiên'). Lưu ý 却 là phó từ nên BẮT BUỘC đứng sau chủ ngữ.",
    "note": "KHÔNG đặt 却 trước chủ ngữ (nói 他却不知道, KHÔNG nói 却他不知道).",
    "examples": [
      { "hanzi": "他学了很久，发音却依然不标准。", "pinyin": "Tā xué le hěn jiǔ, fāyīn què yīrán bù biāozhǔn.", "meaning": "Anh ấy học rất lâu rồi, nhưng phát âm lại vẫn chưa chuẩn." },
      { "hanzi": "理想很丰满，然而现实很骨感。", "pinyin": "Lǐxiǎng hěn fēngmǎn, rán'ér xiànshí hěn gǔgǎn.", "meaning": "Lý tưởng rất đẹp đẽ, tuy nhiên hiện thực lại rất khắc nghiệt." }
    ],
    "quiz": {
      "question": "Chọn vị trí đúng của 却:",
      "options": ["外面很冷，屋里却很暖和。", "外面很冷，却屋里很暖和。", "却外面很冷，屋里很暖和。", "外面却很冷，屋里很暖和。"],
      "answerIndex": 0,
      "explanation": "却 là phó từ chuyển ý, đứng sau chủ ngữ vế 2 (屋里)."
    }
  },
  {
    "id": "gr_hsk4_13",
    "level": "HSK 4",
    "title": "Dùng sai thường gặp: 本来 (běnlái) vs 原来 (yuánlái)",
    "formula": "本来 (vốn dĩ, đáng lẽ) | 原来 (hóa ra là / ban đầu)",
    "usage": "本来 nhấn mạnh theo lẽ thường hoặc dự định ban đầu. 原来 ngoài nghĩa 'trước đây' còn có nghĩa 'hóa ra là...' khi mới phát hiện ra sự thật.",
    "note": "Thấy người quen bất ngờ: 原来是你呀！(Hóa ra là bạn à!).",
    "examples": [
      { "hanzi": "我本来想去北京，后来改去上海了。", "pinyin": "Wǒ běnlái xiǎng qù Běijīng, hòulái gǎi qù Shànghǎi le.", "meaning": "Tôi vốn định đi Bắc Kinh, sau đó đổi sang Thượng Hải." },
      { "hanzi": "原来这道题这么简单！", "pinyin": "Yuánlái zhè dào tí zhème jiǎndān!", "meaning": "Hóa ra câu hỏi này đơn giản thế!" }
    ],
    "quiz": {
      "question": "Khi mới phát hiện ra sự thật ('Hóa ra bạn là em trai của Tiểu Minh!'), dùng:",
      "options": ["原来", "本来", "已经", "终于"],
      "answerIndex": 0,
      "explanation": "原来 diễn tả sự bừng tỉnh phát hiện ra sự thật ('hóa ra là')."
    }
  },
  {
    "id": "gr_hsk4_14",
    "level": "HSK 4",
    "title": "Lượng từ động tác: 次 (cì) vs 遍 (biàn) vs 趟 (tàng)",
    "formula": "Động từ + 数词 + 次 / 遍 / 趟",
    "usage": "次 chỉ số lần nói chung. 遍 nhấn mạnh quá trình trọn vẹn từ đầu đến cuối (đọc/nghe/viết hết một lượt). 趟 dùng cho việc đi lại một chuyến.",
    "note": "Ví dụ: 这本书我看了三遍 (đọc hết từ đầu tới cuối 3 lượt).",
    "examples": [
      { "hanzi": "请把这篇课文再读一遍。", "pinyin": "Qǐng bǎ zhè piān kèwén zài dú yí biàn.", "meaning": "Xin hãy đọc lại bài khóa này một lượt từ đầu đến cuối." },
      { "hanzi": "昨天我去了一趟超市。", "pinyin": "Zuótiān wǒ qù le yí tàng chāoshì.", "meaning": "Hôm qua tôi đã đi một chuyến siêu thị." }
    ],
    "quiz": {
      "question": "Điền lượng từ nhấn mạnh nghe trọn vẹn cả bài: '这段录音我听了三___。'",
      "options": ["遍", "趟", "张", "条"],
      "answerIndex": 0,
      "explanation": "Nghe/đọc trọn vẹn từ đầu đến cuối dùng 遍."
    }
  },
  {
    "id": "gr_hsk4_15",
    "level": "HSK 4",
    "title": "Cấu trúc liên tiếp: 首先...其次...最后...",
    "formula": "首先...，其次...，最后...",
    "usage": "Dùng để liệt kê các luận điểm, các bước thực hiện một cách mạch lạc, logic ('Trước tiên... Tiếp theo... Cuối cùng...').",
    "note": "Rất hữu ích khi thuyết trình hoặc viết đoạn văn HSK 4–6.",
    "examples": [
      { "hanzi": "学好汉语，首先要掌握拼音，其次要积累词汇，最后要多开口说。", "pinyin": "Xuéhǎo Hànyǔ, shǒuxiān yào zhǎngwò Pīnyīn, qícì yào jīlěi cíhuì, zuìhòu yào duō kāikǒu shuō.", "meaning": "Để học tốt tiếng Trung, trước tiên phải nắm vững Pinyin, tiếp theo là tích lũy từ vựng, cuối cùng phải chịu khó mở miệng nói." }
    ],
    "quiz": {
      "question": "Hoàn thành chuỗi liệt kê: '首先确定目标，___制定计划，最后认真执行。'",
      "options": ["其次", "否则", "即使", "难道"],
      "answerIndex": 0,
      "explanation": "Chuỗi liệt kê chuẩn: 首先...其次...最后..."
    }
  }
];

  root.GrammarData = root.GrammarData.concat(items);
  if (typeof module === 'object' && module.exports) {
    module.exports = items;
  }
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
