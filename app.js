/* ---- data.js ---- */
/* مسبحتي الذكية — البيانات الثابتة (أذكار، مدن، طرق حساب) */
'use strict';
const MData = (() => {
  const VERSE = 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ';
  const VERSE_REF = 'الرعد: ٢٨';

  const DHIKR = [
    { id: 'subhan', text: 'سُبْحَانَ اللَّهِ' },
    { id: 'hamd', text: 'الْحَمْدُ لِلَّهِ' },
    { id: 'akbar', text: 'اللَّهُ أَكْبَرُ' },
    { id: 'istighfar', text: 'أَسْتَغْفِرُ اللَّهَ' },
    { id: 'subhan_bihamdih', text: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ' },
    { id: 'subhan_azim', text: 'سُبْحَانَ اللَّهِ الْعَظِيمِ' },
    { id: 'tahlil', text: 'لَا إِلَهَ إِلَّا اللَّهُ' },
    { id: 'hawqala', text: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ' },
    { id: 'salawat', text: 'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ' }
  ];

  /* أذكار الصباح والمساء — النصوص من حصن المسلم مع عزو كل ذكر إلى مخرّجه.
     m: نص الصباح، e: نص المساء (إن اختلف)، only: 'm' | 'e' عند الاختصاص بوقت */
  const ADHKAR = [
    { id: 'kursi', n: 1,
      m: 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ\nاللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
      src: 'سورة البقرة: ٢٥٥ — وفضلها في حديث رواه النسائي في عمل اليوم والليلة والحاكم' },
    { id: 'ikhlas', n: 3,
      m: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nقُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
      src: 'سورة الإخلاص — رواه أبو داود والترمذي: «تَكْفِيكَ مِنْ كُلِّ شَيْءٍ»' },
    { id: 'falaq', n: 3,
      m: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nقُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ',
      src: 'سورة الفلق — رواه أبو داود والترمذي' },
    { id: 'nas', n: 3,
      m: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nقُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ',
      src: 'سورة الناس — رواه أبو داود والترمذي' },
    { id: 'mulk', n: 1,
      m: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ',
      e: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ',
      src: 'رواه مسلم' },
    { id: 'bika', n: 1,
      m: 'اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ',
      e: 'اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ',
      src: 'رواه الترمذي وأبو داود' },
    { id: 'sayyid', n: 1,
      m: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
      src: 'سيد الاستغفار — رواه البخاري' },
    { id: 'fitra', n: 1,
      m: 'أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ',
      e: 'أَمْسَيْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ',
      src: 'رواه أحمد' },
    { id: 'afini', n: 3,
      m: 'اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ',
      src: 'رواه أبو داود وأحمد' },
    { id: 'afw', n: 1,
      m: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي',
      src: 'رواه أبو داود وابن ماجه' },
    { id: 'alim', n: 1,
      m: 'اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ',
      src: 'رواه أبو داود والترمذي' },
    { id: 'bismillah', n: 3,
      m: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
      src: 'رواه أبو داود والترمذي' },
    { id: 'raditu', n: 3,
      m: 'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا',
      src: 'رواه أبو داود وأحمد' },
    { id: 'hayy', n: 1,
      m: 'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ',
      src: 'رواه النسائي في السنن الكبرى والحاكم' },
    { id: 'adada', n: 3, only: 'm',
      m: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ',
      src: 'رواه مسلم' },
    { id: 'kalimat', n: 3, only: 'e',
      m: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
      src: 'رواه مسلم' },
    { id: 'tasbih100', n: 100,
      m: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
      src: 'رواه مسلم: «مَنْ قَالَ حِينَ يُصْبِحُ وَحِينَ يُمْسِي…» مائة مرة' },
    { id: 'tahlil100', n: 100, only: 'm',
      m: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
      src: 'متفق عليه (البخاري ومسلم): من قالها في يوم مائة مرة' },
    { id: 'istighfar100', n: 100, only: 'm',
      m: 'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ',
      src: 'رواه البخاري ومسلم — مائة مرة في اليوم' }
  ];
  const ADHKAR_REF = 'المرجع: «حصن المسلم» لسعيد بن علي بن وهف القحطاني، مع عزو كل ذكر إلى من خرّجه.';

  /* طرق الحساب. isha: زاوية أو {min} دقائق بعد المغرب. aladhan: رقم الطريقة في واجهة Aladhan */
  const METHODS = {
    umm_al_qura: { name: 'أم القرى — مكة المكرمة', fajr: 18.5, isha: { min: 90 }, ramadanIsha: 120, aladhan: 4 },
    mwl: { name: 'رابطة العالم الإسلامي', fajr: 18, isha: 17, aladhan: 3 },
    egypt: { name: 'الهيئة المصرية العامة للمساحة', fajr: 19.5, isha: 17.5, aladhan: 5 },
    karachi: { name: 'جامعة العلوم الإسلامية — كراتشي', fajr: 18, isha: 18, aladhan: 1 },
    isna: { name: 'الجمعية الإسلامية لأمريكا الشمالية', fajr: 15, isha: 15, aladhan: 2 },
    gulf: { name: 'منطقة الخليج', fajr: 19.5, isha: { min: 90 }, aladhan: 8 },
    kuwait: { name: 'الكويت', fajr: 18, isha: 17.5, aladhan: 9 },
    qatar: { name: 'قطر', fajr: 18, isha: { min: 90 }, aladhan: 10 },
    dubai: { name: 'الإمارات (دبي)', fajr: 18.2, isha: 18.2, aladhan: 16, tune: { dhuhr: 3, maghrib: 3 } },
    jordan: { name: 'الأردن', fajr: 18, isha: 18, aladhan: 23 },
    turkey: { name: 'رئاسة الشؤون الدينية التركية', fajr: 18, isha: 17, aladhan: 13, tune: { sunrise: -7, dhuhr: 5, asr: 4, maghrib: 7 } },
    morocco: { name: 'المغرب', fajr: 19, isha: 17, aladhan: 21, tune: { dhuhr: 5, maghrib: 5 } },
    algeria: { name: 'الجزائر', fajr: 18, isha: 17, aladhan: 19 },
    tunisia: { name: 'تونس', fajr: 18, isha: 18, aladhan: 18 },
    jakim: { name: 'ماليزيا (JAKIM)', fajr: 20, isha: 18, aladhan: 17 },
    kemenag: { name: 'إندونيسيا (KEMENAG)', fajr: 20, isha: 18, aladhan: 20 },
    singapore: { name: 'سنغافورة', fajr: 20, isha: 18, aladhan: 11 },
    france: { name: 'اتحاد المنظمات الإسلامية بفرنسا', fajr: 12, isha: 12, aladhan: 12 },
    tehran: { name: 'معهد الجيوفيزياء — طهران', fajr: 17.7, isha: 14, maghrib: 4.5, aladhan: 7 }
  };

  /* الدول → المناطق → المدن [الاسم، خط العرض، خط الطول] */
  const SA_TZ = 'Asia/Riyadh';
  const COUNTRIES = [
    { id: 'sa', name: 'المملكة العربية السعودية', tz: SA_TZ, method: 'umm_al_qura', regions: [
      { name: 'منطقة الرياض', cities: [['الرياض', 24.7136, 46.6753], ['الخرج', 24.1556, 47.3346], ['المجمعة', 25.9039, 45.3456], ['الدوادمي', 24.5070, 44.3924], ['الزلفي', 26.2994, 44.8150], ['عفيف', 23.9065, 42.9172], ['وادي الدواسر', 20.4607, 44.7857], ['شقراء', 25.2486, 45.2528]] },
      { name: 'منطقة مكة المكرمة', cities: [['مكة المكرمة', 21.3891, 39.8579], ['جدة', 21.4858, 39.1925], ['الطائف', 21.2703, 40.4158], ['القنفذة', 19.1264, 41.0789], ['رابغ', 22.7986, 39.0349], ['الليث', 20.1500, 40.2667]] },
      { name: 'منطقة المدينة المنورة', cities: [['المدينة المنورة', 24.5247, 39.5692], ['ينبع', 24.0895, 38.0618], ['العلا', 26.6085, 37.9232], ['بدر', 23.7800, 38.7900]] },
      { name: 'المنطقة الشرقية', cities: [['الدمام', 26.4207, 50.0888], ['الخبر', 26.2172, 50.1971], ['الظهران', 26.2361, 50.0393], ['الأحساء (الهفوف)', 25.3833, 49.5867], ['القطيف', 26.5196, 50.0115], ['الجبيل', 27.0174, 49.6225], ['الخفجي', 28.4391, 48.4913], ['حفر الباطن', 28.4328, 45.9708], ['رأس تنورة', 26.6431, 50.1594], ['بقيق', 25.9346, 49.6688], ['النعيرية', 27.4706, 48.4880]] },
      { name: 'منطقة القصيم', cities: [['بريدة', 26.3260, 43.9750], ['عنيزة', 26.0840, 43.9940], ['الرس', 25.8694, 43.4973]] },
      { name: 'منطقة عسير', cities: [['أبها', 18.2164, 42.5053], ['خميس مشيط', 18.3000, 42.7333], ['بيشة', 19.9880, 42.6052], ['محايل عسير', 18.5460, 42.0510]] },
      { name: 'منطقة تبوك', cities: [['تبوك', 28.3835, 36.5662], ['ضباء', 27.3510, 35.6900], ['الوجه', 26.2455, 36.4525], ['تيماء', 27.6290, 38.5440]] },
      { name: 'منطقة حائل', cities: [['حائل', 27.5114, 41.7208]] },
      { name: 'منطقة الحدود الشمالية', cities: [['عرعر', 30.9753, 41.0381], ['رفحاء', 29.6202, 43.4948], ['طريف', 31.6725, 38.6637]] },
      { name: 'منطقة جازان', cities: [['جازان', 16.8892, 42.5511], ['صبيا', 17.1495, 42.6254]] },
      { name: 'منطقة نجران', cities: [['نجران', 17.5656, 44.2289], ['شرورة', 17.4924, 47.1129]] },
      { name: 'منطقة الباحة', cities: [['الباحة', 20.0129, 41.4677]] },
      { name: 'منطقة الجوف', cities: [['سكاكا', 29.9697, 40.2064], ['القريات', 31.3317, 37.3428], ['دومة الجندل', 29.8115, 39.8686]] }
    ] },
    { id: 'ae', name: 'الإمارات العربية المتحدة', tz: 'Asia/Dubai', method: 'dubai', regions: [{ name: 'المدن', cities: [['دبي', 25.2048, 55.2708], ['أبوظبي', 24.4539, 54.3773], ['الشارقة', 25.3463, 55.4209], ['العين', 24.2075, 55.7447], ['رأس الخيمة', 25.8007, 55.9762]] }] },
    { id: 'kw', name: 'الكويت', tz: 'Asia/Kuwait', method: 'kuwait', regions: [{ name: 'المدن', cities: [['مدينة الكويت', 29.3759, 47.9774], ['الجهراء', 29.3375, 47.6581]] }] },
    { id: 'qa', name: 'قطر', tz: 'Asia/Qatar', method: 'qatar', regions: [{ name: 'المدن', cities: [['الدوحة', 25.2854, 51.5310]] }] },
    { id: 'bh', name: 'البحرين', tz: 'Asia/Bahrain', method: 'gulf', regions: [{ name: 'المدن', cities: [['المنامة', 26.2285, 50.5860]] }] },
    { id: 'om', name: 'سلطنة عُمان', tz: 'Asia/Muscat', method: 'gulf', regions: [{ name: 'المدن', cities: [['مسقط', 23.5880, 58.3829], ['صلالة', 17.0151, 54.0924]] }] },
    { id: 'ye', name: 'اليمن', tz: 'Asia/Aden', method: 'mwl', regions: [{ name: 'المدن', cities: [['صنعاء', 15.3694, 44.1910], ['عدن', 12.7855, 45.0187]] }] },
    { id: 'jo', name: 'الأردن', tz: 'Asia/Amman', method: 'jordan', regions: [{ name: 'المدن', cities: [['عمّان', 31.9454, 35.9284], ['إربد', 32.5568, 35.8469]] }] },
    { id: 'ps', name: 'فلسطين', tz: 'Asia/Hebron', method: 'jordan', regions: [{ name: 'المدن', cities: [['القدس', 31.7683, 35.2137], ['غزة', 31.5017, 34.4668]] }] },
    { id: 'lb', name: 'لبنان', tz: 'Asia/Beirut', method: 'mwl', regions: [{ name: 'المدن', cities: [['بيروت', 33.8938, 35.5018]] }] },
    { id: 'sy', name: 'سوريا', tz: 'Asia/Damascus', method: 'mwl', regions: [{ name: 'المدن', cities: [['دمشق', 33.5138, 36.2765], ['حلب', 36.2021, 37.1343]] }] },
    { id: 'iq', name: 'العراق', tz: 'Asia/Baghdad', method: 'mwl', regions: [{ name: 'المدن', cities: [['بغداد', 33.3152, 44.3661], ['البصرة', 30.5085, 47.7804]] }] },
    { id: 'eg', name: 'مصر', tz: 'Africa/Cairo', method: 'egypt', regions: [{ name: 'المدن', cities: [['القاهرة', 30.0444, 31.2357], ['الإسكندرية', 31.2001, 29.9187]] }] },
    { id: 'sd', name: 'السودان', tz: 'Africa/Khartoum', method: 'egypt', regions: [{ name: 'المدن', cities: [['الخرطوم', 15.5007, 32.5599]] }] },
    { id: 'ly', name: 'ليبيا', tz: 'Africa/Tripoli', method: 'egypt', regions: [{ name: 'المدن', cities: [['طرابلس', 32.8872, 13.1913]] }] },
    { id: 'tn', name: 'تونس', tz: 'Africa/Tunis', method: 'tunisia', regions: [{ name: 'المدن', cities: [['تونس العاصمة', 36.8065, 10.1815]] }] },
    { id: 'dz', name: 'الجزائر', tz: 'Africa/Algiers', method: 'algeria', regions: [{ name: 'المدن', cities: [['الجزائر العاصمة', 36.7538, 3.0588]] }] },
    { id: 'ma', name: 'المغرب', tz: 'Africa/Casablanca', method: 'morocco', regions: [{ name: 'المدن', cities: [['الرباط', 34.0209, -6.8416], ['الدار البيضاء', 33.5731, -7.5898]] }] },
    { id: 'tr', name: 'تركيا', tz: 'Europe/Istanbul', method: 'turkey', regions: [{ name: 'المدن', cities: [['إسطنبول', 41.0082, 28.9784], ['أنقرة', 39.9334, 32.8597]] }] },
    { id: 'pk', name: 'باكستان', tz: 'Asia/Karachi', method: 'karachi', regions: [{ name: 'المدن', cities: [['كراتشي', 24.8607, 67.0011], ['لاهور', 31.5204, 74.3587], ['إسلام آباد', 33.6844, 73.0479]] }] },
    { id: 'in', name: 'الهند', tz: 'Asia/Kolkata', method: 'karachi', regions: [{ name: 'المدن', cities: [['نيودلهي', 28.6139, 77.2090]] }] },
    { id: 'id', name: 'إندونيسيا', tz: 'Asia/Jakarta', method: 'kemenag', regions: [{ name: 'المدن', cities: [['جاكرتا', -6.2088, 106.8456]] }] },
    { id: 'my', name: 'ماليزيا', tz: 'Asia/Kuala_Lumpur', method: 'jakim', regions: [{ name: 'المدن', cities: [['كوالالمبور', 3.1390, 101.6869]] }] },
    { id: 'gb', name: 'المملكة المتحدة', tz: 'Europe/London', method: 'mwl', regions: [{ name: 'المدن', cities: [['لندن', 51.5074, -0.1278], ['مانشستر', 53.4808, -2.2426]] }] },
    { id: 'fr', name: 'فرنسا', tz: 'Europe/Paris', method: 'mwl', regions: [{ name: 'المدن', cities: [['باريس', 48.8566, 2.3522]] }] },
    { id: 'de', name: 'ألمانيا', tz: 'Europe/Berlin', method: 'mwl', regions: [{ name: 'المدن', cities: [['برلين', 52.5200, 13.4050]] }] },
    { id: 'us', name: 'الولايات المتحدة', tz: 'America/New_York', method: 'isna', regions: [
      { name: 'الساحل الشرقي', tz: 'America/New_York', cities: [['نيويورك', 40.7128, -74.0060]] },
      { name: 'الوسط', tz: 'America/Chicago', cities: [['شيكاغو', 41.8781, -87.6298], ['هيوستن', 29.7604, -95.3698]] },
      { name: 'ميشيغان', tz: 'America/Detroit', cities: [['ديترويت', 42.3314, -83.0458]] },
      { name: 'الساحل الغربي', tz: 'America/Los_Angeles', cities: [['لوس أنجلوس', 34.0522, -118.2437]] }] },
    { id: 'ca', name: 'كندا', tz: 'America/Toronto', method: 'isna', regions: [{ name: 'المدن', cities: [['تورونتو', 43.6532, -79.3832]] }] },
    { id: 'au', name: 'أستراليا', tz: 'Australia/Sydney', method: 'mwl', regions: [{ name: 'المدن', cities: [['سيدني', -33.8688, 151.2093]] }] }
  ];

  function findCity(countryId, regionIdx, cityIdx) {
    const c = COUNTRIES.find(x => x.id === countryId);
    if (!c) return null;
    const r = c.regions[regionIdx];
    if (!r) return null;
    const city = r.cities[cityIdx];
    if (!city) return null;
    return { country: c, region: r, name: city[0], lat: city[1], lon: city[2], tz: r.tz || c.tz };
  }
  function nearestCity(lat, lon) {
    let best = null, bd = Infinity;
    COUNTRIES.forEach(c => c.regions.forEach((r, ri) => r.cities.forEach((city, ci) => {
      const dLat = (city[1] - lat) * Math.PI / 180, dLon = (city[2] - lon) * Math.PI / 180;
      const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat * Math.PI / 180) * Math.cos(city[1] * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
      const d = 12742 * Math.asin(Math.sqrt(a));
      if (d < bd) { bd = d; best = { countryId: c.id, regionIdx: ri, cityIdx: ci, km: d }; }
    })));
    return best;
  }

  const MATERIALS = {
    pearl: { name: 'لؤلؤ', color: '#efe5d6' },
    amber: { name: 'كهرمان', color: '#d0801c' },
    agate: { name: 'عقيق', color: '#a8321f' },
    wood: { name: 'خشب', color: '#7b4a27' },
    crystal: { name: 'كريستال', color: '#dfe9f3' },
    turquoise: { name: 'فيروز', color: '#36b3a8' }
  };

  const BACKGROUNDS = {
    velvet: { name: 'مخمل زمردي', tone: 'dark', base: '#0d2a24' },
    night: { name: 'ليل هادئ', tone: 'dark', base: '#141a2b' },
    silkIvory: { name: 'حرير عاجي', tone: 'light', base: '#efe6d6', kind: 'silk' },
    silkRose: { name: 'حرير وردي', tone: 'light', base: '#ead3cf', kind: 'silk' },
    silkNavy: { name: 'حرير كحلي', tone: 'dark', base: '#1b2a44', kind: 'silk' },
    marbleWhite: { name: 'رخام أبيض', tone: 'light', base: '#eceae6', kind: 'marble' },
    marbleBlack: { name: 'رخام أسود', tone: 'dark', base: '#1a1a1c', kind: 'marble' },
    marbleGreen: { name: 'رخام أخضر', tone: 'dark', base: '#173b33', kind: 'marble' },
    dusk: { name: 'غروب', tone: 'dark', base: '#3a2433' },
    sand: { name: 'رمال', tone: 'light', base: '#e8d8bd' }
  };

  const PRAYERS = [
    { id: 'fajr', name: 'الفجر' }, { id: 'sunrise', name: 'الشروق' }, { id: 'dhuhr', name: 'الظهر' },
    { id: 'asr', name: 'العصر' }, { id: 'maghrib', name: 'المغرب' }, { id: 'isha', name: 'العشاء' }
  ];

  return { VERSE, VERSE_REF, DHIKR, ADHKAR, ADHKAR_REF, METHODS, COUNTRIES, findCity, nearestCity, MATERIALS, BACKGROUNDS, PRAYERS };
})();

/* ---- prayer.js ---- */
/* حساب مواقيت الصلاة فلكيًا على الجهاز + الجلب من Aladhan عبر HTTPS مع التحقق */
'use strict';
const MPrayer = (() => {
  const D2R = Math.PI / 180, R2D = 180 / Math.PI;
  const sin = d => Math.sin(d * D2R), cos = d => Math.cos(d * D2R), tan = d => Math.tan(d * D2R);
  const asin = x => R2D * Math.asin(x), acos = x => R2D * Math.acos(x), atan2 = (y, x) => R2D * Math.atan2(y, x);
  const acot = x => R2D * Math.atan(1 / x);
  const fix = (a, b) => { a = a - b * Math.floor(a / b); return a < 0 ? a + b : a; };

  function julian(y, m, d) {
    if (m <= 2) { y -= 1; m += 12; }
    const A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
  }
  function sunPos(jd) {
    const D = jd - 2451545.0;
    const g = fix(357.529 + 0.98560028 * D, 360);
    const q = fix(280.459 + 0.98564736 * D, 360);
    const L = fix(q + 1.915 * sin(g) + 0.020 * sin(2 * g), 360);
    const e = 23.439 - 0.00000036 * D;
    const RA = fix(atan2(cos(e) * sin(L), cos(L)) / 15, 24);
    return { decl: asin(sin(e) * sin(L)), eqt: q / 15 - RA };
  }

  /* أجزاء التاريخ المحلي في منطقة زمنية معيّنة */
  function zonedParts(date, tz) {
    const f = new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h23' });
    const o = {};
    f.formatToParts(date).forEach(p => { if (p.type !== 'literal') o[p.type] = +p.value; });
    return o;
  }
  function dayKey(date, tz) { const p = zonedParts(date, tz); return p.year + '-' + String(p.month).padStart(2, '0') + '-' + String(p.day).padStart(2, '0'); }
  function tzOffsetMin(date, tz) {
    const p = zonedParts(date, tz);
    const asUTC = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
    return Math.round((asUTC - Math.floor(date.getTime() / 1000) * 1000) / 60000);
  }
  function isRamadan(date, tz) {
    try {
      const f = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { timeZone: tz, month: 'numeric' });
      const p = f.formatToParts(date).find(x => x.type === 'month');
      return p && parseInt(p.value, 10) === 9;
    } catch (e) { return false; }
  }

  /* يحسب المواقيت ليوم (y,m,d) المحلي. يعيد كائنات Date (UTC) */
  function compute(y, m, d, opt) {
    const lat = opt.lat, lon = opt.lon;
    const method = opt.method;
    const asrFactor = opt.asr === 'hanafi' ? 2 : 1;
    const jd = julian(y, m, d) - lon / (15 * 24);
    const elevAngle = 0.833;

    const midDay = t => fix(12 - sunPos(jd + t).eqt, 24);
    const angleTime = (angle, t, ccw) => {
      const sp = sunPos(jd + t);
      const noon = fix(12 - sp.eqt, 24);
      const T = acos((-sin(angle) - sin(sp.decl) * sin(lat)) / (cos(sp.decl) * cos(lat))) / 15;
      return noon + (ccw ? -T : T);
    };
    const asrTime = (factor, t) => {
      const decl = sunPos(jd + t).decl;
      return angleTime(-acot(factor + tan(Math.abs(lat - decl))), t);
    };

    let t = { fajr: 5, sunrise: 6, dhuhr: 12, asr: 13, sunset: 18, maghrib: 18, isha: 18 };
    for (let i = 0; i < 2; i++) {
      const p = {}; for (const k in t) p[k] = t[k] / 24;
      t = {
        fajr: angleTime(method.fajr, p.fajr, true),
        sunrise: angleTime(elevAngle, p.sunrise, true),
        dhuhr: midDay(p.dhuhr),
        asr: asrTime(asrFactor, p.asr),
        sunset: angleTime(elevAngle, p.sunset),
        maghrib: angleTime(method.maghrib || elevAngle, p.maghrib),
        isha: typeof method.isha === 'number' ? angleTime(method.isha, p.isha) : NaN
      };
    }
    // العشاء بالدقائق بعد المغرب (أم القرى: ٩٠ دقيقة، و١٢٠ في رمضان)
    if (typeof method.isha !== 'number') {
      let mins = method.isha.min;
      if (method.ramadanIsha && opt.ramadan) mins = method.ramadanIsha;
      t.isha = t.maghrib + mins / 60;
    }
    // تعديل خطوط العرض العليا (طريقة الزاوية)
    const night = fix(t.sunrise - t.sunset, 24);
    const portion = (angle) => {
      const rule = opt.highLat || 'angle';
      if (rule === 'middle') return night / 2;
      if (rule === 'seventh') return night / 7;
      return (angle / 60) * night;
    };
    const fp = portion(method.fajr);
    if (isNaN(t.fajr) || fix(t.sunrise - t.fajr, 24) > fp) t.fajr = t.sunrise - fp;
    if (typeof method.isha === 'number') {
      const ip = portion(method.isha);
      if (isNaN(t.isha) || fix(t.isha - t.sunset, 24) > ip) t.isha = t.sunset + ip;
    }
    if (method.maghrib) {
      const mp = portion(method.maghrib);
      if (isNaN(t.maghrib) || fix(t.maghrib - t.sunset, 24) > mp) t.maghrib = t.sunset + mp;
    }

    const base = Date.UTC(y, m - 1, d);
    const adj = opt.adj || {};
    const out = {};
    ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'].forEach(k => {
      const utcH = t[k] - lon / 15;
      const tune = (method.tune && method.tune[k]) || 0;
      let ms = base + utcH * 3600000 + ((adj[k] || 0) + tune) * 60000;
      ms = Math.round(ms / 60000) * 60000; // تقريب لأقرب دقيقة
      out[k] = new Date(ms);
    });
    return out;
  }

  /* المواقيت لليوم المحلي الذي يحوي اللحظة "date" في المنطقة الزمنية tz */
  function forDate(date, loc, opts) {
    const p = zonedParts(date, loc.tz);
    return compute(p.year, p.month, p.day, {
      lat: loc.lat, lon: loc.lon, method: opts.method, asr: opts.asr, highLat: opts.highLat,
      adj: opts.adj, ramadan: isRamadan(date, loc.tz)
    });
  }

  /* ---- Aladhan API ---- */
  const API = 'https://api.aladhan.com/v1/calendar/';
  const ISO_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?([+-]\d{2}:\d{2}|Z)$/;
  const KEYS = { fajr: 'Fajr', sunrise: 'Sunrise', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha' };

  function apiUrl(y, m, loc, opts, methodId) {
    const q = new URLSearchParams({
      latitude: loc.lat.toFixed(3), longitude: loc.lon.toFixed(3), method: String(methodId),
      school: opts.asr === 'hanafi' ? '1' : '0', latitudeAdjustmentMethod: '3', iso8601: 'true'
    });
    return API + y + '/' + m + '?' + q.toString();
  }
  /* يتحقق من الاستجابة بصرامة، ويعيد {'YYYY-MM-DD': {fajr: ms, ...}} أو يرمي خطأ */
  function parseCalendar(json) {
    if (!json || json.code !== 200 || !Array.isArray(json.data) || json.data.length < 28 || json.data.length > 31) throw new Error('bad-response');
    const days = {};
    json.data.forEach(day => {
      const g = day && day.date && day.date.gregorian;
      const tm = day && day.timings;
      if (!g || !tm || typeof g.date !== 'string' || !/^\d{2}-\d{2}-\d{4}$/.test(g.date)) throw new Error('bad-day');
      const [dd, mm, yy] = g.date.split('-');
      const rec = {};
      let prev = 0;
      for (const k of ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha']) {
        const v = tm[KEYS[k]];
        if (typeof v !== 'string') throw new Error('bad-time');
        const s = v.trim().split(' ')[0];
        if (!ISO_RE.test(s)) throw new Error('bad-time');
        const ms = Date.parse(s);
        if (!isFinite(ms) || ms <= prev) throw new Error('bad-order');
        prev = ms; rec[k] = ms;
      }
      if (rec.isha - rec.fajr > 22 * 3600000) throw new Error('bad-span');
      days[yy + '-' + mm + '-' + dd] = rec;
    });
    return days;
  }
  async function fetchMonth(y, m, loc, opts, methodId, signal) {
    const res = await fetch(apiUrl(y, m, loc, opts, methodId), { signal, credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store' });
    if (!res.ok) throw new Error('http-' + res.status);
    const len = +(res.headers.get('content-length') || 0);
    if (len > 2e6) throw new Error('too-large');
    const text = await res.text();
    if (text.length > 2e6) throw new Error('too-large');
    return parseCalendar(JSON.parse(text));
  }

  return { compute, forDate, zonedParts, dayKey, tzOffsetMin, isRamadan, fetchMonth, parseCalendar, apiUrl, julian };
})();

/* ---- store.js ---- */
/* الحالة والتخزين المحلي والتحقق الصارم من البيانات والنسخ الاحتياطي */
'use strict';
const MStore = (() => {
  const KEY = 'masbahati.v1';
  const BACKUP_FORMAT = 'masbahati-backup';
  const SCHEMA = 1;
  const HEX = /^#[0-9a-f]{6}$/i;
  const DAY = /^\d{4}-\d{2}-\d{2}$/;
  const ID = /^[a-z0-9_]{1,40}$/;
  const PRAYER_IDS = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];

  const int = (v, min, max, def) => { v = Number(v); return Number.isFinite(v) ? Math.min(max, Math.max(min, Math.round(v))) : def; };
  const num = (v, min, max, def) => { v = Number(v); return Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : def; };
  const bool = (v, def) => typeof v === 'boolean' ? v : def;
  const pick = (v, list, def) => list.includes(v) ? v : def;
  const hex = (v, def) => typeof v === 'string' && HEX.test(v) ? v.toLowerCase() : def;
  const isObj = v => v !== null && typeof v === 'object' && !Array.isArray(v);
  const time = (v, def) => typeof v === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(v) ? v : def;

  /* تنظيف نص الذكر المخصص: إزالة محارف التحكم وتحديد الطول */
  function cleanText(s, max) {
    if (typeof s !== 'string') return '';
    // eslint-disable-next-line no-control-regex
    s = s.replace(/[\u0000-\u0008\u000B-\u001F\u007F‎‏‪-‮⁦-⁩]/g, '').replace(/\s+/g, ' ').trim();
    return s.slice(0, max);
  }

  function defaults() {
    const prayers = {};
    PRAYER_IDS.forEach(p => { prayers[p] = { on: p !== 'sunrise', before: 0, mode: 'sound' }; });
    return {
      schema: SCHEMA,
      dhikr: MData.DHIKR.map(d => ({ id: d.id, text: d.text, builtin: true, count: 0, target: 0 })),
      currentId: 'subhan',
      history: {},
      undo: [],
      goal: 0,
      adhkar: { day: '', m: {}, e: {} },
      settings: {
        theme: 'auto', bg: { type: 'auto', preset: 'velvet', color: '#0d2a24' },
        beads: 33, material: 'amber', beadColor: '', beadSize: 1, threadColor: '#3a2a1c', tasselColor: '#7a1f2b',
        metal: 'gold', counterSize: 'm', counterPos: 'top',
        show: { verse: true, dhikr: true, counter: true, round: true, prayer: true, hint: true },
        sound: true, haptics: true, motion: 'auto', digits: 'arabic', stats: true, fs: 1
      },
      prayer: {
        mode: 'city', countryId: 'sa', regionIdx: 0, cityIdx: 0,
        custom: { name: '', lat: 0, lon: 0, tz: '' },
        method: 'umm_al_qura', asr: 'standard', highLat: 'angle', source: 'auto',
        adj: { fajr: 0, sunrise: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 }
      },
      notify: {
        enabled: false, prayers,
        morning: { on: false, time: '06:30' }, evening: { on: false, time: '16:30' },
        istighfar: { on: false, every: 120 }, volume: 'high'
      },
      seenHint: false
    };
  }

  /* يتحقق من أي حالة (محفوظة أو مستوردة) ويعيد نسخة نظيفة. لا يثق بأي حقل */
  function sanitize(raw) {
    const d = defaults();
    if (!isObj(raw)) return d;
    // الأذكار
    if (Array.isArray(raw.dhikr)) {
      const seen = new Set();
      const list = [];
      raw.dhikr.slice(0, 80).forEach(x => {
        if (!isObj(x) || typeof x.id !== 'string' || !ID.test(x.id) || seen.has(x.id)) return;
        const builtin = MData.DHIKR.find(b => b.id === x.id);
        const text = builtin ? builtin.text : cleanText(x.text, 120);
        if (!text) return;
        seen.add(x.id);
        list.push({ id: x.id, text, builtin: !!builtin, count: int(x.count, 0, 1e9, 0), target: int(x.target, 0, 1e6, 0) });
      });
      MData.DHIKR.forEach(b => { if (!seen.has(b.id)) list.push({ id: b.id, text: b.text, builtin: true, count: 0, target: 0 }); });
      d.dhikr = list;
    }
    if (typeof raw.currentId === 'string' && d.dhikr.some(x => x.id === raw.currentId)) d.currentId = raw.currentId;
    // السجل اليومي
    if (isObj(raw.history)) {
      const ids = new Set(d.dhikr.map(x => x.id));
      Object.keys(raw.history).filter(k => DAY.test(k)).sort().slice(-400).forEach(k => {
        const day = raw.history[k];
        if (!isObj(day)) return;
        const o = {};
        Object.keys(day).forEach(id => { if (ids.has(id)) { const n = int(day[id], 0, 1e7, 0); if (n) o[id] = n; } });
        if (Object.keys(o).length) d.history[k] = o;
      });
    }
    if (Array.isArray(raw.undo)) {
      d.undo = raw.undo.slice(-100).filter(u => isObj(u) && typeof u.id === 'string' && d.dhikr.some(x => x.id === u.id) && typeof u.d === 'string' && DAY.test(u.d)).map(u => ({ id: u.id, d: u.d }));
    }
    d.goal = int(raw.goal, 0, 1e6, 0);
    if (isObj(raw.adhkar) && typeof raw.adhkar.day === 'string' && DAY.test(raw.adhkar.day)) {
      d.adhkar.day = raw.adhkar.day;
      ['m', 'e'].forEach(t => {
        if (isObj(raw.adhkar[t])) MData.ADHKAR.forEach(a => { if (raw.adhkar[t][a.id] !== undefined) d.adhkar[t][a.id] = int(raw.adhkar[t][a.id], 0, a.n, 0); });
      });
    }
    // الإعدادات
    const s = raw.settings, ds = d.settings;
    if (isObj(s)) {
      ds.theme = pick(s.theme, ['auto', 'light', 'dark'], ds.theme);
      if (isObj(s.bg)) {
        ds.bg.type = pick(s.bg.type, ['auto', 'preset', 'color', 'image'], ds.bg.type);
        ds.bg.preset = Object.prototype.hasOwnProperty.call(MData.BACKGROUNDS, s.bg.preset) ? s.bg.preset : ds.bg.preset;
        ds.bg.color = hex(s.bg.color, ds.bg.color);
      }
      ds.beads = pick(s.beads, [33, 99], ds.beads);
      ds.material = Object.prototype.hasOwnProperty.call(MData.MATERIALS, s.material) ? s.material : ds.material;
      ds.beadColor = s.beadColor === '' ? '' : hex(s.beadColor, ds.beadColor);
      ds.beadSize = num(s.beadSize, 0.75, 2, 1);
      ds.threadColor = hex(s.threadColor, ds.threadColor);
      ds.tasselColor = hex(s.tasselColor, ds.tasselColor);
      ds.metal = pick(s.metal, ['gold', 'silver'], ds.metal);
      ds.counterSize = pick(s.counterSize, ['s', 'm', 'l'], ds.counterSize);
      ds.counterPos = pick(s.counterPos, ['top', 'bottom'], ds.counterPos);
      if (isObj(s.show)) Object.keys(ds.show).forEach(k => { ds.show[k] = bool(s.show[k], ds.show[k]); });
      ds.sound = bool(s.sound, ds.sound); ds.haptics = bool(s.haptics, ds.haptics);
      ds.motion = pick(s.motion, ['auto', 'reduce', 'full'], ds.motion);
      ds.digits = pick(s.digits, ['arabic', 'latin'], ds.digits);
      ds.stats = bool(s.stats, ds.stats);
      ds.fs = pick(s.fs, [1, 1.12, 1.25], 1);
    }
    const p = raw.prayer, dp = d.prayer;
    if (isObj(p)) {
      dp.mode = pick(p.mode, ['city', 'custom'], dp.mode);
      const c = MData.COUNTRIES.find(x => x.id === p.countryId);
      if (c) {
        dp.countryId = c.id;
        dp.regionIdx = int(p.regionIdx, 0, c.regions.length - 1, 0);
        dp.cityIdx = int(p.cityIdx, 0, c.regions[dp.regionIdx].cities.length - 1, 0);
      }
      if (isObj(p.custom)) {
        dp.custom.name = cleanText(p.custom.name, 60);
        dp.custom.lat = num(p.custom.lat, -90, 90, 0);
        dp.custom.lon = num(p.custom.lon, -180, 180, 0);
        dp.custom.tz = typeof p.custom.tz === 'string' && /^[A-Za-z_]+(\/[A-Za-z0-9_+-]+){0,2}$/.test(p.custom.tz) && validTz(p.custom.tz) ? p.custom.tz : '';
      }
      if (dp.mode === 'custom' && !dp.custom.tz) dp.mode = 'city';
      dp.method = Object.prototype.hasOwnProperty.call(MData.METHODS, p.method) ? p.method : dp.method;
      dp.asr = pick(p.asr, ['standard', 'hanafi'], dp.asr);
      dp.highLat = pick(p.highLat, ['angle', 'middle', 'seventh'], dp.highLat);
      dp.source = pick(p.source, ['auto', 'local'], dp.source);
      if (isObj(p.adj)) PRAYER_IDS.forEach(k => { dp.adj[k] = int(p.adj[k], -60, 60, 0); });
    }
    const n = raw.notify, dn = d.notify;
    if (isObj(n)) {
      dn.enabled = bool(n.enabled, false);
      if (isObj(n.prayers)) PRAYER_IDS.forEach(k => {
        const x = n.prayers[k];
        if (!isObj(x)) return;
        dn.prayers[k] = { on: bool(x.on, dn.prayers[k].on), before: pick(x.before, [0, 5, 10, 15, 30], 0), mode: pick(x.mode, ['sound', 'vibrate', 'silent'], 'sound') };
      });
      ['morning', 'evening'].forEach(k => { if (isObj(n[k])) dn[k] = { on: bool(n[k].on, false), time: time(n[k].time, dn[k].time) }; });
      dn.volume = pick(n.volume, ['low', 'mid', 'high'], 'high');
      if (isObj(n.istighfar)) dn.istighfar = { on: bool(n.istighfar.on, false), every: pick(n.istighfar.every, [60, 120, 180, 240], 120) };
    }
    d.seenHint = bool(raw.seenHint, false);
    return d;
  }
  function validTz(tz) { try { new Intl.DateTimeFormat('en', { timeZone: tz }); return true; } catch (e) { return false; } }

  /* ---- التخزين ---- */
  let storageOk = true;
  function load() {
    try {
      const s = localStorage.getItem(KEY);
      if (!s) return defaults();
      return sanitize(JSON.parse(s));
    } catch (e) {
      storageOk = false;
      // لا نحذف النسخة التالفة: نحتفظ بها لاستعادتها يدويًا
      try { const s = localStorage.getItem(KEY); if (s) localStorage.setItem(KEY + '.corrupt', s.slice(0, 2e6)); } catch (e2) { /* تجاهل */ }
      return defaults();
    }
  }
  function save(state) {
    try {
      const json = JSON.stringify(state);
      localStorage.setItem(KEY + '.tmp', json);   // كتابة آمنة: نسخة مؤقتة ثم الأصل
      localStorage.setItem(KEY, json);
      localStorage.removeItem(KEY + '.tmp');
      storageOk = true;
      return true;
    } catch (e) { storageOk = false; return false; }
  }
  function getRaw(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function setRaw(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function wipe() { try { Object.keys(localStorage).filter(k => k.startsWith('masbahati')).forEach(k => localStorage.removeItem(k)); } catch (e) { /* تجاهل */ } }

  /* ---- النسخ الاحتياطي مع بصمة SHA-256 ---- */
  function canonical(v) {
    if (Array.isArray(v)) return '[' + v.map(canonical).join(',') + ']';
    if (isObj(v)) return '{' + Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + canonical(v[k])).join(',') + '}';
    return JSON.stringify(v);
  }
  async function sha256(text) {
    if (!(globalThis.crypto && crypto.subtle)) return null;
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  }
  async function makeBackup(state) {
    const data = JSON.parse(JSON.stringify(state));
    const sum = await sha256(canonical(data));
    return JSON.stringify({ format: BACKUP_FORMAT, schema: SCHEMA, created: new Date().toISOString(), sha256: sum, data }, null, 1);
  }
  /* يعيد {ok, state, error} */
  async function readBackup(text) {
    if (typeof text !== 'string' || text.length > 3e6) return { ok: false, error: 'الملف كبير جدًا أو غير صالح.' };
    let obj;
    try { obj = JSON.parse(text); } catch (e) { return { ok: false, error: 'الملف ليس بصيغة JSON صحيحة.' }; }
    if (!isObj(obj) || obj.format !== BACKUP_FORMAT || !isObj(obj.data)) return { ok: false, error: 'هذا ليس ملف نسخة احتياطية لمسبحتي.' };
    if (obj.schema !== SCHEMA) return { ok: false, error: 'إصدار النسخة الاحتياطية غير مدعوم.' };
    if (typeof obj.sha256 === 'string') {
      const sum = await sha256(canonical(obj.data));
      if (sum && sum !== obj.sha256) return { ok: false, error: 'فشل التحقق من سلامة الملف (البصمة لا تطابق). ربما تعرّض للتعديل أو التلف.' };
    } else return { ok: false, error: 'الملف لا يحتوي على بصمة التحقق.' };
    return { ok: true, state: sanitize(obj.data), created: typeof obj.created === 'string' ? obj.created.slice(0, 30) : '' };
  }

  return { KEY, defaults, sanitize, load, save, getRaw, setRaw, wipe, makeBackup, readBackup, cleanText, canonical, isStorageOk: () => storageOk, HEX };
})();

/* ---- beads.js ---- */
/* محرك رسم المسبحة: تظليل فيزيائي مبسّط لكل بكسل (إضاءة، انعكاس بيئي، شفافية، خامات طبيعية)
   + فيزياء نوابض لحركة الحبات والشرابة. لا مكتبات خارجية. */
'use strict';
const MBeads = (() => {
  /* ---------- أدوات رياضية ---------- */
  const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const norm = v => { const l = Math.hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l]; };
  const L = norm([-0.5, -0.72, 0.58]);          // اتجاه الضوء (أعلى اليسار، أمامي)
  const H = norm([L[0], L[1], L[2] + 1]);        // نصف المتجه بين الضوء والناظر
  const BOX = norm([-0.42, -0.62, 0.66]);        // صندوق الإضاءة الناعم المنعكس

  function hexToLin(hex) {
    const n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(c => Math.pow(c / 255, 2.2));
  }
  const toByte = c => Math.round(255 * Math.pow(clamp(c, 0, 1), 1 / 2.2));
  const lum = c => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];

  function hash(i, j, k, s) {
    let h = Math.imul(i, 374761393) ^ Math.imul(j, 668265263) ^ Math.imul(k, 1274126177) ^ Math.imul(s + 1, 2246822519);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  }
  function vnoise(x, y, z, s) {
    const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
    const xf = x - xi, yf = y - yi, zf = z - zi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf);
    const l = (a, b, t) => a + (b - a) * t;
    return l(
      l(l(hash(xi, yi, zi, s), hash(xi + 1, yi, zi, s), u), l(hash(xi, yi + 1, zi, s), hash(xi + 1, yi + 1, zi, s), u), v),
      l(l(hash(xi, yi, zi + 1, s), hash(xi + 1, yi, zi + 1, s), u), l(hash(xi, yi + 1, zi + 1, s), hash(xi + 1, yi + 1, zi + 1, s), u), v), w);
  }
  function fbm(x, y, z, s, oct) {
    let a = 0.5, f = 1, sum = 0, tot = 0;
    for (let i = 0; i < oct; i++) { sum += a * vnoise(x * f, y * f, z * f, s + i * 17); tot += a; f *= 2.03; a *= 0.5; }
    return sum / tot;
  }
  function rng(seed) { let s = (seed * 16807 + 12345) % 2147483647; if (s <= 0) s += 2147483646; return () => (s = s * 16807 % 2147483647) / 2147483647; }

  /* بيئة الاستوديو المنعكسة: سماء فاتحة في الأعلى، أرضية بلون الخلفية، وصندوق ضوء ناعم */
  function env(rx, ry, rz, bg) {
    const up = smooth(-0.1, 0.8, -ry);
    const sky = 0.82;
    const r = bg[0] * 0.55 * (1 - up) + sky * up, g = bg[1] * 0.55 * (1 - up) + sky * up, b = bg[2] * 0.55 * (1 - up) + (sky + 0.04) * up;
    const bd = Math.max(0, rx * BOX[0] + ry * BOX[1] + rz * BOX[2]);
    const box = Math.pow(bd, 26) * 1.5 + Math.pow(bd, 140) * 1.4;
    return [r + box, g + box, b + box];
  }

  /* ---------- الخامات: تعيد [r,g,b,a] خطيًا ---------- */
  const MAT = {
    pearl(N, P, base, ctx) {
      const d = N[0] * L[0] + N[1] * L[1] + N[2] * L[2];
      const diff = Math.max(0, (d + 0.5) / 1.5);
      const n = fbm(P[0] * 3, P[1] * 3, P[2] * 3, ctx.seed, 3);
      const t = 1 - N[2];
      let c = base.map(x => x * (0.2 + 0.9 * diff) * (0.96 + 0.08 * n));
      const ir = Math.sin(7 * (t * 1.3 + n * 0.9 + P[0] * 0.4)) * (0.25 + t) * 0.11;
      c = [c[0] + ir * 0.9, c[1] - ir * 0.25, c[2] - ir * 0.6 + 0.02 * t];
      const ndh = Math.max(0, N[0] * H[0] + N[1] * H[1] + N[2] * H[2]);
      const spec = Math.pow(ndh, 14) * 0.2 + Math.pow(ndh, 110) * 0.95;
      const F = 0.04 + 0.96 * Math.pow(t, 5);
      const R = ctx.R, e = env(R[0], R[1], R[2], ctx.bg);
      return [c[0] * (1 - F * 0.4) + e[0] * F * 0.6 + spec, c[1] * (1 - F * 0.4) + e[1] * F * 0.6 + spec, c[2] * (1 - F * 0.4) + e[2] * F * 0.6 + spec, 1];
    },
    amber(N, P, base, ctx) {
      const n = fbm(P[0] * 1.5 + 3, P[1] * 1.5, P[2] * 1.5, ctx.seed, 4);
      const n2 = fbm(P[0] * 3.2, P[1] * 3.2, P[2] * 3.2, ctx.seed + 5, 3);
      const swirl = smooth(0.5, 0.78, n2) * 0.35;
      let tint = base.map(x => x * (0.78 + 0.45 * n) * (1 + swirl));
      const d = Math.max(0, N[0] * L[0] + N[1] * L[1] + N[2] * L[2]);
      const gx = N[0] - 0.3, gy = N[1] - 0.4;
      const glow = Math.exp(-(gx * gx + gy * gy) / 0.2);
      const edge = 0.5 + 0.5 * N[2];
      const hot = [Math.min(1.4, tint[0] * 1.9 + 0.05), tint[1] * 1.9 + 0.02, tint[2] * 1.6];
      let c = [0, 1, 2].map(i => (tint[i] * (0.1 + 0.35 * d) + hot[i] * glow * 0.85) * edge);
      const ndh = Math.max(0, N[0] * H[0] + N[1] * H[1] + N[2] * H[2]);
      const spec = Math.pow(ndh, 260) * 2.4 + Math.pow(ndh, 36) * 0.14;
      const F = 0.04 + 0.96 * Math.pow(1 - N[2], 5);
      const e = env(ctx.R[0], ctx.R[1], ctx.R[2], ctx.bg);
      return [c[0] + e[0] * F * 0.8 + spec, c[1] + e[1] * F * 0.8 + spec, c[2] + e[2] * F * 0.8 + spec, 1];
    },
    agate(N, P, base, ctx) {
      const n = fbm(P[0] * 2.4, P[1] * 2.4, P[2] * 2.4, ctx.seed, 4);
      const cx = P[0] + (n - 0.5) * 0.9 + ctx.ox, cy = P[1] * 1.5 + (n - 0.5) * 0.6 + ctx.oy;
      const r = Math.sqrt(cx * cx + cy * cy);
      const band = 0.5 + 0.5 * Math.sin(r * 15 + n * 6);
      const milky = Math.pow(band, 6) * 0.4;
      let c = [0, 1, 2].map(i => base[i] * (0.5 + 0.95 * band * 0.75));
      const l = lum(base) + 0.25;
      c = c.map((x, i) => x * (1 - milky) + [0.95, 0.85, 0.78][i] * l * milky);
      const d = Math.max(0, N[0] * L[0] + N[1] * L[1] + N[2] * L[2]);
      const gx = N[0] - 0.3, gy = N[1] - 0.4;
      const glow = Math.exp(-(gx * gx + gy * gy) / 0.22);
      c = c.map(x => x * (0.16 + 0.5 * d) + x * glow * 0.65);
      c = c.map(x => x * (0.6 + 0.4 * N[2]));
      const ndh = Math.max(0, N[0] * H[0] + N[1] * H[1] + N[2] * H[2]);
      const spec = Math.pow(ndh, 200) * 2.2 + Math.pow(ndh, 30) * 0.14;
      const F = 0.04 + 0.96 * Math.pow(1 - N[2], 5);
      const e = env(ctx.R[0], ctx.R[1], ctx.R[2], ctx.bg);
      return [c[0] + e[0] * F * 0.85 + spec, c[1] + e[1] * F * 0.85 + spec, c[2] + e[2] * F * 0.85 + spec, 1];
    },
    wood(N, P, base, ctx) {
      const n = fbm(P[0] * 2.5, P[1] * 2.5, P[2] * 2.5, ctx.seed, 4);
      const r = Math.sqrt(P[0] * P[0] + P[2] * P[2]) * 7 + n * 3.2;
      const line = Math.pow(0.5 + 0.5 * Math.cos(r * Math.PI * 2), 7);
      const fine = fbm(P[0] * 26, P[1] * 3, P[2] * 26, ctx.seed + 3, 2);
      const k = (0.82 + 0.38 * n) * (1 - 0.42 * line) * (0.88 + 0.24 * fine);
      const d = Math.max(0, N[0] * L[0] + N[1] * L[1] + N[2] * L[2]);
      const c = base.map(x => x * k * (0.18 + 0.95 * d));
      const ndh = Math.max(0, N[0] * H[0] + N[1] * H[1] + N[2] * H[2]);
      const spec = Math.pow(ndh, 30) * 0.12 + Math.pow(ndh, 140) * 0.45;
      const F = 0.04 + 0.96 * Math.pow(1 - N[2], 5);
      const e = env(ctx.R[0], ctx.R[1], ctx.R[2], ctx.bg);
      return [c[0] + e[0] * F * 0.35 + spec, c[1] + e[1] * F * 0.35 + spec, c[2] + e[2] * F * 0.35 + spec, 1];
    },
    crystal(N, P, base, ctx) {
      // أوجه مشطوفة: تكميم العمود على حلقات وقطاعات
      const phi = Math.acos(clamp(N[2], -1, 1)), th = Math.atan2(N[1], N[0]) + ctx.rot;
      const rings = 4, ring = Math.min(rings - 1, Math.floor(phi / (Math.PI / 2) * rings));
      const segs = [1, 7, 12, 16][ring];
      const step = Math.PI * 2 / segs;
      const off = ring * 0.5 * step;
      const thc = Math.floor((th - off) / step) * step + step / 2 + off - ctx.rot;
      const phc = ring === 0 ? 0 : (ring + 0.5) * (Math.PI / 2) / rings;
      const Nf = [Math.sin(phc) * Math.cos(thc), Math.sin(phc) * Math.sin(thc), Math.cos(phc)];
      // الانكسار: صورة مقلوبة للبيئة داخل الحبة
      const inner = env(-Nf[0] * 1.1, -Nf[1] * 1.1, Nf[2], ctx.bg);
      const il = lum(inner);
      const hue = 0.08 * Math.sin(thc * 3 + ring);
      let c = [base[0] * (0.2 + 0.95 * il) + hue, base[1] * (0.2 + 0.95 * il), base[2] * (0.2 + 0.95 * il) - hue];
      const ndh = Math.max(0, Nf[0] * H[0] + Nf[1] * H[1] + Nf[2] * H[2]);
      const spec = Math.pow(ndh, 380) * 4 + Math.pow(ndh, 50) * 0.25;
      const Rf = [2 * Nf[2] * Nf[0], 2 * Nf[2] * Nf[1], 2 * Nf[2] * Nf[2] - 1];
      const F = 0.07 + 0.9 * Math.pow(1 - Nf[2], 4);
      const e = env(Rf[0], Rf[1], Rf[2], ctx.bg);
      const gx = N[0] - 0.3, gy = N[1] - 0.42;
      const caustic = Math.exp(-(gx * gx + gy * gy) / 0.06) * 0.5;
      c = c.map((x, i) => x + e[i] * F + spec + caustic * base[i]);
      const a = clamp(0.5 + 0.45 * (1 - N[2]) + spec * 0.4 + caustic, 0, 1);
      return [c[0], c[1], c[2], a];
    },
    turquoise(N, P, base, ctx) {
      const n = fbm(P[0] * 2.2, P[1] * 2.2, P[2] * 2.2, ctx.seed, 4);
      const n3 = fbm(P[0] * 1.3 + 9, P[1] * 1.3, P[2] * 1.3, ctx.seed + 2, 3);
      let c = [base[0] * (0.85 + 0.3 * (n3 - 0.5) * 2), base[1] * (0.86 + 0.32 * (n - 0.5) * 2), base[2] * (0.84 + 0.3 * (n - 0.5) * 2)];
      const v = fbm(P[0] * 3.6 + 11, P[1] * 3.6, P[2] * 3.6, ctx.seed + 7, 4);
      const vein = 1 - smooth(0.008, 0.03, Math.abs(v - 0.5));
      const spot = smooth(0.7, 0.78, fbm(P[0] * 5 + 4, P[1] * 5, P[2] * 5, ctx.seed + 9, 2)) * 0.6;
      const vc = [0.11, 0.075, 0.045];
      c = c.map((x, i) => x * (1 - vein * 0.85) + vc[i] * vein * 0.85);
      c = c.map((x, i) => x * (1 - spot) + vc[i] * 1.6 * spot);
      const d = N[0] * L[0] + N[1] * L[1] + N[2] * L[2];
      const diff = Math.max(0, (d + 0.3) / 1.3);
      c = c.map(x => x * (0.16 + 0.9 * diff));
      const ndh = Math.max(0, N[0] * H[0] + N[1] * H[1] + N[2] * H[2]);
      const spec = Math.pow(ndh, 22) * 0.12 + Math.pow(ndh, 100) * 0.4;
      const F = 0.04 + 0.96 * Math.pow(1 - N[2], 5);
      const e = env(ctx.R[0], ctx.R[1], ctx.R[2], ctx.bg);
      return [c[0] + e[0] * F * 0.5 + spec, c[1] + e[1] * F * 0.5 + spec, c[2] + e[2] * F * 0.5 + spec, 1];
    },
    metal(N, P, base, ctx) {
      const e = env(ctx.R[0], ctx.R[1], ctx.R[2], ctx.bg);
      const el = lum(e);
      const d = Math.max(0, N[0] * L[0] + N[1] * L[1] + N[2] * L[2]);
      const ndh = Math.max(0, N[0] * H[0] + N[1] * H[1] + N[2] * H[2]);
      const spec = Math.pow(ndh, 70) * 1.3 + Math.pow(ndh, 400) * 2.5;
      const groove = 0.85 + 0.15 * Math.cos(P[1] * 40);
      return [0, 1, 2].map(i => (base[i] * (0.15 + 1.25 * el) + base[i] * d * 0.3) * groove + base[i] * spec * 1.2 + spec * 0.25).concat(1);
    }
  };

  /* يرسم مجسّمًا بيضاويًا (كرة، حبة الإمام، فاصل) في لوحة مستقلة.
     ra: نصف القطر العرضي، rb: نصف القطر على المحور المحلي y، ang: زاوية المحور */
  function renderEllipsoid(ra, rb, ang, mat, baseHex, seed, bg) {
    const ext = Math.ceil(Math.max(ra, rb)) + 2;
    const size = ext * 2;
    const cv = makeCanvas(size, size);
    const g = cv.getContext('2d');
    const img = g.createImageData(size, size);
    const data = img.data;
    const base = hexToLin(baseHex);
    const R = rng(seed);
    // دوران عشوائي للنسيج لكل حبة
    const a1 = R() * 6.283, a2 = R() * 6.283, a3 = R() * 6.283;
    const c1 = Math.cos(a1), s1 = Math.sin(a1), c2 = Math.cos(a2), s2 = Math.sin(a2), c3 = Math.cos(a3), s3 = Math.sin(a3);
    const ctx = { seed: seed % 997, bg, R: [0, 0, 0], ox: (R() - 0.5) * 0.8, oy: (R() - 0.5) * 0.8, rot: R() * 6.283 };
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const shade = MAT[mat] || MAT.amber;
    const minR = Math.min(ra, rb);
    for (let py = 0; py < size; py++) {
      for (let px = 0; px < size; px++) {
        const x = px + 0.5 - ext, y = py + 0.5 - ext;
        // إلى الإحداثيات المحلية
        const lx = x * ca + y * sa, ly = -x * sa + y * ca;
        const ex = lx / ra, ey = ly / rb;
        const e2 = ex * ex + ey * ey;
        if (e2 > 1.08) continue;
        const e = Math.sqrt(e2);
        const cover = clamp((1 - e) * minR + 0.5, 0, 1);
        if (cover <= 0) continue;
        const ez = Math.sqrt(Math.max(0, 1 - Math.min(1, e2)));
        // العمودي المحلي ثم إلى الشاشة
        let nlx = ex / ra, nly = ey / rb, nlz = ez / ra;
        const nl = Math.hypot(nlx, nly, nlz); nlx /= nl; nly /= nl; nlz /= nl;
        const nx = nlx * ca - nly * sa, ny = nlx * sa + nly * ca, nz = nlz;
        const N = [nx, ny, nz];
        ctx.R = [2 * nz * nx, 2 * nz * ny, 2 * nz * nz - 1];
        // نقطة على السطح لنسيج ثلاثي الأبعاد
        let P = [ex, ey * (rb / ra), ez];
        let t0 = P[0] * c1 - P[1] * s1, t1 = P[0] * s1 + P[1] * c1; P = [t0, t1, P[2]];
        t0 = P[1] * c2 - P[2] * s2; t1 = P[1] * s2 + P[2] * c2; P = [P[0], t0, t1];
        t0 = P[0] * c3 - P[2] * s3; t1 = P[0] * s3 + P[2] * c3; P = [t0, P[1], t1];
        const col = shade(N, P, base, ctx);
        // انسداد محيطي خفيف عند الحافة
        const ao = 0.72 + 0.28 * smooth(0, 0.35, nz);
        const i = (py * size + px) * 4;
        data[i] = toByte(col[0] * ao); data[i + 1] = toByte(col[1] * ao); data[i + 2] = toByte(col[2] * ao);
        data[i + 3] = Math.round(255 * clamp(col[3] * cover, 0, 1));
      }
    }
    g.putImageData(img, 0, 0);
    return { cv, ext };
  }
  function makeCanvas(w, h) {
    if (typeof OffscreenCanvas !== 'undefined') { try { return new OffscreenCanvas(w, h); } catch (e) { /* fallback */ } }
    const c = document.createElement('canvas'); c.width = w; c.height = h; return c;
  }
  function shadowSprite(rx, ry, alpha) {
    const w = Math.ceil(rx * 2.6), h = Math.ceil(ry * 2.6);
    const cv = makeCanvas(w * 2, h * 2);
    const g = cv.getContext('2d');
    g.translate(w, h); g.scale(rx / ry, 1);
    const gr = g.createRadialGradient(0, 0, 0, 0, 0, ry * 1.25);
    gr.addColorStop(0, 'rgba(0,0,0,' + alpha + ')');
    gr.addColorStop(0.45, 'rgba(0,0,0,' + alpha * 0.55 + ')');
    gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(0, 0, ry * 1.25, 0, 6.2832); g.fill();
    return { cv, w, h };
  }

  /* ---------- هندسة الخيط: قطرة دمعية بنقطة التقاء سفلية ---------- */
  function buildPath(a, b) {
    const pts = [];
    const n = 700;
    for (let i = 0; i <= n; i++) {
      const u = (i / n) * 2 * Math.PI;   // 0 → π للجانب الأيسر ثم π → 2π للأيمن
      const side = u <= Math.PI ? -1 : 1;
      const v = u <= Math.PI ? u : 2 * Math.PI - u;
      const x = side * a * Math.sin(v) * Math.pow(Math.sin(v / 2), 0.85) * (1 + 0.06 * Math.sin(v));
      const y = -b * (1 - Math.cos(v));
      pts.push([x, y]);
    }
    const cum = [0];
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    return { pts, cum, len: cum[cum.length - 1] };
  }
  function pathAt(path, s, sc, ox, oy) {
    const { pts, cum } = path;
    s = clamp(s / sc, 0, path.len);
    let lo = 0, hi = cum.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (cum[m] < s) lo = m; else hi = m; }
    const t = (s - cum[lo]) / ((cum[hi] - cum[lo]) || 1);
    const x = pts[lo][0] + (pts[hi][0] - pts[lo][0]) * t, y = pts[lo][1] + (pts[hi][1] - pts[lo][1]) * t;
    const dx = pts[hi][0] - pts[lo][0], dy = pts[hi][1] - pts[lo][1], dl = Math.hypot(dx, dy) || 1;
    return { x: ox + x * sc, y: oy + y * sc, tx: dx / dl, ty: dy / dl };
  }

  /* ---------- المشهد ---------- */
  class Scene {
    constructor(canvas, hooks) {
      this.c = canvas; this.g = canvas.getContext('2d', { alpha: true });
      this.hooks = hooks; this.cfg = null; this.count = 0;
      this.el = []; this.sprites = []; this.raf = 0; this.drag = null; this.visible = true;
      this.tassel = { a: 0, v: 0 }; this.lastCommit = 0; this.reserve = { top: 0, bottom: 0 };
      this.loop = this.loop.bind(this);
      this.bindPointer();
    }
    configure(cfg) { this.cfg = Object.assign({}, cfg); this.resize(true); }
    setReserve(top, bottom) { this.reserve = { top, bottom }; this.resize(true); }
    resize(force) {
      const r = this.c.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      const W = Math.max(1, Math.round(r.width)), Hh = Math.max(1, Math.round(r.height));
      if (!force && this.W === W && this.H === Hh && this.dpr === dpr) return;
      this.W = W; this.H = Hh; this.dpr = dpr;
      this.c.width = Math.round(W * dpr); this.c.height = Math.round(Hh * dpr);
      if (this.cfg) { this.layout(); this.buildSprites(); this.snap(); this.frame(); }
    }
    layout() {
      const cfg = this.cfg, N = cfg.beads;
      const seps = N === 99 ? 2 : 0;
      const A = 1, B = 1.22;
      const path = buildPath(A, B);
      // عرض الشكل الأقصى
      let maxX = 0; path.pts.forEach(p => { maxX = Math.max(maxX, Math.abs(p[0])); });
      const top = this.reserve.top + 8, bottom = this.H - this.reserve.bottom - 6;
      const availH = Math.max(120, bottom - top), availW = this.W - 28;
      const gapU = 1.75, sepU = 0.5, endU = 0.6;
      const E = N + seps * sepU + gapU + 2 * endU;
      // الحجم: ما دون ١ يصغّر المسبحة داخل الشاشة، وما فوقه يقرّبها (تكبير حقيقي مع كاميرا تتبع موضع التسبيح)
      const bs = cfg.beadSize || 1;
      this.z = Math.max(1, bs);
      let d = (N === 33 ? 34 : 16);
      let fitScale = Math.min(1, bs);
      let sc, head, tasselLen, shapeH, total, width;
      for (let it = 0; it < 6; it++) {
        sc = d * E / path.len;
        head = N === 33 ? d * 1.05 : Math.max(d * 1.5, 20);
        tasselLen = head * 3.4;
        shapeH = sc * 2 * B;
        total = shapeH + d * 0.5 + head * 2.75 + tasselLen;
        width = sc * 2 * maxX + d;
        const f = Math.min(availH / total, availW / width, 1);
        if (f >= 0.999) break;
        d *= f * 0.995;
      }
      if (bs < 1) { /* التصغير نسبةً للحجم الملائم للشاشة */ }
      if (bs < 1) { d *= bs; sc = d * E / path.len; head = N === 33 ? d * 1.05 : Math.max(d * 1.5, 20 * bs); tasselLen = head * 3.4; shapeH = sc * 2 * B; total = shapeH + d * 0.5 + head * 2.75 + tasselLen; }
      this.d = d; this.head = head; this.tasselLen = tasselLen; this.sc = sc; this.path = path;
      this.G = gapU * d; this.endS = endU * d;
      this.ox = this.W / 2;
      const freeY = Math.max(0, availH - total);
      this.oy = top + d * 0.5 + shapeH + freeY * 0.42;   // نقطة الالتقاء
      // العناصر
      this.el = [];
      let cum = 0, beadIdx = 0;
      for (let i = 0; i < N; i++) {
        this.el.push({ type: 'bead', bead: beadIdx++, len: d, cum, o: this.G, v: 0, t: this.G });
        cum += d;
        if (N === 99 && (i === 32 || i === 65)) { this.el.push({ type: 'sep', len: d * sepU, cum, o: this.G, v: 0, t: this.G }); cum += d * sepU; }
      }
      this.totalS = path.len * sc;
      this.vc = { x: this.W / 2, y: (top + bottom) / 2 };
      this.px = this.dpr * this.z;
      this.cam = this.camTarget(); this.camV = { x: 0, y: 0 };
    }
    /* الكاميرا: عند التكبير تتجه نحو الفجوة التي يُسبَّح عندها */
    camTarget() {
      if (!this.vc || this.z <= 1) return this.vc ? { x: this.vc.x, y: this.vc.y } : { x: 0, y: 0 };
      const gp = this.gapPoint(); if (!gp) return { x: this.vc.x, y: this.vc.y };
      const t = Math.min(1, (this.z - 1) / 0.5);
      return { x: this.vc.x + (gp.x - this.vc.x) * t * 0.85, y: this.vc.y + (gp.y - this.vc.y) * t * 0.85 };
    }
    buildSprites() {
      const cfg = this.cfg, dpr = this.px;
      const bg = hexToLin(cfg.bgColor || '#20302a');
      const r = this.d * dpr / 2 * 0.985;
      const variants = cfg.material === 'crystal' ? 6 : 10;
      this.sprites = [];
      for (let i = 0; i < variants; i++) this.sprites.push(renderEllipsoid(r, r, 0, cfg.material, cfg.color, 101 + i * 37, bg));
      const hd = this.head * dpr;
      const metalHex = cfg.metal === 'silver' ? '#d9dde2' : '#d8b25a';
      this.imam = renderEllipsoid(hd * 0.4, hd * 0.92, 0, cfg.material, cfg.color, 7, bg);
      this.capTop = renderEllipsoid(hd * 0.36, hd * 0.17, 0, 'metal', metalHex, 3, bg);
      this.capBot = renderEllipsoid(hd * 0.3, hd * 0.2, 0, 'metal', metalHex, 5, bg);
      this.sepSprites = {};
      this.sepArgs = { ra: this.d * dpr * 0.58, rb: this.d * dpr * 0.24, material: cfg.metal === 'silver' ? 'metal' : 'metal', hex: metalHex, bg };
      this.shadow = shadowSprite(this.d * dpr * 0.52, this.d * dpr * 0.52, 0.42);
      this.imamShadow = shadowSprite(hd * 0.45, hd * 1.0, 0.38);
    }
    sepSprite(angle) {
      const k = Math.round(((angle % Math.PI) + Math.PI) % Math.PI / (Math.PI / 24));
      if (!this.sepSprites[k]) {
        const a = this.sepArgs;
        this.sepSprites[k] = renderEllipsoid(a.ra, a.rb, k * Math.PI / 24 - Math.PI / 2, a.material, a.hex, 11, a.bg);
      }
      return this.sepSprites[k];
    }
    beadsPerRound() { return this.cfg ? this.cfg.beads : 33; }
    /* عدد الحبات المعدودة في الدورة الحالية */
    kOf(count) { return count % this.cfg.beads; }
    /* فهرس العنصر الذي يمثل الحبة رقم k */
    elIndexOfBead(k) { return this.el.findIndex(e => e.type === 'bead' && e.bead === k); }
    targetsFor(k) {
      const ki = k === 0 ? 0 : this.elIndexOfBead(k - 1) + 1;
      // الفاصل يتبع الحبة التي قبله
      this.el.forEach((e, i) => { e.t = i < ki ? 0 : this.G; });
      if (k > 0) { const sepAfter = this.el[ki]; if (sepAfter && sepAfter.type === 'sep') sepAfter.t = 0; }
    }
    snap() { this.targetsFor(this.kOf(this.count)); this.el.forEach(e => { e.o = e.t; e.v = 0; }); if (this.vc) { this.cam = this.camTarget(); this.camV = { x: 0, y: 0 }; } }
    setCount(count, how) {
      const prev = this.count; this.count = count;
      if (!this.cfg || !this.el.length) return;
      const k = this.kOf(count);
      this.targetsFor(k);
      if (this.reduced() || how === 'snap') { this.el.forEach(e => { e.o = e.t; e.v = 0; }); this.frame(); return; }
      if (count === prev + 1 && k !== 0) {
        // ارتداد خفيف للحبة المجاورة ونبضة للشرابة
        const i = this.elIndexOfBead(k - 1);
        const back = this.el[i - 1]; if (back) back.v -= this.d * 9;
        const fwd = this.el[i + 1]; if (fwd && fwd.type === 'bead') fwd.v -= this.d * 5;
        this.tassel.v += (Math.random() < 0.5 ? -1 : 1) * 0.55;
      } else if (count === prev + 1 && k === 0) {
        this.tassel.v += 1.1;
      }
      this.kick();
    }
    reduced() { return this.cfg && this.cfg.reduceMotion; }
    kick() { if (!this.raf && this.visible) { this.lastT = performance.now(); this.raf = requestAnimationFrame(this.loop); } }
    setVisible(v) { this.visible = v; if (!v && this.raf) { cancelAnimationFrame(this.raf); this.raf = 0; } else if (v) this.frame(); }
    loop(now) {
      this.raf = 0;
      const dt = Math.min(0.033, (now - this.lastT) / 1000 || 0.016); this.lastT = now;
      let active = false;
      const K = 260, C = 24;
      this.el.forEach((e, i) => {
        if (this.drag && this.drag.el === i) return;
        const a = -K * (e.o - e.t) - C * e.v;
        e.v += a * dt; e.o += e.v * dt;
        // منع التداخل: الحبة لا تتجاوز موضع جارتها
        if (Math.abs(e.o - e.t) > 0.05 || Math.abs(e.v) > 0.5) active = true; else { e.o = e.t; e.v = 0; }
      });
      const ts = this.tassel;
      const ta = -30 * ts.a - 3.2 * ts.v;
      ts.v += ta * dt; ts.a += ts.v * dt;
      if (Math.abs(ts.a) > 0.002 || Math.abs(ts.v) > 0.002) active = true; else { ts.a = 0; ts.v = 0; }
      if (this.z > 1 && this.cam) {
        const tg = this.camTarget(), cv = this.camV;
        if (this.reduced()) { this.cam = tg; } else {
          cv.x += (-40 * (this.cam.x - tg.x) - 12 * cv.x) * dt; cv.y += (-40 * (this.cam.y - tg.y) - 12 * cv.y) * dt;
          this.cam.x += cv.x * dt; this.cam.y += cv.y * dt;
          if (Math.hypot(this.cam.x - tg.x, this.cam.y - tg.y) > 0.3 || Math.hypot(cv.x, cv.y) > 0.3) active = true;
        }
      }
      if (this.drag) active = true;
      this.frame();
      if (active && this.visible) this.raf = requestAnimationFrame(this.loop);
    }
    posOf(i) {
      const e = this.el[i];
      return this.endS + e.cum + e.len / 2 + e.o;
    }
    gapPoint() {
      const k = this.kOf(this.count);
      const i = this.elIndexOfBead(k);
      if (i < 0) return null;
      const s = this.endS + this.el[i].cum + this.G / 2;
      return pathAt(this.path, s, this.sc, this.ox, this.oy);
    }

    /* ---------- الرسم ---------- */
    frame() {
      if (!this.cfg || !this.el.length) return;
      const g = this.g;
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, this.c.width, this.c.height);
      g.save();
      if (this.z > 1) {
        // عند التكبير: لا تُرسم الحبات فوق العداد أو الشريط السفلي
        const t = this.reserve.top * this.dpr, b = (this.H - this.reserve.bottom) * this.dpr;
        g.beginPath(); g.rect(0, t, this.c.width, Math.max(0, b - t)); g.clip();
      }
      this.frameInner();
      g.restore();
    }
    frameInner() {
      if (!this.cfg || !this.el.length) return;
      const g = this.g, dpr = this.px, cfg = this.cfg;
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, this.c.width, this.c.height);
      { const sd = this.dpr, z = this.z, c = this.cam || this.vc;
        g.setTransform(sd * z, 0, 0, sd * z, sd * (this.vc.x - z * c.x), sd * (this.vc.y - z * c.y)); }
      const pos = this.el.map((e, i) => pathAt(this.path, this.posOf(i), this.sc, this.ox, this.oy));
      const d = this.d, sx = d * 0.12, sy = d * 0.24;
      const hd = this.head, jx = this.ox, jy = this.oy;
      const capTopY = jy + hd * 0.1, imamY = capTopY + hd * 0.17 + hd * 0.9, capBotY = imamY + hd * 0.92 + hd * 0.12;
      const knotY = capBotY + hd * 0.2;

      // الظلال
      g.globalCompositeOperation = 'source-over';
      const sh = this.shadow;
      pos.forEach((p, i) => {
        const s = this.el[i].type === 'sep' ? 0.6 : 1;
        g.drawImage(sh.cv, p.x + sx - sh.w / dpr * s, p.y + sy - sh.h / dpr * s, sh.cv.width / dpr * s, sh.cv.height / dpr * s);
      });
      const ish = this.imamShadow;
      g.drawImage(ish.cv, jx + sx * 1.4 - ish.w / dpr, imamY + sy * 1.4 - ish.h / dpr, ish.cv.width / dpr, ish.cv.height / dpr);
      this.drawTassel(g, jx, knotY, true);

      // الخيط
      this.drawString(g, pos, jx, capTopY);

      // الحبات
      const sp = this.sprites;
      pos.forEach((p, i) => {
        const e = this.el[i];
        let s;
        if (e.type === 'sep') s = this.sepSprite(Math.atan2(p.ty, p.tx));
        else s = sp[(e.bead * 7 + 3) % sp.length];
        g.drawImage(s.cv, p.x - s.ext / dpr, p.y - s.ext / dpr, s.cv.width / dpr, s.cv.height / dpr);
      });

      // الإمام والقبعات المعدنية
      const draw = (s, x, y) => g.drawImage(s.cv, x - s.ext / dpr, y - s.ext / dpr, s.cv.width / dpr, s.cv.height / dpr);
      draw(this.imam, jx, imamY);
      draw(this.capTop, jx, capTopY);
      draw(this.capBot, jx, capBotY);
      this.drawTassel(g, jx, knotY, false);

      // تلميح اتجاه السحب
      if (cfg.showHint && !this.drag) {
        const gp = this.gapPoint();
        if (gp) {
          const dx = -gp.tx, dy = -gp.ty;
          g.save();
          g.strokeStyle = cfg.hintColor || 'rgba(255,236,190,.55)';
          g.lineWidth = Math.max(1.2, d * 0.07); g.lineCap = 'round'; g.lineJoin = 'round';
          const nx = -dy, ny = dx, a = d * 0.22;
          [-0.25, 0.25].forEach(o => {
            const cx = gp.x + dx * d * o * 1.3, cy = gp.y + dy * d * o * 1.3;
            g.beginPath(); g.moveTo(cx - dx * a + nx * a, cy - dy * a + ny * a); g.lineTo(cx, cy); g.lineTo(cx - dx * a - nx * a, cy - dy * a - ny * a); g.stroke();
          });
          g.restore();
        }
      }
    }
    drawString(g, pos, jx, jy) {
      const cfg = this.cfg, d = this.d;
      const w = Math.max(1.1, d * 0.11);
      const stroke = (style, width, dash, off) => {
        g.save();
        g.strokeStyle = style; g.lineWidth = width; g.lineCap = 'round'; g.lineJoin = 'round';
        if (dash) { g.setLineDash(dash); g.lineDashOffset = off || 0; }
        g.beginPath();
        g.moveTo(jx - w * 0.6, jy);
        const first = pathAt(this.path, this.endS * 0.15, this.sc, this.ox, this.oy);
        g.quadraticCurveTo(first.x, first.y, pos[0].x, pos[0].y);
        for (let i = 1; i < pos.length; i++) g.lineTo(pos[i].x, pos[i].y);
        const last = pathAt(this.path, this.totalS - this.endS * 0.15, this.sc, this.ox, this.oy);
        g.quadraticCurveTo(last.x, last.y, jx + w * 0.6, jy);
        g.stroke(); g.restore();
      };
      // ظل الخيط
      g.save(); g.translate(d * 0.06, d * 0.12); stroke('rgba(0,0,0,.28)', w * 1.3); g.restore();
      stroke(cfg.threadColor, w);
      stroke('rgba(255,255,255,.22)', w * 0.45, [w * 0.9, w * 1.1], 0);
      stroke('rgba(0,0,0,.25)', w * 0.35, [w * 0.9, w * 1.1], w);
    }
    /* الشرابة تُرسم مرة واحدة في لوحة مخبأة، وتتمايل بتحويل إمالة رخيص بدل إعادة رسم الخيوط */
    drawTassel(g, x, y, shadowOnly) {
      const hd = this.head, len = this.tasselLen, dpr = this.px;
      const key = [hd, len, dpr, this.cfg.tasselColor, this.d].join('|');
      if (this._tKey !== key) {
        this._tKey = key;
        const W = Math.ceil(hd * 3.2), Hh = Math.ceil(hd * 1.2 + len * 1.1 + this.d);
        const mk = () => { const c = makeCanvas(Math.ceil(W * dpr), Math.ceil(Hh * dpr)); const cg = c.getContext('2d'); cg.scale(dpr, dpr); return [c, cg]; };
        const [c1, g1] = mk(); this.paintTassel(g1, W / 2, 0, true, 0); this._tShadow = c1;
        const [c2, g2] = mk(); this.paintTassel(g2, W / 2, 0, false, 0); this._tBody = c2;
        this._tW = W; this._tH = Hh;
      }
      const img = shadowOnly ? this._tShadow : this._tBody;
      g.save();
      g.translate(x, y);
      if (this.tassel.a) g.transform(1, 0, this.tassel.a * 0.6, 1, 0, 0);
      g.drawImage(img, -this._tW / 2, 0, this._tW, this._tH);
      g.restore();
    }
    paintTassel(g, x, y, shadowOnly, sway) {
      const cfg = this.cfg, hd = this.head, len = this.tasselLen;
      const n = 80, spread = hd * 1.75, kw = hd * 0.56, kh = hd * 0.62;
      const R = rng(41);
      const base = hexToLin(cfg.tasselColor);
      const col = (k) => 'rgb(' + base.map(c => toByte(c * k)).join(',') + ')';
      if (shadowOnly) {
        g.save();
        g.fillStyle = 'rgba(0,0,0,.22)';
        g.beginPath();
        const ox = this.d * 0.18, oy = this.d * 0.3;
        g.moveTo(x - kw * 0.5 + ox, y + oy);
        g.lineTo(x + kw * 0.5 + ox, y + oy);
        g.lineTo(x + spread * 0.55 + sway * len * 0.6 + ox, y + kh + len + oy);
        g.lineTo(x - spread * 0.55 + sway * len * 0.6 + ox, y + kh + len + oy);
        g.closePath();
        g.filter = 'blur(' + Math.max(2, hd * 0.12) + 'px)';
        g.fill(); g.restore();
        return;
      }
      const top = y + kh * 0.8;
      // الخيوط من الخلف إلى الأمام
      const threads = [];
      for (let i = 0; i < n; i++) {
        const u = (i + R() * 0.8) / n - 0.5;
        threads.push({ u, l: len * (0.88 + R() * 0.14), k: 0.55 + R() * 0.6, ph: R() * 6.28, depth: R() });
      }
      threads.sort((a, b) => a.depth - b.depth);
      g.save();
      g.lineCap = 'round';
      threads.forEach(t => {
        const sx = x + t.u * kw * 0.85, sy = top;
        const ex = x + t.u * spread + sway * t.l * 0.65 + Math.sin(t.ph) * hd * 0.04, ey = top + t.l;
        const cx = x + t.u * spread * 0.55 + sway * t.l * 0.2, cy = top + t.l * 0.45;
        const light = 1 - 0.35 * (t.u + 0.5) + 0.15 * t.depth;
        g.strokeStyle = col(t.k * light * (0.55 + 0.45 * t.depth));
        g.lineWidth = Math.max(0.8, hd * 0.035) * (0.8 + t.depth * 0.5);
        g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(cx, cy, ex, ey); g.stroke();
      });
      // لمعان الخيوط الحريرية
      g.globalAlpha = 0.35;
      g.strokeStyle = 'rgba(255,255,255,.5)';
      g.lineWidth = Math.max(0.5, hd * 0.015);
      for (let i = 0; i < 9; i++) {
        const u = -0.4 + i * 0.07 + R() * 0.03;
        g.beginPath(); g.moveTo(x + u * kw * 0.8, top + 2);
        g.quadraticCurveTo(x + u * spread * 0.5 + sway * len * 0.1, top + len * 0.3, x + u * spread * 0.62 + sway * len * 0.25, top + len * 0.45);
        g.stroke();
      }
      g.restore();
      // العقدة الملفوفة
      g.save();
      const kg = g.createLinearGradient(x - kw / 2, 0, x + kw / 2, 0);
      kg.addColorStop(0, col(1.25)); kg.addColorStop(0.35, col(1.05)); kg.addColorStop(0.8, col(0.55)); kg.addColorStop(1, col(0.4));
      g.fillStyle = kg;
      g.beginPath();
      g.moveTo(x - kw * 0.32, y); g.lineTo(x + kw * 0.32, y);
      g.quadraticCurveTo(x + kw * 0.55, y + kh * 0.5, x + kw * 0.5, y + kh);
      g.lineTo(x - kw * 0.5, y + kh);
      g.quadraticCurveTo(x - kw * 0.55, y + kh * 0.5, x - kw * 0.32, y);
      g.fill();
      g.strokeStyle = 'rgba(0,0,0,.22)'; g.lineWidth = Math.max(0.6, hd * 0.02);
      for (let i = 1; i < 6; i++) { const yy = y + kh * i / 6; const ww = kw * (0.33 + 0.17 * i / 6); g.beginPath(); g.moveTo(x - ww, yy); g.quadraticCurveTo(x, yy + kh * 0.05, x + ww, yy); g.stroke(); }
      g.restore();
    }

    /* ---------- اللمس والسحب ---------- */
    bindPointer() {
      const c = this.c;
      c.addEventListener('pointerdown', e => this.down(e));
      c.addEventListener('pointermove', e => this.move(e));
      c.addEventListener('pointerup', e => this.up(e, false));
      c.addEventListener('pointercancel', e => this.up(e, true));
      c.addEventListener('lostpointercapture', e => { if (this.drag && this.drag.id === e.pointerId) this.up(e, true); });
    }
    down(e) {
      if (this.drag || !this.cfg || (e.pointerType === 'mouse' && e.button !== 0)) return;
      if (this.hooks.blocked && this.hooks.blocked()) return;
      const k = this.kOf(this.count);
      const gp = this.gapPoint();
      this.drag = {
        id: e.pointerId, x0: e.clientX, y0: e.clientY, t0: performance.now(), moved: 0, consumed: 0, commits: 0,
        el: this.elIndexOfBead(k), dir: gp ? [-gp.tx, -gp.ty] : [0, 1], progress: 0
      };
      try { this.c.setPointerCapture(e.pointerId); } catch (err) { /* تجاهل */ }
      this.hooks.onTouchStart && this.hooks.onTouchStart();
    }
    move(e) {
      const dr = this.drag;
      if (!dr || dr.id !== e.pointerId) return;
      e.preventDefault();
      const dx = e.clientX - dr.x0, dy = e.clientY - dr.y0;
      dr.moved = Math.max(dr.moved, Math.hypot(dx, dy));
      const proj = dx * dr.dir[0] + dy * dr.dir[1];
      const eff = Math.max(proj, dy * 0.95);
      const step = Math.max(this.G * this.z, 26);
      let p = (eff - dr.consumed) / step;
      const now = performance.now();
      if (p >= 1 && now - this.lastCommit > 70) {
        // عبرت الحبة الفجوة بالكامل: تُحتسب مرة واحدة فقط
        dr.consumed += step; dr.commits++; this.lastCommit = now;
        const i = dr.el;
        if (i >= 0) { this.el[i].o = 0; this.el[i].v = 0; }
        dr.el = -1;
        this.hooks.commit('drag');
        const k = this.kOf(this.count);
        dr.el = this.elIndexOfBead(k);
        const gp = this.gapPoint(); if (gp) dr.dir = [-gp.tx, -gp.ty];
        p = (eff - dr.consumed) / step;
      }
      p = clamp(p, 0, 0.98);
      dr.progress = p;
      if (dr.el >= 0 && this.el[dr.el]) {
        const e2 = this.el[dr.el];
        e2.o = this.G * (1 - p); e2.v = 0;
      }
      this.kick();
    }
    up(e, cancel) {
      const dr = this.drag;
      if (!dr || dr.id !== e.pointerId) return;
      this.drag = null;
      const dt = performance.now() - dr.t0;
      if (!cancel && dr.commits === 0 && dr.moved < 10 && dt < 600) {
        this.hooks.commit('tap');
      } else if (!cancel && dr.progress >= 0.45 && performance.now() - this.lastCommit > 70) {
        this.lastCommit = performance.now();
        this.hooks.commit('drag');
      }
      this.kick();
    }
  }

  return { Scene, renderEllipsoid, hexToLin };
})();

