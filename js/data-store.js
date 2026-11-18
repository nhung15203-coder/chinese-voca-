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

  // BỘ DỮ LIỆU MẪU CHUẨN GỒM 36 TỪ VỰNG TIẾNG TRUNG HSK 1 - HSK 2
    const DEFAULT_HSK1_WORDS = [
  {
    "id": "w_hsk1_001",
    "hanzi": "你",
    "pinyin": "nǐ",
    "meaning": "Bạn, anh, chị (ngôi thứ 2 số ít)",
    "example": "你好，很高兴认识你。(Chào bạn, rất vui được quen biết bạn.)"
  },
  {
    "id": "w_hsk1_002",
    "hanzi": "好",
    "pinyin": "hǎo",
    "meaning": "Tốt, đẹp, khỏe, hay",
    "example": "今天天气很好。(Thời tiết hôm nay rất đẹp.)"
  },
  {
    "id": "w_hsk1_003",
    "hanzi": "您",
    "pinyin": "nín",
    "meaning": "Ngài, ông, bà (kính ngữ của 你)",
    "example": "老师，您好！(Em chào thầy/cô ạ!)"
  },
  {
    "id": "w_hsk1_004",
    "hanzi": "谢谢",
    "pinyin": "xièxie",
    "meaning": "Cảm ơn",
    "example": "谢谢你的帮助。(Cảm ơn sự giúp đỡ của bạn.)"
  },
  {
    "id": "w_hsk1_005",
    "hanzi": "不客气",
    "pinyin": "bú kèqi",
    "meaning": "Không có gì, đừng khách sáo",
    "example": "不用谢，不客气。(Không cần cảm ơn, đừng khách khí.)"
  },
  {
    "id": "w_hsk1_006",
    "hanzi": "再见",
    "pinyin": "zàijiàn",
    "meaning": "Tạm biệt",
    "example": "明天见，再见！(Mai gặp lại, tạm biệt!)"
  },
  {
    "id": "w_hsk1_007",
    "hanzi": "请",
    "pinyin": "qǐng",
    "meaning": "Mời, xin vui lòng",
    "example": "请坐，请喝茶。(Xin mời ngồi, mời uống trà.)"
  },
  {
    "id": "w_hsk1_008",
    "hanzi": "对不起",
    "pinyin": "duìbuqǐ",
    "meaning": "Xin lỗi",
    "example": "对不起，我迟到了。(Xin lỗi, tôi đến muộn rồi.)"
  },
  {
    "id": "w_hsk1_009",
    "hanzi": "没关系",
    "pinyin": "méi guānxi",
    "meaning": "Không có gì, không sao đâu",
    "example": "没关系，别担心。(Không sao đâu, đừng lo lắng.)"
  },
  {
    "id": "w_hsk1_010",
    "hanzi": "是",
    "pinyin": "shì",
    "meaning": "Là, vâng, phải",
    "example": "我是越南人。(Tôi là người Việt Nam.)"
  },
  {
    "id": "w_hsk1_011",
    "hanzi": "不",
    "pinyin": "bù",
    "meaning": "Không, chẳng",
    "example": "我不是老师，我是学生。(Tôi không phải giáo viên, tôi là học sinh.)"
  },
  {
    "id": "w_hsk1_012",
    "hanzi": "我",
    "pinyin": "wǒ",
    "meaning": "Tôi, ta, mình (ngôi thứ nhất)",
    "example": "我喜欢学习汉语。(Tôi thích học tiếng Trung.)"
  },
  {
    "id": "w_hsk1_013",
    "hanzi": "我们",
    "pinyin": "wǒmen",
    "meaning": "Chúng tôi, chúng ta",
    "example": "Chúng tôi đều là bạn tốt。(我们都是好朋友。)"
  },
  {
    "id": "w_hsk1_014",
    "hanzi": "他",
    "pinyin": "tā",
    "meaning": "Anh ấy, ông ấy, cậu ấy",
    "example": "他是我的汉语老师。(Thầy ấy là giáo viên tiếng Trung của tôi.)"
  },
  {
    "id": "w_hsk1_015",
    "hanzi": "她",
    "pinyin": "tā",
    "meaning": "Cô ấy, bà ấy, chị ấy",
    "example": "她非常漂亮。(Cô ấy rất xinh đẹp.)"
  },
  {
    "id": "w_hsk1_016",
    "hanzi": "它",
    "pinyin": "tā",
    "meaning": "Nó (chỉ đồ vật, con vật)",
    "example": "这是小猫，它很可爱。(Đây là con mèo con, nó rất đáng yêu.)"
  },
  {
    "id": "w_hsk1_017",
    "hanzi": "这",
    "pinyin": "zhè",
    "meaning": "Đây, này",
    "example": "这是我的汉语书。(Đây là sách tiếng Trung của tôi.)"
  },
  {
    "id": "w_hsk1_018",
    "hanzi": "那",
    "pinyin": "nà",
    "meaning": "Đó, kia",
    "example": "那是谁的电脑？(Kia là máy tính của ai?)"
  },
  {
    "id": "w_hsk1_019",
    "hanzi": "哪",
    "pinyin": "nǎ",
    "meaning": "Nào, đâu",
    "example": "你想去哪个地方？(Bạn muốn đi nơi nào?)"
  },
  {
    "id": "w_hsk1_020",
    "hanzi": "谁",
    "pinyin": "shéi",
    "meaning": "Ai",
    "example": "谁是你的班长？(Ai là lớp trưởng của bạn?)"
  },
  {
    "id": "w_hsk1_021",
    "hanzi": "什么",
    "pinyin": "shénme",
    "meaning": "Cái gì",
    "example": "你叫什么名字？(Bạn tên là gì?)"
  },
  {
    "id": "w_hsk1_022",
    "hanzi": "多少",
    "pinyin": "duōshao",
    "meaning": "Bao nhiêu",
    "example": "这本书多少钱？(Quyển sách này bao nhiêu tiền?)"
  },
  {
    "id": "w_hsk1_023",
    "hanzi": "几",
    "pinyin": "jǐ",
    "meaning": "Mấy, vài",
    "example": "你家有几口人？(Nhà bạn có mấy người?)"
  },
  {
    "id": "w_hsk1_024",
    "hanzi": "怎么",
    "pinyin": "zěnme",
    "meaning": "Như thế nào, sao, làm sao",
    "example": "这个字怎么读？(Chữ này đọc như thế nào?)"
  },
  {
    "id": "w_hsk1_025",
    "hanzi": "怎么样",
    "pinyin": "zěnmeyàng",
    "meaning": "Thế nào, ra sao",
    "example": "你觉得这本书怎么样？(Bạn thấy cuốn sách này thế nào?)"
  },
  {
    "id": "w_hsk1_026",
    "hanzi": "一",
    "pinyin": "yī",
    "meaning": "Một (1)",
    "example": "我有一个好朋友。(Tôi có một người bạn tốt.)"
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
    "hanzi": "三",
    "pinyin": "sān",
    "meaning": "Ba (3)",
    "example": "三天后我们去北京。(Ba ngày nữa chúng tôi đi Bắc Kinh.)"
  },
  {
    "id": "w_hsk1_029",
    "hanzi": "四",
    "pinyin": "sì",
    "meaning": "Bốn (4)",
    "example": "一年有四个季节。(Một năm có bốn mùa.)"
  },
  {
    "id": "w_hsk1_030",
    "hanzi": "五",
    "pinyin": "wǔ",
    "meaning": "Năm (5)",
    "example": "今天星期五。(Hôm nay là thứ Sáu.)"
  },
  {
    "id": "w_hsk1_031",
    "hanzi": "六",
    "pinyin": "liù",
    "meaning": "Sáu (6)",
    "example": "房间里有六个人。(Trong phòng có sáu người.)"
  },
  {
    "id": "w_hsk1_032",
    "hanzi": "七",
    "pinyin": "qī",
    "meaning": "Bảy (7)",
    "example": "一个星期有七天。(Một tuần có bảy ngày.)"
  },
  {
    "id": "w_hsk1_033",
    "hanzi": "八",
    "pinyin": "bā",
    "meaning": "Tám (8)",
    "example": "他早上八点去上课。(Anh ấy đi học lúc 8 giờ sáng.)"
  },
  {
    "id": "w_hsk1_034",
    "hanzi": "九",
    "pinyin": "jiǔ",
    "meaning": "Chín (9)",
    "example": "现在是九点半。(Bây giờ là 9 giờ rưỡi.)"
  },
  {
    "id": "w_hsk1_035",
    "hanzi": "十",
    "pinyin": "shí",
    "meaning": "Mười (10)",
    "example": "这个苹果十块钱。(Quả táo này mười tệ.)"
  },
  {
    "id": "w_hsk1_036",
    "hanzi": "零",
    "pinyin": "líng",
    "meaning": "Số không (0)",
    "example": "我的房间号是三零五。(Số phòng của tôi là 305.)"
  },
  {
    "id": "w_hsk1_037",
    "hanzi": "个",
    "pinyin": "gè",
    "meaning": "Cái, chiếc (lượng từ phổ biến)",
    "example": "我买了一个西瓜。(Tôi đã mua một quả dưa hấu.)"
  },
  {
    "id": "w_hsk1_038",
    "hanzi": "岁",
    "pinyin": "suì",
    "meaning": "Tuổi",
    "example": "我弟弟今年十岁。(Em trai tôi năm nay 10 tuổi.)"
  },
  {
    "id": "w_hsk1_039",
    "hanzi": "块",
    "pinyin": "kuài",
    "meaning": "Đồng, tệ (đơn vị tiền tệ)",
    "example": "这件衣服五十块。(Bộ quần áo này 50 tệ.)"
  },
  {
    "id": "w_hsk1_040",
    "hanzi": "本",
    "pinyin": "běn",
    "meaning": "Quyển, cuốn (sách, vở)",
    "example": "我买了两本书。(Tôi đã mua hai cuốn sách.)"
  },
  {
    "id": "w_hsk1_041",
    "hanzi": "些",
    "pinyin": "xiē",
    "meaning": "Một số, một vài",
    "example": "桌子上有一些水果。(Trên bàn có một vài loại hoa quả.)"
  },
  {
    "id": "w_hsk1_042",
    "hanzi": "点",
    "pinyin": "diǎn",
    "meaning": "Giờ, chút, điểm",
    "example": "现在几点了？(Bây giờ là mấy giờ rồi?)"
  },
  {
    "id": "w_hsk1_043",
    "hanzi": "年",
    "pinyin": "nián",
    "meaning": "Năm",
    "example": "我学汉语学了一年。(Tôi học tiếng Trung được một năm rồi.)"
  },
  {
    "id": "w_hsk1_044",
    "hanzi": "月",
    "pinyin": "yuè",
    "meaning": "Tháng",
    "example": "我的生日是八月五日。(Sinh nhật của tôi là ngày 5 tháng 8.)"
  },
  {
    "id": "w_hsk1_045",
    "hanzi": "日",
    "pinyin": "rì",
    "meaning": "Ngày, mặt trời",
    "example": "今天是十月一日。(Hôm nay là ngày 1 tháng 10.)"
  },
  {
    "id": "w_hsk1_046",
    "hanzi": "星期",
    "pinyin": "xīngqī",
    "meaning": "Tuần, thứ",
    "example": "星期天你去做什么？(Chủ nhật bạn đi làm gì?)"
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
    "hanzi": "明天",
    "pinyin": "míngtiān",
    "meaning": "Ngày mai",
    "example": "明天我们一起去商店。(Ngày mai chúng ta cùng đi cửa hàng nhé.)"
  },
  {
    "id": "w_hsk1_049",
    "hanzi": "昨天",
    "pinyin": "zuótiān",
    "meaning": "Hôm qua",
    "example": "昨天你去哪里了？(Hôm qua bạn đã đi đâu thế?)"
  },
  {
    "id": "w_hsk1_050",
    "hanzi": "上午",
    "pinyin": "shàngwǔ",
    "meaning": "Buổi sáng (trước 12h)",
    "example": "上午九点我有课。(9 giờ sáng tôi có tiết học.)"
  },
  {
    "id": "w_hsk1_051",
    "hanzi": "中午",
    "pinyin": "zhōngwǔ",
    "meaning": "Buổi trưa",
    "example": "中午我们一起吃米饭。(Buổi trưa chúng mình cùng ăn cơm nhé.)"
  },
  {
    "id": "w_hsk1_052",
    "hanzi": "下午",
    "pinyin": "xiàwǔ",
    "meaning": "Buổi chiều",
    "example": "下午我去图书馆。(Buổi chiều tôi đi thư viện.)"
  },
  {
    "id": "w_hsk1_053",
    "hanzi": "爸爸",
    "pinyin": "bàba",
    "meaning": "Bố, ba, cha",
    "example": "我爸爸是医生。(Bố tôi là bác sĩ.)"
  },
  {
    "id": "w_hsk1_054",
    "hanzi": "妈妈",
    "pinyin": "māma",
    "meaning": "Mẹ, má",
    "example": "我妈妈做的菜很好吃。(Món mẹ tôi nấu rất ngon.)"
  },
  {
    "id": "w_hsk1_055",
    "hanzi": "儿子",
    "pinyin": "érzi",
    "meaning": "Con trai",
    "example": "他的儿子正在做作业。(Con trai của anh ấy đang làm bài tập.)"
  },
  {
    "id": "w_hsk1_056",
    "hanzi": "女儿",
    "pinyin": "nǚ'ér",
    "meaning": "Con gái",
    "example": "我有一个可爱的女儿。(Tôi có một cô con gái đáng yêu.)"
  },
  {
    "id": "w_hsk1_057",
    "hanzi": "老师",
    "pinyin": "lǎoshī",
    "meaning": "Giáo viên, thầy cô giáo",
    "example": "李老师对学生很好。(Thầy Lý đối xử với học sinh rất tốt.)"
  },
  {
    "id": "w_hsk1_058",
    "hanzi": "学生",
    "pinyin": "xuésheng",
    "meaning": "Học sinh, sinh viên",
    "example": "学校里有很多学生。(Trong trường có rất nhiều học sinh.)"
  },
  {
    "id": "w_hsk1_059",
    "hanzi": "同学",
    "pinyin": "tóngxué",
    "meaning": "Bạn cùng lớp, bạn học",
    "example": "我们是大学同学。(Chúng tôi là bạn cùng học đại học.)"
  },
  {
    "id": "w_hsk1_060",
    "hanzi": "朋友",
    "pinyin": "péngyou",
    "meaning": "Bạn bè, người bạn",
    "example": "他是我的好朋友。(Cậu ấy là người bạn tốt của tôi.)"
  },
  {
    "id": "w_hsk1_061",
    "hanzi": "医生",
    "pinyin": "yīshēng",
    "meaning": "Bác sĩ",
    "example": "生病了要去医院看医生。(Bị ốm thì phải đến bệnh viện khám bác sĩ.)"
  },
  {
    "id": "w_hsk1_062",
    "hanzi": "先生",
    "pinyin": "xiānsheng",
    "meaning": "Ông, ngài, quý ông",
    "example": "王先生在办公室吗？(Ông Vương có ở văn phòng không?)"
  },
  {
    "id": "w_hsk1_063",
    "hanzi": "小姐",
    "pinyin": "xiǎojiě",
    "meaning": "Cô gái, tiểu thư, chị",
    "example": "那位小姐真漂亮。(Cô gái kia thật xinh đẹp.)"
  },
  {
    "id": "w_hsk1_064",
    "hanzi": "人",
    "pinyin": "rén",
    "meaning": "Người",
    "example": "商场里有很多人。(Trong trung tâm thương mại có rất nhiều người.)"
  },
  {
    "id": "w_hsk1_065",
    "hanzi": "名字",
    "pinyin": "míngzi",
    "meaning": "Tên, họ tên",
    "example": "请写下你的名字。(Xin vui lòng viết tên của bạn xuống.)"
  },
  {
    "id": "w_hsk1_066",
    "hanzi": "书",
    "pinyin": "shū",
    "meaning": "Sách, cuốn sách",
    "example": "我每天都看书。(Mỗi ngày tôi đều đọc sách.)"
  },
  {
    "id": "w_hsk1_067",
    "hanzi": "水",
    "pinyin": "shuǐ",
    "meaning": "Nước",
    "example": "多喝热水对身体好。(Uống nhiều nước ấm rất tốt cho cơ thể.)"
  },
  {
    "id": "w_hsk1_068",
    "hanzi": "茶",
    "pinyin": "chá",
    "meaning": "Trà, chè",
    "example": "中国人很喜欢喝茶。(Người Trung Quốc rất thích uống trà.)"
  },
  {
    "id": "w_hsk1_069",
    "hanzi": "米饭",
    "pinyin": "mǐfàn",
    "meaning": "Cơm",
    "example": "今天中午我们吃米饭。(Trưa nay chúng tôi ăn cơm.)"
  },
  {
    "id": "w_hsk1_070",
    "hanzi": "苹果",
    "pinyin": "píngguǒ",
    "meaning": "Quả táo",
    "example": "你想吃苹果吗？(Bạn có muốn ăn táo không?)"
  },
  {
    "id": "w_hsk1_071",
    "hanzi": "飞机",
    "pinyin": "fēijī",
    "meaning": "Máy bay",
    "example": "我们坐飞机去中国。(Chúng tôi đi máy bay đến Trung Quốc.)"
  },
  {
    "id": "w_hsk1_072",
    "hanzi": "出租车",
    "pinyin": "chūzūchē",
    "meaning": "Xe taxi",
    "example": "我坐出租车去火车站。(Tôi đi taxi đến nhà ga xe lửa.)"
  },
  {
    "id": "w_hsk1_073",
    "hanzi": "电视",
    "pinyin": "diànshì",
    "meaning": "Ti vi, truyền hình",
    "example": "晚上我和家人一起看电视。(Buổi tối tôi xem tivi cùng gia đình.)"
  },
  {
    "id": "w_hsk1_074",
    "hanzi": "电脑",
    "pinyin": "diànnǎo",
    "meaning": "Máy tính",
    "example": "我用电脑学习和工作。(Tôi dùng máy tính để học tập và làm việc.)"
  },
  {
    "id": "w_hsk1_075",
    "hanzi": "电影",
    "pinyin": "diànyǐng",
    "meaning": "Phim, điện ảnh",
    "example": "周末我们去看电影吧。(Cuối tuần chúng mình đi xem phim đi.)"
  },
  {
    "id": "w_hsk1_076",
    "hanzi": "天气",
    "pinyin": "tiānqì",
    "meaning": "Thời tiết",
    "example": "今天天气怎么样？(Thời tiết hôm nay thế nào?)"
  },
  {
    "id": "w_hsk1_077",
    "hanzi": "猫",
    "pinyin": "māo",
    "meaning": "Con mèo",
    "example": "我家有一只小花猫。(Nhà tôi có một chú mèo hoa.)"
  },
  {
    "id": "w_hsk1_078",
    "hanzi": "狗",
    "pinyin": "gǒu",
    "meaning": "Con chó",
    "example": "那只小狗非常聪明。(Chú chó con kia rất thông minh.)"
  },
  {
    "id": "w_hsk1_079",
    "hanzi": "东西",
    "pinyin": "dōngxi",
    "meaning": "Đồ đạc, vật phẩm, thứ",
    "example": "你去商店买了什么东西？(Bạn đi cửa hàng mua những thứ gì thế?)"
  },
  {
    "id": "w_hsk1_080",
    "hanzi": "家",
    "pinyin": "jiā",
    "meaning": "Nhà, gia đình",
    "example": "我家就在学校旁边。(Nhà tôi ở ngay cạnh trường học.)"
  },
  {
    "id": "w_hsk1_081",
    "hanzi": "学校",
    "pinyin": "xuéxiào",
    "meaning": "Trường học",
    "example": "我们的学校很漂亮。(Trường học của chúng tôi rất đẹp.)"
  },
  {
    "id": "w_hsk1_082",
    "hanzi": "饭馆",
    "pinyin": "fànguǎn",
    "meaning": "Nhà hàng, quán ăn",
    "example": "这家饭馆的菜很好吃。(Món ăn của quán này rất ngon.)"
  },
  {
    "id": "w_hsk1_083",
    "hanzi": "商店",
    "pinyin": "shāngdiàn",
    "meaning": "Cửa hàng, tiệm",
    "example": "我想去商店买水。(Tôi muốn đi cửa hàng mua nước.)"
  },
  {
    "id": "w_hsk1_084",
    "hanzi": "医院",
    "pinyin": "yīyuàn",
    "meaning": "Bệnh viện",
    "example": "我妈妈在医院工作。(Mẹ tôi làm việc ở bệnh viện.)"
  },
  {
    "id": "w_hsk1_085",
    "hanzi": "火车站",
    "pinyin": "huǒchēzhàn",
    "meaning": "Ga xe lửa, bến tàu hỏa",
    "example": "火车站离这里不远。(Ga xe lửa cách đây không xa.)"
  },
  {
    "id": "w_hsk1_086",
    "hanzi": "中国",
    "pinyin": "Zhōngguó",
    "meaning": "Trung Quốc",
    "example": "我想去中国旅游。(Tôi muốn đi Trung Quốc du lịch.)"
  },
  {
    "id": "w_hsk1_087",
    "hanzi": "北京",
    "pinyin": "Běijīng",
    "meaning": "Bắc Kinh",
    "example": "北京是中国的首都。(Bắc Kinh là thủ đô của Trung Quốc.)"
  },
  {
    "id": "w_hsk1_088",
    "hanzi": "看",
    "pinyin": "kàn",
    "meaning": "Xem, nhìn, ngắm, đọc",
    "example": "请看黑板上的字。(Xin mời nhìn chữ trên bảng.)"
  },
  {
    "id": "w_hsk1_089",
    "hanzi": "听",
    "pinyin": "tīng",
    "meaning": "Nghe",
    "example": "你在听什么音乐？(Bạn đang nghe nhạc gì thế?)"
  },
  {
    "id": "w_hsk1_090",
    "hanzi": "说话",
    "pinyin": "shuōhuà",
    "meaning": "Nói chuyện, nói",
    "example": "上课请不要说话。(Trong giờ học xin đừng nói chuyện.)"
  },
  {
    "id": "w_hsk1_091",
    "hanzi": "读",
    "pinyin": "dú",
    "meaning": "Đọc",
    "example": "跟我一起读这个生词。(Cùng đọc từ mới này theo tôi.)"
  },
  {
    "id": "w_hsk1_092",
    "hanzi": "写",
    "pinyin": "xiě",
    "meaning": "Viết",
    "example": "他在写汉字。(Cậu ấy đang viết chữ Hán.)"
  },
  {
    "id": "w_hsk1_093",
    "hanzi": "看见",
    "pinyin": "kànjiàn",
    "meaning": "Nhìn thấy, trông thấy",
    "example": "你看见我的手机了吗？(Bạn có nhìn thấy điện thoại của tôi đâu không?)"
  },
  {
    "id": "w_hsk1_094",
    "hanzi": "叫",
    "pinyin": "jiào",
    "meaning": "Kêu, gọi, tên là",
    "example": "我叫王明。(Tôi tên là Vương Minh.)"
  },
  {
    "id": "w_hsk1_095",
    "hanzi": "买",
    "pinyin": "mǎi",
    "meaning": "Mua",
    "example": "我想买一台新电脑。(Tôi muốn mua một chiếc máy tính mới.)"
  },
  {
    "id": "w_hsk1_096",
    "hanzi": "开",
    "pinyin": "kāi",
    "meaning": "Mở, lái xe, bật",
    "example": "爸爸每天开车去上班。(Bố lái xe đi làm mỗi ngày.)"
  },
  {
    "id": "w_hsk1_097",
    "hanzi": "坐",
    "pinyin": "zuò",
    "meaning": "Ngồi, đi (tàu, xe)",
    "example": "请坐在这里等一下。(Xin mời ngồi đây chờ một lát.)"
  },
  {
    "id": "w_hsk1_098",
    "hanzi": "住",
    "pinyin": "zhù",
    "meaning": "Ở, cư trú, sinh sống",
    "example": "你住在哪里？(Bạn sống ở đâu?)"
  },
  {
    "id": "w_hsk1_099",
    "hanzi": "学习",
    "pinyin": "xuéxí",
    "meaning": "Học tập, học",
    "example": "我们要好好学习。(Chúng ta phải học tập thật tốt.)"
  },
  {
    "id": "w_hsk1_100",
    "hanzi": "工作",
    "pinyin": "gōngzuò",
    "meaning": "Công việc, làm việc",
    "example": "你喜欢你的工作吗？(Bạn có thích công việc của mình không?)"
  },
  {
    "id": "w_hsk1_101",
    "hanzi": "爱",
    "pinyin": "ài",
    "meaning": "Yêu, thích",
    "example": "我爱我的爸爸妈妈。(Tôi yêu bố mẹ của tôi.)"
  },
  {
    "id": "w_hsk1_102",
    "hanzi": "喜欢",
    "pinyin": "xǐhuan",
    "meaning": "Thích, ưa thích",
    "example": "我喜欢听中国音乐。(Tôi thích nghe nhạc Trung Quốc.)"
  },
  {
    "id": "w_hsk1_103",
    "hanzi": "想",
    "pinyin": "xiǎng",
    "meaning": "Muốn, nhớ, suy nghĩ",
    "example": "我想喝一杯热茶。(Tôi muốn uống một cốc trà nóng.)"
  },
  {
    "id": "w_hsk1_104",
    "hanzi": "认识",
    "pinyin": "rènshi",
    "meaning": "Quen biết, nhận biết",
    "example": "很高兴认识你！(Rất vui được làm quen với bạn!)"
  },
  {
    "id": "w_hsk1_105",
    "hanzi": "会",
    "pinyin": "huì",
    "meaning": "Biết (qua học hỏi), sẽ",
    "example": "我会说一点儿汉语。(Tôi biết nói một chút tiếng Trung.)"
  },
  {
    "id": "w_hsk1_106",
    "hanzi": "能",
    "pinyin": "néng",
    "meaning": "Có thể (năng lực, điều kiện)",
    "example": "我今天能去你家吗？(Hôm nay tôi có thể đến nhà bạn được không?)"
  },
  {
    "id": "w_hsk1_107",
    "hanzi": "大",
    "pinyin": "dà",
    "meaning": "To, lớn",
    "example": "这个西瓜真大！(Quả dưa hấu này to thật!)"
  },
  {
    "id": "w_hsk1_108",
    "hanzi": "小",
    "pinyin": "xiǎo",
    "meaning": "Nhỏ, bé",
    "example": "那只小猫真可爱。(Chú mèo nhỏ kia thật đáng yêu.)"
  },
  {
    "id": "w_hsk1_109",
    "hanzi": "多",
    "pinyin": "duō",
    "meaning": "Nhiều",
    "example": "今天来了很多朋友。(Hôm nay có rất nhiều bạn bè đến.)"
  },
  {
    "id": "w_hsk1_110",
    "hanzi": "少",
    "pinyin": "shǎo",
    "meaning": "Ít",
    "example": "杯子里的水很少。(Nước trong cốc rất ít.)"
  },
  {
    "id": "w_hsk1_111",
    "hanzi": "冷",
    "pinyin": "lěng",
    "meaning": "Lạnh",
    "example": "今天天气很冷，多穿点衣服。(Hôm nay trời rất lạnh, mặc thêm quần áo nhé.)"
  },
  {
    "id": "w_hsk1_112",
    "hanzi": "热",
    "pinyin": "rè",
    "meaning": "Nóng",
    "example": "夏天北京的天气很热。(Mùa hè thời tiết ở Bắc Kinh rất nóng.)"
  },
  {
    "id": "w_hsk1_113",
    "hanzi": "高兴",
    "pinyin": "gāoxìng",
    "meaning": "Vui vẻ, phấn khởi",
    "example": "今天大家都很高兴。(Hôm nay mọi người đều rất vui vẻ.)"
  },
  {
    "id": "w_hsk1_114",
    "hanzi": "漂亮",
    "pinyin": "piàoliang",
    "meaning": "Xinh đẹp, đẹp đẽ",
    "example": "这朵花很漂亮。(Bông hoa này rất đẹp.)"
  },
  {
    "id": "w_hsk1_115",
    "hanzi": "很",
    "pinyin": "hěn",
    "meaning": "Rất",
    "example": "这本书很有意思。(Cuốn sách này rất thú vị.)"
  },
  {
    "id": "w_hsk1_116",
    "hanzi": "太",
    "pinyin": "tài",
    "meaning": "Quá, lắm",
    "example": "太好了，我们一起去吧！(Tốt quá rồi, chúng ta cùng đi thôi!)"
  },
  {
    "id": "w_hsk1_117",
    "hanzi": "都",
    "pinyin": "dōu",
    "meaning": "Đều, tất cả",
    "example": "他们都是中国留学生。(Họ đều là du học sinh Trung Quốc.)"
  },
  {
    "id": "w_hsk1_118",
    "hanzi": "和",
    "pinyin": "hé",
    "meaning": "Và, cùng với",
    "example": "我和姐姐一起去超市。(Tôi cùng chị gái đi siêu thị.)"
  },
  {
    "id": "w_hsk1_119",
    "hanzi": "在",
    "pinyin": "zài",
    "meaning": "Ở, tại, đang",
    "example": "老师在教室里。(Thầy giáo đang ở trong lớp học.)"
  }
];

  const DEFAULT_HSK2_WORDS = [
  {
    "id": "w_hsk2_001",
    "hanzi": "帮助",
    "pinyin": "bāngzhù",
    "meaning": "Giúp đỡ, sự trợ giúp",
    "example": "谢谢你经常帮助我。(Cảm ơn bạn đã thường xuyên giúp đỡ tôi.)"
  },
  {
    "id": "w_hsk2_002",
    "hanzi": "唱歌",
    "pinyin": "chànggē",
    "meaning": "Hát, ca hát",
    "example": "她唱歌唱得非常好听。(Cô ấy hát rất hay.)"
  },
  {
    "id": "w_hsk2_003",
    "hanzi": "跳舞",
    "pinyin": "tiàowǔ",
    "meaning": "Múa, khiêu vũ, nhảy đầm",
    "example": "妹妹很喜欢跳舞。(Em gái rất thích múa.)"
  },
  {
    "id": "w_hsk2_004",
    "hanzi": "旅游",
    "pinyin": "lǚyóu",
    "meaning": "Du lịch",
    "example": "每年夏天我们都去旅游。(Mỗi mùa hè chúng tôi đều đi du lịch.)"
  },
  {
    "id": "w_hsk2_005",
    "hanzi": "上班",
    "pinyin": "shàngbān",
    "meaning": "Đi làm, vào ca",
    "example": "爸爸早上八点去上班。(Bố đi làm lúc 8 giờ sáng.)"
  },
  {
    "id": "w_hsk2_006",
    "hanzi": "生病",
    "pinyin": "shēngbìng",
    "meaning": "Bị ốm, mắc bệnh",
    "example": "他生病了，今天没来上课。(Anh ấy bị ốm rồi, hôm nay không đến lớp.)"
  },
  {
    "id": "w_hsk2_007",
    "hanzi": "跑步",
    "pinyin": "pǎobù",
    "meaning": "Chạy bộ",
    "example": "早上跑步对身体很有好处。(Chạy bộ buổi sáng rất có lợi cho sức khỏe.)"
  },
  {
    "id": "w_hsk2_008",
    "hanzi": "游泳",
    "pinyin": "yóuyǒng",
    "meaning": "Bơi lội",
    "example": "夏天我喜欢去游泳。(Mùa hè tôi thích đi bơi.)"
  },
  {
    "id": "w_hsk2_009",
    "hanzi": "打篮球",
    "pinyin": "dǎ lánqiú",
    "meaning": "Chơi bóng rổ",
    "example": "下午我们去操场打篮球吧。(Chiều nay chúng mình ra sân chơi bóng rổ nhé.)"
  },
  {
    "id": "w_hsk2_010",
    "hanzi": "踢足球",
    "pinyin": "tī zúqiú",
    "meaning": "Đá bóng",
    "example": "男孩子们都喜欢踢足球。(Các bạn nam đều thích đá bóng.)"
  },
  {
    "id": "w_hsk2_011",
    "hanzi": "休息",
    "pinyin": "xiūxi",
    "meaning": "Nghỉ ngơi",
    "example": "工作累了就休息一下。(Làm việc mệt rồi thì nghỉ ngơi một chút đi.)"
  },
  {
    "id": "w_hsk2_012",
    "hanzi": "考试",
    "pinyin": "kǎoshì",
    "meaning": "Thi cử, bài kiểm tra",
    "example": "下周我们要参加汉语考试。(Tuần tới chúng tôi phải tham gia kỳ thi tiếng Trung.)"
  },
  {
    "id": "w_hsk2_013",
    "hanzi": "找",
    "pinyin": "zhǎo",
    "meaning": "Tìm, kiếm, trả lại tiền thừa",
    "example": "你在找什么呢？(Bạn đang tìm cái gì thế?)"
  },
  {
    "id": "w_hsk2_014",
    "hanzi": "问",
    "pinyin": "wèn",
    "meaning": "Hỏi",
    "example": "不懂的地方请问老师。(Chỗ nào không hiểu xin hãy hỏi thầy cô.)"
  },
  {
    "id": "w_hsk2_015",
    "hanzi": "走",
    "pinyin": "zǒu",
    "meaning": "Đi, bước đi, rời đi",
    "example": "时间不早了，我们走吧。(Thời gian không còn sớm nữa, chúng ta đi thôi.)"
  },
  {
    "id": "w_hsk2_016",
    "hanzi": "进",
    "pinyin": "jìn",
    "meaning": "Vào, tiến vào",
    "example": "请进，欢迎来我家！(Xin mời vào, hoan nghênh đến nhà tôi!)"
  },
  {
    "id": "w_hsk2_017",
    "hanzi": "出",
    "pinyin": "chū",
    "meaning": "Ra, xuất hiện",
    "example": "他刚走出教室。(Cậu ấy vừa bước ra khỏi lớp học.)"
  },
  {
    "id": "w_hsk2_018",
    "hanzi": "穿",
    "pinyin": "chuān",
    "meaning": "Mặc (quần áo), đi (giày tất)",
    "example": "今天天气冷，多穿件衣服。(Hôm nay trời lạnh, mặc thêm áo vào nhé.)"
  },
  {
    "id": "w_hsk2_019",
    "hanzi": "懂",
    "pinyin": "dǒng",
    "meaning": "Hiểu, hiểu biết",
    "example": "老师讲的我懂了。(Những gì thầy giảng em hiểu rồi ạ.)"
  },
  {
    "id": "w_hsk2_020",
    "hanzi": "笑",
    "pinyin": "xiào",
    "meaning": "Cười",
    "example": "看到大家高兴，他也笑了。(Thấy mọi người vui vẻ, anh ấy cũng cười.)"
  },
  {
    "id": "w_hsk2_021",
    "hanzi": "哭",
    "pinyin": "kū",
    "meaning": "Khóc",
    "example": "小妹妹为什么哭了？(Em gái nhỏ tại sao lại khóc thế?)"
  },
  {
    "id": "w_hsk2_022",
    "hanzi": "给",
    "pinyin": "gěi",
    "meaning": "Cho, tặng, đưa cho",
    "example": "妈妈给我买了一件新衣服。(Mẹ mua cho tôi một chiếc áo mới.)"
  },
  {
    "id": "w_hsk2_023",
    "hanzi": "玩",
    "pinyin": "wán",
    "meaning": "Chơi, vui chơi",
    "example": "周末你想去哪里玩？(Cuối tuần bạn muốn đi đâu chơi?)"
  },
  {
    "id": "w_hsk2_024",
    "hanzi": "送",
    "pinyin": "sòng",
    "meaning": "Tặng, tiễn đưa",
    "example": "朋友送我一本好书。(Bạn bè tặng tôi một cuốn sách hay.)"
  },
  {
    "id": "w_hsk2_025",
    "hanzi": "准备",
    "pinyin": "zhǔnbèi",
    "meaning": "Chuẩn bị",
    "example": "我们正在准备考试。(Chúng tôi đang chuẩn bị thi.)"
  },
  {
    "id": "w_hsk2_026",
    "hanzi": "开始",
    "pinyin": "kāishǐ",
    "meaning": "Bắt đầu",
    "example": "电影八点钟开始。(Bộ phim bắt đầu lúc 8 giờ.)"
  },
  {
    "id": "w_hsk2_027",
    "hanzi": "介绍",
    "pinyin": "jièshào",
    "meaning": "Giới thiệu",
    "example": "我来给大家介绍一下。(Để tôi giới thiệu với mọi người một chút.)"
  },
  {
    "id": "w_hsk2_028",
    "hanzi": "欢迎",
    "pinyin": "huānyíng",
    "meaning": "Hoan nghênh, chào đón",
    "example": "热烈欢迎新同学！(Nhiệt liệt chào đón các bạn học sinh mới!)"
  },
  {
    "id": "w_hsk2_029",
    "hanzi": "回答",
    "pinyin": "huídá",
    "meaning": "Trả lời",
    "example": "请回答老师的问题。(Xin hãy trả lời câu hỏi của thầy giáo.)"
  },
  {
    "id": "w_hsk2_030",
    "hanzi": "希望",
    "pinyin": "xīwàng",
    "meaning": "Hy vọng, mong muốn",
    "example": "我希望你能来参加聚会。(Tôi hy vọng bạn có thể đến dự buổi tiệc.)"
  },
  {
    "id": "w_hsk2_031",
    "hanzi": "知道",
    "pinyin": "zhīdào",
    "meaning": "Biết, hiểu rõ",
    "example": "你知道他在哪里吗？(Bạn có biết anh ấy đang ở đâu không?)"
  },
  {
    "id": "w_hsk2_032",
    "hanzi": "觉得",
    "pinyin": "juéde",
    "meaning": "Cảm thấy, thấy rằng",
    "example": "我觉得今天有点儿冷。(Tôi cảm thấy hôm nay hơi lạnh.)"
  },
  {
    "id": "w_hsk2_033",
    "hanzi": "让",
    "pinyin": "ràng",
    "meaning": "Để, bảo, nhường",
    "example": "老师让我回答问题。(Thầy giáo gọi em trả lời câu hỏi.)"
  },
  {
    "id": "w_hsk2_034",
    "hanzi": "告诉",
    "pinyin": "gàosu",
    "meaning": "Nói cho biết, bảo",
    "example": "请告诉我你的电话号码。(Xin hãy nói cho tôi biết số điện thoại của bạn.)"
  },
  {
    "id": "w_hsk2_035",
    "hanzi": "等",
    "pinyin": "děng",
    "meaning": "Đợi, chờ",
    "example": "请在这里等我五分钟。(Xin vui lòng đợi tôi ở đây 5 phút.)"
  },
  {
    "id": "w_hsk2_036",
    "hanzi": "要",
    "pinyin": "yào",
    "meaning": "Muốn, cần, phải, sắp",
    "example": "我要一杯冰咖啡。(Tôi muốn một ly cà phê đá.)"
  },
  {
    "id": "w_hsk2_037",
    "hanzi": "身体",
    "pinyin": "shēntǐ",
    "meaning": "Thân thể, sức khỏe",
    "example": "祝你身体健康！(Chúc bạn dồi dào sức khỏe!)"
  },
  {
    "id": "w_hsk2_038",
    "hanzi": "眼睛",
    "pinyin": "yǎnjing",
    "meaning": "Mắt, đôi mắt",
    "example": "她的眼睛又大又亮。(Đôi mắt của cô ấy vừa to vừa sáng.)"
  },
  {
    "id": "w_hsk2_039",
    "hanzi": "事情",
    "pinyin": "shìqing",
    "meaning": "Sự việc, việc, chuyện",
    "example": "今天我有很多事情要做。(Hôm nay tôi có rất nhiều việc phải làm.)"
  },
  {
    "id": "w_hsk2_040",
    "hanzi": "铅笔",
    "pinyin": "qiānbǐ",
    "meaning": "Bút chì",
    "example": "这支铅笔真好写。(Cây bút chì này viết rất êm.)"
  },
  {
    "id": "w_hsk2_041",
    "hanzi": "报纸",
    "pinyin": "bàozhǐ",
    "meaning": "Báo, tờ báo",
    "example": "爷爷每天早上看报纸。(Ông nội đọc báo mỗi sáng.)"
  },
  {
    "id": "w_hsk2_042",
    "hanzi": "手机",
    "pinyin": "shǒujī",
    "meaning": "Điện thoại di động",
    "example": "我的手机没电了。(Điện thoại của tôi hết pin rồi.)"
  },
  {
    "id": "w_hsk2_043",
    "hanzi": "咖啡",
    "pinyin": "kāfēi",
    "meaning": "Cà phê",
    "example": "喝咖啡能让人精神。(Uống cà phê giúp con người tỉnh táo.)"
  },
  {
    "id": "w_hsk2_044",
    "hanzi": "牛奶",
    "pinyin": "niúnǎi",
    "meaning": "Sữa bò, sữa tươi",
    "example": "睡前喝一杯热牛奶很好。(Trước khi ngủ uống một cốc sữa ấm rất tốt.)"
  },
  {
    "id": "w_hsk2_045",
    "hanzi": "鸡蛋",
    "pinyin": "jīdàn",
    "meaning": "Trứng gà",
    "example": "早饭我吃了一个鸡蛋。(Bữa sáng tôi đã ăn một quả trứng gà.)"
  },
  {
    "id": "w_hsk2_046",
    "hanzi": "西瓜",
    "pinyin": "xīguā",
    "meaning": "Dưa hấu",
    "example": "夏天吃西瓜很解渴。(Mùa hè ăn dưa hấu rất giải khát.)"
  },
  {
    "id": "w_hsk2_047",
    "hanzi": "羊肉",
    "pinyin": "yángròu",
    "meaning": "Thịt cừu",
    "example": "冬天吃羊肉很暖和。(Mùa đông ăn thịt cừu rất ấm người.)"
  },
  {
    "id": "w_hsk2_048",
    "hanzi": "衣服",
    "pinyin": "yīfu",
    "meaning": "Quần áo",
    "example": "这件衣服很适合你。(Bộ quần áo này rất hợp với bạn.)"
  },
  {
    "id": "w_hsk2_049",
    "hanzi": "手表",
    "pinyin": "shǒubiǎo",
    "meaning": "Đồng hồ đeo tay",
    "example": "这块手表是我生日礼物。(Chiếc đồng hồ này là quà sinh nhật của tôi.)"
  },
  {
    "id": "w_hsk2_050",
    "hanzi": "颜色",
    "pinyin": "yánsè",
    "meaning": "Màu sắc",
    "example": "你最喜欢什么颜色？(Bạn thích màu sắc nào nhất?)"
  },
  {
    "id": "w_hsk2_051",
    "hanzi": "门",
    "pinyin": "mén",
    "meaning": "Cửa, cổng",
    "example": "出门时请记得关门。(Khi ra ngoài xin nhớ đóng cửa.)"
  },
  {
    "id": "w_hsk2_052",
    "hanzi": "房间",
    "pinyin": "fángjiān",
    "meaning": "Căn phòng",
    "example": "我的房间又干净又安静。(Căn phòng của tôi vừa sạch sẽ vừa yên tĩnh.)"
  },
  {
    "id": "w_hsk2_053",
    "hanzi": "教室",
    "pinyin": "jiàoshì",
    "meaning": "Lớp học, phòng học",
    "example": "请同学们进教室坐好。(Mời các em học sinh vào lớp ngồi ngay ngắn.)"
  },
  {
    "id": "w_hsk2_054",
    "hanzi": "机场",
    "pinyin": "jīchǎng",
    "meaning": "Sân bay",
    "example": "我们开车去机场接朋友。(Chúng tôi lái xe đến sân bay đón bạn.)"
  },
  {
    "id": "w_hsk2_055",
    "hanzi": "路",
    "pinyin": "lù",
    "meaning": "Con đường, tuyến đường",
    "example": "去图书馆走这条路最近。(Đi đến thư viện thì đi con đường này là gần nhất.)"
  },
  {
    "id": "w_hsk2_056",
    "hanzi": "车站",
    "pinyin": "chēzhàn",
    "meaning": "Trạm xe, bến xe",
    "example": "公共汽车站在前面。(Trạm xe buýt ở ngay phía trước.)"
  },
  {
    "id": "w_hsk2_057",
    "hanzi": "左边",
    "pinyin": "zuǒbian",
    "meaning": "Bên trái",
    "example": "银行在学校的左边。(Ngân hàng ở bên trái trường học.)"
  },
  {
    "id": "w_hsk2_058",
    "hanzi": "右边",
    "pinyin": "yòubian",
    "meaning": "Bên phải",
    "example": "医院在右边，很容易找。(Bệnh viện ở bên phải, rất dễ tìm.)"
  },
  {
    "id": "w_hsk2_059",
    "hanzi": "旁边",
    "pinyin": "pángbiān",
    "meaning": "Bên cạnh",
    "example": "我就坐在你旁边。(Tôi ngồi ngay bên cạnh bạn.)"
  },
  {
    "id": "w_hsk2_060",
    "hanzi": "外",
    "pinyin": "wài",
    "meaning": "Bên ngoài",
    "example": "外面下雨了，带把伞吧。(Bên ngoài trời mưa rồi, mang ô theo nhé.)"
  },
  {
    "id": "w_hsk2_061",
    "hanzi": "第一",
    "pinyin": "dì-yī",
    "meaning": "Thứ nhất, đầu tiên, hạng nhất",
    "example": "他在考试中得了第一名。(Anh ấy đã đạt hạng nhất trong kỳ thi.)"
  },
  {
    "id": "w_hsk2_062",
    "hanzi": "便宜",
    "pinyin": "piányi",
    "meaning": "Rẻ",
    "example": "这件衣服真便宜。(Bộ quần áo này rẻ thật đấy.)"
  },
  {
    "id": "w_hsk2_063",
    "hanzi": "贵",
    "pinyin": "guì",
    "meaning": "Đắt, quý",
    "example": "这台电脑太贵了。(Chiếc máy tính này đắt quá.)"
  },
  {
    "id": "w_hsk2_064",
    "hanzi": "忙",
    "pinyin": "máng",
    "meaning": "Bận rộn",
    "example": "最近工作特别忙。(Dạo này công việc đặc biệt bận rộn.)"
  },
  {
    "id": "w_hsk2_065",
    "hanzi": "累",
    "pinyin": "lèi",
    "meaning": "Mệt mỏi",
    "example": "走了一整天，真累啊。(Đi bộ cả ngày trời, mệt thật đấy.)"
  },
  {
    "id": "w_hsk2_066",
    "hanzi": "远",
    "pinyin": "yuǎn",
    "meaning": "Xa",
    "example": "我家离公司很远。(Nhà tôi cách công ty rất xa.)"
  },
  {
    "id": "w_hsk2_067",
    "hanzi": "近",
    "pinyin": "jìn",
    "meaning": "Gần",
    "example": "学校离火车站很近。(Trường học cách nhà ga rất gần.)"
  },
  {
    "id": "w_hsk2_068",
    "hanzi": "快",
    "pinyin": "kuài",
    "meaning": "Nhanh, sắp",
    "example": "快点儿，我们要迟到了！(Nhanh lên nào, chúng ta sắp muộn rồi!)"
  },
  {
    "id": "w_hsk2_069",
    "hanzi": "慢",
    "pinyin": "màn",
    "meaning": "Chậm, từ từ",
    "example": "请你慢一点儿说。(Xin bạn hãy nói chậm một chút.)"
  },
  {
    "id": "w_hsk2_070",
    "hanzi": "新",
    "pinyin": "xīn",
    "meaning": "Mới",
    "example": "这是我新买的书包。(Đây là chiếc cặp sách mới mua của tôi.)"
  },
  {
    "id": "w_hsk2_071",
    "hanzi": "旧",
    "pinyin": "jiù",
    "meaning": "Cũ",
    "example": "这辆自行车很旧了。(Chiếc xe đạp này cũ lắm rồi.)"
  },
  {
    "id": "w_hsk2_072",
    "hanzi": "晴",
    "pinyin": "qíng",
    "meaning": "Trời nắng, tạnh ráo",
    "example": "今天是个大晴天。(Hôm nay là một ngày trời nắng đẹp.)"
  },
  {
    "id": "w_hsk2_073",
    "hanzi": "阴",
    "pinyin": "yīn",
    "meaning": "Trời âm u, râm mát",
    "example": "今天天气阴，可能会下雨。(Hôm nay trời âm u, có thể sẽ mưa.)"
  },
  {
    "id": "w_hsk2_074",
    "hanzi": "错",
    "pinyin": "cuò",
    "meaning": "Sai, nhầm",
    "example": "这道题你做错了。(Câu hỏi này bạn làm sai rồi.)"
  },
  {
    "id": "w_hsk2_075",
    "hanzi": "长",
    "pinyin": "cháng",
    "meaning": "Dài",
    "example": "这条路非常长。(Con đường này rất dài.)"
  },
  {
    "id": "w_hsk2_076",
    "hanzi": "白",
    "pinyin": "bái",
    "meaning": "Trắng, màu trắng",
    "example": "她穿了一件白色的衬衫。(Cô ấy mặc một chiếc áo sơ mi màu trắng.)"
  },
  {
    "id": "w_hsk2_077",
    "hanzi": "黑",
    "pinyin": "hēi",
    "meaning": "Đen, màu đen",
    "example": "黑色的汽车很大气。(Chiếc xe hơi màu đen trông rất sang trọng.)"
  },
  {
    "id": "w_hsk2_078",
    "hanzi": "红",
    "pinyin": "hóng",
    "meaning": "Đỏ, màu đỏ",
    "example": "红色的苹果很甜。(Quả táo màu đỏ rất ngọt.)"
  },
  {
    "id": "w_hsk2_079",
    "hanzi": "已经",
    "pinyin": "yǐjīng",
    "meaning": "Đã, rồi",
    "example": "我已经吃过早饭了。(Tôi đã ăn sáng rồi.)"
  },
  {
    "id": "w_hsk2_080",
    "hanzi": "就",
    "pinyin": "jiù",
    "meaning": "Thì, liền, ngay",
    "example": "我马上就到你家。(Tôi đến nhà bạn ngay đây.)"
  },
  {
    "id": "w_hsk2_081",
    "hanzi": "还",
    "pinyin": "hái",
    "meaning": "Còn, vẫn còn",
    "example": "我还有很多问题要问。(Tôi vẫn còn rất nhiều câu hỏi muốn hỏi.)"
  },
  {
    "id": "w_hsk2_082",
    "hanzi": "也",
    "pinyin": "yě",
    "meaning": "Cũng",
    "example": "我也是一名大学生。(Tôi cũng là một sinh viên đại học.)"
  },
  {
    "id": "w_hsk2_083",
    "hanzi": "最",
    "pinyin": "zuì",
    "meaning": "Nhất",
    "example": "我最喜欢吃中国菜。(Tôi thích ăn món ăn Trung Quốc nhất.)"
  },
  {
    "id": "w_hsk2_084",
    "hanzi": "真",
    "pinyin": "zhēn",
    "meaning": "Thật, thực sự",
    "example": "这里的风景真美丽！(Phong cảnh ở đây thật là đẹp!)"
  },
  {
    "id": "w_hsk2_085",
    "hanzi": "别",
    "pinyin": "bié",
    "meaning": "Đừng, chớ",
    "example": "别说话，老师来了。(Đừng nói chuyện nữa, thầy giáo đến rồi kìa.)"
  },
  {
    "id": "w_hsk2_086",
    "hanzi": "一起",
    "pinyin": "yìqǐ",
    "meaning": "Cùng nhau, cùng",
    "example": "我们一起去食堂吃饭吧。(Chúng mình cùng nhau đi nhà ăn dùng bữa nhé.)"
  },
  {
    "id": "w_hsk2_087",
    "hanzi": "再",
    "pinyin": "zài",
    "meaning": "Lại, thêm lần nữa",
    "example": "请你再说一遍。(Xin bạn hãy nói lại một lần nữa.)"
  },
  {
    "id": "w_hsk2_088",
    "hanzi": "为什么",
    "pinyin": "wèishénme",
    "meaning": "Tại sao, vì sao",
    "example": "你为什么喜欢学中文？(Tại sao bạn lại thích học tiếng Trung?)"
  },
  {
    "id": "w_hsk2_089",
    "hanzi": "因为",
    "pinyin": "yīnwèi",
    "meaning": "Bởi vì, do",
    "example": "因为天气冷，所以我没出门。(Bởi vì trời lạnh nên tôi không ra ngoài.)"
  },
  {
    "id": "w_hsk2_090",
    "hanzi": "所以",
    "pinyin": "suǒyǐ",
    "meaning": "Cho nên, vì thế",
    "example": "他很努力，所以成绩很好。(Anh ấy rất chăm chỉ, cho nên thành tích rất tốt.)"
  },
  {
    "id": "w_hsk2_091",
    "hanzi": "但是",
    "pinyin": "dànshì",
    "meaning": "Nhưng, tuy nhiên",
    "example": "汉语很难，但是很有趣。(Tiếng Trung rất khó, nhưng rất thú vị.)"
  },
  {
    "id": "w_hsk2_092",
    "hanzi": "虽然",
    "pinyin": "suīrán",
    "meaning": "Tuy rằng, mặc dù",
    "example": "虽然累，但我很高兴。(Mặc dù mệt, nhưng tôi rất vui.)"
  },
  {
    "id": "w_hsk2_093",
    "hanzi": "比",
    "pinyin": "bǐ",
    "meaning": "So với, hơn",
    "example": "今天比昨天冷得多。(Hôm nay lạnh hơn hôm qua nhiều.)"
  }
];

  const DEFAULT_HSK3_WORDS = [
  {
    "id": "w_hsk3_001",
    "hanzi": "努力",
    "pinyin": "nǔlì",
    "meaning": "Nỗ lực, cố gắng, chăm chỉ",
    "example": "只要努力，就一定能成功。(Chỉ cần nỗ lực thì nhất định sẽ thành công.)"
  },
  {
    "id": "w_hsk3_002",
    "hanzi": "聪明",
    "pinyin": "cōngming",
    "meaning": "Thông minh, sáng dạ",
    "example": "这个小男孩非常聪明。(Cậu bé này vô cùng thông minh.)"
  },
  {
    "id": "w_hsk3_003",
    "hanzi": "热情",
    "pinyin": "rèqíng",
    "meaning": "Nhiệt tình, niềm nở",
    "example": "大家对新同学都很热情。(Mọi người đều rất nhiệt tình với học sinh mới.)"
  },
  {
    "id": "w_hsk3_004",
    "hanzi": "认真",
    "pinyin": "rènzhēn",
    "meaning": "Chăm chỉ, nghiêm túc",
    "example": "他学习态度很认真。(Thái độ học tập của anh ấy rất nghiêm túc.)"
  },
  {
    "id": "w_hsk3_005",
    "hanzi": "客气",
    "pinyin": "kèqi",
    "meaning": "Khách khí, lịch sự",
    "example": "大家都是朋友，别太客气。(Mọi người đều là bạn bè, đừng quá khách khí.)"
  },
  {
    "id": "w_hsk3_006",
    "hanzi": "礼貌",
    "pinyin": "lǐmào",
    "meaning": "Lễ phép, lịch sự",
    "example": "对长辈说话要有礼貌。(Nói chuyện với người lớn tuổi phải có lễ phép.)"
  },
  {
    "id": "w_hsk3_007",
    "hanzi": "奇怪",
    "pinyin": "qíguài",
    "meaning": "Kỳ lạ, quái lạ",
    "example": "这件事情真奇怪。(Sự việc này thật là kỳ lạ.)"
  },
  {
    "id": "w_hsk3_008",
    "hanzi": "舒服",
    "pinyin": "shūfu",
    "meaning": "Dễ chịu, thoải mái",
    "example": "喝了一杯热茶，感觉舒服多了。(Uống một ly trà nóng, cảm thấy dễ chịu hơn nhiều.)"
  },
  {
    "id": "w_hsk3_009",
    "hanzi": "满意",
    "pinyin": "mǎnyì",
    "meaning": "Hài lòng, vừa ý",
    "example": "老师对我的表现很满意。(Thầy giáo rất hài lòng với biểu hiện của tôi.)"
  },
  {
    "id": "w_hsk3_010",
    "hanzi": "难过",
    "pinyin": "nánguò",
    "meaning": "Buồn bã, đau lòng, khó chịu",
    "example": "听到这个消息，大家都很伤心难过。(Nghe tin này, mọi người đều rất đau lòng.)"
  },
  {
    "id": "w_hsk3_011",
    "hanzi": "着急",
    "pinyin": "zháojí",
    "meaning": "Lo lắng, sốt ruột, cuống quýt",
    "example": "别着急，事情总会有办法解决的。(Đừng sốt ruột, sự việc rồi sẽ có cách giải quyết thôi.)"
  },
  {
    "id": "w_hsk3_012",
    "hanzi": "担心",
    "pinyin": "dānxīn",
    "meaning": "Lo lắng, lo âu",
    "example": "妈妈总为我的健康担心。(Mẹ luôn lo lắng cho sức khỏe của tôi.)"
  },
  {
    "id": "w_hsk3_013",
    "hanzi": "生气",
    "pinyin": "shēngqì",
    "meaning": "Tức giận, giận dữ",
    "example": "他生气地离开了房间。(Anh ấy tức giận rời khỏi căn phòng.)"
  },
  {
    "id": "w_hsk3_014",
    "hanzi": "害怕",
    "pinyin": "hàipà",
    "meaning": "Sợ hãi, e ngại",
    "example": "小孩子常常害怕天黑。(Trẻ nhỏ thường sợ trời tối.)"
  },
  {
    "id": "w_hsk3_015",
    "hanzi": "照顾",
    "pinyin": "zhàogù",
    "meaning": "Chăm sóc, trông nom",
    "example": "生病时护士细心地照顾他。(Khi bị ốm, y tá đã chăm sóc anh ấy rất chu đáo.)"
  },
  {
    "id": "w_hsk3_016",
    "hanzi": "参加",
    "pinyin": "cānjiā",
    "meaning": "Tham gia, dự",
    "example": "明天我想参加学校的运动会。(Ngày mai tôi muốn tham gia đại hội thể thao của trường.)"
  },
  {
    "id": "w_hsk3_017",
    "hanzi": "解决",
    "pinyin": "jiějué",
    "meaning": "Giải quyết",
    "example": "这个问题必须尽快解决。(Vấn đề này phải giải quyết càng sớm càng tốt.)"
  },
  {
    "id": "w_hsk3_018",
    "hanzi": "遇到",
    "pinyin": "yùdào",
    "meaning": "Gặp phải, bắt gặp",
    "example": "在学习中遇到困难要多问。(Trong học tập gặp khó khăn thì phải hỏi nhiều.)"
  },
  {
    "id": "w_hsk3_019",
    "hanzi": "记得",
    "pinyin": "jìde",
    "meaning": "Nhớ, ghi nhớ",
    "example": "你还记得他的名字吗？(Bạn còn nhớ tên của anh ấy không?)"
  },
  {
    "id": "w_hsk3_020",
    "hanzi": "忘记",
    "pinyin": "wàngjì",
    "meaning": "Quên, không nhớ",
    "example": "别忘记明天带雨伞。(Đừng quên mang ô vào ngày mai nhé.)"
  },
  {
    "id": "w_hsk3_021",
    "hanzi": "影响",
    "pinyin": "yǐngxiǎng",
    "meaning": "Ảnh hưởng, tác động",
    "example": "熬夜会严重影响身体健康。(Thức khuya sẽ ảnh hưởng nghiêm trọng đến sức khỏe.)"
  },
  {
    "id": "w_hsk3_022",
    "hanzi": "发现",
    "pinyin": "fāxiàn",
    "meaning": "Phát hiện, nhận ra",
    "example": "我发现这本字典很有用。(Tôi phát hiện cuốn từ điển này rất hữu ích.)"
  },
  {
    "id": "w_hsk3_023",
    "hanzi": "决定",
    "pinyin": "juédìng",
    "meaning": "Quyết định",
    "example": "经过考虑，我决定去北京留学。(Sau khi suy nghĩ, tôi quyết định đi Bắc Kinh du học.)"
  },
  {
    "id": "w_hsk3_024",
    "hanzi": "相信",
    "pinyin": "xiāngxìn",
    "meaning": "Tin tưởng, tin cậy",
    "example": "我相信你一定能做得更好。(Tôi tin bạn nhất định có thể làm tốt hơn.)"
  },
  {
    "id": "w_hsk3_025",
    "hanzi": "了解",
    "pinyin": "liǎojiě",
    "meaning": "Hiểu rõ, tìm hiểu",
    "example": "我想深入了解中国文化。(Tôi muốn tìm hiểu sâu về văn hóa Trung Quốc.)"
  },
  {
    "id": "w_hsk3_026",
    "hanzi": "选择",
    "pinyin": "xuǎnzé",
    "meaning": "Lựa chọn, chọn lựa",
    "example": "面对困难，我们要做出正确的选择。(Đối mặt với khó khăn, chúng ta phải đưa ra lựa chọn đúng đắn.)"
  },
  {
    "id": "w_hsk3_027",
    "hanzi": "要求",
    "pinyin": "yāoqiú",
    "meaning": "Yêu cầu, đòi hỏi",
    "example": "老师对我们的要求很严格。(Thầy giáo có yêu cầu rất nghiêm khắc đối với chúng tôi.)"
  },
  {
    "id": "w_hsk3_028",
    "hanzi": "提高",
    "pinyin": "tígāo",
    "meaning": "Nâng cao, cải thiện",
    "example": "练习听力能提高汉语水平。(Luyện nghe có thể nâng cao trình độ tiếng Trung.)"
  },
  {
    "id": "w_hsk3_029",
    "hanzi": "练习",
    "pinyin": "liànxí",
    "meaning": "Luyện tập, bài tập",
    "example": "熟能生巧，多做练习很重要。(Trăm hay không bằng tay quen, làm nhiều bài tập rất quan trọng.)"
  },
  {
    "id": "w_hsk3_030",
    "hanzi": "复习",
    "pinyin": "fùxí",
    "meaning": "Ôn tập, xem lại",
    "example": "考试前我们要认真复习功课。(Trước kỳ thi chúng ta phải nghiêm túc ôn tập bài vở.)"
  },
  {
    "id": "w_hsk3_031",
    "hanzi": "习惯",
    "pinyin": "xíguàn",
    "meaning": "Thói quen, quen với",
    "example": "早睡早起是一个好习惯。(Ngủ sớm dậy sớm là một thói quen tốt.)"
  },
  {
    "id": "w_hsk3_032",
    "hanzi": "打算",
    "pinyin": "dǎsuàn",
    "meaning": "Dự định, tính toán",
    "example": "放假后你打算做什么？(Sau khi nghỉ lễ bạn dự định làm gì?)"
  },
  {
    "id": "w_hsk3_033",
    "hanzi": "愿意",
    "pinyin": "yuànyì",
    "meaning": "Sẵn lòng, bằng lòng",
    "example": "你愿意跟我一起去北京吗？(Bạn có bằng lòng cùng tôi đi Bắc Kinh không?)"
  },
  {
    "id": "w_hsk3_034",
    "hanzi": "认为",
    "pinyin": "rènwéi",
    "meaning": "Cho rằng, nghĩ rằng",
    "example": "我认为这个办法最有效。(Tôi cho rằng cách này là hiệu quả nhất.)"
  },
  {
    "id": "w_hsk3_035",
    "hanzi": "必须",
    "pinyin": "bìxū",
    "meaning": "Phải, bắt buộc phải",
    "example": "学生必须遵守学校纪律。(Học sinh bắt buộc phải tuân thủ kỷ luật nhà trường.)"
  },
  {
    "id": "w_hsk3_036",
    "hanzi": "应该",
    "pinyin": "yīnggāi",
    "meaning": "Nên, cần phải",
    "example": "身体不舒服应该去看医生。(Cơ thể không khỏe thì nên đi khám bác sĩ.)"
  },
  {
    "id": "w_hsk3_037",
    "hanzi": "成绩",
    "pinyin": "chéngjì",
    "meaning": "Thành tích, điểm số",
    "example": "这次考试他的成绩非常好。(Kỳ thi lần này thành tích của anh ấy rất tốt.)"
  },
  {
    "id": "w_hsk3_038",
    "hanzi": "机会",
    "pinyin": "jīhuì",
    "meaning": "Cơ hội, thời cơ",
    "example": "我们要珍惜每一个学习的机会。(Chúng ta phải trân trọng từng cơ hội học tập.)"
  },
  {
    "id": "w_hsk3_039",
    "hanzi": "经理",
    "pinyin": "jīnglǐ",
    "meaning": "Giám đốc, quản lý",
    "example": "李经理正在会议室开会。(Giám đốc Lý đang họp trong phòng họp.)"
  },
  {
    "id": "w_hsk3_040",
    "hanzi": "同事",
    "pinyin": "tóngshì",
    "meaning": "Đồng nghiệp",
    "example": "我和同事们相处得很融洽。(Tôi và các đồng nghiệp chung sống rất hòa thuận.)"
  },
  {
    "id": "w_hsk3_041",
    "hanzi": "邻居",
    "pinyin": "línjū",
    "meaning": "Hàng xóm, láng giềng",
    "example": "远亲不如近邻，邻居间要互相帮助。(Bán anh em xa mua láng giềng gần, hàng xóm nên giúp đỡ nhau.)"
  },
  {
    "id": "w_hsk3_042",
    "hanzi": "司机",
    "pinyin": "sījī",
    "meaning": "Tài xế, người lái xe",
    "example": "司机师傅开车很平稳。(Bác tài xế lái xe rất êm ái.)"
  },
  {
    "id": "w_hsk3_043",
    "hanzi": "护士",
    "pinyin": "hùshi",
    "meaning": "Y tá, điều dưỡng",
    "example": "医院里的护士工作很辛苦。(Các y tá trong bệnh viện làm việc rất vất vả.)"
  },
  {
    "id": "w_hsk3_044",
    "hanzi": "师傅",
    "pinyin": "shīfu",
    "meaning": "Thầy, bác thợ, sư phụ",
    "example": "师傅，请问去故宫怎么走？(Bác tài ơi, cho cháu hỏi đi đến Cố Cung đi đường nào ạ?)"
  },
  {
    "id": "w_hsk3_045",
    "hanzi": "信用卡",
    "pinyin": "xìnyòngkǎ",
    "meaning": "Thẻ tín dụng",
    "example": "在大型商场可以用信用卡付款。(Ở trung tâm thương mại lớn có thể thanh toán bằng thẻ tín dụng.)"
  },
  {
    "id": "w_hsk3_046",
    "hanzi": "护照",
    "pinyin": "hùzhào",
    "meaning": "Hộ chiếu",
    "example": "出国旅游必须带好护照。(Đi du lịch nước ngoài bắt buộc phải mang theo hộ chiếu.)"
  },
  {
    "id": "w_hsk3_047",
    "hanzi": "行李箱",
    "pinyin": "xínglixiāng",
    "meaning": "Va li hành lý",
    "example": "我的行李箱装满了衣服。(Chiếc va li hành lý của tôi chứa đầy quần áo.)"
  },
  {
    "id": "w_hsk3_048",
    "hanzi": "地铁",
    "pinyin": "dìtiě",
    "meaning": "Tàu điện ngầm",
    "example": "坐地铁出行既快又方便。(Đi tàu điện ngầm vừa nhanh lại vừa thuận tiện.)"
  },
  {
    "id": "w_hsk3_049",
    "hanzi": "公共汽车",
    "pinyin": "gōnggòng qìchē",
    "meaning": "Xe buýt công cộng",
    "example": "每天早晚我都坐公共汽车上下学。(Mỗi sáng và tối tôi đều đi xe buýt đi học.)"
  },
  {
    "id": "w_hsk3_050",
    "hanzi": "空调",
    "pinyin": "kōngtiáo",
    "meaning": "Điều hòa, máy lạnh",
    "example": "夏天开空调房间很凉快。(Mùa hè bật điều hòa căn phòng rất mát mẻ.)"
  },
  {
    "id": "w_hsk3_051",
    "hanzi": "冰箱",
    "pinyin": "bīngxiāng",
    "meaning": "Tủ lạnh",
    "example": "冰箱里放着很多新鲜水果。(Trong tủ lạnh có rất nhiều hoa quả tươi.)"
  },
  {
    "id": "w_hsk3_052",
    "hanzi": "菜单",
    "pinyin": "càidān",
    "meaning": "Thực đơn, menu",
    "example": "服务员，请给我们一份菜单。(Phục vụ ơi, xin mang cho chúng tôi một cuốn thực đơn.)"
  },
  {
    "id": "w_hsk3_053",
    "hanzi": "筷子",
    "pinyin": "kuàizi",
    "meaning": "Đũa, đôi đũa",
    "example": "中国人习惯用筷子吃饭。(Người Trung Quốc có thói quen dùng đũa ăn cơm.)"
  },
  {
    "id": "w_hsk3_054",
    "hanzi": "面包",
    "pinyin": "miànbāo",
    "meaning": "Bánh mì",
    "example": "早餐我喜欢吃面包喝牛奶。(Bữa sáng tôi thích ăn bánh mì uống sữa.)"
  },
  {
    "id": "w_hsk3_055",
    "hanzi": "蛋糕",
    "pinyin": "dàngāo",
    "meaning": "Bánh gato, bánh kem",
    "example": "祝你生日快乐，快来吃蛋糕吧！(Chúc bạn sinh nhật vui vẻ, mau lại ăn bánh kem nào!)"
  },
  {
    "id": "w_hsk3_056",
    "hanzi": "饮料",
    "pinyin": "yǐnliào",
    "meaning": "Đồ uống, nước giải khát",
    "example": "夏天喝冰饮料特别舒服。(Mùa hè uống đồ uống đá lạnh đặc biệt sảng khoái.)"
  },
  {
    "id": "w_hsk3_057",
    "hanzi": "啤酒",
    "pinyin": "píjiǔ",
    "meaning": "Bia",
    "example": "啤酒虽好，但不能喝太多。(Bia tuy ngon nhưng không nên uống quá nhiều.)"
  },
  {
    "id": "w_hsk3_058",
    "hanzi": "葡萄",
    "pinyin": "pútao",
    "meaning": "Nho, quả nho",
    "example": "这串葡萄又大又甜。(Chùm nho này vừa to lại vừa ngọt.)"
  },
  {
    "id": "w_hsk3_059",
    "hanzi": "香蕉",
    "pinyin": "xiāngjiāo",
    "meaning": "Chuối, quả chuối",
    "example": "吃香蕉对消化有好处。(Ăn chuối rất có lợi cho tiêu hóa.)"
  },
  {
    "id": "w_hsk3_060",
    "hanzi": "季节",
    "pinyin": "jìjié",
    "meaning": "Mùa, mùa vụ",
    "example": "一年四个季节，我最喜欢秋天。(Một năm bốn mùa, tôi thích mùa thu nhất.)"
  },
  {
    "id": "w_hsk3_061",
    "hanzi": "春天",
    "pinyin": "chūntiān",
    "meaning": "Mùa xuân",
    "example": "春天来了，花儿都开了。(Mùa xuân đến rồi, hoa đều đua nhau nở.)"
  },
  {
    "id": "w_hsk3_062",
    "hanzi": "夏天",
    "pinyin": "xiàtiān",
    "meaning": "Mùa hè",
    "example": "夏天的天气十分炎热。(Thời tiết mùa hè vô cùng oi bức.)"
  },
  {
    "id": "w_hsk3_063",
    "hanzi": "秋天",
    "pinyin": "qiūtiān",
    "meaning": "Mùa thu",
    "example": "秋天北京的红叶非常美丽。(Mùa thu lá đỏ ở Bắc Kinh vô cùng xinh đẹp.)"
  },
  {
    "id": "w_hsk3_064",
    "hanzi": "冬天",
    "pinyin": "dōngtiān",
    "meaning": "Mùa đông",
    "example": "冬天北方会下很大的雪。(Mùa đông miền Bắc tuyết rơi rất dày.)"
  },
  {
    "id": "w_hsk3_065",
    "hanzi": "太阳",
    "pinyin": "tàiyáng",
    "meaning": "Mặt trời",
    "example": "早上太阳从东方升起。(Buổi sáng mặt trời mọc ở hướng đông.)"
  },
  {
    "id": "w_hsk3_066",
    "hanzi": "月亮",
    "pinyin": "yuèliang",
    "meaning": "Mặt trăng",
    "example": "中秋节的月亮特别圆。(Mặt trăng đêm Trung thu đặc biệt tròn trịa.)"
  },
  {
    "id": "w_hsk3_067",
    "hanzi": "世界",
    "pinyin": "shìjiè",
    "meaning": "Thế giới",
    "example": "我想去看看外面的大世界。(Tôi muốn đi ngắm nhìn thế giới bao la bên ngoài.)"
  },
  {
    "id": "w_hsk3_068",
    "hanzi": "历史",
    "pinyin": "lìshǐ",
    "meaning": "Lịch sử",
    "example": "中国有着悠久的历史和文化。(Trung Quốc có lịch sử và văn hóa lâu đời.)"
  },
  {
    "id": "w_hsk3_069",
    "hanzi": "文化",
    "pinyin": "wénhuà",
    "meaning": "Văn hóa",
    "example": "学习一种语言就是了解一种文化。(Học một ngôn ngữ chính là tìm hiểu một nền văn hóa.)"
  },
  {
    "id": "w_hsk3_070",
    "hanzi": "环境",
    "pinyin": "huánjìng",
    "meaning": "Môi trường, hoàn cảnh",
    "example": "保护环境是每个人的责任。(Bảo vệ môi trường là trách nhiệm của mỗi người.)"
  },
  {
    "id": "w_hsk3_071",
    "hanzi": "音乐",
    "pinyin": "yīnyuè",
    "meaning": "Âm nhạc",
    "example": "优美的音乐让人心情放松。(Âm nhạc êm dịu khiến tâm trạng con người thư thái.)"
  },
  {
    "id": "w_hsk3_072",
    "hanzi": "体育",
    "pinyin": "tǐyù",
    "meaning": "Thể dục, thể thao",
    "example": "经常参加体育活动能强身健体。(Thường xuyên tham gia hoạt động thể thao giúp rèn luyện cơ thể.)"
  },
  {
    "id": "w_hsk3_073",
    "hanzi": "比赛",
    "pinyin": "bǐsài",
    "meaning": "Cuộc thi, trận đấu",
    "example": "昨天的足球比赛太精彩了！(Trận đấu bóng đá hôm qua quá tuyệt vời!)"
  },
  {
    "id": "w_hsk3_074",
    "hanzi": "办法",
    "pinyin": "bànfǎ",
    "meaning": "Biện pháp, cách làm",
    "example": "遇到困难要积极想办法。(Gặp khó khăn thì phải tích cực tìm biện pháp.)"
  },
  {
    "id": "w_hsk3_075",
    "hanzi": "关系",
    "pinyin": "guānxi",
    "meaning": "Quan hệ, mối quan hệ",
    "example": "我们两家关系一直很好。(Mối quan hệ giữa hai nhà chúng tôi luôn rất tốt.)"
  },
  {
    "id": "w_hsk3_076",
    "hanzi": "作用",
    "pinyin": "zuòyòng",
    "meaning": "Tác dụng, vai trò",
    "example": "这种药对感冒有很好的作用。(Loại thuốc này có tác dụng rất tốt đối với bệnh cảm.)"
  },
  {
    "id": "w_hsk3_077",
    "hanzi": "简单",
    "pinyin": "jiǎndān",
    "meaning": "Đơn giản",
    "example": "这个问题其实很简单。(Vấn đề này thực ra rất đơn giản.)"
  },
  {
    "id": "w_hsk3_078",
    "hanzi": "容易",
    "pinyin": "róngyì",
    "meaning": "Dễ dàng",
    "example": "学好一门外语不容易。(Học giỏi một ngoại ngữ không hề dễ dàng.)"
  },
  {
    "id": "w_hsk3_079",
    "hanzi": "困难",
    "pinyin": "kùnnan",
    "meaning": "Khó khăn",
    "example": "再大的困难也能克服。(Khó khăn lớn đến mấy cũng có thể vượt qua.)"
  },
  {
    "id": "w_hsk3_080",
    "hanzi": "清楚",
    "pinyin": "qīngchu",
    "meaning": "Rõ ràng, hiểu rõ",
    "example": "请你说得清楚一点儿。(Xin bạn hãy nói rõ ràng hơn một chút.)"
  },
  {
    "id": "w_hsk3_081",
    "hanzi": "干净",
    "pinyin": "gānjìng",
    "meaning": "Sạch sẽ",
    "example": "教室被打扫得干干净净。(Lớp học được quét dọn sạch sẽ tinh tươm.)"
  },
  {
    "id": "w_hsk3_082",
    "hanzi": "渴",
    "pinyin": "kě",
    "meaning": "Khát nước",
    "example": "跑完步我觉得很渴。(Chạy bộ xong tôi cảm thấy rất khát.)"
  },
  {
    "id": "w_hsk3_083",
    "hanzi": "饿",
    "pinyin": "è",
    "meaning": "Đói",
    "example": "忙了一上午，肚子饿了。(Bận rộn cả buổi sáng, bụng đói meo rồi.)"
  },
  {
    "id": "w_hsk3_084",
    "hanzi": "饱",
    "pinyin": "bǎo",
    "meaning": "No",
    "example": "今天吃得很饱，谢谢招待。(Hôm nay tôi ăn rất no, cảm ơn sự tiếp đón.)"
  },
  {
    "id": "w_hsk3_085",
    "hanzi": "疼",
    "pinyin": "téng",
    "meaning": "Đau",
    "example": "他头疼得厉害，需要休息。(Anh ấy bị đau đầu dữ dội, cần được nghỉ ngơi.)"
  },
  {
    "id": "w_hsk3_086",
    "hanzi": "瘦",
    "pinyin": "shòu",
    "meaning": "Gầy, ốm",
    "example": "最近工作太累，他瘦了不少。(Dạo này công việc quá mệt, anh ấy gầy đi trông thấy.)"
  },
  {
    "id": "w_hsk3_087",
    "hanzi": "胖",
    "pinyin": "pàng",
    "meaning": "Béo, mập",
    "example": "坚持锻炼才能避免发胖。(Kiên trì tập luyện mới tránh bị tăng cân.)"
  },
  {
    "id": "w_hsk3_088",
    "hanzi": "矮",
    "pinyin": "ǎi",
    "meaning": "Thấp, lùn",
    "example": "弟弟比哥哥矮一点儿。(Em trai thấp hơn anh trai một chút.)"
  },
  {
    "id": "w_hsk3_089",
    "hanzi": "迟到",
    "pinyin": "chídào",
    "meaning": "Đến muộn, đi trễ",
    "example": "上学不要迟到。(Đi học không được đi muộn nhé.)"
  },
  {
    "id": "w_hsk3_090",
    "hanzi": "借",
    "pinyin": "jiè",
    "meaning": "Mượn, vay, cho mượn",
    "example": "我想去图书馆借几本中文书。(Tôi muốn đến thư viện mượn vài cuốn sách tiếng Trung.)"
  },
  {
    "id": "w_hsk3_091",
    "hanzi": "还",
    "pinyin": "huán",
    "meaning": "Trả lại, hoàn trả",
    "example": "借的书记得按时归还。(Sách đã mượn nhớ trả đúng hạn nhé.)"
  },
  {
    "id": "w_hsk3_092",
    "hanzi": "搬",
    "pinyin": "bān",
    "meaning": "Dọn, khiêng, chuyển (nhà)",
    "example": "下个星期我们要搬新家了。(Tuần tới chúng tôi sắp chuyển sang nhà mới rồi.)"
  },
  {
    "id": "w_hsk3_093",
    "hanzi": "接",
    "pinyin": "jiē",
    "meaning": "Đón, tiếp nhận, nghe (điện thoại)",
    "example": "我去机场接从北京来的朋友。(Tôi đi sân bay đón người bạn đến từ Bắc Kinh.)"
  },
  {
    "id": "w_hsk3_094",
    "hanzi": "拿",
    "pinyin": "ná",
    "meaning": "Cầm, lấy",
    "example": "请帮我拿一下桌上的书包。(Làm ơn cầm giúp tôi chiếc cặp sách trên bàn.)"
  },
  {
    "id": "w_hsk3_095",
    "hanzi": "放",
    "pinyin": "fàng",
    "meaning": "Đặt, để, thả",
    "example": "请把书放在桌子上。(Xin hãy đặt sách lên trên bàn.)"
  },
  {
    "id": "w_hsk3_096",
    "hanzi": "挂",
    "pinyin": "guà",
    "meaning": "Treo, mắc, dập máy",
    "example": "墙上挂着一张世界地图。(Trên tường có treo một tấm bản đồ thế giới.)"
  },
  {
    "id": "w_hsk3_097",
    "hanzi": "洗",
    "pinyin": "xǐ",
    "meaning": "Rửa, giặt",
    "example": "饭前一定要认真洗手。(Trước bữa ăn nhất định phải rửa tay cẩn thận.)"
  },
  {
    "id": "w_hsk3_098",
    "hanzi": "刷牙",
    "pinyin": "shuāyá",
    "meaning": "Đánh răng",
    "example": "早晚刷牙能保护牙齿健康。(Đánh răng sáng tối giúp bảo vệ hàm răng khỏe mạnh.)"
  },
  {
    "id": "w_hsk3_099",
    "hanzi": "变化",
    "pinyin": "biànhuà",
    "meaning": "Biến đổi, sự thay đổi",
    "example": "几年不见，家乡的变化太大了！(Mấy năm không gặp, quê hương thay đổi lớn quá!)"
  },
  {
    "id": "w_hsk3_100",
    "hanzi": "结束",
    "pinyin": "jiéshù",
    "meaning": "Kết thúc, chấm dứt",
    "example": "会议大概在十一点结束。(Cuộc họp dự kiến kết thúc vào khoảng 11 giờ.)"
  },
  {
    "id": "w_hsk3_101",
    "hanzi": "刚才",
    "pinyin": "gāngcái",
    "meaning": "Vừa nãy, ban nãy",
    "example": "刚才你在跟谁通电话？(Vừa nãy bạn đang gọi điện thoại với ai thế?)"
  },
  {
    "id": "w_hsk3_102",
    "hanzi": "马上",
    "pinyin": "mǎshàng",
    "meaning": "Ngay lập tức, tức thì",
    "example": "我马上就到，请稍等。(Tôi đến ngay đây, xin vui lòng đợi một chút.)"
  },
  {
    "id": "w_hsk3_103",
    "hanzi": "一直",
    "pinyin": "yìzhí",
    "meaning": "Luôn luôn, thẳng một mạch",
    "example": "沿着这条路一直往前走就到了。(Cứ đi thẳng men theo con đường này là tới.)"
  },
  {
    "id": "w_hsk3_104",
    "hanzi": "总是",
    "pinyin": "zǒngshì",
    "meaning": "Luôn luôn, lúc nào cũng",
    "example": "他总是第一个来到教室。(Cậu ấy luôn là người đầu tiên đến lớp.)"
  },
  {
    "id": "w_hsk3_105",
    "hanzi": "经常",
    "pinyin": "jīngcháng",
    "meaning": "Thường xuyên, hay",
    "example": "我们经常去图书馆自习。(Chúng tôi thường xuyên đến thư viện tự học.)"
  },
  {
    "id": "w_hsk3_106",
    "hanzi": "突然",
    "pinyin": "tūrán",
    "meaning": "Đột nhiên, bất ngờ",
    "example": "天突然下起了大雨。(Trời đột nhiên đổ cơn mưa to.)"
  },
  {
    "id": "w_hsk3_107",
    "hanzi": "一边",
    "pinyin": "yìbiān",
    "meaning": "Vừa... vừa...",
    "example": "他喜欢一边听音乐一边做作业。(Cậu ấy thích vừa nghe nhạc vừa làm bài tập.)"
  },
  {
    "id": "w_hsk3_108",
    "hanzi": "如果",
    "pinyin": "rúguǒ",
    "meaning": "Nếu, nếu như",
    "example": "如果有不懂的地方，请随时问我。(Nếu có chỗ nào không hiểu, xin cứ hỏi tôi bất cứ lúc nào.)"
  },
  {
    "id": "w_hsk3_109",
    "hanzi": "不但",
    "pinyin": "búdàn",
    "meaning": "Không những, không chỉ",
    "example": "这双鞋不但漂亮，而且很舒服。(Đôi giày này không những đẹp mà còn rất êm ái.)"
  },
  {
    "id": "w_hsk3_110",
    "hanzi": "而且",
    "pinyin": "érqiě",
    "meaning": "Mà còn, hơn nữa",
    "example": "他汉语说得好，而且会写书法。(Anh ấy nói tiếng Trung giỏi mà còn biết viết thư pháp.)"
  },
  {
    "id": "w_hsk3_111",
    "hanzi": "关于",
    "pinyin": "guānyú",
    "meaning": "Về, đối với",
    "example": "关于这个问题，我们下次再讨论。(Về vấn đề này, lần tới chúng ta sẽ thảo luận tiếp.)"
  }
];

  const DEFAULT_SAMPLE_WORDS = [
  {
    "id": "w_hsk1_001",
    "hanzi": "你",
    "pinyin": "nǐ",
    "meaning": "Bạn, anh, chị (ngôi thứ 2 số ít)",
    "example": "你好，很高兴认识你。(Chào bạn, rất vui được quen biết bạn.)"
  },
  {
    "id": "w_hsk1_002",
    "hanzi": "好",
    "pinyin": "hǎo",
    "meaning": "Tốt, đẹp, khỏe, hay",
    "example": "今天天气很好。(Thời tiết hôm nay rất đẹp.)"
  },
  {
    "id": "w_hsk1_003",
    "hanzi": "您",
    "pinyin": "nín",
    "meaning": "Ngài, ông, bà (kính ngữ của 你)",
    "example": "老师，您好！(Em chào thầy/cô ạ!)"
  },
  {
    "id": "w_hsk1_004",
    "hanzi": "谢谢",
    "pinyin": "xièxie",
    "meaning": "Cảm ơn",
    "example": "谢谢你的帮助。(Cảm ơn sự giúp đỡ của bạn.)"
  },
  {
    "id": "w_hsk1_005",
    "hanzi": "不客气",
    "pinyin": "bú kèqi",
    "meaning": "Không có gì, đừng khách sáo",
    "example": "不用谢，不客气。(Không cần cảm ơn, đừng khách khí.)"
  },
  {
    "id": "w_hsk1_006",
    "hanzi": "再见",
    "pinyin": "zàijiàn",
    "meaning": "Tạm biệt",
    "example": "明天见，再见！(Mai gặp lại, tạm biệt!)"
  },
  {
    "id": "w_hsk1_007",
    "hanzi": "请",
    "pinyin": "qǐng",
    "meaning": "Mời, xin vui lòng",
    "example": "请坐，请喝茶。(Xin mời ngồi, mời uống trà.)"
  },
  {
    "id": "w_hsk1_008",
    "hanzi": "对不起",
    "pinyin": "duìbuqǐ",
    "meaning": "Xin lỗi",
    "example": "对不起，我迟到了。(Xin lỗi, tôi đến muộn rồi.)"
  },
  {
    "id": "w_hsk1_009",
    "hanzi": "没关系",
    "pinyin": "méi guānxi",
    "meaning": "Không có gì, không sao đâu",
    "example": "没关系，别担心。(Không sao đâu, đừng lo lắng.)"
  },
  {
    "id": "w_hsk1_010",
    "hanzi": "是",
    "pinyin": "shì",
    "meaning": "Là, vâng, phải",
    "example": "我是越南人。(Tôi là người Việt Nam.)"
  },
  {
    "id": "w_hsk1_011",
    "hanzi": "不",
    "pinyin": "bù",
    "meaning": "Không, chẳng",
    "example": "我不是老师，我是学生。(Tôi không phải giáo viên, tôi là học sinh.)"
  },
  {
    "id": "w_hsk1_012",
    "hanzi": "我",
    "pinyin": "wǒ",
    "meaning": "Tôi, ta, mình (ngôi thứ nhất)",
    "example": "我喜欢学习汉语。(Tôi thích học tiếng Trung.)"
  },
  {
    "id": "w_hsk1_013",
    "hanzi": "我们",
    "pinyin": "wǒmen",
    "meaning": "Chúng tôi, chúng ta",
    "example": "Chúng tôi đều là bạn tốt。(我们都是好朋友。)"
  },
  {
    "id": "w_hsk1_014",
    "hanzi": "他",
    "pinyin": "tā",
    "meaning": "Anh ấy, ông ấy, cậu ấy",
    "example": "他是我的汉语老师。(Thầy ấy là giáo viên tiếng Trung của tôi.)"
  },
  {
    "id": "w_hsk1_015",
    "hanzi": "她",
    "pinyin": "tā",
    "meaning": "Cô ấy, bà ấy, chị ấy",
    "example": "她非常漂亮。(Cô ấy rất xinh đẹp.)"
  },
  {
    "id": "w_hsk1_016",
    "hanzi": "它",
    "pinyin": "tā",
    "meaning": "Nó (chỉ đồ vật, con vật)",
    "example": "这是小猫，它很可爱。(Đây là con mèo con, nó rất đáng yêu.)"
  },
  {
    "id": "w_hsk1_017",
    "hanzi": "这",
    "pinyin": "zhè",
    "meaning": "Đây, này",
    "example": "这是我的汉语书。(Đây là sách tiếng Trung của tôi.)"
  },
  {
    "id": "w_hsk1_018",
    "hanzi": "那",
    "pinyin": "nà",
    "meaning": "Đó, kia",
    "example": "那是谁的电脑？(Kia là máy tính của ai?)"
  },
  {
    "id": "w_hsk1_019",
    "hanzi": "哪",
    "pinyin": "nǎ",
    "meaning": "Nào, đâu",
    "example": "你想去哪个地方？(Bạn muốn đi nơi nào?)"
  },
  {
    "id": "w_hsk1_020",
    "hanzi": "谁",
    "pinyin": "shéi",
    "meaning": "Ai",
    "example": "谁是你的班长？(Ai là lớp trưởng của bạn?)"
  },
  {
    "id": "w_hsk1_021",
    "hanzi": "什么",
    "pinyin": "shénme",
    "meaning": "Cái gì",
    "example": "你叫什么名字？(Bạn tên là gì?)"
  },
  {
    "id": "w_hsk1_022",
    "hanzi": "多少",
    "pinyin": "duōshao",
    "meaning": "Bao nhiêu",
    "example": "这本书多少钱？(Quyển sách này bao nhiêu tiền?)"
  },
  {
    "id": "w_hsk1_023",
    "hanzi": "几",
    "pinyin": "jǐ",
    "meaning": "Mấy, vài",
    "example": "你家有几口人？(Nhà bạn có mấy người?)"
  },
  {
    "id": "w_hsk1_024",
    "hanzi": "怎么",
    "pinyin": "zěnme",
    "meaning": "Như thế nào, sao, làm sao",
    "example": "这个字怎么读？(Chữ này đọc như thế nào?)"
  },
  {
    "id": "w_hsk1_025",
    "hanzi": "怎么样",
    "pinyin": "zěnmeyàng",
    "meaning": "Thế nào, ra sao",
    "example": "你觉得这本书怎么样？(Bạn thấy cuốn sách này thế nào?)"
  },
  {
    "id": "w_hsk1_026",
    "hanzi": "一",
    "pinyin": "yī",
    "meaning": "Một (1)",
    "example": "我有一个好朋友。(Tôi có một người bạn tốt.)"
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
    "hanzi": "三",
    "pinyin": "sān",
    "meaning": "Ba (3)",
    "example": "三天后我们去北京。(Ba ngày nữa chúng tôi đi Bắc Kinh.)"
  },
  {
    "id": "w_hsk1_029",
    "hanzi": "四",
    "pinyin": "sì",
    "meaning": "Bốn (4)",
    "example": "一年有四个季节。(Một năm có bốn mùa.)"
  },
  {
    "id": "w_hsk1_030",
    "hanzi": "五",
    "pinyin": "wǔ",
    "meaning": "Năm (5)",
    "example": "今天星期五。(Hôm nay là thứ Sáu.)"
  },
  {
    "id": "w_hsk1_031",
    "hanzi": "六",
    "pinyin": "liù",
    "meaning": "Sáu (6)",
    "example": "房间里有六个人。(Trong phòng có sáu người.)"
  },
  {
    "id": "w_hsk1_032",
    "hanzi": "七",
    "pinyin": "qī",
    "meaning": "Bảy (7)",
    "example": "一个星期有七天。(Một tuần có bảy ngày.)"
  },
  {
    "id": "w_hsk1_033",
    "hanzi": "八",
    "pinyin": "bā",
    "meaning": "Tám (8)",
    "example": "他早上八点去上课。(Anh ấy đi học lúc 8 giờ sáng.)"
  },
  {
    "id": "w_hsk1_034",
    "hanzi": "九",
    "pinyin": "jiǔ",
    "meaning": "Chín (9)",
    "example": "现在是九点半。(Bây giờ là 9 giờ rưỡi.)"
  },
  {
    "id": "w_hsk1_035",
    "hanzi": "十",
    "pinyin": "shí",
    "meaning": "Mười (10)",
    "example": "这个苹果十块钱。(Quả táo này mười tệ.)"
  },
  {
    "id": "w_hsk1_036",
    "hanzi": "零",
    "pinyin": "líng",
    "meaning": "Số không (0)",
    "example": "我的房间号是三零五。(Số phòng của tôi là 305.)"
  },
  {
    "id": "w_hsk1_037",
    "hanzi": "个",
    "pinyin": "gè",
    "meaning": "Cái, chiếc (lượng từ phổ biến)",
    "example": "我买了一个西瓜。(Tôi đã mua một quả dưa hấu.)"
  },
  {
    "id": "w_hsk1_038",
    "hanzi": "岁",
    "pinyin": "suì",
    "meaning": "Tuổi",
    "example": "我弟弟今年十岁。(Em trai tôi năm nay 10 tuổi.)"
  },
  {
    "id": "w_hsk1_039",
    "hanzi": "块",
    "pinyin": "kuài",
    "meaning": "Đồng, tệ (đơn vị tiền tệ)",
    "example": "这件衣服五十块。(Bộ quần áo này 50 tệ.)"
  },
  {
    "id": "w_hsk1_040",
    "hanzi": "本",
    "pinyin": "běn",
    "meaning": "Quyển, cuốn (sách, vở)",
    "example": "我买了两本书。(Tôi đã mua hai cuốn sách.)"
  },
  {
    "id": "w_hsk1_041",
    "hanzi": "些",
    "pinyin": "xiē",
    "meaning": "Một số, một vài",
    "example": "桌子上有一些水果。(Trên bàn có một vài loại hoa quả.)"
  },
  {
    "id": "w_hsk1_042",
    "hanzi": "点",
    "pinyin": "diǎn",
    "meaning": "Giờ, chút, điểm",
    "example": "现在几点了？(Bây giờ là mấy giờ rồi?)"
  },
  {
    "id": "w_hsk1_043",
    "hanzi": "年",
    "pinyin": "nián",
    "meaning": "Năm",
    "example": "我学汉语学了一年。(Tôi học tiếng Trung được một năm rồi.)"
  },
  {
    "id": "w_hsk1_044",
    "hanzi": "月",
    "pinyin": "yuè",
    "meaning": "Tháng",
    "example": "我的生日是八月五日。(Sinh nhật của tôi là ngày 5 tháng 8.)"
  },
  {
    "id": "w_hsk1_045",
    "hanzi": "日",
    "pinyin": "rì",
    "meaning": "Ngày, mặt trời",
    "example": "今天是十月一日。(Hôm nay là ngày 1 tháng 10.)"
  },
  {
    "id": "w_hsk1_046",
    "hanzi": "星期",
    "pinyin": "xīngqī",
    "meaning": "Tuần, thứ",
    "example": "星期天你去做什么？(Chủ nhật bạn đi làm gì?)"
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
    "hanzi": "明天",
    "pinyin": "míngtiān",
    "meaning": "Ngày mai",
    "example": "明天我们一起去商店。(Ngày mai chúng ta cùng đi cửa hàng nhé.)"
  },
  {
    "id": "w_hsk1_049",
    "hanzi": "昨天",
    "pinyin": "zuótiān",
    "meaning": "Hôm qua",
    "example": "昨天你去哪里了？(Hôm qua bạn đã đi đâu thế?)"
  },
  {
    "id": "w_hsk1_050",
    "hanzi": "上午",
    "pinyin": "shàngwǔ",
    "meaning": "Buổi sáng (trước 12h)",
    "example": "上午九点我有课。(9 giờ sáng tôi có tiết học.)"
  },
  {
    "id": "w_hsk1_051",
    "hanzi": "中午",
    "pinyin": "zhōngwǔ",
    "meaning": "Buổi trưa",
    "example": "中午我们一起吃米饭。(Buổi trưa chúng mình cùng ăn cơm nhé.)"
  },
  {
    "id": "w_hsk1_052",
    "hanzi": "下午",
    "pinyin": "xiàwǔ",
    "meaning": "Buổi chiều",
    "example": "下午我去图书馆。(Buổi chiều tôi đi thư viện.)"
  },
  {
    "id": "w_hsk1_053",
    "hanzi": "爸爸",
    "pinyin": "bàba",
    "meaning": "Bố, ba, cha",
    "example": "我爸爸是医生。(Bố tôi là bác sĩ.)"
  },
  {
    "id": "w_hsk1_054",
    "hanzi": "妈妈",
    "pinyin": "māma",
    "meaning": "Mẹ, má",
    "example": "我妈妈做的菜很好吃。(Món mẹ tôi nấu rất ngon.)"
  },
  {
    "id": "w_hsk1_055",
    "hanzi": "儿子",
    "pinyin": "érzi",
    "meaning": "Con trai",
    "example": "他的儿子正在做作业。(Con trai của anh ấy đang làm bài tập.)"
  },
  {
    "id": "w_hsk1_056",
    "hanzi": "女儿",
    "pinyin": "nǚ'ér",
    "meaning": "Con gái",
    "example": "我有一个可爱的女儿。(Tôi có một cô con gái đáng yêu.)"
  },
  {
    "id": "w_hsk1_057",
    "hanzi": "老师",
    "pinyin": "lǎoshī",
    "meaning": "Giáo viên, thầy cô giáo",
    "example": "李老师对学生很好。(Thầy Lý đối xử với học sinh rất tốt.)"
  },
  {
    "id": "w_hsk1_058",
    "hanzi": "学生",
    "pinyin": "xuésheng",
    "meaning": "Học sinh, sinh viên",
    "example": "学校里有很多学生。(Trong trường có rất nhiều học sinh.)"
  },
  {
    "id": "w_hsk1_059",
    "hanzi": "同学",
    "pinyin": "tóngxué",
    "meaning": "Bạn cùng lớp, bạn học",
    "example": "我们是大学同学。(Chúng tôi là bạn cùng học đại học.)"
  },
  {
    "id": "w_hsk1_060",
    "hanzi": "朋友",
    "pinyin": "péngyou",
    "meaning": "Bạn bè, người bạn",
    "example": "他是我的好朋友。(Cậu ấy là người bạn tốt của tôi.)"
  },
  {
    "id": "w_hsk1_061",
    "hanzi": "医生",
    "pinyin": "yīshēng",
    "meaning": "Bác sĩ",
    "example": "生病了要去医院看医生。(Bị ốm thì phải đến bệnh viện khám bác sĩ.)"
  },
  {
    "id": "w_hsk1_062",
    "hanzi": "先生",
    "pinyin": "xiānsheng",
    "meaning": "Ông, ngài, quý ông",
    "example": "王先生在办公室吗？(Ông Vương có ở văn phòng không?)"
  },
  {
    "id": "w_hsk1_063",
    "hanzi": "小姐",
    "pinyin": "xiǎojiě",
    "meaning": "Cô gái, tiểu thư, chị",
    "example": "那位小姐真漂亮。(Cô gái kia thật xinh đẹp.)"
  },
  {
    "id": "w_hsk1_064",
    "hanzi": "人",
    "pinyin": "rén",
    "meaning": "Người",
    "example": "商场里有很多人。(Trong trung tâm thương mại có rất nhiều người.)"
  },
  {
    "id": "w_hsk1_065",
    "hanzi": "名字",
    "pinyin": "míngzi",
    "meaning": "Tên, họ tên",
    "example": "请写下你的名字。(Xin vui lòng viết tên của bạn xuống.)"
  },
  {
    "id": "w_hsk1_066",
    "hanzi": "书",
    "pinyin": "shū",
    "meaning": "Sách, cuốn sách",
    "example": "我每天都看书。(Mỗi ngày tôi đều đọc sách.)"
  },
  {
    "id": "w_hsk1_067",
    "hanzi": "水",
    "pinyin": "shuǐ",
    "meaning": "Nước",
    "example": "多喝热水对身体好。(Uống nhiều nước ấm rất tốt cho cơ thể.)"
  },
  {
    "id": "w_hsk1_068",
    "hanzi": "茶",
    "pinyin": "chá",
    "meaning": "Trà, chè",
    "example": "中国人很喜欢喝茶。(Người Trung Quốc rất thích uống trà.)"
  },
  {
    "id": "w_hsk1_069",
    "hanzi": "米饭",
    "pinyin": "mǐfàn",
    "meaning": "Cơm",
    "example": "今天中午我们吃米饭。(Trưa nay chúng tôi ăn cơm.)"
  },
  {
    "id": "w_hsk1_070",
    "hanzi": "苹果",
    "pinyin": "píngguǒ",
    "meaning": "Quả táo",
    "example": "你想吃苹果吗？(Bạn có muốn ăn táo không?)"
  },
  {
    "id": "w_hsk1_071",
    "hanzi": "飞机",
    "pinyin": "fēijī",
    "meaning": "Máy bay",
    "example": "我们坐飞机去中国。(Chúng tôi đi máy bay đến Trung Quốc.)"
  },
  {
    "id": "w_hsk1_072",
    "hanzi": "出租车",
    "pinyin": "chūzūchē",
    "meaning": "Xe taxi",
    "example": "我坐出租车去火车站。(Tôi đi taxi đến nhà ga xe lửa.)"
  },
  {
    "id": "w_hsk1_073",
    "hanzi": "电视",
    "pinyin": "diànshì",
    "meaning": "Ti vi, truyền hình",
    "example": "晚上我和家人一起看电视。(Buổi tối tôi xem tivi cùng gia đình.)"
  },
  {
    "id": "w_hsk1_074",
    "hanzi": "电脑",
    "pinyin": "diànnǎo",
    "meaning": "Máy tính",
    "example": "我用电脑学习和工作。(Tôi dùng máy tính để học tập và làm việc.)"
  },
  {
    "id": "w_hsk1_075",
    "hanzi": "电影",
    "pinyin": "diànyǐng",
    "meaning": "Phim, điện ảnh",
    "example": "周末我们去看电影吧。(Cuối tuần chúng mình đi xem phim đi.)"
  },
  {
    "id": "w_hsk1_076",
    "hanzi": "天气",
    "pinyin": "tiānqì",
    "meaning": "Thời tiết",
    "example": "今天天气怎么样？(Thời tiết hôm nay thế nào?)"
  },
  {
    "id": "w_hsk1_077",
    "hanzi": "猫",
    "pinyin": "māo",
    "meaning": "Con mèo",
    "example": "我家有一只小花猫。(Nhà tôi có một chú mèo hoa.)"
  },
  {
    "id": "w_hsk1_078",
    "hanzi": "狗",
    "pinyin": "gǒu",
    "meaning": "Con chó",
    "example": "那只小狗非常聪明。(Chú chó con kia rất thông minh.)"
  },
  {
    "id": "w_hsk1_079",
    "hanzi": "东西",
    "pinyin": "dōngxi",
    "meaning": "Đồ đạc, vật phẩm, thứ",
    "example": "你去商店买了什么东西？(Bạn đi cửa hàng mua những thứ gì thế?)"
  },
  {
    "id": "w_hsk1_080",
    "hanzi": "家",
    "pinyin": "jiā",
    "meaning": "Nhà, gia đình",
    "example": "我家就在学校旁边。(Nhà tôi ở ngay cạnh trường học.)"
  },
  {
    "id": "w_hsk1_081",
    "hanzi": "学校",
    "pinyin": "xuéxiào",
    "meaning": "Trường học",
    "example": "我们的学校很漂亮。(Trường học của chúng tôi rất đẹp.)"
  },
  {
    "id": "w_hsk1_082",
    "hanzi": "饭馆",
    "pinyin": "fànguǎn",
    "meaning": "Nhà hàng, quán ăn",
    "example": "这家饭馆的菜很好吃。(Món ăn của quán này rất ngon.)"
  },
  {
    "id": "w_hsk1_083",
    "hanzi": "商店",
    "pinyin": "shāngdiàn",
    "meaning": "Cửa hàng, tiệm",
    "example": "我想去商店买水。(Tôi muốn đi cửa hàng mua nước.)"
  },
  {
    "id": "w_hsk1_084",
    "hanzi": "医院",
    "pinyin": "yīyuàn",
    "meaning": "Bệnh viện",
    "example": "我妈妈在医院工作。(Mẹ tôi làm việc ở bệnh viện.)"
  },
  {
    "id": "w_hsk1_085",
    "hanzi": "火车站",
    "pinyin": "huǒchēzhàn",
    "meaning": "Ga xe lửa, bến tàu hỏa",
    "example": "火车站离这里不远。(Ga xe lửa cách đây không xa.)"
  },
  {
    "id": "w_hsk1_086",
    "hanzi": "中国",
    "pinyin": "Zhōngguó",
    "meaning": "Trung Quốc",
    "example": "我想去中国旅游。(Tôi muốn đi Trung Quốc du lịch.)"
  },
  {
    "id": "w_hsk1_087",
    "hanzi": "北京",
    "pinyin": "Běijīng",
    "meaning": "Bắc Kinh",
    "example": "北京是中国的首都。(Bắc Kinh là thủ đô của Trung Quốc.)"
  },
  {
    "id": "w_hsk1_088",
    "hanzi": "看",
    "pinyin": "kàn",
    "meaning": "Xem, nhìn, ngắm, đọc",
    "example": "请看黑板上的字。(Xin mời nhìn chữ trên bảng.)"
  },
  {
    "id": "w_hsk1_089",
    "hanzi": "听",
    "pinyin": "tīng",
    "meaning": "Nghe",
    "example": "你在听什么音乐？(Bạn đang nghe nhạc gì thế?)"
  },
  {
    "id": "w_hsk1_090",
    "hanzi": "说话",
    "pinyin": "shuōhuà",
    "meaning": "Nói chuyện, nói",
    "example": "上课请不要说话。(Trong giờ học xin đừng nói chuyện.)"
  },
  {
    "id": "w_hsk1_091",
    "hanzi": "读",
    "pinyin": "dú",
    "meaning": "Đọc",
    "example": "跟我一起读这个生词。(Cùng đọc từ mới này theo tôi.)"
  },
  {
    "id": "w_hsk1_092",
    "hanzi": "写",
    "pinyin": "xiě",
    "meaning": "Viết",
    "example": "他在写汉字。(Cậu ấy đang viết chữ Hán.)"
  },
  {
    "id": "w_hsk1_093",
    "hanzi": "看见",
    "pinyin": "kànjiàn",
    "meaning": "Nhìn thấy, trông thấy",
    "example": "你看见我的手机了吗？(Bạn có nhìn thấy điện thoại của tôi đâu không?)"
  },
  {
    "id": "w_hsk1_094",
    "hanzi": "叫",
    "pinyin": "jiào",
    "meaning": "Kêu, gọi, tên là",
    "example": "我叫王明。(Tôi tên là Vương Minh.)"
  },
  {
    "id": "w_hsk1_095",
    "hanzi": "买",
    "pinyin": "mǎi",
    "meaning": "Mua",
    "example": "我想买一台新电脑。(Tôi muốn mua một chiếc máy tính mới.)"
  },
  {
    "id": "w_hsk1_096",
    "hanzi": "开",
    "pinyin": "kāi",
    "meaning": "Mở, lái xe, bật",
    "example": "爸爸每天开车去上班。(Bố lái xe đi làm mỗi ngày.)"
  },
  {
    "id": "w_hsk1_097",
    "hanzi": "坐",
    "pinyin": "zuò",
    "meaning": "Ngồi, đi (tàu, xe)",
    "example": "请坐在这里等一下。(Xin mời ngồi đây chờ một lát.)"
  },
  {
    "id": "w_hsk1_098",
    "hanzi": "住",
    "pinyin": "zhù",
    "meaning": "Ở, cư trú, sinh sống",
    "example": "你住在哪里？(Bạn sống ở đâu?)"
  },
  {
    "id": "w_hsk1_099",
    "hanzi": "学习",
    "pinyin": "xuéxí",
    "meaning": "Học tập, học",
    "example": "我们要好好学习。(Chúng ta phải học tập thật tốt.)"
  },
  {
    "id": "w_hsk1_100",
    "hanzi": "工作",
    "pinyin": "gōngzuò",
    "meaning": "Công việc, làm việc",
    "example": "你喜欢你的工作吗？(Bạn có thích công việc của mình không?)"
  },
  {
    "id": "w_hsk1_101",
    "hanzi": "爱",
    "pinyin": "ài",
    "meaning": "Yêu, thích",
    "example": "我爱我的爸爸妈妈。(Tôi yêu bố mẹ của tôi.)"
  },
  {
    "id": "w_hsk1_102",
    "hanzi": "喜欢",
    "pinyin": "xǐhuan",
    "meaning": "Thích, ưa thích",
    "example": "我喜欢听中国音乐。(Tôi thích nghe nhạc Trung Quốc.)"
  },
  {
    "id": "w_hsk1_103",
    "hanzi": "想",
    "pinyin": "xiǎng",
    "meaning": "Muốn, nhớ, suy nghĩ",
    "example": "我想喝一杯热茶。(Tôi muốn uống một cốc trà nóng.)"
  },
  {
    "id": "w_hsk1_104",
    "hanzi": "认识",
    "pinyin": "rènshi",
    "meaning": "Quen biết, nhận biết",
    "example": "很高兴认识你！(Rất vui được làm quen với bạn!)"
  },
  {
    "id": "w_hsk1_105",
    "hanzi": "会",
    "pinyin": "huì",
    "meaning": "Biết (qua học hỏi), sẽ",
    "example": "我会说一点儿汉语。(Tôi biết nói một chút tiếng Trung.)"
  },
  {
    "id": "w_hsk1_106",
    "hanzi": "能",
    "pinyin": "néng",
    "meaning": "Có thể (năng lực, điều kiện)",
    "example": "我今天能去你家吗？(Hôm nay tôi có thể đến nhà bạn được không?)"
  },
  {
    "id": "w_hsk1_107",
    "hanzi": "大",
    "pinyin": "dà",
    "meaning": "To, lớn",
    "example": "这个西瓜真大！(Quả dưa hấu này to thật!)"
  },
  {
    "id": "w_hsk1_108",
    "hanzi": "小",
    "pinyin": "xiǎo",
    "meaning": "Nhỏ, bé",
    "example": "那只小猫真可爱。(Chú mèo nhỏ kia thật đáng yêu.)"
  },
  {
    "id": "w_hsk1_109",
    "hanzi": "多",
    "pinyin": "duō",
    "meaning": "Nhiều",
    "example": "今天来了很多朋友。(Hôm nay có rất nhiều bạn bè đến.)"
  },
  {
    "id": "w_hsk1_110",
    "hanzi": "少",
    "pinyin": "shǎo",
    "meaning": "Ít",
    "example": "杯子里的水很少。(Nước trong cốc rất ít.)"
  },
  {
    "id": "w_hsk1_111",
    "hanzi": "冷",
    "pinyin": "lěng",
    "meaning": "Lạnh",
    "example": "今天天气很冷，多穿点衣服。(Hôm nay trời rất lạnh, mặc thêm quần áo nhé.)"
  },
  {
    "id": "w_hsk1_112",
    "hanzi": "热",
    "pinyin": "rè",
    "meaning": "Nóng",
    "example": "夏天北京的天气很热。(Mùa hè thời tiết ở Bắc Kinh rất nóng.)"
  },
  {
    "id": "w_hsk1_113",
    "hanzi": "高兴",
    "pinyin": "gāoxìng",
    "meaning": "Vui vẻ, phấn khởi",
    "example": "今天大家都很高兴。(Hôm nay mọi người đều rất vui vẻ.)"
  },
  {
    "id": "w_hsk1_114",
    "hanzi": "漂亮",
    "pinyin": "piàoliang",
    "meaning": "Xinh đẹp, đẹp đẽ",
    "example": "这朵花很漂亮。(Bông hoa này rất đẹp.)"
  },
  {
    "id": "w_hsk1_115",
    "hanzi": "很",
    "pinyin": "hěn",
    "meaning": "Rất",
    "example": "这本书很有意思。(Cuốn sách này rất thú vị.)"
  },
  {
    "id": "w_hsk1_116",
    "hanzi": "太",
    "pinyin": "tài",
    "meaning": "Quá, lắm",
    "example": "太好了，我们一起去吧！(Tốt quá rồi, chúng ta cùng đi thôi!)"
  },
  {
    "id": "w_hsk1_117",
    "hanzi": "都",
    "pinyin": "dōu",
    "meaning": "Đều, tất cả",
    "example": "他们都是中国留学生。(Họ đều là du học sinh Trung Quốc.)"
  },
  {
    "id": "w_hsk1_118",
    "hanzi": "和",
    "pinyin": "hé",
    "meaning": "Và, cùng với",
    "example": "我和姐姐一起去超市。(Tôi cùng chị gái đi siêu thị.)"
  },
  {
    "id": "w_hsk1_119",
    "hanzi": "在",
    "pinyin": "zài",
    "meaning": "Ở, tại, đang",
    "example": "老师在教室里。(Thầy giáo đang ở trong lớp học.)"
  },
  {
    "id": "w_hsk2_001",
    "hanzi": "帮助",
    "pinyin": "bāngzhù",
    "meaning": "Giúp đỡ, sự trợ giúp",
    "example": "谢谢你经常帮助我。(Cảm ơn bạn đã thường xuyên giúp đỡ tôi.)"
  },
  {
    "id": "w_hsk2_002",
    "hanzi": "唱歌",
    "pinyin": "chànggē",
    "meaning": "Hát, ca hát",
    "example": "她唱歌唱得非常好听。(Cô ấy hát rất hay.)"
  },
  {
    "id": "w_hsk2_003",
    "hanzi": "跳舞",
    "pinyin": "tiàowǔ",
    "meaning": "Múa, khiêu vũ, nhảy đầm",
    "example": "妹妹很喜欢跳舞。(Em gái rất thích múa.)"
  },
  {
    "id": "w_hsk2_004",
    "hanzi": "旅游",
    "pinyin": "lǚyóu",
    "meaning": "Du lịch",
    "example": "每年夏天我们都去旅游。(Mỗi mùa hè chúng tôi đều đi du lịch.)"
  },
  {
    "id": "w_hsk2_005",
    "hanzi": "上班",
    "pinyin": "shàngbān",
    "meaning": "Đi làm, vào ca",
    "example": "爸爸早上八点去上班。(Bố đi làm lúc 8 giờ sáng.)"
  },
  {
    "id": "w_hsk2_006",
    "hanzi": "生病",
    "pinyin": "shēngbìng",
    "meaning": "Bị ốm, mắc bệnh",
    "example": "他生病了，今天没来上课。(Anh ấy bị ốm rồi, hôm nay không đến lớp.)"
  },
  {
    "id": "w_hsk2_007",
    "hanzi": "跑步",
    "pinyin": "pǎobù",
    "meaning": "Chạy bộ",
    "example": "早上跑步对身体很有好处。(Chạy bộ buổi sáng rất có lợi cho sức khỏe.)"
  },
  {
    "id": "w_hsk2_008",
    "hanzi": "游泳",
    "pinyin": "yóuyǒng",
    "meaning": "Bơi lội",
    "example": "夏天我喜欢去游泳。(Mùa hè tôi thích đi bơi.)"
  },
  {
    "id": "w_hsk2_009",
    "hanzi": "打篮球",
    "pinyin": "dǎ lánqiú",
    "meaning": "Chơi bóng rổ",
    "example": "下午我们去操场打篮球吧。(Chiều nay chúng mình ra sân chơi bóng rổ nhé.)"
  },
  {
    "id": "w_hsk2_010",
    "hanzi": "踢足球",
    "pinyin": "tī zúqiú",
    "meaning": "Đá bóng",
    "example": "男孩子们都喜欢踢足球。(Các bạn nam đều thích đá bóng.)"
  },
  {
    "id": "w_hsk2_011",
    "hanzi": "休息",
    "pinyin": "xiūxi",
    "meaning": "Nghỉ ngơi",
    "example": "工作累了就休息一下。(Làm việc mệt rồi thì nghỉ ngơi một chút đi.)"
  },
  {
    "id": "w_hsk2_012",
    "hanzi": "考试",
    "pinyin": "kǎoshì",
    "meaning": "Thi cử, bài kiểm tra",
    "example": "下周我们要参加汉语考试。(Tuần tới chúng tôi phải tham gia kỳ thi tiếng Trung.)"
  },
  {
    "id": "w_hsk2_013",
    "hanzi": "找",
    "pinyin": "zhǎo",
    "meaning": "Tìm, kiếm, trả lại tiền thừa",
    "example": "你在找什么呢？(Bạn đang tìm cái gì thế?)"
  },
  {
    "id": "w_hsk2_014",
    "hanzi": "问",
    "pinyin": "wèn",
    "meaning": "Hỏi",
    "example": "不懂的地方请问老师。(Chỗ nào không hiểu xin hãy hỏi thầy cô.)"
  },
  {
    "id": "w_hsk2_015",
    "hanzi": "走",
    "pinyin": "zǒu",
    "meaning": "Đi, bước đi, rời đi",
    "example": "时间不早了，我们走吧。(Thời gian không còn sớm nữa, chúng ta đi thôi.)"
  },
  {
    "id": "w_hsk2_016",
    "hanzi": "进",
    "pinyin": "jìn",
    "meaning": "Vào, tiến vào",
    "example": "请进，欢迎来我家！(Xin mời vào, hoan nghênh đến nhà tôi!)"
  },
  {
    "id": "w_hsk2_017",
    "hanzi": "出",
    "pinyin": "chū",
    "meaning": "Ra, xuất hiện",
    "example": "他刚走出教室。(Cậu ấy vừa bước ra khỏi lớp học.)"
  },
  {
    "id": "w_hsk2_018",
    "hanzi": "穿",
    "pinyin": "chuān",
    "meaning": "Mặc (quần áo), đi (giày tất)",
    "example": "今天天气冷，多穿件衣服。(Hôm nay trời lạnh, mặc thêm áo vào nhé.)"
  },
  {
    "id": "w_hsk2_019",
    "hanzi": "懂",
    "pinyin": "dǒng",
    "meaning": "Hiểu, hiểu biết",
    "example": "老师讲的我懂了。(Những gì thầy giảng em hiểu rồi ạ.)"
  },
  {
    "id": "w_hsk2_020",
    "hanzi": "笑",
    "pinyin": "xiào",
    "meaning": "Cười",
    "example": "看到大家高兴，他也笑了。(Thấy mọi người vui vẻ, anh ấy cũng cười.)"
  },
  {
    "id": "w_hsk2_021",
    "hanzi": "哭",
    "pinyin": "kū",
    "meaning": "Khóc",
    "example": "小妹妹为什么哭了？(Em gái nhỏ tại sao lại khóc thế?)"
  },
  {
    "id": "w_hsk2_022",
    "hanzi": "给",
    "pinyin": "gěi",
    "meaning": "Cho, tặng, đưa cho",
    "example": "妈妈给我买了一件新衣服。(Mẹ mua cho tôi một chiếc áo mới.)"
  },
  {
    "id": "w_hsk2_023",
    "hanzi": "玩",
    "pinyin": "wán",
    "meaning": "Chơi, vui chơi",
    "example": "周末你想去哪里玩？(Cuối tuần bạn muốn đi đâu chơi?)"
  },
  {
    "id": "w_hsk2_024",
    "hanzi": "送",
    "pinyin": "sòng",
    "meaning": "Tặng, tiễn đưa",
    "example": "朋友送我一本好书。(Bạn bè tặng tôi một cuốn sách hay.)"
  },
  {
    "id": "w_hsk2_025",
    "hanzi": "准备",
    "pinyin": "zhǔnbèi",
    "meaning": "Chuẩn bị",
    "example": "我们正在准备考试。(Chúng tôi đang chuẩn bị thi.)"
  },
  {
    "id": "w_hsk2_026",
    "hanzi": "开始",
    "pinyin": "kāishǐ",
    "meaning": "Bắt đầu",
    "example": "电影八点钟开始。(Bộ phim bắt đầu lúc 8 giờ.)"
  },
  {
    "id": "w_hsk2_027",
    "hanzi": "介绍",
    "pinyin": "jièshào",
    "meaning": "Giới thiệu",
    "example": "我来给大家介绍一下。(Để tôi giới thiệu với mọi người một chút.)"
  },
  {
    "id": "w_hsk2_028",
    "hanzi": "欢迎",
    "pinyin": "huānyíng",
    "meaning": "Hoan nghênh, chào đón",
    "example": "热烈欢迎新同学！(Nhiệt liệt chào đón các bạn học sinh mới!)"
  },
  {
    "id": "w_hsk2_029",
    "hanzi": "回答",
    "pinyin": "huídá",
    "meaning": "Trả lời",
    "example": "请回答老师的问题。(Xin hãy trả lời câu hỏi của thầy giáo.)"
  },
  {
    "id": "w_hsk2_030",
    "hanzi": "希望",
    "pinyin": "xīwàng",
    "meaning": "Hy vọng, mong muốn",
    "example": "我希望你能来参加聚会。(Tôi hy vọng bạn có thể đến dự buổi tiệc.)"
  },
  {
    "id": "w_hsk2_031",
    "hanzi": "知道",
    "pinyin": "zhīdào",
    "meaning": "Biết, hiểu rõ",
    "example": "你知道他在哪里吗？(Bạn có biết anh ấy đang ở đâu không?)"
  },
  {
    "id": "w_hsk2_032",
    "hanzi": "觉得",
    "pinyin": "juéde",
    "meaning": "Cảm thấy, thấy rằng",
    "example": "我觉得今天有点儿冷。(Tôi cảm thấy hôm nay hơi lạnh.)"
  },
  {
    "id": "w_hsk2_033",
    "hanzi": "让",
    "pinyin": "ràng",
    "meaning": "Để, bảo, nhường",
    "example": "老师让我回答问题。(Thầy giáo gọi em trả lời câu hỏi.)"
  },
  {
    "id": "w_hsk2_034",
    "hanzi": "告诉",
    "pinyin": "gàosu",
    "meaning": "Nói cho biết, bảo",
    "example": "请告诉我你的电话号码。(Xin hãy nói cho tôi biết số điện thoại của bạn.)"
  },
  {
    "id": "w_hsk2_035",
    "hanzi": "等",
    "pinyin": "děng",
    "meaning": "Đợi, chờ",
    "example": "请在这里等我五分钟。(Xin vui lòng đợi tôi ở đây 5 phút.)"
  },
  {
    "id": "w_hsk2_036",
    "hanzi": "要",
    "pinyin": "yào",
    "meaning": "Muốn, cần, phải, sắp",
    "example": "我要一杯冰咖啡。(Tôi muốn một ly cà phê đá.)"
  },
  {
    "id": "w_hsk2_037",
    "hanzi": "身体",
    "pinyin": "shēntǐ",
    "meaning": "Thân thể, sức khỏe",
    "example": "祝你身体健康！(Chúc bạn dồi dào sức khỏe!)"
  },
  {
    "id": "w_hsk2_038",
    "hanzi": "眼睛",
    "pinyin": "yǎnjing",
    "meaning": "Mắt, đôi mắt",
    "example": "她的眼睛又大又亮。(Đôi mắt của cô ấy vừa to vừa sáng.)"
  },
  {
    "id": "w_hsk2_039",
    "hanzi": "事情",
    "pinyin": "shìqing",
    "meaning": "Sự việc, việc, chuyện",
    "example": "今天我有很多事情要做。(Hôm nay tôi có rất nhiều việc phải làm.)"
  },
  {
    "id": "w_hsk2_040",
    "hanzi": "铅笔",
    "pinyin": "qiānbǐ",
    "meaning": "Bút chì",
    "example": "这支铅笔真好写。(Cây bút chì này viết rất êm.)"
  },
  {
    "id": "w_hsk2_041",
    "hanzi": "报纸",
    "pinyin": "bàozhǐ",
    "meaning": "Báo, tờ báo",
    "example": "爷爷每天早上看报纸。(Ông nội đọc báo mỗi sáng.)"
  },
  {
    "id": "w_hsk2_042",
    "hanzi": "手机",
    "pinyin": "shǒujī",
    "meaning": "Điện thoại di động",
    "example": "我的手机没电了。(Điện thoại của tôi hết pin rồi.)"
  },
  {
    "id": "w_hsk2_043",
    "hanzi": "咖啡",
    "pinyin": "kāfēi",
    "meaning": "Cà phê",
    "example": "喝咖啡能让人精神。(Uống cà phê giúp con người tỉnh táo.)"
  },
  {
    "id": "w_hsk2_044",
    "hanzi": "牛奶",
    "pinyin": "niúnǎi",
    "meaning": "Sữa bò, sữa tươi",
    "example": "睡前喝一杯热牛奶很好。(Trước khi ngủ uống một cốc sữa ấm rất tốt.)"
  },
  {
    "id": "w_hsk2_045",
    "hanzi": "鸡蛋",
    "pinyin": "jīdàn",
    "meaning": "Trứng gà",
    "example": "早饭我吃了一个鸡蛋。(Bữa sáng tôi đã ăn một quả trứng gà.)"
  },
  {
    "id": "w_hsk2_046",
    "hanzi": "西瓜",
    "pinyin": "xīguā",
    "meaning": "Dưa hấu",
    "example": "夏天吃西瓜很解渴。(Mùa hè ăn dưa hấu rất giải khát.)"
  },
  {
    "id": "w_hsk2_047",
    "hanzi": "羊肉",
    "pinyin": "yángròu",
    "meaning": "Thịt cừu",
    "example": "冬天吃羊肉很暖和。(Mùa đông ăn thịt cừu rất ấm người.)"
  },
  {
    "id": "w_hsk2_048",
    "hanzi": "衣服",
    "pinyin": "yīfu",
    "meaning": "Quần áo",
    "example": "这件衣服很适合你。(Bộ quần áo này rất hợp với bạn.)"
  },
  {
    "id": "w_hsk2_049",
    "hanzi": "手表",
    "pinyin": "shǒubiǎo",
    "meaning": "Đồng hồ đeo tay",
    "example": "这块手表是我生日礼物。(Chiếc đồng hồ này là quà sinh nhật của tôi.)"
  },
  {
    "id": "w_hsk2_050",
    "hanzi": "颜色",
    "pinyin": "yánsè",
    "meaning": "Màu sắc",
    "example": "你最喜欢什么颜色？(Bạn thích màu sắc nào nhất?)"
  },
  {
    "id": "w_hsk2_051",
    "hanzi": "门",
    "pinyin": "mén",
    "meaning": "Cửa, cổng",
    "example": "出门时请记得关门。(Khi ra ngoài xin nhớ đóng cửa.)"
  },
  {
    "id": "w_hsk2_052",
    "hanzi": "房间",
    "pinyin": "fángjiān",
    "meaning": "Căn phòng",
    "example": "我的房间又干净又安静。(Căn phòng của tôi vừa sạch sẽ vừa yên tĩnh.)"
  },
  {
    "id": "w_hsk2_053",
    "hanzi": "教室",
    "pinyin": "jiàoshì",
    "meaning": "Lớp học, phòng học",
    "example": "请同学们进教室坐好。(Mời các em học sinh vào lớp ngồi ngay ngắn.)"
  },
  {
    "id": "w_hsk2_054",
    "hanzi": "机场",
    "pinyin": "jīchǎng",
    "meaning": "Sân bay",
    "example": "我们开车去机场接朋友。(Chúng tôi lái xe đến sân bay đón bạn.)"
  },
  {
    "id": "w_hsk2_055",
    "hanzi": "路",
    "pinyin": "lù",
    "meaning": "Con đường, tuyến đường",
    "example": "去图书馆走这条路最近。(Đi đến thư viện thì đi con đường này là gần nhất.)"
  },
  {
    "id": "w_hsk2_056",
    "hanzi": "车站",
    "pinyin": "chēzhàn",
    "meaning": "Trạm xe, bến xe",
    "example": "公共汽车站在前面。(Trạm xe buýt ở ngay phía trước.)"
  },
  {
    "id": "w_hsk2_057",
    "hanzi": "左边",
    "pinyin": "zuǒbian",
    "meaning": "Bên trái",
    "example": "银行在学校的左边。(Ngân hàng ở bên trái trường học.)"
  },
  {
    "id": "w_hsk2_058",
    "hanzi": "右边",
    "pinyin": "yòubian",
    "meaning": "Bên phải",
    "example": "医院在右边，很容易找。(Bệnh viện ở bên phải, rất dễ tìm.)"
  },
  {
    "id": "w_hsk2_059",
    "hanzi": "旁边",
    "pinyin": "pángbiān",
    "meaning": "Bên cạnh",
    "example": "我就坐在你旁边。(Tôi ngồi ngay bên cạnh bạn.)"
  },
  {
    "id": "w_hsk2_060",
    "hanzi": "外",
    "pinyin": "wài",
    "meaning": "Bên ngoài",
    "example": "外面下雨了，带把伞吧。(Bên ngoài trời mưa rồi, mang ô theo nhé.)"
  },
  {
    "id": "w_hsk2_061",
    "hanzi": "第一",
    "pinyin": "dì-yī",
    "meaning": "Thứ nhất, đầu tiên, hạng nhất",
    "example": "他在考试中得了第一名。(Anh ấy đã đạt hạng nhất trong kỳ thi.)"
  },
  {
    "id": "w_hsk2_062",
    "hanzi": "便宜",
    "pinyin": "piányi",
    "meaning": "Rẻ",
    "example": "这件衣服真便宜。(Bộ quần áo này rẻ thật đấy.)"
  },
  {
    "id": "w_hsk2_063",
    "hanzi": "贵",
    "pinyin": "guì",
    "meaning": "Đắt, quý",
    "example": "这台电脑太贵了。(Chiếc máy tính này đắt quá.)"
  },
  {
    "id": "w_hsk2_064",
    "hanzi": "忙",
    "pinyin": "máng",
    "meaning": "Bận rộn",
    "example": "最近工作特别忙。(Dạo này công việc đặc biệt bận rộn.)"
  },
  {
    "id": "w_hsk2_065",
    "hanzi": "累",
    "pinyin": "lèi",
    "meaning": "Mệt mỏi",
    "example": "走了一整天，真累啊。(Đi bộ cả ngày trời, mệt thật đấy.)"
  },
  {
    "id": "w_hsk2_066",
    "hanzi": "远",
    "pinyin": "yuǎn",
    "meaning": "Xa",
    "example": "我家离公司很远。(Nhà tôi cách công ty rất xa.)"
  },
  {
    "id": "w_hsk2_067",
    "hanzi": "近",
    "pinyin": "jìn",
    "meaning": "Gần",
    "example": "学校离火车站很近。(Trường học cách nhà ga rất gần.)"
  },
  {
    "id": "w_hsk2_068",
    "hanzi": "快",
    "pinyin": "kuài",
    "meaning": "Nhanh, sắp",
    "example": "快点儿，我们要迟到了！(Nhanh lên nào, chúng ta sắp muộn rồi!)"
  },
  {
    "id": "w_hsk2_069",
    "hanzi": "慢",
    "pinyin": "màn",
    "meaning": "Chậm, từ từ",
    "example": "请你慢一点儿说。(Xin bạn hãy nói chậm một chút.)"
  },
  {
    "id": "w_hsk2_070",
    "hanzi": "新",
    "pinyin": "xīn",
    "meaning": "Mới",
    "example": "这是我新买的书包。(Đây là chiếc cặp sách mới mua của tôi.)"
  },
  {
    "id": "w_hsk2_071",
    "hanzi": "旧",
    "pinyin": "jiù",
    "meaning": "Cũ",
    "example": "这辆自行车很旧了。(Chiếc xe đạp này cũ lắm rồi.)"
  },
  {
    "id": "w_hsk2_072",
    "hanzi": "晴",
    "pinyin": "qíng",
    "meaning": "Trời nắng, tạnh ráo",
    "example": "今天是个大晴天。(Hôm nay là một ngày trời nắng đẹp.)"
  },
  {
    "id": "w_hsk2_073",
    "hanzi": "阴",
    "pinyin": "yīn",
    "meaning": "Trời âm u, râm mát",
    "example": "今天天气阴，可能会下雨。(Hôm nay trời âm u, có thể sẽ mưa.)"
  },
  {
    "id": "w_hsk2_074",
    "hanzi": "错",
    "pinyin": "cuò",
    "meaning": "Sai, nhầm",
    "example": "这道题你做错了。(Câu hỏi này bạn làm sai rồi.)"
  },
  {
    "id": "w_hsk2_075",
    "hanzi": "长",
    "pinyin": "cháng",
    "meaning": "Dài",
    "example": "这条路非常长。(Con đường này rất dài.)"
  },
  {
    "id": "w_hsk2_076",
    "hanzi": "白",
    "pinyin": "bái",
    "meaning": "Trắng, màu trắng",
    "example": "她穿了一件白色的衬衫。(Cô ấy mặc một chiếc áo sơ mi màu trắng.)"
  },
  {
    "id": "w_hsk2_077",
    "hanzi": "黑",
    "pinyin": "hēi",
    "meaning": "Đen, màu đen",
    "example": "黑色的汽车很大气。(Chiếc xe hơi màu đen trông rất sang trọng.)"
  },
  {
    "id": "w_hsk2_078",
    "hanzi": "红",
    "pinyin": "hóng",
    "meaning": "Đỏ, màu đỏ",
    "example": "红色的苹果很甜。(Quả táo màu đỏ rất ngọt.)"
  },
  {
    "id": "w_hsk2_079",
    "hanzi": "已经",
    "pinyin": "yǐjīng",
    "meaning": "Đã, rồi",
    "example": "我已经吃过早饭了。(Tôi đã ăn sáng rồi.)"
  },
  {
    "id": "w_hsk2_080",
    "hanzi": "就",
    "pinyin": "jiù",
    "meaning": "Thì, liền, ngay",
    "example": "我马上就到你家。(Tôi đến nhà bạn ngay đây.)"
  },
  {
    "id": "w_hsk2_081",
    "hanzi": "还",
    "pinyin": "hái",
    "meaning": "Còn, vẫn còn",
    "example": "我还有很多问题要问。(Tôi vẫn còn rất nhiều câu hỏi muốn hỏi.)"
  },
  {
    "id": "w_hsk2_082",
    "hanzi": "也",
    "pinyin": "yě",
    "meaning": "Cũng",
    "example": "我也是一名大学生。(Tôi cũng là một sinh viên đại học.)"
  },
  {
    "id": "w_hsk2_083",
    "hanzi": "最",
    "pinyin": "zuì",
    "meaning": "Nhất",
    "example": "我最喜欢吃中国菜。(Tôi thích ăn món ăn Trung Quốc nhất.)"
  },
  {
    "id": "w_hsk2_084",
    "hanzi": "真",
    "pinyin": "zhēn",
    "meaning": "Thật, thực sự",
    "example": "这里的风景真美丽！(Phong cảnh ở đây thật là đẹp!)"
  },
  {
    "id": "w_hsk2_085",
    "hanzi": "别",
    "pinyin": "bié",
    "meaning": "Đừng, chớ",
    "example": "别说话，老师来了。(Đừng nói chuyện nữa, thầy giáo đến rồi kìa.)"
  },
  {
    "id": "w_hsk2_086",
    "hanzi": "一起",
    "pinyin": "yìqǐ",
    "meaning": "Cùng nhau, cùng",
    "example": "我们一起去食堂吃饭吧。(Chúng mình cùng nhau đi nhà ăn dùng bữa nhé.)"
  },
  {
    "id": "w_hsk2_087",
    "hanzi": "再",
    "pinyin": "zài",
    "meaning": "Lại, thêm lần nữa",
    "example": "请你再说一遍。(Xin bạn hãy nói lại một lần nữa.)"
  },
  {
    "id": "w_hsk2_088",
    "hanzi": "为什么",
    "pinyin": "wèishénme",
    "meaning": "Tại sao, vì sao",
    "example": "你为什么喜欢学中文？(Tại sao bạn lại thích học tiếng Trung?)"
  },
  {
    "id": "w_hsk2_089",
    "hanzi": "因为",
    "pinyin": "yīnwèi",
    "meaning": "Bởi vì, do",
    "example": "因为天气冷，所以我没出门。(Bởi vì trời lạnh nên tôi không ra ngoài.)"
  },
  {
    "id": "w_hsk2_090",
    "hanzi": "所以",
    "pinyin": "suǒyǐ",
    "meaning": "Cho nên, vì thế",
    "example": "他很努力，所以成绩很好。(Anh ấy rất chăm chỉ, cho nên thành tích rất tốt.)"
  },
  {
    "id": "w_hsk2_091",
    "hanzi": "但是",
    "pinyin": "dànshì",
    "meaning": "Nhưng, tuy nhiên",
    "example": "汉语很难，但是很有趣。(Tiếng Trung rất khó, nhưng rất thú vị.)"
  },
  {
    "id": "w_hsk2_092",
    "hanzi": "虽然",
    "pinyin": "suīrán",
    "meaning": "Tuy rằng, mặc dù",
    "example": "虽然累，但我很高兴。(Mặc dù mệt, nhưng tôi rất vui.)"
  },
  {
    "id": "w_hsk2_093",
    "hanzi": "比",
    "pinyin": "bǐ",
    "meaning": "So với, hơn",
    "example": "今天比昨天冷得多。(Hôm nay lạnh hơn hôm qua nhiều.)"
  },
  {
    "id": "w_hsk3_001",
    "hanzi": "努力",
    "pinyin": "nǔlì",
    "meaning": "Nỗ lực, cố gắng, chăm chỉ",
    "example": "只要努力，就一定能成功。(Chỉ cần nỗ lực thì nhất định sẽ thành công.)"
  },
  {
    "id": "w_hsk3_002",
    "hanzi": "聪明",
    "pinyin": "cōngming",
    "meaning": "Thông minh, sáng dạ",
    "example": "这个小男孩非常聪明。(Cậu bé này vô cùng thông minh.)"
  },
  {
    "id": "w_hsk3_003",
    "hanzi": "热情",
    "pinyin": "rèqíng",
    "meaning": "Nhiệt tình, niềm nở",
    "example": "大家对新同学都很热情。(Mọi người đều rất nhiệt tình với học sinh mới.)"
  },
  {
    "id": "w_hsk3_004",
    "hanzi": "认真",
    "pinyin": "rènzhēn",
    "meaning": "Chăm chỉ, nghiêm túc",
    "example": "他学习态度很认真。(Thái độ học tập của anh ấy rất nghiêm túc.)"
  },
  {
    "id": "w_hsk3_005",
    "hanzi": "客气",
    "pinyin": "kèqi",
    "meaning": "Khách khí, lịch sự",
    "example": "大家都是朋友，别太客气。(Mọi người đều là bạn bè, đừng quá khách khí.)"
  },
  {
    "id": "w_hsk3_006",
    "hanzi": "礼貌",
    "pinyin": "lǐmào",
    "meaning": "Lễ phép, lịch sự",
    "example": "对长辈说话要有礼貌。(Nói chuyện với người lớn tuổi phải có lễ phép.)"
  },
  {
    "id": "w_hsk3_007",
    "hanzi": "奇怪",
    "pinyin": "qíguài",
    "meaning": "Kỳ lạ, quái lạ",
    "example": "这件事情真奇怪。(Sự việc này thật là kỳ lạ.)"
  },
  {
    "id": "w_hsk3_008",
    "hanzi": "舒服",
    "pinyin": "shūfu",
    "meaning": "Dễ chịu, thoải mái",
    "example": "喝了一杯热茶，感觉舒服多了。(Uống một ly trà nóng, cảm thấy dễ chịu hơn nhiều.)"
  },
  {
    "id": "w_hsk3_009",
    "hanzi": "满意",
    "pinyin": "mǎnyì",
    "meaning": "Hài lòng, vừa ý",
    "example": "老师对我的表现很满意。(Thầy giáo rất hài lòng với biểu hiện của tôi.)"
  },
  {
    "id": "w_hsk3_010",
    "hanzi": "难过",
    "pinyin": "nánguò",
    "meaning": "Buồn bã, đau lòng, khó chịu",
    "example": "听到这个消息，大家都很伤心难过。(Nghe tin này, mọi người đều rất đau lòng.)"
  },
  {
    "id": "w_hsk3_011",
    "hanzi": "着急",
    "pinyin": "zháojí",
    "meaning": "Lo lắng, sốt ruột, cuống quýt",
    "example": "别着急，事情总会有办法解决的。(Đừng sốt ruột, sự việc rồi sẽ có cách giải quyết thôi.)"
  },
  {
    "id": "w_hsk3_012",
    "hanzi": "担心",
    "pinyin": "dānxīn",
    "meaning": "Lo lắng, lo âu",
    "example": "妈妈总为我的健康担心。(Mẹ luôn lo lắng cho sức khỏe của tôi.)"
  },
  {
    "id": "w_hsk3_013",
    "hanzi": "生气",
    "pinyin": "shēngqì",
    "meaning": "Tức giận, giận dữ",
    "example": "他生气地离开了房间。(Anh ấy tức giận rời khỏi căn phòng.)"
  },
  {
    "id": "w_hsk3_014",
    "hanzi": "害怕",
    "pinyin": "hàipà",
    "meaning": "Sợ hãi, e ngại",
    "example": "小孩子常常害怕天黑。(Trẻ nhỏ thường sợ trời tối.)"
  },
  {
    "id": "w_hsk3_015",
    "hanzi": "照顾",
    "pinyin": "zhàogù",
    "meaning": "Chăm sóc, trông nom",
    "example": "生病时护士细心地照顾他。(Khi bị ốm, y tá đã chăm sóc anh ấy rất chu đáo.)"
  },
  {
    "id": "w_hsk3_016",
    "hanzi": "参加",
    "pinyin": "cānjiā",
    "meaning": "Tham gia, dự",
    "example": "明天我想参加学校的运动会。(Ngày mai tôi muốn tham gia đại hội thể thao của trường.)"
  },
  {
    "id": "w_hsk3_017",
    "hanzi": "解决",
    "pinyin": "jiějué",
    "meaning": "Giải quyết",
    "example": "这个问题必须尽快解决。(Vấn đề này phải giải quyết càng sớm càng tốt.)"
  },
  {
    "id": "w_hsk3_018",
    "hanzi": "遇到",
    "pinyin": "yùdào",
    "meaning": "Gặp phải, bắt gặp",
    "example": "在学习中遇到困难要多问。(Trong học tập gặp khó khăn thì phải hỏi nhiều.)"
  },
  {
    "id": "w_hsk3_019",
    "hanzi": "记得",
    "pinyin": "jìde",
    "meaning": "Nhớ, ghi nhớ",
    "example": "你还记得他的名字吗？(Bạn còn nhớ tên của anh ấy không?)"
  },
  {
    "id": "w_hsk3_020",
    "hanzi": "忘记",
    "pinyin": "wàngjì",
    "meaning": "Quên, không nhớ",
    "example": "别忘记明天带雨伞。(Đừng quên mang ô vào ngày mai nhé.)"
  },
  {
    "id": "w_hsk3_021",
    "hanzi": "影响",
    "pinyin": "yǐngxiǎng",
    "meaning": "Ảnh hưởng, tác động",
    "example": "熬夜会严重影响身体健康。(Thức khuya sẽ ảnh hưởng nghiêm trọng đến sức khỏe.)"
  },
  {
    "id": "w_hsk3_022",
    "hanzi": "发现",
    "pinyin": "fāxiàn",
    "meaning": "Phát hiện, nhận ra",
    "example": "我发现这本字典很有用。(Tôi phát hiện cuốn từ điển này rất hữu ích.)"
  },
  {
    "id": "w_hsk3_023",
    "hanzi": "决定",
    "pinyin": "juédìng",
    "meaning": "Quyết định",
    "example": "经过考虑，我决定去北京留学。(Sau khi suy nghĩ, tôi quyết định đi Bắc Kinh du học.)"
  },
  {
    "id": "w_hsk3_024",
    "hanzi": "相信",
    "pinyin": "xiāngxìn",
    "meaning": "Tin tưởng, tin cậy",
    "example": "我相信你一定能做得更好。(Tôi tin bạn nhất định có thể làm tốt hơn.)"
  },
  {
    "id": "w_hsk3_025",
    "hanzi": "了解",
    "pinyin": "liǎojiě",
    "meaning": "Hiểu rõ, tìm hiểu",
    "example": "我想深入了解中国文化。(Tôi muốn tìm hiểu sâu về văn hóa Trung Quốc.)"
  },
  {
    "id": "w_hsk3_026",
    "hanzi": "选择",
    "pinyin": "xuǎnzé",
    "meaning": "Lựa chọn, chọn lựa",
    "example": "面对困难，我们要做出正确的选择。(Đối mặt với khó khăn, chúng ta phải đưa ra lựa chọn đúng đắn.)"
  },
  {
    "id": "w_hsk3_027",
    "hanzi": "要求",
    "pinyin": "yāoqiú",
    "meaning": "Yêu cầu, đòi hỏi",
    "example": "老师对我们的要求很严格。(Thầy giáo có yêu cầu rất nghiêm khắc đối với chúng tôi.)"
  },
  {
    "id": "w_hsk3_028",
    "hanzi": "提高",
    "pinyin": "tígāo",
    "meaning": "Nâng cao, cải thiện",
    "example": "练习听力能提高汉语水平。(Luyện nghe có thể nâng cao trình độ tiếng Trung.)"
  },
  {
    "id": "w_hsk3_029",
    "hanzi": "练习",
    "pinyin": "liànxí",
    "meaning": "Luyện tập, bài tập",
    "example": "熟能生巧，多做练习很重要。(Trăm hay không bằng tay quen, làm nhiều bài tập rất quan trọng.)"
  },
  {
    "id": "w_hsk3_030",
    "hanzi": "复习",
    "pinyin": "fùxí",
    "meaning": "Ôn tập, xem lại",
    "example": "考试前我们要认真复习功课。(Trước kỳ thi chúng ta phải nghiêm túc ôn tập bài vở.)"
  },
  {
    "id": "w_hsk3_031",
    "hanzi": "习惯",
    "pinyin": "xíguàn",
    "meaning": "Thói quen, quen với",
    "example": "早睡早起是一个好习惯。(Ngủ sớm dậy sớm là một thói quen tốt.)"
  },
  {
    "id": "w_hsk3_032",
    "hanzi": "打算",
    "pinyin": "dǎsuàn",
    "meaning": "Dự định, tính toán",
    "example": "放假后你打算做什么？(Sau khi nghỉ lễ bạn dự định làm gì?)"
  },
  {
    "id": "w_hsk3_033",
    "hanzi": "愿意",
    "pinyin": "yuànyì",
    "meaning": "Sẵn lòng, bằng lòng",
    "example": "你愿意跟我一起去北京吗？(Bạn có bằng lòng cùng tôi đi Bắc Kinh không?)"
  },
  {
    "id": "w_hsk3_034",
    "hanzi": "认为",
    "pinyin": "rènwéi",
    "meaning": "Cho rằng, nghĩ rằng",
    "example": "我认为这个办法最有效。(Tôi cho rằng cách này là hiệu quả nhất.)"
  },
  {
    "id": "w_hsk3_035",
    "hanzi": "必须",
    "pinyin": "bìxū",
    "meaning": "Phải, bắt buộc phải",
    "example": "学生必须遵守学校纪律。(Học sinh bắt buộc phải tuân thủ kỷ luật nhà trường.)"
  },
  {
    "id": "w_hsk3_036",
    "hanzi": "应该",
    "pinyin": "yīnggāi",
    "meaning": "Nên, cần phải",
    "example": "身体不舒服应该去看医生。(Cơ thể không khỏe thì nên đi khám bác sĩ.)"
  },
  {
    "id": "w_hsk3_037",
    "hanzi": "成绩",
    "pinyin": "chéngjì",
    "meaning": "Thành tích, điểm số",
    "example": "这次考试他的成绩非常好。(Kỳ thi lần này thành tích của anh ấy rất tốt.)"
  },
  {
    "id": "w_hsk3_038",
    "hanzi": "机会",
    "pinyin": "jīhuì",
    "meaning": "Cơ hội, thời cơ",
    "example": "我们要珍惜每一个学习的机会。(Chúng ta phải trân trọng từng cơ hội học tập.)"
  },
  {
    "id": "w_hsk3_039",
    "hanzi": "经理",
    "pinyin": "jīnglǐ",
    "meaning": "Giám đốc, quản lý",
    "example": "李经理正在会议室开会。(Giám đốc Lý đang họp trong phòng họp.)"
  },
  {
    "id": "w_hsk3_040",
    "hanzi": "同事",
    "pinyin": "tóngshì",
    "meaning": "Đồng nghiệp",
    "example": "我和同事们相处得很融洽。(Tôi và các đồng nghiệp chung sống rất hòa thuận.)"
  },
  {
    "id": "w_hsk3_041",
    "hanzi": "邻居",
    "pinyin": "línjū",
    "meaning": "Hàng xóm, láng giềng",
    "example": "远亲不如近邻，邻居间要互相帮助。(Bán anh em xa mua láng giềng gần, hàng xóm nên giúp đỡ nhau.)"
  },
  {
    "id": "w_hsk3_042",
    "hanzi": "司机",
    "pinyin": "sījī",
    "meaning": "Tài xế, người lái xe",
    "example": "司机师傅开车很平稳。(Bác tài xế lái xe rất êm ái.)"
  },
  {
    "id": "w_hsk3_043",
    "hanzi": "护士",
    "pinyin": "hùshi",
    "meaning": "Y tá, điều dưỡng",
    "example": "医院里的护士工作很辛苦。(Các y tá trong bệnh viện làm việc rất vất vả.)"
  },
  {
    "id": "w_hsk3_044",
    "hanzi": "师傅",
    "pinyin": "shīfu",
    "meaning": "Thầy, bác thợ, sư phụ",
    "example": "师傅，请问去故宫怎么走？(Bác tài ơi, cho cháu hỏi đi đến Cố Cung đi đường nào ạ?)"
  },
  {
    "id": "w_hsk3_045",
    "hanzi": "信用卡",
    "pinyin": "xìnyòngkǎ",
    "meaning": "Thẻ tín dụng",
    "example": "在大型商场可以用信用卡付款。(Ở trung tâm thương mại lớn có thể thanh toán bằng thẻ tín dụng.)"
  },
  {
    "id": "w_hsk3_046",
    "hanzi": "护照",
    "pinyin": "hùzhào",
    "meaning": "Hộ chiếu",
    "example": "出国旅游必须带好护照。(Đi du lịch nước ngoài bắt buộc phải mang theo hộ chiếu.)"
  },
  {
    "id": "w_hsk3_047",
    "hanzi": "行李箱",
    "pinyin": "xínglixiāng",
    "meaning": "Va li hành lý",
    "example": "我的行李箱装满了衣服。(Chiếc va li hành lý của tôi chứa đầy quần áo.)"
  },
  {
    "id": "w_hsk3_048",
    "hanzi": "地铁",
    "pinyin": "dìtiě",
    "meaning": "Tàu điện ngầm",
    "example": "坐地铁出行既快又方便。(Đi tàu điện ngầm vừa nhanh lại vừa thuận tiện.)"
  },
  {
    "id": "w_hsk3_049",
    "hanzi": "公共汽车",
    "pinyin": "gōnggòng qìchē",
    "meaning": "Xe buýt công cộng",
    "example": "每天早晚我都坐公共汽车上下学。(Mỗi sáng và tối tôi đều đi xe buýt đi học.)"
  },
  {
    "id": "w_hsk3_050",
    "hanzi": "空调",
    "pinyin": "kōngtiáo",
    "meaning": "Điều hòa, máy lạnh",
    "example": "夏天开空调房间很凉快。(Mùa hè bật điều hòa căn phòng rất mát mẻ.)"
  },
  {
    "id": "w_hsk3_051",
    "hanzi": "冰箱",
    "pinyin": "bīngxiāng",
    "meaning": "Tủ lạnh",
    "example": "冰箱里放着很多新鲜水果。(Trong tủ lạnh có rất nhiều hoa quả tươi.)"
  },
  {
    "id": "w_hsk3_052",
    "hanzi": "菜单",
    "pinyin": "càidān",
    "meaning": "Thực đơn, menu",
    "example": "服务员，请给我们一份菜单。(Phục vụ ơi, xin mang cho chúng tôi một cuốn thực đơn.)"
  },
  {
    "id": "w_hsk3_053",
    "hanzi": "筷子",
    "pinyin": "kuàizi",
    "meaning": "Đũa, đôi đũa",
    "example": "中国人习惯用筷子吃饭。(Người Trung Quốc có thói quen dùng đũa ăn cơm.)"
  },
  {
    "id": "w_hsk3_054",
    "hanzi": "面包",
    "pinyin": "miànbāo",
    "meaning": "Bánh mì",
    "example": "早餐我喜欢吃面包喝牛奶。(Bữa sáng tôi thích ăn bánh mì uống sữa.)"
  },
  {
    "id": "w_hsk3_055",
    "hanzi": "蛋糕",
    "pinyin": "dàngāo",
    "meaning": "Bánh gato, bánh kem",
    "example": "祝你生日快乐，快来吃蛋糕吧！(Chúc bạn sinh nhật vui vẻ, mau lại ăn bánh kem nào!)"
  },
  {
    "id": "w_hsk3_056",
    "hanzi": "饮料",
    "pinyin": "yǐnliào",
    "meaning": "Đồ uống, nước giải khát",
    "example": "夏天喝冰饮料特别舒服。(Mùa hè uống đồ uống đá lạnh đặc biệt sảng khoái.)"
  },
  {
    "id": "w_hsk3_057",
    "hanzi": "啤酒",
    "pinyin": "píjiǔ",
    "meaning": "Bia",
    "example": "啤酒虽好，但不能喝太多。(Bia tuy ngon nhưng không nên uống quá nhiều.)"
  },
  {
    "id": "w_hsk3_058",
    "hanzi": "葡萄",
    "pinyin": "pútao",
    "meaning": "Nho, quả nho",
    "example": "这串葡萄又大又甜。(Chùm nho này vừa to lại vừa ngọt.)"
  },
  {
    "id": "w_hsk3_059",
    "hanzi": "香蕉",
    "pinyin": "xiāngjiāo",
    "meaning": "Chuối, quả chuối",
    "example": "吃香蕉对消化有好处。(Ăn chuối rất có lợi cho tiêu hóa.)"
  },
  {
    "id": "w_hsk3_060",
    "hanzi": "季节",
    "pinyin": "jìjié",
    "meaning": "Mùa, mùa vụ",
    "example": "一年四个季节，我最喜欢秋天。(Một năm bốn mùa, tôi thích mùa thu nhất.)"
  },
  {
    "id": "w_hsk3_061",
    "hanzi": "春天",
    "pinyin": "chūntiān",
    "meaning": "Mùa xuân",
    "example": "春天来了，花儿都开了。(Mùa xuân đến rồi, hoa đều đua nhau nở.)"
  },
  {
    "id": "w_hsk3_062",
    "hanzi": "夏天",
    "pinyin": "xiàtiān",
    "meaning": "Mùa hè",
    "example": "夏天的天气十分炎热。(Thời tiết mùa hè vô cùng oi bức.)"
  },
  {
    "id": "w_hsk3_063",
    "hanzi": "秋天",
    "pinyin": "qiūtiān",
    "meaning": "Mùa thu",
    "example": "秋天北京的红叶非常美丽。(Mùa thu lá đỏ ở Bắc Kinh vô cùng xinh đẹp.)"
  },
  {
    "id": "w_hsk3_064",
    "hanzi": "冬天",
    "pinyin": "dōngtiān",
    "meaning": "Mùa đông",
    "example": "冬天北方会下很大的雪。(Mùa đông miền Bắc tuyết rơi rất dày.)"
  },
  {
    "id": "w_hsk3_065",
    "hanzi": "太阳",
    "pinyin": "tàiyáng",
    "meaning": "Mặt trời",
    "example": "早上太阳从东方升起。(Buổi sáng mặt trời mọc ở hướng đông.)"
  },
  {
    "id": "w_hsk3_066",
    "hanzi": "月亮",
    "pinyin": "yuèliang",
    "meaning": "Mặt trăng",
    "example": "中秋节的月亮特别圆。(Mặt trăng đêm Trung thu đặc biệt tròn trịa.)"
  },
  {
    "id": "w_hsk3_067",
    "hanzi": "世界",
    "pinyin": "shìjiè",
    "meaning": "Thế giới",
    "example": "我想去看看外面的大世界。(Tôi muốn đi ngắm nhìn thế giới bao la bên ngoài.)"
  },
  {
    "id": "w_hsk3_068",
    "hanzi": "历史",
    "pinyin": "lìshǐ",
    "meaning": "Lịch sử",
    "example": "中国有着悠久的历史和文化。(Trung Quốc có lịch sử và văn hóa lâu đời.)"
  },
  {
    "id": "w_hsk3_069",
    "hanzi": "文化",
    "pinyin": "wénhuà",
    "meaning": "Văn hóa",
    "example": "学习一种语言就是了解一种文化。(Học một ngôn ngữ chính là tìm hiểu một nền văn hóa.)"
  },
  {
    "id": "w_hsk3_070",
    "hanzi": "环境",
    "pinyin": "huánjìng",
    "meaning": "Môi trường, hoàn cảnh",
    "example": "保护环境是每个人的责任。(Bảo vệ môi trường là trách nhiệm của mỗi người.)"
  },
  {
    "id": "w_hsk3_071",
    "hanzi": "音乐",
    "pinyin": "yīnyuè",
    "meaning": "Âm nhạc",
    "example": "优美的音乐让人心情放松。(Âm nhạc êm dịu khiến tâm trạng con người thư thái.)"
  },
  {
    "id": "w_hsk3_072",
    "hanzi": "体育",
    "pinyin": "tǐyù",
    "meaning": "Thể dục, thể thao",
    "example": "经常参加体育活动能强身健体。(Thường xuyên tham gia hoạt động thể thao giúp rèn luyện cơ thể.)"
  },
  {
    "id": "w_hsk3_073",
    "hanzi": "比赛",
    "pinyin": "bǐsài",
    "meaning": "Cuộc thi, trận đấu",
    "example": "昨天的足球比赛太精彩了！(Trận đấu bóng đá hôm qua quá tuyệt vời!)"
  },
  {
    "id": "w_hsk3_074",
    "hanzi": "办法",
    "pinyin": "bànfǎ",
    "meaning": "Biện pháp, cách làm",
    "example": "遇到困难要积极想办法。(Gặp khó khăn thì phải tích cực tìm biện pháp.)"
  },
  {
    "id": "w_hsk3_075",
    "hanzi": "关系",
    "pinyin": "guānxi",
    "meaning": "Quan hệ, mối quan hệ",
    "example": "我们两家关系一直很好。(Mối quan hệ giữa hai nhà chúng tôi luôn rất tốt.)"
  },
  {
    "id": "w_hsk3_076",
    "hanzi": "作用",
    "pinyin": "zuòyòng",
    "meaning": "Tác dụng, vai trò",
    "example": "这种药对感冒有很好的作用。(Loại thuốc này có tác dụng rất tốt đối với bệnh cảm.)"
  },
  {
    "id": "w_hsk3_077",
    "hanzi": "简单",
    "pinyin": "jiǎndān",
    "meaning": "Đơn giản",
    "example": "这个问题其实很简单。(Vấn đề này thực ra rất đơn giản.)"
  },
  {
    "id": "w_hsk3_078",
    "hanzi": "容易",
    "pinyin": "róngyì",
    "meaning": "Dễ dàng",
    "example": "学好一门外语不容易。(Học giỏi một ngoại ngữ không hề dễ dàng.)"
  },
  {
    "id": "w_hsk3_079",
    "hanzi": "困难",
    "pinyin": "kùnnan",
    "meaning": "Khó khăn",
    "example": "再大的困难也能克服。(Khó khăn lớn đến mấy cũng có thể vượt qua.)"
  },
  {
    "id": "w_hsk3_080",
    "hanzi": "清楚",
    "pinyin": "qīngchu",
    "meaning": "Rõ ràng, hiểu rõ",
    "example": "请你说得清楚一点儿。(Xin bạn hãy nói rõ ràng hơn một chút.)"
  },
  {
    "id": "w_hsk3_081",
    "hanzi": "干净",
    "pinyin": "gānjìng",
    "meaning": "Sạch sẽ",
    "example": "教室被打扫得干干净净。(Lớp học được quét dọn sạch sẽ tinh tươm.)"
  },
  {
    "id": "w_hsk3_082",
    "hanzi": "渴",
    "pinyin": "kě",
    "meaning": "Khát nước",
    "example": "跑完步我觉得很渴。(Chạy bộ xong tôi cảm thấy rất khát.)"
  },
  {
    "id": "w_hsk3_083",
    "hanzi": "饿",
    "pinyin": "è",
    "meaning": "Đói",
    "example": "忙了一上午，肚子饿了。(Bận rộn cả buổi sáng, bụng đói meo rồi.)"
  },
  {
    "id": "w_hsk3_084",
    "hanzi": "饱",
    "pinyin": "bǎo",
    "meaning": "No",
    "example": "今天吃得很饱，谢谢招待。(Hôm nay tôi ăn rất no, cảm ơn sự tiếp đón.)"
  },
  {
    "id": "w_hsk3_085",
    "hanzi": "疼",
    "pinyin": "téng",
    "meaning": "Đau",
    "example": "他头疼得厉害，需要休息。(Anh ấy bị đau đầu dữ dội, cần được nghỉ ngơi.)"
  },
  {
    "id": "w_hsk3_086",
    "hanzi": "瘦",
    "pinyin": "shòu",
    "meaning": "Gầy, ốm",
    "example": "最近工作太累，他瘦了不少。(Dạo này công việc quá mệt, anh ấy gầy đi trông thấy.)"
  },
  {
    "id": "w_hsk3_087",
    "hanzi": "胖",
    "pinyin": "pàng",
    "meaning": "Béo, mập",
    "example": "坚持锻炼才能避免发胖。(Kiên trì tập luyện mới tránh bị tăng cân.)"
  },
  {
    "id": "w_hsk3_088",
    "hanzi": "矮",
    "pinyin": "ǎi",
    "meaning": "Thấp, lùn",
    "example": "弟弟比哥哥矮一点儿。(Em trai thấp hơn anh trai một chút.)"
  },
  {
    "id": "w_hsk3_089",
    "hanzi": "迟到",
    "pinyin": "chídào",
    "meaning": "Đến muộn, đi trễ",
    "example": "上学不要迟到。(Đi học không được đi muộn nhé.)"
  },
  {
    "id": "w_hsk3_090",
    "hanzi": "借",
    "pinyin": "jiè",
    "meaning": "Mượn, vay, cho mượn",
    "example": "我想去图书馆借几本中文书。(Tôi muốn đến thư viện mượn vài cuốn sách tiếng Trung.)"
  },
  {
    "id": "w_hsk3_091",
    "hanzi": "还",
    "pinyin": "huán",
    "meaning": "Trả lại, hoàn trả",
    "example": "借的书记得按时归还。(Sách đã mượn nhớ trả đúng hạn nhé.)"
  },
  {
    "id": "w_hsk3_092",
    "hanzi": "搬",
    "pinyin": "bān",
    "meaning": "Dọn, khiêng, chuyển (nhà)",
    "example": "下个星期我们要搬新家了。(Tuần tới chúng tôi sắp chuyển sang nhà mới rồi.)"
  },
  {
    "id": "w_hsk3_093",
    "hanzi": "接",
    "pinyin": "jiē",
    "meaning": "Đón, tiếp nhận, nghe (điện thoại)",
    "example": "我去机场接从北京来的朋友。(Tôi đi sân bay đón người bạn đến từ Bắc Kinh.)"
  },
  {
    "id": "w_hsk3_094",
    "hanzi": "拿",
    "pinyin": "ná",
    "meaning": "Cầm, lấy",
    "example": "请帮我拿一下桌上的书包。(Làm ơn cầm giúp tôi chiếc cặp sách trên bàn.)"
  },
  {
    "id": "w_hsk3_095",
    "hanzi": "放",
    "pinyin": "fàng",
    "meaning": "Đặt, để, thả",
    "example": "请把书放在桌子上。(Xin hãy đặt sách lên trên bàn.)"
  },
  {
    "id": "w_hsk3_096",
    "hanzi": "挂",
    "pinyin": "guà",
    "meaning": "Treo, mắc, dập máy",
    "example": "墙上挂着一张世界地图。(Trên tường có treo một tấm bản đồ thế giới.)"
  },
  {
    "id": "w_hsk3_097",
    "hanzi": "洗",
    "pinyin": "xǐ",
    "meaning": "Rửa, giặt",
    "example": "饭前一定要认真洗手。(Trước bữa ăn nhất định phải rửa tay cẩn thận.)"
  },
  {
    "id": "w_hsk3_098",
    "hanzi": "刷牙",
    "pinyin": "shuāyá",
    "meaning": "Đánh răng",
    "example": "早晚刷牙能保护牙齿健康。(Đánh răng sáng tối giúp bảo vệ hàm răng khỏe mạnh.)"
  },
  {
    "id": "w_hsk3_099",
    "hanzi": "变化",
    "pinyin": "biànhuà",
    "meaning": "Biến đổi, sự thay đổi",
    "example": "几年不见，家乡的变化太大了！(Mấy năm không gặp, quê hương thay đổi lớn quá!)"
  },
  {
    "id": "w_hsk3_100",
    "hanzi": "结束",
    "pinyin": "jiéshù",
    "meaning": "Kết thúc, chấm dứt",
    "example": "会议大概在十一点结束。(Cuộc họp dự kiến kết thúc vào khoảng 11 giờ.)"
  },
  {
    "id": "w_hsk3_101",
    "hanzi": "刚才",
    "pinyin": "gāngcái",
    "meaning": "Vừa nãy, ban nãy",
    "example": "刚才你在跟谁通电话？(Vừa nãy bạn đang gọi điện thoại với ai thế?)"
  },
  {
    "id": "w_hsk3_102",
    "hanzi": "马上",
    "pinyin": "mǎshàng",
    "meaning": "Ngay lập tức, tức thì",
    "example": "我马上就到，请稍等。(Tôi đến ngay đây, xin vui lòng đợi một chút.)"
  },
  {
    "id": "w_hsk3_103",
    "hanzi": "一直",
    "pinyin": "yìzhí",
    "meaning": "Luôn luôn, thẳng một mạch",
    "example": "沿着这条路一直往前走就到了。(Cứ đi thẳng men theo con đường này là tới.)"
  },
  {
    "id": "w_hsk3_104",
    "hanzi": "总是",
    "pinyin": "zǒngshì",
    "meaning": "Luôn luôn, lúc nào cũng",
    "example": "他总是第一个来到教室。(Cậu ấy luôn là người đầu tiên đến lớp.)"
  },
  {
    "id": "w_hsk3_105",
    "hanzi": "经常",
    "pinyin": "jīngcháng",
    "meaning": "Thường xuyên, hay",
    "example": "我们经常去图书馆自习。(Chúng tôi thường xuyên đến thư viện tự học.)"
  },
  {
    "id": "w_hsk3_106",
    "hanzi": "突然",
    "pinyin": "tūrán",
    "meaning": "Đột nhiên, bất ngờ",
    "example": "天突然下起了大雨。(Trời đột nhiên đổ cơn mưa to.)"
  },
  {
    "id": "w_hsk3_107",
    "hanzi": "一边",
    "pinyin": "yìbiān",
    "meaning": "Vừa... vừa...",
    "example": "他喜欢一边听音乐一边做作业。(Cậu ấy thích vừa nghe nhạc vừa làm bài tập.)"
  },
  {
    "id": "w_hsk3_108",
    "hanzi": "如果",
    "pinyin": "rúguǒ",
    "meaning": "Nếu, nếu như",
    "example": "如果有不懂的地方，请随时问我。(Nếu có chỗ nào không hiểu, xin cứ hỏi tôi bất cứ lúc nào.)"
  },
  {
    "id": "w_hsk3_109",
    "hanzi": "不但",
    "pinyin": "búdàn",
    "meaning": "Không những, không chỉ",
    "example": "这双鞋不但漂亮，而且很舒服。(Đôi giày này không những đẹp mà còn rất êm ái.)"
  },
  {
    "id": "w_hsk3_110",
    "hanzi": "而且",
    "pinyin": "érqiě",
    "meaning": "Mà còn, hơn nữa",
    "example": "他汉语说得好，而且会写书法。(Anh ấy nói tiếng Trung giỏi mà còn biết viết thư pháp.)"
  },
  {
    "id": "w_hsk3_111",
    "hanzi": "关于",
    "pinyin": "guānyú",
    "meaning": "Về, đối với",
    "example": "关于这个问题，我们下次再讨论。(Về vấn đề này, lần tới chúng ta sẽ thảo luận tiếp.)"
  }
];

  const DEFAULT_INITIAL_STATE = {
    version: '3.0',
    vocabularySets: [
      {
        id: 'set_hsk1',
        title: 'HSK 1 - Từ vựng Căn bản Sơ cấp (119 từ)',
        description: 'Bộ từ vựng chuẩn HSK 1 với đầy đủ 4 trường: Chữ Hán, Pinyin chuẩn thanh điệu, Nghĩa và Câu ví dụ sinh động.',
        createdAt: 1700000000001,
        updatedAt: 1700000000001,
        words: DEFAULT_HSK1_WORDS
      },
      {
        id: 'set_hsk2',
        title: 'HSK 2 - Giao tiếp Hàng ngày Mở rộng (93 từ)',
        description: 'Bộ từ vựng chuẩn HSK 2: Hoạt động thường nhật, thời tiết, sức khỏe, mua sắm, sở thích và du lịch.',
        createdAt: 1700000000002,
        updatedAt: 1700000000002,
        words: DEFAULT_HSK2_WORDS
      },
      {
        id: 'set_hsk3',
        title: 'HSK 3 - Giao tiếp Đời sống Trung cấp (111 từ)',
        description: 'Bộ từ vựng chuẩn HSK 3: Công sở, cảm xúc, học tập, môi trường, đời sống xã hội nâng cao.',
        createdAt: 1700000000003,
        updatedAt: 1700000000003,
        words: DEFAULT_HSK3_WORDS
      },
      {
        id: 'set_default_01',
        title: 'Trọn bộ Từ vựng HSK 1 - HSK 3 Toàn diện (323 từ)',
        description: 'Toàn bộ 323 từ vựng cốt lõi từ cấp độ HSK 1 đến HSK 3 chuẩn quốc tế có đầy đủ câu ví dụ minh họa.',
        createdAt: 1700000000004,
        updatedAt: 1700000000004,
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
