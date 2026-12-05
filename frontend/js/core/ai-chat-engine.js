/**
 * CHINESE VOCABULARY MASTER - AI CONVERSATION ENGINE
 * Trợ lý AI luyện hội thoại tiếng Trung thông minh (HSK 1 - HSK 4)
 * Hỗ trợ: Tra cứu từ vựng HSK 1-4, Hỏi đáp giao tiếp tự nhiên, và 6 tình huống thực tế.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(root);
  } else {
    root.AiChatEngine = factory(root);
  }
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this), function (root) {
  'use strict';

  const SCENARIOS = [
    {
      id: 'greeting',
      title: 'Chào hỏi & Làm quen',
      level: 'HSK 1',
      aiName: 'Tiểu Mỹ (小美)',
      opening: {
        hanzi: '你好！我叫小美，很高兴认识你！你叫什么名字？',
        pinyin: 'Nǐ hǎo! Wǒ jiào Xiǎoměi, hěn gāoxìng rènshi nǐ! Nǐ jiào shénme míngzi?',
        meaning: 'Chào bạn! Mình tên là Tiểu Mỹ, rất vui được làm quen với bạn! Bạn tên là gì?'
      },
      suggestions: [
        { hanzi: '你好！我叫安，我也很高兴认识你。', pinyin: 'Nǐ hǎo! Wǒ jiào Ān, wǒ yě hěn gāoxìng rènshi nǐ.', meaning: 'Chào bạn! Mình tên An, mình cũng rất vui được làm quen với bạn.' },
        { hanzi: '我是越南人，我在学习汉语。', pinyin: 'Wǒ shì Yuènánrén, wǒ zài xuéxí Hànyǔ.', meaning: 'Mình là người Việt Nam, mình đang học tiếng Trung.' },
        { hanzi: '你今天怎么样？', pinyin: 'Nǐ jīntiān zěnmeyàng?', meaning: 'Hôm nay bạn thế nào?' }
      ],
      turns: [
        {
          keywords: ['叫', '名字', '我叫', '我是', 'jiao', 'mingzi', 'tên'],
          reply: {
            hanzi: '你的名字真好听！你是哪国人？你学习汉语多久了？',
            pinyin: 'Nǐ de míngzi zhēn hǎotīng! Nǐ shì nǎ guó rén? Nǐ xuéxí Hànyǔ duōjiǔ le?',
            meaning: 'Tên của bạn hay thật đấy! Bạn là người nước nào? Bạn học tiếng Trung bao lâu rồi?'
          },
          tip: 'Mẹo giao tiếp: Dùng mẫu câu "我叫 + [Tên]" hoặc "我是 + [Quốc gia] + 人" để giới thiệu bản thân.'
        },
        {
          keywords: ['越南', '中国', '学习', '汉语', '中文', 'yuenan', 'hanyu', 'tiếng trung'],
          reply: {
            hanzi: '太棒了！你的汉语说得很好，声调也很标准！平时你喜欢做什么？',
            pinyin: 'Tài bàng le! Nǐ de Hànyǔ shuō de hěn hǎo, shēngdiào yě hěn biāozhǔn! Píngshí nǐ xǐhuan zuò shénme?',
            meaning: 'Tuyệt vời! Tiếng Trung của bạn nói rất tốt, thanh điệu cũng rất chuẩn! Bình thường bạn thích làm gì?'
          },
          tip: 'Cấu trúc hay: "说得很好" (nói rất tốt) dùng trợ từ trình độ 得 (de).'
        },
        {
          keywords: ['喜欢', '听音乐', '看书', '运动', '爱好', 'xihuan', 'aihao'],
          reply: {
            hanzi: '我的爱好也是听音乐和看书！很高兴和你聊天，明天见！',
            pinyin: 'Wǒ de àihào yě shì tīng yīnyuè hé kànshū! Hěn gāoxìng hé nǐ liáotiān, míngtiān jiàn!',
            meaning: 'Sở thích của mình cũng là nghe nhạc và đọc sách! Rất vui được trò chuyện với bạn, mai gặp lại nhé!'
          },
          tip: 'Tuyệt vời! Bạn đã hoàn thành đoạn hội thoại làm quen chuẩn HSK 1.'
        }
      ]
    },
    {
      id: 'restaurant',
      title: 'Gọi món tại Nhà hàng',
      level: 'HSK 1–2',
      aiName: 'Phục vụ (服务员)',
      opening: {
        hanzi: '欢迎光临！请问您几位？想吃点什么？',
        pinyin: 'Huānyíng guānglín! Qǐngwèn nín jǐ wèi? Xiǎng chī diǎn shénme?',
        meaning: 'Hoan nghênh quý khách! Xin hỏi quý khách đi mấy người ạ? Quý khách muốn ăn gì ạ?'
      },
      suggestions: [
        { hanzi: '两位，请给我看一下菜单。', pinyin: 'Liǎng wèi, qǐng gěi wǒ kàn yíxià càidān.', meaning: 'Hai người, làm ơn cho tôi xem thực đơn một chút.' },
        { hanzi: '我要一碗牛肉面和一杯茶。', pinyin: 'Wǒ yào yì wǎn niúròumiàn hé yì bēi chá.', meaning: 'Tôi muốn một bát mì bò và một cốc trà.' },
        { hanzi: '请问，一共多少钱？', pinyin: 'Qǐngwèn, yígòng duōshao qián?', meaning: 'Xin hỏi, tổng cộng bao nhiêu tiền ạ?' }
      ],
      turns: [
        {
          keywords: ['菜单', '几位', '一位', '两位', 'caidan', 'menu', 'người'],
          reply: {
            hanzi: '好的，请这边坐！这是菜单。我们店的北京烤鸭和饺子很有名，您想点什么？',
            pinyin: 'Hǎo de, qǐng zhèbiān zuò! Zhè shì càidān. Wǒmen diàn de Běijīng kǎoyā hé jiǎozi hěn yǒumíng, nín xiǎng diǎn shénme?',
            meaning: 'Vâng, mời ngồi bên này ạ! Đây là thực đơn. Vịt quay Bắc Kinh và sủi cảo của quán rất nổi tiếng, quý khách muốn gọi gì ạ?'
          },
          tip: 'Từ vựng cần nhớ: 菜单 (càidān - thực đơn), 点菜 (diǎncài - gọi món).'
        },
        {
          keywords: ['要', '吃', '喝', '面', '茶', '饺子', '烤鸭', '米饭', '水', 'yao', 'chi', 'he'],
          reply: {
            hanzi: '好的，请稍等十分钟，菜马上就来！您还需要别的饮料吗？',
            pinyin: 'Hǎo de, qǐng shāoděng shí fēnzhōng, cài mǎshàng jiù lái! Nín hái xūyào biéde yǐnliào ma?',
            meaning: 'Vâng, xin đợi 10 phút, món ăn sẽ ra ngay! Quý khách có cần thêm đồ uống khác không ạ?'
          },
          tip: 'Mẹo: Dùng lượng từ 一碗 (yì wǎn - một bát), 一杯 (yì bēi - một cốc) khi gọi đồ.'
        },
        {
          keywords: ['不用', '多少钱', '买单', '结账', '好吃', 'duoshao', 'qian'],
          reply: {
            hanzi: '一共八十五块钱。谢谢光临，欢迎下次再来！',
            pinyin: 'Yígòng bāshíwǔ kuài qián. Xièxie guānglín, huānyíng xiàcì zài lái!',
            meaning: 'Tổng cộng 85 tệ ạ. Cảm ơn quý khách đã ghé thăm, hẹn gặp lại lần sau!'
          },
          tip: 'Bạn đã xử lý tình huống gọi món & thanh toán rất tự nhiên!'
        }
      ]
    },
    {
      id: 'shopping',
      title: 'Mua sắm & Mặc cả',
      level: 'HSK 2',
      aiName: 'Chủ tiệm (店主)',
      opening: {
        hanzi: '你好，随便看看！你想买衣服还是鞋子？',
        pinyin: 'Nǐ hǎo, suíbiàn kànkan! Nǐ xiǎng mǎi yīfu háishi xiézi?',
        meaning: 'Chào bạn, cứ xem tự nhiên nhé! Bạn muốn mua quần áo hay giày dép?'
      },
      suggestions: [
        { hanzi: '我想买一件白色的衬衫。', pinyin: 'Wǒ xiǎng mǎi yí jiàn báisè de chènshān.', meaning: 'Tôi muốn mua một chiếc áo sơ mi màu trắng.' },
        { hanzi: '这件太贵了，能便宜一点儿吗？', pinyin: 'Zhè jiàn tài guì le, néng piányi yìdiǎnr ma?', meaning: 'Chiếc này đắt quá, có thể rẻ hơn chút không?' },
        { hanzi: '我可以试穿一下吗？', pinyin: 'Wǒ kěyǐ shìchuān yíxià ma?', meaning: 'Tôi có thể mặc thử một chút không?' }
      ],
      turns: [
        {
          keywords: ['衣服', '衬衫', '鞋', '裤子', '买', '试', 'yifu', 'mai', 'shi'],
          reply: {
            hanzi: '这件质量非常好，试衣间在右边，你可以试穿一下！',
            pinyin: 'Zhè jiàn zhìliàng fēicháng hǎo, shìyījiān zài yòubiān, nǐ kěyǐ shìchuān yíxià!',
            meaning: 'Chiếc này chất lượng rất tốt, phòng thử đồ ở bên phải, bạn có thể mặc thử xem!'
          },
          tip: 'Lượng từ: 一件衣服 (chiếc áo), 一条裤子 (chiếc quần), 一双鞋 (đôi giày).'
        },
        {
          keywords: ['贵', '便宜', '打折', '多少钱', '合适', 'gui', 'pianyi', 'dazhe'],
          reply: {
            hanzi: '今天正好有活动，给你打八折，只要一百二十块钱！',
            pinyin: 'Jīntiān zhènghǎo yǒu huódòng, gěi nǐ dǎ bā zhé, zhǐ yào yìbǎi èrshí kuài qián!',
            meaning: 'Hôm nay vừa hay có khuyến mãi, giảm cho bạn 20%, chỉ còn 120 tệ thôi!'
          },
          tip: 'Lưu ý: Trong tiếng Trung, "打八折" là giảm còn 80% giá gốc (tức giảm 20%).'
        }
      ]
    },
    {
      id: 'travel',
      title: 'Hỏi đường & Du lịch',
      level: 'HSK 2–3',
      aiName: 'Người địa phương (路人)',
      opening: {
        hanzi: '你好！看你拿着地图，请问你要去哪里？',
        pinyin: 'Nǐ hǎo! Kàn nǐ názhe dìtú, qǐngwèn nǐ yào qù nǎlǐ?',
        meaning: 'Chào bạn! Thấy bạn đang cầm bản đồ, xin hỏi bạn muốn đi đâu vậy?'
      },
      suggestions: [
        { hanzi: '请问，去地铁站怎么走？', pinyin: 'Qǐngwèn, qù dìtiězhàn zěnme zǒu?', meaning: 'Xin hỏi, đi đến ga tàu điện ngầm đi như thế nào ạ?' },
        { hanzi: '火车站离这里远吗？', pinyin: 'Huǒchēzhàn lí zhèlǐ yuǎn ma?', meaning: 'Ga tàu hỏa cách đây có xa không ạ?' },
        { hanzi: '非常感谢您的帮助！', pinyin: 'Fēicháng gǎnxiè nín de bāngzhù!', meaning: 'Vô cùng cảm ơn sự giúp đỡ của ngài!' }
      ],
      turns: [
        {
          keywords: ['怎么走', '地铁', '火车站', '机场', '远', '近', '在哪', 'zenme', 'ditie'],
          reply: {
            hanzi: '不远！从这里一直往前走，到红绿灯往左拐就到了，大概走五分钟。',
            pinyin: 'Bù yuǎn! Cóng zhèlǐ yìzhí wǎng qián zǒu, dào hónglǜdēng wǎng zuǒ guǎi jiù dào le, dàgài zǒu wǔ fēnzhōng.',
            meaning: 'Không xa đâu! Từ đây cứ đi thẳng về phía trước, đến đèn xanh đèn đỏ rẽ trái là tới, đi bộ khoảng 5 phút.'
          },
          tip: 'Mẫu câu chỉ đường: 一直往前走 (đi thẳng), 往左/右拐 (rẽ trái/phải).'
        },
        {
          keywords: ['明白', '懂', '到了', '远吗', '怎么去'],
          reply: {
            hanzi: '祝你在北京玩得开心，一路平安！',
            pinyin: 'Zhù nǐ zài Běijīng wán de kāixīn, yílù píng\'ān!',
            meaning: 'Chúc bạn chơi vui vẻ ở Bắc Kinh, thượng lộ bình an!'
          },
          tip: 'Câu chúc hay: 一路平安 (yílù píng\'ān - thượng lộ bình an).'
        }
      ]
    },
    {
      id: 'school',
      title: 'Học tập & Trường lớp',
      level: 'HSK 3',
      aiName: 'Thầy Vương (王老师)',
      opening: {
        hanzi: '同学们好！最近你们复习HSK词汇怎么样了？遇到什么困难了吗？',
        pinyin: 'Tóngxuémen hǎo! Zuìjìn nǐmen fùxí HSK cíhuì zěnmeyàng le? Yùdào shénme kùnnan le ma?',
        meaning: 'Chào các em! Dạo này các em ôn tập từ vựng HSK thế nào rồi? Có gặp khó khăn gì không?'
      },
      suggestions: [
        { hanzi: '老师您好！我觉得汉字有点难记。', pinyin: 'Lǎoshī nín hǎo! Wǒ juéde Hànzì yǒudiǎn nán jì.', meaning: 'Em chào thầy ạ! Em thấy chữ Hán hơi khó nhớ.' },
        { hanzi: '我每天都练习听写和跟读。', pinyin: 'Wǒ měitiān dōu liànxí tīngxiě hé gēndú.', meaning: 'Mỗi ngày em đều luyện nghe chép và đọc nhại theo.' },
        { hanzi: '我想提高口语表达能力。', pinyin: 'Wǒ xiǎng tígāo kǒuyǔ biǎodá nénglì.', meaning: 'Em muốn nâng cao năng lực diễn đạt khẩu ngữ.' }
      ],
      turns: [
        {
          keywords: ['难', '汉字', '声调', '拼音', '忘', '困难', 'nan', 'hanzi', 'pinyin'],
          reply: {
            hanzi: '别担心！你可以每天用闪卡复习，结合例句来记忆，效果会非常显著。',
            pinyin: 'Bié dānxīn! Nǐ kěyǐ měitiān yòng shǎnkǎ fùxí, jiéhé lìjù lái jìyì, xiàoguǒ huì fēicháng xiǎnzhù.',
            meaning: 'Đừng lo! Em có thể dùng Flashcard ôn tập mỗi ngày, kết hợp câu ví dụ để ghi nhớ, hiệu quả sẽ rất rõ rệt.'
          },
          tip: 'Từ vựng HSK 3: 结合 (jiéhé - kết hợp), 效果 (xiàoguǒ - hiệu quả).'
        },
        {
          keywords: ['练习', '提高', '听写', '口语', '明白', 'lianxi', 'tigao'],
          reply: {
            hanzi: '坚持下去，你的汉语水平一定会不断提高！加油！',
            pinyin: 'Jiānchí xiàqù, nǐ de Hànyǔ shuǐpíng yídìng huì búduàn tígāo! Jiāyóu!',
            meaning: 'Hãy kiên trì nhé, trình độ tiếng Trung của em nhất định sẽ không ngừng nâng cao! Cố lên!'
          },
          tip: 'Cụm từ hay: 不断提高 (không ngừng nâng cao), 坚持下去 (tiếp tục kiên trì).'
        }
      ]
    },
    {
      id: 'work',
      title: 'Phỏng vấn & Công sở',
      level: 'HSK 4',
      aiName: 'Quản lý Lý (李经理)',
      opening: {
        hanzi: '你好，请坐！请先简单介绍一下你的工作经验和优势吧。',
        pinyin: 'Nǐ hǎo, qǐng zuò! Qǐng xiān jiǎndān jièshào yíxià nǐ de gōngzuò jīngyàn hé yōushì ba.',
        meaning: 'Chào bạn, mời ngồi! Xin hãy giới thiệu ngắn gọn về kinh nghiệm làm việc và ưu thế của bạn nhé.'
      },
      suggestions: [
        { hanzi: '我大学毕业后从事过两年翻译工作。', pinyin: 'Wǒ dàxué bìyè hòu cóngshìguò liǎng nián fānyì gōngzuò.', meaning: 'Sau khi tốt nghiệp đại học tôi từng làm công việc phiên dịch 2 năm.' },
        { hanzi: '我的优势是沟通能力强，而且认真负责。', pinyin: 'Wǒ de yōushì shì gōutōng nénglì qiáng, érqiě rènzhēn fùzé.', meaning: 'Ưu thế của tôi là khả năng giao tiếp tốt, hơn nữa rất nghiêm túc và có trách nhiệm.' },
        { hanzi: '请问贵公司对这个职位有什么具体要求？', pinyin: 'Qǐngwèn guì gōngsī duì zhège zhíwèi yǒu shénme jùtǐ yāoqiú?', meaning: 'Xin hỏi quý công ty có yêu cầu cụ thể gì cho vị trí này ạ?' }
      ],
      turns: [
        {
          keywords: ['经验', '毕业', '翻译', '优势', '沟通', '负责', '能力', 'jingyan', 'youshi'],
          reply: {
            hanzi: '很好！我们公司非常看重团队合作和跨文化沟通能力。你对加班怎么看？',
            pinyin: 'Hěn hǎo! Wǒmen gōngsī fēicháng kànzhòng tuánduì hézuò hé kuà wénhuà gōutōng nénglì. Nǐ duì jiābān zěnme kàn?',
            meaning: 'Rất tốt! Công ty chúng tôi rất coi trọng làm việc nhóm và năng lực giao tiếp liên văn hóa. Bạn nghĩ thế nào về việc tăng ca?'
          },
          tip: 'Từ vựng HSK 4: 团队合作 (hợp tác nhóm), 负责 (chịu trách nhiệm), 加班 (tăng ca).'
        },
        {
          keywords: ['要求', '加班', '工作', '计划', '努力', '愿意', 'jiaban', 'yaoqiu', 'nuli'],
          reply: {
            hanzi: '你的态度非常积极！如果工作需要，能合理安排时间就很好。期待和你一起合作！',
            pinyin: 'Nǐ de tàidù fēicháng jījí! Rúguǒ gōngzuò xūyào, néng hélǐ ānpái shíjiān jiù hěn hǎo. Qīdài hé nǐ yìqǐ hézuò!',
            meaning: 'Thái độ của bạn rất tích cực! Nếu công việc cần, có thể sắp xếp thời gian hợp lý là rất tốt. Mong được hợp tác cùng bạn!'
          },
          tip: 'Từ vựng HSK 4: 态度积极 (thái độ tích cực), 合理安排 (sắp xếp hợp lý).'
        }
      ]
    },
    {
      id: 'health',
      title: 'Sức khỏe & Y tế',
      level: 'HSK 4',
      aiName: 'Bác sĩ Trần (陈医生)',
      opening: {
        hanzi: '你好，请坐！今天哪里不舒服？这种症状持续几天了？',
        pinyin: 'Nǐ hǎo, qǐng zuò! Jīntiān nǎlǐ bù shūfu? Zhè zhǒng zhèngzhuàng chíxù jǐ tiān le?',
        meaning: 'Chào bạn, mời ngồi! Hôm nay bạn thấy khó chịu ở đâu? Triệu chứng này kéo dài mấy ngày rồi?'
      },
      suggestions: [
        { hanzi: '我有点儿发烧，喉咙也很疼。', pinyin: 'Wǒ yǒudiǎnr fāshāo, hóulóng yě hěn téng.', meaning: 'Tôi hơi bị sốt, cổ họng cũng rất đau.' },
        { hanzi: '请问需要吃什么药，注意些什么？', pinyin: 'Qǐngwèn xūyào chī shénme yào, zhùyì xiē shénme?', meaning: 'Xin hỏi cần uống thuốc gì và chú ý những gì ạ?' },
        { hanzi: '我会按时吃药，多喝水休息的。', pinyin: 'Wǒ huì ànshí chīyào, duō hē shuǐ xiūxi de.', meaning: 'Tôi sẽ uống thuốc đúng giờ, uống nhiều nước và nghỉ ngơi.' }
      ],
      turns: [
        {
          keywords: ['发烧', '头疼', '感冒', '咳嗽', '疼', '舒服', 'fashao', 'ganmao'],
          reply: {
            hanzi: '别太担心，只是普通感冒。按时吃药、多喝温水，保证充足的睡眠很快就会好。',
            pinyin: 'Bié tài dānxīn, zhǐshì pǔtōng gǎnmào. Ànshí chīyào, duō hē wēnshuǐ, bǎozhèng chōngzú de shuìmián hěn kuài jiù huì hǎo.',
            meaning: 'Đừng quá lo lắng, chỉ là cảm lạnh thông thường thôi. Uống thuốc đúng giờ, uống nhiều nước ấm và ngủ đủ giấc sẽ nhanh khỏi.'
          },
          tip: 'Từ vựng HSK 4: 症状 (triệu chứng), 充足的睡眠 (giấc ngủ đầy đủ), 按时 (đúng giờ).'
        },
        {
          keywords: ['药', '休息', '注意', '锻炼', '健康', 'yao', 'xiuxi'],
          reply: {
            hanzi: '每天坚持适量锻炼，饮食均衡，免疫力自然就会提高。祝你早日康复！',
            pinyin: 'Měitiān jiānchí shìliàng duànliàn, yǐnshí jūnhéng, miǎnyìlì zìrán jiù huì tígāo. Zhù nǐ zǎorì kāngfù!',
            meaning: 'Mỗi ngày kiên trì tập luyện vừa sức, ăn uống cân bằng, sức đề kháng tự nhiên sẽ nâng cao. Chúc bạn sớm bình phục!'
          },
          tip: 'Mẫu câu chúc: 祝你早日康复！(Chúc bạn sớm bình phục!)'
        }
      ]
    },
    {
      id: 'culture',
      title: 'Văn hóa & Lễ hội',
      level: 'HSK 5',
      aiName: 'Cô Lâm (林老师)',
      opening: {
        hanzi: '中国和越南都有丰富的传统文化。你最感兴趣的是哪个传统节日或习俗？',
        pinyin: 'Zhōngguó hé Yuènán dōu yǒu fēngfù de chuántǒng wénhuà. Nǐ zuì gǎn xìngqù de shì nǎge chuántǒng jiérì huò xísú?',
        meaning: 'Trung Quốc và Việt Nam đều có nền văn hóa truyền thống phong phú. Bạn hứng thú nhất với ngày lễ hoặc phong tục truyền thống nào?'
      },
      suggestions: [
        { hanzi: '我对春节和中秋节的传统习俗最感兴趣。', pinyin: 'Wǒ duì Chūnjié hé Zhōngqiūjié de chuántǒng xísú zuì gǎn xìngqù.', meaning: 'Tôi hứng thú nhất với phong tục truyền thống dịp Tết Nguyên Đán và Trung Thu.' },
        { hanzi: '书法和京剧体现了深厚的东方美学。', pinyin: 'Shūfǎ hé Jīngjù tǐxiàn le shēnhòu de Dōngfāng měixué.', meaning: 'Thư pháp và Kinh kịch thể hiện mỹ học phương Đông sâu sắc.' },
        { hanzi: '文化交流能够增进两国人民的理解。', pinyin: 'Wénhuà jiāoliú nénggòu zēngjìn liǎng guó rénmín de lǐjiě.', meaning: 'Giao lưu văn hóa có thể tăng cường sự thấu hiểu giữa nhân dân hai nước.' }
      ],
      turns: [
        {
          keywords: ['春节', '中秋', '端午', '习俗', '节日', '书法', '京剧', '茶', 'chunjie', 'wenhua'],
          reply: {
            hanzi: '说得真有道理！传统节日不仅象征着团圆，更承载着代代相传的文化记忆。',
            pinyin: 'Shuō de zhēn yǒu dàolǐ! Chuántǒng jiérì bùjǐn xiàngzhēngzhe tuányuán, gèng chéngzàizhe dàidài xiāngchuán de wénhuà jìyì.',
            meaning: 'Nói có lý thật đấy! Ngày lễ truyền thống không chỉ tượng trưng cho sự đoàn viên, mà còn lưu giữ ký ức văn hóa truyền từ đời này sang đời khác.'
          },
          tip: 'Từ vựng HSK 5: 象征 (tượng trưng), 承载 (gánh vác/lưu giữ), 代代相传 (truyền từ đời này sang đời khác).'
        },
        {
          keywords: ['交流', '理解', '影响', '保护', '继承', '发展', 'jiaoliu'],
          reply: {
            hanzi: '在现代社会中，如何在创新中传承传统文化，是一个非常值得探讨的话题。',
            pinyin: 'Zài xiàndài shèhuì zhōng, rúhé zài chuàngxīn zhōng chuánchéng chuántǒng wénhuà, shì yígè fēicháng zhídé tàntǎo de huàtí.',
            meaning: 'Trong xã hội hiện đại, làm thế nào để kế thừa văn hóa truyền thống trong sự đổi mới là một chủ đề rất đáng thảo luận.'
          },
          tip: 'Cụm từ HSK 5: 值得探讨 (đáng thảo luận), 传承 (kế thừa và phát huy).'
        }
      ]
    },
    {
      id: 'tech',
      title: 'Công nghệ & AI',
      level: 'HSK 5',
      aiName: 'Kỹ sư Minh (明工程师)',
      opening: {
        hanzi: '人工智能和移动支付正在深刻改变我们的生活。你平时常用哪些智能工具？',
        pinyin: 'Réngōng zhìnéng hé yídòng zhīfù zhèngzài shēnkè gǎibiàn wǒmen de shēnghuó. Nǐ píngshí cháng yòng nǎxiē zhìnéng gōngjù?',
        meaning: 'Trí tuệ nhân tạo và thanh toán di động đang thay đổi sâu sắc cuộc sống của chúng ta. Bình thường bạn hay dùng công cụ thông minh nào?'
      },
      suggestions: [
        { hanzi: '我经常用语音识别软件练习中文发音。', pinyin: 'Wǒ jīngcháng yòng yǔyīn shíbié ruǎnjiàn liànxí Zhōngwén fāyīn.', meaning: 'Tôi thường dùng phần mềm nhận diện giọng nói để luyện phát âm tiếng Trung.' },
        { hanzi: '数字技术提高了学习效率，但也需要合理使用。', pinyin: 'Shùzì jìshù tígāo le xuéxí xiàolǜ, dàn yě xūyào hélǐ shǐyòng.', meaning: 'Công nghệ số nâng cao hiệu suất học tập, nhưng cũng cần sử dụng hợp lý.' },
        { hanzi: '未来人工智能会取代人类教师吗？', pinyin: 'Wèilái réngōng zhìnéng huì qǔdài rénlèi jiàoshī ma?', meaning: 'Trong tương lai trí tuệ nhân tạo có thay thế giáo viên con người không?' }
      ],
      turns: [
        {
          keywords: ['人工智能', '软件', '语音', '效率', '手机', '网络', 'ai', 'jishu'],
          reply: {
            hanzi: '确实如此！科技只是辅助手段，真正决定学习成果的还是人的主动思考与坚持。',
            pinyin: 'Quèshí rúcǐ! Kējì zhǐshì fǔzhù shǒuduàn, zhēnzhèng juédìng xuéxí chéngguǒ de háishi rén de zhǔdòng sīkǎo yǔ jiānchí.',
            meaning: 'Quả thực như vậy! Công nghệ chỉ là phương tiện hỗ trợ, điều thực sự quyết định thành quả học tập vẫn là tư duy chủ động và sự kiên trì của con người.'
          },
          tip: 'Từ vựng HSK 5: 辅助手段 (phương tiện hỗ trợ), 主动思考 (tư duy chủ động).'
        },
        {
          keywords: ['取代', '未来', '隐私', '安全', '信息', '影响', 'qudai', 'weilai'],
          reply: {
            hanzi: 'AI不会完全取代人类，但它会赋能各行各业，让有准备的人发挥出更大的创造力。',
            pinyin: 'AI búhuì wánquán qǔdài rénlèi, dàn tā huì fùnéng gèháng gèyè, ràng yǒu zhǔnbèi de rén fāhuī chū gèng dà de chuàngzàolì.',
            meaning: 'AI sẽ không thay thế hoàn toàn con người, nhưng nó sẽ trao quyền cho mọi ngành nghề, giúp người có sự chuẩn bị phát huy sức sáng tạo lớn hơn.'
          },
          tip: 'Từ vựng HSK 5–6: 赋能 (trao quyền/nâng tầm), 各行各业 (mọi ngành nghề), 创造力 (sức sáng tạo).'
        }
      ]
    },
    {
      id: 'economy',
      title: 'Kinh tế & Thương mại',
      level: 'HSK 5–6',
      aiName: 'Giám đốc Châu (周总监)',
      opening: {
        hanzi: '随着跨境电商的蓬勃发展，中越贸易合作迎来了前所未有的机遇。你怎么看这一趋势？',
        pinyin: 'Suízhe kuàjìng diànshāng de péngbó fāzhǎn, Zhōng-Yuè màoyì hézuò yínglái le qiánsuǒwèiyǒu de jīyù. Nǐ zěnme kàn zhè yì qūshì?',
        meaning: 'Cùng với sự phát triển mạnh mẽ của thương mại điện tử xuyên biên giới, hợp tác thương mại Trung-Việt đang đón nhận cơ hội chưa từng có. Bạn nhìn nhận xu hướng này thế nào?'
      },
      suggestions: [
        { hanzi: '这为中小企业拓展国际市场提供了便利。', pinyin: 'Zhè wèi zhōng-xiǎo qǐyè tuòzhǎn guójì shìchǎng tígōng le biànlì.', meaning: 'Điều này mang lại thuận lợi cho doanh nghiệp vừa và nhỏ mở rộng thị trường quốc tế.' },
        { hanzi: '品牌质量和售后服务才是核心竞争力。', pinyin: 'Pǐnpái zhìliàng hé shòuhòu fúwù cái shì héxīn jìngzhēnglì.', meaning: 'Chất lượng thương hiệu và dịch vụ hậu mãi mới là năng lực cạnh tranh cốt lõi.' },
        { hanzi: '精通中文在跨国商务谈判中非常有优势。', pinyin: 'Jīngtōng Zhōngwén zài kuàguó shāngwù tánpàn zhōng fēicháng yǒu yōushì.', meaning: 'Thành thạo tiếng Trung rất có lợi thế trong đàm phán thương mại xuyên quốc gia.' }
      ],
      turns: [
        {
          keywords: ['企业', '市场', '品牌', '竞争', '贸易', '合作', '发展', 'shichang', 'pinpai'],
          reply: {
            hanzi: '你的见解非常深刻！在激烈的市场竞争中，企业必须注重创新研发与可持续发展。',
            pinyin: 'Nǐ de jiànjiě fēicháng shēnkè! Zài jīliè de shìchǎng jìngzhēng zhōng, qǐyè bìxū zhùzhòng chuàngxīn yánfā yǔ kě chíxù fāzhǎn.',
            meaning: 'Nhận định của bạn vô cùng sâu sắc! Trong cạnh tranh thị trường khốc liệt, doanh nghiệp phải chú trọng đổi mới R&D và phát triển bền vững.'
          },
          tip: 'Thành ngữ & từ HSK 6: 前所未有 (chưa từng có), 核心竞争力 (năng lực cạnh tranh cốt lõi), 见解深刻 (nhận định sâu sắc).'
        },
        {
          keywords: ['谈判', '中文', '消费', '投资', '风险', '经济', 'tanpan', 'jingji'],
          reply: {
            hanzi: '语言是商业合作的桥梁，掌握双语表达能帮你准确把握合作方的真实诉求。',
            pinyin: 'Yǔyán shì shāngyè hézuò de qiáoliáng, zhǎngwò shuāngyǔ biǎodá néng bāng nǐ zhǔnquè bǎwò hézuòfāng de zhēnshí sùqiú.',
            meaning: 'Ngôn ngữ là cầu nối hợp tác thương mại, nắm vững diễn đạt song ngữ giúp bạn nắm bắt chính xác nhu cầu thực sự của đối tác.'
          },
          tip: 'Từ vựng HSK 6: 诉求 (nhu cầu/nguyện vọng), 桥梁 (cầu nối), 把握 (nắm bắt).'
        }
      ]
    },
    {
      id: 'environment',
      title: 'Môi trường & Bền vững',
      level: 'HSK 6',
      aiName: 'Chuyên gia Hà (何专家)',
      opening: {
        hanzi: '面对全球气候变化与环境污染的挑战，个人和企业应当采取哪些切实可行的措施？',
        pinyin: 'Miànduì quánqiú qìhòu biànhuà yǔ huánjìng wūrǎn de tiǎozhàn, gèrén hé qǐyè yīngdāng cǎiqǔ nǎxiē qièshí kěxíng de cuòshī?',
        meaning: 'Đối mặt với thách thức biến đổi khí hậu toàn cầu và ô nhiễm môi trường, cá nhân và doanh nghiệp nên áp dụng những biện pháp thiết thực khả thi nào?'
      },
      suggestions: [
        { hanzi: '应当倡导绿色出行，减少一次性塑料制品的使用。', pinyin: 'Yīngdāng chàngdǎo lǜsè chūxíng, jiǎnshǎo yícìxìng sùliào zhìpǐn de shǐyòng.', meaning: 'Nên đề xướng di chuyển xanh, giảm sử dụng đồ nhựa dùng một lần.' },
        { hanzi: '发展清洁能源是实现低碳转型的必由之路。', pinyin: 'Fāzhǎn qīngjié néngyuán shì shíxiàn dītàn zhuǎnxíng de bìyóuzhīlù.', meaning: 'Phát triển năng lượng sạch là con đường tất yếu để thực hiện chuyển đổi carbon thấp.' },
        { hanzi: '保护生态环境需要全社会达成共识并付诸行动。', pinyin: 'Bǎohù shēngtài huánjìng xūyào quán shèhuì dáchéng gòngshí bìng fùzhū xíngdòng.', meaning: 'Bảo vệ môi trường sinh thái cần toàn xã hội đạt được đồng thuận và bắt tay hành động.' }
      ],
      turns: [
        {
          keywords: ['塑料', '能源', '气候', '环保', '绿色', '生态', '低碳', '污染', 'huanbao'],
          reply: {
            hanzi: '非常赞同！环保不仅是一项政策议题，更应该融入我们日常生活的点点滴滴。',
            pinyin: 'Fēicháng zàntóng! Huánbǎo bùjǐn shì yí xiàng zhèngcè yìtí, gèng yīnggāi róngrù wǒmen rìcháng shēnghuó de diǎndiǎndīdī.',
            meaning: 'Hoàn toàn tán thành! Bảo vệ môi trường không chỉ là một nghị trình chính sách, mà còn phải hòa nhập vào từng chi tiết nhỏ trong đời sống hằng ngày.'
          },
          tip: 'Thành ngữ HSK 6: 切实可行 (thiết thực khả thi), 必由之路 (con đường tất yếu), 付诸行动 (biến thành hành động).'
        }
      ]
    },
    {
      id: 'philosophy',
      title: 'Tranh luận & Triết lý sống',
      level: 'HSK 6',
      aiName: 'Giáo sư Tống (宋教授)',
      opening: {
        hanzi: '在快节奏的现代社会里，有人追求效率与成功，也有人向往从容与内心的平静。你如何看待这两者的平衡？',
        pinyin: 'Zài kuài jiézòu de xiàndài shèhuì lǐ, yǒurén zhuīqiú xiàolǜ yǔ chénggōng, yě yǒurén xiàngwǎng cóngróng yǔ nèixīn de píngjìng. Nǐ rúhé kàndài zhè liǎngzhě de pínghéng?',
        meaning: 'Trong xã hội hiện đại nhịp độ nhanh, có người theo đuổi hiệu suất và thành công, cũng có người hướng tới sự ung dung và bình yên nội tâm. Bạn nhìn nhận sự cân bằng giữa hai điều này thế nào?'
      },
      suggestions: [
        { hanzi: '我认为效率与平静并不矛盾，关键在于明确人生的优先级。', pinyin: 'Wǒ rènwéi xiàolǜ yǔ píngjìng bìng bù máodùn, guānjiàn zàiyú míngquè rénshēng de yōuxiānjí.', meaning: 'Tôi cho rằng hiệu suất và bình yên không hề mâu thuẫn, mấu chốt là xác định rõ thứ tự ưu tiên của cuộc đời.' },
        { hanzi: '厚积薄发，才能在关键时刻从容应对挑战。', pinyin: 'Hòujī bófā, cáinéng zài guānjiàn shíkè cóngróng yìngduì tiǎozhàn.', meaning: 'Tích lũy dày dặn mới có thể ung dung ứng phó thử thách vào thời khắc then chốt.' },
        { hanzi: '保持终身学习的态度，本身就是一种智慧。', pinyin: 'Bǎochí zhōngshēng xuéxí de tàidù, běnshēn jiùshì yì zhǒng zhìhuì.', meaning: 'Duy trì thái độ học tập suốt đời, bản thân nó đã là một loại trí tuệ.' }
      ],
      turns: [
        {
          keywords: ['平衡', '矛盾', '效率', '平静', '学习', '成功', '智慧', '心态', 'rensheng'],
          reply: {
            hanzi: '妙语连珠！正所谓“宁静致远”，只有内心从容笃定，才能在漫长的人生道路上走得更稳、更远。',
            pinyin: 'Miàoyǔ liánzhū! Zhèng suǒwèi “níngjìng zhìyuǎn”, zhǐyǒu nèixīn cóngróng dǔdìng, cáinéng zài màncháng de rénshēng dàolù shàng zǒu de gèng wěn, gèng yuǎn.',
            meaning: 'Lời hay ý đẹp! Đúng như câu "Tĩnh lặng để đi xa", chỉ khi nội tâm ung dung vững vàng mới có thể bước đi vững chãi và xa hơn trên đường đời dài rộng.'
          },
          tip: 'Thành ngữ HSK 6: 厚积薄发 (tích lũy dày dặn để bứt phá), 宁静致远 (tĩnh tâm để vươn xa), 妙语连珠 (lời nói uyên bác).'
        }
      ]
    },
    {
      id: 'weather_seasons',
      title: 'Thời tiết & Bốn mùa',
      level: 'HSK 1–2',
      aiName: 'Tiểu Tinh (小晴)',
      opening: {
        hanzi: '今天的阳光真好！你最喜欢春天、夏天、秋天还是冬天？',
        pinyin: 'Jīntiān de yángguāng zhēn hǎo! Nǐ zuì xǐhuan chūntiān, xiàtiān, qiūtiān háishi dōngtiān?',
        meaning: 'Ánh nắng hôm nay đẹp thật! Bạn thích nhất mùa xuân, mùa hạ, mùa thu hay mùa đông?'
      },
      suggestions: [
        { hanzi: '我最喜欢秋天，因为天气很凉快。', pinyin: 'Wǒ zuì xǐhuan qiūtiān, yīnwèi tiānqì hěn liángkuai.', meaning: 'Mình thích nhất mùa thu, vì thời tiết rất mát mẻ.' },
        { hanzi: '明天可能会下雨，记得带雨伞。', pinyin: 'Míngtiān kěnéng huì xiàyǔ, jìde dài yǔsǎn.', meaning: 'Ngày mai có thể sẽ mưa, nhớ mang theo ô nhé.' },
        { hanzi: '冬天的早上有点冷，适合喝热茶。', pinyin: 'Dōngtiān de zǎoshang yǒudiǎn lěng, shìhé hē rèchá.', meaning: 'Buổi sáng mùa đông hơi lạnh, thích hợp uống trà nóng.' }
      ],
      turns: [
        {
          keywords: ['春天', '夏天', '秋天', '冬天', '凉快', '暖和', '冷', '热', 'qiutian', 'chuntian'],
          reply: {
            hanzi: '我也喜欢凉爽的秋天！周末我们可以去公园散步赏花。',
            pinyin: 'Wǒ yě xǐhuan liángshuǎng de qiūtiān! Zhōumò wǒmen kěyǐ qù gōngyuán sànbù shǎnghuā.',
            meaning: 'Mình cũng thích mùa thu mát mẻ! Cuối tuần chúng ta có thể đi dạo ngắm hoa ở công viên.'
          },
          tip: 'Từ vựng: 凉快 (mát mẻ), 暖和 (ấm áp), 刮风 (gió thổi), 下雪 (tuyết rơi).'
        }
      ]
    },
    {
      id: 'hobbies_sports',
      title: 'Sở thích & Thể thao',
      level: 'HSK 2–3',
      aiName: 'Tiểu Vũ (小宇)',
      opening: {
        hanzi: '下课以后我经常去操场跑步。你平时有什么运动或兴趣爱好？',
        pinyin: 'Xiàkè yǐhòu wǒ jīngcháng qù cāochǎng pǎobù. Nǐ píngshí yǒu shénme yùndòng huò xìngqù àihào?',
        meaning: 'Sau giờ học mình thường ra sân vận động chạy bộ. Bình thường bạn có môn thể thao hay sở thích nào không?'
      },
      suggestions: [
        { hanzi: '我喜欢打羽毛球和游泳。', pinyin: 'Wǒ xǐhuan dǎ yǔmáoqiú hé yóuyǒng.', meaning: 'Mình thích đánh cầu lông và bơi lội.' },
        { hanzi: '每天锻炼半小时对身体很有好处。', pinyin: 'Měitiān duànliàn bàn xiǎoshí duì shēntǐ hěn yǒu hǎochu.', meaning: 'Mỗi ngày tập luyện nửa tiếng rất có lợi cho sức khỏe.' },
        { hanzi: '周末我们一起去爬山吧！', pinyin: 'Zhōumò wǒmen yìqǐ qù páshān ba!', meaning: 'Cuối tuần chúng ta cùng đi leo núi nhé!' }
      ],
      turns: [
        {
          keywords: ['游泳', '跑步', '球', '爬山', '锻炼', '音乐', '看书', 'youyong', 'paobu'],
          reply: {
            hanzi: '太棒了！运动不仅能强身健体，还能让我们保持充沛的精力去学习。',
            pinyin: 'Tài bàng le! Yùndòng bùjǐn néng qiángshēn jiàntǐ, hái néng ràng wǒmen bǎochí chōngpèi de jīnglì qù xuéxí.',
            meaning: 'Tuyệt quá! Vận động không những giúp khỏe mạnh cơ thể mà còn giúp chúng ta giữ tinh lực dồi dào để học tập.'
          },
          tip: 'Động từ thể thao: 打 (chơi dùng tay: 打篮球/羽毛球), 踢 (đá: 踢足球), 游泳 (bơi lội).'
        }
      ]
    },
    {
      id: 'banking_post',
      title: 'Ngân hàng & Bưu điện',
      level: 'HSK 3–4',
      aiName: 'Nhân viên Quầy (柜员)',
      opening: {
        hanzi: '您好，欢迎来到中国银行！请问您今天需要办理什么业务？',
        pinyin: 'Nínhǎo, huānyíng láidào Zhōngguó Yínháng! Qǐngwèn nín jīntiān xūyào bànlǐ shénme yèwù?',
        meaning: 'Xin chào, chào mừng đến Ngân hàng Trung Quốc! Xin hỏi hôm nay quý khách cần làm giao dịch gì ạ?'
      },
      suggestions: [
        { hanzi: '您好，我想办一张新的银行卡。', pinyin: 'Nínhǎo, wǒ xiǎng bàn yì zhāng xīn de yínhángkǎ.', meaning: 'Xin chào, tôi muốn làm một chiếc thẻ ngân hàng mới.' },
        { hanzi: '请问怎么把钱存进账户里？', pinyin: 'Qǐngwèn zěnme bǎ qián cúnjìn zhànghù lǐ?', meaning: 'Xin hỏi làm sao để gửi tiền vào tài khoản ạ?' },
        { hanzi: '我想寄一个国际快递包裹。', pinyin: 'Wǒ xiǎng jì yígè guójì kuàidì bāoguǒ.', meaning: 'Tôi muốn gửi một bưu kiện chuyển phát nhanh quốc tế.' }
      ],
      turns: [
        {
          keywords: ['银行卡', '存钱', '取钱', '换钱', '寄', '包裹', '护照', 'yinhang', 'baoguo'],
          reply: {
            hanzi: '好的，请出示您的护照并填写这张登记表，我们马上为您办理！',
            pinyin: 'Hǎo de, qǐng chūshì nín de hùzhào bìng tiánxiě zhè zhāng dēngjìbiǎo, wǒmen mǎshàng wèi nín bànlǐ!',
            meaning: 'Vâng, xin vui lòng xuất trình hộ chiếu và điền vào phiếu đăng ký này, chúng tôi sẽ làm ngay cho quý khách!'
          },
          tip: 'Từ vựng HSK 3–4: 办理业务 (làm thủ tục giao dịch), 出示护照 (xuất trình hộ chiếu), 填写表格 (điền biểu mẫu).'
        }
      ]
    },
    {
      id: 'housing_rent',
      title: 'Thuê nhà & Đời sống',
      level: 'HSK 4',
      aiName: 'Cô Chủ nhà (房东阿姨)',
      opening: {
        hanzi: '小伙子，你来看房子吗？这套两居室交通很方便，附近就有地铁站。',
        pinyin: 'Xiǎohuǒzi, nǐ lái kàn fángzi ma? Zhè tào liǎngjūshì jiāotōng hěn fāngbiàn, fùjìn jiù yǒu dìtiězhàn.',
        meaning: 'Cháu trai, cháu đến xem nhà à? Căn hai phòng ngủ này giao thông rất tiện, ngay gần có ga tàu điện ngầm.'
      },
      suggestions: [
        { hanzi: '房间很亮堂，请问每个月房租多少？', pinyin: 'Fángjiān hěn liàngtang, qǐngwèn měi ge yuè fángzū duōshao?', meaning: 'Phòng sáng sủa quá, xin hỏi tiền thuê nhà mỗi tháng bao nhiêu ạ?' },
        { hanzi: '家电和家具都齐全吗？', pinyin: 'Jiādiàn hé jiājù dōu qíquán ma?', meaning: 'Đồ điện gia dụng và nội thất đều đầy đủ cả chứ ạ?' },
        { hanzi: '如果租一年的话可以签正式合同吗？', pinyin: 'Rúguǒ zū yì nián dehuà kěyǐ qiān zhèngshì hétong ma?', meaning: 'Nếu thuê một năm thì có thể ký hợp đồng chính thức không ạ?' }
      ],
      turns: [
        {
          keywords: ['房租', '家具', '合同', '押金', '水电', '地铁', 'fangzu', 'hetong'],
          reply: {
            hanzi: '空调、冰箱、洗衣机一应俱全，房租合理，我们可以按规定签订正式租房合同！',
            pinyin: 'Kōngtiáo, bīngxiāng, xǐyījī yìyīng-jùquán, fángzū hélǐ, wǒmen kěyǐ àn guīdìng qiāndìng zhèngshì zūfáng hétong!',
            meaning: 'Điều hòa, tủ lạnh, máy giặt đầy đủ cả, tiền thuê hợp lý, chúng ta có thể ký hợp đồng thuê nhà chính thức theo quy định!'
          },
          tip: 'Thành ngữ HSK 4–5: 一应俱全 (đầy đủ mọi thứ cần thiết).'
        }
      ]
    },
    {
      id: 'media_reading',
      title: 'Sách báo & Truyền thông',
      level: 'HSK 5',
      aiName: 'Biên tập viên Vi (薇编辑)',
      opening: {
        hanzi: '如今数字阅读越来越普及，但不少人依然偏爱纸质书。你平时习惯用哪种方式阅读？',
        pinyin: 'Rújīn shùzì yuèdú yuèláiyuè pǔjí, dàn bùshǎo rén yīrán piān\'ài zhǐzhìshū. Nǐ píngshí xíguàn yòng nǎ zhǒng fāngshì yuèdú?',
        meaning: 'Ngày nay đọc sách điện tử ngày càng phổ biến, nhưng không ít người vẫn thích sách giấy. Bình thường bạn quen đọc theo cách nào?'
      },
      suggestions: [
        { hanzi: '纸质书更有质感，而电子书携带非常方便。', pinyin: 'Zhǐzhìshū gèng yǒu zhìgǎn, ér diànzǐshū xiédài fēicháng fāngbiàn.', meaning: 'Sách giấy có cảm giác chân thực hơn, còn sách điện tử thì mang theo rất tiện.' },
        { hanzi: '阅读原版书籍能帮我迅速积累地道词汇。', pinyin: 'Yuèdú yuánbǎn shūjí néng bāng wǒ xùnsù jīlěi dìdào cíhuì.', meaning: 'Đọc sách nguyên bản giúp mình nhanh chóng tích lũy từ vựng chuẩn bản xứ.' }
      ],
      turns: [
        {
          keywords: ['纸质', '电子书', '阅读', '新闻', '媒体', '书籍', 'yuedu', 'shuji'],
          reply: {
            hanzi: '说得真好！无论载体怎么变化，“开卷有益”的本质永远不会改变。',
            pinyin: 'Shuō de zhēn hǎo! Wúlùn zàitǐ zěnme biànhuà, “kāijuàn-yǒuyì” de běnzhì yǒngyuǎn búhuì gǎibiàn.',
            meaning: 'Nói hay lắm! Dù hình thức mang tải có thay đổi thế nào, bản chất "mở sách ắt có ích" mãi mãi không thay đổi.'
          },
          tip: 'Từ vựng HSK 5–6: 普及 (phổ cập), 载体 (vật mang tải), 开卷有益 (mở sách ắt có ích).'
        }
      ]
    },
    {
      id: 'history_heritage',
      title: 'Lịch sử & Di sản',
      level: 'HSK 6',
      aiName: 'Nhà sử học Triệu (赵教授)',
      opening: {
        hanzi: '历史遗产是一座城市最宝贵的精神名片。你参观过哪些令你印象深刻的名胜古迹？',
        pinyin: 'Lìshǐ yíchǎn shì yí zuò chéngshì zuì bǎoguì de jīngshén míngpiàn. Nǐ cānguānguò nǎxiē lìng nǐ yìnxiàng shēnkè de míngshèng-gǔjì?',
        meaning: 'Di sản lịch sử là danh thiếp tinh thần quý giá nhất của một thành phố. Bạn từng tham quan những danh lam thắng cảnh nào để lại ấn tượng sâu sắc?'
      },
      suggestions: [
        { hanzi: '北京故宫和河内文庙都蕴含着深厚的历史底蕴。', pinyin: 'Běijīng Gùgōng hé Hénèi Wénmiào dōu yùnhánzhe shēnhòu de lìshǐ dǐyùn.', meaning: 'Cố Cung Bắc Kinh và Văn Miếu Hà Nội đều ẩn chứa bề dày lịch sử sâu sắc.' },
        { hanzi: '保护与传承文化遗产是我们这一代人的责任。', pinyin: 'Bǎohù yǔ chuánchéng wénhuà yíchǎn shì wǒmen zhè yídài rén de zérèn.', meaning: 'Bảo vệ và kế thừa di sản văn hóa là trách nhiệm của thế hệ chúng ta.' }
      ],
      turns: [
        {
          keywords: ['故宫', '长城', '文庙', '遗产', '历史', '传承', '保护', 'gugong', 'lishi'],
          reply: {
            hanzi: '正是如此！这些饱经沧桑的建筑凝聚着先人的智慧，让后人得以温故知新、启迪未来。',
            pinyin: 'Zhèngshì rúcǐ! Zhèxiē bǎojīng-cāngsāng de jiànzhù níngjùzhe xiānrén de zhìhuì, ràng hòurén déyǐ wēngù-zhīxīn, qǐdí wèilái.',
            meaning: 'Chính xác như vậy! Những công trình trải qua bao thăng trầm này kết tinh trí tuệ của người xưa, giúp thế hệ sau ôn cũ biết mới và khai sáng tương lai.'
          },
          tip: 'Thành ngữ HSK 6: 饱经沧桑 (trải qua nhiều thăng trầm), 凝聚 (kết tinh), 温故知新 (ôn cũ biết mới).'
        }
      ]
    }
  ];

  function getAllVocabPool() {
    const vd = root.VocabData || {};
    return [
      ...(vd.HSK1 || []),
      ...(vd.HSK2 || []),
      ...(vd.HSK3 || []),
      ...(vd.HSK4 || []),
      ...(vd.HSK5 || []),
      ...(vd.HSK6 || [])
    ];
  }

  function findVocabMatch(text) {
    const pool = getAllVocabPool();
    if (pool.length === 0) return null;

    const cleaned = String(text || '').trim();
    const isLookupQuery = /nghĩa là|là gì|pinyin|cách đọc|tra từ|từ\s+/i.test(cleaned);
    const hanziTokens = cleaned.match(/[\u4e00-\u9fff]{1,6}/g) || [];

    // Ưu tiên khớp chính xác từ dài nhất trước
    if (hanziTokens.length > 0) {
      const sorted = [...pool].sort((a, b) => (b.hanzi || '').length - (a.hanzi || '').length);
      for (const word of sorted) {
        if (word.hanzi && (cleaned === word.hanzi || (isLookupQuery && cleaned.includes(word.hanzi)))) {
          return word;
        }
      }
      if (isLookupQuery) {
        for (const tok of hanziTokens) {
          const hit = pool.find(w => w.hanzi === tok);
          if (hit) return hit;
        }
      }
    }
    return null;
  }

  function matchGeneralIntent(cleaned, scenario) {
    const lower = cleaned.toLowerCase();

    if (/^(你好|您好|早上好|下午好|晚上好|hello|hi|xin chào|chào)/i.test(cleaned)) {
      return {
        reply: {
          hanzi: `你好！我是${scenario.aiName}。今天你想用中文聊点什么？`,
          pinyin: `Nǐ hǎo! Wǒ shì ${scenario.aiName}. Jīntiān nǐ xiǎng yòng Zhōngwén liáo diǎn shénme?`,
          meaning: `Chào bạn! Mình là ${scenario.aiName}. Hôm nay bạn muốn trò chuyện gì bằng tiếng Trung nào?`
        },
        tip: 'Mẹo: Dùng 您好 (nín hǎo) khi chào người lớn tuổi hoặc thầy cô để thể hiện sự kính trọng.'
      };
    }

    if (/你好吗|怎么样|khỏe không|thế nào/i.test(lower) && !/天气|复习/.test(lower)) {
      return {
        reply: {
          hanzi: '我很好，谢谢！你呢？今天学习忙不忙？',
          pinyin: 'Wǒ hěn hǎo, xièxie! Nǐ ne? Jīntiān xuéxí máng bu máng?',
          meaning: 'Mình rất khỏe, cảm ơn bạn! Còn bạn thì sao? Hôm nay học tập có bận không?'
        },
        tip: 'Câu hỏi phản hồi tự nhiên: "我很好，谢谢！你呢？" (Mình rất khỏe, cảm ơn! Còn bạn?).'
      };
    }

    if (/谢谢|感谢|cảm ơn|thank/i.test(lower)) {
      return {
        reply: {
          hanzi: '不客气！很高兴能帮到你，我们继续练习吧！',
          pinyin: 'Bú kèqi! Hěn gāoxìng néng bāngdào nǐ, wǒmen jìxù liànxí ba!',
          meaning: 'Không có gì! Rất vui được giúp bạn, chúng ta tiếp tục luyện tập nhé!'
        },
        tip: 'Đáp lại lời cảm ơn: 不客气 (bú kèqi) hoặc 不用谢 (bú yòng xiè).'
      };
    }

    if (/对不起|不好意思|xin lỗi|sorry/i.test(lower)) {
      return {
        reply: {
          hanzi: '没关系！学语言本来就要多尝试，不用紧张。',
          pinyin: 'Méi guānxi! Xué yǔyán běnlái jiù yào duō chángshì, bú yòng jǐnzhāng.',
          meaning: 'Không sao đâu! Học ngôn ngữ vốn dĩ phải thử nhiều lần, đừng căng thẳng nhé.'
        },
        tip: 'Đáp lại lời xin lỗi: 没关系 (méi guānxi - không sao đâu).'
      };
    }

    if (/再见|拜拜|tạm biệt|bye/i.test(lower)) {
      return {
        reply: {
          hanzi: '再见！祝你每天进步，下次再一起聊天！',
          pinyin: 'Zàijiàn! Zhù nǐ měitiān jìnbù, xiàcì zài yìqǐ liáotiān!',
          meaning: 'Tạm biệt! Chúc bạn mỗi ngày một tiến bộ, lần sau lại cùng trò chuyện nhé!'
        },
        tip: 'Chào tạm biệt: 再见 (zàijiàn) hoặc 明天见 (míngtiān jiàn - mai gặp lại).'
      };
    }

    if (/几点|时间|星期几|几号|mấy giờ|thứ mấy|ngày bao nhiêu/i.test(lower)) {
      const now = new Date();
      const days = ['星期天', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
      const dayZh = days[now.getDay()];
      const hh = now.getHours();
      const mm = String(now.getMinutes()).padStart(2, '0');
      return {
        reply: {
          hanzi: `现在是 ${hh}点${mm}分，今天是${dayZh}。`,
          pinyin: `Xiànzài shì ${hh} diǎn ${mm} fēn, jīntiān shì ${dayZh}.`,
          meaning: `Bây giờ là ${hh} giờ ${mm} phút, hôm nay là ${dayZh}.`
        },
        tip: 'Cách nói giờ: [Số] 点 [Phút] 分. Thứ tự ngày: 星期一 (Thứ Hai) đến 星期六 (Thứ Bảy), Chủ Nhật là 星期天/星期日.'
      };
    }

    if (/天气|下雨|冷|热|thời tiết|nắng|mưa/i.test(lower)) {
      return {
        reply: {
          hanzi: '今天天气很不错，不冷也不热，非常适合学习汉语！',
          pinyin: 'Jīntiān tiānqì hěn búcuò, bù lěng yě bú rè, fēicháng shìhé xuéxí Hànyǔ!',
          meaning: 'Thời tiết hôm nay rất đẹp, không lạnh cũng không nóng, vô cùng thích hợp để học tiếng Trung!'
        },
        tip: 'Từ vựng thời tiết: 天气 (tiānqì), 暖和 (nuǎnhuo - ấm áp), 凉快 (liángkuai - mát mẻ).'
      };
    }

    if (/你是谁|你叫什么|bạn là ai|ai vậy/i.test(lower)) {
      return {
        reply: {
          hanzi: `我是你的中文AI学习伙伴——${scenario.aiName}！我可以陪你练习听说和词汇。`,
          pinyin: `Wǒ shì nǐ de Zhōngwén AI xuéxí huǒbàn — ${scenario.aiName}! Wǒ kěyǐ péi nǐ liànxí tīngshuō hé cíhuì.`,
          meaning: `Mình là trợ lý AI học tiếng Trung của bạn — ${scenario.aiName}! Mình có thể đồng hành cùng bạn luyện nghe nói và từ vựng.`
        },
        tip: 'Bạn có thể hỏi nghĩa từ vựng (ví dụ: "爱 nghĩa là gì?") hoặc thực hành đối thoại trực tiếp!'
      };
    }

    if (/怎么学|难|记不住|cách học|bí quyết|khó quá/i.test(lower)) {
      return {
        reply: {
          hanzi: '学好汉语的秘诀是：每天坚持听写、大声跟读，并用Flashcard复习！',
          pinyin: 'Xuéhǎo Hànyǔ de mìjué shì: měitiān jiānchí tīngxiě, dàshēng gēndú, bìng yòng Flashcard fùxí!',
          meaning: 'Bí quyết học tốt tiếng Trung là: mỗi ngày kiên trì nghe chép, đọc to theo mẫu và ôn tập bằng Flashcard!'
        },
        tip: 'Hãy kết hợp Chế độ 1 (Flashcard), Chế độ 5 (Nghe chép & Nói) và Chế độ 6 (Giao tiếp AI) nhé!'
      };
    }

    return null;
  }

  function getScenarios() {
    return SCENARIOS.map(s => ({
      id: s.id,
      title: s.title,
      level: s.level,
      aiName: s.aiName,
      opening: s.opening,
      suggestions: s.suggestions
    }));
  }

  function getScenarioById(id) {
    return SCENARIOS.find(s => s.id === id) || SCENARIOS[0];
  }

  function generateReply(userInput, scenarioId, turnIndex = 0) {
    const scenario = getScenarioById(scenarioId);
    const cleaned = String(userInput || '').trim();
    const lower = cleaned.toLowerCase();

    if (!cleaned) {
      return {
        reply: scenario.opening,
        tip: 'Hãy gõ hoặc nói một câu tiếng Trung (hoặc chọn gợi ý bên dưới) để bắt đầu!',
        suggestions: scenario.suggestions,
        matched: false
      };
    }

    // 1. Kiểm tra tra cứu từ vựng HSK 1-4
    const vocabHit = findVocabMatch(cleaned);
    if (vocabHit) {
      return {
        reply: {
          hanzi: `“${vocabHit.hanzi}” (${vocabHit.pinyin}) 的意思是：${vocabHit.meaning}。例句：${vocabHit.example || '请多用这个词造句！'}`,
          pinyin: `“${vocabHit.hanzi}” (${vocabHit.pinyin}) — ${vocabHit.meaning}`,
          meaning: `Giải thích từ vựng "${vocabHit.hanzi}": ${vocabHit.meaning}. Ví dụ: ${vocabHit.example || ''}`
        },
        tip: `Đã tra cứu từ vựng chuẩn HSK! Bạn có thể bấm "Nghe chuẩn" để luyện phát âm từ "${vocabHit.hanzi}".`,
        suggestions: scenario.suggestions,
        matched: true
      };
    }

    // 2. Kiểm tra các câu hỏi giao tiếp tổng quát (thời gian, thời tiết, chào hỏi, cảm ơn, hỏi cách học...)
    const generalHit = matchGeneralIntent(cleaned, scenario);
    if (generalHit) {
      return {
        reply: generalHit.reply,
        tip: generalHit.tip,
        suggestions: scenario.suggestions,
        matched: true
      };
    }

    // 3. Khớp từ khóa theo tình huống đang chọn
    let matchedTurn = null;
    for (const t of scenario.turns) {
      if (t.keywords.some(kw => lower.includes(kw.toLowerCase()))) {
        matchedTurn = t;
        break;
      }
    }

    if (matchedTurn) {
      return {
        reply: matchedTurn.reply,
        tip: matchedTurn.tip,
        suggestions: scenario.suggestions,
        matched: /[\u4e00-\u9fff]/.test(cleaned)
      };
    }

    // 4. Phản hồi thông minh theo ngữ cảnh khi người dùng đặt câu hỏi tự do
    const hasChinese = /[\u4e00-\u9fff]/.test(cleaned);
    const fallbackTurn = scenario.turns[turnIndex % scenario.turns.length];
    if (hasChinese) {
      return {
        reply: {
          hanzi: `我明白你的意思！在“${scenario.title}”的情境下，${fallbackTurn.reply.hanzi}`,
          pinyin: `Wǒ míngbai nǐ de yìsi! ${fallbackTurn.reply.pinyin}`,
          meaning: `Mình hiểu ý bạn rồi! Trong tình huống "${scenario.title}": ${fallbackTurn.reply.meaning}`
        },
        tip: fallbackTurn.tip,
        suggestions: scenario.suggestions,
        matched: true
      };
    }

    return {
      reply: {
        hanzi: `我收到了你的消息！请试着用中文回答，比如：${scenario.suggestions[0].hanzi}`,
        pinyin: `Wǒ shōudào le nǐ de xiāoxi! Qǐng shìzhe yòng Zhōngwén huídá, bǐrú: ${scenario.suggestions[0].pinyin}`,
        meaning: `Mình đã nhận được câu hỏi của bạn! Bạn có thể thử hỏi nghĩa từ (ví dụ: "爱 nghĩa là gì?") hoặc trả lời bằng tiếng Trung theo gợi ý bên dưới.`
      },
      tip: `Gợi ý nhanh: Bạn vừa nhập "${cleaned}". Hãy thử gõ chữ Hán, Pinyin hoặc bấm 1 câu gợi ý bên dưới!`,
      suggestions: scenario.suggestions,
      matched: false
    };
  }

  return {
    getScenarios,
    getScenarioById,
    generateReply
  };
});