/* ---- app.js ---- */
/* مسبحتي الذكية — منطق الواجهة. لا innerHTML لبيانات المستخدم، ولا eval. */
'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const SVGNS = 'http://www.w3.org/2000/svg';
  const AB = (typeof window.MasbahatiAndroid === 'object' && window.MasbahatiAndroid) ? window.MasbahatiAndroid : null;
  const IS_ARTIFACT = !!window.__MASBAHATI_ARTIFACT__;
  const IS_ANDROID_WEB = !AB && /Android/i.test(navigator.userAgent || '');
  const DAY_MS = 86400000;

  /* ---------- أدوات DOM آمنة ---------- */
  function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    if (props) for (const k in props) {
      const v = props[k];
      if (v === undefined || v === null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : String(v));
    }
    kids.flat().forEach(c => { if (c !== null && c !== undefined && c !== false) el.append(c instanceof Node ? c : document.createTextNode(String(c))); });
    return el;
  }
  function icon(id, cls) {
    const s = document.createElementNS(SVGNS, 'svg'); s.setAttribute('class', 'ic' + (cls ? ' ' + cls : '')); s.setAttribute('aria-hidden', 'true');
    const u = document.createElementNS(SVGNS, 'use'); u.setAttribute('href', '#' + id); s.append(u); return s;
  }
  const clear = el => { while (el.firstChild) el.removeChild(el.firstChild); };

  /* ---------- الحالة ---------- */
  let S = MStore.load();
  let saveTimer = 0;
  function scheduleSave() { clearTimeout(saveTimer); saveTimer = setTimeout(saveNow, 350); }
  function saveNow() {
    clearTimeout(saveTimer);
    if (!MStore.save(S) && !saveNow.warned) { saveNow.warned = true; toast('تعذّر الحفظ في ذاكرة الجهاز — قد تكون المساحة ممتلئة أو التصفح خاصًا.'); }
  }
  const cur = () => S.dhikr.find(d => d.id === S.currentId) || S.dhikr[0];
  const pad2 = n => String(n).padStart(2, '0');
  const localKey = (dt) => dt.getFullYear() + '-' + pad2(dt.getMonth() + 1) + '-' + pad2(dt.getDate());
  const todayKey = () => localKey(new Date());

  /* ---------- الأرقام والتنسيق ---------- */
  let NF, locale;
  function setLocale() {
    locale = S.settings.digits === 'arabic' ? 'ar-SA-u-nu-arab' : 'ar-SA-u-nu-latn';
    try { NF = new Intl.NumberFormat(locale); } catch (e) { NF = new Intl.NumberFormat('ar'); }
  }
  const fmt = n => NF.format(n);
  const fmtTime = (date, tz) => new Intl.DateTimeFormat(locale, { timeZone: tz, hour: 'numeric', minute: '2-digit', hour12: true }).format(date);
  function fmtLeft(ms, withSec) {
    ms = Math.max(0, ms);
    const s = Math.floor(ms / 1000), hh = Math.floor(s / 3600), mm = Math.floor(s % 3600 / 60), ss = s % 60;
    const str = withSec ? hh + ':' + pad2(mm) + ':' + pad2(ss) : (hh ? hh + ':' + pad2(mm) : mm + ' د');
    return S.settings.digits === 'arabic' ? str.replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]) : str;
  }

  /* ---------- رسائل وتأكيد ---------- */
  let toastTimer = 0;
  function toast(msg) {
    const t = $('toast'); t.textContent = msg; t.classList.add('on');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), 3200);
  }
  function confirmBox(title, text, yesLabel, danger) {
    return new Promise(res => {
      const d = $('dlgConfirm');
      $('cfTitle').textContent = title; $('cfText').textContent = text; $('cfYes').textContent = yesLabel || 'تأكيد';
      d.classList.toggle('danger', !!danger);
      const done = v => { d.close(); $('cfYes').onclick = $('cfNo').onclick = null; d.onclose = null; res(v); };
      $('cfYes').onclick = () => done(true); $('cfNo').onclick = () => done(false);
      d.onclose = () => res(false);
      d.showModal(); $('cfNo').focus();
    });
  }
  const live = (() => { let t = 0; return msg => { clearTimeout(t); t = setTimeout(() => { $('live').textContent = msg; }, 450); }; })();

  /* ---------- الصوت والاهتزاز ---------- */
  const Audio = (() => {
    let ac = null, noise = null;
    const FREQ = { pearl: 2900, amber: 2300, agate: 3300, wood: 1300, crystal: 5200, turquoise: 2700 };
    function ensure() {
      if (!ac) {
        const C = window.AudioContext || window.webkitAudioContext;
        if (!C) return null;
        try { ac = new C(); } catch (e) { return null; }
        const len = Math.floor(ac.sampleRate * 0.06);
        noise = ac.createBuffer(1, len, ac.sampleRate);
        const ch = noise.getChannelData(0);
        for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
      }
      if (ac.state === 'suspended') ac.resume().catch(() => {});
      return ac;
    }
    function hit(t, f, gain, dur) {
      const src = ac.createBufferSource(); src.buffer = noise;
      const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = 1.6;
      const g = ac.createGain(); g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
      src.connect(bp).connect(g).connect(ac.destination); src.start(t); src.stop(t + dur + 0.01);
    }
    function tone(t, f, gain, dur) {
      const o = ac.createOscillator(); o.type = 'sine'; o.frequency.value = f;
      const g = ac.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + dur + 0.02);
    }
    return {
      unlock: ensure,
      bead(mat) {
        if (!ensure()) return;
        const t = ac.currentTime + 0.005, f = (FREQ[mat] || 2500) * (0.92 + Math.random() * 0.16);
        hit(t, f, 0.32, 0.045);
        hit(t + 0.016 + Math.random() * 0.01, f * 1.12, 0.12, 0.03);
        tone(t, f * 0.5, mat === 'crystal' ? 0.05 : 0.025, mat === 'crystal' ? 0.28 : 0.05);
      },
      chime() {
        if (!ensure()) return;
        const t = ac.currentTime + 0.01;
        tone(t, 659.3, 0.08, 1.4); tone(t + 0.12, 987.8, 0.05, 1.6);
      },
      /* نغمة تنبيه الصلاة: جرس واضح يتكرر ثلاث مرات، بمستوى يختاره المستخدم */
      alert(level) {
        if (!ensure()) return;
        const vol = level === 'low' ? 0.25 : level === 'mid' ? 0.55 : 0.95;
        const comp = ac.createDynamicsCompressor(); comp.threshold.value = -10; comp.ratio.value = 6;
        const out = ac.createGain(); out.gain.value = vol; out.connect(comp).connect(ac.destination);
        const bell = (t, f, g, dur) => {
          [[1, 1], [2.01, 0.35], [3.02, 0.15]].forEach(([m, k]) => {
            const o = ac.createOscillator(); o.type = 'sine'; o.frequency.value = f * m;
            const e = ac.createGain(); e.gain.setValueAtTime(0.0001, t); e.gain.exponentialRampToValueAtTime(g * k, t + 0.01); e.gain.exponentialRampToValueAtTime(0.0001, t + dur);
            o.connect(e).connect(out); o.start(t); o.stop(t + dur + 0.05);
          });
        };
        const t0 = ac.currentTime + 0.02;
        for (let r = 0; r < 3; r++) { const t = t0 + r * 1.3; bell(t, 659.3, 0.6, 1.2); bell(t + 0.18, 830.6, 0.5, 1.2); bell(t + 0.36, 987.8, 0.55, 1.5); }
      }
    };
  })();
  const canVibrate = typeof navigator.vibrate === 'function';
  function feedback(kind) {
    const st = S.settings;
    if (st.sound) { if (kind === 'round' || kind === 'goal') Audio.chime(); else Audio.bead(st.material); }
    if (st.haptics && canVibrate) { try { navigator.vibrate(kind === 'bead' ? 9 : [16, 60, 16]); } catch (e) { /* تجاهل */ } }
  }

  /* ---------- الخلفيات ---------- */
  const texCache = {};
  function hexRgb(hex) { const n = parseInt(hex.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
  function rgbHex(c) { return '#' + c.map(x => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, '0')).join(''); }
  const lumHex = hex => { const c = hexRgb(hex).map(x => Math.pow(x / 255, 2.2)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  function mix(hex, k) { return rgbHex(hexRgb(hex).map(x => k >= 0 ? x + (255 - x) * k : x * (1 + k))); }
  function valueNoise(seed) {
    const p = new Float32Array(256 * 256); let s = seed;
    for (let i = 0; i < p.length; i++) { s = s * 16807 % 2147483647; p[i] = s / 2147483647; }
    return (x, y) => {
      const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
      const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
      const at = (a, b) => p[((b & 255) << 8) | (a & 255)];
      const a = at(xi, yi), b = at(xi + 1, yi), c = at(xi, yi + 1), d = at(xi + 1, yi + 1);
      return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
    };
  }
  function genTexture(kind, base, w, h) {
    const key = kind + base + w + 'x' + h;
    if (texCache[key]) return texCache[key];
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    const g = cv.getContext('2d'); const img = g.createImageData(w, h); const D = img.data;
    const b = hexRgb(base), dark = lumHex(base) < 0.2;
    const n = valueNoise(kind === 'marble' ? 7 : 3);
    const sc = 360 / w;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const X = x * sc, Y = y * sc;
      let r, gg, bb;
      if (kind === 'silk') {
        const hf = (px, py) => Math.sin(px * 0.011 + Math.sin(py * 0.006) * 2.4 + n(px * 0.004, py * 0.004) * 3) * 1.0 + Math.sin((px * 0.6 + py) * 0.0075 + 1.3) * 0.7 + Math.sin((px - py * 0.4) * 0.017) * 0.18;
        const e = 1.5, dx = hf(X + e, Y) - hf(X - e, Y), dy = hf(X, Y + e) - hf(X, Y - e);
        const nx = -dx * 3.2, ny = -dy * 3.2, nl = Math.hypot(nx, ny, 1);
        const lit = (nx * -0.5 + ny * -0.6 + 0.62) / nl;
        const sheen = Math.pow(Math.max(0, lit), 18) * (dark ? 0.45 : 0.35);
        const k = 0.6 + 0.55 * lit;
        r = b[0] * k + 255 * sheen; gg = b[1] * k + 250 * sheen; bb = b[2] * k + 240 * sheen;
      } else {
        const fb = (x, y) => { let t = 0, a = 0.5, f = 1; for (let o = 0; o < 4; o++) { t += a * n(x * f + o * 7.1, y * f + o * 3.3); a *= 0.5; f *= 2.02; } return t / 0.9375; };
        const w1 = fb(X * 0.004, Y * 0.004), w2 = fb(X * 0.004 + 5.2, Y * 0.004 + 1.3);
        const t = fb(X * 0.0032 + 2.6 * w1, Y * 0.0032 + 2.6 * w2);
        const vein = Math.pow(1 - Math.abs(Math.sin(X * 0.005 + Y * 0.0022 + t * 9)), 46) + 0.3 * Math.pow(1 - Math.abs(Math.sin(X * 0.0024 - Y * 0.006 + t * 6 + 2)), 16);
        const k = 0.94 + (w1 - 0.5) * 0.22 + (w2 - 0.5) * 0.1;
        const vc = dark ? [214, 192, 150] : [112, 110, 108];
        const vk = Math.min(1, vein * (dark ? 0.7 : 0.5));
        r = b[0] * k * (1 - vk) + vc[0] * vk; gg = b[1] * k * (1 - vk) + vc[1] * vk; bb = b[2] * k * (1 - vk) + vc[2] * vk;
      }
      const i = (y * w + x) * 4; D[i] = r; D[i + 1] = gg; D[i + 2] = bb; D[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    let url;
    try { url = cv.toDataURL('image/jpeg', 0.9); } catch (e) { url = ''; }
    texCache[key] = url;
    return url;
  }
  function presetCss(id, thumb) {
    const p = MData.BACKGROUNDS[id];
    const b = p.base;
    if (p.kind) {
      const url = genTexture(p.kind, b, thumb ? 60 : 360, thumb ? 80 : 780);
      return { image: url ? 'url("' + url + '")' : 'none', color: b };
    }
    const grads = {
      velvet: 'radial-gradient(120% 75% at 50% 30%, #1f5a4b 0%, #0f3029 52%, #08201b 100%)',
      night: 'radial-gradient(120% 80% at 50% 20%, #2a3555 0%, #151b2e 55%, #0b0f1c 100%)',
      dusk: 'linear-gradient(170deg, #5d3346 0%, #3a2433 45%, #1d1622 100%)',
      sand: 'radial-gradient(120% 80% at 40% 20%, #f6ead2 0%, #e8d8bd 55%, #d6c19d 100%)'
    };
    return { image: grads[id] || 'none', color: b };
  }
  /* صورة الخلفية في IndexedDB */
  const IDB = {
    open() {
      return new Promise((res, rej) => {
        if (!window.indexedDB) return rej(new Error('no-idb'));
        const r = indexedDB.open('masbahati', 1);
        r.onupgradeneeded = () => r.result.createObjectStore('files');
        r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
      });
    },
    async get(k) { const db = await this.open(); return new Promise((res, rej) => { const q = db.transaction('files').objectStore('files').get(k); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); }); },
    async put(k, v) { const db = await this.open(); return new Promise((res, rej) => { const t = db.transaction('files', 'readwrite'); t.objectStore('files').put(v, k); t.oncomplete = () => res(); t.onerror = () => rej(t.error); }); },
    async del(k) { const db = await this.open(); return new Promise(res => { const t = db.transaction('files', 'readwrite'); t.objectStore('files').delete(k); t.oncomplete = () => res(); t.onerror = () => res(); }); }
  };
  let bgImage = null; // {url, avg}
  async function loadBgImage() {
    try {
      const rec = await IDB.get('bg');
      if (rec && rec.blob instanceof Blob && /^#[0-9a-f]{6}$/i.test(rec.avg || '')) {
        if (bgImage && bgImage.url) URL.revokeObjectURL(bgImage.url);
        bgImage = { url: URL.createObjectURL(rec.blob), avg: rec.avg };
      }
    } catch (e) { /* لا IndexedDB */ }
  }
  async function processImage(file) {
    const OK = ['image/jpeg', 'image/png', 'image/webp'];
    if (!file || !OK.includes(file.type)) throw new Error('نوع الملف غير مدعوم. اختر صورة JPG أو PNG أو WebP.');
    if (file.size > 25 * 1024 * 1024) throw new Error('حجم الصورة كبير جدًا (الحد ٢٥ ميغابايت).');
    let bmp;
    if (window.createImageBitmap) bmp = await createImageBitmap(file);
    else bmp = await new Promise((res, rej) => { const u = URL.createObjectURL(file); const im = new Image(); im.onload = () => { URL.revokeObjectURL(u); res(im); }; im.onerror = () => { URL.revokeObjectURL(u); rej(new Error('تعذّرت قراءة الصورة.')); }; im.src = u; });
    const W0 = bmp.width, H0 = bmp.height;
    if (!W0 || !H0 || W0 * H0 > 80e6) throw new Error('أبعاد الصورة غير صالحة.');
    const k = Math.min(1, 1600 / Math.max(W0, H0));
    const cv = document.createElement('canvas'); cv.width = Math.round(W0 * k); cv.height = Math.round(H0 * k);
    const g = cv.getContext('2d'); g.drawImage(bmp, 0, 0, cv.width, cv.height);
    // متوسط اللون لتحديد لون النصوص فوق الصورة
    const s = document.createElement('canvas'); s.width = 16; s.height = 16; const sg = s.getContext('2d'); sg.drawImage(cv, 0, 0, 16, 16);
    const px = sg.getImageData(0, 0, 16, 16).data; const acc = [0, 0, 0];
    for (let i = 0; i < px.length; i += 4) { acc[0] += px[i]; acc[1] += px[i + 1]; acc[2] += px[i + 2]; }
    const avg = rgbHex(acc.map(x => x / 256));
    // إعادة الترميز تزيل بيانات EXIF (ومنها الموقع الجغرافي)
    const blob = await new Promise(res => cv.toBlob(res, 'image/jpeg', 0.86));
    if (!blob) throw new Error('تعذّرت معالجة الصورة.');
    return { blob, avg };
  }

  /* ---------- المظهر ---------- */
  const mqDark = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  const mqMotion = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : null;
  const uiDark = () => S.settings.theme === 'dark' || (S.settings.theme === 'auto' && mqDark && mqDark.matches);
  const reduceMotion = () => S.settings.motion === 'reduce' || (S.settings.motion === 'auto' && mqMotion && mqMotion.matches);
  let bgBase = '#0d2a24';
  function applyAppearance() {
    const st = S.settings, root = document.documentElement;
    root.dataset.ui = uiDark() ? 'dark' : 'light';
    if (st.theme === 'auto') delete root.dataset.theme; else root.dataset.theme = st.theme;
    root.dataset.motion = reduceMotion() ? 'reduce' : 'full';
    root.style.setProperty('--fs', String(st.fs || 1));
    const bg = $('bg');
    bg.classList.remove('img');
    let tone, base;
    if (st.bg.type === 'image' && bgImage) {
      bg.style.backgroundImage = 'url("' + bgImage.url + '")'; bg.style.backgroundColor = bgImage.avg;
      bg.classList.add('img'); base = bgImage.avg; tone = 'dark';
    } else if (st.bg.type === 'color') {
      const c = st.bg.color; base = c;
      bg.style.backgroundImage = 'radial-gradient(120% 80% at 50% 25%, ' + mix(c, 0.16) + ' 0%, ' + c + ' 55%, ' + mix(c, -0.35) + ' 100%)';
      bg.style.backgroundColor = c; tone = lumHex(c) > 0.32 ? 'light' : 'dark';
    } else {
      const id = st.bg.type === 'auto' ? (uiDark() ? 'velvet' : 'silkIvory') : st.bg.preset;
      const p = MData.BACKGROUNDS[id], css = presetCss(id);
      bg.style.backgroundImage = css.image; bg.style.backgroundColor = css.color; base = p.base; tone = p.tone;
    }
    bgBase = base;
    root.dataset.bgtone = tone;
    document.body.style.background = base;
    const meta = document.querySelector('meta[name=theme-color]'); if (meta) meta.setAttribute('content', base);
    const app = $('app');
    app.dataset.csize = st.counterSize; app.dataset.cpos = st.counterPos;
    ['verse', 'dhikr', 'counter', 'round', 'prayer'].forEach(k => { if (st.show[k]) app.removeAttribute('data-hide-' + k); else app.setAttribute('data-hide-' + k, ''); });
  }
  function sceneConfig() {
    const st = S.settings;
    return {
      beads: st.beads, material: st.material, color: st.beadColor || MData.MATERIALS[st.material].color, beadSize: st.beadSize,
      threadColor: st.threadColor, tasselColor: st.tasselColor, metal: st.metal, bgColor: bgBase,
      reduceMotion: reduceMotion(), showHint: st.show.hint,
      hintColor: document.documentElement.dataset.bgtone === 'light' ? 'rgba(110,70,20,.5)' : 'rgba(255,236,190,.55)'
    };
  }

  /* ---------- المسبحة والعد ---------- */
  let scene;
  function anyDialogOpen() { return !!document.querySelector('dialog[open]'); }
  function commit() {
    const d = cur();
    d.count = Math.min(1e9, d.count + 1);
    const day = todayKey();
    if (S.settings.stats) { const rec = S.history[day] || (S.history[day] = {}); rec[d.id] = (rec[d.id] || 0) + 1; }
    S.undo.push({ id: d.id, d: day }); if (S.undo.length > 100) S.undo.shift();
    const round = d.count % S.settings.beads === 0;
    let goalHit = false;
    if (d.target && d.count === d.target) { goalHit = true; toast('أتممت ' + fmt(d.target) + ' من «' + d.text + '» — تقبّل الله منك'); }
    if (S.goal && S.settings.stats && dayTotal(day) === S.goal) { goalHit = true; toast('بلغت هدفك اليومي — تقبّل الله منك'); }
    feedback(goalHit ? 'goal' : round ? 'round' : 'bead');
    scene.setCount(d.count);
    renderCounter(true);
    live(fmt(d.count));
    if (!S.seenHint) { S.seenHint = true; }
    scheduleSave(); androidSync();
  }
  function undo() {
    const u = S.undo.pop();
    if (!u) { toast('لا يوجد ما يمكن التراجع عنه'); return; }
    const d = S.dhikr.find(x => x.id === u.id);
    if (d && d.count > 0) {
      d.count--;
      const rec = S.history[u.d];
      if (rec && rec[u.id]) { rec[u.id]--; if (!rec[u.id]) delete rec[u.id]; if (!Object.keys(rec).length) delete S.history[u.d]; }
      if (d.id === S.currentId) scene.setCount(d.count); else toast('تم التراجع في «' + d.text + '»');
    }
    renderCounter(false); live('تراجع: ' + fmt(cur().count)); scheduleSave(); androidSync();
  }
  async function resetCounter() {
    const d = cur();
    if (!d.count) { toast('العداد صفر بالفعل'); return; }
    const ok = await confirmBox('تصفير العداد؟', 'سيُصفَّر عداد «' + d.text + '» (' + fmt(d.count) + '). تبقى الإحصاءات اليومية كما هي.', 'تصفير', true);
    if (!ok) return;
    d.count = 0; S.undo = S.undo.filter(u => u.id !== d.id);
    scene.setCount(0); renderCounter(false); saveNow(); androidSync(); toast('تم تصفير العداد');
  }
  function dayTotal(day) { const r = S.history[day]; return r ? Object.values(r).reduce((a, b) => a + b, 0) : 0; }
  function renderCounter(bump) {
    const d = cur(), N = S.settings.beads;
    const c = $('count'); c.textContent = fmt(d.count);
    if (bump && !reduceMotion()) { c.classList.add('bump'); setTimeout(() => c.classList.remove('bump'), 110); }
    const round = Math.floor(d.count / N) + 1, k = d.count % N;
    $('roundInfo').textContent = 'الدورة ' + fmt(round) + ' · ' + fmt(k) + '/' + fmt(N);
    let g = '';
    if (d.target) g = 'الهدف ' + fmt(Math.min(d.count, d.target)) + '/' + fmt(d.target);
    else if (S.goal && S.settings.stats) g = 'اليوم ' + fmt(dayTotal(todayKey())) + '/' + fmt(S.goal);
    $('goalInfo').textContent = g;
    $('btnUndo').disabled = !S.undo.length;
    $('dhikrName').textContent = d.text;
    $('btnDhikr').setAttribute('aria-label', 'الذكر الحالي: ' + d.text + ' — اضغط للتغيير');
    c.setAttribute('aria-label', 'العدد ' + fmt(d.count));
  }
  function layoutReserve() {
    const app = $('app').getBoundingClientRect();
    const st = S.settings;
    let top = $('top').getBoundingClientRect().bottom;
    if (st.show.counter && st.counterPos === 'top') top = Math.max(top, $('counter').getBoundingClientRect().bottom);
    let bottom = $('dock').getBoundingClientRect().top;
    if (st.show.prayer) bottom = Math.min(bottom, $('prayerChip').getBoundingClientRect().top);
    if (st.show.counter && st.counterPos === 'bottom') bottom = Math.min(bottom, $('counter').getBoundingClientRect().top);
    scene.setReserve(top - app.top, app.bottom - bottom);
  }
  function rebuildScene() { scene.configure(sceneConfig()); scene.count = cur().count; scene.snap(); scene.frame(); }

  /* ---------- الصفائح ---------- */
  const openers = {};
  function openSheet(id) {
    const d = $(id); if (!d || d.open) return;
    document.querySelectorAll('dialog.sheet[open]').forEach(x => x.close());
    if (openers[id]) openers[id]();
    d.showModal();
    const t = d.querySelector('h2'); if (t) { t.tabIndex = -1; t.focus(); }
  }
  function wireSheets() {
    document.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => openSheet(b.dataset.open)));
    document.querySelectorAll('dialog').forEach(d => {
      d.addEventListener('click', e => { if (e.target === d && d.classList.contains('sheet')) d.close(); });
      d.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => d.close()));
      d.addEventListener('close', () => { if (d.id === 'dlgPrayer') prayerTick(); });
    });
  }

  /* ---------- قائمة الأذكار ---------- */
  function renderDhikrList() {
    const ul = $('dhikrList'); clear(ul);
    S.dhikr.forEach(d => {
      const on = d.id === S.currentId;
      const li = h('li', { class: 'dhikr-item' + (on ? ' on' : '') },
        h('button', { class: 'dhikr-sel', type: 'button', 'aria-pressed': on ? 'true' : 'false', onclick: () => selectDhikr(d.id) },
          h('span', { class: 't', text: d.text }), h('span', { class: 'n', text: fmt(d.count) })),
        on ? icon('i-check', 'on-mark') : null,
        d.builtin ? null : h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'حذف ' + d.text, onclick: () => deleteDhikr(d.id) }, icon('i-trash')));
      ul.append(li);
    });
    $('dhikrTarget').value = String(cur().target);
    if (!$('dhikrTarget').value) { const o = h('option', { value: String(cur().target), text: fmt(cur().target) }); $('dhikrTarget').append(o); $('dhikrTarget').value = String(cur().target); }
  }
  function selectDhikr(id) {
    S.currentId = id; scene.count = cur().count; scene.setCount(cur().count, 'snap');
    renderCounter(false); renderDhikrList(); scheduleSave(); androidSync();
    setTimeout(() => $('dlgDhikr').close(), 160);
  }
  async function deleteDhikr(id) {
    const d = S.dhikr.find(x => x.id === id); if (!d || d.builtin) return;
    const ok = await confirmBox('حذف الذكر؟', 'سيُحذف «' + d.text + '» وعداده. تبقى الإحصاءات السابقة محفوظة.', 'حذف', true);
    if (!ok) return;
    S.dhikr = S.dhikr.filter(x => x.id !== id); S.undo = S.undo.filter(u => u.id !== id);
    if (S.currentId === id) S.currentId = S.dhikr[0].id;
    scene.setCount(cur().count, 'snap'); renderCounter(false); renderDhikrList(); saveNow();
  }
  function addDhikr(e) {
    e.preventDefault();
    const text = MStore.cleanText($('newDhikr').value, 120);
    if (text.length < 2) { toast('اكتب نص الذكر أولًا'); return; }
    if (S.dhikr.filter(x => !x.builtin).length >= 50) { toast('بلغت الحد الأقصى للأذكار المخصصة (٥٠)'); return; }
    if (S.dhikr.some(x => x.text === text)) { toast('هذا الذكر موجود في القائمة'); return; }
    const id = 'c' + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36);
    S.dhikr.push({ id, text, builtin: false, count: 0, target: 0 });
    $('newDhikr').value = '';
    selectDhikr(id); toast('أُضيف الذكر');
  }

  /* ---------- أذكار الصباح والمساء ---------- */
  let adhkarTab = 'm';
  function renderAdhkar() {
    const day = todayKey();
    if (S.adhkar.day !== day) S.adhkar = { day, m: {}, e: {} };
    const body = $('adhkarBody'); clear(body);
    document.querySelectorAll('#adhkarTabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.t === adhkarTab ? 'true' : 'false'));
    MData.ADHKAR.filter(a => !a.only || a.only === adhkarTab).forEach(a => {
      const text = adhkarTab === 'e' && a.e ? a.e : a.m;
      const done = S.adhkar[adhkarTab][a.id] || 0;
      const card = h('article', { class: 'zk' + (done >= a.n ? ' done' : '') });
      const btn = h('button', { class: 'zk-btn', type: 'button' });
      const setBtn = n => { btn.textContent = n >= a.n ? '✓ تم' : fmt(n) + ' / ' + fmt(a.n); btn.setAttribute('aria-label', 'عدد المرات ' + fmt(n) + ' من ' + fmt(a.n)); card.classList.toggle('done', n >= a.n); };
      setBtn(done);
      btn.addEventListener('click', () => {
        let n = S.adhkar[adhkarTab][a.id] || 0;
        n = n >= a.n ? 0 : n + 1;
        S.adhkar[adhkarTab][a.id] = n; setBtn(n);
        if (n > 0 && n <= a.n) feedback(n === a.n ? 'round' : 'bead');
        scheduleSave();
      });
      card.append(h('p', { text }), h('div', { class: 'zk-foot' }, h('span', { class: 'src', text: a.src }), btn));
      body.append(card);
    });
    body.append(h('p', { class: 'zk-ref', text: MData.ADHKAR_REF }));
  }

  /* ---------- الإحصاء ---------- */
  function renderStats() {
    $('statsOn').checked = S.settings.stats;
    $('dailyGoal').value = String(S.goal);
    if (!$('dailyGoal').value) $('dailyGoal').value = '0';
    const body = $('statsBody'); clear(body);
    if (!S.settings.stats) { body.append(h('p', { class: 'note', text: 'الإحصاءات متوقفة. العدادات تعمل كالمعتاد.' })); return; }
    const now = new Date(), days = [];
    for (let i = 29; i >= 0; i--) { const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i); days.push({ key: localKey(d), date: d }); }
    const tot = k => dayTotal(k);
    const t1 = tot(days[29].key), t7 = days.slice(-7).reduce((a, d) => a + tot(d.key), 0), t30 = days.reduce((a, d) => a + tot(d.key), 0);
    body.append(h('div', { class: 'stat-cards' },
      h('div', null, h('b', { text: fmt(t1) }), h('span', { text: 'اليوم' })),
      h('div', null, h('b', { text: fmt(t7) }), h('span', { text: 'آخر ٧ أيام' })),
      h('div', null, h('b', { text: fmt(t30) }), h('span', { text: 'آخر ٣٠ يومًا' }))));
    const wk = days.slice(-7), mx = Math.max(1, ...wk.map(d => tot(d.key)));
    const wd = new Intl.DateTimeFormat('ar', { weekday: 'short' });
    body.append(h('h3', { text: 'الأسبوع' }), h('div', { class: 'bars', role: 'img', 'aria-label': 'مجموع التسبيح لآخر سبعة أيام' },
      wk.map((d, i) => { const v = tot(d.key); const bar = h('div', { class: 'bar' + (i === 6 ? ' today' : '') }, h('span', { text: v ? fmt(v) : '' }), h('i'), h('span', { text: wd.format(d.date) })); bar.querySelector('i').style.height = Math.round(v / mx * 100) + '%'; return bar; })));
    const mx30 = Math.max(1, ...days.map(d => tot(d.key)));
    body.append(h('h3', { text: 'الشهر' }), h('div', { class: 'bars m30', role: 'img', 'aria-label': 'مجموع التسبيح لآخر ثلاثين يومًا' },
      days.map((d, i) => { const bar = h('div', { class: 'bar' + (i === 29 ? ' today' : '') }, h('i')); bar.querySelector('i').style.height = Math.round(tot(d.key) / mx30 * 100) + '%'; bar.title = d.key + ': ' + fmt(tot(d.key)); return bar; })));
    const per = {};
    days.forEach(d => { const r = S.history[d.key]; if (r) for (const id in r) per[id] = (per[id] || 0) + r[id]; });
    const list = Object.keys(per).map(id => ({ id, n: per[id], d: S.dhikr.find(x => x.id === id) })).filter(x => x.d).sort((a, b) => b.n - a.n);
    if (list.length) {
      const top = list[0].n;
      body.append(h('h3', { text: 'حسب الذكر (٣٠ يومًا)' }), h('ul', { class: 'by-dhikr' }, list.map(x => {
        const li = h('li', null, h('span', { class: 't', text: x.d.text }), h('span', { class: 'n', text: fmt(x.n) }), h('span', { class: 'meter' }, h('i')));
        li.querySelector('.meter i').style.width = Math.round(x.n / top * 100) + '%'; return li;
      })));
    } else body.append(h('p', { class: 'note', text: 'لم تُسجَّل تسبيحات بعد خلال الثلاثين يومًا الماضية.' }));
    body.append(h('button', { class: 'btn ghost sm', type: 'button', onclick: async () => {
      if (await confirmBox('مسح الإحصاءات؟', 'يُحذف السجل اليومي فقط، وتبقى العدادات.', 'مسح', true)) { S.history = {}; saveNow(); renderStats(); renderCounter(false); }
    } }, 'مسح السجل اليومي'));
  }

  /* ---------- الإعدادات ---------- */
  function setRadio(groupId, val) { document.querySelectorAll('#' + groupId + ' [role=radio]').forEach(b => b.setAttribute('aria-checked', b.dataset.v === String(val) ? 'true' : 'false')); }
  function buildSettingsStatic() {
    const mg = $('matGrid');
    Object.keys(MData.MATERIALS).forEach(id => {
      const m = MData.MATERIALS[id];
      const cv = h('canvas', { width: 80, height: 80, 'aria-hidden': 'true' });
      const b = h('button', { type: 'button', role: 'radio', 'data-v': id, onclick: () => { S.settings.material = id; S.settings.beadColor = ''; settingsChanged(true); } }, cv, h('span', { text: m.name }));
      mg.append(b);
      requestIdleCallbackSafe(() => {
        const sp = MBeads.renderEllipsoid(38, 38, 0, id, m.color, 101, MBeads.hexToLin('#3a4a44'));
        cv.getContext('2d').drawImage(sp.cv, 40 - sp.ext, 40 - sp.ext);
      });
    });
    const bgG = $('bgGrid');
    const addBg = (v, name, setSw) => {
      const sw = h('span', { class: 'sw' }); setSw(sw);
      bgG.append(h('button', { type: 'button', role: 'radio', 'data-v': v, onclick: () => {
        if (v === 'auto') S.settings.bg.type = 'auto'; else { S.settings.bg.type = 'preset'; S.settings.bg.preset = v; }
        settingsChanged(true);
      } }, sw, h('span', { text: name })));
    };
    addBg('auto', 'تلقائي', sw => { sw.style.background = 'linear-gradient(135deg, #efe6d6 50%, #0f3029 50%)'; });
    Object.keys(MData.BACKGROUNDS).forEach(id => addBg(id, MData.BACKGROUNDS[id].name, sw => {
      requestIdleCallbackSafe(() => { const c = presetCss(id, true); sw.style.backgroundImage = c.image; sw.style.backgroundColor = c.color; });
    }));
  }
  function requestIdleCallbackSafe(fn) { (window.requestIdleCallback || (f => setTimeout(f, 30)))(fn); }
  function renderSettings() {
    const st = S.settings;
    setRadio('segBeads', st.beads); setRadio('matGrid', st.material); setRadio('segTheme', st.theme);
    setRadio('bgGrid', st.bg.type === 'auto' ? 'auto' : st.bg.type === 'preset' ? st.bg.preset : '');
    $('beadColor').value = st.beadColor || MData.MATERIALS[st.material].color;
    $('beadSize').value = String(st.beadSize);
    $('threadColor').value = st.threadColor; $('tasselColor').value = st.tasselColor; $('selMetal').value = st.metal;
    $('bgColor').value = st.bg.color;
    $('bgFileRemove').hidden = !bgImage;
    $('selCSize').value = st.counterSize; $('selCPos').value = st.counterPos; $('selDigits').value = st.digits; $('selFs').value = String(st.fs);
    document.querySelectorAll('[data-show]').forEach(i => { i.checked = !!st.show[i.dataset.show]; });
    $('optSound').checked = st.sound; $('optHaptics').checked = st.haptics; $('selMotion').value = st.motion;
    $('hapticNote').textContent = canVibrate ? '' : 'ملاحظة: متصفحك لا يدعم الاهتزاز (مثل Safari على آيفون)، لذا لن يعمل خيار الاهتزاز هنا. يعمل في تطبيقي أندرويد وiOS.';
    $('btnWallpaper').hidden = !(AB || IS_ANDROID_WEB);
  }
  function settingsChanged(rebuild) {
    applyAppearance(); setLocale(); renderSettings(); renderCounter(false);
    if (rebuild) { rebuildScene(); requestAnimationFrame(layoutReserve); }
    scheduleSave(); androidSync(); prayerTick();
  }
  function wireSettings() {
    const st = () => S.settings;
    document.querySelectorAll('#segBeads [role=radio]').forEach(b => b.addEventListener('click', () => { st().beads = +b.dataset.v; settingsChanged(true); }));
    document.querySelectorAll('#segTheme [role=radio]').forEach(b => b.addEventListener('click', () => { st().theme = b.dataset.v; settingsChanged(true); }));
    $('beadColor').addEventListener('change', e => { if (MStore.HEX.test(e.target.value)) { st().beadColor = e.target.value.toLowerCase(); settingsChanged(true); } });
    $('beadColorReset').addEventListener('click', () => { st().beadColor = ''; settingsChanged(true); });
    { let t = 0; const upd = e => { clearTimeout(t); t = setTimeout(() => { const v = Math.min(2, Math.max(0.75, +e.target.value || 1)); if (v !== st().beadSize) { st().beadSize = v; settingsChanged(true); } }, 120); };
      $('beadSize').addEventListener('input', upd); $('beadSize').addEventListener('change', upd); }
    $('threadColor').addEventListener('change', e => { if (MStore.HEX.test(e.target.value)) { st().threadColor = e.target.value.toLowerCase(); settingsChanged(true); } });
    $('tasselColor').addEventListener('change', e => { if (MStore.HEX.test(e.target.value)) { st().tasselColor = e.target.value.toLowerCase(); settingsChanged(true); } });
    $('selMetal').addEventListener('change', e => { st().metal = e.target.value === 'silver' ? 'silver' : 'gold'; settingsChanged(true); });
    $('bgColor').addEventListener('change', e => { if (MStore.HEX.test(e.target.value)) { st().bg.type = 'color'; st().bg.color = e.target.value.toLowerCase(); settingsChanged(true); } });
    $('bgFile').addEventListener('change', async e => {
      const f = e.target.files && e.target.files[0]; e.target.value = '';
      if (!f) return;
      try {
        const r = await processImage(f);
        try { await IDB.put('bg', r); } catch (err) { toast('لا يمكن حفظ الصورة دائمًا في هذا المتصفح؛ ستُستخدم لهذه الجلسة فقط.'); }
        if (bgImage && bgImage.url) URL.revokeObjectURL(bgImage.url);
        bgImage = { url: URL.createObjectURL(r.blob), avg: r.avg };
        st().bg.type = 'image'; settingsChanged(true); toast('تم تعيين الصورة خلفيةً');
      } catch (err) { toast(err.message || 'تعذّرت معالجة الصورة'); }
    });
    $('bgFileRemove').addEventListener('click', async () => {
      try { await IDB.del('bg'); } catch (e) { /* تجاهل */ }
      if (bgImage) URL.revokeObjectURL(bgImage.url); bgImage = null;
      if (st().bg.type === 'image') st().bg.type = 'auto';
      settingsChanged(true);
    });
    $('selCSize').addEventListener('change', e => { st().counterSize = ['s', 'm', 'l'].includes(e.target.value) ? e.target.value : 'm'; settingsChanged(false); requestAnimationFrame(layoutReserve); });
    $('selCPos').addEventListener('change', e => { st().counterPos = e.target.value === 'bottom' ? 'bottom' : 'top'; settingsChanged(false); requestAnimationFrame(layoutReserve); });
    $('selDigits').addEventListener('change', e => { st().digits = e.target.value === 'latin' ? 'latin' : 'arabic'; settingsChanged(false); });
    $('selFs').addEventListener('change', e => { const v = +e.target.value; st().fs = [1, 1.12, 1.25].includes(v) ? v : 1; settingsChanged(false); requestAnimationFrame(layoutReserve); });
    document.querySelectorAll('[data-show]').forEach(i => i.addEventListener('change', () => {
      st().show[i.dataset.show] = i.checked; settingsChanged(i.dataset.show === 'hint'); requestAnimationFrame(layoutReserve);
    }));
    $('optSound').addEventListener('change', e => { st().sound = e.target.checked; if (e.target.checked) Audio.bead(st().material); scheduleSave(); });
    $('optHaptics').addEventListener('change', e => { st().haptics = e.target.checked; scheduleSave(); });
    $('selMotion').addEventListener('change', e => { st().motion = ['auto', 'full', 'reduce'].includes(e.target.value) ? e.target.value : 'auto'; settingsChanged(true); });
    $('statsOn').addEventListener('change', e => { st().stats = e.target.checked; scheduleSave(); renderStats(); renderCounter(false); });
    $('dailyGoal').addEventListener('change', e => { S.goal = Math.max(0, Math.min(1e6, parseInt(e.target.value, 10) || 0)); scheduleSave(); renderCounter(false); });
    $('dhikrTarget').addEventListener('change', e => { cur().target = Math.max(0, Math.min(1e6, parseInt(e.target.value, 10) || 0)); scheduleSave(); renderCounter(false); });
    $('btnPrivacy').addEventListener('click', () => openSheet('dlgPrivacy'));
    $('btnInstall').addEventListener('click', () => openSheet('dlgInstall'));
    $('btnWallpaper').addEventListener('click', async () => {
      if (AB) { try { AB.openWallpaperPicker(); } catch (e) { toast('تعذّر فتح شاشة الخلفيات'); } return; }
      // نسخة الويب لا تستطيع تعيين خلفية حية: نوجّه المستخدم لتطبيق أندرويد
      const ok = await confirmBox('الخلفية الحية تحتاج تطبيق أندرويد', 'المتصفحات لا تسمح بتعيين خلفية حية. حمّل تطبيق «مسبحتي» لأندرويد وثبّته، ثم اضغط هذا الزر من داخله. عداداتك هنا لا تنتقل تلقائيًا؛ انقلها بالنسخة الاحتياطية.', 'تحميل تطبيق أندرويد');
      if (ok) location.href = 'download/masbahati.apk';
    });
    $('btnInstallNow').addEventListener('click', async () => {
      if (!deferredPrompt) { toast('اتبع الخطوات المصورة أدناه للتثبيت'); return; }
      try { deferredPrompt.prompt(); const r = await deferredPrompt.userChoice; if (r && r.outcome === 'accepted') toast('جارٍ تثبيت التطبيق'); } catch (e) { /* تجاهل */ }
      deferredPrompt = null; renderInstall();
    });
    $('btnExport').addEventListener('click', exportBackup);
    $('importFile').addEventListener('change', importBackup);
    $('btnWipe').addEventListener('click', wipeAll);
    $('openAdhkar').addEventListener('click', () => openSheet('dlgAdhkar'));
    document.querySelectorAll('#adhkarTabs button').forEach(b => b.addEventListener('click', () => { adhkarTab = b.dataset.t; renderAdhkar(); }));
    $('formAdd').addEventListener('submit', addDhikr);
  }

  /* ---------- النسخ الاحتياطي ---------- */
  async function exportBackup() {
    saveNow();
    const text = await MStore.makeBackup(S);
    const name = 'masbahati-backup-' + todayKey() + '.json';
    if (AB && AB.saveFile) { try { AB.saveFile(name, text); return; } catch (e) { /* متابعة */ } }
    const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
    const a = h('a', { href: url, download: name }); document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    toast('أُنشئ ملف النسخة الاحتياطية');
  }
  async function importBackup(e) {
    const f = e.target.files && e.target.files[0]; e.target.value = '';
    if (!f) return;
    if (f.size > 3e6) { toast('الملف كبير جدًا'); return; }
    const text = await f.text();
    const r = await MStore.readBackup(text);
    if (!r.ok) { toast(r.error); return; }
    const total = r.state.dhikr.reduce((a, d) => a + d.count, 0);
    const ok = await confirmBox('استعادة النسخة؟', 'تحقّقنا من سلامة الملف. سيستبدل بياناتك الحالية (' + r.state.dhikr.length + ' ذكرًا، مجموع العدادات ' + fmt(total) + ').', 'استعادة', true);
    if (!ok) return;
    S = r.state; saveNow(); setLocale(); applyAppearance(); renderSettings(); rebuildScene(); renderCounter(false); computePrayer(true); toast('تمت الاستعادة بنجاح');
  }
  async function wipeAll() {
    const ok = await confirmBox('حذف جميع البيانات؟', 'ستُحذف العدادات والأذكار المخصصة والإحصاءات والإعدادات وصورة الخلفية من هذا الجهاز نهائيًا.', 'حذف الكل', true);
    if (!ok) return;
    MStore.wipe(); try { await IDB.del('bg'); } catch (e) { /* تجاهل */ }
    if (AB && AB.wipe) { try { AB.wipe(); } catch (e) { /* تجاهل */ } }
    location.reload();
  }

  /* ---------- مواقيت الصلاة ---------- */
  const PT_KEY = 'masbahati.ptcache';
  let P = { loc: null, today: null, tomorrow: null, src: 'local', fetchedAt: 0, error: '', fetching: false, lastTry: 0, dayK: '' };
  function currentLoc() {
    const p = S.prayer;
    if (p.mode === 'custom' && p.custom.tz) return { name: p.custom.name || 'موقعي', lat: p.custom.lat, lon: p.custom.lon, tz: p.custom.tz, full: p.custom.name || 'موقع مخصص' };
    const c = MData.findCity(p.countryId, p.regionIdx, p.cityIdx) || MData.findCity('sa', 0, 0);
    return { name: c.name, lat: c.lat, lon: c.lon, tz: c.tz, full: c.name + (c.region.name !== 'المدن' ? '، ' + c.region.name : '') + ' — ' + c.country.name };
  }
  const prayerOpts = () => ({ method: MData.METHODS[S.prayer.method], asr: S.prayer.asr, highLat: S.prayer.highLat, adj: S.prayer.adj });
  const locKey = loc => [loc.lat.toFixed(3), loc.lon.toFixed(3), S.prayer.method, S.prayer.asr].join('|');
  function readCache() {
    try {
      const o = JSON.parse(MStore.getRaw(PT_KEY) || 'null');
      if (!o || typeof o.key !== 'string' || typeof o.days !== 'object' || !o.days) return null;
      const days = {};
      Object.keys(o.days).slice(0, 70).forEach(k => {
        const r = o.days[k]; if (!/^\d{4}-\d{2}-\d{2}$/.test(k) || !r) return;
        const ok = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'].every(x => Number.isFinite(r[x]));
        if (ok) days[k] = r;
      });
      return { key: o.key, fetchedAt: Number(o.fetchedAt) || 0, days, months: Array.isArray(o.months) ? o.months.filter(m => typeof m === 'string').slice(0, 3) : [] };
    } catch (e) { return null; }
  }
  function getDay(date, loc) {
    const local = MPrayer.forDate(date, loc, prayerOpts());
    if (S.prayer.source === 'local') return { t: local, src: 'local' };
    const c = readCache(), dk = MPrayer.dayKey(date, loc.tz);
    if (c && c.key === locKey(loc) && c.days[dk]) {
      const r = c.days[dk], t = {};
      let maxDiff = 0;
      ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'].forEach(k => {
        t[k] = new Date(r[k] + (S.prayer.adj[k] || 0) * 60000);
        maxDiff = Math.max(maxDiff, Math.abs(t[k] - local[k]));
      });
      // حماية من بيانات خاطئة: نرفض ما يختلف عن الحساب الفلكي بأكثر من ١٥ دقيقة
      if (maxDiff > 15 * 60000) return { t: local, src: 'local', mismatch: true };
      return { t, src: 'api', fetchedAt: c.fetchedAt };
    }
    return { t: local, src: 'local' };
  }
  async function ensureFetched(loc) {
    if (S.prayer.source !== 'auto' || P.fetching) return;
    if (navigator.onLine === false) { P.error = 'offline'; return; }
    if (Date.now() - P.lastTry < 10 * 60000) return;
    const parts = MPrayer.zonedParts(new Date(), loc.tz);
    const want = [[parts.year, parts.month]];
    if (parts.day >= 24) want.push(parts.month === 12 ? [parts.year + 1, 1] : [parts.year, parts.month + 1]);
    const c = readCache(), key = locKey(loc);
    const have = c && c.key === key ? c.months : [];
    const need = want.filter(([y, m]) => !have.includes(y + '-' + m));
    if (!need.length) return;
    P.fetching = true; P.lastTry = Date.now();
    const ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = setTimeout(() => ctl && ctl.abort(), 12000);
    try {
      const m = MData.METHODS[S.prayer.method];
      let days = c && c.key === key ? c.days : {}, months = have.slice();
      for (const [y, mo] of need) {
        const got = await MPrayer.fetchMonth(y, mo, loc, prayerOpts(), m.aladhan, ctl && ctl.signal);
        days = Object.assign({}, days, got); months.push(y + '-' + mo);
      }
      // نحتفظ بالأيام من أمس فصاعدًا فقط
      const yk = MPrayer.dayKey(new Date(Date.now() - DAY_MS), loc.tz);
      Object.keys(days).forEach(k => { if (k < yk) delete days[k]; });
      MStore.setRaw(PT_KEY, JSON.stringify({ key, fetchedAt: Date.now(), days, months: months.slice(-3) }));
      P.error = '';
      computePrayer(false);
    } catch (e) {
      P.error = e && e.name === 'AbortError' ? 'timeout' : 'network';
      renderPrayer();
    } finally { clearTimeout(timer); P.fetching = false; }
  }
  function computePrayer(fetchToo) {
    const loc = currentLoc(); P.loc = loc;
    const now = new Date();
    P.today = getDay(now, loc);
    P.tomorrow = getDay(new Date(now.getTime() + DAY_MS), loc);
    P.dayK = MPrayer.dayKey(now, loc.tz);
    renderPrayer();
    scheduleNotifications();
    if (fetchToo !== false) ensureFetched(loc);
  }
  function nextPrayer(now) {
    const order = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
    for (const k of order) if (P.today.t[k] > now) return { k, at: P.today.t[k] };
    return { k: 'fajr', at: P.tomorrow.t.fajr, tomorrow: true };
  }
  const pname = k => (MData.PRAYERS.find(p => p.id === k) || {}).name || k;
  function renderPrayer() {
    if (!P.today) return;
    const loc = P.loc, now = new Date(), np = nextPrayer(now);
    // الشريحة الصغيرة
    $('pcName').textContent = pname(np.k);
    $('pcTime').textContent = fmtTime(np.at, loc.tz);
    $('pcLeft').textContent = 'بعد ' + fmtLeft(np.at - now, false);
    $('prayerChip').setAttribute('aria-label', 'الصلاة القادمة ' + pname(np.k) + ' الساعة ' + fmtTime(np.at, loc.tz));
    if (!$('dlgPrayer').open) return;
    $('ncName').textContent = pname(np.k) + ' — ' + fmtTime(np.at, loc.tz);
    $('ncLeft').textContent = fmtLeft(np.at - now, true);
    try {
      $('hijri').textContent = new Intl.DateTimeFormat(locale.replace('ar-SA', 'ar-SA-u-ca-islamic-umalqura').replace('-u-nu', '-nu'), { timeZone: loc.tz, day: 'numeric', month: 'long', year: 'numeric' }).format(now).replace(/\s*هـ$/, '') + ' هـ';
    } catch (e) { $('hijri').textContent = ''; }
    $('greg').textContent = new Intl.DateTimeFormat(locale, { timeZone: loc.tz, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(now) + ' م';
    const ol = $('timesList'); clear(ol);
    MData.PRAYERS.forEach(p => {
      const at = P.today.t[p.id];
      const cls = (!np.tomorrow && p.id === np.k) ? 'next' : at < now ? 'past' : '';
      ol.append(h('li', { class: cls }, h('span', { class: 'tn', text: p.name }), h('span', { class: 'tt', text: fmtTime(at, loc.tz) })));
    });
    const src = $('timesSource'); clear(src); src.classList.remove('stale');
    const mName = MData.METHODS[S.prayer.method].name;
    const dateStr = new Intl.DateTimeFormat(locale, { timeZone: loc.tz, day: 'numeric', month: 'long' }).format(now);
    if (P.today.src === 'api') {
      const f = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit' }).format(new Date(P.today.fetchedAt));
      src.append('مواقيت يوم ' + dateStr + ' — المصدر: ', h('b', { text: 'Aladhan عبر HTTPS' }), ' (' + mName + '). جُلبت في ' + f + ' ومحفوظة للعمل دون إنترنت.');
    } else {
      src.append('مواقيت يوم ' + dateStr + ' — ', h('b', { text: 'حساب فلكي على جهازك' }), ' (' + mName + ').');
      if (S.prayer.source === 'auto') {
        if (P.today.mismatch) src.append(' رُفضت بيانات الخدمة لاختلافها غير المعتاد عن الحساب الفلكي.');
        else if (P.error === 'offline') src.append(' أنت غير متصل، والحساب المحلي دقيق عادةً بفارق دقيقة أو دقيقتين.');
        else if (P.error) src.append(' تعذّر الاتصال بخدمة المواقيت الآن.');
        else if (P.fetching) src.append(' جارٍ الجلب من الخدمة…');
      }
    }
    if (S.prayer.adj && Object.values(S.prayer.adj).some(v => v)) src.append(' يشمل تعديلاتك اليدوية.');
  }
  let tickTimer = 0;
  function prayerTick() {
    clearTimeout(tickTimer);
    if (document.hidden) return;
    if (P.loc && MPrayer.dayKey(new Date(), P.loc.tz) !== P.dayK) computePrayer(true); // تغيّر اليوم
    else renderPrayer();
    const fast = $('dlgPrayer').open;
    tickTimer = setTimeout(prayerTick, fast ? 1000 - (Date.now() % 1000) + 5 : 30000 - (Date.now() % 30000) + 20);
  }
  /* واجهة إعدادات المواقيت */
  function fillSelect(sel, items, val) {
    clear(sel); items.forEach(([v, t]) => sel.append(h('option', { value: String(v), text: t }))); sel.value = String(val);
  }
  function renderPrayerSettings() {
    const p = S.prayer;
    const c = MData.COUNTRIES.find(x => x.id === p.countryId) || MData.COUNTRIES[0];
    fillSelect($('selCountry'), MData.COUNTRIES.map(x => [x.id, x.name]).concat([['custom', 'موقع مخصص (GPS)']]), p.mode === 'custom' ? 'custom' : c.id);
    fillSelect($('selRegion'), c.regions.map((r, i) => [i, r.name]), p.regionIdx);
    fillSelect($('selCity'), c.regions[p.regionIdx].cities.map((x, i) => [i, x[0]]), p.cityIdx);
    $('selRegion').disabled = $('selCity').disabled = p.mode === 'custom';
    fillSelect($('selMethod'), Object.keys(MData.METHODS).map(k => [k, MData.METHODS[k].name]), p.method);
    $('selAsr').value = p.asr; $('selHighLat').value = p.highLat; $('selSource').value = p.source;
    $('locName').textContent = currentLoc().full;
    const grid = $('adjGrid'); clear(grid);
    MData.PRAYERS.forEach(x => {
      const inp = h('input', { type: 'number', min: -60, max: 60, step: 1, inputmode: 'numeric', value: String(p.adj[x.id] || 0), 'aria-label': 'تعديل ' + x.name + ' بالدقائق' });
      inp.addEventListener('change', () => { const v = Math.max(-60, Math.min(60, parseInt(inp.value, 10) || 0)); inp.value = String(v); p.adj[x.id] = v; prayerChanged(false); });
      grid.append(h('label', null, x.name, inp));
    });
    renderNotifSettings();
  }
  function prayerChanged(refetch) {
    if (refetch) P.lastTry = 0;
    scheduleSave(); computePrayer(true); renderPrayerSettings();
  }
  function wirePrayer() {
    $('prayerChip').addEventListener('click', () => openSheet('dlgPrayer'));
    $('selCountry').addEventListener('change', e => {
      const v = e.target.value;
      if (v === 'custom') { if (!S.prayer.custom.tz) { toast('اضغط «تحديد موقعي الحالي» لاستخدام موقع مخصص'); renderPrayerSettings(); return; } S.prayer.mode = 'custom'; }
      else {
        const c = MData.COUNTRIES.find(x => x.id === v); if (!c) return;
        S.prayer.mode = 'city'; S.prayer.countryId = c.id; S.prayer.regionIdx = 0; S.prayer.cityIdx = 0; S.prayer.method = c.method;
      }
      prayerChanged(true);
    });
    $('selRegion').addEventListener('change', e => { S.prayer.regionIdx = parseInt(e.target.value, 10) || 0; S.prayer.cityIdx = 0; prayerChanged(true); });
    $('selCity').addEventListener('change', e => { S.prayer.cityIdx = parseInt(e.target.value, 10) || 0; prayerChanged(true); });
    $('selMethod').addEventListener('change', e => { if (MData.METHODS[e.target.value]) { S.prayer.method = e.target.value; prayerChanged(true); } });
    $('selAsr').addEventListener('change', e => { S.prayer.asr = e.target.value === 'hanafi' ? 'hanafi' : 'standard'; prayerChanged(true); });
    $('selHighLat').addEventListener('change', e => { S.prayer.highLat = ['angle', 'middle', 'seventh'].includes(e.target.value) ? e.target.value : 'angle'; prayerChanged(false); });
    $('selSource').addEventListener('change', e => { S.prayer.source = e.target.value === 'local' ? 'local' : 'auto'; prayerChanged(true); });
    $('btnGeo').addEventListener('click', () => {
      if (!navigator.geolocation) { $('geoNote').textContent = 'تحديد الموقع غير مدعوم هنا. اختر مدينتك يدويًا.'; return; }
      $('geoNote').textContent = 'جارٍ تحديد الموقع…';
      navigator.geolocation.getCurrentPosition(pos => {
        const lat = Math.round(pos.coords.latitude * 1000) / 1000, lon = Math.round(pos.coords.longitude * 1000) / 1000;
        if (!(Math.abs(lat) <= 90 && Math.abs(lon) <= 180)) return;
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
        const near = MData.nearestCity(lat, lon);
        let name = 'موقعي الحالي';
        if (near && near.km < 40) { const c = MData.findCity(near.countryId, near.regionIdx, near.cityIdx); name = 'قرب ' + c.name; const ct = MData.COUNTRIES.find(x => x.id === near.countryId); if (ct) S.prayer.method = ct.method; }
        S.prayer.custom = { name, lat, lon, tz }; S.prayer.mode = 'custom';
        $('geoNote').textContent = 'تم تحديد الموقع (' + fmt(lat) + '، ' + fmt(lon) + ') — المنطقة الزمنية: ' + tz + '. لم يُحفظ إلا على جهازك.';
        prayerChanged(true);
      }, err => {
        $('geoNote').textContent = err && err.code === 1 ? 'لم يُمنح إذن الموقع. يمكنك اختيار المدينة يدويًا.' : 'تعذّر تحديد الموقع الآن. اختر مدينتك يدويًا.';
      }, { enableHighAccuracy: false, timeout: 15000, maximumAge: 600000 });
    });
    window.addEventListener('online', () => { P.lastTry = 0; if (P.loc) ensureFetched(P.loc); });
  }

  /* ---------- التنبيهات ---------- */
  let webTimers = [];
  function notifSupport() {
    if (AB) return 'native';
    if (!('Notification' in window) || IS_ARTIFACT) return 'none';
    return 'web';
  }
  function notifNote() {
    const sup = notifSupport();
    if (sup === 'native') return 'تُجدول التنبيهات عبر نظام أندرويد (AlarmManager) وتصل حتى مع إغلاق التطبيق. قد يؤخرها وضع توفير البطارية في بعض الأجهزة.';
    if (sup === 'none') return 'متصفحك أو بيئة المعاينة الحالية لا تدعم الإشعارات. ثبّت التطبيق أو استخدم تطبيق أندرويد/iOS للتنبيهات.';
    return 'تنبيه صريح: في نسخة الويب تُعرض التنبيهات فقط ما دام التطبيق مفتوحًا أو باقيًا في الذاكرة؛ قد لا تصل إذا أُغلق التطبيق أو أوقفه النظام (خصوصًا على آيفون). للتنبيهات الموثوقة خارج التطبيق استخدم تطبيق أندرويد أو iOS.';
  }
  function zonedWall(y, m, d, hh, mm, tz) {
    let t = Date.UTC(y, m - 1, d, hh, mm);
    for (let i = 0; i < 2; i++) t = Date.UTC(y, m - 1, d, hh, mm) - MPrayer.tzOffsetMin(new Date(t), tz) * 60000;
    return t;
  }
  function upcomingEvents(days) {
    const n = S.notify, loc = currentLoc(), now = Date.now(), ev = [];
    for (let i = 0; i < days; i++) {
      const date = new Date(now + i * DAY_MS);
      const t = getDay(date, loc).t, dk = MPrayer.dayKey(date, loc.tz), [y, m, d] = dk.split('-').map(Number);
      MData.PRAYERS.forEach(p => {
        const cfg = n.prayers[p.id]; if (!cfg || !cfg.on) return;
        const at = t[p.id].getTime() - cfg.before * 60000;
        const title = cfg.before ? 'بعد ' + fmt(cfg.before) + ' دقائق: ' + (p.id === 'sunrise' ? 'الشروق' : 'صلاة ' + p.name) : (p.id === 'sunrise' ? 'حان وقت الشروق' : 'حان الآن وقت صلاة ' + p.name);
        ev.push({ at, title, body: loc.name + ' — ' + fmtTime(t[p.id], loc.tz), mode: cfg.mode, tag: p.id + '-' + dk });
      });
      if (n.morning.on) { const [hh, mm] = n.morning.time.split(':').map(Number); ev.push({ at: zonedWall(y, m, d, hh, mm, loc.tz), title: 'أذكار الصباح', body: 'حان وقت أذكار الصباح', mode: 'sound', tag: 'am-' + dk }); }
      if (n.evening.on) { const [hh, mm] = n.evening.time.split(':').map(Number); ev.push({ at: zonedWall(y, m, d, hh, mm, loc.tz), title: 'أذكار المساء', body: 'حان وقت أذكار المساء', mode: 'sound', tag: 'pm-' + dk }); }
      if (n.istighfar.on) for (let mins = 9 * 60; mins <= 21 * 60; mins += n.istighfar.every) ev.push({ at: zonedWall(y, m, d, Math.floor(mins / 60), mins % 60, loc.tz), title: 'أستغفر الله', body: 'تذكير لطيف بالاستغفار', mode: 'silent', tag: 'is-' + dk + '-' + mins });
    }
    return ev.filter(e => e.at > now + 5000).sort((a, b) => a.at - b.at);
  }
  function scheduleNotifications() {
    webTimers.forEach(clearTimeout); webTimers = [];
    const sup = notifSupport();
    if (!S.notify.enabled) { if (sup === 'native') { try { AB.cancelNotifications(); } catch (e) { /* تجاهل */ } } return; }
    if (sup === 'native') {
      try { AB.scheduleNotifications(JSON.stringify(upcomingEvents(7).slice(0, 150))); } catch (e) { /* تجاهل */ }
      return;
    }
    if (sup !== 'web' || Notification.permission !== 'granted') return;
    upcomingEvents(2).filter(e => e.at - Date.now() < 36 * 3600000).forEach(e => {
      webTimers.push(setTimeout(() => showWebNotification(e), e.at - Date.now()));
    });
  }
  async function showWebNotification(e) {
    const opts = { body: e.body, tag: e.tag, icon: 'icons/icon-192.png', badge: 'icons/icon-96.png', silent: e.mode === 'silent', lang: 'ar', dir: 'rtl' };
    if (e.mode === 'vibrate') opts.vibrate = [200, 100, 200];
    try {
      const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration();
      if (reg) await reg.showNotification(e.title, opts); else new Notification(e.title, opts);
    } catch (err) { /* تجاهل */ }
    if (!document.hidden && e.mode === 'sound') Audio.alert(S.notify.volume);
  }
  function renderNotifSettings() {
    const n = S.notify;
    $('notifOn').checked = n.enabled; $('notifQuick').checked = n.enabled;
    $('notifNote').textContent = notifNote();
    const box = $('notifPrayers'); clear(box);
    MData.PRAYERS.forEach(p => {
      const c = n.prayers[p.id];
      const sw = h('input', { type: 'checkbox', role: 'switch', 'aria-label': 'تنبيه ' + p.name }); sw.checked = c.on;
      sw.addEventListener('change', () => { c.on = sw.checked; notifChanged(); });
      const before = h('select', { 'aria-label': 'وقت التنبيه لـ' + p.name });
      [[0, 'عند الدخول'], [5, 'قبل ٥ د'], [10, 'قبل ١٠ د'], [15, 'قبل ١٥ د'], [30, 'قبل ٣٠ د']].forEach(([v, t]) => before.append(h('option', { value: String(v), text: t })));
      before.value = String(c.before); before.addEventListener('change', () => { c.before = [0, 5, 10, 15, 30].includes(+before.value) ? +before.value : 0; notifChanged(); });
      const mode = h('select', { 'aria-label': 'نوع التنبيه لـ' + p.name });
      [['sound', 'صوت'], ['vibrate', 'اهتزاز'], ['silent', 'صامت']].forEach(([v, t]) => mode.append(h('option', { value: v, text: t })));
      mode.value = c.mode; mode.addEventListener('change', () => { c.mode = ['sound', 'vibrate', 'silent'].includes(mode.value) ? mode.value : 'sound'; notifChanged(); });
      box.append(h('div', { class: 'np-row' }, h('label', { class: 'switch-row' }, h('span', { text: p.name }), sw), before, mode));
    });
    $('remMorning').checked = n.morning.on; $('remMorningT').value = n.morning.time;
    $('remEvening').checked = n.evening.on; $('remEveningT').value = n.evening.time;
    $('notifVol').value = n.volume;
    $('remIstighfar').checked = n.istighfar.on; $('remIstighfarE').value = String(n.istighfar.every);
  }
  function notifChanged() { scheduleSave(); scheduleNotifications(); }
  async function enableNotifications(on) {
    if (!on) { S.notify.enabled = false; notifChanged(); return; }
    const sup = notifSupport();
    if (sup === 'none') { $('notifOn').checked = false; toast('الإشعارات غير مدعومة هنا'); return; }
    if (sup === 'native') {
      window.MasbahatiNative.onPermission = granted => {
        S.notify.enabled = !!granted; $('notifOn').checked = !!granted; notifChanged();
        if (!granted) toast('لم يُمنح إذن الإشعارات. يمكنك تفعيله من إعدادات النظام.');
      };
      try { AB.requestNotificationPermission(); } catch (e) { $('notifOn').checked = false; }
      return;
    }
    let p = Notification.permission;
    if (p === 'default') { try { p = await Notification.requestPermission(); } catch (e) { p = 'denied'; } }
    if (p !== 'granted') { $('notifOn').checked = false; S.notify.enabled = false; toast('لم يُمنح إذن الإشعارات. يمكنك تفعيله من إعدادات المتصفح.'); return; }
    S.notify.enabled = true; notifChanged(); toast('فُعّلت التنبيهات');
  }
  function wireNotif() {
    $('notifOn').addEventListener('change', e => enableNotifications(e.target.checked).then(() => { $('notifQuick').checked = S.notify.enabled; }));
    $('notifQuick').addEventListener('change', e => { $('notifOn').checked = e.target.checked; enableNotifications(e.target.checked).then(() => { $('notifQuick').checked = $('notifOn').checked = S.notify.enabled; if (S.notify.enabled) $('notifGroup').open = true; }); });
    const tm = (el, obj) => el.addEventListener('change', () => { if (/^([01]\d|2[0-3]):[0-5]\d$/.test(el.value)) { obj.time = el.value; notifChanged(); } });
    $('remMorning').addEventListener('change', e => { S.notify.morning.on = e.target.checked; notifChanged(); });
    $('remEvening').addEventListener('change', e => { S.notify.evening.on = e.target.checked; notifChanged(); });
    $('remIstighfar').addEventListener('change', e => { S.notify.istighfar.on = e.target.checked; notifChanged(); });
    tm($('remMorningT'), S.notify.morning); tm($('remEveningT'), S.notify.evening);
    $('remIstighfarE').addEventListener('change', e => { const v = +e.target.value; S.notify.istighfar.every = [60, 120, 180, 240].includes(v) ? v : 120; notifChanged(); });
    $('notifVol').addEventListener('change', e => { S.notify.volume = ['low', 'mid', 'high'].includes(e.target.value) ? e.target.value : 'high'; notifChanged(); Audio.alert(S.notify.volume); });
    $('btnTestNotif').addEventListener('click', async () => {
      const sup = notifSupport();
      if (sup === 'native') { try { AB.testNotification(); } catch (e) { /* تجاهل */ } return; }
      Audio.alert(S.notify.volume);
      if (sup === 'none' || Notification.permission !== 'granted') { toast('هذا صوت التنبيه. فعّل التنبيهات ليظهر الإشعار أيضًا.'); return; }
      showWebNotification({ title: 'مسبحتي — تجربة تنبيه', body: 'هكذا سيظهر تنبيه الصلاة', mode: 'sound', tag: 'test' });
    });
  }

  /* ---------- التثبيت (PWA) ---------- */
  let deferredPrompt = null;
  const standalone = () => (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  function renderInstall() {
    $('btnInstallNow').hidden = !deferredPrompt;
    $('installState').textContent = AB ? 'أنت تستخدم تطبيق أندرويد الأصلي.' : standalone() ? 'التطبيق مثبّت ويعمل الآن كتطبيق مستقل.' : deferredPrompt ? 'متصفحك يدعم التثبيت المباشر.' : 'إن لم يظهر زر التثبيت فاتبع الخطوات المصورة لجهازك.';
  }
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; renderInstall(); });
  window.addEventListener('appinstalled', () => { deferredPrompt = null; renderInstall(); toast('تم تثبيت التطبيق'); });

  /* ---------- جسر أندرويد ---------- */
  window.MasbahatiNative = window.MasbahatiNative || {};
  let syncT = 0;
  function androidSync() {
    if (!AB) return;
    clearTimeout(syncT);
    syncT = setTimeout(() => {
      const d = cur(), st = S.settings;
      try {
        AB.syncState(JSON.stringify({ id: d.id, text: d.text, count: d.count, beads: st.beads, material: st.material, color: st.beadColor || MData.MATERIALS[st.material].color, thread: st.threadColor, tassel: st.tasselColor, metal: st.metal, bg: bgBase, sound: st.sound, haptics: st.haptics }));
      } catch (e) { /* تجاهل */ }
    }, 250);
  }
  function consumeWallpaper() {
    if (!AB || !AB.consumeWallpaperCounts) return;
    let arr;
    try { arr = JSON.parse(AB.consumeWallpaperCounts() || '[]'); } catch (e) { return; }
    if (!Array.isArray(arr)) return;
    let changed = false;
    arr.slice(0, 500).forEach(x => {
      if (!x || typeof x.id !== 'string' || typeof x.d !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(x.d)) return;
      const d = S.dhikr.find(z => z.id === x.id); const n = Math.floor(Number(x.n));
      if (!d || !(n >= 1 && n <= 100000)) return;
      d.count = Math.min(1e9, d.count + n); changed = true;
      if (S.settings.stats) { const r = S.history[x.d] || (S.history[x.d] = {}); r[d.id] = (r[d.id] || 0) + n; }
    });
    if (changed) { scene.setCount(cur().count, 'snap'); renderCounter(false); saveNow(); }
    androidSync();
  }

  /* ---------- الإقلاع ---------- */
  async function boot() {
    const t0 = performance.now();
    setLocale();
    if (S.settings.bg.type === 'image') await loadBgImage();
    if (S.settings.bg.type === 'image' && !bgImage) S.settings.bg.type = 'auto';
    applyAppearance();
    scene = new MBeads.Scene($('stage'), {
      commit: () => commit(),
      blocked: () => anyDialogOpen(),
      onTouchStart: () => { if (S.settings.sound) Audio.unlock(); }
    });
    scene.count = cur().count;
    scene.configure(sceneConfig());
    renderCounter(false);
    layoutReserve();
    wireSheets(); buildSettingsStatic(); wireSettings(); wirePrayer(); wireNotif();
    openers.dlgDhikr = renderDhikrList; openers.dlgAdhkar = renderAdhkar; openers.dlgStats = renderStats;
    openers.dlgSettings = () => { renderSettings(); }; openers.dlgInstall = renderInstall;
    openers.dlgPrayer = () => { renderPrayerSettings(); setTimeout(() => { renderPrayer(); prayerTick(); }, 0); };
    $('btnWallpaper').hidden = !(AB || IS_ANDROID_WEB);
    $('btnUndo').addEventListener('click', undo);
    $('btnReset').addEventListener('click', resetCounter);
    $('btnDhikr').addEventListener('click', () => openSheet('dlgDhikr'));
    $('btnCount').addEventListener('click', () => { if (S.settings.sound) Audio.unlock(); commit(); });
    document.addEventListener('keydown', e => {
      if (anyDialogOpen() || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = (e.target && e.target.tagName) || '';
      if (['INPUT', 'SELECT', 'TEXTAREA', 'BUTTON', 'A', 'SUMMARY', 'LABEL'].includes(tag)) return;
      if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowDown') { e.preventDefault(); if (S.settings.sound) Audio.unlock(); commit(); }
      else if (e.key === 'Backspace') { e.preventDefault(); undo(); }
    });
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => { scene.resize(false); layoutReserve(); }) : null;
    if (ro) ro.observe($('app')); else window.addEventListener('resize', () => { scene.resize(false); layoutReserve(); });
    document.addEventListener('visibilitychange', () => {
      scene.setVisible(!document.hidden);
      if (document.hidden) saveNow(); else { consumeWallpaper(); prayerTick(); }
    });
    window.addEventListener('pagehide', saveNow);
    if (mqDark) (mqDark.addEventListener ? mqDark.addEventListener('change', () => settingsChanged(true)) : mqDark.addListener(() => settingsChanged(true)));
    if (mqMotion) (mqMotion.addEventListener ? mqMotion.addEventListener('change', () => settingsChanged(true)) : mqMotion.addListener(() => settingsChanged(true)));
    window.addEventListener('storage', e => { if (e.key === MStore.KEY && e.newValue) { S = MStore.load(); setLocale(); applyAppearance(); rebuildScene(); renderCounter(false); } });
    computePrayer(true); prayerTick();
    consumeWallpaper(); androidSync();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => layoutReserve());
    const wait = Math.max(0, 650 - (performance.now() - t0));
    setTimeout(() => { $('splash').classList.add('out'); }, wait);
    // عامل الخدمة للعمل دون إنترنت
    if ('serviceWorker' in navigator && !IS_ARTIFACT && !AB && document.querySelector('link[rel=manifest]') && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('sw.js', { scope: './' }).catch(() => {});
    }
    if (!MStore.isStorageOk()) toast('تنبيه: التخزين المحلي غير متاح؛ لن تُحفظ العدادات بعد الإغلاق.');
    window.__masbahati = { state: () => S, scene: () => scene, commit, undo, events: upcomingEvents, prayer: () => P };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
