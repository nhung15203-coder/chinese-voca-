/**
 * Dữ liệu từ vựng HSK 1 mở rộng (hoàn thiện trọn bộ 150 từ HSK 1 chuẩn)
 */
(function (root) {
  'use strict';
  root.VocabData = root.VocabData || {};
  const extra = [
  {
    "id": "w_hsk1_120",
    "hanzi": "多少",
    "pinyin": "duōshao",
    "meaning": "Bao nhiêu",
    "example": "这个苹果多少钱？(Quả táo này bao nhiêu tiền?)"
  },
  {
    "id": "w_hsk1_121",
    "hanzi": "几",
    "pinyin": "jǐ",
    "meaning": "Mấy, vài (hỏi số lượng dưới 10)",
    "example": "现在几点了？(Bây giờ là mấy giờ rồi?)"
  },
  {
    "id": "w_hsk1_122",
    "hanzi": "怎么",
    "pinyin": "zěnme",
    "meaning": "Như thế nào, làm sao",
    "example": "这个字怎么读？(Chữ này đọc như thế nào?)"
  },
  {
    "id": "w_hsk1_123",
    "hanzi": "怎么样",
    "pinyin": "zěnmeyàng",
    "meaning": "Thế nào, ra sao",
    "example": "今天天气怎么样？(Thời tiết hôm nay thế nào?)"
  },
  {
    "id": "w_hsk1_124",
    "hanzi": "谁",
    "pinyin": "shéi",
    "meaning": "Ai",
    "example": "那个人是谁？(Người kia là ai?)"
  },
  {
    "id": "w_hsk1_125",
    "hanzi": "什么",
    "pinyin": "shénme",
    "meaning": "Cái gì, gì",
    "example": "你叫什么名字？(Bạn tên là gì?)"
  },
  {
    "id": "w_hsk1_126",
    "hanzi": "哪",
    "pinyin": "nǎ",
    "meaning": "Nào",
    "example": "你是哪国人？(Bạn là người nước nào?)"
  },
  {
    "id": "w_hsk1_127",
    "hanzi": "哪儿",
    "pinyin": "nǎr",
    "meaning": "Ở đâu, chỗ nào",
    "example": "你去哪儿？(Bạn đi đâu đấy?)"
  },
  {
    "id": "w_hsk1_128",
    "hanzi": "这",
    "pinyin": "zhè",
    "meaning": "Đây, này",
    "example": "这是我的书。(Đây là sách của tôi.)"
  },
  {
    "id": "w_hsk1_129",
    "hanzi": "那",
    "pinyin": "nà",
    "meaning": "Kia, đó",
    "example": "那是他的手机。(Kia là điện thoại của anh ấy.)"
  },
  {
    "id": "w_hsk1_130",
    "hanzi": "个",
    "pinyin": "gè",
    "meaning": "Cái, chiếc, người (lượng từ phổ biến)",
    "example": "我有一个好朋友。(Tôi có một người bạn tốt.)"
  },
  {
    "id": "w_hsk1_131",
    "hanzi": "岁",
    "pinyin": "suì",
    "meaning": "Tuổi",
    "example": "你今年几岁？(Năm nay bạn mấy tuổi?)"
  },
  {
    "id": "w_hsk1_132",
    "hanzi": "块",
    "pinyin": "kuài",
    "meaning": "Đồng (tiền tệ), miếng, cục",
    "example": "这件衣服五十块钱。(Bộ quần áo này năm mươi đồng.)"
  },
  {
    "id": "w_hsk1_133",
    "hanzi": "本",
    "pinyin": "běn",
    "meaning": "Quyển, cuốn (lượng từ cho sách)",
    "example": "桌子上有三本书。(Trên bàn có ba quyển sách.)"
  },
  {
    "id": "w_hsk1_134",
    "hanzi": "些",
    "pinyin": "xiē",
    "meaning": "Một số, vài",
    "example": "我想买一些水果。(Tôi muốn mua một ít hoa quả.)"
  },
  {
    "id": "w_hsk1_135",
    "hanzi": "零",
    "pinyin": "líng",
    "meaning": "Số không (0)",
    "example": "现在零下五度。(Bây giờ là âm năm độ.)"
  },
  {
    "id": "w_hsk1_136",
    "hanzi": "里",
    "pinyin": "lǐ",
    "meaning": "Trong, bên trong",
    "example": "教室里有很多学生。(Trong lớp học có rất nhiều học sinh.)"
  },
  {
    "id": "w_hsk1_137",
    "hanzi": "前面",
    "pinyin": "qiánmiàn",
    "meaning": "Phía trước",
    "example": "学校在公园前面。(Trường học ở phía trước công viên.)"
  },
  {
    "id": "w_hsk1_138",
    "hanzi": "后面",
    "pinyin": "hòumiàn",
    "meaning": "Phía sau",
    "example": "医院在商店后面。(Bệnh viện ở phía sau cửa hàng.)"
  },
  {
    "id": "w_hsk1_139",
    "hanzi": "里面",
    "pinyin": "lǐmiàn",
    "meaning": "Bên trong",
    "example": "房间里面很干净。(Bên trong phòng rất sạch sẽ.)"
  },
  {
    "id": "w_hsk1_140",
    "hanzi": "先生",
    "pinyin": "xiānsheng",
    "meaning": "Ông, ngài, tiên sinh",
    "example": "王先生在办公室。(Ông Vương đang ở văn phòng.)"
  },
  {
    "id": "w_hsk1_141",
    "hanzi": "小姐",
    "pinyin": "xiǎojiě",
    "meaning": "Cô, tiểu thư",
    "example": "李小姐非常客气。(Cô Lý rất khách sáo.)"
  },
  {
    "id": "w_hsk1_142",
    "hanzi": "同学",
    "pinyin": "tóngxué",
    "meaning": "Bạn học",
    "example": "他是我的大学同学。(Anh ấy là bạn học đại học của tôi.)"
  },
  {
    "id": "w_hsk1_143",
    "hanzi": "衣服",
    "pinyin": "yīfu",
    "meaning": "Quần áo",
    "example": "这件衣服很好看。(Bộ quần áo này rất đẹp.)"
  },
  {
    "id": "w_hsk1_144",
    "hanzi": "杯子",
    "pinyin": "bēizi",
    "meaning": "Cái cốc, cái ly",
    "example": "桌子上有一个杯子。(Trên bàn có một cái cốc.)"
  },
  {
    "id": "w_hsk1_145",
    "hanzi": "电脑",
    "pinyin": "diànnǎo",
    "meaning": "Máy vi tính",
    "example": "我用电脑学习汉语。(Tôi dùng máy tính học tiếng Trung.)"
  },
  {
    "id": "w_hsk1_146",
    "hanzi": "电视",
    "pinyin": "diànshì",
    "meaning": "Ti vi, truyền hình",
    "example": "爸爸正在看电视。(Bố đang xem ti vi.)"
  },
  {
    "id": "w_hsk1_147",
    "hanzi": "电影",
    "pinyin": "diànyǐng",
    "meaning": "Phim điện ảnh",
    "example": "周末我们去看电影吧。(Cuối tuần chúng ta đi xem phim nhé.)"
  },
  {
    "id": "w_hsk1_148",
    "hanzi": "飞机",
    "pinyin": "fēijī",
    "meaning": "Máy bay",
    "example": "我坐飞机去北京。(Tôi đi máy bay đến Bắc Kinh.)"
  },
  {
    "id": "w_hsk1_149",
    "hanzi": "出租车",
    "pinyin": "chūzūchē",
    "meaning": "Xe taxi",
    "example": "我们坐出租车去机场。(Chúng ta đi taxi ra sân bay.)"
  },
  {
    "id": "w_hsk1_150",
    "hanzi": "打电话",
    "pinyin": "dǎ diànhuà",
    "meaning": "Gọi điện thoại",
    "example": "我给妈妈打个电话。(Tôi gọi điện thoại cho mẹ.)"
  }
];

  root.VocabData.HSK1 = (root.VocabData.HSK1 || []).concat(extra);
  if (typeof module === 'object' && module.exports) {
    module.exports = extra;
  }
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
