/**
 * Dữ liệu từ vựng HSK 3 mở rộng (bổ sung lên 201 từ HSK 3 cốt lõi)
 */
(function (root) {
  'use strict';
  root.VocabData = root.VocabData || {};
  const extra = [
  {
    "id": "w_hsk3_112",
    "hanzi": "阿姨",
    "pinyin": "āyí",
    "meaning": "Dì, cô (cách gọi thân mật phụ nữ trung niên)",
    "example": "张阿姨非常热情。(Cô Trương rất nhiệt tình.)"
  },
  {
    "id": "w_hsk3_113",
    "hanzi": "啊",
    "pinyin": "a",
    "meaning": "A, à (thán từ cuối câu)",
    "example": "这里的风景真美啊！(Phong cảnh ở đây đẹp thật đấy!)"
  },
  {
    "id": "w_hsk3_114",
    "hanzi": "矮",
    "pinyin": "ǎi",
    "meaning": "Thấp, lùn",
    "example": "弟弟比哥哥矮一点。(Em trai thấp hơn anh trai một chút.)"
  },
  {
    "id": "w_hsk3_115",
    "hanzi": "爱好",
    "pinyin": "àihào",
    "meaning": "Sở thích",
    "example": "我的爱好是听音乐和看书。(Sở thích của tôi là nghe nhạc và đọc sách.)"
  },
  {
    "id": "w_hsk3_116",
    "hanzi": "安静",
    "pinyin": "ānjìng",
    "meaning": "Yên tĩnh",
    "example": "图书馆里非常安静。(Trong thư viện vô cùng yên tĩnh.)"
  },
  {
    "id": "w_hsk3_117",
    "hanzi": "把",
    "pinyin": "bǎ",
    "meaning": "Đem, lấy (giới từ trong câu chữ 把); cái (lượng từ)",
    "example": "请把门关上。(Xin hãy đóng cửa lại.)"
  },
  {
    "id": "w_hsk3_118",
    "hanzi": "搬",
    "pinyin": "bān",
    "meaning": "Chuyển, dọn, bê",
    "example": "下个月我们要搬家了。(Tháng sau chúng tôi sẽ chuyển nhà rồi.)"
  },
  {
    "id": "w_hsk3_119",
    "hanzi": "班",
    "pinyin": "bān",
    "meaning": "Lớp học, ca làm việc",
    "example": "我们班有二十五个学生。(Lớp chúng tôi có 25 học sinh.)"
  },
  {
    "id": "w_hsk3_120",
    "hanzi": "办法",
    "pinyin": "bànfǎ",
    "meaning": "Biện pháp, cách làm",
    "example": "我们一定会想出好办法的。(Chúng ta nhất định sẽ nghĩ ra cách hay.)"
  },
  {
    "id": "w_hsk3_121",
    "hanzi": "办公室",
    "pinyin": "bàngōngshì",
    "meaning": "Văn phòng, phòng làm việc",
    "example": "王老师在办公室等你。(Thầy Vương đang đợi bạn ở văn phòng.)"
  },
  {
    "id": "w_hsk3_122",
    "hanzi": "半",
    "pinyin": "bàn",
    "meaning": "Một nửa, rưỡi",
    "example": "现在八点半了。(Bây giờ là 8 giờ rưỡi rồi.)"
  },
  {
    "id": "w_hsk3_123",
    "hanzi": "帮忙",
    "pinyin": "bāngmáng",
    "meaning": "Giúp đỡ, giúp một tay",
    "example": "谢谢你过来帮忙。(Cảm ơn bạn đã qua giúp đỡ.)"
  },
  {
    "id": "w_hsk3_124",
    "hanzi": "包",
    "pinyin": "bāo",
    "meaning": "Cái túi, gói, bọc",
    "example": "我的书在书包里。(Sách của tôi ở trong cặp sách.)"
  },
  {
    "id": "w_hsk3_125",
    "hanzi": "饱",
    "pinyin": "bǎo",
    "meaning": "No (bụng)",
    "example": "我吃饱了，谢谢。(Tôi ăn no rồi, cảm ơn.)"
  },
  {
    "id": "w_hsk3_126",
    "hanzi": "北方",
    "pinyin": "běifāng",
    "meaning": "Phương Bắc, miền Bắc",
    "example": "北方的冬天很冷。(Mùa đông ở miền Bắc rất lạnh.)"
  },
  {
    "id": "w_hsk3_127",
    "hanzi": "被",
    "pinyin": "bèi",
    "meaning": "Bị, được (câu bị động); cái chăn",
    "example": "我的自行车被借走了。(Xe đạp của tôi bị mượn đi rồi.)"
  },
  {
    "id": "w_hsk3_128",
    "hanzi": "鼻子",
    "pinyin": "bízi",
    "meaning": "Cái mũi",
    "example": "小狗的鼻子很灵。(Mũi của chú chó con rất thính.)"
  },
  {
    "id": "w_hsk3_129",
    "hanzi": "比较",
    "pinyin": "bǐjiào",
    "meaning": "Tương đối, khá; so sánh",
    "example": "今天比较凉快。(Hôm nay tương đối mát mẻ.)"
  },
  {
    "id": "w_hsk3_130",
    "hanzi": "比赛",
    "pinyin": "bǐsài",
    "meaning": "Thi đấu, cuộc thi",
    "example": "明天有一场足球比赛。(Ngày mai có một trận thi đấu bóng đá.)"
  },
  {
    "id": "w_hsk3_131",
    "hanzi": "必须",
    "pinyin": "bìxū",
    "meaning": "Phải, bắt buộc phải",
    "example": "学习外语必须多练习。(Học ngoại ngữ bắt buộc phải luyện tập nhiều.)"
  },
  {
    "id": "w_hsk3_132",
    "hanzi": "变化",
    "pinyin": "biànhuà",
    "meaning": "Thay đổi, biến hóa",
    "example": "这座城市的变化很大。(Sự thay đổi của thành phố này rất lớn.)"
  },
  {
    "id": "w_hsk3_133",
    "hanzi": "表示",
    "pinyin": "biǎoshì",
    "meaning": "Biểu thị, bày tỏ",
    "example": "他向大家表示感谢。(Anh ấy bày tỏ lòng cảm ơn tới mọi người.)"
  },
  {
    "id": "w_hsk3_134",
    "hanzi": "表演",
    "pinyin": "biǎoyǎn",
    "meaning": "Biểu diễn, trình diễn",
    "example": "同学们表演了一个节目。(Các bạn học sinh đã biểu diễn một tiết mục.)"
  },
  {
    "id": "w_hsk3_135",
    "hanzi": "别人",
    "pinyin": "biérén",
    "meaning": "Người khác",
    "example": "我们要学会尊重别人。(Chúng ta phải học cách tôn trọng người khác.)"
  },
  {
    "id": "w_hsk3_136",
    "hanzi": "宾馆",
    "pinyin": "bīnguǎn",
    "meaning": "Khách sạn",
    "example": "这家宾馆的服务很好。(Dịch vụ của khách sạn này rất tốt.)"
  },
  {
    "id": "w_hsk3_137",
    "hanzi": "冰箱",
    "pinyin": "bīngxiāng",
    "meaning": "Tủ lạnh",
    "example": "冰箱里有很多水果。(Trong tủ lạnh có rất nhiều hoa quả.)"
  },
  {
    "id": "w_hsk3_138",
    "hanzi": "才",
    "pinyin": "cái",
    "meaning": "Mới (nhấn mạnh muộn, ít, điều kiện)",
    "example": "他昨晚十一点才回家。(Tối qua 11 giờ anh ấy mới về nhà.)"
  },
  {
    "id": "w_hsk3_139",
    "hanzi": "菜单",
    "pinyin": "càidān",
    "meaning": "Thực đơn",
    "example": "服务员，请给我看一下菜单。(Phục vụ ơi, cho tôi xem thực đơn một chút.)"
  },
  {
    "id": "w_hsk3_140",
    "hanzi": "参加",
    "pinyin": "cānjiā",
    "meaning": "Tham gia",
    "example": "我想参加汉语水平考试。(Tôi muốn tham gia kỳ thi HSK.)"
  },
  {
    "id": "w_hsk3_141",
    "hanzi": "草",
    "pinyin": "cǎo",
    "meaning": "Cỏ",
    "example": "春天来了，小草绿了。(Mùa xuân đến rồi, cỏ non xanh rồi.)"
  },
  {
    "id": "w_hsk3_142",
    "hanzi": "层",
    "pinyin": "céng",
    "meaning": "Tầng (nhà), lớp",
    "example": "我们的教室在三层。(Phòng học của chúng tôi ở tầng ba.)"
  },
  {
    "id": "w_hsk3_143",
    "hanzi": "差",
    "pinyin": "chà",
    "meaning": "Kém, thiếu",
    "example": "现在差五分八点。(Bây giờ là 8 giờ kém 5.)"
  },
  {
    "id": "w_hsk3_144",
    "hanzi": "超市",
    "pinyin": "chāoshì",
    "meaning": "Siêu thị",
    "example": "妈妈去超市买菜了。(Mẹ đi siêu thị mua thức ăn rồi.)"
  },
  {
    "id": "w_hsk3_145",
    "hanzi": "衬衫",
    "pinyin": "chènshān",
    "meaning": "Áo sơ mi",
    "example": "他买了一件蓝色的衬衫。(Anh ấy mua một chiếc áo sơ mi màu xanh.)"
  },
  {
    "id": "w_hsk3_146",
    "hanzi": "成绩",
    "pinyin": "chéngjì",
    "meaning": "Thành tích, điểm số",
    "example": "这次考试他的成绩很好。(Kỳ thi lần này thành tích của anh ấy rất tốt.)"
  },
  {
    "id": "w_hsk3_147",
    "hanzi": "城市",
    "pinyin": "chéngshì",
    "meaning": "Thành phố",
    "example": "河内是一座历史悠久的城市。(Hà Nội là một thành phố có lịch sử lâu đời.)"
  },
  {
    "id": "w_hsk3_148",
    "hanzi": "迟到",
    "pinyin": "chídào",
    "meaning": "Đến muộn",
    "example": "对不起，我今天迟到了。(Xin lỗi, hôm nay tôi đến muộn rồi.)"
  },
  {
    "id": "w_hsk3_149",
    "hanzi": "出现",
    "pinyin": "chūxiàn",
    "meaning": "Xuất hiện",
    "example": "天空中出现了彩虹。(Trên bầu trời xuất hiện cầu vồng.)"
  },
  {
    "id": "w_hsk3_150",
    "hanzi": "除了",
    "pinyin": "chúle",
    "meaning": "Ngoài ra, trừ ra",
    "example": "除了英语，她还会说汉语。(Ngoài tiếng Anh, cô ấy còn biết nói tiếng Trung.)"
  },
  {
    "id": "w_hsk3_151",
    "hanzi": "春",
    "pinyin": "chūn",
    "meaning": "Mùa xuân",
    "example": "春天百花盛开。(Mùa xuân trăm hoa đua nở.)"
  },
  {
    "id": "w_hsk3_152",
    "hanzi": "聪明",
    "pinyin": "cōngming",
    "meaning": "Thông minh",
    "example": "这个孩子非常聪明。(Đứa trẻ này vô cùng thông minh.)"
  },
  {
    "id": "w_hsk3_153",
    "hanzi": "打扫",
    "pinyin": "dǎsǎo",
    "meaning": "Quét dọn, dọn dẹp",
    "example": "周末我帮妈妈打扫房间。(Cuối tuần tôi giúp mẹ dọn dẹp phòng.)"
  },
  {
    "id": "w_hsk3_154",
    "hanzi": "打算",
    "pinyin": "dǎsuàn",
    "meaning": "Dự định, tính toán",
    "example": "你暑假有什么打算？(Kỳ nghỉ hè bạn có dự định gì?)"
  },
  {
    "id": "w_hsk3_155",
    "hanzi": "带",
    "pinyin": "dài",
    "meaning": "Mang theo, dẫn theo",
    "example": "出门记得带手机。(Ra ngoài nhớ mang theo điện thoại.)"
  },
  {
    "id": "w_hsk3_156",
    "hanzi": "担心",
    "pinyin": "dānxīn",
    "meaning": "Lo lắng",
    "example": "别担心，一切都会好的。(Đừng lo lắng, mọi chuyện rồi sẽ ổn thôi.)"
  },
  {
    "id": "w_hsk3_157",
    "hanzi": "蛋糕",
    "pinyin": "dàngāo",
    "meaning": "Bánh ngọt, bánh kem",
    "example": "我们买了一个生日蛋糕。(Chúng tôi đã mua một chiếc bánh sinh nhật.)"
  },
  {
    "id": "w_hsk3_158",
    "hanzi": "当然",
    "pinyin": "dāngrán",
    "meaning": "Đương nhiên, tất nhiên",
    "example": "你问我，我当然告诉你。(Bạn hỏi tôi, đương nhiên tôi sẽ nói cho bạn.)"
  },
  {
    "id": "w_hsk3_159",
    "hanzi": "地方",
    "pinyin": "dìfang",
    "meaning": "Nơi, chỗ, địa phương",
    "example": "这个地方风景真不错。(Nơi này phong cảnh thật tuyệt.)"
  },
  {
    "id": "w_hsk3_160",
    "hanzi": "地铁",
    "pinyin": "dìtiě",
    "meaning": "Tàu điện ngầm",
    "example": "坐地铁上班又快又方便。(Đi làm bằng tàu điện ngầm vừa nhanh vừa tiện.)"
  },
  {
    "id": "w_hsk3_161",
    "hanzi": "地图",
    "pinyin": "dìtú",
    "meaning": "Bản đồ",
    "example": "我在地图上找到了学校。(Tôi đã tìm thấy trường học trên bản đồ.)"
  },
  {
    "id": "w_hsk3_162",
    "hanzi": "电梯",
    "pinyin": "diàntī",
    "meaning": "Thang máy",
    "example": "请坐电梯到五楼。(Xin mời đi thang máy lên tầng năm.)"
  },
  {
    "id": "w_hsk3_163",
    "hanzi": "电子邮件",
    "pinyin": "diànzǐ yóujiàn",
    "meaning": "Thư điện tử (Email)",
    "example": "我已经给你发了电子邮件。(Tôi đã gửi email cho bạn rồi.)"
  },
  {
    "id": "w_hsk3_164",
    "hanzi": "东",
    "pinyin": "dōng",
    "meaning": "Phía Đông",
    "example": "太阳从东边升起。(Mặt trời mọc từ phía Đông.)"
  },
  {
    "id": "w_hsk3_165",
    "hanzi": "冬",
    "pinyin": "dōng",
    "meaning": "Mùa đông",
    "example": "冬天常常下雪。(Mùa đông thường hay có tuyết rơi.)"
  },
  {
    "id": "w_hsk3_166",
    "hanzi": "动物",
    "pinyin": "dòngwù",
    "meaning": "Động vật",
    "example": "小朋友们喜欢去动物园看动物。(Các bạn nhỏ thích đến sở thú xem động vật.)"
  },
  {
    "id": "w_hsk3_167",
    "hanzi": "短",
    "pinyin": "duǎn",
    "meaning": "Ngắn",
    "example": "冬天的白天比较短。(Ban ngày mùa đông tương đối ngắn.)"
  },
  {
    "id": "w_hsk3_168",
    "hanzi": "段",
    "pinyin": "duàn",
    "meaning": "Đoạn, quãng",
    "example": "请读一下这段课文。(Xin hãy đọc đoạn bài khóa này.)"
  },
  {
    "id": "w_hsk3_169",
    "hanzi": "锻炼",
    "pinyin": "duànliàn",
    "meaning": "Rèn luyện, tập luyện",
    "example": "爷爷每天早上都锻炼身体。(Ông nội mỗi sáng đều tập thể dục rèn luyện sức khỏe.)"
  },
  {
    "id": "w_hsk3_170",
    "hanzi": "多么",
    "pinyin": "duōme",
    "meaning": "Biết bao, thật là",
    "example": "今天的晚霞多么漂亮啊！(Ráng chiều hôm nay đẹp biết bao!)"
  },
  {
    "id": "w_hsk3_171",
    "hanzi": "饿",
    "pinyin": "è",
    "meaning": "Đói",
    "example": "我饿了，我们去吃饭吧。(Tôi đói rồi, chúng ta đi ăn cơm thôi.)"
  },
  {
    "id": "w_hsk3_172",
    "hanzi": "而且",
    "pinyin": "érqiě",
    "meaning": "Hơn nữa, mà còn",
    "example": "这家店菜好吃，而且很便宜。(Quán này món ăn ngon, hơn nữa còn rất rẻ.)"
  },
  {
    "id": "w_hsk3_173",
    "hanzi": "耳朵",
    "pinyin": "ěrduo",
    "meaning": "Cái tai",
    "example": "兔子的耳朵长长的。(Tai của con thỏ dài dài.)"
  },
  {
    "id": "w_hsk3_174",
    "hanzi": "发烧",
    "pinyin": "fāshāo",
    "meaning": "Bị sốt",
    "example": "他发烧了，需要休息。(Anh ấy bị sốt rồi, cần phải nghỉ ngơi.)"
  },
  {
    "id": "w_hsk3_175",
    "hanzi": "发现",
    "pinyin": "fāxiàn",
    "meaning": "Phát hiện",
    "example": "我发现了一个好方法。(Tôi đã phát hiện ra một phương pháp hay.)"
  },
  {
    "id": "w_hsk3_176",
    "hanzi": "方便",
    "pinyin": "fāngbiàn",
    "meaning": "Thuận tiện, tiện lợi",
    "example": "手机支付非常方便。(Thanh toán qua điện thoại vô cùng tiện lợi.)"
  },
  {
    "id": "w_hsk3_177",
    "hanzi": "放",
    "pinyin": "fàng",
    "meaning": "Đặt, để, thả",
    "example": "请把书放在桌子上。(Xin hãy đặt sách lên trên bàn.)"
  },
  {
    "id": "w_hsk3_178",
    "hanzi": "放心",
    "pinyin": "fàngxīn",
    "meaning": "Yên tâm",
    "example": "妈妈，请您放心吧。(Mẹ ơi, xin mẹ hãy yên tâm nhé.)"
  },
  {
    "id": "w_hsk3_179",
    "hanzi": "分",
    "pinyin": "fēn",
    "meaning": "Phút, điểm, chia",
    "example": "这次考试我得了九十分。(Kỳ thi lần này tôi được 90 điểm.)"
  },
  {
    "id": "w_hsk3_180",
    "hanzi": "附近",
    "pinyin": "fùjìn",
    "meaning": "Gần đây, lân cận",
    "example": "学校附近有一家书店。(Gần trường học có một hiệu sách.)"
  },
  {
    "id": "w_hsk3_181",
    "hanzi": "复习",
    "pinyin": "fùxí",
    "meaning": "Ôn tập",
    "example": "晚上我要复习生词。(Buổi tối tôi phải ôn tập từ mới.)"
  },
  {
    "id": "w_hsk3_182",
    "hanzi": "干净",
    "pinyin": "gānjìng",
    "meaning": "Sạch sẽ",
    "example": "这件衬衫洗得很干净。(Chiếc áo sơ mi này giặt rất sạch sẽ.)"
  },
  {
    "id": "w_hsk3_183",
    "hanzi": "感兴趣",
    "pinyin": "gǎn xìngqù",
    "meaning": "Có hứng thú, quan tâm",
    "example": "我对中国文化很感兴趣。(Tôi rất có hứng thú với văn hóa Trung Quốc.)"
  },
  {
    "id": "w_hsk3_184",
    "hanzi": "感冒",
    "pinyin": "gǎnmào",
    "meaning": "Bị cảm cúm",
    "example": "天气变冷了，小心别感冒。(Trời trở lạnh rồi, cẩn thận kẻo bị cảm.)"
  },
  {
    "id": "w_hsk3_185",
    "hanzi": "刚才",
    "pinyin": "gāngcái",
    "meaning": "Vừa nãy, lúc nãy",
    "example": "刚才谁给你打电话？(Lúc nãy ai gọi điện cho bạn thế?)"
  },
  {
    "id": "w_hsk3_186",
    "hanzi": "根据",
    "pinyin": "gēnjù",
    "meaning": "Căn cứ vào, theo",
    "example": "请根据课文回答问题。(Xin hãy căn cứ vào bài khóa để trả lời câu hỏi.)"
  },
  {
    "id": "w_hsk3_187",
    "hanzi": "跟",
    "pinyin": "gēn",
    "meaning": "Cùng với, theo",
    "example": "周末我跟朋友去爬山。(Cuối tuần tôi đi leo núi cùng bạn.)"
  },
  {
    "id": "w_hsk3_188",
    "hanzi": "更",
    "pinyin": "gèng",
    "meaning": "Càng, hơn nữa",
    "example": "多练习，你的汉语会更好。(Luyện tập nhiều, tiếng Trung của bạn sẽ càng tốt hơn.)"
  },
  {
    "id": "w_hsk3_189",
    "hanzi": "公园",
    "pinyin": "gōngyuán",
    "meaning": "Công viên",
    "example": "傍晚我们去公园散步。(Chiều tối chúng ta đi dạo ở công viên.)"
  },
  {
    "id": "w_hsk3_190",
    "hanzi": "故事",
    "pinyin": "gùshi",
    "meaning": "Câu chuyện",
    "example": "爷爷给我们讲了一个故事。(Ông nội kể cho chúng tôi nghe một câu chuyện.)"
  },
  {
    "id": "w_hsk3_191",
    "hanzi": "刮风",
    "pinyin": "guāfēng",
    "meaning": "Gió thổi",
    "example": "外面刮风了，关好窗户。(Bên ngoài có gió thổi rồi, đóng kỹ cửa sổ nhé.)"
  },
  {
    "id": "w_hsk3_192",
    "hanzi": "关",
    "pinyin": "guān",
    "meaning": "Đóng, tắt",
    "example": "离开教室时请关灯。(Khi rời khỏi lớp học xin hãy tắt đèn.)"
  },
  {
    "id": "w_hsk3_193",
    "hanzi": "关系",
    "pinyin": "guānxi",
    "meaning": "Quan hệ, mối quan hệ",
    "example": "他们两个的关系很好。(Mối quan hệ của hai người họ rất tốt.)"
  },
  {
    "id": "w_hsk3_194",
    "hanzi": "关心",
    "pinyin": "guānxīn",
    "meaning": "Quan tâm",
    "example": "老师非常关心同学们。(Thầy giáo vô cùng quan tâm đến các bạn học sinh.)"
  },
  {
    "id": "w_hsk3_195",
    "hanzi": "关于",
    "pinyin": "guānyú",
    "meaning": "Về, liên quan đến",
    "example": "这是一本关于历史的书。(Đây là một cuốn sách về lịch sử.)"
  },
  {
    "id": "w_hsk3_196",
    "hanzi": "国家",
    "pinyin": "guójiā",
    "meaning": "Đất nước, quốc gia",
    "example": "越南是一个美丽的国家。(Việt Nam là một đất nước tươi đẹp.)"
  },
  {
    "id": "w_hsk3_197",
    "hanzi": "果汁",
    "pinyin": "guǒzhī",
    "meaning": "Nước ép hoa quả",
    "example": "我最喜欢喝新鲜的橙汁和果汁。(Tôi thích nhất uống nước cam và nước ép trái cây tươi.)"
  },
  {
    "id": "w_hsk3_198",
    "hanzi": "过去",
    "pinyin": "guòqù",
    "meaning": "Quá khứ, đi qua",
    "example": "过去的事情就让它过去吧。(Chuyện quá khứ cứ để nó qua đi.)"
  },
  {
    "id": "w_hsk3_199",
    "hanzi": "害怕",
    "pinyin": "hàipà",
    "meaning": "Sợ hãi",
    "example": "别害怕，有我在这里。(Đừng sợ, có tôi ở đây rồi.)"
  },
  {
    "id": "w_hsk3_200",
    "hanzi": "环境",
    "pinyin": "huánjìng",
    "meaning": "Môi trường",
    "example": "我们要一起保护环境。(Chúng ta phải cùng nhau bảo vệ môi trường.)"
  },
  {
    "id": "w_hsk3_201",
    "hanzi": "换",
    "pinyin": "huàn",
    "meaning": "Đổi, thay",
    "example": "我想去银行换钱。(Tôi muốn đến ngân hàng đổi tiền.)"
  }
];

  root.VocabData.HSK3 = (root.VocabData.HSK3 || []).concat(extra);
  if (typeof module === 'object' && module.exports) {
    module.exports = extra;
  }
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
