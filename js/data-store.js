/**
 * CHINESE VOCABULARY MASTER - DATA STORE MODULE
 * Quản lý CSDL cục bộ bền vững (LocalStorage), Học sinh, Bộ từ vựng, Nhập/Xuất & Sao lưu
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.DataStore = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const STORAGE_KEY = 'CHINESE_VOCAB_MASTER_DB_V2';

  // BỘ DỮ LIỆU CHUẨN HSK 1 - HSK 4 (1193 TỪ VỰNG TIẾNG TRUNG)
  const DEFAULT_HSK1_WORDS = [
  {
    "id": "w_hsk1_001",
    "hanzi": "爱",
    "pinyin": "ài",
    "meaning": "Yêu, thích",
    "example": "我爱我的爸爸妈妈。(Tôi yêu bố mẹ của tôi.)"
  },
  {
    "id": "w_hsk1_002",
    "hanzi": "八",
    "pinyin": "bā",
    "meaning": "Tám (8)",
    "example": "他早上八点去上课。(Anh ấy đi học lúc 8 giờ sáng.)"
  },
  {
    "id": "w_hsk1_003",
    "hanzi": "爸爸",
    "pinyin": "bàba",
    "meaning": "Bố, ba, cha",
    "example": "我爸爸是医生。(Bố tôi là bác sĩ.)"
  },
  {
    "id": "w_hsk1_004",
    "hanzi": "杯子",
    "pinyin": "bēi zi",
    "meaning": "Tách; thủy tinh; 支",
    "example": ""
  },
  {
    "id": "w_hsk1_005",
    "hanzi": "北京",
    "pinyin": "Běijīng",
    "meaning": "Bắc Kinh",
    "example": "北京是中国的首都。(Bắc Kinh là thủ đô của Trung Quốc.)"
  },
  {
    "id": "w_hsk1_006",
    "hanzi": "本",
    "pinyin": "běn",
    "meaning": "Quyển, cuốn (sách, vở)",
    "example": "我买了两本书。(Tôi đã mua hai cuốn sách.)"
  },
  {
    "id": "w_hsk1_007",
    "hanzi": "不客气",
    "pinyin": "bú kèqi",
    "meaning": "Không có gì, đừng khách sáo",
    "example": "不用谢，不客气。(Không cần cảm ơn, đừng khách khí.)"
  },
  {
    "id": "w_hsk1_008",
    "hanzi": "不",
    "pinyin": "bù",
    "meaning": "Không, chẳng",
    "example": "我不是老师，我是学生。(Tôi không phải giáo viên, tôi là học sinh.)"
  },
  {
    "id": "w_hsk1_009",
    "hanzi": "菜",
    "pinyin": "cài",
    "meaning": "Món ăn (loại thức ăn); rau; rau",
    "example": ""
  },
  {
    "id": "w_hsk1_010",
    "hanzi": "茶",
    "pinyin": "chá",
    "meaning": "Trà, chè",
    "example": "中国人很喜欢喝茶。(Người Trung Quốc rất thích uống trà.)"
  },
  {
    "id": "w_hsk1_011",
    "hanzi": "吃",
    "pinyin": "chī",
    "meaning": "Ăn; tiêu thụ; ăn ở (một quán cà phê vv)",
    "example": ""
  },
  {
    "id": "w_hsk1_012",
    "hanzi": "出租车",
    "pinyin": "chūzūchē",
    "meaning": "Xe taxi",
    "example": "我坐出租车去火车站。(Tôi đi taxi đến nhà ga xe lửa.)"
  },
  {
    "id": "w_hsk1_013",
    "hanzi": "打电话",
    "pinyin": "dǎ diàn huà",
    "meaning": "Để gọi điện thoại",
    "example": ""
  },
  {
    "id": "w_hsk1_014",
    "hanzi": "大",
    "pinyin": "dà",
    "meaning": "To, lớn",
    "example": "这个西瓜真大！(Quả dưa hấu này to thật!)"
  },
  {
    "id": "w_hsk1_015",
    "hanzi": "的",
    "pinyin": "de",
    "meaning": "Của; ~'s (hạt sở hữu); (dùng sau thuộc tính)",
    "example": ""
  },
  {
    "id": "w_hsk1_016",
    "hanzi": "点",
    "pinyin": "diǎn",
    "meaning": "Giờ, chút, điểm",
    "example": "现在几点了？(Bây giờ là mấy giờ rồi?)"
  },
  {
    "id": "w_hsk1_017",
    "hanzi": "电脑",
    "pinyin": "diànnǎo",
    "meaning": "Máy tính",
    "example": "我用电脑学习和工作。(Tôi dùng máy tính để học tập và làm việc.)"
  },
  {
    "id": "w_hsk1_018",
    "hanzi": "电视",
    "pinyin": "diànshì",
    "meaning": "Ti vi, truyền hình",
    "example": "晚上我和家人一起看电视。(Buổi tối tôi xem tivi cùng gia đình.)"
  },
  {
    "id": "w_hsk1_019",
    "hanzi": "电影",
    "pinyin": "diànyǐng",
    "meaning": "Phim, điện ảnh",
    "example": "周末我们去看电影吧。(Cuối tuần chúng mình đi xem phim đi.)"
  },
  {
    "id": "w_hsk1_020",
    "hanzi": "东西",
    "pinyin": "dōngxi",
    "meaning": "Đồ đạc, vật phẩm, thứ",
    "example": "你去商店买了什么东西？(Bạn đi cửa hàng mua những thứ gì thế?)"
  },
  {
    "id": "w_hsk1_021",
    "hanzi": "都",
    "pinyin": "dōu",
    "meaning": "Đều, tất cả",
    "example": "他们都是中国留学生。(Họ đều là du học sinh Trung Quốc.)"
  },
  {
    "id": "w_hsk1_022",
    "hanzi": "读",
    "pinyin": "dú",
    "meaning": "Đọc",
    "example": "跟我一起读这个生词。(Cùng đọc từ mới này theo tôi.)"
  },
  {
    "id": "w_hsk1_023",
    "hanzi": "对不起",
    "pinyin": "duìbuqǐ",
    "meaning": "Xin lỗi",
    "example": "对不起，我迟到了。(Xin lỗi, tôi đến muộn rồi.)"
  },
  {
    "id": "w_hsk1_024",
    "hanzi": "多",
    "pinyin": "duō",
    "meaning": "Nhiều",
    "example": "今天来了很多朋友。(Hôm nay có rất nhiều bạn bè đến.)"
  },
  {
    "id": "w_hsk1_025",
    "hanzi": "多少",
    "pinyin": "duōshao",
    "meaning": "Bao nhiêu",
    "example": "这本书多少钱？(Quyển sách này bao nhiêu tiền?)"
  },
  {
    "id": "w_hsk1_026",
    "hanzi": "儿子",
    "pinyin": "érzi",
    "meaning": "Con trai",
    "example": "他的儿子正在做作业。(Con trai của anh ấy đang làm bài tập.)"
  },
  {
    "id": "w_hsk1_027",
    "hanzi": "二",
    "pinyin": "èr",
    "meaning": "Hai (2)",
    "example": "桌子上有两个苹果。(Trên bàn có hai quả táo.)"
  },
  {
    "id": "w_hsk1_028",
    "hanzi": "饭馆",
    "pinyin": "fànguǎn",
    "meaning": "Nhà hàng, quán ăn",
    "example": "这家饭馆的菜很好吃。(Món ăn của quán này rất ngon.)"
  },
  {
    "id": "w_hsk1_029",
    "hanzi": "飞机",
    "pinyin": "fēijī",
    "meaning": "Máy bay",
    "example": "我们坐飞机去中国。(Chúng tôi đi máy bay đến Trung Quốc.)"
  },
  {
    "id": "w_hsk1_030",
    "hanzi": "分钟",
    "pinyin": "fēn zhōng",
    "meaning": "Phút",
    "example": ""
  },
  {
    "id": "w_hsk1_031",
    "hanzi": "高兴",
    "pinyin": "gāoxìng",
    "meaning": "Vui vẻ, phấn khởi",
    "example": "今天大家都很高兴。(Hôm nay mọi người đều rất vui vẻ.)"
  },
  {
    "id": "w_hsk1_032",
    "hanzi": "个",
    "pinyin": "gè",
    "meaning": "Cái, chiếc (lượng từ phổ biến)",
    "example": "我买了一个西瓜。(Tôi đã mua một quả dưa hấu.)"
  },
  {
    "id": "w_hsk1_033",
    "hanzi": "工作",
    "pinyin": "gōngzuò",
    "meaning": "Công việc, làm việc",
    "example": "你喜欢你的工作吗？(Bạn có thích công việc của mình không?)"
  },
  {
    "id": "w_hsk1_034",
    "hanzi": "狗",
    "pinyin": "gǒu",
    "meaning": "Con chó",
    "example": "那只小狗非常聪明。(Chú chó con kia rất thông minh.)"
  },
  {
    "id": "w_hsk1_035",
    "hanzi": "汉语",
    "pinyin": "Hàn yǔ",
    "meaning": "Tiếng Trung",
    "example": ""
  },
  {
    "id": "w_hsk1_036",
    "hanzi": "好",
    "pinyin": "hǎo",
    "meaning": "Tốt, đẹp, khỏe, hay",
    "example": "今天天气很好。(Thời tiết hôm nay rất đẹp.)"
  },
  {
    "id": "w_hsk1_037",
    "hanzi": "喝",
    "pinyin": "hē",
    "meaning": "Uống; Chúa ơi!",
    "example": ""
  },
  {
    "id": "w_hsk1_038",
    "hanzi": "和",
    "pinyin": "hé",
    "meaning": "Và, cùng với",
    "example": "我和姐姐一起去超市。(Tôi cùng chị gái đi siêu thị.)"
  },
  {
    "id": "w_hsk1_039",
    "hanzi": "很",
    "pinyin": "hěn",
    "meaning": "Rất",
    "example": "这本书很有意思。(Cuốn sách này rất thú vị.)"
  },
  {
    "id": "w_hsk1_040",
    "hanzi": "后面",
    "pinyin": "hòu mian",
    "meaning": "Ở phía sau; mặt sau; đằng sau",
    "example": ""
  },
  {
    "id": "w_hsk1_041",
    "hanzi": "回",
    "pinyin": "huí",
    "meaning": "Để uốn cong; quay trở lại ; xoay vòng",
    "example": ""
  },
  {
    "id": "w_hsk1_042",
    "hanzi": "会",
    "pinyin": "huì",
    "meaning": "Biết (qua học hỏi), sẽ",
    "example": "我会说一点儿汉语。(Tôi biết nói một chút tiếng Trung.)"
  },
  {
    "id": "w_hsk1_043",
    "hanzi": "火车站",
    "pinyin": "huǒchēzhàn",
    "meaning": "Ga xe lửa, bến tàu hỏa",
    "example": "火车站离这里不远。(Ga xe lửa cách đây không xa.)"
  },
  {
    "id": "w_hsk1_044",
    "hanzi": "几",
    "pinyin": "jǐ",
    "meaning": "Mấy, vài",
    "example": "你家有几口人？(Nhà bạn có mấy người?)"
  },
  {
    "id": "w_hsk1_045",
    "hanzi": "家",
    "pinyin": "jiā",
    "meaning": "Nhà, gia đình",
    "example": "我家就在学校旁边。(Nhà tôi ở ngay cạnh trường học.)"
  },
  {
    "id": "w_hsk1_046",
    "hanzi": "叫",
    "pinyin": "jiào",
    "meaning": "Kêu, gọi, tên là",
    "example": "我叫王明。(Tôi tên là Vương Minh.)"
  },
  {
    "id": "w_hsk1_047",
    "hanzi": "今天",
    "pinyin": "jīntiān",
    "meaning": "Hôm nay",
    "example": "今天天气真好。(Hôm nay thời tiết thật đẹp.)"
  },
  {
    "id": "w_hsk1_048",
    "hanzi": "九",
    "pinyin": "jiǔ",
    "meaning": "Chín (9)",
    "example": "现在是九点半。(Bây giờ là 9 giờ rưỡi.)"
  },
  {
    "id": "w_hsk1_049",
    "hanzi": "开",
    "pinyin": "kāi",
    "meaning": "Mở, lái xe, bật",
    "example": "爸爸每天开车去上班。(Bố lái xe đi làm mỗi ngày.)"
  },
  {
    "id": "w_hsk1_050",
    "hanzi": "看",
    "pinyin": "kàn",
    "meaning": "Xem, nhìn, ngắm, đọc",
    "example": "请看黑板上的字。(Xin mời nhìn chữ trên bảng.)"
  },
  {
    "id": "w_hsk1_051",
    "hanzi": "看见",
    "pinyin": "kànjiàn",
    "meaning": "Nhìn thấy, trông thấy",
    "example": "你看见我的手机了吗？(Bạn có nhìn thấy điện thoại của tôi đâu không?)"
  },
  {
    "id": "w_hsk1_052",
    "hanzi": "块",
    "pinyin": "kuài",
    "meaning": "Đồng, tệ (đơn vị tiền tệ)",
    "example": "这件衣服五十块。(Bộ quần áo này 50 tệ.)"
  },
  {
    "id": "w_hsk1_053",
    "hanzi": "来",
    "pinyin": "lái",
    "meaning": "Đến ; đến ; đi vòng quanh",
    "example": ""
  },
  {
    "id": "w_hsk1_054",
    "hanzi": "老师",
    "pinyin": "lǎoshī",
    "meaning": "Giáo viên, thầy cô giáo",
    "example": "李老师对学生很好。(Thầy Lý đối xử với học sinh rất tốt.)"
  },
  {
    "id": "w_hsk1_055",
    "hanzi": "了",
    "pinyin": "le",
    "meaning": "( trợ từ tình thái tăng cường mệnh đề trước); (đánh dấu hành động đã hoàn thành)",
    "example": ""
  },
  {
    "id": "w_hsk1_056",
    "hanzi": "冷",
    "pinyin": "lěng",
    "meaning": "Lạnh",
    "example": "今天天气很冷，多穿点衣服。(Hôm nay trời rất lạnh, mặc thêm quần áo nhé.)"
  },
  {
    "id": "w_hsk1_057",
    "hanzi": "里",
    "pinyin": "lǐ",
    "meaning": "Li (dặm Trung Quốc); 500 mét (hiện đại); nhà",
    "example": ""
  },
  {
    "id": "w_hsk1_058",
    "hanzi": "零",
    "pinyin": "líng",
    "meaning": "Số không (0)",
    "example": "我的房间号是三零五。(Số phòng của tôi là 305.)"
  },
  {
    "id": "w_hsk1_059",
    "hanzi": "六",
    "pinyin": "liù",
    "meaning": "Sáu (6)",
    "example": "房间里有六个人。(Trong phòng có sáu người.)"
  },
  {
    "id": "w_hsk1_060",
    "hanzi": "妈妈",
    "pinyin": "māma",
    "meaning": "Mẹ, má",
    "example": "我妈妈做的菜很好吃。(Món mẹ tôi nấu rất ngon.)"
  },
  {
    "id": "w_hsk1_061",
    "hanzi": "吗",
    "pinyin": "ma",
    "meaning": "(thẻ câu hỏi)",
    "example": ""
  },
  {
    "id": "w_hsk1_062",
    "hanzi": "买",
    "pinyin": "mǎi",
    "meaning": "Mua",
    "example": "我想买一台新电脑。(Tôi muốn mua một chiếc máy tính mới.)"
  },
  {
    "id": "w_hsk1_063",
    "hanzi": "猫",
    "pinyin": "māo",
    "meaning": "Con mèo",
    "example": "我家有一只小花猫。(Nhà tôi có một chú mèo hoa.)"
  },
  {
    "id": "w_hsk1_064",
    "hanzi": "没",
    "pinyin": "méi",
    "meaning": "(tiền tố phủ định cho động từ); chưa có; không",
    "example": ""
  },
  {
    "id": "w_hsk1_065",
    "hanzi": "没关系",
    "pinyin": "méi guānxi",
    "meaning": "Không có gì, không sao đâu",
    "example": "没关系，别担心。(Không sao đâu, đừng lo lắng.)"
  },
  {
    "id": "w_hsk1_066",
    "hanzi": "米饭",
    "pinyin": "mǐfàn",
    "meaning": "Cơm",
    "example": "今天中午我们吃米饭。(Trưa nay chúng tôi ăn cơm.)"
  },
  {
    "id": "w_hsk1_067",
    "hanzi": "明天",
    "pinyin": "míngtiān",
    "meaning": "Ngày mai",
    "example": "明天我们一起去商店。(Ngày mai chúng ta cùng đi cửa hàng nhé.)"
  },
  {
    "id": "w_hsk1_068",
    "hanzi": "名字",
    "pinyin": "míngzi",
    "meaning": "Tên, họ tên",
    "example": "请写下你的名字。(Xin vui lòng viết tên của bạn xuống.)"
  },
  {
    "id": "w_hsk1_069",
    "hanzi": "哪",
    "pinyin": "nǎ",
    "meaning": "Nào, đâu",
    "example": "你想去哪个地方？(Bạn muốn đi nơi nào?)"
  },
  {
    "id": "w_hsk1_070",
    "hanzi": "那",
    "pinyin": "nà",
    "meaning": "Đó, kia",
    "example": "那是谁的电脑？(Kia là máy tính của ai?)"
  },
  {
    "id": "w_hsk1_071",
    "hanzi": "呢",
    "pinyin": "ne",
    "meaning": "Trợ từ chỉ ra rằng câu hỏi được hỏi trước đó sẽ được áp dụng cho từ trước (\"What about ...?\"; \"And ...?\"); hạt để hỏi về vị trí (\"Ở đâu ...?\")",
    "example": ""
  },
  {
    "id": "w_hsk1_072",
    "hanzi": "能",
    "pinyin": "néng",
    "meaning": "Có thể (năng lực, điều kiện)",
    "example": "我今天能去你家吗？(Hôm nay tôi có thể đến nhà bạn được không?)"
  },
  {
    "id": "w_hsk1_073",
    "hanzi": "你",
    "pinyin": "nǐ",
    "meaning": "Bạn, anh, chị (ngôi thứ 2 số ít)",
    "example": "你好，很高兴认识你。(Chào bạn, rất vui được quen biết bạn.)"
  },
  {
    "id": "w_hsk1_074",
    "hanzi": "年",
    "pinyin": "nián",
    "meaning": "Năm",
    "example": "我学汉语学了一年。(Tôi học tiếng Trung được một năm rồi.)"
  },
  {
    "id": "w_hsk1_075",
    "hanzi": "女儿",
    "pinyin": "nǚ'ér",
    "meaning": "Con gái",
    "example": "我有一个可爱的女儿。(Tôi có một cô con gái đáng yêu.)"
  },
  {
    "id": "w_hsk1_076",
    "hanzi": "朋友",
    "pinyin": "péngyou",
    "meaning": "Bạn bè, người bạn",
    "example": "他是我的好朋友。(Cậu ấy là người bạn tốt của tôi.)"
  },
  {
    "id": "w_hsk1_077",
    "hanzi": "漂亮",
    "pinyin": "piàoliang",
    "meaning": "Xinh đẹp, đẹp đẽ",
    "example": "这朵花很漂亮。(Bông hoa này rất đẹp.)"
  },
  {
    "id": "w_hsk1_078",
    "hanzi": "苹果",
    "pinyin": "píngguǒ",
    "meaning": "Quả táo",
    "example": "你想吃苹果吗？(Bạn có muốn ăn táo không?)"
  },
  {
    "id": "w_hsk1_079",
    "hanzi": "七",
    "pinyin": "qī",
    "meaning": "Bảy (7)",
    "example": "一个星期有七天。(Một tuần có bảy ngày.)"
  },
  {
    "id": "w_hsk1_080",
    "hanzi": "钱",
    "pinyin": "qián",
    "meaning": "Đồng xu; tiền bạc; đơn vị trọng lượng",
    "example": ""
  },
  {
    "id": "w_hsk1_081",
    "hanzi": "前面",
    "pinyin": "qián miàn",
    "meaning": "Phía trước; ở phía trước; trước",
    "example": ""
  },
  {
    "id": "w_hsk1_082",
    "hanzi": "请",
    "pinyin": "qǐng",
    "meaning": "Mời, xin vui lòng",
    "example": "请坐，请喝茶。(Xin mời ngồi, mời uống trà.)"
  },
  {
    "id": "w_hsk1_083",
    "hanzi": "去",
    "pinyin": "qù",
    "meaning": "Đi ; đi đến (một nơi); khiến phải đi hoặc gửi (sb)",
    "example": ""
  },
  {
    "id": "w_hsk1_084",
    "hanzi": "热",
    "pinyin": "rè",
    "meaning": "Nóng",
    "example": "夏天北京的天气很热。(Mùa hè thời tiết ở Bắc Kinh rất nóng.)"
  },
  {
    "id": "w_hsk1_085",
    "hanzi": "人",
    "pinyin": "rén",
    "meaning": "Người",
    "example": "商场里有很多人。(Trong trung tâm thương mại có rất nhiều người.)"
  },
  {
    "id": "w_hsk1_086",
    "hanzi": "认识",
    "pinyin": "rènshi",
    "meaning": "Quen biết, nhận biết",
    "example": "很高兴认识你！(Rất vui được làm quen với bạn!)"
  },
  {
    "id": "w_hsk1_087",
    "hanzi": "日",
    "pinyin": "rì",
    "meaning": "Ngày, mặt trời",
    "example": "今天是十月一日。(Hôm nay là ngày 1 tháng 10.)"
  },
  {
    "id": "w_hsk1_088",
    "hanzi": "三",
    "pinyin": "sān",
    "meaning": "Ba (3)",
    "example": "三天后我们去北京。(Ba ngày nữa chúng tôi đi Bắc Kinh.)"
  },
  {
    "id": "w_hsk1_089",
    "hanzi": "商店",
    "pinyin": "shāngdiàn",
    "meaning": "Cửa hàng, tiệm",
    "example": "我想去商店买水。(Tôi muốn đi cửa hàng mua nước.)"
  },
  {
    "id": "w_hsk1_090",
    "hanzi": "上",
    "pinyin": "shàng",
    "meaning": "Trên cùng; trên; ở trên",
    "example": ""
  },
  {
    "id": "w_hsk1_091",
    "hanzi": "上午",
    "pinyin": "shàngwǔ",
    "meaning": "Buổi sáng (trước 12h)",
    "example": "上午九点我有课。(9 giờ sáng tôi có tiết học.)"
  },
  {
    "id": "w_hsk1_092",
    "hanzi": "少",
    "pinyin": "shǎo",
    "meaning": "Ít",
    "example": "杯子里的水很少。(Nước trong cốc rất ít.)"
  },
  {
    "id": "w_hsk1_093",
    "hanzi": "谁",
    "pinyin": "shéi",
    "meaning": "Ai",
    "example": "谁是你的班长？(Ai là lớp trưởng của bạn?)"
  },
  {
    "id": "w_hsk1_094",
    "hanzi": "什么",
    "pinyin": "shénme",
    "meaning": "Cái gì",
    "example": "你叫什么名字？(Bạn tên là gì?)"
  },
  {
    "id": "w_hsk1_095",
    "hanzi": "十",
    "pinyin": "shí",
    "meaning": "Mười (10)",
    "example": "这个苹果十块钱。(Quả táo này mười tệ.)"
  },
  {
    "id": "w_hsk1_096",
    "hanzi": "时候",
    "pinyin": "shí hou",
    "meaning": "Thời gian; khoảng thời gian; khoảnh khắc",
    "example": ""
  },
  {
    "id": "w_hsk1_097",
    "hanzi": "是",
    "pinyin": "shì",
    "meaning": "Là, vâng, phải",
    "example": "我是越南人。(Tôi là người Việt Nam.)"
  },
  {
    "id": "w_hsk1_098",
    "hanzi": "书",
    "pinyin": "shū",
    "meaning": "Sách, cuốn sách",
    "example": "我每天都看书。(Mỗi ngày tôi đều đọc sách.)"
  },
  {
    "id": "w_hsk1_099",
    "hanzi": "水",
    "pinyin": "shuǐ",
    "meaning": "Nước",
    "example": "多喝热水对身体好。(Uống nhiều nước ấm rất tốt cho cơ thể.)"
  },
  {
    "id": "w_hsk1_100",
    "hanzi": "水果",
    "pinyin": "shuǐ guǒ",
    "meaning": "Trái cây",
    "example": ""
  },
  {
    "id": "w_hsk1_101",
    "hanzi": "睡觉",
    "pinyin": "shuì jiào",
    "meaning": "Đi ngủ; đi ngủ",
    "example": ""
  },
  {
    "id": "w_hsk1_102",
    "hanzi": "说话",
    "pinyin": "shuōhuà",
    "meaning": "Nói chuyện, nói",
    "example": "上课请不要说话。(Trong giờ học xin đừng nói chuyện.)"
  },
  {
    "id": "w_hsk1_103",
    "hanzi": "四",
    "pinyin": "sì",
    "meaning": "Bốn (4)",
    "example": "一年有四个季节。(Một năm có bốn mùa.)"
  },
  {
    "id": "w_hsk1_104",
    "hanzi": "岁",
    "pinyin": "suì",
    "meaning": "Tuổi",
    "example": "我弟弟今年十岁。(Em trai tôi năm nay 10 tuổi.)"
  },
  {
    "id": "w_hsk1_105",
    "hanzi": "他",
    "pinyin": "tā",
    "meaning": "Anh ấy, ông ấy, cậu ấy",
    "example": "他是我的汉语老师。(Thầy ấy là giáo viên tiếng Trung của tôi.)"
  },
  {
    "id": "w_hsk1_106",
    "hanzi": "她",
    "pinyin": "tā",
    "meaning": "Cô ấy, bà ấy, chị ấy",
    "example": "她非常漂亮。(Cô ấy rất xinh đẹp.)"
  },
  {
    "id": "w_hsk1_107",
    "hanzi": "太",
    "pinyin": "tài",
    "meaning": "Quá, lắm",
    "example": "太好了，我们一起去吧！(Tốt quá rồi, chúng ta cùng đi thôi!)"
  },
  {
    "id": "w_hsk1_108",
    "hanzi": "天气",
    "pinyin": "tiānqì",
    "meaning": "Thời tiết",
    "example": "今天天气怎么样？(Thời tiết hôm nay thế nào?)"
  },
  {
    "id": "w_hsk1_109",
    "hanzi": "听",
    "pinyin": "tīng",
    "meaning": "Nghe",
    "example": "你在听什么音乐？(Bạn đang nghe nhạc gì thế?)"
  },
  {
    "id": "w_hsk1_110",
    "hanzi": "同学",
    "pinyin": "tóngxué",
    "meaning": "Bạn cùng lớp, bạn học",
    "example": "我们是大学同学。(Chúng tôi là bạn cùng học đại học.)"
  },
  {
    "id": "w_hsk1_111",
    "hanzi": "喂",
    "pinyin": "wèi",
    "meaning": "Cho ăn",
    "example": ""
  },
  {
    "id": "w_hsk1_112",
    "hanzi": "我",
    "pinyin": "wǒ",
    "meaning": "Tôi, ta, mình (ngôi thứ nhất)",
    "example": "我喜欢学习汉语。(Tôi thích học tiếng Trung.)"
  },
  {
    "id": "w_hsk1_113",
    "hanzi": "我们",
    "pinyin": "wǒmen",
    "meaning": "Chúng tôi, chúng ta",
    "example": "Chúng tôi đều là bạn tốt。(我们都是好朋友。)"
  },
  {
    "id": "w_hsk1_114",
    "hanzi": "五",
    "pinyin": "wǔ",
    "meaning": "Năm (5)",
    "example": "今天星期五。(Hôm nay là thứ Sáu.)"
  },
  {
    "id": "w_hsk1_115",
    "hanzi": "喜欢",
    "pinyin": "xǐhuan",
    "meaning": "Thích, ưa thích",
    "example": "我喜欢听中国音乐。(Tôi thích nghe nhạc Trung Quốc.)"
  },
  {
    "id": "w_hsk1_116",
    "hanzi": "下",
    "pinyin": "xià",
    "meaning": "Xuống; đi xuống; dưới",
    "example": ""
  },
  {
    "id": "w_hsk1_117",
    "hanzi": "下午",
    "pinyin": "xiàwǔ",
    "meaning": "Buổi chiều",
    "example": "下午我去图书馆。(Buổi chiều tôi đi thư viện.)"
  },
  {
    "id": "w_hsk1_118",
    "hanzi": "下雨",
    "pinyin": "xià yǔ",
    "meaning": "Mưa; nhiều mưa",
    "example": ""
  },
  {
    "id": "w_hsk1_119",
    "hanzi": "先生",
    "pinyin": "xiānsheng",
    "meaning": "Ông, ngài, quý ông",
    "example": "王先生在办公室吗？(Ông Vương có ở văn phòng không?)"
  },
  {
    "id": "w_hsk1_120",
    "hanzi": "现在",
    "pinyin": "xiàn zài",
    "meaning": "Hiện nay; hiện tại; vào lúc này",
    "example": ""
  },
  {
    "id": "w_hsk1_121",
    "hanzi": "想",
    "pinyin": "xiǎng",
    "meaning": "Muốn, nhớ, suy nghĩ",
    "example": "我想喝一杯热茶。(Tôi muốn uống một cốc trà nóng.)"
  },
  {
    "id": "w_hsk1_122",
    "hanzi": "小",
    "pinyin": "xiǎo",
    "meaning": "Nhỏ, bé",
    "example": "那只小猫真可爱。(Chú mèo nhỏ kia thật đáng yêu.)"
  },
  {
    "id": "w_hsk1_123",
    "hanzi": "小姐",
    "pinyin": "xiǎojiě",
    "meaning": "Cô gái, tiểu thư, chị",
    "example": "那位小姐真漂亮。(Cô gái kia thật xinh đẹp.)"
  },
  {
    "id": "w_hsk1_124",
    "hanzi": "些",
    "pinyin": "xiē",
    "meaning": "Một số, một vài",
    "example": "桌子上有一些水果。(Trên bàn có một vài loại hoa quả.)"
  },
  {
    "id": "w_hsk1_125",
    "hanzi": "写",
    "pinyin": "xiě",
    "meaning": "Viết",
    "example": "他在写汉字。(Cậu ấy đang viết chữ Hán.)"
  },
  {
    "id": "w_hsk1_126",
    "hanzi": "谢谢",
    "pinyin": "xièxie",
    "meaning": "Cảm ơn",
    "example": "谢谢你的帮助。(Cảm ơn sự giúp đỡ của bạn.)"
  },
  {
    "id": "w_hsk1_127",
    "hanzi": "星期",
    "pinyin": "xīngqī",
    "meaning": "Tuần, thứ",
    "example": "星期天你去做什么？(Chủ nhật bạn đi làm gì?)"
  },
  {
    "id": "w_hsk1_128",
    "hanzi": "学生",
    "pinyin": "xuésheng",
    "meaning": "Học sinh, sinh viên",
    "example": "学校里有很多学生。(Trong trường có rất nhiều học sinh.)"
  },
  {
    "id": "w_hsk1_129",
    "hanzi": "学习",
    "pinyin": "xuéxí",
    "meaning": "Học tập, học",
    "example": "我们要好好学习。(Chúng ta phải học tập thật tốt.)"
  },
  {
    "id": "w_hsk1_130",
    "hanzi": "学校",
    "pinyin": "xuéxiào",
    "meaning": "Trường học",
    "example": "我们的学校很漂亮。(Trường học của chúng tôi rất đẹp.)"
  },
  {
    "id": "w_hsk1_131",
    "hanzi": "一",
    "pinyin": "yī",
    "meaning": "Một (1)",
    "example": "我有一个好朋友。(Tôi có một người bạn tốt.)"
  },
  {
    "id": "w_hsk1_132",
    "hanzi": "衣服",
    "pinyin": "yīfu",
    "meaning": "Quần áo",
    "example": "这件衣服很适合你。(Bộ quần áo này rất hợp với bạn.)"
  },
  {
    "id": "w_hsk1_133",
    "hanzi": "医生",
    "pinyin": "yīshēng",
    "meaning": "Bác sĩ",
    "example": "生病了要去医院看医生。(Bị ốm thì phải đến bệnh viện khám bác sĩ.)"
  },
  {
    "id": "w_hsk1_134",
    "hanzi": "医院",
    "pinyin": "yīyuàn",
    "meaning": "Bệnh viện",
    "example": "我妈妈在医院工作。(Mẹ tôi làm việc ở bệnh viện.)"
  },
  {
    "id": "w_hsk1_135",
    "hanzi": "椅子",
    "pinyin": "yǐ zi",
    "meaning": "Ghế; 套",
    "example": ""
  },
  {
    "id": "w_hsk1_136",
    "hanzi": "有",
    "pinyin": "yǒu",
    "meaning": "Có ; có; có",
    "example": ""
  },
  {
    "id": "w_hsk1_137",
    "hanzi": "月",
    "pinyin": "yuè",
    "meaning": "Tháng",
    "example": "我的生日是八月五日。(Sinh nhật của tôi là ngày 5 tháng 8.)"
  },
  {
    "id": "w_hsk1_138",
    "hanzi": "在",
    "pinyin": "zài",
    "meaning": "Ở, tại, đang",
    "example": "老师在教室里。(Thầy giáo đang ở trong lớp học.)"
  },
  {
    "id": "w_hsk1_139",
    "hanzi": "再见",
    "pinyin": "zàijiàn",
    "meaning": "Tạm biệt",
    "example": "明天见，再见！(Mai gặp lại, tạm biệt!)"
  },
  {
    "id": "w_hsk1_140",
    "hanzi": "怎么",
    "pinyin": "zěnme",
    "meaning": "Như thế nào, sao, làm sao",
    "example": "这个字怎么读？(Chữ này đọc như thế nào?)"
  },
  {
    "id": "w_hsk1_141",
    "hanzi": "怎么样",
    "pinyin": "zěnmeyàng",
    "meaning": "Thế nào, ra sao",
    "example": "你觉得这本书怎么样？(Bạn thấy cuốn sách này thế nào?)"
  },
  {
    "id": "w_hsk1_142",
    "hanzi": "这",
    "pinyin": "zhè",
    "meaning": "Đây, này",
    "example": "这是我的汉语书。(Đây là sách tiếng Trung của tôi.)"
  },
  {
    "id": "w_hsk1_143",
    "hanzi": "中国",
    "pinyin": "Zhōngguó",
    "meaning": "Trung Quốc",
    "example": "我想去中国旅游。(Tôi muốn đi Trung Quốc du lịch.)"
  },
  {
    "id": "w_hsk1_144",
    "hanzi": "中午",
    "pinyin": "zhōngwǔ",
    "meaning": "Buổi trưa",
    "example": "中午我们一起吃米饭。(Buổi trưa chúng mình cùng ăn cơm nhé.)"
  },
  {
    "id": "w_hsk1_145",
    "hanzi": "住",
    "pinyin": "zhù",
    "meaning": "Ở, cư trú, sinh sống",
    "example": "你住在哪里？(Bạn sống ở đâu?)"
  },
  {
    "id": "w_hsk1_146",
    "hanzi": "桌子",
    "pinyin": "zhuō zi",
    "meaning": "Bàn; bàn làm việc; 套",
    "example": ""
  },
  {
    "id": "w_hsk1_147",
    "hanzi": "字",
    "pinyin": "zì",
    "meaning": "Thư; biểu tượng; nhân vật",
    "example": ""
  },
  {
    "id": "w_hsk1_148",
    "hanzi": "昨天",
    "pinyin": "zuótiān",
    "meaning": "Hôm qua",
    "example": "昨天你去哪里了？(Hôm qua bạn đã đi đâu thế?)"
  },
  {
    "id": "w_hsk1_149",
    "hanzi": "坐",
    "pinyin": "zuò",
    "meaning": "Ngồi, đi (tàu, xe)",
    "example": "请坐在这里等一下。(Xin mời ngồi đây chờ một lát.)"
  },
  {
    "id": "w_hsk1_150",
    "hanzi": "做",
    "pinyin": "zuò",
    "meaning": "Làm ; làm ; để sản xuất",
    "example": ""
  }
];
  const DEFAULT_HSK2_WORDS = [
  {
    "id": "w_hsk2_001",
    "hanzi": "吧",
    "pinyin": "ba",
    "meaning": "(tiểu từ tình thái biểu thị sự gợi ý hoặc phỏng đoán); ...Phải?; ...ĐƯỢC RỒI?",
    "example": ""
  },
  {
    "id": "w_hsk2_002",
    "hanzi": "白",
    "pinyin": "bái",
    "meaning": "Trắng, màu trắng",
    "example": "她穿了一件白色的衬衫。(Cô ấy mặc một chiếc áo sơ mi màu trắng.)"
  },
  {
    "id": "w_hsk2_003",
    "hanzi": "百",
    "pinyin": "bǎi",
    "meaning": "Trăm; nhiều; tất cả các loại",
    "example": ""
  },
  {
    "id": "w_hsk2_004",
    "hanzi": "帮助",
    "pinyin": "bāngzhù",
    "meaning": "Giúp đỡ, sự trợ giúp",
    "example": "谢谢你经常帮助我。(Cảm ơn bạn đã thường xuyên giúp đỡ tôi.)"
  },
  {
    "id": "w_hsk2_005",
    "hanzi": "报纸",
    "pinyin": "bàozhǐ",
    "meaning": "Báo, tờ báo",
    "example": "爷爷每天早上看报纸。(Ông nội đọc báo mỗi sáng.)"
  },
  {
    "id": "w_hsk2_006",
    "hanzi": "比",
    "pinyin": "bǐ",
    "meaning": "So với, hơn",
    "example": "今天比昨天冷得多。(Hôm nay lạnh hơn hôm qua nhiều.)"
  },
  {
    "id": "w_hsk2_007",
    "hanzi": "别",
    "pinyin": "bié",
    "meaning": "Đừng, chớ",
    "example": "别说话，老师来了。(Đừng nói chuyện nữa, thầy giáo đến rồi kìa.)"
  },
  {
    "id": "w_hsk2_008",
    "hanzi": "长",
    "pinyin": "cháng",
    "meaning": "Dài",
    "example": "这条路非常长。(Con đường này rất dài.)"
  },
  {
    "id": "w_hsk2_009",
    "hanzi": "唱歌",
    "pinyin": "chànggē",
    "meaning": "Hát, ca hát",
    "example": "她唱歌唱得非常好听。(Cô ấy hát rất hay.)"
  },
  {
    "id": "w_hsk2_010",
    "hanzi": "出",
    "pinyin": "chū",
    "meaning": "Ra, xuất hiện",
    "example": "他刚走出教室。(Cậu ấy vừa bước ra khỏi lớp học.)"
  },
  {
    "id": "w_hsk2_011",
    "hanzi": "穿",
    "pinyin": "chuān",
    "meaning": "Mặc (quần áo), đi (giày tất)",
    "example": "今天天气冷，多穿件衣服。(Hôm nay trời lạnh, mặc thêm áo vào nhé.)"
  },
  {
    "id": "w_hsk2_012",
    "hanzi": "船",
    "pinyin": "chuán",
    "meaning": "Một chiếc thuyền; tàu; tàu",
    "example": ""
  },
  {
    "id": "w_hsk2_013",
    "hanzi": "次",
    "pinyin": "cì",
    "meaning": "Tiếp theo theo trình tự; thứ hai; thứ hai (ngày",
    "example": ""
  },
  {
    "id": "w_hsk2_014",
    "hanzi": "从",
    "pinyin": "cóng",
    "meaning": "Từ ; qua; đi qua",
    "example": ""
  },
  {
    "id": "w_hsk2_015",
    "hanzi": "错",
    "pinyin": "cuò",
    "meaning": "Sai, nhầm",
    "example": "这道题你做错了。(Câu hỏi này bạn làm sai rồi.)"
  },
  {
    "id": "w_hsk2_016",
    "hanzi": "打篮球",
    "pinyin": "dǎ lánqiú",
    "meaning": "Chơi bóng rổ",
    "example": "下午我们去操场打篮球吧。(Chiều nay chúng mình ra sân chơi bóng rổ nhé.)"
  },
  {
    "id": "w_hsk2_017",
    "hanzi": "大家",
    "pinyin": "dà jiā",
    "meaning": "Mọi người; gia đình có ảnh hưởng; chuyên gia tuyệt vời",
    "example": ""
  },
  {
    "id": "w_hsk2_018",
    "hanzi": "但是",
    "pinyin": "dànshì",
    "meaning": "Nhưng, tuy nhiên",
    "example": "汉语很难，但是很有趣。(Tiếng Trung rất khó, nhưng rất thú vị.)"
  },
  {
    "id": "w_hsk2_019",
    "hanzi": "到",
    "pinyin": "dào",
    "meaning": "Đến (một nơi); cho đến (một thời điểm); lên đến",
    "example": ""
  },
  {
    "id": "w_hsk2_020",
    "hanzi": "得",
    "pinyin": "de",
    "meaning": "Trợ từ cấu trúc: dùng sau động từ (hoặc tính từ làm động từ chính); liên kết nó với cụm từ chỉ tác dụng sau đây; bằng cấp",
    "example": ""
  },
  {
    "id": "w_hsk2_021",
    "hanzi": "弟弟",
    "pinyin": "dì di",
    "meaning": "Em trai; 位",
    "example": ""
  },
  {
    "id": "w_hsk2_022",
    "hanzi": "第一",
    "pinyin": "dì-yī",
    "meaning": "Thứ nhất, đầu tiên, hạng nhất",
    "example": "他在考试中得了第一名。(Anh ấy đã đạt hạng nhất trong kỳ thi.)"
  },
  {
    "id": "w_hsk2_023",
    "hanzi": "懂",
    "pinyin": "dǒng",
    "meaning": "Hiểu, hiểu biết",
    "example": "老师讲的我懂了。(Những gì thầy giảng em hiểu rồi ạ.)"
  },
  {
    "id": "w_hsk2_024",
    "hanzi": "房间",
    "pinyin": "fángjiān",
    "meaning": "Căn phòng",
    "example": "我的房间又干净又安静。(Căn phòng của tôi vừa sạch sẽ vừa yên tĩnh.)"
  },
  {
    "id": "w_hsk2_025",
    "hanzi": "非常",
    "pinyin": "fēi cháng",
    "meaning": "Bất thường; phi thường; cực đoan",
    "example": ""
  },
  {
    "id": "w_hsk2_026",
    "hanzi": "服务员",
    "pinyin": "fú wù yuán",
    "meaning": "Bồi bàn; cô hầu bàn; tiếp viên",
    "example": ""
  },
  {
    "id": "w_hsk2_027",
    "hanzi": "高",
    "pinyin": "gāo",
    "meaning": "Cao; cao; trên mức trung bình",
    "example": ""
  },
  {
    "id": "w_hsk2_028",
    "hanzi": "告诉",
    "pinyin": "gàosu",
    "meaning": "Nói cho biết, bảo",
    "example": "请告诉我你的电话号码。(Xin hãy nói cho tôi biết số điện thoại của bạn.)"
  },
  {
    "id": "w_hsk2_029",
    "hanzi": "哥哥",
    "pinyin": "gē ge",
    "meaning": "Anh trai; 位",
    "example": ""
  },
  {
    "id": "w_hsk2_030",
    "hanzi": "给",
    "pinyin": "gěi",
    "meaning": "Cho, tặng, đưa cho",
    "example": "妈妈给我买了一件新衣服。(Mẹ mua cho tôi một chiếc áo mới.)"
  },
  {
    "id": "w_hsk2_031",
    "hanzi": "公共汽车",
    "pinyin": "gōnggòng qìchē",
    "meaning": "Xe buýt công cộng",
    "example": "每天早晚我都坐公共汽车上下学。(Mỗi sáng và tối tôi đều đi xe buýt đi học.)"
  },
  {
    "id": "w_hsk2_032",
    "hanzi": "公斤",
    "pinyin": "gōng jīn",
    "meaning": "Kilôgam (kg)",
    "example": ""
  },
  {
    "id": "w_hsk2_033",
    "hanzi": "公司",
    "pinyin": "gōng sī",
    "meaning": "(kinh doanh) công ty; công ty; chắc chắn",
    "example": ""
  },
  {
    "id": "w_hsk2_034",
    "hanzi": "贵",
    "pinyin": "guì",
    "meaning": "Đắt, quý",
    "example": "这台电脑太贵了。(Chiếc máy tính này đắt quá.)"
  },
  {
    "id": "w_hsk2_035",
    "hanzi": "还",
    "pinyin": "huán",
    "meaning": "Trả lại, hoàn trả",
    "example": "借的书记得按时归还。(Sách đã mượn nhớ trả đúng hạn nhé.)"
  },
  {
    "id": "w_hsk2_036",
    "hanzi": "孩子",
    "pinyin": "hái zi",
    "meaning": "Đứa trẻ",
    "example": ""
  },
  {
    "id": "w_hsk2_037",
    "hanzi": "好吃",
    "pinyin": "hǎo chī",
    "meaning": "Ngon; thơm ngon",
    "example": ""
  },
  {
    "id": "w_hsk2_038",
    "hanzi": "号",
    "pinyin": "hào",
    "meaning": "Số thứ tự; ngày trong tháng; đánh dấu",
    "example": ""
  },
  {
    "id": "w_hsk2_039",
    "hanzi": "黑",
    "pinyin": "hēi",
    "meaning": "Đen, màu đen",
    "example": "黑色的汽车很大气。(Chiếc xe hơi màu đen trông rất sang trọng.)"
  },
  {
    "id": "w_hsk2_040",
    "hanzi": "红",
    "pinyin": "hóng",
    "meaning": "Đỏ, màu đỏ",
    "example": "红色的苹果很甜。(Quả táo màu đỏ rất ngọt.)"
  },
  {
    "id": "w_hsk2_041",
    "hanzi": "欢迎",
    "pinyin": "huānyíng",
    "meaning": "Hoan nghênh, chào đón",
    "example": "热烈欢迎新同学！(Nhiệt liệt chào đón các bạn học sinh mới!)"
  },
  {
    "id": "w_hsk2_042",
    "hanzi": "回答",
    "pinyin": "huídá",
    "meaning": "Trả lời",
    "example": "请回答老师的问题。(Xin hãy trả lời câu hỏi của thầy giáo.)"
  },
  {
    "id": "w_hsk2_043",
    "hanzi": "机场",
    "pinyin": "jīchǎng",
    "meaning": "Sân bay",
    "example": "我们开车去机场接朋友。(Chúng tôi lái xe đến sân bay đón bạn.)"
  },
  {
    "id": "w_hsk2_044",
    "hanzi": "鸡蛋",
    "pinyin": "jīdàn",
    "meaning": "Trứng gà",
    "example": "早饭我吃了一个鸡蛋。(Bữa sáng tôi đã ăn một quả trứng gà.)"
  },
  {
    "id": "w_hsk2_045",
    "hanzi": "件",
    "pinyin": "jiàn",
    "meaning": "Mục; thành phần; phân loại sự kiện",
    "example": ""
  },
  {
    "id": "w_hsk2_046",
    "hanzi": "教室",
    "pinyin": "jiàoshì",
    "meaning": "Lớp học, phòng học",
    "example": "请同学们进教室坐好。(Mời các em học sinh vào lớp ngồi ngay ngắn.)"
  },
  {
    "id": "w_hsk2_047",
    "hanzi": "姐姐",
    "pinyin": "jiě jie",
    "meaning": "Chị gái",
    "example": ""
  },
  {
    "id": "w_hsk2_048",
    "hanzi": "介绍",
    "pinyin": "jièshào",
    "meaning": "Giới thiệu",
    "example": "我来给大家介绍一下。(Để tôi giới thiệu với mọi người một chút.)"
  },
  {
    "id": "w_hsk2_049",
    "hanzi": "进",
    "pinyin": "jìn",
    "meaning": "Vào, tiến vào",
    "example": "请进，欢迎来我家！(Xin mời vào, hoan nghênh đến nhà tôi!)"
  },
  {
    "id": "w_hsk2_050",
    "hanzi": "近",
    "pinyin": "jìn",
    "meaning": "Gần",
    "example": "学校离火车站很近。(Trường học cách nhà ga rất gần.)"
  },
  {
    "id": "w_hsk2_051",
    "hanzi": "就",
    "pinyin": "jiù",
    "meaning": "Thì, liền, ngay",
    "example": "我马上就到你家。(Tôi đến nhà bạn ngay đây.)"
  },
  {
    "id": "w_hsk2_052",
    "hanzi": "觉得",
    "pinyin": "juéde",
    "meaning": "Cảm thấy, thấy rằng",
    "example": "我觉得今天有点儿冷。(Tôi cảm thấy hôm nay hơi lạnh.)"
  },
  {
    "id": "w_hsk2_053",
    "hanzi": "咖啡",
    "pinyin": "kāfēi",
    "meaning": "Cà phê",
    "example": "喝咖啡能让人精神。(Uống cà phê giúp con người tỉnh táo.)"
  },
  {
    "id": "w_hsk2_054",
    "hanzi": "开始",
    "pinyin": "kāishǐ",
    "meaning": "Bắt đầu",
    "example": "电影八点钟开始。(Bộ phim bắt đầu lúc 8 giờ.)"
  },
  {
    "id": "w_hsk2_055",
    "hanzi": "考试",
    "pinyin": "kǎoshì",
    "meaning": "Thi cử, bài kiểm tra",
    "example": "下周我们要参加汉语考试。(Tuần tới chúng tôi phải tham gia kỳ thi tiếng Trung.)"
  },
  {
    "id": "w_hsk2_056",
    "hanzi": "可能",
    "pinyin": "kě néng",
    "meaning": "Có thể (xảy ra); có thể; có thể xảy ra",
    "example": ""
  },
  {
    "id": "w_hsk2_057",
    "hanzi": "可以",
    "pinyin": "kě yǐ",
    "meaning": "Có thể; có thể; có thể",
    "example": ""
  },
  {
    "id": "w_hsk2_058",
    "hanzi": "课",
    "pinyin": "kè",
    "meaning": "Chủ đề; khóa học; lớp học",
    "example": ""
  },
  {
    "id": "w_hsk2_059",
    "hanzi": "快",
    "pinyin": "kuài",
    "meaning": "Nhanh, sắp",
    "example": "快点儿，我们要迟到了！(Nhanh lên nào, chúng ta sắp muộn rồi!)"
  },
  {
    "id": "w_hsk2_060",
    "hanzi": "快乐",
    "pinyin": "kuài lè",
    "meaning": "Hạnh phúc; vui vẻ",
    "example": ""
  },
  {
    "id": "w_hsk2_061",
    "hanzi": "累",
    "pinyin": "lèi",
    "meaning": "Mệt mỏi",
    "example": "走了一整天，真累啊。(Đi bộ cả ngày trời, mệt thật đấy.)"
  },
  {
    "id": "w_hsk2_062",
    "hanzi": "离",
    "pinyin": "lí",
    "meaning": "Rời đi; chia tay; phải xa",
    "example": ""
  },
  {
    "id": "w_hsk2_063",
    "hanzi": "两",
    "pinyin": "liǎng",
    "meaning": "Cả hai; hai; ounce",
    "example": ""
  },
  {
    "id": "w_hsk2_064",
    "hanzi": "路",
    "pinyin": "lù",
    "meaning": "Con đường, tuyến đường",
    "example": "去图书馆走这条路最近。(Đi đến thư viện thì đi con đường này là gần nhất.)"
  },
  {
    "id": "w_hsk2_065",
    "hanzi": "旅游",
    "pinyin": "lǚyóu",
    "meaning": "Du lịch",
    "example": "每年夏天我们都去旅游。(Mỗi mùa hè chúng tôi đều đi du lịch.)"
  },
  {
    "id": "w_hsk2_066",
    "hanzi": "卖",
    "pinyin": "mài",
    "meaning": "Để bán; phản bội; không tiếc công sức",
    "example": ""
  },
  {
    "id": "w_hsk2_067",
    "hanzi": "慢",
    "pinyin": "màn",
    "meaning": "Chậm, từ từ",
    "example": "请你慢一点儿说。(Xin bạn hãy nói chậm một chút.)"
  },
  {
    "id": "w_hsk2_068",
    "hanzi": "忙",
    "pinyin": "máng",
    "meaning": "Bận rộn",
    "example": "最近工作特别忙。(Dạo này công việc đặc biệt bận rộn.)"
  },
  {
    "id": "w_hsk2_069",
    "hanzi": "每",
    "pinyin": "měi",
    "meaning": "Mỗi; mỗi",
    "example": ""
  },
  {
    "id": "w_hsk2_070",
    "hanzi": "妹妹",
    "pinyin": "mèi mei",
    "meaning": "Em gái; quả sung. người phụ nữ trẻ hơn (đặc biệt là bạn gái hoặc tình địch)",
    "example": ""
  },
  {
    "id": "w_hsk2_071",
    "hanzi": "门",
    "pinyin": "mén",
    "meaning": "Cửa, cổng",
    "example": "出门时请记得关门。(Khi ra ngoài xin nhớ đóng cửa.)"
  },
  {
    "id": "w_hsk2_072",
    "hanzi": "男人",
    "pinyin": "nán rén",
    "meaning": "Một người đàn ông; một người đàn ông; đàn ông",
    "example": ""
  },
  {
    "id": "w_hsk2_073",
    "hanzi": "您",
    "pinyin": "nín",
    "meaning": "Ngài, ông, bà (kính ngữ của 你)",
    "example": "老师，您好！(Em chào thầy/cô ạ!)"
  },
  {
    "id": "w_hsk2_074",
    "hanzi": "牛奶",
    "pinyin": "niúnǎi",
    "meaning": "Sữa bò, sữa tươi",
    "example": "睡前喝一杯热牛奶很好。(Trước khi ngủ uống một cốc sữa ấm rất tốt.)"
  },
  {
    "id": "w_hsk2_075",
    "hanzi": "女人",
    "pinyin": "nǚ rén",
    "meaning": "Người phụ nữ",
    "example": ""
  },
  {
    "id": "w_hsk2_076",
    "hanzi": "旁边",
    "pinyin": "pángbiān",
    "meaning": "Bên cạnh",
    "example": "我就坐在你旁边。(Tôi ngồi ngay bên cạnh bạn.)"
  },
  {
    "id": "w_hsk2_077",
    "hanzi": "跑步",
    "pinyin": "pǎobù",
    "meaning": "Chạy bộ",
    "example": "早上跑步对身体很有好处。(Chạy bộ buổi sáng rất có lợi cho sức khỏe.)"
  },
  {
    "id": "w_hsk2_078",
    "hanzi": "便宜",
    "pinyin": "piányi",
    "meaning": "Rẻ",
    "example": "这件衣服真便宜。(Bộ quần áo này rẻ thật đấy.)"
  },
  {
    "id": "w_hsk2_079",
    "hanzi": "票",
    "pinyin": "piào",
    "meaning": "Vé; lá phiếu; giấy bạc ngân hàng",
    "example": ""
  },
  {
    "id": "w_hsk2_080",
    "hanzi": "妻子",
    "pinyin": "qī zi",
    "meaning": "Vợ",
    "example": ""
  },
  {
    "id": "w_hsk2_081",
    "hanzi": "起床",
    "pinyin": "qǐ chuáng",
    "meaning": "Ra khỏi giường; đứng dậy",
    "example": ""
  },
  {
    "id": "w_hsk2_082",
    "hanzi": "千",
    "pinyin": "qiān",
    "meaning": "Một chiếc xích đu",
    "example": ""
  },
  {
    "id": "w_hsk2_083",
    "hanzi": "晴",
    "pinyin": "qíng",
    "meaning": "Trời nắng, tạnh ráo",
    "example": "今天是个大晴天。(Hôm nay là một ngày trời nắng đẹp.)"
  },
  {
    "id": "w_hsk2_084",
    "hanzi": "去年",
    "pinyin": "qù nián",
    "meaning": "Năm ngoái",
    "example": ""
  },
  {
    "id": "w_hsk2_085",
    "hanzi": "让",
    "pinyin": "ràng",
    "meaning": "Để, bảo, nhường",
    "example": "老师让我回答问题。(Thầy giáo gọi em trả lời câu hỏi.)"
  },
  {
    "id": "w_hsk2_086",
    "hanzi": "上班",
    "pinyin": "shàngbān",
    "meaning": "Đi làm, vào ca",
    "example": "爸爸早上八点去上班。(Bố đi làm lúc 8 giờ sáng.)"
  },
  {
    "id": "w_hsk2_087",
    "hanzi": "身体",
    "pinyin": "shēntǐ",
    "meaning": "Thân thể, sức khỏe",
    "example": "祝你身体健康！(Chúc bạn dồi dào sức khỏe!)"
  },
  {
    "id": "w_hsk2_088",
    "hanzi": "生病",
    "pinyin": "shēngbìng",
    "meaning": "Bị ốm, mắc bệnh",
    "example": "他生病了，今天没来上课。(Anh ấy bị ốm rồi, hôm nay không đến lớp.)"
  },
  {
    "id": "w_hsk2_089",
    "hanzi": "生日",
    "pinyin": "shēng rì",
    "meaning": "Sinh nhật",
    "example": ""
  },
  {
    "id": "w_hsk2_090",
    "hanzi": "时间",
    "pinyin": "shí jiān",
    "meaning": "Thời gian; thời kỳ",
    "example": ""
  },
  {
    "id": "w_hsk2_091",
    "hanzi": "事情",
    "pinyin": "shìqing",
    "meaning": "Sự việc, việc, chuyện",
    "example": "今天我有很多事情要做。(Hôm nay tôi có rất nhiều việc phải làm.)"
  },
  {
    "id": "w_hsk2_092",
    "hanzi": "手表",
    "pinyin": "shǒubiǎo",
    "meaning": "Đồng hồ đeo tay",
    "example": "这块手表是我生日礼物。(Chiếc đồng hồ này là quà sinh nhật của tôi.)"
  },
  {
    "id": "w_hsk2_093",
    "hanzi": "手机",
    "pinyin": "shǒujī",
    "meaning": "Điện thoại di động",
    "example": "我的手机没电了。(Điện thoại của tôi hết pin rồi.)"
  },
  {
    "id": "w_hsk2_094",
    "hanzi": "送",
    "pinyin": "sòng",
    "meaning": "Tặng, tiễn đưa",
    "example": "朋友送我一本好书。(Bạn bè tặng tôi một cuốn sách hay.)"
  },
  {
    "id": "w_hsk2_095",
    "hanzi": "所以",
    "pinyin": "suǒyǐ",
    "meaning": "Cho nên, vì thế",
    "example": "他很努力，所以成绩很好。(Anh ấy rất chăm chỉ, cho nên thành tích rất tốt.)"
  },
  {
    "id": "w_hsk2_096",
    "hanzi": "它",
    "pinyin": "tā",
    "meaning": "Nó (chỉ đồ vật, con vật)",
    "example": "这是小猫，它很可爱。(Đây là con mèo con, nó rất đáng yêu.)"
  },
  {
    "id": "w_hsk2_097",
    "hanzi": "踢",
    "pinyin": "tī",
    "meaning": "Đá; để chơi (ví dụ như bóng đá)",
    "example": ""
  },
  {
    "id": "w_hsk2_098",
    "hanzi": "题",
    "pinyin": "tí",
    "meaning": "Đề tài; vấn đề cần thảo luận; câu hỏi thi",
    "example": ""
  },
  {
    "id": "w_hsk2_099",
    "hanzi": "跳舞",
    "pinyin": "tiàowǔ",
    "meaning": "Múa, khiêu vũ, nhảy đầm",
    "example": "妹妹很喜欢跳舞。(Em gái rất thích múa.)"
  },
  {
    "id": "w_hsk2_100",
    "hanzi": "外",
    "pinyin": "wài",
    "meaning": "Bên ngoài",
    "example": "外面下雨了，带把伞吧。(Bên ngoài trời mưa rồi, mang ô theo nhé.)"
  },
  {
    "id": "w_hsk2_101",
    "hanzi": "完",
    "pinyin": "wán",
    "meaning": "Để kết thúc; kết thúc ; toàn bộ",
    "example": ""
  },
  {
    "id": "w_hsk2_102",
    "hanzi": "玩",
    "pinyin": "wán",
    "meaning": "Chơi, vui chơi",
    "example": "周末你想去哪里玩？(Cuối tuần bạn muốn đi đâu chơi?)"
  },
  {
    "id": "w_hsk2_103",
    "hanzi": "晚上",
    "pinyin": "wǎn shang",
    "meaning": "Buổi tối; đêm; vào buổi tối",
    "example": ""
  },
  {
    "id": "w_hsk2_104",
    "hanzi": "为",
    "pinyin": "wèi",
    "meaning": "Vì ; vì; để",
    "example": ""
  },
  {
    "id": "w_hsk2_105",
    "hanzi": "问",
    "pinyin": "wèn",
    "meaning": "Hỏi",
    "example": "不懂的地方请问老师。(Chỗ nào không hiểu xin hãy hỏi thầy cô.)"
  },
  {
    "id": "w_hsk2_106",
    "hanzi": "问题",
    "pinyin": "wèn tí",
    "meaning": "Câu hỏi; vấn đề; vấn đề",
    "example": ""
  },
  {
    "id": "w_hsk2_107",
    "hanzi": "西瓜",
    "pinyin": "xīguā",
    "meaning": "Dưa hấu",
    "example": "夏天吃西瓜很解渴。(Mùa hè ăn dưa hấu rất giải khát.)"
  },
  {
    "id": "w_hsk2_108",
    "hanzi": "希望",
    "pinyin": "xīwàng",
    "meaning": "Hy vọng, mong muốn",
    "example": "我希望你能来参加聚会。(Tôi hy vọng bạn có thể đến dự buổi tiệc.)"
  },
  {
    "id": "w_hsk2_109",
    "hanzi": "洗",
    "pinyin": "xǐ",
    "meaning": "Rửa, giặt",
    "example": "饭前一定要认真洗手。(Trước bữa ăn nhất định phải rửa tay cẩn thận.)"
  },
  {
    "id": "w_hsk2_110",
    "hanzi": "向",
    "pinyin": "xiàng",
    "meaning": "Đối với; đối mặt; quay về phía",
    "example": ""
  },
  {
    "id": "w_hsk2_111",
    "hanzi": "小时",
    "pinyin": "xiǎo shí",
    "meaning": "Giờ",
    "example": ""
  },
  {
    "id": "w_hsk2_112",
    "hanzi": "笑",
    "pinyin": "xiào",
    "meaning": "Cười",
    "example": "看到大家高兴，他也笑了。(Thấy mọi người vui vẻ, anh ấy cũng cười.)"
  },
  {
    "id": "w_hsk2_113",
    "hanzi": "新",
    "pinyin": "xīn",
    "meaning": "Mới",
    "example": "这是我新买的书包。(Đây là chiếc cặp sách mới mua của tôi.)"
  },
  {
    "id": "w_hsk2_114",
    "hanzi": "姓",
    "pinyin": "xìng",
    "meaning": "Họ; họ; tên",
    "example": ""
  },
  {
    "id": "w_hsk2_115",
    "hanzi": "休息",
    "pinyin": "xiūxi",
    "meaning": "Nghỉ ngơi",
    "example": "工作累了就休息一下。(Làm việc mệt rồi thì nghỉ ngơi một chút đi.)"
  },
  {
    "id": "w_hsk2_116",
    "hanzi": "雪",
    "pinyin": "xuě",
    "meaning": "Tuyết; tuyết rơi; có sự xuất hiện của tuyết",
    "example": ""
  },
  {
    "id": "w_hsk2_117",
    "hanzi": "颜色",
    "pinyin": "yánsè",
    "meaning": "Màu sắc",
    "example": "你最喜欢什么颜色？(Bạn thích màu sắc nào nhất?)"
  },
  {
    "id": "w_hsk2_118",
    "hanzi": "眼睛",
    "pinyin": "yǎnjing",
    "meaning": "Mắt, đôi mắt",
    "example": "她的眼睛又大又亮。(Đôi mắt của cô ấy vừa to vừa sáng.)"
  },
  {
    "id": "w_hsk2_119",
    "hanzi": "羊肉",
    "pinyin": "yángròu",
    "meaning": "Thịt cừu",
    "example": "冬天吃羊肉很暖和。(Mùa đông ăn thịt cừu rất ấm người.)"
  },
  {
    "id": "w_hsk2_120",
    "hanzi": "药",
    "pinyin": "yào",
    "meaning": "Thuốc; thuốc; chữa bệnh",
    "example": ""
  },
  {
    "id": "w_hsk2_121",
    "hanzi": "要",
    "pinyin": "yào",
    "meaning": "Muốn, cần, phải, sắp",
    "example": "我要一杯冰咖啡。(Tôi muốn một ly cà phê đá.)"
  },
  {
    "id": "w_hsk2_122",
    "hanzi": "也",
    "pinyin": "yě",
    "meaning": "Cũng",
    "example": "我也是一名大学生。(Tôi cũng là một sinh viên đại học.)"
  },
  {
    "id": "w_hsk2_123",
    "hanzi": "已经",
    "pinyin": "yǐjīng",
    "meaning": "Đã, rồi",
    "example": "我已经吃过早饭了。(Tôi đã ăn sáng rồi.)"
  },
  {
    "id": "w_hsk2_124",
    "hanzi": "一起",
    "pinyin": "yìqǐ",
    "meaning": "Cùng nhau, cùng",
    "example": "我们一起去食堂吃饭吧。(Chúng mình cùng nhau đi nhà ăn dùng bữa nhé.)"
  },
  {
    "id": "w_hsk2_125",
    "hanzi": "意思",
    "pinyin": "yì si",
    "meaning": "Ý tưởng; ý kiến; nghĩa",
    "example": ""
  },
  {
    "id": "w_hsk2_126",
    "hanzi": "阴",
    "pinyin": "yīn",
    "meaning": "Trời âm u, râm mát",
    "example": "今天天气阴，可能会下雨。(Hôm nay trời âm u, có thể sẽ mưa.)"
  },
  {
    "id": "w_hsk2_127",
    "hanzi": "因为",
    "pinyin": "yīnwèi",
    "meaning": "Bởi vì, do",
    "example": "因为天气冷，所以我没出门。(Bởi vì trời lạnh nên tôi không ra ngoài.)"
  },
  {
    "id": "w_hsk2_128",
    "hanzi": "游泳",
    "pinyin": "yóuyǒng",
    "meaning": "Bơi lội",
    "example": "夏天我喜欢去游泳。(Mùa hè tôi thích đi bơi.)"
  },
  {
    "id": "w_hsk2_129",
    "hanzi": "右边",
    "pinyin": "yòubian",
    "meaning": "Bên phải",
    "example": "医院在右边，很容易找。(Bệnh viện ở bên phải, rất dễ tìm.)"
  },
  {
    "id": "w_hsk2_130",
    "hanzi": "鱼",
    "pinyin": "yú",
    "meaning": "Cá; 尾",
    "example": ""
  },
  {
    "id": "w_hsk2_131",
    "hanzi": "元",
    "pinyin": "yuán",
    "meaning": "Đơn vị tiền tệ của Trung Quốc; đô la; chính",
    "example": ""
  },
  {
    "id": "w_hsk2_132",
    "hanzi": "远",
    "pinyin": "yuǎn",
    "meaning": "Xa",
    "example": "我家离公司很远。(Nhà tôi cách công ty rất xa.)"
  },
  {
    "id": "w_hsk2_133",
    "hanzi": "运动",
    "pinyin": "yùn dòng",
    "meaning": "Di chuyển; tập thể dục; các môn thể thao",
    "example": ""
  },
  {
    "id": "w_hsk2_134",
    "hanzi": "再",
    "pinyin": "zài",
    "meaning": "Lại, thêm lần nữa",
    "example": "请你再说一遍。(Xin bạn hãy nói lại một lần nữa.)"
  },
  {
    "id": "w_hsk2_135",
    "hanzi": "早上",
    "pinyin": "zǎo shang",
    "meaning": "Sáng sớm",
    "example": ""
  },
  {
    "id": "w_hsk2_136",
    "hanzi": "张",
    "pinyin": "zhāng",
    "meaning": "Mở ra; lây lan; tờ giấy",
    "example": ""
  },
  {
    "id": "w_hsk2_137",
    "hanzi": "丈夫",
    "pinyin": "zhàng fu",
    "meaning": "Chồng",
    "example": ""
  },
  {
    "id": "w_hsk2_138",
    "hanzi": "找",
    "pinyin": "zhǎo",
    "meaning": "Tìm, kiếm, trả lại tiền thừa",
    "example": "你在找什么呢？(Bạn đang tìm cái gì thế?)"
  },
  {
    "id": "w_hsk2_139",
    "hanzi": "着",
    "pinyin": "zhe",
    "meaning": "Hạt khía cạnh biểu thị hành động đang diễn ra",
    "example": ""
  },
  {
    "id": "w_hsk2_140",
    "hanzi": "真",
    "pinyin": "zhēn",
    "meaning": "Thật, thực sự",
    "example": "这里的风景真美丽！(Phong cảnh ở đây thật là đẹp!)"
  },
  {
    "id": "w_hsk2_141",
    "hanzi": "正在",
    "pinyin": "zhèng zài",
    "meaning": "Trong quá trình (làm điều gì đó hoặc xảy ra); trong khi (làm)",
    "example": ""
  },
  {
    "id": "w_hsk2_142",
    "hanzi": "知道",
    "pinyin": "zhīdào",
    "meaning": "Biết, hiểu rõ",
    "example": "你知道他在哪里吗？(Bạn có biết anh ấy đang ở đâu không?)"
  },
  {
    "id": "w_hsk2_143",
    "hanzi": "准备",
    "pinyin": "zhǔnbèi",
    "meaning": "Chuẩn bị",
    "example": "我们正在准备考试。(Chúng tôi đang chuẩn bị thi.)"
  },
  {
    "id": "w_hsk2_144",
    "hanzi": "自行车",
    "pinyin": "zì xíng chē",
    "meaning": "Xe đạp; xe đạp",
    "example": ""
  },
  {
    "id": "w_hsk2_145",
    "hanzi": "走",
    "pinyin": "zǒu",
    "meaning": "Đi, bước đi, rời đi",
    "example": "时间不早了，我们走吧。(Thời gian không còn sớm nữa, chúng ta đi thôi.)"
  },
  {
    "id": "w_hsk2_146",
    "hanzi": "最",
    "pinyin": "zuì",
    "meaning": "Nhất",
    "example": "我最喜欢吃中国菜。(Tôi thích ăn món ăn Trung Quốc nhất.)"
  },
  {
    "id": "w_hsk2_147",
    "hanzi": "左边",
    "pinyin": "zuǒbian",
    "meaning": "Bên trái",
    "example": "银行在学校的左边。(Ngân hàng ở bên trái trường học.)"
  }
];
  const DEFAULT_HSK3_WORDS = [
  {
    "id": "w_hsk3_001",
    "hanzi": "阿姨",
    "pinyin": "ā yí",
    "meaning": "Dì ngoại; mẹ kế; nhân viên chăm sóc trẻ em",
    "example": ""
  },
  {
    "id": "w_hsk3_002",
    "hanzi": "啊",
    "pinyin": "a",
    "meaning": "Câu kết thúc hạt phương thức; thể hiện sự khẳng định; phê duyệt",
    "example": ""
  },
  {
    "id": "w_hsk3_003",
    "hanzi": "矮",
    "pinyin": "ǎi",
    "meaning": "Thấp, lùn",
    "example": "弟弟比哥哥矮一点儿。(Em trai thấp hơn anh trai một chút.)"
  },
  {
    "id": "w_hsk3_004",
    "hanzi": "爱好",
    "pinyin": "ài hào",
    "meaning": "Thích ; để tận hưởng niềm vui; quan tâm đến",
    "example": ""
  },
  {
    "id": "w_hsk3_005",
    "hanzi": "安静",
    "pinyin": "ān jìng",
    "meaning": "Im lặng; hoà bình; bình tĩnh",
    "example": ""
  },
  {
    "id": "w_hsk3_006",
    "hanzi": "把",
    "pinyin": "bǎ",
    "meaning": "Giữ ; chứa đựng ; để nắm bắt",
    "example": ""
  },
  {
    "id": "w_hsk3_007",
    "hanzi": "搬",
    "pinyin": "bān",
    "meaning": "Dọn, khiêng, chuyển (nhà)",
    "example": "下个星期我们要搬新家了。(Tuần tới chúng tôi sắp chuyển sang nhà mới rồi.)"
  },
  {
    "id": "w_hsk3_008",
    "hanzi": "班",
    "pinyin": "bān",
    "meaning": "Đội; lớp học; đội hình",
    "example": ""
  },
  {
    "id": "w_hsk3_009",
    "hanzi": "半",
    "pinyin": "bàn",
    "meaning": "Một nửa; bán-; không đầy đủ",
    "example": ""
  },
  {
    "id": "w_hsk3_010",
    "hanzi": "办法",
    "pinyin": "bànfǎ",
    "meaning": "Biện pháp, cách làm",
    "example": "遇到困难要积极想办法。(Gặp khó khăn thì phải tích cực tìm biện pháp.)"
  },
  {
    "id": "w_hsk3_011",
    "hanzi": "办公室",
    "pinyin": "bàn gōng shì",
    "meaning": "Văn phòng; cơ sở kinh doanh; văn phòng",
    "example": ""
  },
  {
    "id": "w_hsk3_012",
    "hanzi": "帮忙",
    "pinyin": "bāng máng",
    "meaning": "Để giúp đỡ; giúp một tay; làm một việc giúp đỡ",
    "example": ""
  },
  {
    "id": "w_hsk3_013",
    "hanzi": "包",
    "pinyin": "bāo",
    "meaning": "Để che đậy; để bọc; giữ",
    "example": ""
  },
  {
    "id": "w_hsk3_014",
    "hanzi": "饱",
    "pinyin": "bǎo",
    "meaning": "No",
    "example": "今天吃得很饱，谢谢招待。(Hôm nay tôi ăn rất no, cảm ơn sự tiếp đón.)"
  },
  {
    "id": "w_hsk3_015",
    "hanzi": "北方",
    "pinyin": "běi fāng",
    "meaning": "Phía bắc; phần phía bắc một đất nước; Trung Quốc phía bắc sông Hoàng Hà",
    "example": ""
  },
  {
    "id": "w_hsk3_016",
    "hanzi": "被",
    "pinyin": "bèi",
    "meaning": "Chăn bông; qua; (biểu thị mệnh đề thể bị động)",
    "example": ""
  },
  {
    "id": "w_hsk3_017",
    "hanzi": "鼻子",
    "pinyin": "bí zi",
    "meaning": "Mũi; 隻|只",
    "example": ""
  },
  {
    "id": "w_hsk3_018",
    "hanzi": "比较",
    "pinyin": "bǐ jiào",
    "meaning": "Để so sánh; tương phản; tương đối",
    "example": ""
  },
  {
    "id": "w_hsk3_019",
    "hanzi": "比赛",
    "pinyin": "bǐsài",
    "meaning": "Cuộc thi, trận đấu",
    "example": "昨天的足球比赛太精彩了！(Trận đấu bóng đá hôm qua quá tuyệt vời!)"
  },
  {
    "id": "w_hsk3_020",
    "hanzi": "必须",
    "pinyin": "bìxū",
    "meaning": "Phải, bắt buộc phải",
    "example": "学生必须遵守学校纪律。(Học sinh bắt buộc phải tuân thủ kỷ luật nhà trường.)"
  },
  {
    "id": "w_hsk3_021",
    "hanzi": "变化",
    "pinyin": "biànhuà",
    "meaning": "Biến đổi, sự thay đổi",
    "example": "几年不见，家乡的变化太大了！(Mấy năm không gặp, quê hương thay đổi lớn quá!)"
  },
  {
    "id": "w_hsk3_022",
    "hanzi": "表示",
    "pinyin": "biǎo shì",
    "meaning": "Để thể hiện; để hiển thị; để nói",
    "example": ""
  },
  {
    "id": "w_hsk3_023",
    "hanzi": "表演",
    "pinyin": "biǎo yǎn",
    "meaning": "Chơi; trình diễn; hiệu suất",
    "example": ""
  },
  {
    "id": "w_hsk3_024",
    "hanzi": "别人",
    "pinyin": "bié ren",
    "meaning": "Những người khác; người khác; người khác",
    "example": ""
  },
  {
    "id": "w_hsk3_025",
    "hanzi": "宾馆",
    "pinyin": "bīn guǎn",
    "meaning": "Nhà nghỉ; nhà nghỉ; khách sạn",
    "example": ""
  },
  {
    "id": "w_hsk3_026",
    "hanzi": "冰箱",
    "pinyin": "bīngxiāng",
    "meaning": "Tủ lạnh",
    "example": "冰箱里放着很多新鲜水果。(Trong tủ lạnh có rất nhiều hoa quả tươi.)"
  },
  {
    "id": "w_hsk3_027",
    "hanzi": "才",
    "pinyin": "cái",
    "meaning": "Một lúc trước; ngay bây giờ; (đứng trước một mệnh đề điều kiện hoặc lý do) không cho đến khi",
    "example": ""
  },
  {
    "id": "w_hsk3_028",
    "hanzi": "菜单",
    "pinyin": "càidān",
    "meaning": "Thực đơn, menu",
    "example": "服务员，请给我们一份菜单。(Phục vụ ơi, xin mang cho chúng tôi một cuốn thực đơn.)"
  },
  {
    "id": "w_hsk3_029",
    "hanzi": "参加",
    "pinyin": "cānjiā",
    "meaning": "Tham gia, dự",
    "example": "明天我想参加学校的运动会。(Ngày mai tôi muốn tham gia đại hội thể thao của trường.)"
  },
  {
    "id": "w_hsk3_030",
    "hanzi": "草",
    "pinyin": "cǎo",
    "meaning": "Cỏ; rơm; bản thảo",
    "example": ""
  },
  {
    "id": "w_hsk3_031",
    "hanzi": "层",
    "pinyin": "céng",
    "meaning": "Lớp; tầng lớp; nhiều lớp",
    "example": ""
  },
  {
    "id": "w_hsk3_032",
    "hanzi": "差",
    "pinyin": "chà",
    "meaning": "Khác biệt với; thiếu sót; thiếu",
    "example": ""
  },
  {
    "id": "w_hsk3_033",
    "hanzi": "超市",
    "pinyin": "chāo shì",
    "meaning": "Siêu thị (viết tắt)",
    "example": ""
  },
  {
    "id": "w_hsk3_034",
    "hanzi": "衬衫",
    "pinyin": "chèn shān",
    "meaning": "Áo sơ mi; áo cánh",
    "example": ""
  },
  {
    "id": "w_hsk3_035",
    "hanzi": "成绩",
    "pinyin": "chéngjì",
    "meaning": "Thành tích, điểm số",
    "example": "这次考试他的成绩非常好。(Kỳ thi lần này thành tích của anh ấy rất tốt.)"
  },
  {
    "id": "w_hsk3_036",
    "hanzi": "城市",
    "pinyin": "chéng shì",
    "meaning": "Thành phố; thị trấn",
    "example": ""
  },
  {
    "id": "w_hsk3_037",
    "hanzi": "迟到",
    "pinyin": "chídào",
    "meaning": "Đến muộn, đi trễ",
    "example": "上学不要迟到。(Đi học không được đi muộn nhé.)"
  },
  {
    "id": "w_hsk3_038",
    "hanzi": "出现",
    "pinyin": "chū xiàn",
    "meaning": "Xuất hiện; phát sinh; nổi lên",
    "example": ""
  },
  {
    "id": "w_hsk3_039",
    "hanzi": "除了",
    "pinyin": "chú le",
    "meaning": "Bên cạnh đó; ngoài (... cũng...); ngoài ra còn có",
    "example": ""
  },
  {
    "id": "w_hsk3_040",
    "hanzi": "厨房",
    "pinyin": "chú fáng",
    "meaning": "Phòng bếp",
    "example": ""
  },
  {
    "id": "w_hsk3_041",
    "hanzi": "春",
    "pinyin": "chūn",
    "meaning": "Mùa xuân (thời gian); đồng tính nam; vui vẻ",
    "example": ""
  },
  {
    "id": "w_hsk3_042",
    "hanzi": "词语",
    "pinyin": "cí yǔ",
    "meaning": "Từ (thuật ngữ chung bao gồm từ đơn âm tiết đến cụm từ ngắn); thuật ngữ (ví dụ: thuật ngữ kỹ thuật); biểu hiện",
    "example": ""
  },
  {
    "id": "w_hsk3_043",
    "hanzi": "聪明",
    "pinyin": "cōngming",
    "meaning": "Thông minh, sáng dạ",
    "example": "这个小男孩非常聪明。(Cậu bé này vô cùng thông minh.)"
  },
  {
    "id": "w_hsk3_044",
    "hanzi": "打扫",
    "pinyin": "dǎ sǎo",
    "meaning": "Để làm sạch; quét",
    "example": ""
  },
  {
    "id": "w_hsk3_045",
    "hanzi": "打算",
    "pinyin": "dǎsuàn",
    "meaning": "Dự định, tính toán",
    "example": "放假后你打算做什么？(Sau khi nghỉ lễ bạn dự định làm gì?)"
  },
  {
    "id": "w_hsk3_046",
    "hanzi": "带",
    "pinyin": "dài",
    "meaning": "Ban nhạc; thắt lưng; thắt lưng",
    "example": ""
  },
  {
    "id": "w_hsk3_047",
    "hanzi": "担心",
    "pinyin": "dānxīn",
    "meaning": "Lo lắng, lo âu",
    "example": "妈妈总为我的健康担心。(Mẹ luôn lo lắng cho sức khỏe của tôi.)"
  },
  {
    "id": "w_hsk3_048",
    "hanzi": "蛋糕",
    "pinyin": "dàngāo",
    "meaning": "Bánh gato, bánh kem",
    "example": "祝你生日快乐，快来吃蛋糕吧！(Chúc bạn sinh nhật vui vẻ, mau lại ăn bánh kem nào!)"
  },
  {
    "id": "w_hsk3_049",
    "hanzi": "当然",
    "pinyin": "dāng rán",
    "meaning": "Chỉ tự nhiên; như nó phải vậy; chắc chắn",
    "example": ""
  },
  {
    "id": "w_hsk3_050",
    "hanzi": "地",
    "pinyin": "de",
    "meaning": "-ly; tiểu từ cấu trúc: dùng trước động từ hoặc tính từ; liên kết nó với trạng từ bổ nghĩa trước đó",
    "example": ""
  },
  {
    "id": "w_hsk3_051",
    "hanzi": "灯",
    "pinyin": "dēng",
    "meaning": "Đèn; ánh sáng; đèn lồng",
    "example": ""
  },
  {
    "id": "w_hsk3_052",
    "hanzi": "低",
    "pinyin": "dī",
    "meaning": "Thấp; bên dưới; hạ thấp (đầu của một người)",
    "example": ""
  },
  {
    "id": "w_hsk3_053",
    "hanzi": "地方",
    "pinyin": "dì fang",
    "meaning": "Khu vực; địa điểm; không gian",
    "example": ""
  },
  {
    "id": "w_hsk3_054",
    "hanzi": "地铁",
    "pinyin": "dìtiě",
    "meaning": "Tàu điện ngầm",
    "example": "坐地铁出行既快又方便。(Đi tàu điện ngầm vừa nhanh lại vừa thuận tiện.)"
  },
  {
    "id": "w_hsk3_055",
    "hanzi": "地图",
    "pinyin": "dì tú",
    "meaning": "Bản đồ; 本",
    "example": ""
  },
  {
    "id": "w_hsk3_056",
    "hanzi": "电梯",
    "pinyin": "diàn tī",
    "meaning": "Thang máy; thang cuốn; 部",
    "example": ""
  },
  {
    "id": "w_hsk3_057",
    "hanzi": "电子",
    "pinyin": "diàn zǐ",
    "meaning": "Điện tử; điện tử (vật lý hạt)",
    "example": ""
  },
  {
    "id": "w_hsk3_058",
    "hanzi": "冬",
    "pinyin": "dōng",
    "meaning": "Tiếng đánh trống; từ tượng thanh cho rat-a-tat, v.v.",
    "example": ""
  },
  {
    "id": "w_hsk3_059",
    "hanzi": "东",
    "pinyin": "dōng",
    "meaning": "Phía đông; chủ nhà (tức là ngồi ở phía đông của khách); chủ nhà",
    "example": ""
  },
  {
    "id": "w_hsk3_060",
    "hanzi": "动物",
    "pinyin": "dòng wù",
    "meaning": "Động vật; 群; 個|个",
    "example": ""
  },
  {
    "id": "w_hsk3_061",
    "hanzi": "短",
    "pinyin": "duǎn",
    "meaning": "Ngắn gọn hoặc ngắn gọn; thiếu ; điểm yếu",
    "example": ""
  },
  {
    "id": "w_hsk3_062",
    "hanzi": "段",
    "pinyin": "duàn",
    "meaning": "Đoạn văn; phần; đoạn",
    "example": ""
  },
  {
    "id": "w_hsk3_063",
    "hanzi": "锻炼",
    "pinyin": "duàn liàn",
    "meaning": "Tham gia tập thể dục; để làm việc; làm cứng lại",
    "example": ""
  },
  {
    "id": "w_hsk3_064",
    "hanzi": "多么",
    "pinyin": "duō me",
    "meaning": "Như thế nào (tuyệt vời, v.v.); cái gì (một ý tưởng tuyệt vời, v.v.); tuy nhiên (có thể khó khăn, v.v.)",
    "example": ""
  },
  {
    "id": "w_hsk3_065",
    "hanzi": "饿",
    "pinyin": "è",
    "meaning": "Đói",
    "example": "忙了一上午，肚子饿了。(Bận rộn cả buổi sáng, bụng đói meo rồi.)"
  },
  {
    "id": "w_hsk3_066",
    "hanzi": "而且",
    "pinyin": "érqiě",
    "meaning": "Mà còn, hơn nữa",
    "example": "他汉语说得好，而且会写书法。(Anh ấy nói tiếng Trung giỏi mà còn biết viết thư pháp.)"
  },
  {
    "id": "w_hsk3_067",
    "hanzi": "耳朵",
    "pinyin": "ěr duo",
    "meaning": "Tai; 個|个; 對|对",
    "example": ""
  },
  {
    "id": "w_hsk3_068",
    "hanzi": "发烧",
    "pinyin": "fā shāo",
    "meaning": "Có nhiệt độ cao (do bệnh tật); bị sốt",
    "example": ""
  },
  {
    "id": "w_hsk3_069",
    "hanzi": "发现",
    "pinyin": "fāxiàn",
    "meaning": "Phát hiện, nhận ra",
    "example": "我发现这本字典很有用。(Tôi phát hiện cuốn từ điển này rất hữu ích.)"
  },
  {
    "id": "w_hsk3_070",
    "hanzi": "方便",
    "pinyin": "fāng biàn",
    "meaning": "Thuận lợi; để giúp đỡ; để làm cho mọi việc trở nên dễ dàng với mọi người",
    "example": ""
  },
  {
    "id": "w_hsk3_071",
    "hanzi": "放",
    "pinyin": "fàng",
    "meaning": "Đặt, để, thả",
    "example": "请把书放在桌子上。(Xin hãy đặt sách lên trên bàn.)"
  },
  {
    "id": "w_hsk3_072",
    "hanzi": "放心",
    "pinyin": "fàng xīn",
    "meaning": "Cảm thấy nhẹ nhõm; để cảm thấy yên tâm; được thoải mái",
    "example": ""
  },
  {
    "id": "w_hsk3_073",
    "hanzi": "分",
    "pinyin": "fēn",
    "meaning": "Chia ; tách ra; phân bổ",
    "example": ""
  },
  {
    "id": "w_hsk3_074",
    "hanzi": "附近",
    "pinyin": "fù jìn",
    "meaning": "(ở) vùng lân cận; gần đó; láng giềng",
    "example": ""
  },
  {
    "id": "w_hsk3_075",
    "hanzi": "复习",
    "pinyin": "fùxí",
    "meaning": "Ôn tập, xem lại",
    "example": "考试前我们要认真复习功课。(Trước kỳ thi chúng ta phải nghiêm túc ôn tập bài vở.)"
  },
  {
    "id": "w_hsk3_076",
    "hanzi": "干净",
    "pinyin": "gānjìng",
    "meaning": "Sạch sẽ",
    "example": "教室被打扫得干干净净。(Lớp học được quét dọn sạch sẽ tinh tươm.)"
  },
  {
    "id": "w_hsk3_077",
    "hanzi": "敢",
    "pinyin": "gǎn",
    "meaning": "Dám ; táo bạo; (lịch sự) tôi có thể mạo hiểm được không",
    "example": ""
  },
  {
    "id": "w_hsk3_078",
    "hanzi": "感冒",
    "pinyin": "gǎn mào",
    "meaning": "Bị cảm lạnh; (cảm lạnh thông thường; 次",
    "example": ""
  },
  {
    "id": "w_hsk3_079",
    "hanzi": "刚才",
    "pinyin": "gāngcái",
    "meaning": "Vừa nãy, ban nãy",
    "example": "刚才你在跟谁通电话？(Vừa nãy bạn đang gọi điện thoại với ai thế?)"
  },
  {
    "id": "w_hsk3_080",
    "hanzi": "根据",
    "pinyin": "gēn jù",
    "meaning": "Theo ; dựa vào; cơ sở",
    "example": ""
  },
  {
    "id": "w_hsk3_081",
    "hanzi": "跟",
    "pinyin": "gēn",
    "meaning": "Gót chân; theo dõi chặt chẽ; đi cùng",
    "example": ""
  },
  {
    "id": "w_hsk3_082",
    "hanzi": "更",
    "pinyin": "gèng",
    "meaning": "Hơn; thậm chí còn hơn thế nữa; hơn nữa",
    "example": ""
  },
  {
    "id": "w_hsk3_083",
    "hanzi": "公园",
    "pinyin": "gōng yuán",
    "meaning": "Công viên công cộng",
    "example": ""
  },
  {
    "id": "w_hsk3_084",
    "hanzi": "故事",
    "pinyin": "gù shi",
    "meaning": "Chuyện kể; câu chuyện; câu chuyện",
    "example": ""
  },
  {
    "id": "w_hsk3_085",
    "hanzi": "刮",
    "pinyin": "guā",
    "meaning": "Thổi (gió)",
    "example": ""
  },
  {
    "id": "w_hsk3_086",
    "hanzi": "关",
    "pinyin": "guān",
    "meaning": "Đèo núi; đóng cửa; đóng lại",
    "example": ""
  },
  {
    "id": "w_hsk3_087",
    "hanzi": "关系",
    "pinyin": "guānxi",
    "meaning": "Quan hệ, mối quan hệ",
    "example": "我们两家关系一直很好。(Mối quan hệ giữa hai nhà chúng tôi luôn rất tốt.)"
  },
  {
    "id": "w_hsk3_088",
    "hanzi": "关心",
    "pinyin": "guān xīn",
    "meaning": "Chăm sóc cho cái gì đó; quan tâm; liên quan",
    "example": ""
  },
  {
    "id": "w_hsk3_089",
    "hanzi": "关于",
    "pinyin": "guānyú",
    "meaning": "Về, đối với",
    "example": "关于这个问题，我们下次再讨论。(Về vấn đề này, lần tới chúng ta sẽ thảo luận tiếp.)"
  },
  {
    "id": "w_hsk3_090",
    "hanzi": "国家",
    "pinyin": "guó jiā",
    "meaning": "Quốc gia; Quốc gia; tiểu bang",
    "example": ""
  },
  {
    "id": "w_hsk3_091",
    "hanzi": "果汁",
    "pinyin": "guǒ zhī",
    "meaning": "Nước ép trái cây",
    "example": ""
  },
  {
    "id": "w_hsk3_092",
    "hanzi": "过去",
    "pinyin": "guò qu",
    "meaning": "(trong) quá khứ; trước; trước đó",
    "example": ""
  },
  {
    "id": "w_hsk3_093",
    "hanzi": "还是",
    "pinyin": "hái shi",
    "meaning": "Hoặc; vẫn; tuy nhiên",
    "example": ""
  },
  {
    "id": "w_hsk3_094",
    "hanzi": "害怕",
    "pinyin": "hàipà",
    "meaning": "Sợ hãi, e ngại",
    "example": "小孩子常常害怕天黑。(Trẻ nhỏ thường sợ trời tối.)"
  },
  {
    "id": "w_hsk3_095",
    "hanzi": "河",
    "pinyin": "hé",
    "meaning": "Dòng sông; 道",
    "example": ""
  },
  {
    "id": "w_hsk3_096",
    "hanzi": "黑板",
    "pinyin": "hēi bǎn",
    "meaning": "Bảng đen; 個|个",
    "example": ""
  },
  {
    "id": "w_hsk3_097",
    "hanzi": "护照",
    "pinyin": "hùzhào",
    "meaning": "Hộ chiếu",
    "example": "出国旅游必须带好护照。(Đi du lịch nước ngoài bắt buộc phải mang theo hộ chiếu.)"
  },
  {
    "id": "w_hsk3_098",
    "hanzi": "花",
    "pinyin": "huā",
    "meaning": "Hoa; hoa; 支",
    "example": ""
  },
  {
    "id": "w_hsk3_099",
    "hanzi": "花园",
    "pinyin": "huā yuán",
    "meaning": "Vườn; 個|个",
    "example": ""
  },
  {
    "id": "w_hsk3_100",
    "hanzi": "画",
    "pinyin": "huà",
    "meaning": "Vẽ; hình ảnh; bức tranh",
    "example": ""
  },
  {
    "id": "w_hsk3_101",
    "hanzi": "坏",
    "pinyin": "huài",
    "meaning": "Xấu; hư hỏng; bị hỏng",
    "example": ""
  },
  {
    "id": "w_hsk3_102",
    "hanzi": "环境",
    "pinyin": "huánjìng",
    "meaning": "Môi trường, hoàn cảnh",
    "example": "保护环境是每个人的责任。(Bảo vệ môi trường là trách nhiệm của mỗi người.)"
  },
  {
    "id": "w_hsk3_103",
    "hanzi": "换",
    "pinyin": "huàn",
    "meaning": "Thay đổi; trao đổi",
    "example": ""
  },
  {
    "id": "w_hsk3_104",
    "hanzi": "黄",
    "pinyin": "huáng",
    "meaning": "Màu vàng; khiêu dâm; rơi qua",
    "example": ""
  },
  {
    "id": "w_hsk3_105",
    "hanzi": "会议",
    "pinyin": "huì yì",
    "meaning": "Cuộc họp; hội nghị; 屆|届",
    "example": ""
  },
  {
    "id": "w_hsk3_106",
    "hanzi": "或者",
    "pinyin": "huò zhě",
    "meaning": "Hoặc; có thể; có lẽ",
    "example": ""
  },
  {
    "id": "w_hsk3_107",
    "hanzi": "机会",
    "pinyin": "jīhuì",
    "meaning": "Cơ hội, thời cơ",
    "example": "我们要珍惜每一个学习的机会。(Chúng ta phải trân trọng từng cơ hội học tập.)"
  },
  {
    "id": "w_hsk3_108",
    "hanzi": "几乎",
    "pinyin": "jī hū",
    "meaning": "Hầu hết; gần như; thực tế",
    "example": ""
  },
  {
    "id": "w_hsk3_109",
    "hanzi": "极",
    "pinyin": "jí",
    "meaning": "Vô cùng; cực (địa lý, vật lý)",
    "example": ""
  },
  {
    "id": "w_hsk3_110",
    "hanzi": "记得",
    "pinyin": "jìde",
    "meaning": "Nhớ, ghi nhớ",
    "example": "你还记得他的名字吗？(Bạn còn nhớ tên của anh ấy không?)"
  },
  {
    "id": "w_hsk3_111",
    "hanzi": "季节",
    "pinyin": "jìjié",
    "meaning": "Mùa, mùa vụ",
    "example": "一年四个季节，我最喜欢秋天。(Một năm bốn mùa, tôi thích mùa thu nhất.)"
  },
  {
    "id": "w_hsk3_112",
    "hanzi": "检查",
    "pinyin": "jiǎn chá",
    "meaning": "Điều tra; để kiểm tra; để kiểm tra",
    "example": ""
  },
  {
    "id": "w_hsk3_113",
    "hanzi": "简单",
    "pinyin": "jiǎndān",
    "meaning": "Đơn giản",
    "example": "这个问题其实很简单。(Vấn đề này thực ra rất đơn giản.)"
  },
  {
    "id": "w_hsk3_114",
    "hanzi": "见面",
    "pinyin": "jiàn miàn",
    "meaning": "Gặp gỡ ; để xem ai đó",
    "example": ""
  },
  {
    "id": "w_hsk3_115",
    "hanzi": "健康",
    "pinyin": "jiàn kāng",
    "meaning": "Sức khỏe; khỏe mạnh",
    "example": ""
  },
  {
    "id": "w_hsk3_116",
    "hanzi": "讲",
    "pinyin": "jiǎng",
    "meaning": "Nói chuyện; để giải thích; đàm phán",
    "example": ""
  },
  {
    "id": "w_hsk3_117",
    "hanzi": "教",
    "pinyin": "jiāo",
    "meaning": "Dạy",
    "example": ""
  },
  {
    "id": "w_hsk3_118",
    "hanzi": "脚",
    "pinyin": "jiǎo",
    "meaning": "Chân; chân; căn cứ",
    "example": ""
  },
  {
    "id": "w_hsk3_119",
    "hanzi": "角",
    "pinyin": "jiǎo",
    "meaning": "Góc; góc; sừng",
    "example": ""
  },
  {
    "id": "w_hsk3_120",
    "hanzi": "接",
    "pinyin": "jiē",
    "meaning": "Đón, tiếp nhận, nghe (điện thoại)",
    "example": "我去机场接从北京来的朋友。(Tôi đi sân bay đón người bạn đến từ Bắc Kinh.)"
  },
  {
    "id": "w_hsk3_121",
    "hanzi": "街道",
    "pinyin": "jiē dào",
    "meaning": "Đường phố; phó huyện; khu dân cư",
    "example": ""
  },
  {
    "id": "w_hsk3_122",
    "hanzi": "节目",
    "pinyin": "jié mù",
    "meaning": "Chương trình; mục (trong một chương trình); 個|个",
    "example": ""
  },
  {
    "id": "w_hsk3_123",
    "hanzi": "节日",
    "pinyin": "jié rì",
    "meaning": "Ngày lễ; lễ hội",
    "example": ""
  },
  {
    "id": "w_hsk3_124",
    "hanzi": "结婚",
    "pinyin": "jié hūn",
    "meaning": "Kết hôn; kết hôn",
    "example": ""
  },
  {
    "id": "w_hsk3_125",
    "hanzi": "结束",
    "pinyin": "jiéshù",
    "meaning": "Kết thúc, chấm dứt",
    "example": "会议大概在十一点结束。(Cuộc họp dự kiến kết thúc vào khoảng 11 giờ.)"
  },
  {
    "id": "w_hsk3_126",
    "hanzi": "解决",
    "pinyin": "jiějué",
    "meaning": "Giải quyết",
    "example": "这个问题必须尽快解决。(Vấn đề này phải giải quyết càng sớm càng tốt.)"
  },
  {
    "id": "w_hsk3_127",
    "hanzi": "借",
    "pinyin": "jiè",
    "meaning": "Mượn, vay, cho mượn",
    "example": "我想去图书馆借几本中文书。(Tôi muốn đến thư viện mượn vài cuốn sách tiếng Trung.)"
  },
  {
    "id": "w_hsk3_128",
    "hanzi": "经常",
    "pinyin": "jīngcháng",
    "meaning": "Thường xuyên, hay",
    "example": "我们经常去图书馆自习。(Chúng tôi thường xuyên đến thư viện tự học.)"
  },
  {
    "id": "w_hsk3_129",
    "hanzi": "经过",
    "pinyin": "jīng guò",
    "meaning": "Vượt qua; đi qua; quá trình",
    "example": ""
  },
  {
    "id": "w_hsk3_130",
    "hanzi": "经理",
    "pinyin": "jīnglǐ",
    "meaning": "Giám đốc, quản lý",
    "example": "李经理正在会议室开会。(Giám đốc Lý đang họp trong phòng họp.)"
  },
  {
    "id": "w_hsk3_131",
    "hanzi": "久",
    "pinyin": "jiǔ",
    "meaning": "(dài) thời gian; (dài) khoảng thời gian",
    "example": ""
  },
  {
    "id": "w_hsk3_132",
    "hanzi": "旧",
    "pinyin": "jiù",
    "meaning": "Cũ",
    "example": "这辆自行车很旧了。(Chiếc xe đạp này cũ lắm rồi.)"
  },
  {
    "id": "w_hsk3_133",
    "hanzi": "举行",
    "pinyin": "jǔ xíng",
    "meaning": "Tổ chức (một cuộc họp, buổi lễ...)",
    "example": ""
  },
  {
    "id": "w_hsk3_134",
    "hanzi": "句子",
    "pinyin": "jù zi",
    "meaning": "Câu",
    "example": ""
  },
  {
    "id": "w_hsk3_135",
    "hanzi": "决定",
    "pinyin": "juédìng",
    "meaning": "Quyết định",
    "example": "经过考虑，我决定去北京留学。(Sau khi suy nghĩ, tôi quyết định đi Bắc Kinh du học.)"
  },
  {
    "id": "w_hsk3_136",
    "hanzi": "渴",
    "pinyin": "kě",
    "meaning": "Khát nước",
    "example": "跑完步我觉得很渴。(Chạy bộ xong tôi cảm thấy rất khát.)"
  },
  {
    "id": "w_hsk3_137",
    "hanzi": "可爱",
    "pinyin": "kě ài",
    "meaning": "Đáng yêu; dễ thương; đáng yêu",
    "example": ""
  },
  {
    "id": "w_hsk3_138",
    "hanzi": "刻",
    "pinyin": "kè",
    "meaning": "Quý (giờ); chốc lát; khắc",
    "example": ""
  },
  {
    "id": "w_hsk3_139",
    "hanzi": "客人",
    "pinyin": "kè rén",
    "meaning": "Du khách; khách mời; khách hàng",
    "example": ""
  },
  {
    "id": "w_hsk3_140",
    "hanzi": "空调",
    "pinyin": "kōngtiáo",
    "meaning": "Điều hòa, máy lạnh",
    "example": "夏天开空调房间很凉快。(Mùa hè bật điều hòa căn phòng rất mát mẻ.)"
  },
  {
    "id": "w_hsk3_141",
    "hanzi": "口",
    "pinyin": "kǒu",
    "meaning": "Miệng; phân loại các vật có miệng (con người, vật nuôi trong nhà)",
    "example": ""
  },
  {
    "id": "w_hsk3_142",
    "hanzi": "哭",
    "pinyin": "kū",
    "meaning": "Khóc",
    "example": "小妹妹为什么哭了？(Em gái nhỏ tại sao lại khóc thế?)"
  },
  {
    "id": "w_hsk3_143",
    "hanzi": "裤子",
    "pinyin": "kù zi",
    "meaning": "Quần dài; quần",
    "example": ""
  },
  {
    "id": "w_hsk3_144",
    "hanzi": "筷子",
    "pinyin": "kuàizi",
    "meaning": "Đũa, đôi đũa",
    "example": "中国人习惯用筷子吃饭。(Người Trung Quốc có thói quen dùng đũa ăn cơm.)"
  },
  {
    "id": "w_hsk3_145",
    "hanzi": "蓝",
    "pinyin": "lán",
    "meaning": "Màu xanh; cây chàm",
    "example": ""
  },
  {
    "id": "w_hsk3_146",
    "hanzi": "老",
    "pinyin": "lǎo",
    "meaning": "Tiền tố dùng trước họ của người hoặc chữ số chỉ thứ tự ngày sinh của các con trong gia đình hoặc để biểu thị tình cảm yêu mến, quen biết; già (của người); đáng kính (người)",
    "example": ""
  },
  {
    "id": "w_hsk3_147",
    "hanzi": "离开",
    "pinyin": "lí kāi",
    "meaning": "Khởi hành; rời đi",
    "example": ""
  },
  {
    "id": "w_hsk3_148",
    "hanzi": "礼物",
    "pinyin": "lǐ wù",
    "meaning": "Quà; hiện tại; 個|个",
    "example": ""
  },
  {
    "id": "w_hsk3_149",
    "hanzi": "历史",
    "pinyin": "lìshǐ",
    "meaning": "Lịch sử",
    "example": "中国有着悠久的历史和文化。(Trung Quốc có lịch sử và văn hóa lâu đời.)"
  },
  {
    "id": "w_hsk3_150",
    "hanzi": "脸",
    "pinyin": "liǎn",
    "meaning": "Khuôn mặt; 個|个",
    "example": ""
  },
  {
    "id": "w_hsk3_151",
    "hanzi": "练习",
    "pinyin": "liànxí",
    "meaning": "Luyện tập, bài tập",
    "example": "熟能生巧，多做练习很重要。(Trăm hay không bằng tay quen, làm nhiều bài tập rất quan trọng.)"
  },
  {
    "id": "w_hsk3_152",
    "hanzi": "辆",
    "pinyin": "liàng",
    "meaning": "Phân loại xe cộ",
    "example": ""
  },
  {
    "id": "w_hsk3_153",
    "hanzi": "了解",
    "pinyin": "liǎojiě",
    "meaning": "Hiểu rõ, tìm hiểu",
    "example": "我想深入了解中国文化。(Tôi muốn tìm hiểu sâu về văn hóa Trung Quốc.)"
  },
  {
    "id": "w_hsk3_154",
    "hanzi": "邻居",
    "pinyin": "línjū",
    "meaning": "Hàng xóm, láng giềng",
    "example": "远亲不如近邻，邻居间要互相帮助。(Bán anh em xa mua láng giềng gần, hàng xóm nên giúp đỡ nhau.)"
  },
  {
    "id": "w_hsk3_155",
    "hanzi": "楼",
    "pinyin": "lóu",
    "meaning": "Nhà trên 1 tầng; tòa nhà nhiều tầng; sàn nhà",
    "example": ""
  },
  {
    "id": "w_hsk3_156",
    "hanzi": "绿",
    "pinyin": "lǜ",
    "meaning": "Màu xanh lá cây",
    "example": ""
  },
  {
    "id": "w_hsk3_157",
    "hanzi": "马",
    "pinyin": "mǎ",
    "meaning": "Ngựa; quân ngựa hoặc kỵ binh trong cờ tướng; hiệp sĩ trong cờ vua phương Tây",
    "example": ""
  },
  {
    "id": "w_hsk3_158",
    "hanzi": "马上",
    "pinyin": "mǎshàng",
    "meaning": "Ngay lập tức, tức thì",
    "example": "我马上就到，请稍等。(Tôi đến ngay đây, xin vui lòng đợi một chút.)"
  },
  {
    "id": "w_hsk3_159",
    "hanzi": "满意",
    "pinyin": "mǎnyì",
    "meaning": "Hài lòng, vừa ý",
    "example": "老师对我的表现很满意。(Thầy giáo rất hài lòng với biểu hiện của tôi.)"
  },
  {
    "id": "w_hsk3_160",
    "hanzi": "帽子",
    "pinyin": "mào zi",
    "meaning": "Mũ; nắp; (hình) nhãn",
    "example": ""
  },
  {
    "id": "w_hsk3_161",
    "hanzi": "米",
    "pinyin": "mǐ",
    "meaning": "Cơm; mét (phân loại)",
    "example": ""
  },
  {
    "id": "w_hsk3_162",
    "hanzi": "面包",
    "pinyin": "miànbāo",
    "meaning": "Bánh mì",
    "example": "早餐我喜欢吃面包喝牛奶。(Bữa sáng tôi thích ăn bánh mì uống sữa.)"
  },
  {
    "id": "w_hsk3_163",
    "hanzi": "面条",
    "pinyin": "miàn tiáo",
    "meaning": "Mì sợi",
    "example": ""
  },
  {
    "id": "w_hsk3_164",
    "hanzi": "明白",
    "pinyin": "míng bai",
    "meaning": "Thông thoáng; rõ ràng; rõ ràng",
    "example": ""
  },
  {
    "id": "w_hsk3_165",
    "hanzi": "拿",
    "pinyin": "ná",
    "meaning": "Cầm, lấy",
    "example": "请帮我拿一下桌上的书包。(Làm ơn cầm giúp tôi chiếc cặp sách trên bàn.)"
  },
  {
    "id": "w_hsk3_166",
    "hanzi": "奶奶",
    "pinyin": "nǎi nai",
    "meaning": "(thân mật) bà (bà nội); (kính trọng) bà chủ nhà",
    "example": ""
  },
  {
    "id": "w_hsk3_167",
    "hanzi": "南",
    "pinyin": "nán",
    "meaning": "Miền nam",
    "example": ""
  },
  {
    "id": "w_hsk3_168",
    "hanzi": "难",
    "pinyin": "nán",
    "meaning": "Khó (đến...); vấn đề; khó khăn",
    "example": ""
  },
  {
    "id": "w_hsk3_169",
    "hanzi": "难过",
    "pinyin": "nánguò",
    "meaning": "Buồn bã, đau lòng, khó chịu",
    "example": "听到这个消息，大家都很伤心难过。(Nghe tin này, mọi người đều rất đau lòng.)"
  },
  {
    "id": "w_hsk3_170",
    "hanzi": "年级",
    "pinyin": "nián jí",
    "meaning": "Lớp",
    "example": ""
  },
  {
    "id": "w_hsk3_171",
    "hanzi": "年轻",
    "pinyin": "nián qīng",
    "meaning": "Trẻ",
    "example": ""
  },
  {
    "id": "w_hsk3_172",
    "hanzi": "鸟",
    "pinyin": "niǎo",
    "meaning": "Chim; 群",
    "example": ""
  },
  {
    "id": "w_hsk3_173",
    "hanzi": "努力",
    "pinyin": "nǔlì",
    "meaning": "Nỗ lực, cố gắng, chăm chỉ",
    "example": "只要努力，就一定能成功。(Chỉ cần nỗ lực thì nhất định sẽ thành công.)"
  },
  {
    "id": "w_hsk3_174",
    "hanzi": "爬山",
    "pinyin": "pá shān",
    "meaning": "Leo lên một ngọn núi; đến người leo núi; đi bộ đường dài",
    "example": ""
  },
  {
    "id": "w_hsk3_175",
    "hanzi": "盘子",
    "pinyin": "pán zi",
    "meaning": "Khay; đĩa; món ăn",
    "example": ""
  },
  {
    "id": "w_hsk3_176",
    "hanzi": "胖",
    "pinyin": "pàng",
    "meaning": "Béo, mập",
    "example": "坚持锻炼才能避免发胖。(Kiên trì tập luyện mới tránh bị tăng cân.)"
  },
  {
    "id": "w_hsk3_177",
    "hanzi": "啤酒",
    "pinyin": "píjiǔ",
    "meaning": "Bia",
    "example": "啤酒虽好，但不能喝太多。(Bia tuy ngon nhưng không nên uống quá nhiều.)"
  },
  {
    "id": "w_hsk3_178",
    "hanzi": "葡萄",
    "pinyin": "pútao",
    "meaning": "Nho, quả nho",
    "example": "这串葡萄又大又甜。(Chùm nho này vừa to lại vừa ngọt.)"
  },
  {
    "id": "w_hsk3_179",
    "hanzi": "普通话",
    "pinyin": "pǔ tōng huà",
    "meaning": "Tiếng phổ thông (ngôn ngữ phổ thông); Putonghua (tiếng phổ thông của tiếng Trung Quốc); lời nói thông thường",
    "example": ""
  },
  {
    "id": "w_hsk3_180",
    "hanzi": "骑",
    "pinyin": "qí",
    "meaning": "Cưỡi (một con vật hoặc một chiếc xe đạp); ngồi cưỡi ngựa",
    "example": ""
  },
  {
    "id": "w_hsk3_181",
    "hanzi": "其实",
    "pinyin": "qí shí",
    "meaning": "Thực ra; Trên thực tế; thực sự",
    "example": ""
  },
  {
    "id": "w_hsk3_182",
    "hanzi": "其他",
    "pinyin": "qí tā",
    "meaning": "Khác; những người khác; khác",
    "example": ""
  },
  {
    "id": "w_hsk3_183",
    "hanzi": "奇怪",
    "pinyin": "qíguài",
    "meaning": "Kỳ lạ, quái lạ",
    "example": "这件事情真奇怪。(Sự việc này thật là kỳ lạ.)"
  },
  {
    "id": "w_hsk3_184",
    "hanzi": "铅笔",
    "pinyin": "qiānbǐ",
    "meaning": "Bút chì",
    "example": "这支铅笔真好写。(Cây bút chì này viết rất êm.)"
  },
  {
    "id": "w_hsk3_185",
    "hanzi": "清楚",
    "pinyin": "qīngchu",
    "meaning": "Rõ ràng, hiểu rõ",
    "example": "请你说得清楚一点儿。(Xin bạn hãy nói rõ ràng hơn một chút.)"
  },
  {
    "id": "w_hsk3_186",
    "hanzi": "秋",
    "pinyin": "qiū",
    "meaning": "Một chiếc xích đu",
    "example": ""
  },
  {
    "id": "w_hsk3_187",
    "hanzi": "裙子",
    "pinyin": "qún zi",
    "meaning": "Váy",
    "example": ""
  },
  {
    "id": "w_hsk3_188",
    "hanzi": "然后",
    "pinyin": "rán hòu",
    "meaning": "Sau đó; sau đó (sau đó); sau đó",
    "example": ""
  },
  {
    "id": "w_hsk3_189",
    "hanzi": "热情",
    "pinyin": "rèqíng",
    "meaning": "Nhiệt tình, niềm nở",
    "example": "大家对新同学都很热情。(Mọi người đều rất nhiệt tình với học sinh mới.)"
  },
  {
    "id": "w_hsk3_190",
    "hanzi": "认为",
    "pinyin": "rènwéi",
    "meaning": "Cho rằng, nghĩ rằng",
    "example": "我认为这个办法最有效。(Tôi cho rằng cách này là hiệu quả nhất.)"
  },
  {
    "id": "w_hsk3_191",
    "hanzi": "认真",
    "pinyin": "rènzhēn",
    "meaning": "Chăm chỉ, nghiêm túc",
    "example": "他学习态度很认真。(Thái độ học tập của anh ấy rất nghiêm túc.)"
  },
  {
    "id": "w_hsk3_192",
    "hanzi": "容易",
    "pinyin": "róngyì",
    "meaning": "Dễ dàng",
    "example": "学好一门外语不容易。(Học giỏi một ngoại ngữ không hề dễ dàng.)"
  },
  {
    "id": "w_hsk3_193",
    "hanzi": "如果",
    "pinyin": "rúguǒ",
    "meaning": "Nếu, nếu như",
    "example": "如果有不懂的地方，请随时问我。(Nếu có chỗ nào không hiểu, xin cứ hỏi tôi bất cứ lúc nào.)"
  },
  {
    "id": "w_hsk3_194",
    "hanzi": "伞",
    "pinyin": "sǎn",
    "meaning": "Chiếc ô; dù che nắng",
    "example": ""
  },
  {
    "id": "w_hsk3_195",
    "hanzi": "上网",
    "pinyin": "shàng wǎng",
    "meaning": "Được sử dụng internet; giăng lưới (trong trò chơi thể thao hoặc để che vật gì đó); được lưới (cá)",
    "example": ""
  },
  {
    "id": "w_hsk3_196",
    "hanzi": "生气",
    "pinyin": "shēngqì",
    "meaning": "Tức giận, giận dữ",
    "example": "他生气地离开了房间。(Anh ấy tức giận rời khỏi căn phòng.)"
  },
  {
    "id": "w_hsk3_197",
    "hanzi": "声音",
    "pinyin": "shēng yīn",
    "meaning": "Tiếng nói; âm thanh",
    "example": ""
  },
  {
    "id": "w_hsk3_198",
    "hanzi": "使",
    "pinyin": "shǐ",
    "meaning": "Làm ; gây ra ; để kích hoạt",
    "example": ""
  },
  {
    "id": "w_hsk3_199",
    "hanzi": "世界",
    "pinyin": "shìjiè",
    "meaning": "Thế giới",
    "example": "我想去看看外面的大世界。(Tôi muốn đi ngắm nhìn thế giới bao la bên ngoài.)"
  },
  {
    "id": "w_hsk3_200",
    "hanzi": "瘦",
    "pinyin": "shòu",
    "meaning": "Gầy, ốm",
    "example": "最近工作太累，他瘦了不少。(Dạo này công việc quá mệt, anh ấy gầy đi trông thấy.)"
  },
  {
    "id": "w_hsk3_201",
    "hanzi": "舒服",
    "pinyin": "shūfu",
    "meaning": "Dễ chịu, thoải mái",
    "example": "喝了一杯热茶，感觉舒服多了。(Uống một ly trà nóng, cảm thấy dễ chịu hơn nhiều.)"
  },
  {
    "id": "w_hsk3_202",
    "hanzi": "叔叔",
    "pinyin": "shū shu",
    "meaning": "Em trai của bố; chú; Đài Loan PR.",
    "example": ""
  },
  {
    "id": "w_hsk3_203",
    "hanzi": "树",
    "pinyin": "shù",
    "meaning": "Cây; trồng trọt; để thiết lập",
    "example": ""
  },
  {
    "id": "w_hsk3_204",
    "hanzi": "数学",
    "pinyin": "shù xué",
    "meaning": "Toán học; toán học",
    "example": ""
  },
  {
    "id": "w_hsk3_205",
    "hanzi": "刷",
    "pinyin": "shuā",
    "meaning": "Chải; vẽ; bôi bẩn",
    "example": ""
  },
  {
    "id": "w_hsk3_206",
    "hanzi": "双",
    "pinyin": "shuāng",
    "meaning": "Hai; gấp đôi; cặp",
    "example": ""
  },
  {
    "id": "w_hsk3_207",
    "hanzi": "水平",
    "pinyin": "shuǐ píng",
    "meaning": "Mức độ (thành tích, v.v.); tiêu chuẩn; ngang",
    "example": ""
  },
  {
    "id": "w_hsk3_208",
    "hanzi": "司机",
    "pinyin": "sījī",
    "meaning": "Tài xế, người lái xe",
    "example": "司机师傅开车很平稳。(Bác tài xế lái xe rất êm ái.)"
  },
  {
    "id": "w_hsk3_209",
    "hanzi": "虽然",
    "pinyin": "suīrán",
    "meaning": "Tuy rằng, mặc dù",
    "example": "虽然累，但我很高兴。(Mặc dù mệt, nhưng tôi rất vui.)"
  },
  {
    "id": "w_hsk3_210",
    "hanzi": "太阳",
    "pinyin": "tàiyáng",
    "meaning": "Mặt trời",
    "example": "早上太阳从东方升起。(Buổi sáng mặt trời mọc ở hướng đông.)"
  },
  {
    "id": "w_hsk3_211",
    "hanzi": "糖",
    "pinyin": "táng",
    "meaning": "Đường; đồ ngọt; kẹo",
    "example": ""
  },
  {
    "id": "w_hsk3_212",
    "hanzi": "特别",
    "pinyin": "tè bié",
    "meaning": "Đặc biệt; đặc biệt; đặc biệt",
    "example": ""
  },
  {
    "id": "w_hsk3_213",
    "hanzi": "疼",
    "pinyin": "téng",
    "meaning": "Đau",
    "example": "他头疼得厉害，需要休息。(Anh ấy bị đau đầu dữ dội, cần được nghỉ ngơi.)"
  },
  {
    "id": "w_hsk3_214",
    "hanzi": "提高",
    "pinyin": "tígāo",
    "meaning": "Nâng cao, cải thiện",
    "example": "练习听力能提高汉语水平。(Luyện nghe có thể nâng cao trình độ tiếng Trung.)"
  },
  {
    "id": "w_hsk3_215",
    "hanzi": "体育",
    "pinyin": "tǐyù",
    "meaning": "Thể dục, thể thao",
    "example": "经常参加体育活动能强身健体。(Thường xuyên tham gia hoạt động thể thao giúp rèn luyện cơ thể.)"
  },
  {
    "id": "w_hsk3_216",
    "hanzi": "甜",
    "pinyin": "tián",
    "meaning": "Ngọt ngào",
    "example": ""
  },
  {
    "id": "w_hsk3_217",
    "hanzi": "条",
    "pinyin": "tiáo",
    "meaning": "Dải; mục; bài viết",
    "example": ""
  },
  {
    "id": "w_hsk3_218",
    "hanzi": "同事",
    "pinyin": "tóngshì",
    "meaning": "Đồng nghiệp",
    "example": "我和同事们相处得很融洽。(Tôi và các đồng nghiệp chung sống rất hòa thuận.)"
  },
  {
    "id": "w_hsk3_219",
    "hanzi": "同意",
    "pinyin": "tóng yì",
    "meaning": "Đồng ý; đồng ý; phê duyệt",
    "example": ""
  },
  {
    "id": "w_hsk3_220",
    "hanzi": "头发",
    "pinyin": "tóu fa",
    "meaning": "Tóc (trên đầu)",
    "example": ""
  },
  {
    "id": "w_hsk3_221",
    "hanzi": "突然",
    "pinyin": "tūrán",
    "meaning": "Đột nhiên, bất ngờ",
    "example": "天突然下起了大雨。(Trời đột nhiên đổ cơn mưa to.)"
  },
  {
    "id": "w_hsk3_222",
    "hanzi": "图书馆",
    "pinyin": "tú shū guǎn",
    "meaning": "Thư viện; 個|个",
    "example": ""
  },
  {
    "id": "w_hsk3_223",
    "hanzi": "腿",
    "pinyin": "tuǐ",
    "meaning": "Chân",
    "example": ""
  },
  {
    "id": "w_hsk3_224",
    "hanzi": "完成",
    "pinyin": "wán chéng",
    "meaning": "Để hoàn thành; để hoàn thành",
    "example": ""
  },
  {
    "id": "w_hsk3_225",
    "hanzi": "碗",
    "pinyin": "wǎn",
    "meaning": "Cái bát; tách; 個|个",
    "example": ""
  },
  {
    "id": "w_hsk3_226",
    "hanzi": "万",
    "pinyin": "wàn",
    "meaning": "Mười nghìn; một con số tuyệt vời",
    "example": ""
  },
  {
    "id": "w_hsk3_227",
    "hanzi": "忘记",
    "pinyin": "wàngjì",
    "meaning": "Quên, không nhớ",
    "example": "别忘记明天带雨伞。(Đừng quên mang ô vào ngày mai nhé.)"
  },
  {
    "id": "w_hsk3_228",
    "hanzi": "为了",
    "pinyin": "wèi le",
    "meaning": "Để; nhằm mục đích; để",
    "example": ""
  },
  {
    "id": "w_hsk3_229",
    "hanzi": "为什么",
    "pinyin": "wèishénme",
    "meaning": "Tại sao, vì sao",
    "example": "你为什么喜欢学中文？(Tại sao bạn lại thích học tiếng Trung?)"
  },
  {
    "id": "w_hsk3_230",
    "hanzi": "位",
    "pinyin": "wèi",
    "meaning": "Chức vụ; vị trí; địa điểm",
    "example": ""
  },
  {
    "id": "w_hsk3_231",
    "hanzi": "文化",
    "pinyin": "wénhuà",
    "meaning": "Văn hóa",
    "example": "学习一种语言就是了解一种文化。(Học một ngôn ngữ chính là tìm hiểu một nền văn hóa.)"
  },
  {
    "id": "w_hsk3_232",
    "hanzi": "西",
    "pinyin": "xī",
    "meaning": "Hướng tây",
    "example": ""
  },
  {
    "id": "w_hsk3_233",
    "hanzi": "习惯",
    "pinyin": "xíguàn",
    "meaning": "Thói quen, quen với",
    "example": "早睡早起是一个好习惯。(Ngủ sớm dậy sớm là một thói quen tốt.)"
  },
  {
    "id": "w_hsk3_234",
    "hanzi": "洗手间",
    "pinyin": "xǐ shǒu jiān",
    "meaning": "Nhà vệ sinh; nhà vệ sinh; nhà vệ sinh",
    "example": ""
  },
  {
    "id": "w_hsk3_235",
    "hanzi": "洗澡",
    "pinyin": "xǐ zǎo",
    "meaning": "Đi tắm; đi tắm",
    "example": ""
  },
  {
    "id": "w_hsk3_236",
    "hanzi": "夏",
    "pinyin": "xià",
    "meaning": "Mùa hè",
    "example": ""
  },
  {
    "id": "w_hsk3_237",
    "hanzi": "先",
    "pinyin": "xiān",
    "meaning": "Sớm; trước; trước đây",
    "example": ""
  },
  {
    "id": "w_hsk3_238",
    "hanzi": "香蕉",
    "pinyin": "xiāngjiāo",
    "meaning": "Chuối, quả chuối",
    "example": "吃香蕉对消化有好处。(Ăn chuối rất có lợi cho tiêu hóa.)"
  },
  {
    "id": "w_hsk3_239",
    "hanzi": "相同",
    "pinyin": "xiāng tóng",
    "meaning": "Giống hệt nhau; giống nhau",
    "example": ""
  },
  {
    "id": "w_hsk3_240",
    "hanzi": "相信",
    "pinyin": "xiāngxìn",
    "meaning": "Tin tưởng, tin cậy",
    "example": "我相信你一定能做得更好。(Tôi tin bạn nhất định có thể làm tốt hơn.)"
  },
  {
    "id": "w_hsk3_241",
    "hanzi": "像",
    "pinyin": "xiàng",
    "meaning": "Giống ; giống như ; trông như thể",
    "example": ""
  },
  {
    "id": "w_hsk3_242",
    "hanzi": "小心",
    "pinyin": "xiǎo xīn",
    "meaning": "Phải cẩn thận; chăm sóc",
    "example": ""
  },
  {
    "id": "w_hsk3_243",
    "hanzi": "校长",
    "pinyin": "xiào zhǎng",
    "meaning": "(cao đẳng; đại học) chủ tịch; hiệu trưởng",
    "example": ""
  },
  {
    "id": "w_hsk3_244",
    "hanzi": "鞋",
    "pinyin": "xié",
    "meaning": "Giày; 隻|只",
    "example": ""
  },
  {
    "id": "w_hsk3_245",
    "hanzi": "新闻",
    "pinyin": "xīn wén",
    "meaning": "Tin tức; 個|个",
    "example": ""
  },
  {
    "id": "w_hsk3_246",
    "hanzi": "新鲜",
    "pinyin": "xīn xiān",
    "meaning": "Tươi (kinh nghiệm; thực phẩm, v.v.); sự tươi mát",
    "example": ""
  },
  {
    "id": "w_hsk3_247",
    "hanzi": "信",
    "pinyin": "xìn",
    "meaning": "Thư; thư; tin tưởng",
    "example": ""
  },
  {
    "id": "w_hsk3_248",
    "hanzi": "行李箱",
    "pinyin": "xínglixiāng",
    "meaning": "Va li hành lý",
    "example": "我的行李箱装满了衣服。(Chiếc va li hành lý của tôi chứa đầy quần áo.)"
  },
  {
    "id": "w_hsk3_249",
    "hanzi": "兴趣",
    "pinyin": "xìng qù",
    "meaning": "Quan tâm (mong muốn biết về cái gì đó); sự quan tâm (điều mà một người quan tâm); sở thích",
    "example": ""
  },
  {
    "id": "w_hsk3_250",
    "hanzi": "熊猫",
    "pinyin": "xióng māo",
    "meaning": "Gấu trúc",
    "example": ""
  },
  {
    "id": "w_hsk3_251",
    "hanzi": "需要",
    "pinyin": "xū yào",
    "meaning": "Cần ; muốn ; yêu cầu",
    "example": ""
  },
  {
    "id": "w_hsk3_252",
    "hanzi": "选择",
    "pinyin": "xuǎnzé",
    "meaning": "Lựa chọn, chọn lựa",
    "example": "面对困难，我们要做出正确的选择。(Đối mặt với khó khăn, chúng ta phải đưa ra lựa chọn đúng đắn.)"
  },
  {
    "id": "w_hsk3_253",
    "hanzi": "眼镜",
    "pinyin": "yǎn jìng",
    "meaning": "Kính đeo mắt; kính mắt",
    "example": ""
  },
  {
    "id": "w_hsk3_254",
    "hanzi": "要求",
    "pinyin": "yāoqiú",
    "meaning": "Yêu cầu, đòi hỏi",
    "example": "老师对我们的要求很严格。(Thầy giáo có yêu cầu rất nghiêm khắc đối với chúng tôi.)"
  },
  {
    "id": "w_hsk3_255",
    "hanzi": "爷爷",
    "pinyin": "yé ye",
    "meaning": "(thân mật) bố của bố; ông nội",
    "example": ""
  },
  {
    "id": "w_hsk3_256",
    "hanzi": "一定",
    "pinyin": "yī dìng",
    "meaning": "Chắc chắn ; chắc chắn; nhất thiết",
    "example": ""
  },
  {
    "id": "w_hsk3_257",
    "hanzi": "一共",
    "pinyin": "yī gòng",
    "meaning": "Hoàn toàn",
    "example": ""
  },
  {
    "id": "w_hsk3_258",
    "hanzi": "一会儿",
    "pinyin": "yī huì r",
    "meaning": "Một lúc; cũng pr.",
    "example": ""
  },
  {
    "id": "w_hsk3_259",
    "hanzi": "一样",
    "pinyin": "yī yàng",
    "meaning": "Như nhau; giống; bằng",
    "example": ""
  },
  {
    "id": "w_hsk3_260",
    "hanzi": "以后",
    "pinyin": "yǐ hòu",
    "meaning": "Sau đó; sau đó; sau đó",
    "example": ""
  },
  {
    "id": "w_hsk3_261",
    "hanzi": "以前",
    "pinyin": "yǐ qián",
    "meaning": "Trước; trước đây; trước đó",
    "example": ""
  },
  {
    "id": "w_hsk3_262",
    "hanzi": "以为",
    "pinyin": "yǐ wéi",
    "meaning": "Tin tưởng; suy nghĩ ; để xem xét",
    "example": ""
  },
  {
    "id": "w_hsk3_263",
    "hanzi": "一般",
    "pinyin": "yī bān",
    "meaning": "Như nhau; bình thường; tầm thường",
    "example": ""
  },
  {
    "id": "w_hsk3_264",
    "hanzi": "一边",
    "pinyin": "yìbiān",
    "meaning": "Vừa... vừa...",
    "example": "他喜欢一边听音乐一边做作业。(Cậu ấy thích vừa nghe nhạc vừa làm bài tập.)"
  },
  {
    "id": "w_hsk3_265",
    "hanzi": "一直",
    "pinyin": "yìzhí",
    "meaning": "Luôn luôn, thẳng một mạch",
    "example": "沿着这条路一直往前走就到了。(Cứ đi thẳng men theo con đường này là tới.)"
  },
  {
    "id": "w_hsk3_266",
    "hanzi": "音乐",
    "pinyin": "yīnyuè",
    "meaning": "Âm nhạc",
    "example": "优美的音乐让人心情放松。(Âm nhạc êm dịu khiến tâm trạng con người thư thái.)"
  },
  {
    "id": "w_hsk3_267",
    "hanzi": "银行",
    "pinyin": "yín háng",
    "meaning": "Ngân hàng; 個|个",
    "example": ""
  },
  {
    "id": "w_hsk3_268",
    "hanzi": "应该",
    "pinyin": "yīnggāi",
    "meaning": "Nên, cần phải",
    "example": "身体不舒服应该去看医生。(Cơ thể không khỏe thì nên đi khám bác sĩ.)"
  },
  {
    "id": "w_hsk3_269",
    "hanzi": "影响",
    "pinyin": "yǐngxiǎng",
    "meaning": "Ảnh hưởng, tác động",
    "example": "熬夜会严重影响身体健康。(Thức khuya sẽ ảnh hưởng nghiêm trọng đến sức khỏe.)"
  },
  {
    "id": "w_hsk3_270",
    "hanzi": "用",
    "pinyin": "yòng",
    "meaning": "Để sử dụng; tuyển dụng; phải",
    "example": ""
  },
  {
    "id": "w_hsk3_271",
    "hanzi": "游戏",
    "pinyin": "yóu xì",
    "meaning": "Trò chơi; chơi",
    "example": ""
  },
  {
    "id": "w_hsk3_272",
    "hanzi": "有名",
    "pinyin": "yǒu míng",
    "meaning": "Nổi tiếng; nổi tiếng",
    "example": ""
  },
  {
    "id": "w_hsk3_273",
    "hanzi": "又",
    "pinyin": "yòu",
    "meaning": "(một lần) lần nữa; Mà còn; cả...và...",
    "example": ""
  },
  {
    "id": "w_hsk3_274",
    "hanzi": "遇到",
    "pinyin": "yùdào",
    "meaning": "Gặp phải, bắt gặp",
    "example": "在学习中遇到困难要多问。(Trong học tập gặp khó khăn thì phải hỏi nhiều.)"
  },
  {
    "id": "w_hsk3_275",
    "hanzi": "愿意",
    "pinyin": "yuànyì",
    "meaning": "Sẵn lòng, bằng lòng",
    "example": "你愿意跟我一起去北京吗？(Bạn có bằng lòng cùng tôi đi Bắc Kinh không?)"
  },
  {
    "id": "w_hsk3_276",
    "hanzi": "越",
    "pinyin": "yuè",
    "meaning": "Vượt quá ; trèo qua; vượt qua",
    "example": ""
  },
  {
    "id": "w_hsk3_277",
    "hanzi": "月亮",
    "pinyin": "yuèliang",
    "meaning": "Mặt trăng",
    "example": "中秋节的月亮特别圆。(Mặt trăng đêm Trung thu đặc biệt tròn trịa.)"
  },
  {
    "id": "w_hsk3_278",
    "hanzi": "云",
    "pinyin": "yún",
    "meaning": "Đám mây",
    "example": ""
  },
  {
    "id": "w_hsk3_279",
    "hanzi": "站",
    "pinyin": "zhàn",
    "meaning": "Ga tàu; đứng; dừng lại",
    "example": ""
  },
  {
    "id": "w_hsk3_280",
    "hanzi": "着急",
    "pinyin": "zháojí",
    "meaning": "Lo lắng, sốt ruột, cuống quýt",
    "example": "别着急，事情总会有办法解决的。(Đừng sốt ruột, sự việc rồi sẽ có cách giải quyết thôi.)"
  },
  {
    "id": "w_hsk3_281",
    "hanzi": "照顾",
    "pinyin": "zhàogù",
    "meaning": "Chăm sóc, trông nom",
    "example": "生病时护士细心地照顾他。(Khi bị ốm, y tá đã chăm sóc anh ấy rất chu đáo.)"
  },
  {
    "id": "w_hsk3_282",
    "hanzi": "照片",
    "pinyin": "zhào piàn",
    "meaning": "Chụp ảnh; hình ảnh; 套",
    "example": ""
  },
  {
    "id": "w_hsk3_283",
    "hanzi": "照相机",
    "pinyin": "zhào xiàng jī",
    "meaning": "Máy ảnh; 架; 部",
    "example": ""
  },
  {
    "id": "w_hsk3_284",
    "hanzi": "只",
    "pinyin": "zhī",
    "meaning": "Phân loại cho các loài chim và động vật nhất định; một trong một cặp; một số đồ dùng",
    "example": ""
  },
  {
    "id": "w_hsk3_285",
    "hanzi": "终于",
    "pinyin": "zhōng yú",
    "meaning": "Cuối cùng; cuối cùng; cuối cùng",
    "example": ""
  },
  {
    "id": "w_hsk3_286",
    "hanzi": "中间",
    "pinyin": "zhōng jiān",
    "meaning": "Giữa; trung cấp; giữa",
    "example": ""
  },
  {
    "id": "w_hsk3_287",
    "hanzi": "种",
    "pinyin": "zhǒng",
    "meaning": "Abbr. cho 物種|物种; chi; cuộc đua",
    "example": ""
  },
  {
    "id": "w_hsk3_288",
    "hanzi": "重要",
    "pinyin": "zhòng yào",
    "meaning": "Quan trọng; có ý nghĩa; chính",
    "example": ""
  },
  {
    "id": "w_hsk3_289",
    "hanzi": "周末",
    "pinyin": "zhōu mò",
    "meaning": "Cuối tuần",
    "example": ""
  },
  {
    "id": "w_hsk3_290",
    "hanzi": "主要",
    "pinyin": "zhǔ yào",
    "meaning": "Chủ yếu; hiệu trưởng; chính",
    "example": ""
  },
  {
    "id": "w_hsk3_291",
    "hanzi": "祝",
    "pinyin": "zhù",
    "meaning": "Mong muốn ; để bày tỏ những lời chúc tốt đẹp; cầu nguyện",
    "example": ""
  },
  {
    "id": "w_hsk3_292",
    "hanzi": "注意",
    "pinyin": "zhù yì",
    "meaning": "Để ý tới; chú ý đến",
    "example": ""
  },
  {
    "id": "w_hsk3_293",
    "hanzi": "字典",
    "pinyin": "zì diǎn",
    "meaning": "Từ điển; từ điển nhân vật",
    "example": ""
  },
  {
    "id": "w_hsk3_294",
    "hanzi": "自己",
    "pinyin": "zì jǐ",
    "meaning": "Chính mình; của riêng mình",
    "example": ""
  },
  {
    "id": "w_hsk3_295",
    "hanzi": "总是",
    "pinyin": "zǒngshì",
    "meaning": "Luôn luôn, lúc nào cũng",
    "example": "他总是第一个来到教室。(Cậu ấy luôn là người đầu tiên đến lớp.)"
  },
  {
    "id": "w_hsk3_296",
    "hanzi": "最近",
    "pinyin": "zuì jìn",
    "meaning": "Gần đây; gần đây; những ngày này",
    "example": ""
  },
  {
    "id": "w_hsk3_297",
    "hanzi": "作业",
    "pinyin": "zuò yè",
    "meaning": "Phân công trường học; bài tập về nhà; công việc",
    "example": ""
  },
  {
    "id": "w_hsk3_298",
    "hanzi": "作用",
    "pinyin": "zuòyòng",
    "meaning": "Tác dụng, vai trò",
    "example": "这种药对感冒有很好的作用。(Loại thuốc này có tác dụng rất tốt đối với bệnh cảm.)"
  }
];
  const DEFAULT_HSK4_WORDS = [
  {
    "id": "w_hsk4_001",
    "hanzi": "爱情",
    "pinyin": "ài qíng",
    "meaning": "Lãng mạn; tình yêu (lãng mạn)",
    "example": ""
  },
  {
    "id": "w_hsk4_002",
    "hanzi": "安排",
    "pinyin": "ān pái",
    "meaning": "Sắp xếp; lập kế hoạch; để thiết lập",
    "example": ""
  },
  {
    "id": "w_hsk4_003",
    "hanzi": "安全",
    "pinyin": "ān quán",
    "meaning": "An toàn; chắc chắn; an toàn",
    "example": ""
  },
  {
    "id": "w_hsk4_004",
    "hanzi": "暗",
    "pinyin": "àn",
    "meaning": "Đóng (một cánh cửa); nhật thực; lộn xộn",
    "example": ""
  },
  {
    "id": "w_hsk4_005",
    "hanzi": "按时",
    "pinyin": "àn shí",
    "meaning": "Đúng giờ; trước thời hạn; đúng tiến độ",
    "example": ""
  },
  {
    "id": "w_hsk4_006",
    "hanzi": "按照",
    "pinyin": "àn zhào",
    "meaning": "Theo ; phù hợp với; trong ánh sáng của",
    "example": ""
  },
  {
    "id": "w_hsk4_007",
    "hanzi": "包括",
    "pinyin": "bāo kuò",
    "meaning": "Bao gồm; bao gồm; liên quan đến",
    "example": ""
  },
  {
    "id": "w_hsk4_008",
    "hanzi": "保护",
    "pinyin": "bǎo hù",
    "meaning": "Để bảo vệ; để bảo vệ; để bảo vệ",
    "example": ""
  },
  {
    "id": "w_hsk4_009",
    "hanzi": "保证",
    "pinyin": "bǎo zhèng",
    "meaning": "Bảo đảm; để đảm bảo; để đảm bảo",
    "example": ""
  },
  {
    "id": "w_hsk4_010",
    "hanzi": "抱",
    "pinyin": "bào",
    "meaning": "Giữ ; mang (trong vòng tay của một người); ôm hoặc ôm",
    "example": ""
  },
  {
    "id": "w_hsk4_011",
    "hanzi": "抱歉",
    "pinyin": "bào qiàn",
    "meaning": "Xin lỗi; cảm thấy có lỗi; Xin lỗi!",
    "example": ""
  },
  {
    "id": "w_hsk4_012",
    "hanzi": "报道",
    "pinyin": "bào dào",
    "meaning": "Báo cáo; bạn",
    "example": ""
  },
  {
    "id": "w_hsk4_013",
    "hanzi": "报名",
    "pinyin": "bào míng",
    "meaning": "Để đăng ký; để nhập tên của một người; áp dụng",
    "example": ""
  },
  {
    "id": "w_hsk4_014",
    "hanzi": "倍",
    "pinyin": "bèi",
    "meaning": "(hai; ba, v.v.) -fold; lần (số nhân)",
    "example": ""
  },
  {
    "id": "w_hsk4_015",
    "hanzi": "本来",
    "pinyin": "běn lái",
    "meaning": "Nguyên bản; ban đầu; lúc đầu",
    "example": ""
  },
  {
    "id": "w_hsk4_016",
    "hanzi": "笨",
    "pinyin": "bèn",
    "meaning": "Ngốc nghếch; ngu si; ngớ ngẩn",
    "example": ""
  },
  {
    "id": "w_hsk4_017",
    "hanzi": "笔记本",
    "pinyin": "bǐ jì běn",
    "meaning": "Sổ tay",
    "example": ""
  },
  {
    "id": "w_hsk4_018",
    "hanzi": "毕业",
    "pinyin": "bì yè",
    "meaning": "Tốt nghiệp; tốt nghiệp; học xong",
    "example": ""
  },
  {
    "id": "w_hsk4_019",
    "hanzi": "遍",
    "pinyin": "biàn",
    "meaning": "Ở khắp mọi nơi; khắp nơi ; phân loại cho hành động: một lần",
    "example": ""
  },
  {
    "id": "w_hsk4_020",
    "hanzi": "标准",
    "pinyin": "biāo zhǔn",
    "meaning": "(chính thức) tiêu chuẩn; định mức; tiêu chí",
    "example": ""
  },
  {
    "id": "w_hsk4_021",
    "hanzi": "表达",
    "pinyin": "biǎo dá",
    "meaning": "Lên tiếng (một ý kiến); để thể hiện; để truyền đạt",
    "example": ""
  },
  {
    "id": "w_hsk4_022",
    "hanzi": "表格",
    "pinyin": "biǎo gé",
    "meaning": "Hình thức; bàn; bạn",
    "example": ""
  },
  {
    "id": "w_hsk4_023",
    "hanzi": "表扬",
    "pinyin": "biǎo yáng",
    "meaning": "Khen ngợi; khen ngợi",
    "example": ""
  },
  {
    "id": "w_hsk4_024",
    "hanzi": "饼干",
    "pinyin": "bǐng gān",
    "meaning": "Bánh quy; bánh quy giòn; bánh quy",
    "example": ""
  },
  {
    "id": "w_hsk4_025",
    "hanzi": "并且",
    "pinyin": "bìng qiě",
    "meaning": "Và; bên cạnh đó; Hơn thế nữa",
    "example": ""
  },
  {
    "id": "w_hsk4_026",
    "hanzi": "博士",
    "pinyin": "bó shì",
    "meaning": "Bác sĩ; viện sĩ triều đình (ở Trung Quốc thời phong kiến); Tiến sĩ",
    "example": ""
  },
  {
    "id": "w_hsk4_027",
    "hanzi": "不但",
    "pinyin": "búdàn",
    "meaning": "Không những, không chỉ",
    "example": "这双鞋不但漂亮，而且很舒服。(Đôi giày này không những đẹp mà còn rất êm ái.)"
  },
  {
    "id": "w_hsk4_028",
    "hanzi": "不过",
    "pinyin": "bù guò",
    "meaning": "Chỉ một; chỉ đơn thuần là ; không nhiều hơn",
    "example": ""
  },
  {
    "id": "w_hsk4_029",
    "hanzi": "不得不",
    "pinyin": "bù dé bù",
    "meaning": "Không có lựa chọn hay lựa chọn nào khác ngoài việc; không thể nhưng; phải",
    "example": ""
  },
  {
    "id": "w_hsk4_030",
    "hanzi": "不管",
    "pinyin": "bù guǎn",
    "meaning": "Không có vấn đề gì (cái gì; như thế nào); bất kể",
    "example": ""
  },
  {
    "id": "w_hsk4_031",
    "hanzi": "不仅",
    "pinyin": "bù jǐn",
    "meaning": "Không chỉ (cái này); không chỉ (...) mà còn",
    "example": ""
  },
  {
    "id": "w_hsk4_032",
    "hanzi": "部分",
    "pinyin": "bù fèn",
    "meaning": "Phần; chia sẻ; phần",
    "example": ""
  },
  {
    "id": "w_hsk4_033",
    "hanzi": "擦",
    "pinyin": "cā",
    "meaning": "Lau; để xóa; cọ xát (nét cọ trong tranh)",
    "example": ""
  },
  {
    "id": "w_hsk4_034",
    "hanzi": "猜",
    "pinyin": "cāi",
    "meaning": "Đoán",
    "example": ""
  },
  {
    "id": "w_hsk4_035",
    "hanzi": "材料",
    "pinyin": "cái liào",
    "meaning": "Vật liệu; dữ liệu; sự sáng tạo",
    "example": ""
  },
  {
    "id": "w_hsk4_036",
    "hanzi": "参观",
    "pinyin": "cān guān",
    "meaning": "Để nhìn xung quanh; đi tham quan; đến thăm",
    "example": ""
  },
  {
    "id": "w_hsk4_037",
    "hanzi": "差不多",
    "pinyin": "chà bu duō",
    "meaning": "Hầu hết; gần như; nhiều hay ít",
    "example": ""
  },
  {
    "id": "w_hsk4_038",
    "hanzi": "长城",
    "pinyin": "Cháng chéng",
    "meaning": "Vạn Lý Trường Thành",
    "example": ""
  },
  {
    "id": "w_hsk4_039",
    "hanzi": "长江",
    "pinyin": "Cháng Jiāng",
    "meaning": "Sông Dương Tử; hoặc Trường Giang",
    "example": ""
  },
  {
    "id": "w_hsk4_040",
    "hanzi": "尝",
    "pinyin": "cháng",
    "meaning": "Nếm thử",
    "example": ""
  },
  {
    "id": "w_hsk4_041",
    "hanzi": "场",
    "pinyin": "chǎng",
    "meaning": "Nơi rộng lớn được sử dụng cho một mục đích cụ thể; sân khấu; cảnh (của một vở kịch)",
    "example": ""
  },
  {
    "id": "w_hsk4_042",
    "hanzi": "超过",
    "pinyin": "chāo guò",
    "meaning": "Vượt qua; vượt quá ; vượt xa",
    "example": ""
  },
  {
    "id": "w_hsk4_043",
    "hanzi": "吵",
    "pinyin": "chǎo",
    "meaning": "Cãi nhau; gây ồn ào; ồn ào",
    "example": ""
  },
  {
    "id": "w_hsk4_044",
    "hanzi": "乘坐",
    "pinyin": "chéng zuò",
    "meaning": "Đi xe (trong một chiếc xe)",
    "example": ""
  },
  {
    "id": "w_hsk4_045",
    "hanzi": "成功",
    "pinyin": "chéng gōng",
    "meaning": "Thành công; để thành công; 個|个",
    "example": ""
  },
  {
    "id": "w_hsk4_046",
    "hanzi": "成熟",
    "pinyin": "chéng shú",
    "meaning": "Trưởng thành; chín; trưởng thành",
    "example": ""
  },
  {
    "id": "w_hsk4_047",
    "hanzi": "成为",
    "pinyin": "chéng wéi",
    "meaning": "Trở thành; biến thành",
    "example": ""
  },
  {
    "id": "w_hsk4_048",
    "hanzi": "诚实",
    "pinyin": "chéng shí",
    "meaning": "Trung thực; trung thực; đáng kính",
    "example": ""
  },
  {
    "id": "w_hsk4_049",
    "hanzi": "吃惊",
    "pinyin": "chī jīng",
    "meaning": "Bị giật mình; bị sốc; ngạc nhiên",
    "example": ""
  },
  {
    "id": "w_hsk4_050",
    "hanzi": "重新",
    "pinyin": "chóng xīn",
    "meaning": "Lại; một lần nữa; lại",
    "example": ""
  },
  {
    "id": "w_hsk4_051",
    "hanzi": "抽烟",
    "pinyin": "chōu yān",
    "meaning": "Hút (thuốc lá, thuốc lá)",
    "example": ""
  },
  {
    "id": "w_hsk4_052",
    "hanzi": "出差",
    "pinyin": "chū chāi",
    "meaning": "Đi công tác hoặc đi công tác",
    "example": ""
  },
  {
    "id": "w_hsk4_053",
    "hanzi": "出发",
    "pinyin": "chū fā",
    "meaning": "Để bắt đầu; khởi hành",
    "example": ""
  },
  {
    "id": "w_hsk4_054",
    "hanzi": "出生",
    "pinyin": "chū shēng",
    "meaning": "Được sinh ra",
    "example": ""
  },
  {
    "id": "w_hsk4_055",
    "hanzi": "传真",
    "pinyin": "chuán zhēn",
    "meaning": "Fax; bản fax",
    "example": ""
  },
  {
    "id": "w_hsk4_056",
    "hanzi": "窗户",
    "pinyin": "chuāng hu",
    "meaning": "Cửa sổ; 扇",
    "example": ""
  },
  {
    "id": "w_hsk4_057",
    "hanzi": "词典",
    "pinyin": "cí diǎn",
    "meaning": "Từ điển (của từ ghép tiếng Hán); cũng được viết là 辭典|辞典; 本",
    "example": ""
  },
  {
    "id": "w_hsk4_058",
    "hanzi": "从来",
    "pinyin": "cóng lái",
    "meaning": "Luôn luôn; mọi lúc; không bao giờ (nếu dùng trong câu phủ định)",
    "example": ""
  },
  {
    "id": "w_hsk4_059",
    "hanzi": "粗心",
    "pinyin": "cū xīn",
    "meaning": "Bất cẩn; thiếu suy nghĩ",
    "example": ""
  },
  {
    "id": "w_hsk4_060",
    "hanzi": "答案",
    "pinyin": "dá àn",
    "meaning": "Trả lời; giải pháp",
    "example": ""
  },
  {
    "id": "w_hsk4_061",
    "hanzi": "打扮",
    "pinyin": "dǎ ban",
    "meaning": "Để trang trí; ăn mặc; để bù đắp",
    "example": ""
  },
  {
    "id": "w_hsk4_062",
    "hanzi": "打扰",
    "pinyin": "dǎ rǎo",
    "meaning": "Làm phiền; làm phiền ; gặp rắc rối",
    "example": ""
  },
  {
    "id": "w_hsk4_063",
    "hanzi": "打印",
    "pinyin": "dǎ yìn",
    "meaning": "Để in; niêm phong; đóng dấu",
    "example": ""
  },
  {
    "id": "w_hsk4_064",
    "hanzi": "打折",
    "pinyin": "dǎ zhé",
    "meaning": "Để giảm giá",
    "example": ""
  },
  {
    "id": "w_hsk4_065",
    "hanzi": "打针",
    "pinyin": "dǎ zhēn",
    "meaning": "Tiêm hoặc tiêm",
    "example": ""
  },
  {
    "id": "w_hsk4_066",
    "hanzi": "大概",
    "pinyin": "dà gài",
    "meaning": "Đại khái ; có lẽ; thô",
    "example": ""
  },
  {
    "id": "w_hsk4_067",
    "hanzi": "大使馆",
    "pinyin": "dà shǐ guǎn",
    "meaning": "Đại sứ quán; 個|个",
    "example": ""
  },
  {
    "id": "w_hsk4_068",
    "hanzi": "大约",
    "pinyin": "dà yuē",
    "meaning": "Khoảng; về",
    "example": ""
  },
  {
    "id": "w_hsk4_069",
    "hanzi": "戴",
    "pinyin": "dài",
    "meaning": "Đeo (kính, mũ, găng tay...)",
    "example": ""
  },
  {
    "id": "w_hsk4_070",
    "hanzi": "代表",
    "pinyin": "dài biǎo",
    "meaning": "Tiêu biểu; đại biểu; 個|个",
    "example": ""
  },
  {
    "id": "w_hsk4_071",
    "hanzi": "代替",
    "pinyin": "dài tì",
    "meaning": "Thay vì; để thay thế; để thay thế (X cho Y",
    "example": ""
  },
  {
    "id": "w_hsk4_072",
    "hanzi": "大夫",
    "pinyin": "dài fu",
    "meaning": "Bác sĩ; bộ trưởng nhà nước (ở các nước tiền Hán); 位",
    "example": ""
  },
  {
    "id": "w_hsk4_073",
    "hanzi": "当",
    "pinyin": "dāng",
    "meaning": "Được ; hành động như; quản lý",
    "example": ""
  },
  {
    "id": "w_hsk4_074",
    "hanzi": "当地",
    "pinyin": "dāng dì",
    "meaning": "Địa phương",
    "example": ""
  },
  {
    "id": "w_hsk4_075",
    "hanzi": "当时",
    "pinyin": "dāng shí",
    "meaning": "Thì ; vào thời điểm đó; trong khi",
    "example": ""
  },
  {
    "id": "w_hsk4_076",
    "hanzi": "刀",
    "pinyin": "dāo",
    "meaning": "Con dao; lưỡi dao; thanh kiếm một lưỡi",
    "example": ""
  },
  {
    "id": "w_hsk4_077",
    "hanzi": "导游",
    "pinyin": "dǎo yóu",
    "meaning": "Hướng dẫn viên du lịch; sách hướng dẫn; để thực hiện một chuyến tham quan",
    "example": ""
  },
  {
    "id": "w_hsk4_078",
    "hanzi": "到处",
    "pinyin": "dào chù",
    "meaning": "Ở khắp mọi nơi",
    "example": ""
  },
  {
    "id": "w_hsk4_079",
    "hanzi": "到底",
    "pinyin": "dào dǐ",
    "meaning": "Cuối cùng; cuối cùng; khi tất cả đã được nói và làm",
    "example": ""
  },
  {
    "id": "w_hsk4_080",
    "hanzi": "道歉",
    "pinyin": "dào qiàn",
    "meaning": "Xin lỗi",
    "example": ""
  },
  {
    "id": "w_hsk4_081",
    "hanzi": "得意",
    "pinyin": "dé yì",
    "meaning": "Tự hào về bản thân; hài lòng với chính mình; tự mãn",
    "example": ""
  },
  {
    "id": "w_hsk4_082",
    "hanzi": "等",
    "pinyin": "děng",
    "meaning": "Đợi, chờ",
    "example": "请在这里等我五分钟。(Xin vui lòng đợi tôi ở đây 5 phút.)"
  },
  {
    "id": "w_hsk4_083",
    "hanzi": "底",
    "pinyin": "dǐ",
    "meaning": "Lý lịch; đáy; căn cứ",
    "example": ""
  },
  {
    "id": "w_hsk4_084",
    "hanzi": "地球",
    "pinyin": "dì qiú",
    "meaning": "Trái đất; hành tinh",
    "example": ""
  },
  {
    "id": "w_hsk4_085",
    "hanzi": "地址",
    "pinyin": "dì zhǐ",
    "meaning": "Địa chỉ",
    "example": ""
  },
  {
    "id": "w_hsk4_086",
    "hanzi": "掉",
    "pinyin": "diào",
    "meaning": "Ngã; thả ; tụt lại phía sau",
    "example": ""
  },
  {
    "id": "w_hsk4_087",
    "hanzi": "调查",
    "pinyin": "diào chá",
    "meaning": "Cuộc điều tra; cuộc điều tra; để điều tra",
    "example": ""
  },
  {
    "id": "w_hsk4_088",
    "hanzi": "丢",
    "pinyin": "diū",
    "meaning": "Thua ; gạt sang một bên; ném",
    "example": ""
  },
  {
    "id": "w_hsk4_089",
    "hanzi": "动作",
    "pinyin": "dòng zuò",
    "meaning": "Sự chuyển động; cử động; hành động",
    "example": ""
  },
  {
    "id": "w_hsk4_090",
    "hanzi": "堵车",
    "pinyin": "dǔ chē",
    "meaning": "Tắc đường; nghẹt thở",
    "example": ""
  },
  {
    "id": "w_hsk4_091",
    "hanzi": "肚子",
    "pinyin": "dù zi",
    "meaning": "Bụng; bụng; dạ dày",
    "example": ""
  },
  {
    "id": "w_hsk4_092",
    "hanzi": "断",
    "pinyin": "duàn",
    "meaning": "Phá vỡ; để chụp; cắt đứt",
    "example": ""
  },
  {
    "id": "w_hsk4_093",
    "hanzi": "对",
    "pinyin": "duì",
    "meaning": "Cặp đôi; đôi; ngược lại",
    "example": ""
  },
  {
    "id": "w_hsk4_094",
    "hanzi": "对话",
    "pinyin": "duì huà",
    "meaning": "Hộp thoại",
    "example": ""
  },
  {
    "id": "w_hsk4_095",
    "hanzi": "对面",
    "pinyin": "duì miàn",
    "meaning": "(ngồi) đối diện; bên kia (đường phố); ngay phía trước",
    "example": ""
  },
  {
    "id": "w_hsk4_096",
    "hanzi": "顿",
    "pinyin": "dùn",
    "meaning": "Dừng lại; tạm dừng; sắp xếp",
    "example": ""
  },
  {
    "id": "w_hsk4_097",
    "hanzi": "朵",
    "pinyin": "duǒ",
    "meaning": "Hoa; dái tai; quả sung. mục ở cả hai bên",
    "example": ""
  },
  {
    "id": "w_hsk4_098",
    "hanzi": "而",
    "pinyin": "ér",
    "meaning": "Và; cũng như; và như vậy",
    "example": ""
  },
  {
    "id": "w_hsk4_099",
    "hanzi": "儿童",
    "pinyin": "ér tóng",
    "meaning": "Đứa trẻ",
    "example": ""
  },
  {
    "id": "w_hsk4_100",
    "hanzi": "发",
    "pinyin": "fā",
    "meaning": "Gửi đi; để hiển thị (cảm giác của một người); phát hành",
    "example": ""
  },
  {
    "id": "w_hsk4_101",
    "hanzi": "发生",
    "pinyin": "fā shēng",
    "meaning": "Xảy ra ; xảy ra; diễn ra",
    "example": ""
  },
  {
    "id": "w_hsk4_102",
    "hanzi": "发展",
    "pinyin": "fā zhǎn",
    "meaning": "Phát triển; sự phát triển; để phát triển",
    "example": ""
  },
  {
    "id": "w_hsk4_103",
    "hanzi": "法律",
    "pinyin": "fǎ lǜ",
    "meaning": "Pháp luật; 套; 個|个",
    "example": ""
  },
  {
    "id": "w_hsk4_104",
    "hanzi": "翻译",
    "pinyin": "fān yì",
    "meaning": "Để dịch; để giải thích; người phiên dịch",
    "example": ""
  },
  {
    "id": "w_hsk4_105",
    "hanzi": "烦恼",
    "pinyin": "fán nǎo",
    "meaning": "Lo lắng; bị đau khổ; lo lắng",
    "example": ""
  },
  {
    "id": "w_hsk4_106",
    "hanzi": "反对",
    "pinyin": "fǎn duì",
    "meaning": "Để chống lại; phản đối ; phản đối",
    "example": ""
  },
  {
    "id": "w_hsk4_107",
    "hanzi": "反映",
    "pinyin": "fǎn yìng",
    "meaning": "Để phản ánh; để phản ánh; hình ảnh phản chiếu",
    "example": ""
  },
  {
    "id": "w_hsk4_108",
    "hanzi": "范围",
    "pinyin": "fàn wéi",
    "meaning": "Phạm vi; phạm vi; giới hạn",
    "example": ""
  },
  {
    "id": "w_hsk4_109",
    "hanzi": "方法",
    "pinyin": "fāng fǎ",
    "meaning": "Phương pháp; đường; nghĩa là",
    "example": ""
  },
  {
    "id": "w_hsk4_110",
    "hanzi": "方面",
    "pinyin": "fāng miàn",
    "meaning": "Sự tôn trọng; diện mạo; lĩnh vực",
    "example": ""
  },
  {
    "id": "w_hsk4_111",
    "hanzi": "方向",
    "pinyin": "fāng xiàng",
    "meaning": "Phương hướng; định hướng; con đường để đi theo",
    "example": ""
  },
  {
    "id": "w_hsk4_112",
    "hanzi": "访问",
    "pinyin": "fǎng wèn",
    "meaning": "Đến thăm; kêu gọi; phỏng vấn",
    "example": ""
  },
  {
    "id": "w_hsk4_113",
    "hanzi": "放弃",
    "pinyin": "fàng qì",
    "meaning": "Từ bỏ; từ bỏ; từ bỏ",
    "example": ""
  },
  {
    "id": "w_hsk4_114",
    "hanzi": "放暑假",
    "pinyin": "fàng shǔ jià",
    "meaning": "Những ngày nghỉ hè",
    "example": ""
  },
  {
    "id": "w_hsk4_115",
    "hanzi": "分之",
    "pinyin": "fēn zhī",
    "meaning": "(biểu thị một phân số)",
    "example": ""
  },
  {
    "id": "w_hsk4_116",
    "hanzi": "份",
    "pinyin": "fèn",
    "meaning": "Phân loại quà tặng; báo; tạp chí",
    "example": ""
  },
  {
    "id": "w_hsk4_117",
    "hanzi": "风景",
    "pinyin": "fēng jǐng",
    "meaning": "Phong cảnh; phong cảnh",
    "example": ""
  },
  {
    "id": "w_hsk4_118",
    "hanzi": "丰富",
    "pinyin": "fēng fù",
    "meaning": "Làm giàu thêm; giàu có; dồi dào",
    "example": ""
  },
  {
    "id": "w_hsk4_119",
    "hanzi": "否则",
    "pinyin": "fǒu zé",
    "meaning": "Nếu không; nếu không thì; khác",
    "example": ""
  },
  {
    "id": "w_hsk4_120",
    "hanzi": "符合",
    "pinyin": "fú hé",
    "meaning": "Phù hợp với; phù hợp với; kiểm đếm với",
    "example": ""
  },
  {
    "id": "w_hsk4_121",
    "hanzi": "富",
    "pinyin": "fù",
    "meaning": "Giàu có; dồi dào; giàu có",
    "example": ""
  },
  {
    "id": "w_hsk4_122",
    "hanzi": "负责",
    "pinyin": "fù zé",
    "meaning": "Chịu trách nhiệm; chịu trách nhiệm; phải chịu trách nhiệm",
    "example": ""
  },
  {
    "id": "w_hsk4_123",
    "hanzi": "复印",
    "pinyin": "fù yìn",
    "meaning": "Sao chụp; để sao chép một tài liệu",
    "example": ""
  },
  {
    "id": "w_hsk4_124",
    "hanzi": "复杂",
    "pinyin": "fù zá",
    "meaning": "Phức tap; phức tạp",
    "example": ""
  },
  {
    "id": "w_hsk4_125",
    "hanzi": "父亲",
    "pinyin": "fù qīn",
    "meaning": "Bố; cũng pr. với tông màu nhẹ nhàng",
    "example": ""
  },
  {
    "id": "w_hsk4_126",
    "hanzi": "改变",
    "pinyin": "gǎi biàn",
    "meaning": "Thay đổi; thay đổi; biến đổi",
    "example": ""
  },
  {
    "id": "w_hsk4_127",
    "hanzi": "干杯",
    "pinyin": "gān bēi",
    "meaning": "Nâng cốc chúc mừng; Chúc mừng! (đề nghị nâng cốc chúc mừng); Đây là cho bạn!",
    "example": ""
  },
  {
    "id": "w_hsk4_128",
    "hanzi": "干燥",
    "pinyin": "gān zào",
    "meaning": "Làm khô (thời tiết, sơn, xi măng, v.v.)",
    "example": ""
  },
  {
    "id": "w_hsk4_129",
    "hanzi": "感动",
    "pinyin": "gǎn dòng",
    "meaning": "Di chuyển (sb); chạm vào (sb về mặt cảm xúc); di chuyển",
    "example": ""
  },
  {
    "id": "w_hsk4_130",
    "hanzi": "感觉",
    "pinyin": "gǎn jué",
    "meaning": "Cảm nhận; để nhận thức được; cảm giác",
    "example": ""
  },
  {
    "id": "w_hsk4_131",
    "hanzi": "感情",
    "pinyin": "gǎn qíng",
    "meaning": "Cảm giác; cảm xúc; cảm giác",
    "example": ""
  },
  {
    "id": "w_hsk4_132",
    "hanzi": "感谢",
    "pinyin": "gǎn xiè",
    "meaning": "(bày tỏ) cảm ơn; lòng biết ơn; biết ơn",
    "example": ""
  },
  {
    "id": "w_hsk4_133",
    "hanzi": "干",
    "pinyin": "gàn",
    "meaning": "Thân cây; phần chính của cái gì đó; để quản lý",
    "example": ""
  },
  {
    "id": "w_hsk4_134",
    "hanzi": "刚刚",
    "pinyin": "gāng gang",
    "meaning": "Vừa mới đây; chỉ một lúc trước",
    "example": ""
  },
  {
    "id": "w_hsk4_135",
    "hanzi": "高级",
    "pinyin": "gāo jí",
    "meaning": "Mức độ cao; cao cấp; nâng cao",
    "example": ""
  },
  {
    "id": "w_hsk4_136",
    "hanzi": "个子",
    "pinyin": "gè zi",
    "meaning": "Chiều cao; tầm vóc; xây dựng",
    "example": ""
  },
  {
    "id": "w_hsk4_137",
    "hanzi": "各",
    "pinyin": "gè",
    "meaning": "Mỗi; mỗi",
    "example": ""
  },
  {
    "id": "w_hsk4_138",
    "hanzi": "公里",
    "pinyin": "gōng lǐ",
    "meaning": "Cây số",
    "example": ""
  },
  {
    "id": "w_hsk4_139",
    "hanzi": "工具",
    "pinyin": "gōng jù",
    "meaning": "Dụng cụ; dụng cụ; đồ dùng",
    "example": ""
  },
  {
    "id": "w_hsk4_140",
    "hanzi": "工资",
    "pinyin": "gōng zī",
    "meaning": "Tiền lương; chi trả; bạn",
    "example": ""
  },
  {
    "id": "w_hsk4_141",
    "hanzi": "共同",
    "pinyin": "gòng tóng",
    "meaning": "Chung; chung; cùng nhau",
    "example": ""
  },
  {
    "id": "w_hsk4_142",
    "hanzi": "够",
    "pinyin": "gòu",
    "meaning": "Đạt được ; là đủ",
    "example": ""
  },
  {
    "id": "w_hsk4_143",
    "hanzi": "购物",
    "pinyin": "gòu wù",
    "meaning": "Mua sắm",
    "example": ""
  },
  {
    "id": "w_hsk4_144",
    "hanzi": "孤单",
    "pinyin": "gū dān",
    "meaning": "Cô đơn; cô đơn; sự cô đơn",
    "example": ""
  },
  {
    "id": "w_hsk4_145",
    "hanzi": "估计",
    "pinyin": "gū jì",
    "meaning": "Ước tính; tính toán",
    "example": ""
  },
  {
    "id": "w_hsk4_146",
    "hanzi": "鼓励",
    "pinyin": "gǔ lì",
    "meaning": "Để khuyến khích",
    "example": ""
  },
  {
    "id": "w_hsk4_147",
    "hanzi": "鼓掌",
    "pinyin": "gǔ zhǎng",
    "meaning": "Vỗ tay; vỗ tay",
    "example": ""
  },
  {
    "id": "w_hsk4_148",
    "hanzi": "顾客",
    "pinyin": "gù kè",
    "meaning": "Khách hàng; khách hàng",
    "example": ""
  },
  {
    "id": "w_hsk4_149",
    "hanzi": "故意",
    "pinyin": "gù yì",
    "meaning": "Cố ý; có mục đích",
    "example": ""
  },
  {
    "id": "w_hsk4_150",
    "hanzi": "挂",
    "pinyin": "guà",
    "meaning": "Treo, mắc, dập máy",
    "example": "墙上挂着一张世界地图。(Trên tường có treo một tấm bản đồ thế giới.)"
  },
  {
    "id": "w_hsk4_151",
    "hanzi": "关键",
    "pinyin": "guān jiàn",
    "meaning": "Điểm quan trọng; mấu chốt; chìa khóa",
    "example": ""
  },
  {
    "id": "w_hsk4_152",
    "hanzi": "观众",
    "pinyin": "guān zhòng",
    "meaning": "Khán giả; khán giả; du khách (đến một cuộc triển lãm, v.v.)",
    "example": ""
  },
  {
    "id": "w_hsk4_153",
    "hanzi": "管理",
    "pinyin": "guǎn lǐ",
    "meaning": "Giám sát; để quản lý; quản lý",
    "example": ""
  },
  {
    "id": "w_hsk4_154",
    "hanzi": "光",
    "pinyin": "guāng",
    "meaning": "Ánh sáng; tia; tươi sáng",
    "example": ""
  },
  {
    "id": "w_hsk4_155",
    "hanzi": "广播",
    "pinyin": "guǎng bō",
    "meaning": "Phát tin; phát sóng; phát sóng",
    "example": ""
  },
  {
    "id": "w_hsk4_156",
    "hanzi": "广告",
    "pinyin": "guǎng gào",
    "meaning": "Để quảng cáo; một quảng cáo; quảng cáo",
    "example": ""
  },
  {
    "id": "w_hsk4_157",
    "hanzi": "逛",
    "pinyin": "guàng",
    "meaning": "Đi dạo; đến thăm",
    "example": ""
  },
  {
    "id": "w_hsk4_158",
    "hanzi": "规定",
    "pinyin": "guī dìng",
    "meaning": "Sự cung cấp; sửa chữa; để thiết lập",
    "example": ""
  },
  {
    "id": "w_hsk4_159",
    "hanzi": "国际",
    "pinyin": "guó jì",
    "meaning": "Quốc tế",
    "example": ""
  },
  {
    "id": "w_hsk4_160",
    "hanzi": "果然",
    "pinyin": "guǒ rán",
    "meaning": "Thực ra; chắc chắn rồi; như mong đợi",
    "example": ""
  },
  {
    "id": "w_hsk4_161",
    "hanzi": "过",
    "pinyin": "guò",
    "meaning": "(điểm đánh dấu hành động có kinh nghiệm); vượt qua; đi qua",
    "example": ""
  },
  {
    "id": "w_hsk4_162",
    "hanzi": "过程",
    "pinyin": "guò chéng",
    "meaning": "Diễn biến sự kiện; quá trình",
    "example": ""
  },
  {
    "id": "w_hsk4_163",
    "hanzi": "海洋",
    "pinyin": "hǎi yáng",
    "meaning": "Đại dương",
    "example": ""
  },
  {
    "id": "w_hsk4_164",
    "hanzi": "害羞",
    "pinyin": "hài xiū",
    "meaning": "Xấu hổ; lúng túng; rụt rè",
    "example": ""
  },
  {
    "id": "w_hsk4_165",
    "hanzi": "寒假",
    "pinyin": "hán jià",
    "meaning": "Kỳ nghỉ đông",
    "example": ""
  },
  {
    "id": "w_hsk4_166",
    "hanzi": "汗",
    "pinyin": "hàn",
    "meaning": "Đổ mồ hôi; đổ mồ hôi; 頭|头",
    "example": ""
  },
  {
    "id": "w_hsk4_167",
    "hanzi": "航班",
    "pinyin": "háng bān",
    "meaning": "Chuyến bay theo lịch trình; số chuyến bay; máy bay",
    "example": ""
  },
  {
    "id": "w_hsk4_168",
    "hanzi": "好处",
    "pinyin": "hǎo chu",
    "meaning": "Lợi ích; lợi thế; đạt được",
    "example": ""
  },
  {
    "id": "w_hsk4_169",
    "hanzi": "好像",
    "pinyin": "hǎo xiàng",
    "meaning": "Như thể ; có vẻ như",
    "example": ""
  },
  {
    "id": "w_hsk4_170",
    "hanzi": "号码",
    "pinyin": "hào mǎ",
    "meaning": "Con số; 個|个",
    "example": ""
  },
  {
    "id": "w_hsk4_171",
    "hanzi": "合格",
    "pinyin": "hé gé",
    "meaning": "Đạt tiêu chuẩn; đáp ứng một tiêu chuẩn; đủ điều kiện (cử tri)",
    "example": ""
  },
  {
    "id": "w_hsk4_172",
    "hanzi": "合适",
    "pinyin": "hé shì",
    "meaning": "Thích hợp; phù hợp; đàng hoàng",
    "example": ""
  },
  {
    "id": "w_hsk4_173",
    "hanzi": "盒子",
    "pinyin": "hé zi",
    "meaning": "Trường hợp",
    "example": ""
  },
  {
    "id": "w_hsk4_174",
    "hanzi": "猴子",
    "pinyin": "hóu zi",
    "meaning": "Khỉ",
    "example": ""
  },
  {
    "id": "w_hsk4_175",
    "hanzi": "厚",
    "pinyin": "hòu",
    "meaning": "Dày; sâu sắc hoặc sâu sắc; loại",
    "example": ""
  },
  {
    "id": "w_hsk4_176",
    "hanzi": "后悔",
    "pinyin": "hòu huǐ",
    "meaning": "Hối tiếc; ăn năn",
    "example": ""
  },
  {
    "id": "w_hsk4_177",
    "hanzi": "后来",
    "pinyin": "hòu lái",
    "meaning": "Sau đó; sau này",
    "example": ""
  },
  {
    "id": "w_hsk4_178",
    "hanzi": "忽然",
    "pinyin": "hū rán",
    "meaning": "Đột nhiên; đột nhiên",
    "example": ""
  },
  {
    "id": "w_hsk4_179",
    "hanzi": "互相",
    "pinyin": "hù xiāng",
    "meaning": "Nhau; lẫn nhau; lẫn nhau",
    "example": ""
  },
  {
    "id": "w_hsk4_180",
    "hanzi": "护士",
    "pinyin": "hùshi",
    "meaning": "Y tá, điều dưỡng",
    "example": "医院里的护士工作很辛苦。(Các y tá trong bệnh viện làm việc rất vất vả.)"
  },
  {
    "id": "w_hsk4_181",
    "hanzi": "怀疑",
    "pinyin": "huái yí",
    "meaning": "Nghi ngờ; nghi ngờ; nghi ngờ",
    "example": ""
  },
  {
    "id": "w_hsk4_182",
    "hanzi": "回忆",
    "pinyin": "huí yì",
    "meaning": "Nhớ lại ; sự hồi tưởng",
    "example": ""
  },
  {
    "id": "w_hsk4_183",
    "hanzi": "活动",
    "pinyin": "huó dòng",
    "meaning": "Tập thể dục; di chuyển về; vận hành",
    "example": ""
  },
  {
    "id": "w_hsk4_184",
    "hanzi": "活泼",
    "pinyin": "huó po",
    "meaning": "Sống động; hoạt bát; nhanh nhẹn",
    "example": ""
  },
  {
    "id": "w_hsk4_185",
    "hanzi": "火",
    "pinyin": "huǒ",
    "meaning": "Ngọn lửa; cấp bách; đạn dược",
    "example": ""
  },
  {
    "id": "w_hsk4_186",
    "hanzi": "获得",
    "pinyin": "huò dé",
    "meaning": "Để có được; nhận được; để có được",
    "example": ""
  },
  {
    "id": "w_hsk4_187",
    "hanzi": "基础",
    "pinyin": "jī chǔ",
    "meaning": "Căn cứ; sự thành lập; cơ sở",
    "example": ""
  },
  {
    "id": "w_hsk4_188",
    "hanzi": "激动",
    "pinyin": "jī dòng",
    "meaning": "Kích động; khuấy động; thú vị",
    "example": ""
  },
  {
    "id": "w_hsk4_189",
    "hanzi": "积极",
    "pinyin": "jī jí",
    "meaning": "Tích cực; mãnh liệt; mạnh mẽ",
    "example": ""
  },
  {
    "id": "w_hsk4_190",
    "hanzi": "积累",
    "pinyin": "jī lěi",
    "meaning": "Tích lũy; tích lũy; tích lũy",
    "example": ""
  },
  {
    "id": "w_hsk4_191",
    "hanzi": "极其",
    "pinyin": "jí qí",
    "meaning": "Cực kỳ",
    "example": ""
  },
  {
    "id": "w_hsk4_192",
    "hanzi": "即使",
    "pinyin": "jí shǐ",
    "meaning": "Ngay cả khi; mặc dù; cho rằng",
    "example": ""
  },
  {
    "id": "w_hsk4_193",
    "hanzi": "及时",
    "pinyin": "jí shí",
    "meaning": "Đúng lúc; kịp thời; không chậm trễ",
    "example": ""
  },
  {
    "id": "w_hsk4_194",
    "hanzi": "集合",
    "pinyin": "jí hé",
    "meaning": "Để tập hợp; để lắp ráp; tập hợp (toán học)",
    "example": ""
  },
  {
    "id": "w_hsk4_195",
    "hanzi": "寄",
    "pinyin": "jì",
    "meaning": "Sống (trong một ngôi nhà); nộp đơn; gửi thư",
    "example": ""
  },
  {
    "id": "w_hsk4_196",
    "hanzi": "继续",
    "pinyin": "jì xù",
    "meaning": "Tiếp tục; để tiếp tục; tiếp tục với",
    "example": ""
  },
  {
    "id": "w_hsk4_197",
    "hanzi": "记者",
    "pinyin": "jì zhě",
    "meaning": "Phóng viên; nhà báo",
    "example": ""
  },
  {
    "id": "w_hsk4_198",
    "hanzi": "计划",
    "pinyin": "jì huà",
    "meaning": "Kế hoạch; dự án; chương trình",
    "example": ""
  },
  {
    "id": "w_hsk4_199",
    "hanzi": "技术",
    "pinyin": "jì shù",
    "meaning": "Công nghệ; kỹ thuật; kỹ năng",
    "example": ""
  },
  {
    "id": "w_hsk4_200",
    "hanzi": "既然",
    "pinyin": "jì rán",
    "meaning": "Từ; BẰNG; trường hợp này là như vậy",
    "example": ""
  },
  {
    "id": "w_hsk4_201",
    "hanzi": "家具",
    "pinyin": "jiā jù",
    "meaning": "Nội thất; 套",
    "example": ""
  },
  {
    "id": "w_hsk4_202",
    "hanzi": "加班",
    "pinyin": "jiā bān",
    "meaning": "Làm việc ngoài giờ",
    "example": ""
  },
  {
    "id": "w_hsk4_203",
    "hanzi": "加油站",
    "pinyin": "jiā yóu zhàn",
    "meaning": "Trạm xăng",
    "example": ""
  },
  {
    "id": "w_hsk4_204",
    "hanzi": "假",
    "pinyin": "jiǎ",
    "meaning": "Giả mạo; SAI; nhân tạo",
    "example": ""
  },
  {
    "id": "w_hsk4_205",
    "hanzi": "价格",
    "pinyin": "jià gé",
    "meaning": "Giá cả",
    "example": ""
  },
  {
    "id": "w_hsk4_206",
    "hanzi": "坚持",
    "pinyin": "jiān chí",
    "meaning": "Kiên trì với; kiên trì; nhấn mạnh vào",
    "example": ""
  },
  {
    "id": "w_hsk4_207",
    "hanzi": "减肥",
    "pinyin": "jiǎn féi",
    "meaning": "Để giảm cân",
    "example": ""
  },
  {
    "id": "w_hsk4_208",
    "hanzi": "减少",
    "pinyin": "jiǎn shǎo",
    "meaning": "Giảm bớt; giảm đi; để giảm",
    "example": ""
  },
  {
    "id": "w_hsk4_209",
    "hanzi": "将来",
    "pinyin": "jiāng lái",
    "meaning": "Trong tương lai; tương lai; tương lai",
    "example": ""
  },
  {
    "id": "w_hsk4_210",
    "hanzi": "奖金",
    "pinyin": "jiǎng jīn",
    "meaning": "Phần thưởng; tiền thưởng; một phần thưởng",
    "example": ""
  },
  {
    "id": "w_hsk4_211",
    "hanzi": "降低",
    "pinyin": "jiàng dī",
    "meaning": "Giảm bớt; hạ xuống; hạ xuống",
    "example": ""
  },
  {
    "id": "w_hsk4_212",
    "hanzi": "交",
    "pinyin": "jiāo",
    "meaning": "Bàn giao; để giao hàng; trả (tiền)",
    "example": ""
  },
  {
    "id": "w_hsk4_213",
    "hanzi": "交流",
    "pinyin": "jiāo liú",
    "meaning": "Trao đổi; trao đổi; giao tiếp",
    "example": ""
  },
  {
    "id": "w_hsk4_214",
    "hanzi": "交通",
    "pinyin": "jiāo tōng",
    "meaning": "Được kết nối; giao thông; vận chuyển",
    "example": ""
  },
  {
    "id": "w_hsk4_215",
    "hanzi": "骄傲",
    "pinyin": "jiāo ào",
    "meaning": "Kiêu hãnh; kiêu căng; tự phụ",
    "example": ""
  },
  {
    "id": "w_hsk4_216",
    "hanzi": "饺子",
    "pinyin": "jiǎo zi",
    "meaning": "Bánh bao; miếng dán nồi; 隻|只",
    "example": ""
  },
  {
    "id": "w_hsk4_217",
    "hanzi": "教授",
    "pinyin": "jiào shòu",
    "meaning": "Giáo sư; để hướng dẫn ; để giảng về",
    "example": ""
  },
  {
    "id": "w_hsk4_218",
    "hanzi": "教育",
    "pinyin": "jiào yù",
    "meaning": "Để giáo dục; dạy dỗ; giáo dục",
    "example": ""
  },
  {
    "id": "w_hsk4_219",
    "hanzi": "接受",
    "pinyin": "jiē shòu",
    "meaning": "Chấp nhận; để nhận",
    "example": ""
  },
  {
    "id": "w_hsk4_220",
    "hanzi": "节约",
    "pinyin": "jié yuē",
    "meaning": "Để tiết kiệm; để bảo tồn (tài nguyên); kinh tế",
    "example": ""
  },
  {
    "id": "w_hsk4_221",
    "hanzi": "结果",
    "pinyin": "jié guǒ",
    "meaning": "Kết quả; kết quả; kết luận",
    "example": ""
  },
  {
    "id": "w_hsk4_222",
    "hanzi": "解释",
    "pinyin": "jiě shì",
    "meaning": "Giải thích; để giải thích; để giải thích",
    "example": ""
  },
  {
    "id": "w_hsk4_223",
    "hanzi": "紧张",
    "pinyin": "jǐn zhāng",
    "meaning": "Lo lắng; đã khóa; mãnh liệt",
    "example": ""
  },
  {
    "id": "w_hsk4_224",
    "hanzi": "尽管",
    "pinyin": "jǐn guǎn",
    "meaning": "Cho dù; mặc dù; mặc dù",
    "example": ""
  },
  {
    "id": "w_hsk4_225",
    "hanzi": "进行",
    "pinyin": "jìn xíng",
    "meaning": "Thăng tiến ; tiến hành; đang được tiến hành",
    "example": ""
  },
  {
    "id": "w_hsk4_226",
    "hanzi": "禁止",
    "pinyin": "jìn zhǐ",
    "meaning": "Cấm ; cấm ; cấm",
    "example": ""
  },
  {
    "id": "w_hsk4_227",
    "hanzi": "精彩",
    "pinyin": "jīng cǎi",
    "meaning": "Xuất sắc; lộng lẫy",
    "example": ""
  },
  {
    "id": "w_hsk4_228",
    "hanzi": "精神",
    "pinyin": "jīng shén",
    "meaning": "Tinh thần; tâm trí; ý thức",
    "example": ""
  },
  {
    "id": "w_hsk4_229",
    "hanzi": "经济",
    "pinyin": "jīng jì",
    "meaning": "Kinh tế; thuộc kinh tế",
    "example": ""
  },
  {
    "id": "w_hsk4_230",
    "hanzi": "经历",
    "pinyin": "jīng lì",
    "meaning": "Kinh nghiệm; 次; để trải nghiệm",
    "example": ""
  },
  {
    "id": "w_hsk4_231",
    "hanzi": "经验",
    "pinyin": "jīng yàn",
    "meaning": "Để trải nghiệm; kinh nghiệm",
    "example": ""
  },
  {
    "id": "w_hsk4_232",
    "hanzi": "京剧",
    "pinyin": "Jīng jù",
    "meaning": "Kinh kịch Bắc Kinh; 出",
    "example": ""
  },
  {
    "id": "w_hsk4_233",
    "hanzi": "警察",
    "pinyin": "jǐng chá",
    "meaning": "Cảnh sát; cảnh sát; nữ cảnh sát",
    "example": ""
  },
  {
    "id": "w_hsk4_234",
    "hanzi": "竟然",
    "pinyin": "jìng rán",
    "meaning": "Bất ngờ; trước sự ngạc nhiên của một người; bất chấp tất cả",
    "example": ""
  },
  {
    "id": "w_hsk4_235",
    "hanzi": "竞争",
    "pinyin": "jìng zhēng",
    "meaning": "Để cạnh tranh; sự cạnh tranh",
    "example": ""
  },
  {
    "id": "w_hsk4_236",
    "hanzi": "镜子",
    "pinyin": "jìng zi",
    "meaning": "Gương; 個|个",
    "example": ""
  },
  {
    "id": "w_hsk4_237",
    "hanzi": "究竟",
    "pinyin": "jiū jìng",
    "meaning": "Sau cùng (khi tất cả đã được nói và làm xong); Thực ra; kết quả",
    "example": ""
  },
  {
    "id": "w_hsk4_238",
    "hanzi": "举办",
    "pinyin": "jǔ bàn",
    "meaning": "Tiến hành; giữ",
    "example": ""
  },
  {
    "id": "w_hsk4_239",
    "hanzi": "拒绝",
    "pinyin": "jù jué",
    "meaning": "Từ chối; từ chối; từ chối",
    "example": ""
  },
  {
    "id": "w_hsk4_240",
    "hanzi": "距离",
    "pinyin": "jù lí",
    "meaning": "Khoảng cách; phải xa nhau",
    "example": ""
  },
  {
    "id": "w_hsk4_241",
    "hanzi": "开玩笑",
    "pinyin": "kāi wán xiào",
    "meaning": "Để đùa giỡn; để trêu chọc; đùa",
    "example": ""
  },
  {
    "id": "w_hsk4_242",
    "hanzi": "看法",
    "pinyin": "kàn fǎ",
    "meaning": "Cách nhìn sự vật; xem; ý kiến",
    "example": ""
  },
  {
    "id": "w_hsk4_243",
    "hanzi": "考虑",
    "pinyin": "kǎo lǜ",
    "meaning": "Suy nghĩ lại; để xem xét ; xem xét",
    "example": ""
  },
  {
    "id": "w_hsk4_244",
    "hanzi": "棵",
    "pinyin": "kē",
    "meaning": "Phân loại cây; bắp cải; thực vật vv",
    "example": ""
  },
  {
    "id": "w_hsk4_245",
    "hanzi": "科学",
    "pinyin": "kē xué",
    "meaning": "Khoa học; kiến thức khoa học; khoa học",
    "example": ""
  },
  {
    "id": "w_hsk4_246",
    "hanzi": "咳嗽",
    "pinyin": "ké sou",
    "meaning": "Ho",
    "example": ""
  },
  {
    "id": "w_hsk4_247",
    "hanzi": "可怜",
    "pinyin": "kě lián",
    "meaning": "Thương tâm; đáng thương hại; đáng thương hại",
    "example": ""
  },
  {
    "id": "w_hsk4_248",
    "hanzi": "可是",
    "pinyin": "kě shì",
    "meaning": "Nhưng; tuy nhiên",
    "example": ""
  },
  {
    "id": "w_hsk4_249",
    "hanzi": "可惜",
    "pinyin": "kě xī",
    "meaning": "Thật đáng tiếc; thật đáng tiếc; thật không may",
    "example": ""
  },
  {
    "id": "w_hsk4_250",
    "hanzi": "肯定",
    "pinyin": "kěn dìng",
    "meaning": "Chắc chắn ; chắc chắn; chắc chắn rồi",
    "example": ""
  },
  {
    "id": "w_hsk4_251",
    "hanzi": "空气",
    "pinyin": "kōng qì",
    "meaning": "Không khí; bầu không khí",
    "example": ""
  },
  {
    "id": "w_hsk4_252",
    "hanzi": "恐怕",
    "pinyin": "kǒng pà",
    "meaning": "Nỗi sợ; sợ hãi; Tôi sợ rằng...",
    "example": ""
  },
  {
    "id": "w_hsk4_253",
    "hanzi": "苦",
    "pinyin": "kǔ",
    "meaning": "Vị đắng; khó khăn; đau đớn",
    "example": ""
  },
  {
    "id": "w_hsk4_254",
    "hanzi": "宽",
    "pinyin": "kuān",
    "meaning": "Khoan dung; rộng; rộng rãi",
    "example": ""
  },
  {
    "id": "w_hsk4_255",
    "hanzi": "困",
    "pinyin": "kùn",
    "meaning": "Buồn ngủ; mệt mỏi",
    "example": ""
  },
  {
    "id": "w_hsk4_256",
    "hanzi": "困难",
    "pinyin": "kùnnan",
    "meaning": "Khó khăn",
    "example": "再大的困难也能克服。(Khó khăn lớn đến mấy cũng có thể vượt qua.)"
  },
  {
    "id": "w_hsk4_257",
    "hanzi": "扩大",
    "pinyin": "kuò dà",
    "meaning": "Mở rộng; phóng to; để mở rộng phạm vi của một người",
    "example": ""
  },
  {
    "id": "w_hsk4_258",
    "hanzi": "拉",
    "pinyin": "lā",
    "meaning": "Kéo; chơi (một loại nhạc cụ có vĩ cầm); kéo",
    "example": ""
  },
  {
    "id": "w_hsk4_259",
    "hanzi": "垃圾桶",
    "pinyin": "lā jī tǒng",
    "meaning": "Thùng rác; Đài Loan PR.",
    "example": ""
  },
  {
    "id": "w_hsk4_260",
    "hanzi": "辣",
    "pinyin": "là",
    "meaning": "Nóng (cay); cay nồng",
    "example": ""
  },
  {
    "id": "w_hsk4_261",
    "hanzi": "来不及",
    "pinyin": "lái bu jí",
    "meaning": "Không có đủ thời gian (để làm việc gì đó); đã quá muộn (để làm việc gì đó)",
    "example": ""
  },
  {
    "id": "w_hsk4_262",
    "hanzi": "来得及",
    "pinyin": "lái de jí",
    "meaning": "Vẫn còn thời gian; có thể làm việc gì đó đúng lúc",
    "example": ""
  },
  {
    "id": "w_hsk4_263",
    "hanzi": "懒",
    "pinyin": "lǎn",
    "meaning": "Lười biếng",
    "example": ""
  },
  {
    "id": "w_hsk4_264",
    "hanzi": "浪费",
    "pinyin": "làng fèi",
    "meaning": "Lãng phí; phung phí",
    "example": ""
  },
  {
    "id": "w_hsk4_265",
    "hanzi": "浪漫",
    "pinyin": "làng màn",
    "meaning": "Lãng mạn",
    "example": ""
  },
  {
    "id": "w_hsk4_266",
    "hanzi": "老虎",
    "pinyin": "lǎo hǔ",
    "meaning": "Hổ",
    "example": ""
  },
  {
    "id": "w_hsk4_267",
    "hanzi": "冷静",
    "pinyin": "lěng jìng",
    "meaning": "Điềm tĩnh; lạnh lùng",
    "example": ""
  },
  {
    "id": "w_hsk4_268",
    "hanzi": "礼貌",
    "pinyin": "lǐmào",
    "meaning": "Lễ phép, lịch sự",
    "example": "对长辈说话要有礼貌。(Nói chuyện với người lớn tuổi phải có lễ phép.)"
  },
  {
    "id": "w_hsk4_269",
    "hanzi": "理发",
    "pinyin": "lǐ fà",
    "meaning": "Một thợ cắt tóc; làm tóc",
    "example": ""
  },
  {
    "id": "w_hsk4_270",
    "hanzi": "理解",
    "pinyin": "lǐ jiě",
    "meaning": "Để hiểu; hiểu ; sự hiểu biết",
    "example": ""
  },
  {
    "id": "w_hsk4_271",
    "hanzi": "理想",
    "pinyin": "lǐ xiǎng",
    "meaning": "Một giấc mơ; một lý tưởng; sự hoàn hảo",
    "example": ""
  },
  {
    "id": "w_hsk4_272",
    "hanzi": "厉害",
    "pinyin": "lì hai",
    "meaning": "Khó giải quyết; khó chịu đựng; hung dữ",
    "example": ""
  },
  {
    "id": "w_hsk4_273",
    "hanzi": "力气",
    "pinyin": "lì qi",
    "meaning": "Sức mạnh",
    "example": ""
  },
  {
    "id": "w_hsk4_274",
    "hanzi": "例如",
    "pinyin": "lì rú",
    "meaning": "Ví dụ; chẳng hạn; chẳng hạn như",
    "example": ""
  },
  {
    "id": "w_hsk4_275",
    "hanzi": "俩",
    "pinyin": "liǎ",
    "meaning": "Hai (thông tục tương đương với 兩個|两个); cả hai; một số",
    "example": ""
  },
  {
    "id": "w_hsk4_276",
    "hanzi": "连",
    "pinyin": "lián",
    "meaning": "Để liên kết; tham gia; để kết nối",
    "example": ""
  },
  {
    "id": "w_hsk4_277",
    "hanzi": "联系",
    "pinyin": "lián xì",
    "meaning": "Sự liên quan; liên hệ; quan hệ",
    "example": ""
  },
  {
    "id": "w_hsk4_278",
    "hanzi": "凉快",
    "pinyin": "liáng kuai",
    "meaning": "Đẹp và lạnh; mát mẻ dễ chịu",
    "example": ""
  },
  {
    "id": "w_hsk4_279",
    "hanzi": "亮",
    "pinyin": "liàng",
    "meaning": "Sáng; thông thoáng; cộng hưởng",
    "example": ""
  },
  {
    "id": "w_hsk4_280",
    "hanzi": "聊天",
    "pinyin": "liáo tiān",
    "meaning": "Để trò chuyện; buôn chuyện",
    "example": ""
  },
  {
    "id": "w_hsk4_281",
    "hanzi": "另外",
    "pinyin": "lìng wài",
    "meaning": "Thêm vào; Ngoài ra; bên cạnh đó",
    "example": ""
  },
  {
    "id": "w_hsk4_282",
    "hanzi": "留",
    "pinyin": "liú",
    "meaning": "Để lại (một tin nhắn vv); giữ lại; ở lại",
    "example": ""
  },
  {
    "id": "w_hsk4_283",
    "hanzi": "留学",
    "pinyin": "liú xué",
    "meaning": "Đi du học",
    "example": ""
  },
  {
    "id": "w_hsk4_284",
    "hanzi": "流泪",
    "pinyin": "liú lèi",
    "meaning": "Rơi nước mắt",
    "example": ""
  },
  {
    "id": "w_hsk4_285",
    "hanzi": "流利",
    "pinyin": "liú lì",
    "meaning": "Thông thạo",
    "example": ""
  },
  {
    "id": "w_hsk4_286",
    "hanzi": "流行",
    "pinyin": "liú xíng",
    "meaning": "Lây lan; nổi cơn thịnh nộ (vì bệnh truyền nhiễm); phổ biến",
    "example": ""
  },
  {
    "id": "w_hsk4_287",
    "hanzi": "乱",
    "pinyin": "luàn",
    "meaning": "Trong sự nhầm lẫn hoặc rối loạn; trong tâm trạng bối rối; rối loạn",
    "example": ""
  },
  {
    "id": "w_hsk4_288",
    "hanzi": "律师",
    "pinyin": "lǜ shī",
    "meaning": "Luật sư",
    "example": ""
  },
  {
    "id": "w_hsk4_289",
    "hanzi": "麻烦",
    "pinyin": "má fan",
    "meaning": "Bất tiện; rắc rối; khó chịu",
    "example": ""
  },
  {
    "id": "w_hsk4_290",
    "hanzi": "马虎",
    "pinyin": "mǎ hu",
    "meaning": "Bất cẩn; cẩu thả; cẩu thả",
    "example": ""
  },
  {
    "id": "w_hsk4_291",
    "hanzi": "满",
    "pinyin": "mǎn",
    "meaning": "Đầy; điền; đóng gói",
    "example": ""
  },
  {
    "id": "w_hsk4_292",
    "hanzi": "毛巾",
    "pinyin": "máo jīn",
    "meaning": "Khăn tắm",
    "example": ""
  },
  {
    "id": "w_hsk4_293",
    "hanzi": "美丽",
    "pinyin": "měi lì",
    "meaning": "Đẹp",
    "example": ""
  },
  {
    "id": "w_hsk4_294",
    "hanzi": "梦",
    "pinyin": "mèng",
    "meaning": "Mơ; 個|个",
    "example": ""
  },
  {
    "id": "w_hsk4_295",
    "hanzi": "密码",
    "pinyin": "mì mǎ",
    "meaning": "Mã số; mã bí mật; mật khẩu",
    "example": ""
  },
  {
    "id": "w_hsk4_296",
    "hanzi": "免费",
    "pinyin": "miǎn fèi",
    "meaning": "Miễn phí (có tính phí)",
    "example": ""
  },
  {
    "id": "w_hsk4_297",
    "hanzi": "民族",
    "pinyin": "mín zú",
    "meaning": "Quốc tịch; nhóm dân tộc",
    "example": ""
  },
  {
    "id": "w_hsk4_298",
    "hanzi": "母亲",
    "pinyin": "mǔ qīn",
    "meaning": "Mẹ; cũng pr. với tông màu nhẹ nhàng",
    "example": ""
  },
  {
    "id": "w_hsk4_299",
    "hanzi": "目的",
    "pinyin": "mù dì",
    "meaning": "Mục đích; mục tiêu; mục tiêu",
    "example": ""
  },
  {
    "id": "w_hsk4_300",
    "hanzi": "耐心",
    "pinyin": "nài xīn",
    "meaning": "Kiên nhẫn; kiên nhẫn",
    "example": ""
  },
  {
    "id": "w_hsk4_301",
    "hanzi": "难道",
    "pinyin": "nán dào",
    "meaning": "Đừng nói với tôi ...; có thể là vậy...?",
    "example": ""
  },
  {
    "id": "w_hsk4_302",
    "hanzi": "难受",
    "pinyin": "nán shòu",
    "meaning": "Cảm thấy không khỏe; chịu đau đớn; khó có thể chịu đựng được",
    "example": ""
  },
  {
    "id": "w_hsk4_303",
    "hanzi": "内",
    "pinyin": "nèi",
    "meaning": "Bên trong; bên trong; nội bộ",
    "example": ""
  },
  {
    "id": "w_hsk4_304",
    "hanzi": "内容",
    "pinyin": "nèi róng",
    "meaning": "Nội dung; chất; chi tiết",
    "example": ""
  },
  {
    "id": "w_hsk4_305",
    "hanzi": "能力",
    "pinyin": "néng lì",
    "meaning": "Năng lực; có khả năng; có thể",
    "example": ""
  },
  {
    "id": "w_hsk4_306",
    "hanzi": "年龄",
    "pinyin": "nián líng",
    "meaning": "(của một người) tuổi; 個|个",
    "example": ""
  },
  {
    "id": "w_hsk4_307",
    "hanzi": "农村",
    "pinyin": "nóng cūn",
    "meaning": "Khu vực nông thôn; làng",
    "example": ""
  },
  {
    "id": "w_hsk4_308",
    "hanzi": "弄",
    "pinyin": "nòng",
    "meaning": "Làm ; để quản lý; để xử lý",
    "example": ""
  },
  {
    "id": "w_hsk4_309",
    "hanzi": "暖和",
    "pinyin": "nuǎn huo",
    "meaning": "Ấm; tốt đẹp và ấm áp",
    "example": ""
  },
  {
    "id": "w_hsk4_310",
    "hanzi": "偶尔",
    "pinyin": "ǒu ěr",
    "meaning": "Thỉnh thoảng; thỉnh thoảng; đôi khi",
    "example": ""
  },
  {
    "id": "w_hsk4_311",
    "hanzi": "排列",
    "pinyin": "pái liè",
    "meaning": "Mảng; sắp xếp; hoán vị (tức là lựa chọn theo thứ tự n phần tử trong số m)",
    "example": ""
  },
  {
    "id": "w_hsk4_312",
    "hanzi": "判断",
    "pinyin": "pàn duàn",
    "meaning": "Quyết định; để xác định",
    "example": ""
  },
  {
    "id": "w_hsk4_313",
    "hanzi": "陪",
    "pinyin": "péi",
    "meaning": "Đi cùng; để ở bên ai đó; để hỗ trợ",
    "example": ""
  },
  {
    "id": "w_hsk4_314",
    "hanzi": "批评",
    "pinyin": "pī píng",
    "meaning": "Chỉ trích; chỉ trích",
    "example": ""
  },
  {
    "id": "w_hsk4_315",
    "hanzi": "皮肤",
    "pinyin": "pí fū",
    "meaning": "Da; 塊|块",
    "example": ""
  },
  {
    "id": "w_hsk4_316",
    "hanzi": "脾气",
    "pinyin": "pí qi",
    "meaning": "Tính cách; tính khí; bố trí",
    "example": ""
  },
  {
    "id": "w_hsk4_317",
    "hanzi": "篇",
    "pinyin": "piān",
    "meaning": "Tờ giấy; đoạn văn bản; bộ phiếu tre đóng bìa dùng để ghi chép (cũ)",
    "example": ""
  },
  {
    "id": "w_hsk4_318",
    "hanzi": "骗",
    "pinyin": "piàn",
    "meaning": "Gian lận; để lừa đảo; lừa dối",
    "example": ""
  },
  {
    "id": "w_hsk4_319",
    "hanzi": "乒乓球",
    "pinyin": "pīng pāng qiú",
    "meaning": "Bóng bàn; bóng bàn; bóng bàn",
    "example": ""
  },
  {
    "id": "w_hsk4_320",
    "hanzi": "平时",
    "pinyin": "píng shí",
    "meaning": "Thông thường; trong thời gian bình thường; trong thời bình",
    "example": ""
  },
  {
    "id": "w_hsk4_321",
    "hanzi": "瓶子",
    "pinyin": "píng zi",
    "meaning": "Chai",
    "example": ""
  },
  {
    "id": "w_hsk4_322",
    "hanzi": "破",
    "pinyin": "pò",
    "meaning": "Vỡ; Bị hư hại; kiệt sức",
    "example": ""
  },
  {
    "id": "w_hsk4_323",
    "hanzi": "普遍",
    "pinyin": "pǔ biàn",
    "meaning": "Phổ quát; tổng quan; rộng rãi",
    "example": ""
  },
  {
    "id": "w_hsk4_324",
    "hanzi": "其次",
    "pinyin": "qí cì",
    "meaning": "Kế tiếp; thứ hai",
    "example": ""
  },
  {
    "id": "w_hsk4_325",
    "hanzi": "其中",
    "pinyin": "qí zhōng",
    "meaning": "Giữa; TRONG; bao gồm trong số này",
    "example": ""
  },
  {
    "id": "w_hsk4_326",
    "hanzi": "起飞",
    "pinyin": "qǐ fēi",
    "meaning": "Cất cánh (trên máy bay)",
    "example": ""
  },
  {
    "id": "w_hsk4_327",
    "hanzi": "起来",
    "pinyin": "qi lai",
    "meaning": "(sau một động từ; biểu thị sự bắt đầu hoặc sự hoàn thành)",
    "example": ""
  },
  {
    "id": "w_hsk4_328",
    "hanzi": "气候",
    "pinyin": "qì hòu",
    "meaning": "Khí hậu; bầu không khí; tình huống",
    "example": ""
  },
  {
    "id": "w_hsk4_329",
    "hanzi": "千万",
    "pinyin": "qiān wàn",
    "meaning": "Mười triệu; vô số; nhiều",
    "example": ""
  },
  {
    "id": "w_hsk4_330",
    "hanzi": "签证",
    "pinyin": "qiān zhèng",
    "meaning": "Visa; giấy chứng nhận; để chứng nhận",
    "example": ""
  },
  {
    "id": "w_hsk4_331",
    "hanzi": "墙",
    "pinyin": "qiáng",
    "meaning": "Tường; 堵",
    "example": ""
  },
  {
    "id": "w_hsk4_332",
    "hanzi": "敲",
    "pinyin": "qiāo",
    "meaning": "Đánh ; tấn công; chạm vào",
    "example": ""
  },
  {
    "id": "w_hsk4_333",
    "hanzi": "桥",
    "pinyin": "qiáo",
    "meaning": "Cầu",
    "example": ""
  },
  {
    "id": "w_hsk4_334",
    "hanzi": "巧克力",
    "pinyin": "qiǎo kè lì",
    "meaning": "Sôcôla (từ mượn)",
    "example": ""
  },
  {
    "id": "w_hsk4_335",
    "hanzi": "亲戚",
    "pinyin": "qīn qi",
    "meaning": "Một người họ hàng (tức là quan hệ gia đình); 個|个; 位",
    "example": ""
  },
  {
    "id": "w_hsk4_336",
    "hanzi": "轻",
    "pinyin": "qīng",
    "meaning": "Ánh sáng; dễ; nhẹ nhàng",
    "example": ""
  },
  {
    "id": "w_hsk4_337",
    "hanzi": "轻松",
    "pinyin": "qīng sōng",
    "meaning": "Dịu dàng; thư giãn",
    "example": ""
  },
  {
    "id": "w_hsk4_338",
    "hanzi": "情况",
    "pinyin": "qíng kuàng",
    "meaning": "Trường hợp; tình hình; tình huống",
    "example": ""
  },
  {
    "id": "w_hsk4_339",
    "hanzi": "请假",
    "pinyin": "qǐng jià",
    "meaning": "Xin nghỉ phép",
    "example": ""
  },
  {
    "id": "w_hsk4_340",
    "hanzi": "请客",
    "pinyin": "qǐng kè",
    "meaning": "Tổ chức một bữa tiệc tối; để giải trí cho khách; mời đi ăn tối",
    "example": ""
  },
  {
    "id": "w_hsk4_341",
    "hanzi": "穷",
    "pinyin": "qióng",
    "meaning": "Kiệt sức; nghèo nàn",
    "example": ""
  },
  {
    "id": "w_hsk4_342",
    "hanzi": "区别",
    "pinyin": "qū bié",
    "meaning": "Sự khác biệt; để phân biệt; phân biệt đối xử",
    "example": ""
  },
  {
    "id": "w_hsk4_343",
    "hanzi": "取",
    "pinyin": "qǔ",
    "meaning": "Lấy ; để có được ; để lựa chọn",
    "example": ""
  },
  {
    "id": "w_hsk4_344",
    "hanzi": "全部",
    "pinyin": "quán bù",
    "meaning": "Trọn; toàn bộ; hoàn thành",
    "example": ""
  },
  {
    "id": "w_hsk4_345",
    "hanzi": "缺点",
    "pinyin": "quē diǎn",
    "meaning": "Điểm yếu; lỗi; thiếu sót",
    "example": ""
  },
  {
    "id": "w_hsk4_346",
    "hanzi": "缺少",
    "pinyin": "quē shǎo",
    "meaning": "Thiếu; thiếu ; sự thiếu hụt",
    "example": ""
  },
  {
    "id": "w_hsk4_347",
    "hanzi": "却",
    "pinyin": "què",
    "meaning": "Nhưng; chưa; tuy nhiên",
    "example": ""
  },
  {
    "id": "w_hsk4_348",
    "hanzi": "确实",
    "pinyin": "què shí",
    "meaning": "Thực vậy; Thực ra; đáng tin cậy",
    "example": ""
  },
  {
    "id": "w_hsk4_349",
    "hanzi": "群",
    "pinyin": "qún",
    "meaning": "Nhóm; đám đông; đàn",
    "example": ""
  },
  {
    "id": "w_hsk4_350",
    "hanzi": "然而",
    "pinyin": "rán ér",
    "meaning": "Tuy nhiên; chưa; nhưng",
    "example": ""
  },
  {
    "id": "w_hsk4_351",
    "hanzi": "热闹",
    "pinyin": "rè nao",
    "meaning": "Nhộn nhịp ồn ào náo nhiệt; sống động",
    "example": ""
  },
  {
    "id": "w_hsk4_352",
    "hanzi": "人民币",
    "pinyin": "rén mín bì",
    "meaning": "Nhân dân tệ (RMB); Nhân dân tệ Trung Quốc (CNY)",
    "example": ""
  },
  {
    "id": "w_hsk4_353",
    "hanzi": "任何",
    "pinyin": "rèn hé",
    "meaning": "Bất kì; bất cứ điều gì; cái nào cũng được",
    "example": ""
  },
  {
    "id": "w_hsk4_354",
    "hanzi": "任务",
    "pinyin": "rèn wu",
    "meaning": "Sứ mệnh; phân công; nhiệm vụ",
    "example": ""
  },
  {
    "id": "w_hsk4_355",
    "hanzi": "扔",
    "pinyin": "rēng",
    "meaning": "Ném; vứt đi",
    "example": ""
  },
  {
    "id": "w_hsk4_356",
    "hanzi": "仍然",
    "pinyin": "réng rán",
    "meaning": "Vẫn; chưa",
    "example": ""
  },
  {
    "id": "w_hsk4_357",
    "hanzi": "日记",
    "pinyin": "rì jì",
    "meaning": "Nhật ký; 本; 篇",
    "example": ""
  },
  {
    "id": "w_hsk4_358",
    "hanzi": "入口",
    "pinyin": "rù kǒu",
    "meaning": "Lối vào",
    "example": ""
  },
  {
    "id": "w_hsk4_359",
    "hanzi": "软",
    "pinyin": "ruǎn",
    "meaning": "Mềm mại; linh hoạt",
    "example": ""
  },
  {
    "id": "w_hsk4_360",
    "hanzi": "散步",
    "pinyin": "sàn bù",
    "meaning": "Đi dạo; đi dạo",
    "example": ""
  },
  {
    "id": "w_hsk4_361",
    "hanzi": "森林",
    "pinyin": "sēn lín",
    "meaning": "Rừng",
    "example": ""
  },
  {
    "id": "w_hsk4_362",
    "hanzi": "沙发",
    "pinyin": "shā fā",
    "meaning": "Ghế sofa; 張|张",
    "example": ""
  },
  {
    "id": "w_hsk4_363",
    "hanzi": "商量",
    "pinyin": "shāng liang",
    "meaning": "Để tham khảo ý kiến; để nói chuyện; để thảo luận",
    "example": ""
  },
  {
    "id": "w_hsk4_364",
    "hanzi": "伤心",
    "pinyin": "shāng xīn",
    "meaning": "Đau buồn; bị tan vỡ trái tim; cảm thấy bị tổn thương sâu sắc",
    "example": ""
  },
  {
    "id": "w_hsk4_365",
    "hanzi": "稍微",
    "pinyin": "shāo wēi",
    "meaning": "Một chút",
    "example": ""
  },
  {
    "id": "w_hsk4_366",
    "hanzi": "社会",
    "pinyin": "shè huì",
    "meaning": "Xã hội",
    "example": ""
  },
  {
    "id": "w_hsk4_367",
    "hanzi": "深",
    "pinyin": "shēn",
    "meaning": "Đóng; sâu; muộn",
    "example": ""
  },
  {
    "id": "w_hsk4_368",
    "hanzi": "申请",
    "pinyin": "shēn qǐng",
    "meaning": "Nộp đơn xin việc gì đó; đơn đăng ký (mẫu đơn, v.v.)",
    "example": ""
  },
  {
    "id": "w_hsk4_369",
    "hanzi": "甚至",
    "pinyin": "shèn zhì",
    "meaning": "Thậm chí; nhiều đến mức đó",
    "example": ""
  },
  {
    "id": "w_hsk4_370",
    "hanzi": "生活",
    "pinyin": "shēng huó",
    "meaning": "Mạng sống; hoạt động; sống",
    "example": ""
  },
  {
    "id": "w_hsk4_371",
    "hanzi": "生命",
    "pinyin": "shēng mìng",
    "meaning": "Mạng sống; cuộc sống; sinh học",
    "example": ""
  },
  {
    "id": "w_hsk4_372",
    "hanzi": "省",
    "pinyin": "shěng",
    "meaning": "Để tiết kiệm; để tiết kiệm; làm mà không có",
    "example": ""
  },
  {
    "id": "w_hsk4_373",
    "hanzi": "剩",
    "pinyin": "shèng",
    "meaning": "Ở lại; được để lại; có phần còn lại",
    "example": ""
  },
  {
    "id": "w_hsk4_374",
    "hanzi": "失败",
    "pinyin": "shī bài",
    "meaning": "Bị đánh bại; thua ; thất bại (ví dụ: thí nghiệm)",
    "example": ""
  },
  {
    "id": "w_hsk4_375",
    "hanzi": "失望",
    "pinyin": "shī wàng",
    "meaning": "Thất vọng; mất hy vọng; tuyệt vọng",
    "example": ""
  },
  {
    "id": "w_hsk4_376",
    "hanzi": "师傅",
    "pinyin": "shīfu",
    "meaning": "Thầy, bác thợ, sư phụ",
    "example": "师傅，请问去故宫怎么走？(Bác tài ơi, cho cháu hỏi đi đến Cố Cung đi đường nào ạ?)"
  },
  {
    "id": "w_hsk4_377",
    "hanzi": "湿润",
    "pinyin": "shī rùn",
    "meaning": "Ẩm ướt",
    "example": ""
  },
  {
    "id": "w_hsk4_378",
    "hanzi": "狮子",
    "pinyin": "shī zi",
    "meaning": "Con sư tử; 頭|头; Sư Tử (cung sao)",
    "example": ""
  },
  {
    "id": "w_hsk4_379",
    "hanzi": "十分",
    "pinyin": "shí fēn",
    "meaning": "Chia thành mười phần bằng nhau; rất; trăm phần trăm",
    "example": ""
  },
  {
    "id": "w_hsk4_380",
    "hanzi": "实际",
    "pinyin": "shí jì",
    "meaning": "Thật sự; thực tế; luyện tập",
    "example": ""
  },
  {
    "id": "w_hsk4_381",
    "hanzi": "实在",
    "pinyin": "shí zài",
    "meaning": "Thực ra; Thực ra; thực sự",
    "example": ""
  },
  {
    "id": "w_hsk4_382",
    "hanzi": "食品",
    "pinyin": "shí pǐn",
    "meaning": "Thực phẩm; đồ ăn; quy định",
    "example": ""
  },
  {
    "id": "w_hsk4_383",
    "hanzi": "使用",
    "pinyin": "shǐ yòng",
    "meaning": "Để sử dụng; tuyển dụng; áp dụng",
    "example": ""
  },
  {
    "id": "w_hsk4_384",
    "hanzi": "试",
    "pinyin": "shì",
    "meaning": "Để kiểm tra; thử ; thí nghiệm",
    "example": ""
  },
  {
    "id": "w_hsk4_385",
    "hanzi": "市场",
    "pinyin": "shì chǎng",
    "meaning": "Thị trường; thị trường (cũng trừu tượng)",
    "example": ""
  },
  {
    "id": "w_hsk4_386",
    "hanzi": "世纪",
    "pinyin": "shì jì",
    "meaning": "Thế kỷ",
    "example": ""
  },
  {
    "id": "w_hsk4_387",
    "hanzi": "适合",
    "pinyin": "shì hé",
    "meaning": "Để phù hợp; cho phù hợp",
    "example": ""
  },
  {
    "id": "w_hsk4_388",
    "hanzi": "适应",
    "pinyin": "shì yìng",
    "meaning": "Để thích nghi; để phù hợp; cho phù hợp",
    "example": ""
  },
  {
    "id": "w_hsk4_389",
    "hanzi": "收",
    "pinyin": "shōu",
    "meaning": "Nhận được; chấp nhận; để thu thập",
    "example": ""
  },
  {
    "id": "w_hsk4_390",
    "hanzi": "收入",
    "pinyin": "shōu rù",
    "meaning": "Tham gia; thu nhập; doanh thu",
    "example": ""
  },
  {
    "id": "w_hsk4_391",
    "hanzi": "收拾",
    "pinyin": "shōu shi",
    "meaning": "Sắp xếp trật tự; dọn dẹp; đóng gói",
    "example": ""
  },
  {
    "id": "w_hsk4_392",
    "hanzi": "首都",
    "pinyin": "shǒu dū",
    "meaning": "Thủ đô (thành phố)",
    "example": ""
  },
  {
    "id": "w_hsk4_393",
    "hanzi": "首先",
    "pinyin": "shǒu xiān",
    "meaning": "Đầu tiên); ngay từ đầu",
    "example": ""
  },
  {
    "id": "w_hsk4_394",
    "hanzi": "受不了",
    "pinyin": "shòu bù liǎo",
    "meaning": "Không thể chịu nổi; không thể chịu đựng được; không thể chịu đựng được",
    "example": ""
  },
  {
    "id": "w_hsk4_395",
    "hanzi": "受到",
    "pinyin": "shòu dào",
    "meaning": "Nhận được; đau khổ; thu được",
    "example": ""
  },
  {
    "id": "w_hsk4_396",
    "hanzi": "售货员",
    "pinyin": "shòu huò yuán",
    "meaning": "Nhân viên bán hàng",
    "example": ""
  },
  {
    "id": "w_hsk4_397",
    "hanzi": "输",
    "pinyin": "shū",
    "meaning": "Thua ; để vận chuyển; quyên góp",
    "example": ""
  },
  {
    "id": "w_hsk4_398",
    "hanzi": "熟悉",
    "pinyin": "shú xī",
    "meaning": "Làm quen với; biết rõ",
    "example": ""
  },
  {
    "id": "w_hsk4_399",
    "hanzi": "数量",
    "pinyin": "shù liàng",
    "meaning": "Số lượng; Số lượng; định lượng",
    "example": ""
  },
  {
    "id": "w_hsk4_400",
    "hanzi": "数字",
    "pinyin": "shù zì",
    "meaning": "Chữ số; chữ số; con số",
    "example": ""
  },
  {
    "id": "w_hsk4_401",
    "hanzi": "帅",
    "pinyin": "shuài",
    "meaning": "Đẹp trai; duyên dáng; thông minh",
    "example": ""
  },
  {
    "id": "w_hsk4_402",
    "hanzi": "顺便",
    "pinyin": "shùn biàn",
    "meaning": "Thuận tiện; đang đi qua; không cần nỗ lực nhiều",
    "example": ""
  },
  {
    "id": "w_hsk4_403",
    "hanzi": "顺利",
    "pinyin": "shùn lì",
    "meaning": "Suôn sẻ; không gặp trở ngại nào",
    "example": ""
  },
  {
    "id": "w_hsk4_404",
    "hanzi": "顺序",
    "pinyin": "shùn xù",
    "meaning": "Sự liên tiếp; đặt hàng",
    "example": ""
  },
  {
    "id": "w_hsk4_405",
    "hanzi": "说明",
    "pinyin": "shuō míng",
    "meaning": "Để giải thích; để minh họa; để chỉ ra",
    "example": ""
  },
  {
    "id": "w_hsk4_406",
    "hanzi": "硕士",
    "pinyin": "shuò shì",
    "meaning": "Bằng thạc sĩ; người có học thức",
    "example": ""
  },
  {
    "id": "w_hsk4_407",
    "hanzi": "死",
    "pinyin": "sǐ",
    "meaning": "Chết; không thể vượt qua được; không thể vượt qua được",
    "example": ""
  },
  {
    "id": "w_hsk4_408",
    "hanzi": "速度",
    "pinyin": "sù dù",
    "meaning": "Tốc độ; tỷ lệ; vận tốc",
    "example": ""
  },
  {
    "id": "w_hsk4_409",
    "hanzi": "塑料袋",
    "pinyin": "sù liào dài",
    "meaning": "Túi nhựa",
    "example": ""
  },
  {
    "id": "w_hsk4_410",
    "hanzi": "酸",
    "pinyin": "suān",
    "meaning": "Chua; đau; đau nhức",
    "example": ""
  },
  {
    "id": "w_hsk4_411",
    "hanzi": "算",
    "pinyin": "suàn",
    "meaning": "Coi như; để hình dung; để tính toán",
    "example": ""
  },
  {
    "id": "w_hsk4_412",
    "hanzi": "随便",
    "pinyin": "suí biàn",
    "meaning": "Như một người mong muốn; như một người hài lòng; ngẫu nhiên",
    "example": ""
  },
  {
    "id": "w_hsk4_413",
    "hanzi": "随着",
    "pinyin": "suí zhe",
    "meaning": "Cùng với ; sau đó; theo dõi",
    "example": ""
  },
  {
    "id": "w_hsk4_414",
    "hanzi": "孙子",
    "pinyin": "sūn zi",
    "meaning": "Cháu trai; con trai của con trai",
    "example": ""
  },
  {
    "id": "w_hsk4_415",
    "hanzi": "所有",
    "pinyin": "suǒ yǒu",
    "meaning": "Tất cả; có ; sở hữu",
    "example": ""
  },
  {
    "id": "w_hsk4_416",
    "hanzi": "抬",
    "pinyin": "tái",
    "meaning": "Nâng lên; nâng cao; (của hai người trở lên) mang theo",
    "example": ""
  },
  {
    "id": "w_hsk4_417",
    "hanzi": "台",
    "pinyin": "tái",
    "meaning": "Cơn bão",
    "example": ""
  },
  {
    "id": "w_hsk4_418",
    "hanzi": "态度",
    "pinyin": "tài du",
    "meaning": "Thái độ; mang; thái độ",
    "example": ""
  },
  {
    "id": "w_hsk4_419",
    "hanzi": "谈",
    "pinyin": "tán",
    "meaning": "Nói chuyện; nói chuyện; trò chuyện",
    "example": ""
  },
  {
    "id": "w_hsk4_420",
    "hanzi": "弹",
    "pinyin": "tán",
    "meaning": "Gảy (một sợi dây); chơi (nhạc cụ dây); nhảy lên hoặc nhảy vọt",
    "example": ""
  },
  {
    "id": "w_hsk4_421",
    "hanzi": "汤",
    "pinyin": "tāng",
    "meaning": "Canh; nước nóng hoặc sôi; thuốc sắc dược liệu",
    "example": ""
  },
  {
    "id": "w_hsk4_422",
    "hanzi": "躺",
    "pinyin": "tǎng",
    "meaning": "Ngả lưng; nằm xuống",
    "example": ""
  },
  {
    "id": "w_hsk4_423",
    "hanzi": "趟",
    "pinyin": "tàng",
    "meaning": "Phân loại theo thời gian; chuyến đi khứ hồi hoặc hàng; một thời gian",
    "example": ""
  },
  {
    "id": "w_hsk4_424",
    "hanzi": "讨论",
    "pinyin": "tǎo lùn",
    "meaning": "Để thảo luận; để nói chuyện",
    "example": ""
  },
  {
    "id": "w_hsk4_425",
    "hanzi": "讨厌",
    "pinyin": "tǎo yàn",
    "meaning": "Không thích; ghê tởm; khó chịu",
    "example": ""
  },
  {
    "id": "w_hsk4_426",
    "hanzi": "特点",
    "pinyin": "tè diǎn",
    "meaning": "Đặc điểm (đặc điểm); đặc điểm; tính năng",
    "example": ""
  },
  {
    "id": "w_hsk4_427",
    "hanzi": "提供",
    "pinyin": "tí gōng",
    "meaning": "Cung cấp; cung cấp; để cung cấp",
    "example": ""
  },
  {
    "id": "w_hsk4_428",
    "hanzi": "提前",
    "pinyin": "tí qián",
    "meaning": "Chuyển sang một ngày sớm hơn; làm việc gì đó trước thời hạn; trước",
    "example": ""
  },
  {
    "id": "w_hsk4_429",
    "hanzi": "提醒",
    "pinyin": "tí xǐng",
    "meaning": "Để nhắc nhở; để kêu gọi sự chú ý tới; để cảnh báo",
    "example": ""
  },
  {
    "id": "w_hsk4_430",
    "hanzi": "填空",
    "pinyin": "tián kòng",
    "meaning": "Để lấp chỗ trống việc làm; để điền vào chỗ trống (ví dụ: trên bảng câu hỏi hoặc bài thi)",
    "example": ""
  },
  {
    "id": "w_hsk4_431",
    "hanzi": "条件",
    "pinyin": "tiáo jiàn",
    "meaning": "Tình trạng; trường hợp; kỳ hạn",
    "example": ""
  },
  {
    "id": "w_hsk4_432",
    "hanzi": "停止",
    "pinyin": "tíng zhǐ",
    "meaning": "Dừng lại; dừng lại; chấm dứt",
    "example": ""
  },
  {
    "id": "w_hsk4_433",
    "hanzi": "挺",
    "pinyin": "tǐng",
    "meaning": "Để dính ra; để (về thể chất) đứng thẳng lên; chịu đựng hoặc cầm cự",
    "example": ""
  },
  {
    "id": "w_hsk4_434",
    "hanzi": "通过",
    "pinyin": "tōng guò",
    "meaning": "Bằng cách; bởi vì; qua",
    "example": ""
  },
  {
    "id": "w_hsk4_435",
    "hanzi": "通知",
    "pinyin": "tōng zhī",
    "meaning": "Thông báo; để thông báo; thông báo",
    "example": ""
  },
  {
    "id": "w_hsk4_436",
    "hanzi": "同情",
    "pinyin": "tóng qíng",
    "meaning": "Để thông cảm với; sự cảm thông",
    "example": ""
  },
  {
    "id": "w_hsk4_437",
    "hanzi": "推",
    "pinyin": "tuī",
    "meaning": "Đẩy; cắt; từ chối",
    "example": ""
  },
  {
    "id": "w_hsk4_438",
    "hanzi": "推迟",
    "pinyin": "tuī chí",
    "meaning": "Hoãn lại; trì hoãn; trì hoãn",
    "example": ""
  },
  {
    "id": "w_hsk4_439",
    "hanzi": "脱",
    "pinyin": "tuō",
    "meaning": "Đổ ; cất cánh; trốn thoát",
    "example": ""
  },
  {
    "id": "w_hsk4_440",
    "hanzi": "袜子",
    "pinyin": "wà zi",
    "meaning": "Tất; vớ; 對|对",
    "example": ""
  },
  {
    "id": "w_hsk4_441",
    "hanzi": "完全",
    "pinyin": "wán quán",
    "meaning": "Hoàn thành; trọn; hoàn toàn",
    "example": ""
  },
  {
    "id": "w_hsk4_442",
    "hanzi": "往",
    "pinyin": "wǎng",
    "meaning": "Đi (theo một hướng); ĐẾN; hướng tới",
    "example": ""
  },
  {
    "id": "w_hsk4_443",
    "hanzi": "往往",
    "pinyin": "wǎng wǎng",
    "meaning": "Thường; thường xuyên",
    "example": ""
  },
  {
    "id": "w_hsk4_444",
    "hanzi": "网球",
    "pinyin": "wǎng qiú",
    "meaning": "Quần vợt",
    "example": ""
  },
  {
    "id": "w_hsk4_445",
    "hanzi": "网站",
    "pinyin": "wǎng zhàn",
    "meaning": "Trang web; trạm mạng; nút",
    "example": ""
  },
  {
    "id": "w_hsk4_446",
    "hanzi": "危险",
    "pinyin": "wēi xiǎn",
    "meaning": "Sự nguy hiểm; nguy hiểm",
    "example": ""
  },
  {
    "id": "w_hsk4_447",
    "hanzi": "味道",
    "pinyin": "wèi dao",
    "meaning": "Hương vị; mùi; gợi ý về",
    "example": ""
  },
  {
    "id": "w_hsk4_448",
    "hanzi": "温度",
    "pinyin": "wēn dù",
    "meaning": "Nhiệt độ",
    "example": ""
  },
  {
    "id": "w_hsk4_449",
    "hanzi": "文章",
    "pinyin": "wén zhāng",
    "meaning": "Bài báo; tiểu luận; tác phẩm văn học",
    "example": ""
  },
  {
    "id": "w_hsk4_450",
    "hanzi": "握手",
    "pinyin": "wò shǒu",
    "meaning": "Bắt tay",
    "example": ""
  },
  {
    "id": "w_hsk4_451",
    "hanzi": "污染",
    "pinyin": "wū rǎn",
    "meaning": "Sự ô nhiễm; ô nhiễm",
    "example": ""
  },
  {
    "id": "w_hsk4_452",
    "hanzi": "无",
    "pinyin": "wú",
    "meaning": "-ít hơn; không có; không",
    "example": ""
  },
  {
    "id": "w_hsk4_453",
    "hanzi": "无聊",
    "pinyin": "wú liáo",
    "meaning": "Chán; nhạt nhẽo; vô nghĩa",
    "example": ""
  },
  {
    "id": "w_hsk4_454",
    "hanzi": "无论",
    "pinyin": "wú lùn",
    "meaning": "Bất kể điều gì hoặc như thế nào; bất kể liệu...",
    "example": ""
  },
  {
    "id": "w_hsk4_455",
    "hanzi": "误会",
    "pinyin": "wù huì",
    "meaning": "Hiểu lầm; phạm sai lầm; sự hiểu lầm",
    "example": ""
  },
  {
    "id": "w_hsk4_456",
    "hanzi": "西红柿",
    "pinyin": "xī hóng shì",
    "meaning": "Cà chua",
    "example": ""
  },
  {
    "id": "w_hsk4_457",
    "hanzi": "吸引",
    "pinyin": "xī yǐn",
    "meaning": "Để thu hút (sự quan tâm, đầu tư, v.v.)",
    "example": ""
  },
  {
    "id": "w_hsk4_458",
    "hanzi": "洗衣机",
    "pinyin": "xǐ yī jī",
    "meaning": "Máy giặt; máy giặt",
    "example": ""
  },
  {
    "id": "w_hsk4_459",
    "hanzi": "咸",
    "pinyin": "xián",
    "meaning": "Muối; mặn; keo kiệt",
    "example": ""
  },
  {
    "id": "w_hsk4_460",
    "hanzi": "现代",
    "pinyin": "xiàn dài",
    "meaning": "Thời hiện đại; thời hiện đại; kỷ nguyên hiện đại",
    "example": ""
  },
  {
    "id": "w_hsk4_461",
    "hanzi": "羡慕",
    "pinyin": "xiàn mù",
    "meaning": "Ghen tị; ngưỡng mộ",
    "example": ""
  },
  {
    "id": "w_hsk4_462",
    "hanzi": "限制",
    "pinyin": "xiàn zhì",
    "meaning": "Hạn chế; hạn chế; hạn chế",
    "example": ""
  },
  {
    "id": "w_hsk4_463",
    "hanzi": "香",
    "pinyin": "xiāng",
    "meaning": "Thơm; mùi ngọt ngào; thơm",
    "example": ""
  },
  {
    "id": "w_hsk4_464",
    "hanzi": "相反",
    "pinyin": "xiāng fǎn",
    "meaning": "Đối diện; trái ngược",
    "example": ""
  },
  {
    "id": "w_hsk4_465",
    "hanzi": "详细",
    "pinyin": "xiáng xì",
    "meaning": "Chi tiết; một cách chi tiết; phút",
    "example": ""
  },
  {
    "id": "w_hsk4_466",
    "hanzi": "响",
    "pinyin": "xiǎng",
    "meaning": "Tiếng vang; âm thanh; tiếng ồn",
    "example": ""
  },
  {
    "id": "w_hsk4_467",
    "hanzi": "消息",
    "pinyin": "xiāo xi",
    "meaning": "Tin tức; thông tin",
    "example": ""
  },
  {
    "id": "w_hsk4_468",
    "hanzi": "小说",
    "pinyin": "xiǎo shuō",
    "meaning": "Cuốn tiểu thuyết; viễn tưởng; 部",
    "example": ""
  },
  {
    "id": "w_hsk4_469",
    "hanzi": "笑话",
    "pinyin": "xiào huà",
    "meaning": "Câu nói đùa; trò đùa; cười nhạo",
    "example": ""
  },
  {
    "id": "w_hsk4_470",
    "hanzi": "效果",
    "pinyin": "xiào guǒ",
    "meaning": "Kết quả; tác dụng; chất lượng",
    "example": ""
  },
  {
    "id": "w_hsk4_471",
    "hanzi": "心情",
    "pinyin": "xīn qíng",
    "meaning": "Tâm trạng; khung tâm trí",
    "example": ""
  },
  {
    "id": "w_hsk4_472",
    "hanzi": "辛苦",
    "pinyin": "xīn kǔ",
    "meaning": "Cứng; mệt mỏi; với nhiều công việc vất vả",
    "example": ""
  },
  {
    "id": "w_hsk4_473",
    "hanzi": "信任",
    "pinyin": "xìn rèn",
    "meaning": "Tin tưởng; để có niềm tin vào",
    "example": ""
  },
  {
    "id": "w_hsk4_474",
    "hanzi": "信心",
    "pinyin": "xìn xīn",
    "meaning": "Sự tự tin; niềm tin (vào sb hoặc sth)",
    "example": ""
  },
  {
    "id": "w_hsk4_475",
    "hanzi": "信用卡",
    "pinyin": "xìnyòngkǎ",
    "meaning": "Thẻ tín dụng",
    "example": "在大型商场可以用信用卡付款。(Ở trung tâm thương mại lớn có thể thanh toán bằng thẻ tín dụng.)"
  },
  {
    "id": "w_hsk4_476",
    "hanzi": "兴奋",
    "pinyin": "xīng fèn",
    "meaning": "Hào hứng; sự phấn khích",
    "example": ""
  },
  {
    "id": "w_hsk4_477",
    "hanzi": "行",
    "pinyin": "xíng",
    "meaning": "Đi bộ; đi ; đi du lịch",
    "example": ""
  },
  {
    "id": "w_hsk4_478",
    "hanzi": "醒",
    "pinyin": "xǐng",
    "meaning": "Thức dậy; thức tỉnh; tỉnh táo",
    "example": ""
  },
  {
    "id": "w_hsk4_479",
    "hanzi": "性别",
    "pinyin": "xìng bié",
    "meaning": "Giới tính; tình dục; phân biệt giới tính",
    "example": ""
  },
  {
    "id": "w_hsk4_480",
    "hanzi": "性格",
    "pinyin": "xìng gé",
    "meaning": "Thiên nhiên; bố trí; tính khí",
    "example": ""
  },
  {
    "id": "w_hsk4_481",
    "hanzi": "幸福",
    "pinyin": "xìng fú",
    "meaning": "Niềm hạnh phúc; vui mừng; may mắn",
    "example": ""
  },
  {
    "id": "w_hsk4_482",
    "hanzi": "修",
    "pinyin": "xiū",
    "meaning": "Để trang trí; để tô điểm; sửa chữa",
    "example": ""
  },
  {
    "id": "w_hsk4_483",
    "hanzi": "许多",
    "pinyin": "xǔ duō",
    "meaning": "Nhiều; rất nhiều; nhiều",
    "example": ""
  },
  {
    "id": "w_hsk4_484",
    "hanzi": "血",
    "pinyin": "xuè",
    "meaning": "Máu; thông tục không chính thức và tiếng Đài Loan; cũng pr.",
    "example": ""
  },
  {
    "id": "w_hsk4_485",
    "hanzi": "压力",
    "pinyin": "yā lì",
    "meaning": "Áp lực",
    "example": ""
  },
  {
    "id": "w_hsk4_486",
    "hanzi": "牙膏",
    "pinyin": "yá gāo",
    "meaning": "Kem đánh răng",
    "example": ""
  },
  {
    "id": "w_hsk4_487",
    "hanzi": "亚洲",
    "pinyin": "Yà zhōu",
    "meaning": "Châu Á; Châu Á",
    "example": ""
  },
  {
    "id": "w_hsk4_488",
    "hanzi": "呀",
    "pinyin": "ya",
    "meaning": "(đại từ tương đương với 啊 sau nguyên âm; thể hiện sự ngạc nhiên hoặc nghi ngờ)",
    "example": ""
  },
  {
    "id": "w_hsk4_489",
    "hanzi": "盐",
    "pinyin": "yán",
    "meaning": "Muối",
    "example": ""
  },
  {
    "id": "w_hsk4_490",
    "hanzi": "严格",
    "pinyin": "yán gé",
    "meaning": "Nghiêm ngặt; nghiêm ngặt; chặt chẽ",
    "example": ""
  },
  {
    "id": "w_hsk4_491",
    "hanzi": "严重",
    "pinyin": "yán zhòng",
    "meaning": "Mộ; nghiêm trọng; nghiêm trọng",
    "example": ""
  },
  {
    "id": "w_hsk4_492",
    "hanzi": "研究生",
    "pinyin": "yán jiū shēng",
    "meaning": "Sinh viên tốt nghiệp; nghiên cứu sinh sau đại học; sinh viên nghiên cứu",
    "example": ""
  },
  {
    "id": "w_hsk4_493",
    "hanzi": "演出",
    "pinyin": "yǎn chū",
    "meaning": "Diễn (trong một vở kịch); để thực hiện; mặc vào (một buổi biểu diễn)",
    "example": ""
  },
  {
    "id": "w_hsk4_494",
    "hanzi": "演员",
    "pinyin": "yǎn yuán",
    "meaning": "Diễn viên hoặc nữ diễn viên; người biểu diễn; 位",
    "example": ""
  },
  {
    "id": "w_hsk4_495",
    "hanzi": "阳光",
    "pinyin": "yáng guāng",
    "meaning": "Ánh nắng mặt trời",
    "example": ""
  },
  {
    "id": "w_hsk4_496",
    "hanzi": "养成",
    "pinyin": "yǎng chéng",
    "meaning": "Trồng trọt; nâng cao; hình thành (một thói quen)",
    "example": ""
  },
  {
    "id": "w_hsk4_497",
    "hanzi": "样子",
    "pinyin": "yàng zi",
    "meaning": "Vẻ bề ngoài; thái độ; hoa văn",
    "example": ""
  },
  {
    "id": "w_hsk4_498",
    "hanzi": "邀请",
    "pinyin": "yāo qǐng",
    "meaning": "Mời; lời mời",
    "example": ""
  },
  {
    "id": "w_hsk4_499",
    "hanzi": "钥匙",
    "pinyin": "yào shi",
    "meaning": "Chìa khóa",
    "example": ""
  },
  {
    "id": "w_hsk4_500",
    "hanzi": "也许",
    "pinyin": "yě xǔ",
    "meaning": "Có lẽ; có lẽ",
    "example": ""
  },
  {
    "id": "w_hsk4_501",
    "hanzi": "页",
    "pinyin": "yè",
    "meaning": "Trang; lá",
    "example": ""
  },
  {
    "id": "w_hsk4_502",
    "hanzi": "叶子",
    "pinyin": "yè zi",
    "meaning": "Tán lá; lá",
    "example": ""
  },
  {
    "id": "w_hsk4_503",
    "hanzi": "一切",
    "pinyin": "yī qiè",
    "meaning": "Mọi thứ; mọi; tất cả",
    "example": ""
  },
  {
    "id": "w_hsk4_504",
    "hanzi": "以",
    "pinyin": "yǐ",
    "meaning": "Để sử dụng; theo ; để",
    "example": ""
  },
  {
    "id": "w_hsk4_505",
    "hanzi": "亿",
    "pinyin": "yì",
    "meaning": "100 triệu",
    "example": ""
  },
  {
    "id": "w_hsk4_506",
    "hanzi": "意见",
    "pinyin": "yì jiàn",
    "meaning": "Ý tưởng; ý kiến; gợi ý",
    "example": ""
  },
  {
    "id": "w_hsk4_507",
    "hanzi": "艺术",
    "pinyin": "yì shù",
    "meaning": "Nghệ thuật",
    "example": ""
  },
  {
    "id": "w_hsk4_508",
    "hanzi": "因此",
    "pinyin": "yīn cǐ",
    "meaning": "Do đó; do đó; kết quả là",
    "example": ""
  },
  {
    "id": "w_hsk4_509",
    "hanzi": "引起",
    "pinyin": "yǐn qǐ",
    "meaning": "Làm phát sinh; dẫn tới; gây ra",
    "example": ""
  },
  {
    "id": "w_hsk4_510",
    "hanzi": "饮料",
    "pinyin": "yǐnliào",
    "meaning": "Đồ uống, nước giải khát",
    "example": "夏天喝冰饮料特别舒服。(Mùa hè uống đồ uống đá lạnh đặc biệt sảng khoái.)"
  },
  {
    "id": "w_hsk4_511",
    "hanzi": "印象",
    "pinyin": "yìn xiàng",
    "meaning": "Ấn tượng",
    "example": ""
  },
  {
    "id": "w_hsk4_512",
    "hanzi": "赢",
    "pinyin": "yíng",
    "meaning": "Đánh bại; để giành chiến thắng; để kiếm lợi nhuận",
    "example": ""
  },
  {
    "id": "w_hsk4_513",
    "hanzi": "硬",
    "pinyin": "yìng",
    "meaning": "Cứng; cứng nhắc; mạnh mẽ",
    "example": ""
  },
  {
    "id": "w_hsk4_514",
    "hanzi": "勇敢",
    "pinyin": "yǒng gǎn",
    "meaning": "Can đảm; dũng cảm",
    "example": ""
  },
  {
    "id": "w_hsk4_515",
    "hanzi": "永远",
    "pinyin": "yǒng yuǎn",
    "meaning": "Mãi mãi; vĩnh cửu",
    "example": ""
  },
  {
    "id": "w_hsk4_516",
    "hanzi": "优点",
    "pinyin": "yōu diǎn",
    "meaning": "Công lao; lợi ích; điểm mạnh",
    "example": ""
  },
  {
    "id": "w_hsk4_517",
    "hanzi": "优秀",
    "pinyin": "yōu xiù",
    "meaning": "Nổi bật; xuất sắc",
    "example": ""
  },
  {
    "id": "w_hsk4_518",
    "hanzi": "幽默",
    "pinyin": "yōu mò",
    "meaning": "(từ mượn) hài hước; hài hước",
    "example": ""
  },
  {
    "id": "w_hsk4_519",
    "hanzi": "由",
    "pinyin": "yóu",
    "meaning": "Đi theo; từ; nó là để... để",
    "example": ""
  },
  {
    "id": "w_hsk4_520",
    "hanzi": "由于",
    "pinyin": "yóu yú",
    "meaning": "Bởi vì; bởi vì; nhờ vào",
    "example": ""
  },
  {
    "id": "w_hsk4_521",
    "hanzi": "尤其",
    "pinyin": "yóu qí",
    "meaning": "Đặc biệt; đặc biệt",
    "example": ""
  },
  {
    "id": "w_hsk4_522",
    "hanzi": "有趣",
    "pinyin": "yǒu qù",
    "meaning": "Hấp dẫn; lôi cuốn; thú vị",
    "example": ""
  },
  {
    "id": "w_hsk4_523",
    "hanzi": "友好",
    "pinyin": "yǒu hǎo",
    "meaning": "Thân thiện; thân thiện; bạn thân",
    "example": ""
  },
  {
    "id": "w_hsk4_524",
    "hanzi": "友谊",
    "pinyin": "yǒu yì",
    "meaning": "Tình bạn; học bổng; tình bạn",
    "example": ""
  },
  {
    "id": "w_hsk4_525",
    "hanzi": "愉快",
    "pinyin": "yú kuài",
    "meaning": "Vui vẻ; vui vẻ; thú vị",
    "example": ""
  },
  {
    "id": "w_hsk4_526",
    "hanzi": "于是",
    "pinyin": "yú shì",
    "meaning": "Sau đó; kết quả là; do đó",
    "example": ""
  },
  {
    "id": "w_hsk4_527",
    "hanzi": "与",
    "pinyin": "yǔ",
    "meaning": "Và; cho ; cùng với",
    "example": ""
  },
  {
    "id": "w_hsk4_528",
    "hanzi": "语法",
    "pinyin": "yǔ fǎ",
    "meaning": "Ngữ pháp",
    "example": ""
  },
  {
    "id": "w_hsk4_529",
    "hanzi": "语言",
    "pinyin": "yǔ yán",
    "meaning": "Ngôn ngữ; 種|种",
    "example": ""
  },
  {
    "id": "w_hsk4_530",
    "hanzi": "羽毛球",
    "pinyin": "yǔ máo qiú",
    "meaning": "Quả cầu; cầu lông",
    "example": ""
  },
  {
    "id": "w_hsk4_531",
    "hanzi": "预习",
    "pinyin": "yù xí",
    "meaning": "Để chuẩn bị một bài học",
    "example": ""
  },
  {
    "id": "w_hsk4_532",
    "hanzi": "圆",
    "pinyin": "yuán",
    "meaning": "Vòng tròn; tròn; hình tròn",
    "example": ""
  },
  {
    "id": "w_hsk4_533",
    "hanzi": "原来",
    "pinyin": "yuán lái",
    "meaning": "Nguyên bản; trước; ban đầu",
    "example": ""
  },
  {
    "id": "w_hsk4_534",
    "hanzi": "原谅",
    "pinyin": "yuán liàng",
    "meaning": "Bào chữa; tha thứ; tha thứ",
    "example": ""
  },
  {
    "id": "w_hsk4_535",
    "hanzi": "原因",
    "pinyin": "yuán yīn",
    "meaning": "Gây ra; nguồn gốc; nguyên nhân gốc rễ",
    "example": ""
  },
  {
    "id": "w_hsk4_536",
    "hanzi": "约会",
    "pinyin": "yuē huì",
    "meaning": "Cuộc hẹn; hôn ước; ngày",
    "example": ""
  },
  {
    "id": "w_hsk4_537",
    "hanzi": "阅读",
    "pinyin": "yuè dú",
    "meaning": "Để đọc; đọc sách",
    "example": ""
  },
  {
    "id": "w_hsk4_538",
    "hanzi": "允许",
    "pinyin": "yǔn xǔ",
    "meaning": "Cho phép; cho phép",
    "example": ""
  },
  {
    "id": "w_hsk4_539",
    "hanzi": "杂志",
    "pinyin": "zá zhì",
    "meaning": "Tạp chí; 份; 期",
    "example": ""
  },
  {
    "id": "w_hsk4_540",
    "hanzi": "咱们",
    "pinyin": "zán men",
    "meaning": "Chúng tôi hoặc chúng tôi (bao gồm cả người nói và (những) người được nói chuyện cùng); Tôi hoặc tôi; bạn",
    "example": ""
  },
  {
    "id": "w_hsk4_541",
    "hanzi": "暂时",
    "pinyin": "zàn shí",
    "meaning": "Tạm thời; tạm thời; hiện tại",
    "example": ""
  },
  {
    "id": "w_hsk4_542",
    "hanzi": "脏",
    "pinyin": "zāng",
    "meaning": "Bẩn thỉu; bẩn thỉu",
    "example": ""
  },
  {
    "id": "w_hsk4_543",
    "hanzi": "责任",
    "pinyin": "zé rèn",
    "meaning": "Trách nhiệm; đổ tội; nhiệm vụ",
    "example": ""
  },
  {
    "id": "w_hsk4_544",
    "hanzi": "增加",
    "pinyin": "zēng jiā",
    "meaning": "Nâng cao; tăng lên",
    "example": ""
  },
  {
    "id": "w_hsk4_545",
    "hanzi": "增长",
    "pinyin": "zēng zhǎng",
    "meaning": "Phát triển; tăng lên",
    "example": ""
  },
  {
    "id": "w_hsk4_546",
    "hanzi": "窄",
    "pinyin": "zhǎi",
    "meaning": "Chật hẹp; hẹp hòi; tệ quá",
    "example": ""
  },
  {
    "id": "w_hsk4_547",
    "hanzi": "招聘",
    "pinyin": "zhāo pìn",
    "meaning": "Tuyển dụng; để mời các ứng dụng cho một công việc",
    "example": ""
  },
  {
    "id": "w_hsk4_548",
    "hanzi": "真正",
    "pinyin": "zhēn zhèng",
    "meaning": "Thành thật; thực tế; đúng",
    "example": ""
  },
  {
    "id": "w_hsk4_549",
    "hanzi": "整理",
    "pinyin": "zhěng lǐ",
    "meaning": "Sắp xếp; dọn dẹp; để sắp xếp",
    "example": ""
  },
  {
    "id": "w_hsk4_550",
    "hanzi": "整齐",
    "pinyin": "zhěng qí",
    "meaning": "Có trật tự; gọn gàng; thậm chí",
    "example": ""
  },
  {
    "id": "w_hsk4_551",
    "hanzi": "正常",
    "pinyin": "zhèng cháng",
    "meaning": "Thường xuyên; Bình thường; bình thường",
    "example": ""
  },
  {
    "id": "w_hsk4_552",
    "hanzi": "正好",
    "pinyin": "zhèng hǎo",
    "meaning": "Chỉ (trong thời gian); vừa phải; vừa đủ",
    "example": ""
  },
  {
    "id": "w_hsk4_553",
    "hanzi": "正确",
    "pinyin": "zhèng què",
    "meaning": "Chính xác; thích hợp",
    "example": ""
  },
  {
    "id": "w_hsk4_554",
    "hanzi": "正式",
    "pinyin": "zhèng shì",
    "meaning": "Chính thức; chính thức",
    "example": ""
  },
  {
    "id": "w_hsk4_555",
    "hanzi": "证明",
    "pinyin": "zhèng míng",
    "meaning": "Bằng chứng; giấy chứng nhận; nhận dạng",
    "example": ""
  },
  {
    "id": "w_hsk4_556",
    "hanzi": "之",
    "pinyin": "zhī",
    "meaning": "(hạt sở hữu; tương đương về mặt văn học với 的); anh ấy",
    "example": ""
  },
  {
    "id": "w_hsk4_557",
    "hanzi": "支持",
    "pinyin": "zhī chí",
    "meaning": "Được ủng hộ; để hỗ trợ; quay lại",
    "example": ""
  },
  {
    "id": "w_hsk4_558",
    "hanzi": "知识",
    "pinyin": "zhī shi",
    "meaning": "Trí tuệ; liên quan đến kiến ​​thức; kiến thức",
    "example": ""
  },
  {
    "id": "w_hsk4_559",
    "hanzi": "直接",
    "pinyin": "zhí jiē",
    "meaning": "Trực tiếp; ngược lại: gián tiếp 間接|间接; ngay lập tức",
    "example": ""
  },
  {
    "id": "w_hsk4_560",
    "hanzi": "值得",
    "pinyin": "zhí de",
    "meaning": "Có giá trị; xứng đáng",
    "example": ""
  },
  {
    "id": "w_hsk4_561",
    "hanzi": "职业",
    "pinyin": "zhí yè",
    "meaning": "Nghề nghiệp; nghề nghiệp; ơn gọi",
    "example": ""
  },
  {
    "id": "w_hsk4_562",
    "hanzi": "植物",
    "pinyin": "zhí wù",
    "meaning": "Thuộc thực vật; thực vật; thảm thực vật",
    "example": ""
  },
  {
    "id": "w_hsk4_563",
    "hanzi": "指",
    "pinyin": "zhǐ",
    "meaning": "Ngón tay; chỉ vào hoặc tới; để chỉ ra hoặc đề cập đến",
    "example": ""
  },
  {
    "id": "w_hsk4_564",
    "hanzi": "只好",
    "pinyin": "zhǐ hǎo",
    "meaning": "Không có lựa chọn nào tốt hơn; phải ; bị buộc phải",
    "example": ""
  },
  {
    "id": "w_hsk4_565",
    "hanzi": "只要",
    "pinyin": "zhǐ yào",
    "meaning": "Giá như ; miễn là",
    "example": ""
  },
  {
    "id": "w_hsk4_566",
    "hanzi": "制造",
    "pinyin": "zhì zào",
    "meaning": "Để sản xuất; làm",
    "example": ""
  },
  {
    "id": "w_hsk4_567",
    "hanzi": "至少",
    "pinyin": "zhì shǎo",
    "meaning": "Ít nhất; (nói là) ít nhất",
    "example": ""
  },
  {
    "id": "w_hsk4_568",
    "hanzi": "质量",
    "pinyin": "zhì liàng",
    "meaning": "Chất lượng; khối lượng (trong vật lý)",
    "example": ""
  },
  {
    "id": "w_hsk4_569",
    "hanzi": "中文",
    "pinyin": "Zhōng wén",
    "meaning": "Tiếng Trung Quốc; chữ viết tiếng Trung; văn bản Trung Quốc",
    "example": ""
  },
  {
    "id": "w_hsk4_570",
    "hanzi": "重点",
    "pinyin": "zhòng diǎn",
    "meaning": "Điểm quan trọng; điểm chính; tiêu điểm",
    "example": ""
  },
  {
    "id": "w_hsk4_571",
    "hanzi": "重视",
    "pinyin": "zhòng shì",
    "meaning": "Coi trọng sth; giá trị",
    "example": ""
  },
  {
    "id": "w_hsk4_572",
    "hanzi": "周围",
    "pinyin": "zhōu wéi",
    "meaning": "Môi trường xung quanh; môi trường; bao gồm",
    "example": ""
  },
  {
    "id": "w_hsk4_573",
    "hanzi": "猪",
    "pinyin": "zhū",
    "meaning": "Heo; con lợn; con lợn",
    "example": ""
  },
  {
    "id": "w_hsk4_574",
    "hanzi": "逐渐",
    "pinyin": "zhú jiàn",
    "meaning": "Dần dần",
    "example": ""
  },
  {
    "id": "w_hsk4_575",
    "hanzi": "主动",
    "pinyin": "zhǔ dòng",
    "meaning": "Chủ động; làm việc gì đó theo ý mình; tự phát",
    "example": ""
  },
  {
    "id": "w_hsk4_576",
    "hanzi": "主意",
    "pinyin": "zhǔ yi",
    "meaning": "Kế hoạch; ý tưởng; quyết định",
    "example": ""
  },
  {
    "id": "w_hsk4_577",
    "hanzi": "祝贺",
    "pinyin": "zhù hè",
    "meaning": "Chúc mừng; xin chúc mừng",
    "example": ""
  },
  {
    "id": "w_hsk4_578",
    "hanzi": "著名",
    "pinyin": "zhù míng",
    "meaning": "Nổi tiếng; ghi nhận; nổi tiếng",
    "example": ""
  },
  {
    "id": "w_hsk4_579",
    "hanzi": "专门",
    "pinyin": "zhuān mén",
    "meaning": "Chuyên gia; chuyên; tùy chỉnh",
    "example": ""
  },
  {
    "id": "w_hsk4_580",
    "hanzi": "专业",
    "pinyin": "zhuān yè",
    "meaning": "Đặc sản; lĩnh vực chuyên ngành; ngành học chính (ở trường đại học)",
    "example": ""
  },
  {
    "id": "w_hsk4_581",
    "hanzi": "赚",
    "pinyin": "zhuàn",
    "meaning": "Để kiếm được; để kiếm lợi nhuận",
    "example": ""
  },
  {
    "id": "w_hsk4_582",
    "hanzi": "撞",
    "pinyin": "zhuàng",
    "meaning": "Đánh ; tấn công; tình cờ gặp nhau",
    "example": ""
  },
  {
    "id": "w_hsk4_583",
    "hanzi": "准确",
    "pinyin": "zhǔn què",
    "meaning": "Chính xác; chính xác; chính xác",
    "example": ""
  },
  {
    "id": "w_hsk4_584",
    "hanzi": "准时",
    "pinyin": "zhǔn shí",
    "meaning": "Đúng giờ; đúng giờ; đúng tiến độ",
    "example": ""
  },
  {
    "id": "w_hsk4_585",
    "hanzi": "仔细",
    "pinyin": "zǐ xì",
    "meaning": "Cẩn thận; chu đáo; thận trọng",
    "example": ""
  },
  {
    "id": "w_hsk4_586",
    "hanzi": "自然",
    "pinyin": "zì rán",
    "meaning": "Thiên nhiên; tự nhiên; một cách tự nhiên",
    "example": ""
  },
  {
    "id": "w_hsk4_587",
    "hanzi": "总结",
    "pinyin": "zǒng jié",
    "meaning": "Tóm lại; để kết luận; tóm tắt",
    "example": ""
  },
  {
    "id": "w_hsk4_588",
    "hanzi": "租",
    "pinyin": "zū",
    "meaning": "Thuê; cho thuê; thuê tàu",
    "example": ""
  },
  {
    "id": "w_hsk4_589",
    "hanzi": "组成",
    "pinyin": "zǔ chéng",
    "meaning": "Hình thành; trang điểm; cấu thành",
    "example": ""
  },
  {
    "id": "w_hsk4_590",
    "hanzi": "组织",
    "pinyin": "zǔ zhī",
    "meaning": "Tổ chức; tổ chức; hệ thống có tổ chức",
    "example": ""
  },
  {
    "id": "w_hsk4_591",
    "hanzi": "嘴",
    "pinyin": "zuǐ",
    "meaning": "Miệng; mỏ; vòi phun",
    "example": ""
  },
  {
    "id": "w_hsk4_592",
    "hanzi": "最好",
    "pinyin": "zuì hǎo",
    "meaning": "Tốt nhất; (bạn) tốt hơn (hãy làm những gì chúng tôi đề nghị)",
    "example": ""
  },
  {
    "id": "w_hsk4_593",
    "hanzi": "最后",
    "pinyin": "zuì hòu",
    "meaning": "Cuối cùng; cuối cùng; cuối cùng",
    "example": ""
  },
  {
    "id": "w_hsk4_594",
    "hanzi": "尊重",
    "pinyin": "zūn zhòng",
    "meaning": "Quý trọng; tôn trọng; để tôn vinh",
    "example": ""
  },
  {
    "id": "w_hsk4_595",
    "hanzi": "做生意",
    "pinyin": "zuò shēng yì",
    "meaning": "Để kinh doanh",
    "example": ""
  },
  {
    "id": "w_hsk4_596",
    "hanzi": "座",
    "pinyin": "zuò",
    "meaning": "Ghế; căn cứ; đứng",
    "example": ""
  },
  {
    "id": "w_hsk4_597",
    "hanzi": "座位",
    "pinyin": "zuò wèi",
    "meaning": "Chỗ ngồi",
    "example": ""
  },
  {
    "id": "w_hsk4_598",
    "hanzi": "作者",
    "pinyin": "zuò zhě",
    "meaning": "Tác giả; nhà văn",
    "example": ""
  }
];
  const DEFAULT_SAMPLE_WORDS = [...DEFAULT_HSK1_WORDS, ...DEFAULT_HSK2_WORDS, ...DEFAULT_HSK3_WORDS, ...DEFAULT_HSK4_WORDS];

  const DEFAULT_INITIAL_STATE = {
    version: '4.0',
    vocabularySets: [
      {
        id: 'set_hsk1',
        title: 'HSK 1 - Từ vựng Căn bản Sơ cấp (150 từ)',
        description: 'Trọn bộ từ vựng chuẩn HSK 1 với đầy đủ Chữ Hán, Pinyin chuẩn thanh điệu và Nghĩa tiếng Việt.',
        createdAt: 1700000000001,
        updatedAt: 1700000000001,
        words: DEFAULT_HSK1_WORDS
      },
      {
        id: 'set_hsk2',
        title: 'HSK 2 - Giao tiếp Hàng ngày Mở rộng (147 từ)',
        description: 'Trọn bộ từ vựng chuẩn HSK 2: Hoạt động thường nhật, thời tiết, sức khỏe, mua sắm, sở thích và du lịch.',
        createdAt: 1700000000002,
        updatedAt: 1700000000002,
        words: DEFAULT_HSK2_WORDS
      },
      {
        id: 'set_hsk3',
        title: 'HSK 3 - Giao tiếp Đời sống Trung cấp (298 từ)',
        description: 'Trọn bộ từ vựng chuẩn HSK 3: Công sở, cảm xúc, học tập, môi trường, đời sống xã hội nâng cao.',
        createdAt: 1700000000003,
        updatedAt: 1700000000003,
        words: DEFAULT_HSK3_WORDS
      },
      {
        id: 'set_hsk4',
        title: 'HSK 4 - Giao tiếp Nâng cao & Học thuật (598 từ)',
        description: 'Trọn bộ từ vựng chuẩn HSK 4: Kinh tế, văn hóa, giao tiếp chuyên sâu, từ vựng học thuật và thành ngữ thông dụng.',
        createdAt: 1700000000004,
        updatedAt: 1700000000004,
        words: DEFAULT_HSK4_WORDS
      },
      {
        id: 'set_default_01',
        title: 'Trọn bộ Từ vựng HSK 1 - HSK 4 Toàn diện (1193 từ)',
        description: 'Toàn bộ 1193 từ vựng cốt lõi từ cấp độ HSK 1 đến HSK 4 chuẩn quốc tế.',
        createdAt: 1700000000005,
        updatedAt: 1700000000005,
        words: DEFAULT_SAMPLE_WORDS
      }
    ],
    students: [
      {
        id: 'stu_01',
        name: 'Nguyễn Văn An',
        code: 'HS01',
        avatarColor: 'indigo',
        createdAt: Date.now(),
        wordStats: {}, // { [wordId]: stat }
        studyHistory: []
      },
      {
        id: 'stu_02',
        name: 'Trần Thị Mai',
        code: 'HS02',
        avatarColor: 'rose',
        createdAt: Date.now(),
        wordStats: {},
        studyHistory: []
      }
    ],
    currentStudentId: 'stu_01',
    currentSetId: 'set_default_01',
    currentRole: 'none',         // 'none' = Màn hình chọn vai trò / đăng nhập, 'student' = Học sinh, 'admin' = Giáo viên/Admin
    isTeacherLoggedIn: false,    // Trạng thái đã xác thực giáo viên trong phiên
    teacherPin: '1234',          // Mã PIN bảo vệ khu vực giáo viên (mặc định: 1234)
    requirePinForTeacher: false, // Yêu cầu mã PIN khi vào khu vực giáo viên
    settings: {
      questionCount: 0,          // 0 = Toàn bộ từ trong bộ
      isStrictTone: true,        // Chấm nghiêm ngặt dấu thanh điệu
      allowRetryCount: 1,        // Cho phép thử lại 1 lần nếu sai
      liveToneConvert: true,     // Tự động chuyển số thành dấu thanh khi gõ (lao3 -> lǎo)
      autoSpeak: true,           // Tự động phát âm khi hiển thị câu hỏi / từ vựng
      speechRate: 1.0,           // Tốc độ phát âm (1.0 = chuẩn, 0.75 = chậm)
      timeLimitSec: 0,           // 0 = Không giới hạn thời gian làm bài
      randomOrder: true          // Trộn ngẫu nhiên câu hỏi
    }
  };

  let dbState = null;

  /**
   * Khởi tạo và nạp dữ liệu từ LocalStorage
   */
  function loadDatabase() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        dbState = JSON.parse(raw);
        // Đảm bảo các thuộc tính mặc định không bị thiếu
        if (!dbState.settings) dbState.settings = { ...DEFAULT_INITIAL_STATE.settings };
        if (!dbState.students || dbState.students.length === 0) {
          dbState.students = [...DEFAULT_INITIAL_STATE.students];
          dbState.currentStudentId = 'stu_01';
        }
        if (!dbState.vocabularySets || dbState.vocabularySets.length === 0) {
          dbState.vocabularySets = JSON.parse(JSON.stringify(DEFAULT_INITIAL_STATE.vocabularySets));
          dbState.currentSetId = dbState.vocabularySets[0].id;
        } else {
          // Tự động đồng bộ các bộ chuẩn HSK 1, HSK 2, HSK 3 vào CSDL hiện có
          DEFAULT_INITIAL_STATE.vocabularySets.forEach(defSet => {
            const existingIdx = dbState.vocabularySets.findIndex(s => s.id === defSet.id);
            if (existingIdx === -1) {
              dbState.vocabularySets.push(JSON.parse(JSON.stringify(defSet)));
            } else if (dbState.vocabularySets[existingIdx].words.length < defSet.words.length) {
              // Cập nhật bộ từ nếu bản hiện tại có ít từ hơn bản mới
              dbState.vocabularySets[existingIdx].words = JSON.parse(JSON.stringify(defSet.words));
              dbState.vocabularySets[existingIdx].title = defSet.title;
              dbState.vocabularySets[existingIdx].description = defSet.description;
            }
          });
        }
      } else {
        dbState = JSON.parse(JSON.stringify(DEFAULT_INITIAL_STATE));
        saveDatabase();
      }
    } catch (e) {
      console.error('Lỗi khi đọc LocalStorage, khởi tạo dữ liệu mặc định:', e);
      dbState = JSON.parse(JSON.stringify(DEFAULT_INITIAL_STATE));
    }
    return dbState;
  }

  /**
   * Lưu dữ liệu vào LocalStorage
   */
  function saveDatabase() {
    try {
      if (dbState) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(dbState));
      }
    } catch (e) {
      console.error('Lỗi khi lưu vào LocalStorage:', e);
      alert('Không thể lưu dữ liệu! Bộ nhớ trình duyệt có thể đã đầy.');
    }
  }

  /**
   * Lấy toàn bộ trạng thái CSDL
   */
  function getState() {
    if (!dbState) loadDatabase();
    return dbState;
  }

  // ==========================================
  // QUẢN LÝ BỘ TỪ VỰNG (VOCABULARY SETS)
  // ==========================================

  function getVocabularySets() {
    return getState().vocabularySets;
  }

  function getVocabularySetById(setId) {
    const sets = getVocabularySets();
    return sets.find(s => s.id === setId) || sets[0] || null;
  }

  function createVocabularySet(title, description = '', words = []) {
    const newSet = {
      id: 'set_' + Date.now(),
      title: title.trim() || 'Bộ từ vựng mới',
      description: description.trim(),
      createdAt: Date.now(),
      updatedAt: Date.now(),
      words: words
    };
    getState().vocabularySets.push(newSet);
    saveDatabase();
    return newSet;
  }

  function updateVocabularySet(setId, title, description) {
    const target = getVocabularySetById(setId);
    if (target) {
      target.title = title.trim();
      target.description = description.trim();
      target.updatedAt = Date.now();
      saveDatabase();
    }
    return target;
  }

  function deleteVocabularySet(setId) {
    const state = getState();
    if (state.vocabularySets.length <= 1) {
      alert('Không thể xóa bộ từ vựng duy nhất còn lại!');
      return false;
    }
    state.vocabularySets = state.vocabularySets.filter(s => s.id !== setId);
    if (state.currentSetId === setId) {
      state.currentSetId = state.vocabularySets[0].id;
    }
    saveDatabase();
    return true;
  }

  function addWordToSet(setId, hanzi, pinyin, meaning, example = '') {
    const setObj = getVocabularySetById(setId);
    if (!setObj) return null;

    const newWord = {
      id: 'w_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      hanzi: hanzi.trim(),
      pinyin: pinyin.trim(),
      meaning: meaning.trim(),
      example: example.trim()
    };

    setObj.words.push(newWord);
    setObj.updatedAt = Date.now();
    saveDatabase();
    return newWord;
  }

  function updateWordInSet(setId, wordId, hanzi, pinyin, meaning, example = '') {
    const setObj = getVocabularySetById(setId);
    if (!setObj) return null;

    const word = setObj.words.find(w => w.id === wordId);
    if (word) {
      word.hanzi = hanzi.trim();
      word.pinyin = pinyin.trim();
      word.meaning = meaning.trim();
      word.example = example.trim();
      setObj.updatedAt = Date.now();
      saveDatabase();
    }
    return word;
  }

  function deleteWordFromSet(setId, wordId) {
    const setObj = getVocabularySetById(setId);
    if (!setObj) return false;

    setObj.words = setObj.words.filter(w => w.id !== wordId);
    setObj.updatedAt = Date.now();
    saveDatabase();
    return true;
  }

  function batchAddWordsToSet(setId, wordsList) {
    const setObj = getVocabularySetById(setId);
    if (!setObj || !Array.isArray(wordsList)) return 0;

    let addedCount = 0;
    wordsList.forEach(item => {
      if (item.hanzi && item.pinyin && item.meaning) {
        setObj.words.push({
          id: 'w_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
          hanzi: item.hanzi.trim(),
          pinyin: item.pinyin.trim(),
          meaning: item.meaning.trim(),
          example: (item.example || '').trim()
        });
        addedCount++;
      }
    });

    setObj.updatedAt = Date.now();
    saveDatabase();
    return addedCount;
  }

  // ==========================================
  // QUẢN LÝ HỌC SINH (STUDENTS)
  // ==========================================

  function getStudents() {
    return getState().students;
  }

  function getCurrentStudent() {
    const state = getState();
    let stu = state.students.find(s => s.id === state.currentStudentId);
    if (!stu && state.students.length > 0) {
      stu = state.students[0];
      state.currentStudentId = stu.id;
      saveDatabase();
    }
    return stu;
  }

  function setCurrentStudent(studentId) {
    const state = getState();
    const found = state.students.find(s => s.id === studentId);
    if (found) {
      state.currentStudentId = studentId;
      saveDatabase();
    }
  }

  function createStudent(name, code = '') {
    const colors = ['indigo', 'rose', 'emerald', 'amber', 'purple', 'sky', 'teal'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const newStudent = {
      id: 'stu_' + Date.now(),
      name: name.trim(),
      code: code.trim() || ('HS' + (getState().students.length + 1).toString().padStart(2, '0')),
      avatarColor: randomColor,
      createdAt: Date.now(),
      wordStats: {},
      studyHistory: []
    };

    getState().students.push(newStudent);
    saveDatabase();
    return newStudent;
  }

  function deleteStudent(studentId) {
    const state = getState();
    if (state.students.length <= 1) {
      alert('Không thể xóa học sinh duy nhất!');
      return false;
    }
    state.students = state.students.filter(s => s.id !== studentId);
    if (state.currentStudentId === studentId) {
      state.currentStudentId = state.students[0].id;
    }
    saveDatabase();
    return true;
  }

  /**
   * Lưu kết quả một phiên kiểm tra vào lịch sử học sinh
   */
  function saveQuizHistory(studentId, historyRecord) {
    const state = getState();
    const student = state.students.find(s => s.id === studentId);
    if (!student) return;

    if (!student.studyHistory) student.studyHistory = [];
    student.studyHistory.unshift({
      id: 'hist_' + Date.now(),
      timestamp: Date.now(),
      ...historyRecord
    });

    // Giới hạn tối đa 50 bài gần nhất
    if (student.studyHistory.length > 50) {
      student.studyHistory = student.studyHistory.slice(0, 50);
    }

    saveDatabase();
  }

  /**
   * Cập nhật trạng thái SRS của từ cho học sinh
   */
  function updateStudentWordStat(studentId, wordId, updatedStat) {
    const state = getState();
    const student = state.students.find(s => s.id === studentId);
    if (!student) return;

    if (!student.wordStats) student.wordStats = {};
    student.wordStats[wordId] = updatedStat;
    saveDatabase();
  }

  // ==========================================
  // CÀI ĐẶT HỆ THỐNG (SETTINGS)
  // ==========================================

  function getSettings() {
    return getState().settings;
  }

  function updateSettings(newSettings) {
    const state = getState();
    state.settings = { ...state.settings, ...newSettings };
    saveDatabase();
    return state.settings;
  }

  // ==========================================
  // XỬ LÝ & NHẬP XUẤT EXCEL (.XLSX, .XLS, .CSV) THỰC THỤ
  // ==========================================

  /**
   * Tự động nhận diện các cột Chữ Hán, Pinyin, Nghĩa, Ví dụ từ ma trận dữ liệu Excel/CSV
   * Hỗ trợ quét tìm hàng tiêu đề thông minh ở các hàng 0-6, bỏ qua tiêu đề lớn hoặc hàng trống.
   * @param {Array<Array<any>>} rawRows Ma trận các hàng và cột từ file Excel
   * @returns {{ words: Array, headers: Array, detectedCols: object, rawRows: Array, numCols: number }}
   */
  function extractWordsFromRows(rawRows) {
    if (!rawRows || !Array.isArray(rawRows) || rawRows.length === 0) {
      return { words: [], headers: [], detectedCols: { hanziCol: 0, pinyinCol: 1, meaningCol: 2, exampleCol: -1 }, rawRows: [], numCols: 4 };
    }

    // 1. Lọc bỏ các hàng hoàn toàn rỗng
    const validRows = rawRows.filter(row => 
      Array.isArray(row) && row.some(cell => cell !== null && cell !== undefined && String(cell).trim().length > 0)
    );

    if (validRows.length === 0) {
      return { words: [], headers: [], detectedCols: { hanziCol: 0, pinyinCol: 1, meaningCol: 2, exampleCol: -1 }, rawRows: [], numCols: 4 };
    }

    const numCols = Math.max(...validRows.map(r => (Array.isArray(r) ? r.length : 0)), 4);

    let isHeader = false;
    let headerRowIndex = -1;
    let hanziCol = -1;
    let pinyinCol = -1;
    let meaningCol = -1;
    let exampleCol = -1;

    // 2. Quét từ hàng 0 đến hàng 6 để tìm hàng tiêu đề thực sự
    const maxScanHeaders = Math.min(validRows.length, 7);
    for (let r = 0; r < maxScanHeaders; r++) {
      const row = validRows[r];
      let matches = 0;
      let tempHanzi = -1, tempPinyin = -1, tempMeaning = -1, tempExample = -1;

      row.forEach((cell, idx) => {
        const text = String(cell || '').trim().toLowerCase();
        if (!text) return;

        if (/^(chữ\s*hán|hán\s*tự|hanzi|tiếng\s*trung|chinese|character|từ\s*vựng|từ\s*mới|mặt\s*chữ|word|simplified|characters)$/i.test(text) ||
            /(chữ\s*hán|hán\s*tự|hanzi|tiếng\s*trung)/i.test(text)) {
          tempHanzi = idx;
          matches++;
        } else if (/^(pinyin|phiên\s*âm|bính\s*âm|cách\s*đọc|phát\s*âm|pronunciation)$/i.test(text) ||
                   /(pinyin|phiên\s*âm|bính\s*âm)/i.test(text)) {
          tempPinyin = idx;
          matches++;
        } else if (/^(nghĩa|tiếng\s*việt|dịch\s*nghĩa|ý\s*nghĩa|giải\s*thích|meaning|vietnamese|dịch|definition|translation)$/i.test(text) ||
                   /(nghĩa|tiếng\s*việt|dịch)/i.test(text)) {
          tempMeaning = idx;
          matches++;
        } else if (/^(ví\s*dụ|câu\s*ví\s*dụ|minh\s*họa|example|sentence|đặt\s*câu|ghi\s*chú|note)$/i.test(text) ||
                   /(ví\s*dụ|example)/i.test(text)) {
          tempExample = idx;
        }
      });

      // Nếu hàng này chứa ít nhất 2 cột khớp tiêu đề (ví dụ Chữ Hán + Pinyin hoặc Pinyin + Nghĩa)
      if (matches >= 2 || (matches >= 1 && (tempHanzi !== -1 || tempPinyin !== -1))) {
        headerRowIndex = r;
        isHeader = true;
        hanziCol = tempHanzi;
        pinyinCol = tempPinyin;
        meaningCol = tempMeaning;
        exampleCol = tempExample;
        break;
      }
    }

    const dataStartRow = isHeader ? (headerRowIndex + 1) : 0;
    const headers = isHeader ? validRows[headerRowIndex].map(c => String(c || '').trim()) : [];

    // 3. Nếu chưa nhận diện đủ các cột cốt lõi, dùng thuật toán Chấm điểm Thông minh (Heuristic Scoring)
    if (hanziCol === -1 || pinyinCol === -1 || meaningCol === -1) {
      const sampleRows = validRows.slice(dataStartRow, Math.min(validRows.length, dataStartRow + 20));
      const colScores = [];

      for (let c = 0; c < numCols; c++) {
        let hanziScore = 0;
        let pinyinScore = 0;
        let vietnameseScore = 0;

        sampleRows.forEach(row => {
          const val = String(row[c] || '').trim();
          if (!val) return;

          // Chữ Hán Unicode (4E00 - 9FA5)
          const hanziChars = (val.match(/[\u4e00-\u9fa5]/g) || []).length;
          if (hanziChars > 0) {
            // Nếu ô chỉ có chữ Hán từ 1 đến 8 ký tự -> điểm cực cao
            if (/^[\u4e00-\u9fa5]{1,8}$/.test(val)) {
              hanziScore += 6;
            } else {
              hanziScore += 3;
            }
          }

          // Pinyin: kiểm tra nguyên âm mang dấu thanh hoặc số thanh 1-5 hoặc cụm pinyin
          if (/[āáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜ]/i.test(val) || /[a-z]+[1-5]/i.test(val) || /^[a-zA-Z\s:'’]+$/.test(val)) {
            if (/[āáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜ]/i.test(val) || /[a-z]+[1-5]/i.test(val)) {
              pinyinScore += 6;
            } else if (!/[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i.test(val) && val.length < 30) {
              pinyinScore += 2;
            }
          }

          // Tiếng Việt (có dấu tiếng Việt)
          if (/[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i.test(val)) {
            vietnameseScore += 5;
          } else if (val.length > 1 && !/[\u4e00-\u9fa5]/.test(val) && !/[āáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜ]/.test(val)) {
            vietnameseScore += 1;
          }
        });

        colScores.push({ colIndex: c, hanziScore, pinyinScore, vietnameseScore });
      }

      // Chọn cột có điểm cao nhất
      if (hanziCol === -1) {
        const bestHanzi = [...colScores].sort((a, b) => b.hanziScore - a.hanziScore)[0];
        if (bestHanzi && bestHanzi.hanziScore > 0) hanziCol = bestHanzi.colIndex;
      }
      if (pinyinCol === -1) {
        const bestPinyin = [...colScores].filter(c => c.colIndex !== hanziCol).sort((a, b) => b.pinyinScore - a.pinyinScore)[0];
        if (bestPinyin && bestPinyin.pinyinScore > 0) pinyinCol = bestPinyin.colIndex;
      }
      if (meaningCol === -1) {
        const bestMeaning = [...colScores].filter(c => c.colIndex !== hanziCol && c.colIndex !== pinyinCol).sort((a, b) => b.vietnameseScore - a.vietnameseScore)[0];
        if (bestMeaning && bestMeaning.vietnameseScore > 0) meaningCol = bestMeaning.colIndex;
      }

      // Fallback mặc định an toàn: Cột 0, Cột 1, Cột 2
      if (hanziCol === -1) hanziCol = 0;
      if (pinyinCol === -1) pinyinCol = (hanziCol === 0 ? 1 : 0);
      if (meaningCol === -1) {
        meaningCol = [0, 1, 2, 3].find(idx => idx !== hanziCol && idx !== pinyinCol) || 2;
      }
      if (exampleCol === -1) {
        exampleCol = [0, 1, 2, 3, 4].find(idx => idx !== hanziCol && idx !== pinyinCol && idx !== meaningCol) || -1;
      }
    }

    // 4. Trích xuất danh sách từ vựng chuẩn
    const words = [];
    for (let i = dataStartRow; i < validRows.length; i++) {
      const row = validRows[i];
      const hanzi = String(row[hanziCol] || '').trim();
      let pinyin = String(row[pinyinCol] || '').trim();
      const meaning = String(row[meaningCol] || '').trim();
      const example = exampleCol !== -1 ? String(row[exampleCol] || '').trim() : '';

      // Tự động bỏ qua nếu dòng này trùng lặp với tiêu đề cột
      if (/^(chữ\s*hán|hanzi|pinyin|nghĩa|stt)$/i.test(hanzi)) continue;

      // Tự động chuyển đổi số thanh điệu thành dấu chuẩn (ví dụ lao3shi1 -> lǎoshī)
      if (root.PinyinUtils && /[1-5]/.test(pinyin)) {
        pinyin = root.PinyinUtils.numberedToAccented(pinyin);
      }

      if (hanzi && (pinyin || meaning)) {
        words.push({
          hanzi,
          pinyin: pinyin || hanzi,
          meaning: meaning || 'Chưa có nghĩa',
          example
        });
      }
    }

    return {
      words,
      headers,
      detectedCols: { hanziCol, pinyinCol, meaningCol, exampleCol },
      rawRows: validRows,
      numCols
    };
  }

  /**
   * Đọc và phân tích mảng nhị phân từ file Excel (.xlsx / .xls / .xlsm / .xlsb)
   * Quét toàn bộ các trang tính (Sheets) và tự động chọn Sheet có nhiều chữ Hán nhất.
   * @param {ArrayBuffer} arrayBuffer 
   */
  function parseExcelArrayBuffer(arrayBuffer) {
    if (typeof XLSX === 'undefined') {
      throw new Error('Thư viện SheetJS (XLSX) chưa được nạp. Vui lòng kiểm tra file js/xlsx.full.min.js.');
    }

    const workbook = XLSX.read(arrayBuffer, { type: 'array' });
    if (!workbook.SheetNames || workbook.SheetNames.length === 0) {
      throw new Error('File Excel không có trang tính (Sheet) nào.');
    }

    const sheetNames = workbook.SheetNames;
    const allSheetsData = {};
    let bestSheetName = sheetNames[0];
    let maxHanziCount = -1;

    // Quét qua từng Sheet để tìm Sheet chứa dữ liệu từ vựng nhiều nhất
    sheetNames.forEach(sName => {
      const sheet = workbook.Sheets[sName];
      if (!sheet) return;
      const rawRows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '' });
      allSheetsData[sName] = rawRows;

      // Đếm số ký tự chữ Hán trong sheet này
      let hanziCount = 0;
      rawRows.forEach(row => {
        if (Array.isArray(row)) {
          row.forEach(cell => {
            const str = String(cell || '');
            const match = str.match(/[\u4e00-\u9fa5]/g);
            if (match) hanziCount += match.length;
          });
        }
      });

      if (hanziCount > maxHanziCount) {
        maxHanziCount = hanziCount;
        bestSheetName = sName;
      }
    });

    const activeRawRows = allSheetsData[bestSheetName] || [];
    const result = extractWordsFromRows(activeRawRows);
    result.sheetNames = sheetNames;
    result.activeSheetName = bestSheetName;
    result.allSheetsData = allSheetsData;

    return result;
  }

  /**
   * Xuất bộ từ vựng ra file Excel (.xlsx) chuẩn Microsoft Office
   * @param {string} setId 
   */
  function exportSetToXLSX(setId) {
    const setObj = getVocabularySetById(setId);
    if (!setObj) return;

    if (typeof XLSX === 'undefined') {
      // Fallback về CSV nếu chưa có SheetJS
      exportSetToCSV(setId);
      return;
    }

    // Tạo mảng dữ liệu với tiêu đề
    const data = [
      ['Chữ Hán', 'Pinyin', 'Nghĩa tiếng Việt', 'Ví dụ minh họa']
    ];

    setObj.words.forEach(w => {
      data.push([
        w.hanzi || '',
        w.pinyin || '',
        w.meaning || '',
        w.example || ''
      ]);
    });

    const worksheet = XLSX.utils.aoa_to_sheet(data);

    // Đặt độ rộng các cột cho đẹp
    worksheet['!cols'] = [
      { wch: 15 }, // Chữ Hán
      { wch: 20 }, // Pinyin
      { wch: 30 }, // Nghĩa
      { wch: 45 }  // Ví dụ
    ];

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Từ vựng tiếng Trung');

    const cleanTitle = setObj.title.replace(/[^a-zA-Z0-9_\u00C0-\u024F\u1E00-\u1EFF]/g, '_');
    XLSX.writeFile(workbook, `${cleanTitle}.xlsx`);
  }

  // ==========================================
  // NHẬP DỮ LIỆU TỪ GOOGLE DRIVE / GOOGLE SHEETS
  // ==========================================

  /**
   * Trích xuất Google Spreadsheet ID hoặc File ID từ link Google Drive / Google Sheets
   * @param {string} url 
   * @returns {{ type: string, id: string } | null}
   */
  function extractGoogleId(url) {
    if (!url) return null;
    url = url.trim();

    // 1. Dạng Google Sheets: https://docs.google.com/spreadsheets/d/{ID}/edit...
    const sheetMatch = url.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
    if (sheetMatch && sheetMatch[1]) {
      return { type: 'sheet', id: sheetMatch[1] };
    }

    // 2. Dạng Google Drive File: https://drive.google.com/file/d/{ID}/view...
    const driveFileMatch = url.match(/\/file\/d\/([a-zA-Z0-9-_]+)/);
    if (driveFileMatch && driveFileMatch[1]) {
      return { type: 'drive_file', id: driveFileMatch[1] };
    }

    // 3. Dạng query param: ?id={ID} hoặc &id={ID}
    const paramMatch = url.match(/[?&]id=([a-zA-Z0-9-_]+)/);
    if (paramMatch && paramMatch[1]) {
      return { type: 'drive_file', id: paramMatch[1] };
    }

    // 4. Nếu người dùng chỉ dán mỗi chuỗi ID
    if (/^[a-zA-Z0-9-_]{20,}$/.test(url)) {
      return { type: 'sheet', id: url };
    }

    return null;
  }

  /**
   * Tải dữ liệu trực tiếp từ Google Sheets công khai
   * @param {string} url Đường link Google Sheets hoặc Google Drive
   */
  async function fetchGoogleSheetData(url) {
    const extracted = extractGoogleId(url);
    if (!extracted) {
      throw new Error('Đường link Google Drive / Google Sheets không đúng định dạng. Vui lòng kiểm tra lại đường link!');
    }

    // Endpoint Google Visualization API (xuất CSV với header CORS cho phép gọi từ mọi trình duyệt)
    const gvizUrl = `https://docs.google.com/spreadsheets/d/${extracted.id}/gviz/tq?tqx=out:csv`;
    const exportUrl = `https://docs.google.com/spreadsheets/d/${extracted.id}/export?format=csv`;

    let csvText = null;

    try {
      const resp = await fetch(gvizUrl);
      if (resp.ok) {
        csvText = await resp.text();
      } else {
        throw new Error(`HTTP ${resp.status}`);
      }
    } catch (e1) {
      try {
        const resp2 = await fetch(exportUrl);
        if (resp2.ok) {
          csvText = await resp2.text();
        } else {
          throw new Error(`HTTP ${resp2.status}`);
        }
      } catch (e2) {
        // Fallback thất bại
      }
    }

    if (!csvText) {
      if (typeof window !== 'undefined' && window.location && window.location.protocol === 'file:') {
        throw new Error('Bạn đang mở phần mềm trực tiếp từ máy tính (giao thức file://), nên trình duyệt chặn kết nối trực tiếp đến Google.\n\n👉 Cách xử lý siêu nhanh (1 giây):\n1. Mở trang Google Sheets của Thầy/Cô, bấm Ctrl + A (chọn tất cả) rồi Ctrl + C (sao chép).\n2. Sang phần mềm bấm nút "📋 Dán nhanh từ bộ nhớ tạm (Clipboard)" là xong ngay lập tức!');
      }
      throw new Error('Không thể tải dữ liệu tự động. Vui lòng đảm bảo bảng tính Google Sheets đã được chia sẻ ở chế độ: "Bất kỳ ai có đường liên kết đều có thể xem" (Anyone with the link can view).\n\n💡 Mẹo nhanh nhất: Thầy/Cô có thể bấm Ctrl+A rồi Ctrl+C trên Google Sheets, sau đó bấm nút "Dán nhanh từ Clipboard" vào đây!');
    }

    // Tách các dòng CSV
    const lines = csvText.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);
    const rawRows = lines.map(line => {
      const re = /(?:,|\n|^)("(?:(?:"")*[^"]*)*"|[^",\n]*|(?:\n|$))/g;
      let match;
      let cols = [];
      while ((match = re.exec(line)) !== null && match.index < line.length) {
        let val = match[1] || '';
        if (val.startsWith('"') && val.endsWith('"')) {
          val = val.substring(1, val.length - 1).replace(/""/g, '"');
        }
        cols.push(val.trim());
      }
      return cols;
    });

    const result = extractWordsFromRows(rawRows);
    if (!result.words || result.words.length === 0) {
      throw new Error('Đã tải được Google Sheets nhưng không nhận diện được từ vựng hợp lệ. Hãy kiểm tra các cột Chữ Hán, Pinyin và Nghĩa.');
    }

    return result;
  }

  /**
   * Sao lưu toàn bộ dữ liệu ra file JSON tải về máy
   */
  function exportDatabaseJSON() {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(getState(), null, 2));
    const downloadAnchor = document.createElement('a');
    const filename = `Chinese_Vocab_Master_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', filename);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  }

  /**
   * Khôi phục CSDL từ file JSON
   */
  function restoreDatabaseJSON(jsonString) {
    try {
      const parsed = JSON.parse(jsonString);
      if (!parsed.vocabularySets || !Array.isArray(parsed.vocabularySets)) {
        throw new Error('Định dạng file sao lưu không hợp lệ.');
      }
      dbState = parsed;
      saveDatabase();
      return true;
    } catch (e) {
      console.error('Lỗi khôi phục sao lưu:', e);
      alert('File sao lưu không hợp lệ hoặc bị lỗi: ' + e.message);
      return false;
    }
  }

  /**
   * Xuất danh sách từ vựng của bộ ra file CSV (chuẩn UTF-8 with BOM mở trực tiếp bằng Excel)
   */
  function exportSetToCSV(setId) {
    const setObj = getVocabularySetById(setId);
    if (!setObj) return;

    // Header UTF-8 BOM
    const BOM = '\uFEFF';
    let csvContent = BOM + 'Chữ Hán,Pinyin,Nghĩa tiếng Việt,Ví dụ minh họa\r\n';

    setObj.words.forEach(w => {
      const hanzi = `"${(w.hanzi || '').replace(/"/g, '""')}"`;
      const pinyin = `"${(w.pinyin || '').replace(/"/g, '""')}"`;
      const meaning = `"${(w.meaning || '').replace(/"/g, '""')}"`;
      const example = `"${(w.example || '').replace(/"/g, '""')}"`;
      csvContent += `${hanzi},${pinyin},${meaning},${example}\r\n`;
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `${setObj.title.replace(/[^a-zA-Z0-9_\u00C0-\u024F\u1E00-\u1EFF]/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  /**
   * Phân tích văn bản CSV hoặc Excel copy-paste thành danh sách từ vựng
   * @param {string} text 
   * @returns {Array<{hanzi: string, pinyin: string, meaning: string, example: string}>}
   */
  function parseCSVText(text) {
    if (!text) return [];

    // Bỏ ký tự BOM nếu có
    if (text.charCodeAt(0) === 0xFEFF) {
      text = text.substr(1);
    }

    const lines = text.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);
    if (lines.length === 0) return [];

    let results = [];
    let isFirstLineHeader = false;

    // Nhận diện dấu phân cách: tab, comma, hoặc semicolon
    const sampleLine = lines[0];
    let delimiter = ',';
    if (sampleLine.includes('\t')) delimiter = '\t';
    else if (sampleLine.includes(';') && !sampleLine.includes(',')) delimiter = ';';

    // Kiểm tra dòng đầu có phải tiêu đề cột không
    const firstLower = sampleLine.toLowerCase();
    if (firstLower.includes('chữ hán') || firstLower.includes('hanzi') || firstLower.includes('pinyin') || firstLower.includes('nghĩa')) {
      isFirstLineHeader = true;
    }

    const startIndex = isFirstLineHeader ? 1 : 0;

    for (let i = startIndex; i < lines.length; i++) {
      const line = lines[i];
      let cols = [];

      // Xử lý tách cột có dấu ngoặc kép hoặc phân cách
      if (delimiter === ',') {
        // Regex phân tách CSV tiêu chuẩn
        const re = /(?:,|\n|^)("(?:(?:"")*[^"]*)*"|[^",\n]*|(?:\n|$))/g;
        let match;
        while ((match = re.exec(line)) !== null && match.index < line.length) {
          let val = match[1] || '';
          if (val.startsWith('"') && val.endsWith('"')) {
            val = val.substring(1, val.length - 1).replace(/""/g, '"');
          }
          cols.push(val.trim());
        }
      } else {
        cols = line.split(delimiter).map(c => c.trim().replace(/^"|"$/g, ''));
      }

      if (cols.length >= 3) {
        const hanzi = cols[0];
        let pinyin = cols[1];
        const meaning = cols[2];
        const example = cols[3] || '';

        // Tự động chuyển đổi nếu giáo viên nhập Pinyin dạng số thanh (lao3shi1)
        if (root.PinyinUtils && /[1-5]/.test(pinyin)) {
          pinyin = root.PinyinUtils.numberedToAccented(pinyin);
        }

        if (hanzi && pinyin && meaning) {
          results.push({ hanzi, pinyin, meaning, example });
        }
      }
    }

    return results;
  }

  // ==========================================
  // CHIA SẺ BỘ TỪ VỰNG QUA URL / LINK & MÃ PIN
  // ==========================================

  function utf8ToBase64(str) {
    return window.btoa(encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, function (match, p1) {
      return String.fromCharCode('0x' + p1);
    }));
  }

  function base64ToUtf8(str) {
    return decodeURIComponent(Array.prototype.map.call(window.atob(str), function (c) {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
  }

  /**
   * Đóng gói bộ từ vựng thành chuỗi mã hóa để nhúng vào URL link chia sẻ
   */
  function exportSetToShareableCode(setId) {
    const setObj = getVocabularySetById(setId);
    if (!setObj) return null;

    const payload = {
      t: setObj.title,
      d: setObj.description || '',
      w: setObj.words.map(w => [w.hanzi, w.pinyin, w.meaning, w.example || ''])
    };

    try {
      const jsonStr = JSON.stringify(payload);
      return utf8ToBase64(jsonStr);
    } catch (e) {
      console.error('Lỗi mã hóa dữ liệu chia sẻ:', e);
      return null;
    }
  }

  /**
   * Giải mã và thêm bộ từ vựng được chia sẻ từ link vào hệ thống
   */
  function importSetFromShareableCode(codeStr) {
    try {
      const jsonStr = base64ToUtf8(codeStr);
      const payload = JSON.parse(jsonStr);

      if (!payload.t || !Array.isArray(payload.w)) {
        throw new Error('Dữ liệu bộ từ chia sẻ không hợp lệ.');
      }

      // Kiểm tra xem bộ từ này đã có chưa (theo tên)
      const existing = getState().vocabularySets.find(s => s.title === payload.t);
      if (existing) {
        return existing;
      }

      // Tạo bộ từ mới
      const newWords = payload.w.map(arr => ({
        id: 'w_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
        hanzi: arr[0] || '',
        pinyin: arr[1] || '',
        meaning: arr[2] || '',
        example: arr[3] || ''
      }));

      const newSet = createVocabularySet(payload.t, payload.d || 'Bộ từ được chia sẻ từ giáo viên', newWords);
      return newSet;
    } catch (e) {
      console.error('Lỗi giải mã bộ từ:', e);
      return null;
    }
  }

  function getTeacherPin() {
    return getState().teacherPin || '1234';
  }

  function setTeacherPin(pin) {
    getState().teacherPin = String(pin || '').trim();
    getState().pinUpdatedAt = new Date().toISOString();
    saveDatabase();
  }

  function isDefaultPin() {
    return String(getTeacherPin()).trim() === '1234';
  }

  function getPinLastUpdated() {
    return getState().pinUpdatedAt || null;
  }

  function changeTeacherPin(oldPin, newPin, confirmPin) {
    const currentPin = String(getTeacherPin()).trim();
    const enteredOld = String(oldPin || '').trim();
    const enteredNew = String(newPin || '').trim();
    const enteredConfirm = String(confirmPin || '').trim();

    if (!enteredOld) {
      return { success: false, message: 'Vui lòng nhập mật khẩu quản trị hiện tại.' };
    }
    if (enteredOld !== currentPin) {
      return { success: false, message: 'Mật khẩu hiện tại không chính xác! Vui lòng thử lại.' };
    }
    if (!enteredNew) {
      return { success: false, message: 'Vui lòng nhập mật khẩu mới.' };
    }
    if (enteredNew.length < 4) {
      return { success: false, message: 'Mật khẩu mới phải có tối thiểu 4 ký tự để đảm bảo an toàn.' };
    }
    if (enteredNew.length > 32) {
      return { success: false, message: 'Mật khẩu mới không được vượt quá 32 ký tự.' };
    }
    if (enteredNew !== enteredConfirm) {
      return { success: false, message: 'Xác nhận mật khẩu mới không trùng khớp! Vui lòng nhập lại.' };
    }

    getState().teacherPin = enteredNew;
    getState().pinUpdatedAt = new Date().toISOString();
    saveDatabase();
    return { success: true, message: 'Đổi mật khẩu tài khoản Quản trị viên thành công!' };
  }

  function resetTeacherPinToDefault() {
    getState().teacherPin = '1234';
    getState().pinUpdatedAt = new Date().toISOString();
    saveDatabase();
    return { success: true, message: 'Đã khôi phục mã PIN về mặc định (1234) thành công!' };
  }

  function isPinRequired() {
    return !!getState().requirePinForTeacher;
  }

  function setPinRequired(required) {
    getState().requirePinForTeacher = Boolean(required);
    saveDatabase();
  }

  // Quản lý Vai trò Đăng nhập (Role System: 'none' | 'student' | 'admin')
  function getCurrentRole() {
    return getState().currentRole || 'none';
  }

  function setCurrentRole(role) {
    getState().currentRole = role;
    if (role === 'admin') {
      getState().isTeacherLoggedIn = true;
    } else if (role === 'student') {
      getState().isTeacherLoggedIn = false;
    }
    saveDatabase();
  }

  function isTeacherLoggedIn() {
    return Boolean(getState().isTeacherLoggedIn);
  }

  function setTeacherLoggedIn(val) {
    getState().isTeacherLoggedIn = Boolean(val);
    saveDatabase();
  }

  function verifyTeacherPin(pin) {
    const entered = String(pin || '').trim();
    const correct = String(getTeacherPin()).trim();
    return entered === correct;
  }

  function logout() {
    getState().currentRole = 'none';
    getState().isTeacherLoggedIn = false;
    saveDatabase();
  }

  // Khởi chạy nạp dữ liệu ngay khi module load
  loadDatabase();

  return {
    DEFAULT_SAMPLE_WORDS,
    loadDatabase,
    saveDatabase,
    getState,
    // Phân quyền & Vai trò (Role Management)
    getCurrentRole,
    setCurrentRole,
    isTeacherLoggedIn,
    setTeacherLoggedIn,
    verifyTeacherPin,
    logout,
    // Bộ từ
    getVocabularySets,
    getVocabularySetById,
    createVocabularySet,
    updateVocabularySet,
    deleteVocabularySet,
    addWordToSet,
    updateWordInSet,
    deleteWordFromSet,
    batchAddWordsToSet,
    // Chia sẻ & Bảo mật
    exportSetToShareableCode,
    importSetFromShareableCode,
    getTeacherPin,
    setTeacherPin,
    isDefaultPin,
    getPinLastUpdated,
    changeTeacherPin,
    resetTeacherPinToDefault,
    isPinRequired,
    setPinRequired,
    // Học sinh
    getStudents,
    getCurrentStudent,
    setCurrentStudent,
    createStudent,
    deleteStudent,
    saveQuizHistory,
    updateStudentWordStat,
    // Cài đặt
    getSettings,
    updateSettings,
    // Xuất/Nhập & Google Drive
    exportDatabaseJSON,
    restoreDatabaseJSON,
    exportSetToCSV,
    exportSetToXLSX,
    parseExcelArrayBuffer,
    extractWordsFromRows,
    parseCSVText,
    extractGoogleId,
    fetchGoogleSheetData
  };
});
