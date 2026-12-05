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
    }
  ];

  function getAllVocabPool() {
    const vd = root.VocabData || {};
    return [
      ...(vd.HSK1 || []),
      ...(vd.HSK2 || []),
      ...(vd.HSK3 || []),
      ...(vd.HSK4 || [])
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
