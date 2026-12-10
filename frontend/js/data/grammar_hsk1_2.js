/**
 * Dữ liệu Ngữ pháp chuẩn HSK 1 & HSK 2 (30 mẫu cấu trúc cốt lõi)
 */
(function (root) {
  'use strict';
  root.GrammarData = root.GrammarData || [];
  const items = [
  {
    "id": "gr_hsk1_01",
    "level": "HSK 1",
    "title": "Câu phán đoán với 是 (shì)",
    "formula": "Chủ ngữ + 是 + Danh từ / Cụm danh từ",
    "usage": "Dùng để khẳng định danh tính, nghề nghiệp, quốc tịch hoặc sự vật (tương đương 'là' trong tiếng Việt). Phủ định dùng 不是 (bú shì).",
    "note": "Không dùng 是 trực tiếp trước tính từ (ví dụ: nói 我很好, KHÔNG nói 我是好).",
    "examples": [
      { "hanzi": "我是越南学生。", "pinyin": "Wǒ shì Yuènán xuésheng.", "meaning": "Tôi là học sinh Việt Nam." },
      { "hanzi": "他不是老师，他是医生。", "pinyin": "Tā bú shì lǎoshī, tā shì yīshēng.", "meaning": "Anh ấy không phải giáo viên, anh ấy là bác sĩ." }
    ],
    "quiz": {
      "question": "Chọn câu đúng: 'Cô ấy không phải người Trung Quốc.'",
      "options": ["她不是中国人。", "她没有中国人。", "她不好中国人。", "她不中国人。"],
      "answerIndex": 0,
      "explanation": "Phủ định của câu phán đoán 是 dùng 不是."
    }
  },
  {
    "id": "gr_hsk1_02",
    "level": "HSK 1",
    "title": "Câu hỏi Có/Không với 吗 (ma)",
    "formula": "Câu trần thuật + 吗？",
    "usage": "Đặt 吗 ở cuối câu trần thuật để biến thành câu hỏi Có/Không (phải không, có... không).",
    "note": "Không dùng 吗 khi trong câu đã có đại từ nghi vấn như 什么, 谁, 哪儿.",
    "examples": [
      { "hanzi": "你喜欢喝茶吗？", "pinyin": "Nǐ xǐhuan hē chá ma?", "meaning": "Bạn có thích uống trà không?" },
      { "hanzi": "今天天气好吗？", "pinyin": "Jīntiān tiānqì hǎo ma?", "meaning": "Hôm nay thời tiết có đẹp không?" }
    ],
    "quiz": {
      "question": "Hoàn thành câu hỏi: '你认识他___？'",
      "options": ["吗", "呢", "的", "了"],
      "answerIndex": 0,
      "explanation": "Dùng trợ từ nghi vấn 吗 ở cuối câu để hỏi Có/Không."
    }
  },
  {
    "id": "gr_hsk1_03",
    "level": "HSK 1",
    "title": "Câu vị ngữ tính từ với 很 (hěn)",
    "formula": "Chủ ngữ + 很 + Tính từ",
    "usage": "Khi tính từ làm vị ngữ trong câu khẳng định, thường thêm phó từ 很 phía trước để câu tự nhiên (mang nghĩa nhẹ, không nhất thiết nhấn mạnh 'rất').",
    "note": "Phủ định dùng 不 + Tính từ (bỏ 很), ví dụ: 不大, 不冷.",
    "examples": [
      { "hanzi": "今天很热。", "pinyin": "Jīntiān hěn rè.", "meaning": "Hôm nay trời nóng." },
      { "hanzi": "这件衣服很漂亮。", "pinyin": "Zhè jiàn yīfu hěn piàoliang.", "meaning": "Bộ quần áo này rất đẹp." }
    ],
    "quiz": {
      "question": "Cách nói tự nhiên cho 'Quyển sách này mới':",
      "options": ["这本书很新。", "这本书是新。", "这本书有新。", "这本书新了。"],
      "answerIndex": 0,
      "explanation": "Tính từ làm vị ngữ trong câu khẳng định thường đi kèm 很."
    }
  },
  {
    "id": "gr_hsk1_04",
    "level": "HSK 1",
    "title": "Đại từ nghi vấn 什么 / 谁 / 哪儿",
    "formula": "Chủ ngữ + Động từ + 什么 / 谁 / 哪儿？",
    "usage": "Trật tự từ trong câu hỏi dùng đại từ nghi vấn tiếng Trung giữ nguyên như câu trần thuật: đại từ nghi vấn đặt đúng vào vị trí cần hỏi.",
    "note": "Không đảo đại từ nghi vấn lên đầu câu như tiếng Anh.",
    "examples": [
      { "hanzi": "你想吃什么？", "pinyin": "Nǐ xiǎng chī shénme?", "meaning": "Bạn muốn ăn gì?" },
      { "hanzi": "王老师在哪儿？", "pinyin": "Wáng lǎoshī zài nǎr?", "meaning": "Thầy Vương đang ở đâu?" }
    ],
    "quiz": {
      "question": "Chọn câu hỏi đúng cho 'Bạn tên là gì?':",
      "options": ["你叫什么名字？", "什么你叫名字？", "你叫名字什么？", "你叫什么名字吗？"],
      "answerIndex": 0,
      "explanation": "Đại từ nghi vấn 什么 đặt tại vị trí tân ngữ trước 名字."
    }
  },
  {
    "id": "gr_hsk1_05",
    "level": "HSK 1",
    "title": "Biểu thị sở hữu với 的 (de)",
    "formula": "Danh từ / Đại từ + 的 + Danh từ",
    "usage": "Dùng 的 để nối người/vật sở hữu với đối tượng thuộc quyền sở hữu (tương đương 'của' trong tiếng Việt).",
    "note": "Với người thân hoặc quan hệ thân thiết có thể lược bỏ 的 (ví dụ: 我妈妈, 我朋友).",
    "examples": [
      { "hanzi": "这是我的汉语书。", "pinyin": "Zhè shì wǒ de Hànyǔ shū.", "meaning": "Đây là sách tiếng Trung của tôi." },
      { "hanzi": "老师的电脑在桌子上。", "pinyin": "Lǎoshī de diànnǎo zài zhuōzi shàng.", "meaning": "Máy tính của thầy giáo ở trên bàn." }
    ],
    "quiz": {
      "question": "Điền từ thích hợp: '这是我哥哥___手机。'",
      "options": ["的", "得", "地", "了"],
      "answerIndex": 0,
      "explanation": "Trợ từ kết cấu 的 đứng giữa danh từ sở hữu và danh từ bị sở hữu."
    }
  },
  {
    "id": "gr_hsk1_06",
    "level": "HSK 1",
    "title": "Câu tồn tại với 有 (yǒu) & 没有 (méiyǒu)",
    "formula": "Chủ ngữ + 有 / 没有 + Tân ngữ",
    "usage": "Dùng để nói sở hữu ('có') hoặc tồn tại ở một nơi nào đó. Phủ định của 有 luôn là 没有 (KHÔNG dùng 不有).",
    "note": "Câu hỏi Có/Không có thể dùng 有没有.",
    "examples": [
      { "hanzi": "桌子上有一本书。", "pinyin": "Zhuōzi shàng yǒu yì běn shū.", "meaning": "Trên bàn có một quyển sách." },
      { "hanzi": "我没有弟弟。", "pinyin": "Wǒ méiyǒu dìdi.", "meaning": "Tôi không có em trai." }
    ],
    "quiz": {
      "question": "Phủ định đúng của '我有时间' là gì?",
      "options": ["我没有时间。", "我不有时间。", "我不是有时间。", "我没时间了。"],
      "answerIndex": 0,
      "explanation": "Phủ định của động từ 有 bắt buộc dùng 没有."
    }
  },
  {
    "id": "gr_hsk1_07",
    "level": "HSK 1",
    "title": "Phân biệt 不 (bù) và 没 (méi)",
    "formula": "不 + Động từ/Tính từ (hiện tại/tương lai/ý chí) | 没 + Động từ (quá khứ)",
    "usage": "不 dùng để phủ định trạng thái, tính chất, thói quen hoặc ý định hiện tại/tương lai. 没(有) dùng để phủ định hành động đã xảy ra ở quá khứ.",
    "note": "不 đọc biến điệu thành bú trước âm tiết mang thanh 4 (ví dụ: 不是 bú shì).",
    "examples": [
      { "hanzi": "他明天不去学校。", "pinyin": "Tā míngtiān bú qù xuéxiào.", "meaning": "Ngày mai cậu ấy không đi học." },
      { "hanzi": "昨天我没看电视。", "pinyin": "Zuótiān wǒ méi kàn diànshì.", "meaning": "Hôm qua tôi đã không xem ti vi." }
    ],
    "quiz": {
      "question": "Hoàn thành câu: '昨天他___来上课。'",
      "options": ["没", "不", "别", "没有的"],
      "answerIndex": 0,
      "explanation": "Hành động trong quá khứ (昨天 - hôm qua) dùng 没 để phủ định."
    }
  },
  {
    "id": "gr_hsk1_08",
    "level": "HSK 1",
    "title": "Trạng ngữ chỉ thời gian & địa điểm",
    "formula": "Chủ ngữ + Thời gian + Địa điểm + Động từ",
    "usage": "Trong tiếng Trung, thời gian và địa điểm (在 + nơi chốn) luôn đặt TRƯỚC động từ, khác với tiếng Việt thường đặt cuối câu.",
    "note": "Thời gian có thể đứng đầu câu trước chủ ngữ, nhưng địa điểm thường đứng sau chủ ngữ và trước động từ.",
    "examples": [
      { "hanzi": "我每天早上在公园跑步。", "pinyin": "Wǒ měitiān zǎoshang zài gōngyuán pǎobù.", "meaning": "Mỗi sáng tôi chạy bộ ở công viên." },
      { "hanzi": "他在图书馆学习汉语。", "pinyin": "Tā zài túshūguǎn xuéxí Hànyǔ.", "meaning": "Cậu ấy học tiếng Trung ở thư viện." }
    ],
    "quiz": {
      "question": "Chọn trật tự câu đúng:",
      "options": ["我在家吃饭。", "我吃饭在家。", "在家我吃饭。", "我吃在家饭。"],
      "answerIndex": 0,
      "explanation": "Cấu trúc chuẩn: Chủ ngữ + 在 + Địa điểm + Động từ + Tân ngữ."
    }
  },
  {
    "id": "gr_hsk1_09",
    "level": "HSK 1",
    "title": "Động từ năng nguyện 会 (huì) & 能 (néng)",
    "formula": "Chủ ngữ + 会 / 能 + Động từ",
    "usage": "会 chỉ kỹ năng có được nhờ học tập ('biết làm gì') hoặc dự đoán ('sẽ'). 能 chỉ khả năng thực tế hoặc sự cho phép ('có thể').",
    "note": "Nói biết một ngoại ngữ luôn dùng 会 (我会说汉语).",
    "examples": [
      { "hanzi": "我会写汉字。", "pinyin": "Wǒ huì xiě Hànzì.", "meaning": "Tôi biết viết chữ Hán." },
      { "hanzi": "明天可能会下雨。", "pinyin": "Míngtiān kěnéng huì xiàyǔ.", "meaning": "Ngày mai có lẽ sẽ mưa." }
    ],
    "quiz": {
      "question": "Điền từ đúng: '他___说一点儿汉语。'",
      "options": ["会", "是", "在", "有"],
      "answerIndex": 0,
      "explanation": "Năng lực ngôn ngữ học được dùng 会."
    }
  },
  {
    "id": "gr_hsk1_10",
    "level": "HSK 1",
    "title": "Trợ từ động thái 了 (le) - Hoàn thành & Biến đổi",
    "formula": "Động từ + 了 + Tân ngữ | Câu + 了",
    "usage": "了 đặt sau động từ biểu thị hành động đã hoàn thành; đặt cuối câu biểu thị tình huống mới xuất hiện hoặc sự thay đổi.",
    "note": "Phủ định hành động đã hoàn thành dùng 没 + Động từ (BỎ 了).",
    "examples": [
      { "hanzi": "我买了一件新衣服。", "pinyin": "Wǒ mǎi le yí jiàn xīn yīfu.", "meaning": "Tôi đã mua một chiếc áo mới." },
      { "hanzi": "天气冷了。", "pinyin": "Tiānqì lěng le.", "meaning": "Trời trở lạnh rồi." }
    ],
    "quiz": {
      "question": "Phủ định của '我吃了午饭' là gì?",
      "options": ["我没吃午饭。", "我没吃了午饭。", "我不吃午饭了。", "我不吃了午饭。"],
      "answerIndex": 0,
      "explanation": "Khi phủ định bằng 没 ở quá khứ phải bỏ 了."
    }
  },
  {
    "id": "gr_hsk1_11",
    "level": "HSK 1",
    "title": "Hành động đang diễn ra với 在 / 正在",
    "formula": "Chủ ngữ + (正)在 + Động từ + (呢)",
    "usage": "Dùng 在 hoặc 正在 trước động từ (có thể thêm 呢 cuối câu) để diễn tả hành động đang xảy ra tại thời điểm nói.",
    "note": "Phủ định hành động đang diễn ra dùng 没(在) + Động từ.",
    "examples": [
      { "hanzi": "妈妈正在做饭呢。", "pinyin": "Māma zhèngzài zuòfàn ne.", "meaning": "Mẹ đang nấu cơm đấy." },
      { "hanzi": "他们在教室里上课。", "pinyin": "Tāmen zài jiàoshì lǐ shàngkè.", "meaning": "Họ đang học trong lớp học." }
    ],
    "quiz": {
      "question": "Điền từ chỉ hành động đang diễn ra: '弟弟___看电视呢。'",
      "options": ["正在", "已经", "刚", "会"],
      "answerIndex": 0,
      "explanation": "正在 + Động từ + 呢 diễn tả hành động đang diễn ra."
    }
  },
  {
    "id": "gr_hsk1_12",
    "level": "HSK 1",
    "title": "Câu liên động (去 / 来 + Nơi chốn + Làm gì)",
    "formula": "Chủ ngữ + 来 / 去 + (Địa điểm) + Động từ",
    "usage": "Diễn tả mục đích đi đến hoặc tới một nơi nào đó để làm một việc gì đó.",
    "note": "Trình tự: đi đâu trước, làm gì sau.",
    "examples": [
      { "hanzi": "我去超市买水果。", "pinyin": "Wǒ qù chāoshì mǎi shuǐguǒ.", "meaning": "Tôi đi siêu thị mua hoa quả." },
      { "hanzi": "朋友来我家玩儿。", "pinyin": "Péngyou lái wǒ jiā wánr.", "meaning": "Bạn đến nhà tôi chơi." }
    ],
    "quiz": {
      "question": "Chọn câu đúng: 'Tôi đi Bắc Kinh học tiếng Trung.'",
      "options": ["我去北京学汉语。", "我学汉语去北京。", "去我北京学汉语。", "我去学北京汉语。"],
      "answerIndex": 0,
      "explanation": "Câu liên động đặt 去 + Địa điểm trước hành động mục đích."
    }
  },
  {
    "id": "gr_hsk1_13",
    "level": "HSK 1",
    "title": "Cách dùng 太...了 (tài...le)",
    "formula": "太 + Tính từ + 了！",
    "usage": "Dùng để cảm thán mức độ cao ('quá... rồi!', 'thật là...').",
    "note": "Dạng phủ định 不太 + Tính từ (không... lắm) KHÔNG có 了 ở cuối.",
    "examples": [
      { "hanzi": "今天太热了！", "pinyin": "Jīntiān tài rè le!", "meaning": "Hôm nay nóng quá!" },
      { "hanzi": "这个苹果太好吃了！", "pinyin": "Zhège píngguǒ tài hǎochī le!", "meaning": "Quả táo này ngon quá!" }
    ],
    "quiz": {
      "question": "Hoàn thành câu cảm thán: '这件衣服___漂亮了！'",
      "options": ["太", "很", "非常", "真"],
      "answerIndex": 0,
      "explanation": "Cấu trúc cố định: 太 + Tính từ + 了."
    }
  },
  {
    "id": "gr_hsk1_14",
    "level": "HSK 1",
    "title": "Phó từ 都 (dōu) và 也 (yě)",
    "formula": "Chủ ngữ + 也 + 都 + Động từ / Tính từ",
    "usage": "也 (cũng) và 都 (đều) luôn đứng TRƯỚC động từ/tính từ. Khi dùng chung, 也 luôn đứng trước 都.",
    "note": "都 tổng hợp cho danh từ số nhiều đứng trước nó (我们都是学生).",
    "examples": [
      { "hanzi": "我和哥哥都很喜欢游泳。", "pinyin": "Wǒ hé gēge dōu hěn xǐhuan yóuyǒng.", "meaning": "Tôi và anh trai đều rất thích bơi lội." },
      { "hanzi": "他们也都去北京。", "pinyin": "Tāmen yě dōu qù Běijīng.", "meaning": "Họ cũng đều đi Bắc Kinh." }
    ],
    "quiz": {
      "question": "Chọn vị trí đúng của 也 và 都:",
      "options": ["我们也都是越南人。", "我们都是也越南人。", "都我们也越南人。", "我们也越南人都是。"],
      "answerIndex": 0,
      "explanation": "Trật tự chuẩn là Chủ ngữ + 也 + 都 + Vị ngữ."
    }
  },
  {
    "id": "gr_hsk1_15",
    "level": "HSK 1",
    "title": "Cấu trúc nhấn mạnh quá khứ 是...的 (shì...de)",
    "formula": "Chủ ngữ + 是 + [Thời gian / Địa điểm / Phương thức] + Động từ + 的",
    "usage": "Dùng để nhấn mạnh thời gian, địa điểm hoặc cách thức của một hành động ĐÃ xảy ra trong quá khứ.",
    "note": "Phủ định thêm 不 trước 是 (不是...的).",
    "examples": [
      { "hanzi": "我是坐飞机来的。", "pinyin": "Wǒ shì zuò fēijī lái de.", "meaning": "Tôi đi máy bay đến đây." },
      { "hanzi": "他是昨天到河内的。", "pinyin": "Tā shì zuótiān dào Hénèi de.", "meaning": "Anh ấy đến Hà Nội vào hôm qua." }
    ],
    "quiz": {
      "question": "Hoàn thành câu nhấn mạnh phương tiện: '我___坐火车去上海的。'",
      "options": ["是", "有", "在", "会"],
      "answerIndex": 0,
      "explanation": "Cấu trúc nhấn mạnh hành động đã xảy ra: 是 + Phương thức + Động từ + 的."
    }
  },
  {
    "id": "gr_hsk2_01",
    "level": "HSK 2",
    "title": "Câu so sánh hơn với 比 (bǐ)",
    "formula": "A + 比 + B + Tính từ + (一点儿 / 得多 / Cụm số lượng)",
    "usage": "Dùng để so sánh A hơn B về tính chất nào đó.",
    "note": "TUYỆT ĐỐI không đặt 很 trước tính từ trong câu 比 (không nói 他比我很高, mà nói 他比我高得多).",
    "examples": [
      { "hanzi": "今天比昨天冷得多。", "pinyin": "Jīntiān bǐ zuótiān lěng de duō.", "meaning": "Hôm nay lạnh hơn hôm qua nhiều." },
      { "hanzi": "哥哥比我高五厘米。", "pinyin": "Gēge bǐ wǒ gāo wǔ límǐ.", "meaning": "Anh trai cao hơn tôi 5 cm." }
    ],
    "quiz": {
      "question": "Chọn câu so sánh đúng ngữ pháp:",
      "options": ["西瓜比苹果大得多。", "西瓜比苹果很大。", "西瓜比苹果非常大。", "西瓜很比苹果大。"],
      "answerIndex": 0,
      "explanation": "Không dùng phó từ chỉ mức độ như 很/非常 trong câu 比; dùng 得多/一点儿 đặt sau tính từ."
    }
  },
  {
    "id": "gr_hsk2_02",
    "level": "HSK 2",
    "title": "So sánh ngang bằng với 跟...一样 (gēn...yíyàng)",
    "formula": "A + 跟 + B + (不)一样 + (Tính từ)",
    "usage": "Diễn tả A giống (hoặc không giống) B ở một phương diện nào đó.",
    "note": "Có thể thay 跟 bằng 和 (hé).",
    "examples": [
      { "hanzi": "我的书跟你的书一样。", "pinyin": "Wǒ de shū gēn nǐ de shū yíyàng.", "meaning": "Sách của tôi giống với sách của bạn." },
      { "hanzi": "这件衣服的颜色跟那件不一样。", "pinyin": "Zhè jiàn yīfu de yánsè gēn nà jiàn bù yíyàng.", "meaning": "Màu của chiếc áo này không giống chiếc kia." }
    ],
    "quiz": {
      "question": "Hoàn thành câu: '哥哥的爱好___我一样。'",
      "options": ["跟", "比", "从", "把"],
      "answerIndex": 0,
      "explanation": "Cấu trúc so sánh ngang bằng: A 跟 B 一样."
    }
  },
  {
    "id": "gr_hsk2_03",
    "level": "HSK 2",
    "title": "Bổ ngữ trình độ với 得 (de)",
    "formula": "Động từ + (Tân ngữ + Động từ) + 得 + 很 / 非常 + Tính từ",
    "usage": "Đánh giá mức độ, kết quả hoặc trạng thái thực hiện hành động.",
    "note": "Nếu động từ có tân ngữ (như 说汉语), phải lặp lại động từ: 说汉语说得很好.",
    "examples": [
      { "hanzi": "他汉语说得非常流利。", "pinyin": "Tā Hànyǔ shuō de fēicháng liúlì.", "meaning": "Anh ấy nói tiếng Trung vô cùng lưu loát." },
      { "hanzi": "妹妹写汉字写得很漂亮。", "pinyin": "Mèimei xiě Hànzì xiě de hěn piàoliang.", "meaning": "Em gái viết chữ Hán rất đẹp." }
    ],
    "quiz": {
      "question": "Điền trợ từ kết cấu đúng: '她唱歌唱___非常好听。'",
      "options": ["得", "的", "地", "了"],
      "answerIndex": 0,
      "explanation": "Sau động từ đứng trước bổ ngữ trình độ phải dùng 得."
    }
  },
  {
    "id": "gr_hsk2_04",
    "level": "HSK 2",
    "title": "Trải nghiệm quá khứ với 过 (guo)",
    "formula": "Chủ ngữ + Động từ + 过 + Tân ngữ",
    "usage": "Diễn tả từng có kinh nghiệm hoặc từng trải qua việc gì đó trong quá khứ.",
    "note": "Phủ định dùng 没(有) + Động từ + 过 (GIỮ NGUYÊN 过).",
    "examples": [
      { "hanzi": "我去过两次北京。", "pinyin": "Wǒ qù guo liǎng cì Běijīng.", "meaning": "Tôi đã từng đi Bắc Kinh hai lần." },
      { "hanzi": "我没吃过北京烤鸭。", "pinyin": "Wǒ méi chī guo Běijīng kǎoyā.", "meaning": "Tôi chưa từng ăn vịt quay Bắc Kinh." }
    ],
    "quiz": {
      "question": "Cách nói 'Tôi từng xem bộ phim này':",
      "options": ["我看过这部电影。", "我看了这部电影过。", "我过看这部电影。", "我看着这部电影。"],
      "answerIndex": 0,
      "explanation": "Trợ từ 过 đặt ngay sau động từ."
    }
  },
  {
    "id": "gr_hsk2_05",
    "level": "HSK 2",
    "title": "Trạng thái duy trì với 着 (zhe)",
    "formula": "Động từ + 着 + Tân ngữ",
    "usage": "Diễn tả trạng thái đang duy trì tiếp diễn của hành động hoặc tư thế (mặc, đeo, mở, đóng, cầm...).",
    "note": "Phủ định dùng 没(有) + Động từ + 着.",
    "examples": [
      { "hanzi": "门开着呢。", "pinyin": "Mén kāi zhe ne.", "meaning": "Cửa đang mở đấy." },
      { "hanzi": "她穿着一件红衬衫。", "pinyin": "Tā chuān zhe yí jiàn hóng chènshān.", "meaning": "Cô ấy đang mặc một chiếc áo sơ mi đỏ." }
    ],
    "quiz": {
      "question": "Hoàn thành câu: '老师手里拿___一本书。'",
      "options": ["着", "过", "得", "吗"],
      "answerIndex": 0,
      "explanation": "Trạng thái đang cầm giữ liên tục dùng 着."
    }
  },
  {
    "id": "gr_hsk2_06",
    "level": "HSK 2",
    "title": "Câu cầu khiến khuyên ngăn với 别 (bié) / 不要",
    "formula": "别 / 不要 + Động từ (+ 了)",
    "usage": "Dùng để khuyên ngăn hoặc yêu cầu ai đó đừng làm gì.",
    "note": "Thêm 了 ở cuối câu biểu thị dừng hành động đang làm lại (别说话了).",
    "examples": [
      { "hanzi": "别忘了带雨伞！", "pinyin": "Bié wàng le dài yǔsǎn!", "meaning": "Đừng quên mang theo ô nhé!" },
      { "hanzi": "时间不早了，别看电视了。", "pinyin": "Shíjiān bù zǎo le, bié kàn diànshì le.", "meaning": "Muộn rồi, đừng xem ti vi nữa." }
    ],
    "quiz": {
      "question": "Nói 'Đừng lo lắng' bằng tiếng Trung:",
      "options": ["别担心。", "不担心。", "没担心。", "别了担心。"],
      "answerIndex": 0,
      "explanation": "Câu cầu khiến khuyên ngăn dùng 别 + Động từ."
    }
  },
  {
    "id": "gr_hsk2_07",
    "level": "HSK 2",
    "title": "Giới từ 从...到... (cóng...dào...) & 离 (lí)",
    "formula": "从 A 到 B | A 离 B + 很近 / 很远",
    "usage": "从...到... chỉ điểm bắt đầu và kết thúc (không gian hoặc thời gian). 离 dùng để nói khoảng cách giữa hai địa điểm.",
    "note": "Hỏi khoảng cách dùng: A 离 B 远吗？",
    "examples": [
      { "hanzi": "从我家到学校很近。", "pinyin": "Cóng wǒ jiā dào xuéxiào hěn jìn.", "meaning": "Từ nhà tôi đến trường rất gần." },
      { "hanzi": "火车站离机场不远。", "pinyin": "Huǒchēzhàn lí jīchǎng bù yuǎn.", "meaning": "Ga tàu hỏa cách sân bay không xa." }
    ],
    "quiz": {
      "question": "Điền giới từ chỉ khoảng cách: '学校___公园很近。'",
      "options": ["离", "比", "在", "把"],
      "answerIndex": 0,
      "explanation": "Diễn tả khoảng cách giữa 2 nơi dùng A 离 B + 远/近."
    }
  },
  {
    "id": "gr_hsk2_08",
    "level": "HSK 2",
    "title": "Câu phản ứng liên tiếp với 就 (jiù) và 才 (cái)",
    "formula": "Chủ ngữ + Thời gian + 就 / 才 + Động từ",
    "usage": "就 nhấn mạnh hành động xảy ra sớm, nhanh hoặc thuận lợi. 才 nhấn mạnh hành động xảy ra muộn, chậm hoặc mất nhiều công sức.",
    "note": "就 thường đi kèm 了 cuối câu; 才 KHÔNG đi kèm 了 cuối câu.",
    "examples": [
      { "hanzi": "他七点就起床了。", "pinyin": "Tā qī diǎn jiù qǐchuáng le.", "meaning": "7 giờ cậu ấy đã dậy rồi (sớm)." },
      { "hanzi": "他十一点才回家。", "pinyin": "Tā shíyī diǎn cái huíjiā.", "meaning": "11 giờ anh ấy mới về nhà (muộn)." }
    ],
    "quiz": {
      "question": "Điền từ nhấn mạnh 'mới (muộn)': '我昨天晚上十二点___睡觉。'",
      "options": ["才", "就", "也", "都"],
      "answerIndex": 0,
      "explanation": "12 giờ đêm mới đi ngủ (muộn) dùng 才."
    }
  },
  {
    "id": "gr_hsk2_09",
    "level": "HSK 2",
    "title": "Sắp xảy ra với 要...了 / 快要...了",
    "formula": "快要 / 就要 / 要 + Động từ/Tính từ + 了",
    "usage": "Diễn tả sự việc sắp sửa xảy ra trong tương lai rất gần.",
    "note": "Nếu trong câu có thời gian cụ thể phía trước (như 下个月), chỉ dùng 就要...了, không dùng 快要.",
    "examples": [
      { "hanzi": "快要下雨了，快回家吧！", "pinyin": "Kuài yào xiàyǔ le, kuài huíjiā ba!", "meaning": "Sắp mưa rồi, mau về nhà thôi!" },
      { "hanzi": "下个月我们就要考试了。", "pinyin": "Xià ge yuè wǒmen jiù yào kǎoshì le.", "meaning": "Tháng sau chúng tôi sắp thi rồi." }
    ],
    "quiz": {
      "question": "Hoàn thành câu: '火车___开了。'",
      "options": ["快要", "已经", "正在", "曾经"],
      "answerIndex": 0,
      "explanation": "快要...了 diễn tả hành động sắp xảy ra."
    }
  },
  {
    "id": "gr_hsk2_10",
    "level": "HSK 2",
    "title": "Lặp lại động từ (V-V / V 一 V)",
    "formula": "Động từ + Động từ | Động từ + 一 + Động từ",
    "usage": "Diễn tả hành động diễn ra nhanh, thử làm hoặc tạo sắc thái nhẹ nhàng, thân mật (như 'xem thử chút', 'nghỉ ngơi chút').",
    "note": "Động từ 2 âm tiết lặp lại theo dạng ABAB (ví dụ: 休息休息, 介绍介绍).",
    "examples": [
      { "hanzi": "你看看这件衣服怎么样？", "pinyin": "Nǐ kànkan zhè jiàn yīfu zěnmeyàng?", "meaning": "Bạn xem thử chiếc áo này thế nào?" },
      { "hanzi": "累了就休息休息吧。", "pinyin": "Lèi le jiù xiūxi xiūxi ba.", "meaning": "Mệt rồi thì nghỉ ngơi một chút đi." }
    ],
    "quiz": {
      "question": "Dạng lặp lại đúng của động từ 介绍 (giới thiệu) là:",
      "options": ["介绍介绍", "介介绍绍", "介绍一介绍", "介绍着介绍"],
      "answerIndex": 0,
      "explanation": "Động từ 2 âm tiết AB lặp lại theo dạng ABAB."
    }
  },
  {
    "id": "gr_hsk2_11",
    "level": "HSK 2",
    "title": "Câu lựa chọn với 还是 (háishi) và 或者 (huòzhě)",
    "formula": "A 还是 B？(Câu hỏi) | A 或者 B。(Câu trần thuật)",
    "usage": "Đều có nghĩa là 'hoặc / hay là', nhưng 还是 dùng trong câu hỏi lựa chọn, còn 或者 dùng trong câu khẳng định/trần thuật.",
    "note": "Không dùng 还是 cuối câu với 吗.",
    "examples": [
      { "hanzi": "你喝茶还是喝咖啡？", "pinyin": "Nǐ hē chá háishi hē kāfēi?", "meaning": "Bạn uống trà hay uống cà phê?" },
      { "hanzi": "周末我看书或者听音乐。", "pinyin": "Zhōumò wǒ kànshū huòzhě tīng yīnyuè.", "meaning": "Cuối tuần tôi đọc sách hoặc nghe nhạc." }
    ],
    "quiz": {
      "question": "Điền từ vào câu hỏi: '你坐地铁___坐公共汽车去？'",
      "options": ["还是", "或者", "因为", "但是"],
      "answerIndex": 0,
      "explanation": "Câu hỏi lựa chọn bắt buộc dùng 还是."
    }
  },
  {
    "id": "gr_hsk2_12",
    "level": "HSK 2",
    "title": "Liên từ 因为...所以... (yīnwèi...suǒyǐ...)",
    "formula": "因为 [Nguyên nhân]，所以 [Kết quả]",
    "usage": "Diễn tả quan hệ nhân quả ('Vì... nên...'). Có thể dùng đủ cả cặp hoặc chỉ dùng một vế.",
    "note": "Không dùng 因为...所以... cùng với 于是.",
    "examples": [
      { "hanzi": "因为下雨，所以我没去跑步。", "pinyin": "Yīnwèi xiàyǔ, suǒyǐ wǒ méi qù pǎobù.", "meaning": "Vì trời mưa nên tôi không đi chạy bộ." },
      { "hanzi": "因为他很努力，所以汉语进步很快。", "pinyin": "Yīnwèi tā hěn nǔlì, suǒyǐ Hànyǔ jìnbù hěn kuài.", "meaning": "Vì cậu ấy rất chăm chỉ nên tiếng Trung tiến bộ rất nhanh." }
    ],
    "quiz": {
      "question": "Hoàn thành cặp liên từ: '因为今天生病了，___我不能去上课。'",
      "options": ["所以", "但是", "虽然", "或者"],
      "answerIndex": 0,
      "explanation": "Cặp liên từ nhân quả chuẩn: 因为...所以..."
    }
  },
  {
    "id": "gr_hsk2_13",
    "level": "HSK 2",
    "title": "Liên từ 虽然...但是... (suīrán...dànshì...)",
    "formula": "虽然 [Mệnh đề 1]，但是 [Mệnh đề 2]",
    "usage": "Diễn tả quan hệ nhượng bộ đối lập ('Tuy... nhưng...').",
    "note": "Trong tiếng Trung có thể dùng cả 虽然 và 但是 trong cùng một câu (khác với tiếng Anh).",
    "examples": [
      { "hanzi": "虽然汉字很难，但是我非常喜欢。", "pinyin": "Suīrán Hànzì hěn nán, dànshì wǒ fēicháng xǐhuan.", "meaning": "Tuy chữ Hán rất khó, nhưng tôi vô cùng thích." },
      { "hanzi": "他虽然很忙，但每天都坚持锻炼。", "pinyin": "Tā suīrán hěn máng, dàn měitiān dōu jiānchí duànliàn.", "meaning": "Tuy anh ấy rất bận nhưng mỗi ngày đều kiên trì tập luyện." }
    ],
    "quiz": {
      "question": "Điền từ thích hợp: '___天气很冷，但是大家都很高兴。'",
      "options": ["虽然", "因为", "如果", "只要"],
      "answerIndex": 0,
      "explanation": "Vế sau có 但是 nên vế trước dùng 虽然."
    }
  },
  {
    "id": "gr_hsk2_14",
    "level": "HSK 2",
    "title": "Bổ ngữ kết quả cơ bản (V + 完 / 好 / 错 / 懂)",
    "formula": "Động từ + 完 / 好 / 懂 / 错 / 见 (+ 了)",
    "usage": "Đứng ngay sau động từ để biểu thị kết quả của hành động (làm xong, làm tốt, nghe hiểu, viết sai, nhìn thấy...).",
    "note": "Phủ định dùng 没 + Động từ + Bổ ngữ kết quả (ví dụ: 没写完).",
    "examples": [
      { "hanzi": "我已经做完作业了。", "pinyin": "Wǒ yǐjīng zuò wán zuòyè le.", "meaning": "Tôi đã làm xong bài tập rồi." },
      { "hanzi": "老师的话你听懂了吗？", "pinyin": "Lǎoshī de huà nǐ tīng dǒng le ma?", "meaning": "Lời của thầy giáo bạn nghe hiểu chưa?" }
    ],
    "quiz": {
      "question": "Nói 'Tôi chưa đọc xong quyển sách này':",
      "options": ["我没看完这本书。", "我没看这本书完。", "我不看完这本书。", "我没看着这本书。"],
      "answerIndex": 0,
      "explanation": "Bổ ngữ kết quả 完 đứng sát sau động từ 看, phủ định dùng 没."
    }
  },
  {
    "id": "gr_hsk2_15",
    "level": "HSK 2",
    "title": "Giới từ 给 (gěi) & 对 (duì)",
    "formula": "Chủ ngữ + 给 / 对 + Đối tượng + Động từ",
    "usage": "给 chỉ hành động làm cho ai đó hoặc hướng tới ai (给妈妈打电话). 对 chỉ thái độ đối với ai/cái gì (对身体好).",
    "note": "Đặt cả cụm 给/对 + Đối tượng trước động từ/tính từ.",
    "examples": [
      { "hanzi": "我给朋友发了一条短信。", "pinyin": "Wǒ gěi péngyou fā le yì tiáo duǎnxìn.", "meaning": "Tôi đã gửi cho bạn một tin nhắn." },
      { "hanzi": "早睡早起对身体健康很有好处。", "pinyin": "Zǎoshuì zǎoqǐ duì shēntǐ jiànkāng hěn yǒu hǎochu.", "meaning": "Ngủ sớm dậy sớm rất có lợi cho sức khỏe." }
    ],
    "quiz": {
      "question": "Hoàn thành câu: '多喝水___身体很好。'",
      "options": ["对", "把", "被", "从"],
      "answerIndex": 0,
      "explanation": "Biểu thị tác động/lợi ích đối với cơ thể dùng 对."
    }
  }
];

  root.GrammarData = root.GrammarData.concat(items);
  if (typeof module === 'object' && module.exports) {
    module.exports = items;
  }
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
