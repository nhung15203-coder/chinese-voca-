/**
 * CHINESE VOCABULARY MASTER - DICTATION ENGINE (KIỂM TRA NGHE CHÉP LẠI)
 * Module chuyên trách bài tập nghe chép lại tiếng Trung (听写):
 * - Tùy chọn tốc độ phát âm (0.5x, 0.75x, 1.0x, 1.25x)
 * - Đa dạng chủ đề (Chào hỏi, Ẩm thực, Học tập, Giao thông, Gia đình, Công việc)
 * - Đa dạng trình độ (HSK 1, HSK 2, HSK 3, HSK 4)
 * - Chế độ chép Chữ Hán (汉字) hoặc Pinyin
 * - Thuật toán so khớp ký tự và chấm điểm độ chính xác (Accuracy Diff)
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.DictationEngine = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // 1. DANH MỤC CHỦ ĐỀ BÀI NGHE
  const TOPICS = [
    { id: 'daily', name: 'Chào hỏi & Giao tiếp', icon: 'message-circle', color: 'from-blue-500 to-indigo-600', badge: 'bg-blue-50 text-blue-700 border-blue-200' },
    { id: 'food', name: 'Ẩm thực & Mua sắm', icon: 'utensils', color: 'from-amber-500 to-orange-600', badge: 'bg-amber-50 text-amber-700 border-amber-200' },
    { id: 'school', name: 'Học tập & Trường học', icon: 'graduation-cap', color: 'from-emerald-500 to-teal-600', badge: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    { id: 'travel', name: 'Du lịch & Giao thông', icon: 'plane', color: 'from-sky-500 to-cyan-600', badge: 'bg-sky-50 text-sky-700 border-sky-200' },
    { id: 'family', name: 'Gia đình & Đời sống', icon: 'home', color: 'from-pink-500 to-rose-600', badge: 'bg-pink-50 text-pink-700 border-pink-200' },
    { id: 'work', name: 'Công việc & Xã hội', icon: 'briefcase', color: 'from-purple-500 to-violet-600', badge: 'bg-purple-50 text-purple-700 border-purple-200' }
  ];

  // 2. DANH MỤC TRÌNH ĐỘ HSK
  const LEVELS = ['Tất cả', 'HSK 1', 'HSK 2', 'HSK 3', 'HSK 4'];

  // 3. TỐC ĐỘ PHÁT ÂM HỖ TRỢ
  const SPEEDS = [
    { rate: 0.5, label: '0.5x', desc: 'Rất chậm' },
    { rate: 0.75, label: '0.75x', desc: 'Chậm' },
    { rate: 1.0, label: '1.0x', desc: 'Chuẩn' },
    { rate: 1.25, label: '1.25x', desc: 'Nhanh' }
  ];

  // 4. KHO BÀI NGHE CHÉP MẪU CHUẨN GIÁO TRÌNH HSK 1 - 4
  const DEFAULT_EXERCISES = [
    // === HSK 1: CÂU NGẮN CƠ BẢN (3 - 7 KÝ TỰ) ===
    {
      id: 'dict_h1_01',
      level: 'HSK 1',
      topic: 'daily',
      hanzi: '你好！很高兴认识你。',
      pinyin: 'nǐ hǎo ! hěn gāo xìng rèn shí nǐ .',
      meaning: 'Xin chào! Rất vui được làm quen với bạn.',
      hint: 'Chào hỏi cơ bản khi mới gặp bạn mới.'
    },
    {
      id: 'dict_h1_02',
      level: 'HSK 1',
      topic: 'daily',
      hanzi: '谢谢你！不客气。',
      pinyin: 'xiè xie nǐ ! bù kè qì .',
      meaning: 'Cảm ơn bạn! Đừng khách sáo.',
      hint: 'Cặp câu cảm ơn và đáp lễ lịch sự.'
    },
    {
      id: 'dict_h1_03',
      level: 'HSK 1',
      topic: 'food',
      hanzi: '我想吃苹果，也想喝茶。',
      pinyin: 'wǒ xiǎng chī píng guǒ , yě xiǎng hē chá .',
      meaning: 'Tôi muốn ăn táo, cũng muốn uống trà.',
      hint: 'Nói về sở thích đồ ăn và thức uống.'
    },
    {
      id: 'dict_h1_04',
      level: 'HSK 1',
      topic: 'food',
      hanzi: '这个多少钱？太贵了。',
      pinyin: 'zhè ge duō shao qián ? tài guì le .',
      meaning: 'Cái này bao nhiêu tiền? Đắt quá rồi.',
      hint: 'Mẫu câu hỏi giá khi đi mua sắm.'
    },
    {
      id: 'dict_h1_05',
      level: 'HSK 1',
      topic: 'school',
      hanzi: '老师在学校教我们汉语。',
      pinyin: 'lǎo shī zài xué xiào jiāo wǒ men hàn yǔ .',
      meaning: 'Thầy cô ở trường dạy chúng tôi tiếng Trung.',
      hint: 'Hoạt động học tập tại trường học.'
    },
    {
      id: 'dict_h1_06',
      level: 'HSK 1',
      topic: 'school',
      hanzi: '今天星期五，明天不上课。',
      pinyin: 'jīn tiān xīng qī wǔ , míng tiān bú shàng kè .',
      meaning: 'Hôm nay là thứ sáu, ngày mai không có tiết học.',
      hint: 'Hỏi ngày trong tuần và lịch nghỉ.'
    },
    {
      id: 'dict_h1_07',
      level: 'HSK 1',
      topic: 'family',
      hanzi: '我家有三口人：爸爸、妈妈和我。',
      pinyin: 'wǒ jiā yǒu sān kǒu rén : bà ba , mā ma hé wǒ .',
      meaning: 'Nhà tôi có ba người: bố, mẹ và tôi.',
      hint: 'Giới thiệu về các thành viên trong gia đình.'
    },
    {
      id: 'dict_h1_08',
      level: 'HSK 1',
      topic: 'travel',
      hanzi: '他在北京火车站等我。',
      pinyin: 'tā zài běi jīng huǒ chē zhàn děng wǒ .',
      meaning: 'Anh ấy đang đợi tôi ở ga tàu Bắc Kinh.',
      hint: 'Địa điểm ga tàu và hẹn gặp.'
    },
    {
      id: 'dict_h1_09',
      level: 'HSK 1',
      topic: 'work',
      hanzi: '他是医生，在医院工作。',
      pinyin: 'tā shì yī shēng , zài yī yuàn gōng zuò .',
      meaning: 'Anh ấy là bác sĩ, làm việc ở bệnh viện.',
      hint: 'Nghề nghiệp và nơi chốn làm việc.'
    },
    {
      id: 'dict_h1_10',
      level: 'HSK 1',
      topic: 'daily',
      hanzi: '对不起，我明天上午没时间。',
      pinyin: 'duì bu qǐ , wǒ míng tiān shàng wǔ méi shí jiān .',
      meaning: 'Xin lỗi, sáng mai tôi không có thời gian.',
      hint: 'Mẫu câu từ chối lịch hẹn lịch sự.'
    },

    // === HSK 2: CÂU ĐÀM THOẠI HÀNG NGÀY (8 - 14 KÝ TỰ) ===
    {
      id: 'dict_h2_01',
      level: 'HSK 2',
      topic: 'daily',
      hanzi: '今天天气真好，我们一起去踢足球吧。',
      pinyin: 'jīn tiān tiān qì zhēn hǎo , wǒ men yì qǐ qù tī zú qiú ba .',
      meaning: 'Thời tiết hôm nay thật đẹp, chúng ta cùng đi đá bóng nhé.',
      hint: 'Rủ rê bạn bè tham gia hoạt động thể thao.'
    },
    {
      id: 'dict_h2_02',
      level: 'HSK 2',
      topic: 'food',
      hanzi: '服务员，请给我们两碗米饭和一盘牛肉。',
      pinyin: 'fú wù yuán , qǐng gěi wǒ men liǎng wǎn mǐ fàn hé yì pán niú ròu .',
      meaning: 'Phục vụ ơi, cho chúng tôi hai bát cơm và một đĩa thịt bò.',
      hint: 'Gọi món trong nhà hàng ăn uống.'
    },
    {
      id: 'dict_h2_03',
      level: 'HSK 2',
      topic: 'travel',
      hanzi: '坐出租车比坐公共汽车更快一些。',
      pinyin: 'zuò chū zū chē bǐ zuò gōng gòng qì chē gèng kuài yì xiē .',
      meaning: 'Đi xe taxi nhanh hơn đi xe buýt một chút.',
      hint: 'Cấu trúc so sánh chữ 比 (bǐ).'
    },
    {
      id: 'dict_h2_04',
      level: 'HSK 2',
      topic: 'school',
      hanzi: '考试快要开始了，请大家准备好铅笔。',
      pinyin: 'kǎo shì kuài yào kāi shǐ le , qǐng dà jiā zhǔn bèi hǎo qiān bǐ .',
      meaning: 'Kỳ thi sắp bắt đầu rồi, xin mọi người chuẩn bị sẵn bút chì.',
      hint: 'Cấu trúc 快要...了 diễn tả sự việc sắp xảy ra.'
    },
    {
      id: 'dict_h2_05',
      level: 'HSK 2',
      topic: 'family',
      hanzi: '妹妹正在房间里听音乐看书呢。',
      pinyin: 'mèi mei zhèng zài fáng jiān lǐ tīng yīn yuè kàn shū ne .',
      meaning: 'Em gái đang nghe nhạc đọc sách trong phòng.',
      hint: 'Cấu trúc 正在...呢 diễn tả hành động đang tiếp diễn.'
    },
    {
      id: 'dict_h2_06',
      level: 'HSK 2',
      topic: 'work',
      hanzi: '经理让我明天早上去机场接新客人。',
      pinyin: 'jīng lǐ ràng wǒ míng tiān zǎo shang qù jī chǎng jiē xīn kè ren .',
      meaning: 'Giám đốc bảo tôi sáng mai ra sân bay đón khách mới.',
      hint: 'Câu sai khiến với chữ 让 (ràng).'
    },
    {
      id: 'dict_h2_07',
      level: 'HSK 2',
      topic: 'daily',
      hanzi: '别担心，你的身体很快就会好起来的。',
      pinyin: 'bié dān xīn , nǐ de shēn tǐ hěn kuài jiù huì hǎo qǐ lai de .',
      meaning: 'Đừng lo lắng, sức khỏe của bạn sẽ sớm bình phục thôi.',
      hint: 'Lời động viên an ủi người ốm.'
    },
    {
      id: 'dict_h2_08',
      level: 'HSK 2',
      topic: 'food',
      hanzi: '西瓜又大又甜，大家都很喜欢吃。',
      pinyin: 'xī guā yòu dà yòu tián , dà jiā dōu hěn xǐ huan chī .',
      meaning: 'Dưa hấu vừa to vừa ngọt, mọi người đều rất thích ăn.',
      hint: 'Cấu trúc 又...又... vừa... vừa...'
    },

    // === HSK 3: CÂU TRUNG CẤP CÓ LIÊN TỪ (12 - 20 KÝ TỰ) ===
    {
      id: 'dict_h3_01',
      level: 'HSK 3',
      topic: 'daily',
      hanzi: '虽然今天下着大雨，但他还是按时来上班了。',
      pinyin: 'suī rán jīn tiān xià zhe dà yǔ , dàn shì tā hái shì àn shí lái shàng bān le .',
      meaning: 'Mặc dù hôm nay trời mưa to, nhưng anh ấy vẫn đi làm đúng giờ.',
      hint: 'Cấu trúc 虽然...但是... (Mặc dù... nhưng...)'
    },
    {
      id: 'dict_h3_02',
      level: 'HSK 3',
      topic: 'school',
      hanzi: '只要每天坚持练习听力，汉语水平就会不断提高。',
      pinyin: 'zhǐ yào měi tiān jiān chí liàn xí tīng lì , hàn yǔ shuǐ píng jiù huì bú duàn tí gāo .',
      meaning: 'Chỉ cần mỗi ngày kiên trì luyện nghe, trình độ tiếng Trung sẽ không ngừng nâng cao.',
      hint: 'Cấu trúc 只要...就... (Chỉ cần... thì...)'
    },
    {
      id: 'dict_h3_03',
      level: 'HSK 3',
      topic: 'travel',
      hanzi: '我们打算趁着暑假去桂林旅游，顺便感受那里的美丽风景。',
      pinyin: 'wǒ men dǎ suàn chèn zhe shǔ jià qù guì lín lǚ yóu , shùn biàn gǎn shòu nà lǐ de měi lì fēng jǐng .',
      meaning: 'Chúng tôi dự định nhân dịp nghỉ hè đi du lịch Quế Lâm, nhân tiện ngắm phong cảnh tuyệt đẹp nơi đây.',
      hint: 'Lên kế hoạch du lịch và thưởng ngoạn cảnh đẹp.'
    },
    {
      id: 'dict_h3_04',
      level: 'HSK 3',
      topic: 'work',
      hanzi: '关于这次合作会议，请大家认真准备好相关材料。',
      pinyin: 'guān yú zhè cì hé zuò huì yì , qǐng dà jiā rèn zhēn zhǔn bèi hǎo xiāng guān cái liào .',
      meaning: 'Về cuộc họp hợp tác lần này, xin mọi người hãy chuẩn bị kỹ lưỡng các tài liệu liên quan.',
      hint: 'Chuẩn bị tài liệu trong môi trường văn phòng.'
    },
    {
      id: 'dict_h3_05',
      level: 'HSK 3',
      topic: 'food',
      hanzi: '这里的中国菜不但味道很地道，而且服务也很热情。',
      pinyin: 'zhè lǐ de zhōng guó cài bú dàn wèi dào hěn dì dao , ér qiě fú wù yě hěn rè qíng .',
      meaning: 'Món ăn Trung Quốc ở đây không những hương vị rất chuẩn vị, mà phục vụ cũng rất nhiệt tình.',
      hint: 'Cấu trúc 不但...而且... (Không những... mà còn...)'
    },
    {
      id: 'dict_h3_06',
      level: 'HSK 3',
      topic: 'family',
      hanzi: '周末我和家人经常去公园散步，聊聊生活中的趣事。',
      pinyin: 'zhōu mò wǒ hé jiā rén jīng cháng qù gōng yuán sàn bù , liáo liao shēng huó zhōng de qù shì .',
      meaning: 'Cuối tuần tôi và người nhà thường ra công viên đi dạo, trò chuyện về những điều thú vị trong cuộc sống.',
      hint: 'Sinh hoạt gia đình ấm cúng cuối tuần.'
    },

    // === HSK 4: ĐOẠN VĂN NÂNG CAO (20 - 35 KÝ TỰ) ===
    {
      id: 'dict_h4_01',
      level: 'HSK 4',
      topic: 'work',
      hanzi: '在职场中，良好的沟通能力往往比单纯的专业知识更能决定一个人的发展前景。',
      pinyin: 'zài zhí chǎng zhōng , liáng hǎo de gōu tōng néng lì wǎng wǎng bǐ dān chún de zhuān yè zhī shi gèng néng jué dìng yí gè rén de fā zhǎn qián jǐng .',
      meaning: 'Tại chốn công sở, năng lực giao tiếp tốt thường có sức quyết định tương lai phát triển của một người hơn là chỉ đơn thuần kiến thức chuyên môn.',
      hint: 'Triết lý thành công trong môi trường làm việc.'
    },
    {
      id: 'dict_h4_02',
      level: 'HSK 4',
      topic: 'school',
      hanzi: '学习外语没有所谓的捷径，只有养成持之以恒的阅读习惯，才能真正掌握语言的精髓。',
      pinyin: 'xué xí wài yǔ méi yǒu suǒ wèi de jié jìng , zhǐ yǒu yǎng chéng chí zhī yǐ héng de yuè dú xí guàn , cái néng zhēn zhèng zhǎng wò yǔ yán de jīng suǐ .',
      meaning: 'Học ngoại ngữ không có cái gọi là đường tắt, chỉ có rèn luyện thói quen đọc sách kiên trì bền bỉ, mới có thể thực sự nắm bắt tinh hoa ngôn ngữ.',
      hint: 'Thành ngữ 持之以恒 (Kiên trì bền bỉ).'
    },
    {
      id: 'dict_h4_03',
      level: 'HSK 4',
      topic: 'daily',
      hanzi: '遇到挫折时不要轻易放弃，换一个积极的角度思考，往往能发现意想不到的新机遇。',
      pinyin: 'yù dào cuò zhé shí bú yào qīng yì fàng qì , huàn yí gè jī jí de jiǎo dù sī kǎo , wǎng wǎng néng fā xiàn yì xiǎng bú dào de xīn jī yù .',
      meaning: 'Khi gặp trắc trở đừng vội bỏ cuộc, đổi một góc nhìn tích cực để suy ngẫm, bạn sẽ thường phát hiện ra những cơ hội mới bất ngờ.',
      hint: 'Tư duy tích cực và giải quyết khó khăn.'
    },
    {
      id: 'dict_h4_04',
      level: 'HSK 4',
      topic: 'travel',
      hanzi: '旅行不仅能开阔我们的视野，更能让我们体验不同地域的文化魅力与风土人情。',
      pinyin: 'lǚ xíng bù jǐn néng kāi kuò wǒ men de shì yě , gèng néng ràng wǒ men tǐ yàn bù tóng dì yù de wén huà mèi lì yǔ fēng tǔ rén qíng .',
      meaning: 'Du lịch không những có thể mở rộng tầm nhìn của chúng ta, mà còn giúp chúng ta trải nghiệm sức hút văn hóa và phong tục tập quán của các vùng miền khác nhau.',
      hint: 'Cấu trúc 不仅...更... (Không những... mà còn...).'
    },
    {
      id: 'dict_h5_01',
      level: 'HSK 5',
      topic: 'school',
      hanzi: '学习外语不仅需要积累词汇，更要在实际语境中反复运用。',
      pinyin: 'xué xí wài yǔ bù jǐn xū yào jī lěi cí huì , gèng yào zài shí jì yǔ jìng zhōng fǎn fù yùn yòng .',
      meaning: 'Học ngoại ngữ không chỉ cần tích lũy từ vựng, mà còn phải vận dụng lặp đi lặp lại trong ngữ cảnh thực tế.',
      hint: 'HSK 5: 积累词汇 (tích lũy từ vựng), 实际语境 (ngữ cảnh thực tế).'
    },
    {
      id: 'dict_h5_02',
      level: 'HSK 5',
      topic: 'work',
      hanzi: '面对激烈的市场竞争，团队合作与创新精神显得尤为重要。',
      pinyin: 'miàn duì jī liè de shì chǎng jìng zhēng , tuán duì hé zuò yǔ chuàng xīn jīng shén xiǎn de yóu wéi zhòng yào .',
      meaning: 'Đối mặt với sự cạnh tranh thị trường khốc liệt, tinh thần hợp tác nhóm và đổi mới sáng tạo trở nên đặc biệt quan trọng.',
      hint: 'HSK 5: 尤为重要 (đặc biệt quan trọng).'
    },
    {
      id: 'dict_h6_01',
      level: 'HSK 6',
      topic: 'work',
      hanzi: '唯有保持终身学习的态度，才能在日新月异的时代中立于不败之地。',
      pinyin: 'wéi yǒu bǎo chí zhōng shēng xué xí de tài dù , cái néng zài rì xīn yuè yì de shí dài zhōng lì yú bú bài zhī dì .',
      meaning: 'Chỉ có duy trì thái độ học tập suốt đời mới có thể đứng vững trong thời đại đổi mới từng ngày.',
      hint: 'Thành ngữ HSK 6: 日新月异 (đổi mới từng ngày), 立于不败之地 (đứng ở thế bất bại).'
    },
    {
      id: 'dict_h6_02',
      level: 'HSK 6',
      topic: 'daily',
      hanzi: '保护生态环境与推动绿色发展，需要全社会达成共识并付诸实践。',
      pinyin: 'bǎo hù shēng tài huán jìng yǔ tuī dòng lǜ sè fā zhǎn , xū yào quán shè huì dá chéng gòng shí bìng fù zhū shí jiàn .',
      meaning: 'Bảo vệ môi trường sinh thái và thúc đẩy phát triển xanh đòi hỏi toàn xã hội đạt được đồng thuận và đưa vào thực tiễn.',
      hint: 'HSK 6: 达成共识 (đạt đồng thuận), 付诸实践 (đưa vào thực tiễn).'
    }
  ];

  const STORAGE_KEY = 'chinese_vocab_dictations_v1';
  const HISTORY_KEY = 'chinese_vocab_dictation_history_v1';

  /**
   * Lấy toàn bộ danh sách bài nghe (từ localStorage hoặc mặc định)
   */
  function getAllExercises() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Không thể đọc Dictation từ localStorage:', e);
    }
    return DEFAULT_EXERCISES.slice();
  }

  /**
   * Lưu danh sách bài nghe vào localStorage
   */
  function saveExercises(exercises) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(exercises));
      return true;
    } catch (e) {
      console.error('Lỗi khi lưu Dictation vào localStorage:', e);
      return false;
    }
  }

  /**
   * Khôi phục danh sách bài nghe mặc định
   */
  function resetToDefaultExercises() {
    saveExercises(DEFAULT_EXERCISES);
    return DEFAULT_EXERCISES.slice();
  }

  /**
   * Lọc bài nghe theo Trình độ, Chủ đề
   */
  function filterExercises(options = {}) {
    const { level = 'Tất cả', topic = 'all', keyword = '' } = options;
    const all = getAllExercises();

    return all.filter(item => {
      // Lọc theo level
      if (level && level !== 'Tất cả' && item.level !== level) {
        return false;
      }
      // Lọc theo topic
      if (topic && topic !== 'all' && item.topic !== topic) {
        return false;
      }
      // Lọc theo từ khóa tìm kiếm (nếu có)
      if (keyword && keyword.trim()) {
        const kw = keyword.toLowerCase().trim();
        const inHanzi = item.hanzi.toLowerCase().includes(kw);
        const inPinyin = item.pinyin.toLowerCase().includes(kw);
        const inMeaning = item.meaning.toLowerCase().includes(kw);
        if (!inHanzi && !inPinyin && !inMeaning) return false;
      }
      return true;
    });
  }

  /**
   * Lấy chi tiết thông tin chủ đề
   */
  function getTopicMeta(topicId) {
    return TOPICS.find(t => t.id === topicId) || {
      id: topicId,
      name: 'Chủ đề chung',
      icon: 'bookmark',
      color: 'from-slate-500 to-slate-700',
      badge: 'bg-slate-50 text-slate-700 border-slate-200'
    };
  }

  /**
   * Chuẩn hóa văn bản để so khớp:
   * Bỏ các dấu câu tiếng Trung và tiếng Anh (，。！？,.!?:;：；、“”""'' )
   */
  function cleanPunctuation(str) {
    if (!str) return '';
    return str
      .replace(/[，。！？、；：,.!?:;·~`\-_—\(\)（）\[\]【】\s\r\n\t'"]/g, '')
      .trim();
  }

  /**
   * Chuẩn hóa Pinyin để so khớp (hỗ trợ cả thanh điệu và số thanh)
   */
  function cleanPinyin(str) {
    if (!str) return '';
    // Nếu có PinyinUtils, dùng numberedToAccented để người dùng gõ ni3 hao3 vẫn được chuyển thành nǐ hǎo
    let res = str;
    if (typeof PinyinUtils !== 'undefined' && typeof PinyinUtils.numberedToAccented === 'function') {
      res = PinyinUtils.numberedToAccented(res);
    }
    return res
      .toLowerCase()
      .replace(/[，。！？,.!?:;·~`\-_—\(\)（）\[\]【】\r\n\t'"]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /**
   * THUẬT TOÁN SO KHỚP KÝ TỰ VÀ CHẤM ĐIỂM CHÍNH XÁC (DIFF HIGHLIGHTER)
   * @param {string} userInput - Câu học sinh đã gõ
   * @param {string} target - Câu chuẩn từ hệ thống
   * @param {string} mode - 'hanzi' (chép chữ Hán) hoặc 'pinyin' (chép Pinyin)
   * @returns {Object} { accuracy, isPerfect, totalChars, correctChars, diffHtml, feedbackMessage }
   */
  function evaluateAnswer(userInput, target, mode = 'hanzi') {
    const rawUser = (userInput || '').trim();
    const rawTarget = (target || '').trim();

    if (mode === 'pinyin') {
      return evaluatePinyinAnswer(rawUser, rawTarget);
    } else {
      return evaluateHanziAnswer(rawUser, rawTarget);
    }
  }

  /**
   * Chấm điểm cho Chữ Hán (漢字)
   */
  function evaluateHanziAnswer(rawUser, rawTarget) {
    const cleanUser = cleanPunctuation(rawUser);
    const cleanTarget = cleanPunctuation(rawTarget);

    if (!cleanUser) {
      return {
        accuracy: 0,
        isPerfect: false,
        totalChars: cleanTarget.length,
        correctChars: 0,
        diffHtml: `<span class="text-rose-600 italic">Bạn chưa nhập câu trả lời.</span>`,
        feedbackMessage: 'Vui lòng nghe lại và gõ câu trả lời của bạn!'
      };
    }

    if (cleanUser === cleanTarget) {
      return {
        accuracy: 100,
        isPerfect: true,
        totalChars: cleanTarget.length,
        correctChars: cleanTarget.length,
        diffHtml: `<span class="text-emerald-700 font-bold bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-200">${rawUser}</span>`,
        feedbackMessage: 'Xuất sắc! Bạn đã nghe và chép chính xác 100% từng chữ!'
      };
    }

    // So khớp ký tự theo thuật toán Longest Common Subsequence (LCS)
    const targetArr = Array.from(cleanTarget);
    const userArr = Array.from(cleanUser);
    const m = userArr.length;
    const n = targetArr.length;

    // Bảng quy hoạch động LCS
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        if (userArr[i - 1] === targetArr[j - 1]) {
          dp[i][j] = dp[i - 1][j - 1] + 1;
        } else {
          dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
        }
      }
    }

    const lcsLength = dp[m][n];
    // Độ chính xác dựa trên số ký tự đúng trên tổng số ký tự của câu chuẩn
    const accuracy = Math.max(0, Math.min(100, Math.round((lcsLength / Math.max(n, m)) * 100)));

    // Xây dựng diff trực quan
    let i = m, j = n;
    const diffTokens = [];
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && userArr[i - 1] === targetArr[j - 1]) {
        diffTokens.unshift({ type: 'correct', char: targetArr[j - 1] });
        i--;
        j--;
      } else if (j > 0 && (i === 0 || dp[i][j - 1] >= dp[i - 1][j])) {
        // Thiếu ký tự chuẩn
        diffTokens.unshift({ type: 'missing', char: targetArr[j - 1] });
        j--;
      } else if (i > 0 && (j === 0 || dp[i][j - 1] < dp[i - 1][j])) {
        // Gõ thừa hoặc sai
        diffTokens.unshift({ type: 'wrong', char: userArr[i - 1] });
        i--;
      }
    }

    const diffHtml = diffTokens.map(t => {
      if (t.type === 'correct') {
        return `<span class="inline-block px-1 py-0.5 m-0.5 bg-emerald-100 text-emerald-800 font-bold rounded border border-emerald-300" title="Đúng">${t.char}</span>`;
      } else if (t.type === 'wrong') {
        return `<span class="inline-block px-1 py-0.5 m-0.5 bg-rose-100 text-rose-700 font-bold line-through rounded border border-rose-300" title="Gõ sai hoặc thừa">${t.char}</span>`;
      } else {
        return `<span class="inline-block px-1 py-0.5 m-0.5 bg-indigo-100 text-indigo-700 font-bold underline rounded border border-indigo-300" title="Bị thiếu (cần có)">${t.char}</span>`;
      }
    }).join('');

    let feedbackMessage = 'Cần luyện tập thêm!';
    if (accuracy >= 80) {
      feedbackMessage = 'Rất tốt! Bạn nghe gần đúng toàn bộ câu rồi!';
    } else if (accuracy >= 60) {
      feedbackMessage = 'Khá tốt! Hãy chú ý các chữ còn thiếu hoặc sai chính tả nhé!';
    }

    return {
      accuracy,
      isPerfect: false,
      totalChars: n,
      correctChars: lcsLength,
      diffHtml,
      feedbackMessage
    };
  }

  /**
   * Chấm điểm cho Pinyin
   */
  function evaluatePinyinAnswer(rawUser, rawTarget) {
    const cleanUser = cleanPinyin(rawUser);
    const cleanTarget = cleanPinyin(rawTarget);

    if (!cleanUser) {
      return {
        accuracy: 0,
        isPerfect: false,
        totalChars: 1,
        correctChars: 0,
        diffHtml: `<span class="text-rose-600 italic">Bạn chưa nhập câu trả lời Pinyin.</span>`,
        feedbackMessage: 'Vui lòng nghe lại và gõ Pinyin của câu!'
      };
    }

    const userWords = cleanUser.split(/\s+/).filter(Boolean);
    const targetWords = cleanTarget.split(/\s+/).filter(Boolean);

    let correctCount = 0;
    const diffParts = [];

    targetWords.forEach((targetWord, idx) => {
      const userWord = userWords[idx] || '';
      if (userWord.toLowerCase() === targetWord.toLowerCase()) {
        correctCount++;
        diffParts.push(`<span class="inline-block px-1.5 py-0.5 m-0.5 bg-emerald-100 text-emerald-800 font-bold rounded border border-emerald-300">${userWord}</span>`);
      } else if (userWord) {
        diffParts.push(`<span class="inline-block px-1.5 py-0.5 m-0.5 bg-rose-100 text-rose-700 font-bold line-through rounded border border-rose-300" title="Đúng ra là: ${targetWord}">${userWord}</span>`);
      } else {
        diffParts.push(`<span class="inline-block px-1.5 py-0.5 m-0.5 bg-indigo-100 text-indigo-700 font-bold underline rounded border border-indigo-300" title="Bị thiếu">${targetWord}</span>`);
      }
    });

    // Nếu học sinh gõ thừa từ
    if (userWords.length > targetWords.length) {
      for (let k = targetWords.length; k < userWords.length; k++) {
        diffParts.push(`<span class="inline-block px-1.5 py-0.5 m-0.5 bg-amber-100 text-amber-800 line-through rounded border border-amber-300" title="Từ thừa">${userWords[k]}</span>`);
      }
    }

    const maxWords = Math.max(targetWords.length, userWords.length);
    const accuracy = maxWords > 0 ? Math.round((correctCount / maxWords) * 100) : 0;
    const isPerfect = accuracy === 100;

    let feedbackMessage = 'Cố lên! Hãy nghe kỹ thanh điệu và các âm tiết nhé!';
    if (isPerfect) {
      feedbackMessage = 'Tuyệt vời! Pinyin chuẩn 100% từng dấu thanh điệu!';
    } else if (accuracy >= 80) {
      feedbackMessage = 'Rất tốt! Chỉ một vài âm tiết cần chỉnh lại thanh điệu!';
    } else if (accuracy >= 60) {
      feedbackMessage = 'Đạt yêu cầu! Hãy xem kỹ các từ chưa chính xác bên dưới.';
    }

    return {
      accuracy,
      isPerfect,
      totalChars: targetWords.length,
      correctChars: correctCount,
      diffHtml: diffParts.join(' '),
      feedbackMessage
    };
  }

  /**
   * Lưu kết quả lượt làm bài nghe chép vào lịch sử
   */
  function saveDictationResult(item) {
    try {
      const historyStr = localStorage.getItem(HISTORY_KEY);
      let history = [];
      if (historyStr) {
        history = JSON.parse(historyStr);
        if (!Array.isArray(history)) history = [];
      }
      history.unshift({
        id: item.id || Date.now().toString(),
        exerciseId: item.exerciseId,
        level: item.level,
        topic: item.topic,
        hanzi: item.hanzi,
        userAnswer: item.userAnswer,
        accuracy: item.accuracy,
        mode: item.mode,
        speed: item.speed,
        timestamp: new Date().toISOString()
      });
      // Giới hạn 50 lượt gần nhất
      if (history.length > 50) history = history.slice(0, 50);
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    } catch (e) {
      console.warn('Không thể lưu kết quả dictation:', e);
    }
  }

  /**
   * Lấy lịch sử làm bài nghe chép
   */
  function getDictationHistory() {
    try {
      const historyStr = localStorage.getItem(HISTORY_KEY);
      if (historyStr) {
        const parsed = JSON.parse(historyStr);
        return Array.isArray(parsed) ? parsed : [];
      }
    } catch (e) {
      console.warn('Lỗi đọc lịch sử dictation:', e);
    }
    return [];
  }

  /**
   * ĐÁNH GIÁ VÀ CHẤM ĐIỂM PHÁT ÂM (LUYỆN NÓI LẠI / SHADOWING)
   * @param {string} spokenText - Văn bản nhận diện được từ giọng nói học sinh
   * @param {string} targetHanzi - Câu chữ Hán chuẩn được cho
   * @returns {Object} { accuracy, feedbackMessage, diffHtml, spokenText, targetHanzi }
   */
  function evaluateSpeechAnswer(spokenText, targetHanzi) {
    const rawSpoken = (spokenText || '').trim();
    const rawTarget = (targetHanzi || '').trim();

    const cleanSpoken = cleanPunctuation(rawSpoken);
    const cleanTarget = cleanPunctuation(rawTarget);

    if (!cleanSpoken) {
      return {
        accuracy: 0,
        isPerfect: false,
        totalChars: cleanTarget.length,
        correctChars: 0,
        diffHtml: `<span class="text-rose-600 italic">Chưa nhận diện được giọng nói. Hãy nói to và rõ hơn nhé!</span>`,
        feedbackMessage: 'Chưa thu được giọng nói. Bạn hãy kiểm tra lại Micro và nói to rõ hơn nhé!',
        spokenText: ''
      };
    }

    // Tận dụng thuật toán LCS từ evaluateHanziAnswer
    const result = evaluateHanziAnswer(cleanSpoken, cleanTarget);

    let speechFeedback = 'Hãy nghe lại câu mẫu và nói lại thật rõ từng âm tiết nhé!';
    if (result.accuracy === 100) {
      speechFeedback = 'Phát âm xuất sắc! Rất chuẩn âm điệu người bản xứ! (发音非常标准 🎉)';
    } else if (result.accuracy >= 80) {
      speechFeedback = 'Rất tốt! Bạn phát âm rõ ràng, chuẩn xác gần như toàn bộ câu!';
    } else if (result.accuracy >= 60) {
      speechFeedback = 'Khá tốt! Hãy chú ý phát âm rõ hơn các từ bị bôi đỏ nhé.';
    }

    return {
      accuracy: result.accuracy,
      isPerfect: result.isPerfect,
      totalChars: result.totalChars,
      correctChars: result.correctChars,
      diffHtml: result.diffHtml,
      feedbackMessage: speechFeedback,
      spokenText: rawSpoken
    };
  }

  return {
    TOPICS,
    LEVELS,
    SPEEDS,
    DEFAULT_EXERCISES,
    getAllExercises,
    saveExercises,
    resetToDefaultExercises,
    filterExercises,
    getTopicMeta,
    cleanPunctuation,
    cleanPinyin,
    evaluateAnswer,
    evaluateSpeechAnswer,
    saveDictationResult,
    getDictationHistory
  };
});
