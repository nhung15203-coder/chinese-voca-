/**
 * Dữ liệu từ vựng chuẩn HSK 4 (Phần 1: 120 từ vựng trung cao cấp)
 */
(function (root) {
  'use strict';
  root.VocabData = root.VocabData || {};
  const part1 = [
  {
    "id": "w_hsk4_001",
    "hanzi": "爱情",
    "pinyin": "àiqíng",
    "meaning": "Tình yêu",
    "example": "这是一部关于爱情的电影。(Đây là một bộ phim về tình yêu.)"
  },
  {
    "id": "w_hsk4_002",
    "hanzi": "安排",
    "pinyin": "ānpái",
    "meaning": "Sắp xếp, bố trí",
    "example": "我已经安排好明天的工作了。(Tôi đã sắp xếp xong công việc ngày mai rồi.)"
  },
  {
    "id": "w_hsk4_003",
    "hanzi": "安全",
    "pinyin": "ānquán",
    "meaning": "An toàn",
    "example": "出门在外要注意安全。(Ra ngoài phải chú ý an toàn.)"
  },
  {
    "id": "w_hsk4_004",
    "hanzi": "按时",
    "pinyin": "ànshí",
    "meaning": "Đúng giờ, đúng hạn",
    "example": "请大家按时交作业。(Mời mọi người nộp bài tập đúng hạn.)"
  },
  {
    "id": "w_hsk4_005",
    "hanzi": "按照",
    "pinyin": "ànzhào",
    "meaning": "Theo, dựa theo, chiếu theo",
    "example": "请按照要求填写表格。(Xin hãy điền vào biểu mẫu theo đúng yêu cầu.)"
  },
  {
    "id": "w_hsk4_006",
    "hanzi": "百分之",
    "pinyin": "bǎifēnzhī",
    "meaning": "Phần trăm (%)",
    "example": "我对这次考试有百分之百的信心。(Tôi có 100% tự tin vào kỳ thi lần này.)"
  },
  {
    "id": "w_hsk4_007",
    "hanzi": "棒",
    "pinyin": "bàng",
    "meaning": "Giỏi, tuyệt vời, xuất sắc",
    "example": "你今天表现得真棒！(Hôm nay bạn thể hiện thật tuyệt vời!)"
  },
  {
    "id": "w_hsk4_008",
    "hanzi": "包子",
    "pinyin": "bāozi",
    "meaning": "Bánh bao",
    "example": "早饭我买了两个肉包子。(Bữa sáng tôi mua hai cái bánh bao thịt.)"
  },
  {
    "id": "w_hsk4_009",
    "hanzi": "保护",
    "pinyin": "bǎohù",
    "meaning": "Bảo vệ",
    "example": "我们要保护野生动物。(Chúng ta cần bảo vệ động vật hoang dã.)"
  },
  {
    "id": "w_hsk4_010",
    "hanzi": "保证",
    "pinyin": "bǎozhèng",
    "meaning": "Đảm bảo, cam đoan",
    "example": "我保证以后不再迟到了。(Tôi cam đoan sau này sẽ không đến muộn nữa.)"
  },
  {
    "id": "w_hsk4_011",
    "hanzi": "报名",
    "pinyin": "bàomíng",
    "meaning": "Đăng ký, ghi danh",
    "example": "你想报名参加汉语比赛吗？(Bạn có muốn đăng ký tham gia cuộc thi tiếng Trung không?)"
  },
  {
    "id": "w_hsk4_012",
    "hanzi": "抱",
    "pinyin": "bào",
    "meaning": "Ôm, bế",
    "example": "妈妈轻轻地抱着小宝宝。(Mẹ nhẹ nhàng bế em bé.)"
  },
  {
    "id": "w_hsk4_013",
    "hanzi": "抱歉",
    "pinyin": "bàoqiàn",
    "meaning": "Xin lỗi, lấy làm tiếc",
    "example": "真抱歉，让你久等了。(Thật xin lỗi, để bạn đợi lâu rồi.)"
  },
  {
    "id": "w_hsk4_014",
    "hanzi": "倍",
    "pinyin": "bèi",
    "meaning": "Lần, gấp bội",
    "example": "今年的学生人数是去年的两倍。(Số học sinh năm nay gấp đôi năm ngoái.)"
  },
  {
    "id": "w_hsk4_015",
    "hanzi": "本来",
    "pinyin": "běnlái",
    "meaning": "Vốn dĩ, ban đầu",
    "example": "我本来想去北京，后来改去上海了。(Tôi vốn dĩ định đi Bắc Kinh, sau đó đổi sang đi Thượng Hải.)"
  },
  {
    "id": "w_hsk4_016",
    "hanzi": "笨",
    "pinyin": "bèn",
    "meaning": "Ngốc, vụng về",
    "example": "只要肯努力，就不算笨。(Chỉ cần chịu cố gắng thì không hề ngốc.)"
  },
  {
    "id": "w_hsk4_017",
    "hanzi": "比如",
    "pinyin": "bǐrú",
    "meaning": "Ví dụ như",
    "example": "我喜欢很多运动，比如游泳和跑步。(Tôi thích nhiều môn thể thao, ví dụ như bơi lội và chạy bộ.)"
  },
  {
    "id": "w_hsk4_018",
    "hanzi": "毕业",
    "pinyin": "bìyè",
    "meaning": "Tốt nghiệp",
    "example": "姐姐去年从大学毕业了。(Chị gái đã tốt nghiệp đại học năm ngoái.)"
  },
  {
    "id": "w_hsk4_019",
    "hanzi": "遍",
    "pinyin": "biàn",
    "meaning": "Lần, lượt (từ đầu đến cuối)",
    "example": "这篇课文我读了三遍。(Bài khóa này tôi đã đọc ba lượt rồi.)"
  },
  {
    "id": "w_hsk4_020",
    "hanzi": "标准",
    "pinyin": "biāozhǔn",
    "meaning": "Tiêu chuẩn, chuẩn xác",
    "example": "他的普通话发音非常标准。(Phát âm tiếng Phổ thông của anh ấy rất chuẩn.)"
  },
  {
    "id": "w_hsk4_021",
    "hanzi": "表格",
    "pinyin": "biǎogé",
    "meaning": "Bảng biểu, mẫu đơn",
    "example": "请把这张表格填好。(Xin hãy điền xong bảng biểu này.)"
  },
  {
    "id": "w_hsk4_022",
    "hanzi": "表示",
    "pinyin": "biǎoshì",
    "meaning": "Biểu thị, tỏ ý",
    "example": "他对我们的建议表示同意。(Anh ấy tỏ ý đồng ý với đề xuất của chúng tôi.)"
  },
  {
    "id": "w_hsk4_023",
    "hanzi": "表扬",
    "pinyin": "biǎoyáng",
    "meaning": "Khen ngợi, biểu dương",
    "example": "老师表扬了进步很大的同学。(Cô giáo khen ngợi bạn học sinh có tiến bộ lớn.)"
  },
  {
    "id": "w_hsk4_024",
    "hanzi": "饼干",
    "pinyin": "bǐnggān",
    "meaning": "Bánh quy",
    "example": "饿的时候可以先吃点饼干。(Lúc đói có thể ăn tạm một chút bánh quy.)"
  },
  {
    "id": "w_hsk4_025",
    "hanzi": "并且",
    "pinyin": "bìngqiě",
    "meaning": "Hơn nữa, đồng thời",
    "example": "她聪明并且非常勤奋。(Cô ấy thông minh và đồng thời rất chăm chỉ.)"
  },
  {
    "id": "w_hsk4_026",
    "hanzi": "博士",
    "pinyin": "bóshì",
    "meaning": "Tiến sĩ",
    "example": "我哥哥是一名经济学博士。(Anh trai tôi là một tiến sĩ kinh tế học.)"
  },
  {
    "id": "w_hsk4_027",
    "hanzi": "不得不",
    "pinyin": "bùdébù",
    "meaning": "Không thể không, đành phải",
    "example": "因为下雨，我们不得不取消野餐。(Vì trời mưa, chúng tôi đành phải hủy buổi dã ngoại.)"
  },
  {
    "id": "w_hsk4_028",
    "hanzi": "不管",
    "pinyin": "bùguǎn",
    "meaning": "Bất kể, cho dù",
    "example": "不管多忙，每天都要复习生词。(Bất kể bận thế nào, mỗi ngày đều phải ôn từ mới.)"
  },
  {
    "id": "w_hsk4_029",
    "hanzi": "不过",
    "pinyin": "búguò",
    "meaning": "Nhưng, tuy nhiên",
    "example": "这双鞋很好看，不过有点小。(Đôi giày này rất đẹp, nhưng hơi nhỏ một chút.)"
  },
  {
    "id": "w_hsk4_030",
    "hanzi": "不仅",
    "pinyin": "bùjǐn",
    "meaning": "Không những, chẳng những",
    "example": "他不仅会说汉语，还会写汉字。(Anh ấy không những biết nói tiếng Trung mà còn biết viết chữ Hán.)"
  },
  {
    "id": "w_hsk4_031",
    "hanzi": "部分",
    "pinyin": "bùfen",
    "meaning": "Bộ phận, phần",
    "example": "大部分同学都通过了考试。(Đại đa số các bạn học sinh đều đã vượt qua kỳ thi.)"
  },
  {
    "id": "w_hsk4_032",
    "hanzi": "擦",
    "pinyin": "cā",
    "meaning": "Lau, chùi",
    "example": "值日生正在擦黑板。(Bạn trực nhật đang lau bảng đen.)"
  },
  {
    "id": "w_hsk4_033",
    "hanzi": "猜",
    "pinyin": "cāi",
    "meaning": "Đoán",
    "example": "你猜我手里拿着什么？(Bạn đoán xem trong tay tôi đang cầm gì?)"
  },
  {
    "id": "w_hsk4_034",
    "hanzi": "材料",
    "pinyin": "cáiliào",
    "meaning": "Tài liệu, vật liệu",
    "example": "请把申请材料准备好。(Xin hãy chuẩn bị sẵn tài liệu đăng ký.)"
  },
  {
    "id": "w_hsk4_035",
    "hanzi": "参观",
    "pinyin": "cānguān",
    "meaning": "Tham quan",
    "example": "明天我们去参观历史博物馆。(Ngày mai chúng tôi đi tham quan bảo tàng lịch sử.)"
  },
  {
    "id": "w_hsk4_036",
    "hanzi": "餐厅",
    "pinyin": "cāntīng",
    "meaning": "Nhà hàng, phòng ăn",
    "example": "这家餐厅的菜非常有特色。(Món ăn của nhà hàng này rất đặc sắc.)"
  },
  {
    "id": "w_hsk4_037",
    "hanzi": "差不多",
    "pinyin": "chàbuduō",
    "meaning": "Xấp xỉ, gần như, tương đương",
    "example": "我们两个的身高差不多。(Chiều cao của hai chúng tôi xấp xỉ nhau.)"
  },
  {
    "id": "w_hsk4_038",
    "hanzi": "尝",
    "pinyin": "cháng",
    "meaning": "Nếm thử",
    "example": "你尝尝我做的菜味道怎么样。(Bạn nếm thử xem món tôi nấu hương vị thế nào.)"
  },
  {
    "id": "w_hsk4_039",
    "hanzi": "场",
    "pinyin": "chǎng",
    "meaning": "Trận, buổi (lượng từ), sân bãi",
    "example": "昨晚我看了一场精彩的球赛。(Tối qua tôi đã xem một trận bóng đá đặc sắc.)"
  },
  {
    "id": "w_hsk4_040",
    "hanzi": "超过",
    "pinyin": "chāoguò",
    "meaning": "Vượt quá, hơn",
    "example": "参加活动的人数超过了五百。(Số người tham gia hoạt động đã vượt quá năm trăm.)"
  },
  {
    "id": "w_hsk4_041",
    "hanzi": "成功",
    "pinyin": "chénggōng",
    "meaning": "Thành công",
    "example": "坚持不懈才能取得成功。(Kiên trì không ngừng mới có thể đạt được thành công.)"
  },
  {
    "id": "w_hsk4_042",
    "hanzi": "成为",
    "pinyin": "chéngwéi",
    "meaning": "Trở thành",
    "example": "他梦想成为一名优秀的翻译。(Anh ấy mơ ước trở thành một phiên dịch viên xuất sắc.)"
  },
  {
    "id": "w_hsk4_043",
    "hanzi": "诚实",
    "pinyin": "chéngshí",
    "meaning": "Trung thực, thật thà",
    "example": "做一个诚实的人很重要。(Làm một người trung thực rất quan trọng.)"
  },
  {
    "id": "w_hsk4_044",
    "hanzi": "乘坐",
    "pinyin": "chéngzuò",
    "meaning": "Đi (xe, tàu, máy bay)",
    "example": "请大家按顺序乘坐地铁。(Xin mọi người đi tàu điện ngầm theo đúng thứ tự.)"
  },
  {
    "id": "w_hsk4_045",
    "hanzi": "吃惊",
    "pinyin": "chījīng",
    "meaning": "Ngạc nhiên, giật mình",
    "example": "听到这个消息，大家都非常吃惊。(Nghe tin này, mọi người đều vô cùng ngạc nhiên.)"
  },
  {
    "id": "w_hsk4_046",
    "hanzi": "重新",
    "pinyin": "chóngxīn",
    "meaning": "Lại từ đầu, làm lại",
    "example": "刚才写错了，我重新写一遍。(Lúc nãy viết sai rồi, tôi viết lại một lượt.)"
  },
  {
    "id": "w_hsk4_047",
    "hanzi": "抽烟",
    "pinyin": "chōuyān",
    "meaning": "Hút thuốc lá",
    "example": "公共场所禁止抽烟。(Nơi công cộng nghiêm cấm hút thuốc lá.)"
  },
  {
    "id": "w_hsk4_048",
    "hanzi": "出差",
    "pinyin": "chūchāi",
    "meaning": "Đi công tác",
    "example": "爸爸下周要去胡志明市出差。(Tuần sau bố phải đi công tác ở TP. Hồ Chí Minh.)"
  },
  {
    "id": "w_hsk4_049",
    "hanzi": "出发",
    "pinyin": "chūfā",
    "meaning": "Xuất phát, khởi hành",
    "example": "我们明天早上六点准时出发。(Sáng mai 6 giờ chúng ta xuất phát đúng giờ.)"
  },
  {
    "id": "w_hsk4_050",
    "hanzi": "出生",
    "pinyin": "chūshēng",
    "meaning": "Sinh ra, ra đời",
    "example": "我出生在河内。(Tôi sinh ra ở Hà Nội.)"
  },
  {
    "id": "w_hsk4_051",
    "hanzi": "厨房",
    "pinyin": "chúfáng",
    "meaning": "Nhà bếp, phòng bếp",
    "example": "妈妈正在厨房里做晚饭。(Mẹ đang nấu bữa tối trong phòng bếp.)"
  },
  {
    "id": "w_hsk4_052",
    "hanzi": "传真",
    "pinyin": "chuánzhēn",
    "meaning": "Fax, bản fax",
    "example": "请把合同传真给我们公司。(Xin hãy gửi bản hợp đồng qua fax cho công ty chúng tôi.)"
  },
  {
    "id": "w_hsk4_053",
    "hanzi": "窗户",
    "pinyin": "chuānghu",
    "meaning": "Cửa sổ",
    "example": "请把窗户打开透透气。(Xin hãy mở cửa sổ ra cho thoáng khí.)"
  },
  {
    "id": "w_hsk4_054",
    "hanzi": "词语",
    "pinyin": "cíyǔ",
    "meaning": "Từ ngữ",
    "example": "请用这个词语造一个句子。(Xin hãy dùng từ ngữ này đặt một câu.)"
  },
  {
    "id": "w_hsk4_055",
    "hanzi": "从来",
    "pinyin": "cónglái",
    "meaning": "Từ trước đến nay",
    "example": "他从来不迟到。(Anh ấy từ trước đến nay chưa bao giờ đến muộn.)"
  },
  {
    "id": "w_hsk4_056",
    "hanzi": "粗心",
    "pinyin": "cūxīn",
    "meaning": "Cẩu thả, sơ ý, bất cẩn",
    "example": "考试的时候千万不能粗心。(Khi thi tuyệt đối không được bất cẩn.)"
  },
  {
    "id": "w_hsk4_057",
    "hanzi": "存",
    "pinyin": "cún",
    "meaning": "Lưu trữ, gửi (tiền), để dành",
    "example": "我把重要的文件存到电脑里了。(Tôi đã lưu tài liệu quan trọng vào máy tính rồi.)"
  },
  {
    "id": "w_hsk4_058",
    "hanzi": "错误",
    "pinyin": "cuòwù",
    "meaning": "Sai lầm, lỗi sai",
    "example": "发现错误要及时改正。(Phát hiện lỗi sai phải kịp thời sửa chữa.)"
  },
  {
    "id": "w_hsk4_059",
    "hanzi": "答案",
    "pinyin": "dá'àn",
    "meaning": "Đáp án, câu trả lời",
    "example": "这道题的标准答案是什么？(Đáp án chuẩn của câu hỏi này là gì?)"
  },
  {
    "id": "w_hsk4_060",
    "hanzi": "打扮",
    "pinyin": "dǎban",
    "meaning": "Trang điểm, ăn diện",
    "example": "今天她打扮得特别漂亮。(Hôm nay cô ấy trang điểm vô cùng xinh đẹp.)"
  },
  {
    "id": "w_hsk4_061",
    "hanzi": "打扰",
    "pinyin": "dǎrǎo",
    "meaning": "Làm phiền, quấy rầy",
    "example": "不好意思，打扰您一下。(Xin lỗi, làm phiền ngài một chút ạ.)"
  },
  {
    "id": "w_hsk4_062",
    "hanzi": "打印",
    "pinyin": "dǎyìn",
    "meaning": "In ấn",
    "example": "麻烦你帮我打印这份资料。(Phiền bạn giúp tôi in tài liệu này.)"
  },
  {
    "id": "w_hsk4_063",
    "hanzi": "打招呼",
    "pinyin": "dǎ zhāohu",
    "meaning": "Chào hỏi",
    "example": "见到老师要主动打招呼。(Gặp thầy cô phải chủ động chào hỏi.)"
  },
  {
    "id": "w_hsk4_064",
    "hanzi": "打折",
    "pinyin": "dǎzhé",
    "meaning": "Giảm giá",
    "example": "这家商店今天全部商品打八折。(Cửa hàng này hôm nay toàn bộ sản phẩm giảm 20%.)"
  },
  {
    "id": "w_hsk4_065",
    "hanzi": "打针",
    "pinyin": "dǎzhēn",
    "meaning": "Tiêm thuốc",
    "example": "小孩子大多害怕打针。(Trẻ nhỏ đa số đều sợ tiêm thuốc.)"
  },
  {
    "id": "w_hsk4_066",
    "hanzi": "大概",
    "pinyin": "dàgài",
    "meaning": "Đại khái, khoảng chừng",
    "example": "从这里到机场大概需要四十分钟。(Từ đây đến sân bay mất khoảng chừng 40 phút.)"
  },
  {
    "id": "w_hsk4_067",
    "hanzi": "大使馆",
    "pinyin": "dàshǐguǎn",
    "meaning": "Đại sứ quán",
    "example": "我去大使馆办理签证。(Tôi đến đại sứ quán làm thủ tục thị thực.)"
  },
  {
    "id": "w_hsk4_068",
    "hanzi": "大约",
    "pinyin": "dàyuē",
    "meaning": "Khoảng, độ chừng",
    "example": "会议大约持续两个小时。(Cuộc họp kéo dài khoảng hai tiếng đồng hồ.)"
  },
  {
    "id": "w_hsk4_069",
    "hanzi": "大夫",
    "pinyin": "dàifu",
    "meaning": "Bác sĩ, thầy thuốc",
    "example": "王大夫给病人仔细检查了身体。(Bác sĩ Vương đã kiểm tra sức khỏe kỹ lưỡng cho bệnh nhân.)"
  },
  {
    "id": "w_hsk4_070",
    "hanzi": "戴",
    "pinyin": "dài",
    "meaning": "Đeo, đội (mũ, kính, đồng hồ)",
    "example": "她戴着一副白色的眼镜。(Cô ấy đeo một cặp kính màu trắng.)"
  },
  {
    "id": "w_hsk4_071",
    "hanzi": "当",
    "pinyin": "dāng",
    "meaning": "Làm (nghề), giữ chức; khi",
    "example": "他长大后想当一名老师。(Lớn lên cậu ấy muốn làm một người thầy giáo.)"
  },
  {
    "id": "w_hsk4_072",
    "hanzi": "当时",
    "pinyin": "dāngshí",
    "meaning": "Lúc đó, khi ấy",
    "example": "当时我并不在现场。(Lúc đó tôi không hề có mặt tại hiện trường.)"
  },
  {
    "id": "w_hsk4_073",
    "hanzi": "刀",
    "pinyin": "dāo",
    "meaning": "Con dao",
    "example": "用刀切水果的时候要小心。(Khi dùng dao cắt hoa quả phải cẩn thận.)"
  },
  {
    "id": "w_hsk4_074",
    "hanzi": "导游",
    "pinyin": "dǎoyóu",
    "meaning": "Hướng dẫn viên du lịch",
    "example": "导游给我们介绍了许多名胜古迹。(Hướng dẫn viên đã giới thiệu cho chúng tôi nhiều danh lam thắng cảnh.)"
  },
  {
    "id": "w_hsk4_075",
    "hanzi": "到处",
    "pinyin": "dàochù",
    "meaning": "Khắp nơi, đâu đâu cũng",
    "example": "春天到了，公园里到处是鲜花。(Mùa xuân đến rồi, trong công viên khắp nơi đều là hoa tươi.)"
  },
  {
    "id": "w_hsk4_076",
    "hanzi": "到底",
    "pinyin": "dàodǐ",
    "meaning": "Rốt cuộc, đến cùng",
    "example": "你到底去不去参加聚会？(Rốt cuộc bạn có đi tham dự buổi tiệc không?)"
  },
  {
    "id": "w_hsk4_077",
    "hanzi": "倒",
    "pinyin": "dào",
    "meaning": "Rót (nước), đổ (rác); đảo ngược",
    "example": "请帮我倒一杯热茶。(Xin hãy rót giúp tôi một ly trà nóng.)"
  },
  {
    "id": "w_hsk4_078",
    "hanzi": "道歉",
    "pinyin": "dàoqiàn",
    "meaning": "Xin lỗi, tạ lỗi",
    "example": "做错了事应该向别人道歉。(Làm sai việc nên xin lỗi người khác.)"
  },
  {
    "id": "w_hsk4_079",
    "hanzi": "得意",
    "pinyin": "déyì",
    "meaning": "Đắc ý, tự hào",
    "example": "取得好成绩后不要太得意。(Sau khi đạt thành tích tốt đừng quá đắc ý.)"
  },
  {
    "id": "w_hsk4_080",
    "hanzi": "得",
    "pinyin": "děi",
    "meaning": "Phải, cần phải",
    "example": "时间不早了，我得回去了。(Không còn sớm nữa, tôi phải về rồi.)"
  },
  {
    "id": "w_hsk4_081",
    "hanzi": "登机牌",
    "pinyin": "dēngjīpái",
    "meaning": "Thẻ lên máy bay",
    "example": "请出示您的护照和登机牌。(Xin vui lòng xuất trình hộ chiếu và thẻ lên máy bay của quý khách.)"
  },
  {
    "id": "w_hsk4_082",
    "hanzi": "等",
    "pinyin": "děng",
    "meaning": "Vân vân, các thứ (liệt kê)",
    "example": "书店里有小说、词典、杂志等书籍。(Trong hiệu sách có tiểu thuyết, từ điển, tạp chí v.v.)"
  },
  {
    "id": "w_hsk4_083",
    "hanzi": "低",
    "pinyin": "dī",
    "meaning": "Thấp, cúi xuống",
    "example": "今天的气温比昨天低了五度。(Nhiệt độ hôm nay thấp hơn hôm qua 5 độ.)"
  },
  {
    "id": "w_hsk4_084",
    "hanzi": "底",
    "pinyin": "dǐ",
    "meaning": "Đáy, cuối (tháng, năm)",
    "example": "今年年底我要去旅游。(Cuối năm nay tôi muốn đi du lịch.)"
  },
  {
    "id": "w_hsk4_085",
    "hanzi": "地点",
    "pinyin": "dìdiǎn",
    "meaning": "Địa điểm",
    "example": "请通知大家开会的时间和地点。(Xin hãy thông báo cho mọi người thời gian và địa điểm họp.)"
  },
  {
    "id": "w_hsk4_086",
    "hanzi": "地球",
    "pinyin": "dìqiú",
    "meaning": "Trái Đất",
    "example": "地球是我们共同的家园。(Trái Đất là ngôi nhà chung của chúng ta.)"
  },
  {
    "id": "w_hsk4_087",
    "hanzi": "地址",
    "pinyin": "dìzhǐ",
    "meaning": "Địa chỉ",
    "example": "请把您的收货地址发给我。(Xin hãy gửi địa chỉ nhận hàng của bạn cho tôi.)"
  },
  {
    "id": "w_hsk4_088",
    "hanzi": "调查",
    "pinyin": "diàochá",
    "meaning": "Điều tra, khảo sát",
    "example": "我们在做一份关于学习习惯的调查。(Chúng tôi đang làm một bản khảo sát về thói quen học tập.)"
  },
  {
    "id": "w_hsk4_089",
    "hanzi": "掉",
    "pinyin": "diào",
    "meaning": "Rơi, rụng, đánh mất",
    "example": "秋天树叶都掉了。(Mùa thu lá cây đều rụng cả rồi.)"
  },
  {
    "id": "w_hsk4_090",
    "hanzi": "丢",
    "pinyin": "diū",
    "meaning": "Mất, đánh rơi, vứt",
    "example": "我的钥匙不小心弄丢了。(Chìa khóa của tôi vô tình làm mất rồi.)"
  },
  {
    "id": "w_hsk4_091",
    "hanzi": "动作",
    "pinyin": "dòngzuò",
    "meaning": "Động tác, hành động",
    "example": "她的跳舞动作非常优美。(Động tác múa của cô ấy vô cùng uyển chuyển.)"
  },
  {
    "id": "w_hsk4_092",
    "hanzi": "堵车",
    "pinyin": "dǔchē",
    "meaning": "Tắc đường, kẹt xe",
    "example": "早上上班路上经常堵车。(Buổi sáng trên đường đi làm thường xuyên bị tắc đường.)"
  },
  {
    "id": "w_hsk4_093",
    "hanzi": "肚子",
    "pinyin": "dùzi",
    "meaning": "Cái bụng",
    "example": "我吃得太饱，肚子有点撑。(Tôi ăn no quá, bụng hơi căng.)"
  },
  {
    "id": "w_hsk4_094",
    "hanzi": "短信",
    "pinyin": "duǎnxìn",
    "meaning": "Tin nhắn",
    "example": "我给你发了一条短信，收到了吗？(Tôi gửi cho bạn một tin nhắn, bạn nhận được chưa?)"
  },
  {
    "id": "w_hsk4_095",
    "hanzi": "对话",
    "pinyin": "duìhuà",
    "meaning": "Hội thoại, đối thoại",
    "example": "请两人一组练习这段对话。(Xin mời hai người một nhóm luyện tập đoạn hội thoại này.)"
  },
  {
    "id": "w_hsk4_096",
    "hanzi": "对面",
    "pinyin": "duìmiàn",
    "meaning": "Đối diện",
    "example": "银行就在我们学校的对面。(Ngân hàng nằm ngay đối diện trường học của chúng tôi.)"
  },
  {
    "id": "w_hsk4_097",
    "hanzi": "对于",
    "pinyin": "duìyú",
    "meaning": "Đối với, về vấn đề",
    "example": "对于这个问题，你有什么看法？(Đối với vấn đề này, bạn có quan điểm gì?)"
  },
  {
    "id": "w_hsk4_098",
    "hanzi": "儿童",
    "pinyin": "értóng",
    "meaning": "Trẻ em, nhi đồng",
    "example": "六月一日是国际儿童节。(Ngày 1 tháng 6 là ngày Quốc tế Thiếu nhi.)"
  },
  {
    "id": "w_hsk4_099",
    "hanzi": "而",
    "pinyin": "ér",
    "meaning": "Mà, nhưng mà",
    "example": "他不是老师，而是医生。(Anh ấy không phải giáo viên, mà là bác sĩ.)"
  },
  {
    "id": "w_hsk4_100",
    "hanzi": "发生",
    "pinyin": "fāshēng",
    "meaning": "Phát sinh, xảy ra",
    "example": "刚才外面发生了什么事？(Lúc nãy bên ngoài đã xảy ra chuyện gì vậy?)"
  },
  {
    "id": "w_hsk4_101",
    "hanzi": "发展",
    "pinyin": "fāzhǎn",
    "meaning": "Phát triển",
    "example": "近年来科技发展得非常快。(Những năm gần đây khoa học công nghệ phát triển rất nhanh.)"
  },
  {
    "id": "w_hsk4_102",
    "hanzi": "法律",
    "pinyin": "fǎlǜ",
    "meaning": "Pháp luật",
    "example": "每个公民都应该遵守法律。(Mỗi công dân đều nên tuân thủ pháp luật.)"
  },
  {
    "id": "w_hsk4_103",
    "hanzi": "翻译",
    "pinyin": "fānyì",
    "meaning": "Phiên dịch, dịch thuật",
    "example": "请把这句话翻译成越南语。(Xin hãy dịch câu này sang tiếng Việt.)"
  },
  {
    "id": "w_hsk4_104",
    "hanzi": "烦恼",
    "pinyin": "fánnǎo",
    "meaning": "Phiền não, lo âu",
    "example": "听音乐可以帮我忘记烦恼。(Nghe nhạc có thể giúp tôi quên đi phiền muộn.)"
  },
  {
    "id": "w_hsk4_105",
    "hanzi": "反对",
    "pinyin": "fǎnduì",
    "meaning": "Phản đối",
    "example": "没有人反对这个计划。(Không ai phản đối kế hoạch này cả.)"
  },
  {
    "id": "w_hsk4_106",
    "hanzi": "方法",
    "pinyin": "fāngfǎ",
    "meaning": "Phương pháp, cách thức",
    "example": "找到适合自己的学习方法非常重要。(Tìm được phương pháp học phù hợp với bản thân rất quan trọng.)"
  },
  {
    "id": "w_hsk4_107",
    "hanzi": "方面",
    "pinyin": "fāngmiàn",
    "meaning": "Phương diện, mặt",
    "example": "他在工作方面很有经验。(Anh ấy rất có kinh nghiệm về phương diện công việc.)"
  },
  {
    "id": "w_hsk4_108",
    "hanzi": "方向",
    "pinyin": "fāngxiàng",
    "meaning": "Phương hướng",
    "example": "我们走的方向对吗？(Phương hướng chúng ta đang đi có đúng không?)"
  },
  {
    "id": "w_hsk4_109",
    "hanzi": "房东",
    "pinyin": "fángdōng",
    "meaning": "Chủ nhà (cho thuê)",
    "example": "房东阿姨对我们很照顾。(Cô chủ nhà rất quan tâm chăm sóc chúng tôi.)"
  },
  {
    "id": "w_hsk4_110",
    "hanzi": "放弃",
    "pinyin": "fàngqì",
    "meaning": "Từ bỏ, bỏ cuộc",
    "example": "无论遇到什么困难都不要放弃。(Dù gặp khó khăn gì cũng đừng bao giờ bỏ cuộc.)"
  },
  {
    "id": "w_hsk4_111",
    "hanzi": "放暑假",
    "pinyin": "fàng shǔjià",
    "meaning": "Nghỉ hè",
    "example": "下个月学生们就要放暑假了。(Tháng sau các bạn học sinh sẽ được nghỉ hè rồi.)"
  },
  {
    "id": "w_hsk4_112",
    "hanzi": "放松",
    "pinyin": "fàngsōng",
    "meaning": "Thư giãn, thả lỏng",
    "example": "周末听听音乐放松一下吧。(Cuối tuần nghe chút nhạc thư giãn đi nhé.)"
  },
  {
    "id": "w_hsk4_113",
    "hanzi": "份",
    "pinyin": "fèn",
    "meaning": "Phần, bản (lượng từ cho báo, tài liệu, công việc)",
    "example": "我找到了一份新工作。(Tôi đã tìm được một công việc mới.)"
  },
  {
    "id": "w_hsk4_114",
    "hanzi": "丰富",
    "pinyin": "fēngfù",
    "meaning": "Phong phú, làm phong phú",
    "example": "阅读可以丰富我们的知识。(Đọc sách có thể làm phong phú kiến thức của chúng ta.)"
  },
  {
    "id": "w_hsk4_115",
    "hanzi": "否则",
    "pinyin": "fǒuzé",
    "meaning": "Nếu không thì, bằng không",
    "example": "快走吧，否则要迟到了。(Đi nhanh lên, nếu không thì sẽ muộn mất.)"
  },
  {
    "id": "w_hsk4_116",
    "hanzi": "符合",
    "pinyin": "fúhé",
    "meaning": "Phù hợp, đáp ứng",
    "example": "他的条件完全符合公司的要求。(Điều kiện của anh ấy hoàn toàn phù hợp yêu cầu công ty.)"
  },
  {
    "id": "w_hsk4_117",
    "hanzi": "富",
    "pinyin": "fù",
    "meaning": "Giàu có",
    "example": "勤劳可以让人走向富裕。(Chăm chỉ có thể giúp con người hướng tới giàu có.)"
  },
  {
    "id": "w_hsk4_118",
    "hanzi": "负责",
    "pinyin": "fùzé",
    "meaning": "Phụ trách, chịu trách nhiệm",
    "example": "张老师负责教我们听力课。(Cô Trương phụ trách dạy lớp nghe hiểu cho chúng tôi.)"
  },
  {
    "id": "w_hsk4_119",
    "hanzi": "复印",
    "pinyin": "fùyìn",
    "meaning": "Photocopy, sao chụp",
    "example": "请帮我把身份证复印一下。(Xin hãy giúp tôi photo thẻ căn cước một chút.)"
  },
  {
    "id": "w_hsk4_120",
    "hanzi": "复杂",
    "pinyin": "fùzá",
    "meaning": "Phức tạp",
    "example": "这个问题比想象中要复杂得多。(Vấn đề này phức tạp hơn tưởng tượng nhiều.)"
  }
];

  root.VocabData.HSK4 = (root.VocabData.HSK4 || []).concat(part1);
  if (typeof module === 'object' && module.exports) {
    module.exports = part1;
  }
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
