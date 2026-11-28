/**
 * Dữ liệu từ vựng HSK 2 mở rộng (hoàn thiện trọn bộ 150 từ HSK 2 chuẩn)
 */
(function (root) {
  'use strict';
  root.VocabData = root.VocabData || {};
  const extra = [
  {
    "id": "w_hsk2_094",
    "hanzi": "吧",
    "pinyin": "ba",
    "meaning": "Nhé, nhỉ, đi (trợ từ ngữ khí)",
    "example": "我们一起走吧！(Chúng ta cùng đi nhé!)"
  },
  {
    "id": "w_hsk2_095",
    "hanzi": "白",
    "pinyin": "bái",
    "meaning": "Màu trắng",
    "example": "她穿着一件白色的衣服。(Cô ấy mặc một chiếc áo màu trắng.)"
  },
  {
    "id": "w_hsk2_096",
    "hanzi": "百",
    "pinyin": "bǎi",
    "meaning": "Một trăm (100)",
    "example": "这本书一百块钱。(Quyển sách này giá một trăm đồng.)"
  },
  {
    "id": "w_hsk2_097",
    "hanzi": "帮助",
    "pinyin": "bāngzhù",
    "meaning": "Giúp đỡ, sự giúp đỡ",
    "example": "谢谢你帮助我学习。(Cảm ơn bạn đã giúp tôi học tập.)"
  },
  {
    "id": "w_hsk2_098",
    "hanzi": "报纸",
    "pinyin": "bàozhǐ",
    "meaning": "Báo chí, tờ báo",
    "example": "爷爷每天早上看报纸。(Ông nội mỗi sáng đều đọc báo.)"
  },
  {
    "id": "w_hsk2_099",
    "hanzi": "比",
    "pinyin": "bǐ",
    "meaning": "So với (câu so sánh)",
    "example": "今天比昨天冷得多。(Hôm nay lạnh hơn hôm qua nhiều.)"
  },
  {
    "id": "w_hsk2_100",
    "hanzi": "别",
    "pinyin": "bié",
    "meaning": "Đừng, chớ",
    "example": "别忘了带雨伞。(Đừng quên mang theo ô.)"
  },
  {
    "id": "w_hsk2_101",
    "hanzi": "宾馆",
    "pinyin": "bīnguǎn",
    "meaning": "Khách sạn, nhà khách",
    "example": "我们住在这家宾馆。(Chúng tôi ở tại khách sạn này.)"
  },
  {
    "id": "w_hsk2_102",
    "hanzi": "长",
    "pinyin": "cháng",
    "meaning": "Dài",
    "example": "这条河很长。(Con sông này rất dài.)"
  },
  {
    "id": "w_hsk2_103",
    "hanzi": "唱歌",
    "pinyin": "chànggē",
    "meaning": "Hát, ca hát",
    "example": "妹妹很喜欢唱歌。(Em gái rất thích hát.)"
  },
  {
    "id": "w_hsk2_104",
    "hanzi": "出",
    "pinyin": "chū",
    "meaning": "Ra, xuất hiện",
    "example": "太阳出来了。(Mặt trời đã mọc rồi.)"
  },
  {
    "id": "w_hsk2_105",
    "hanzi": "穿",
    "pinyin": "chuān",
    "meaning": "Mặc (quần áo), đi (giày)",
    "example": "今天有点冷，多穿点衣服。(Hôm nay hơi lạnh, mặc thêm quần áo nhé.)"
  },
  {
    "id": "w_hsk2_106",
    "hanzi": "次",
    "pinyin": "cì",
    "meaning": "Lần, lượt",
    "example": "我去过两次北京。(Tôi đã từng đi Bắc Kinh hai lần.)"
  },
  {
    "id": "w_hsk2_107",
    "hanzi": "从",
    "pinyin": "cóng",
    "meaning": "Từ (thời gian, địa điểm)",
    "example": "从我家到学校很近。(Từ nhà tôi đến trường rất gần.)"
  },
  {
    "id": "w_hsk2_108",
    "hanzi": "错",
    "pinyin": "cuò",
    "meaning": "Sai, nhầm",
    "example": "这道题我做错了。(Câu này tôi làm sai rồi.)"
  },
  {
    "id": "w_hsk2_109",
    "hanzi": "大家",
    "pinyin": "dàjiā",
    "meaning": "Mọi người",
    "example": "大家好，我叫小明。(Chào mọi người, tôi tên là Tiểu Minh.)"
  },
  {
    "id": "w_hsk2_110",
    "hanzi": "但是",
    "pinyin": "dànshì",
    "meaning": "Nhưng, nhưng mà",
    "example": "我很忙，但是很开心。(Tôi rất bận, nhưng mà rất vui.)"
  },
  {
    "id": "w_hsk2_111",
    "hanzi": "到",
    "pinyin": "dào",
    "meaning": "Đến, tới",
    "example": "我已经到学校了。(Tôi đã đến trường rồi.)"
  },
  {
    "id": "w_hsk2_112",
    "hanzi": "得",
    "pinyin": "de",
    "meaning": "Trợ từ kết cấu (đứng sau động từ/tính từ)",
    "example": "他汉语说得很好。(Anh ấy nói tiếng Trung rất giỏi.)"
  },
  {
    "id": "w_hsk2_113",
    "hanzi": "等",
    "pinyin": "děng",
    "meaning": "Đợi, chờ",
    "example": "请等我一会儿。(Xin đợi tôi một lát.)"
  },
  {
    "id": "w_hsk2_114",
    "hanzi": "弟弟",
    "pinyin": "dìdi",
    "meaning": "Em trai",
    "example": "弟弟今年十岁了。(Em trai năm nay mười tuổi rồi.)"
  },
  {
    "id": "w_hsk2_115",
    "hanzi": "第一",
    "pinyin": "dì-yī",
    "meaning": "Thứ nhất, đầu tiên",
    "example": "这是我第一次来河内。(Đây là lần đầu tiên tôi đến Hà Nội.)"
  },
  {
    "id": "w_hsk2_116",
    "hanzi": "懂",
    "pinyin": "dǒng",
    "meaning": "Hiểu",
    "example": "老师说的话我都懂。(Những lời thầy nói tôi đều hiểu.)"
  },
  {
    "id": "w_hsk2_117",
    "hanzi": "对",
    "pinyin": "duì",
    "meaning": "Đúng; đối với",
    "example": "你回答得非常对。(Bạn trả lời rất đúng.)"
  },
  {
    "id": "w_hsk2_118",
    "hanzi": "房间",
    "pinyin": "fángjiān",
    "meaning": "Căn phòng",
    "example": "这个房间很明亮。(Căn phòng này rất sáng sủa.)"
  },
  {
    "id": "w_hsk2_119",
    "hanzi": "非常",
    "pinyin": "fēicháng",
    "meaning": "Vô cùng, rất",
    "example": "我非常喜欢吃中国菜。(Tôi vô cùng thích ăn món Trung Quốc.)"
  },
  {
    "id": "w_hsk2_120",
    "hanzi": "服务员",
    "pinyin": "fúwùyuán",
    "meaning": "Nhân viên phục vụ",
    "example": "服务员，请给我一杯水。(Phục vụ ơi, cho tôi một cốc nước.)"
  },
  {
    "id": "w_hsk2_121",
    "hanzi": "高",
    "pinyin": "gāo",
    "meaning": "Cao",
    "example": "哥哥比我高一点。(Anh trai cao hơn tôi một chút.)"
  },
  {
    "id": "w_hsk2_122",
    "hanzi": "告诉",
    "pinyin": "gàosu",
    "meaning": "Nói cho, báo cho",
    "example": "请告诉我你的电话号码。(Xin hãy cho tôi biết số điện thoại của bạn.)"
  },
  {
    "id": "w_hsk2_123",
    "hanzi": "哥哥",
    "pinyin": "gēge",
    "meaning": "Anh trai",
    "example": "我哥哥是一名医生。(Anh trai tôi là một bác sĩ.)"
  },
  {
    "id": "w_hsk2_124",
    "hanzi": "给",
    "pinyin": "gěi",
    "meaning": "Cho, đưa cho",
    "example": "妈妈给我买了一双鞋。(Mẹ mua cho tôi một đôi giày.)"
  },
  {
    "id": "w_hsk2_125",
    "hanzi": "公共汽车",
    "pinyin": "gōnggòng qìchē",
    "meaning": "Xe buýt",
    "example": "我每天坐公共汽车上班。(Mỗi ngày tôi đi làm bằng xe buýt.)"
  },
  {
    "id": "w_hsk2_126",
    "hanzi": "公司",
    "pinyin": "gōngsī",
    "meaning": "Công ty",
    "example": "他在一家大公司工作。(Anh ấy làm việc ở một công ty lớn.)"
  },
  {
    "id": "w_hsk2_127",
    "hanzi": "贵",
    "pinyin": "guì",
    "meaning": "Đắt",
    "example": "这个包太贵了。(Cái túi này đắt quá.)"
  },
  {
    "id": "w_hsk2_128",
    "hanzi": "过",
    "pinyin": "guò",
    "meaning": "Qua, từng (trợ từ động thái)",
    "example": "你看过这部电影吗？(Bạn đã từng xem bộ phim này chưa?)"
  },
  {
    "id": "w_hsk2_129",
    "hanzi": "还",
    "pinyin": "hái",
    "meaning": "Vẫn, còn",
    "example": "现在才七点，还早呢。(Bây giờ mới 7 giờ, vẫn còn sớm.)"
  },
  {
    "id": "w_hsk2_130",
    "hanzi": "孩子",
    "pinyin": "háizi",
    "meaning": "Trẻ em, con cái",
    "example": "孩子们正在操场玩。(Lũ trẻ đang chơi ở sân vận động.)"
  },
  {
    "id": "w_hsk2_131",
    "hanzi": "好吃",
    "pinyin": "hǎochī",
    "meaning": "Ngon (đồ ăn)",
    "example": "妈妈做的菜真好吃！(Món mẹ nấu thật sự rất ngon!)"
  },
  {
    "id": "w_hsk2_132",
    "hanzi": "黑",
    "pinyin": "hēi",
    "meaning": "Màu đen, tối",
    "example": "天已经黑了，快回家吧。(Trời tối rồi, mau về nhà thôi.)"
  },
  {
    "id": "w_hsk2_133",
    "hanzi": "红",
    "pinyin": "hóng",
    "meaning": "Màu đỏ",
    "example": "我喜欢红色的苹果。(Tôi thích quả táo màu đỏ.)"
  },
  {
    "id": "w_hsk2_134",
    "hanzi": "火车站",
    "pinyin": "huǒchēzhàn",
    "meaning": "Ga tàu hỏa",
    "example": "火车站离这儿不远。(Ga tàu cách đây không xa.)"
  },
  {
    "id": "w_hsk2_135",
    "hanzi": "机场",
    "pinyin": "jīchǎng",
    "meaning": "Sân bay",
    "example": "我去机场接朋友。(Tôi ra sân bay đón bạn.)"
  },
  {
    "id": "w_hsk2_136",
    "hanzi": "鸡蛋",
    "pinyin": "jīdàn",
    "meaning": "Trứng gà",
    "example": "早饭我吃了一个鸡蛋。(Bữa sáng tôi ăn một quả trứng gà.)"
  },
  {
    "id": "w_hsk2_137",
    "hanzi": "件",
    "pinyin": "jiàn",
    "meaning": "Chiếc, bộ (lượng từ cho quần áo, sự việc)",
    "example": "我有一件重要的事。(Tôi có một việc quan trọng.)"
  },
  {
    "id": "w_hsk2_138",
    "hanzi": "教室",
    "pinyin": "jiàoshì",
    "meaning": "Phòng học, lớp học",
    "example": "我们在教室里上课。(Chúng tôi học bài trong phòng học.)"
  },
  {
    "id": "w_hsk2_139",
    "hanzi": "姐姐",
    "pinyin": "jiějie",
    "meaning": "Chị gái",
    "example": "姐姐比我大三岁。(Chị gái lớn hơn tôi ba tuổi.)"
  },
  {
    "id": "w_hsk2_140",
    "hanzi": "介绍",
    "pinyin": "jièshào",
    "meaning": "Giới thiệu",
    "example": "请让我介绍一下自己。(Xin hãy để tôi tự giới thiệu bản thân.)"
  },
  {
    "id": "w_hsk2_141",
    "hanzi": "进",
    "pinyin": "jìn",
    "meaning": "Vào, tiến vào",
    "example": "请进，别站在外面。(Mời vào, đừng đứng ở ngoài.)"
  },
  {
    "id": "w_hsk2_142",
    "hanzi": "近",
    "pinyin": "jìn",
    "meaning": "Gần",
    "example": "我家离公园很近。(Nhà tôi rất gần công viên.)"
  },
  {
    "id": "w_hsk2_143",
    "hanzi": "就",
    "pinyin": "jiù",
    "meaning": "Thì, liền, ngay",
    "example": "我马上就去。(Tôi đi ngay đây.)"
  },
  {
    "id": "w_hsk2_144",
    "hanzi": "觉得",
    "pinyin": "juéde",
    "meaning": "Cảm thấy, thấy rằng",
    "example": "我觉得汉语很有意思。(Tôi cảm thấy tiếng Trung rất thú vị.)"
  },
  {
    "id": "w_hsk2_145",
    "hanzi": "咖啡",
    "pinyin": "kāfēi",
    "meaning": "Cà phê",
    "example": "早上我喜欢喝一杯咖啡。(Buổi sáng tôi thích uống một ly cà phê.)"
  },
  {
    "id": "w_hsk2_146",
    "hanzi": "开始",
    "pinyin": "kāishǐ",
    "meaning": "Bắt đầu",
    "example": "电影八点开始。(Bộ phim bắt đầu lúc 8 giờ.)"
  },
  {
    "id": "w_hsk2_147",
    "hanzi": "考试",
    "pinyin": "kǎoshì",
    "meaning": "Thi cử, kỳ thi",
    "example": "明天我们有汉语考试。(Ngày mai chúng tôi có kỳ thi tiếng Trung.)"
  },
  {
    "id": "w_hsk2_148",
    "hanzi": "可能",
    "pinyin": "kěnéng",
    "meaning": "Có thể, có lẽ",
    "example": "明天可能会下雨。(Ngày mai có lẽ sẽ mưa.)"
  },
  {
    "id": "w_hsk2_149",
    "hanzi": "可以",
    "pinyin": "kěyǐ",
    "meaning": "Có thể, được phép",
    "example": "我可以坐这里吗？(Tôi có thể ngồi đây không?)"
  },
  {
    "id": "w_hsk2_150",
    "hanzi": "课",
    "pinyin": "kè",
    "meaning": "Bài học, tiết học",
    "example": "今天我们学第一课。(Hôm nay chúng ta học bài thứ nhất.)"
  }
];

  root.VocabData.HSK2 = (root.VocabData.HSK2 || []).concat(extra);
  if (typeof module === 'object' && module.exports) {
    module.exports = extra;
  }
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
