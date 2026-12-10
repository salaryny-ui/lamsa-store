// بيانات تجريبية للمتجر: التصنيفات والمنتجات (الأسعار بالشيكل). مصادر الصور في CREDITS.md
const CATEGORIES = [
  { id: 'necklaces', name: 'القلائد', note: 'لؤلؤ وفضة وأحجار' },
  { id: 'bracelets', name: 'الأساور', note: 'فضة وخرز' },
  { id: 'rings', name: 'الخواتم', note: 'ذهب وفضة وألماس' },
  { id: 'earrings', name: 'الأقراط', note: 'متدلية وأطقم' },
  { id: 'watches', name: 'الساعات', note: 'كلاسيكية وذكية' },
  { id: 'sunglasses', name: 'النظارات الشمسية', note: 'حماية بأناقة' },
]

const img = (n) => `images/products/p${n}.jpg`

const PRODUCTS = [
  { id: 1, name: 'قلادة بأحجار كريمة ملوّنة', category: 'necklaces', price: 390, badge: 'الأكثر طلبًا', image: img(1), material: 'فضة عيار 925 وأحجار ملوّنة', warranty: 'سنة', description: 'قلادة راقية بسلسلة رفيعة وتدرّج من الأحجار الملوّنة، تمنح إطلالة المساء لمسة فخمة دون مبالغة.' },
  { id: 2, name: 'عقد لؤلؤ طبيعي', category: 'necklaces', price: 520, image: img(2), material: 'لؤلؤ مياه عذبة', warranty: 'سنة', description: 'عقد كلاسيكي من حبات اللؤلؤ المتناسقة بقفل فضي، قطعة خالدة تناسب كل المناسبات.' },
  { id: 3, name: 'عقد لؤلؤ طويل', category: 'necklaces', price: 610, badge: 'جديد', image: img(3), material: 'لؤلؤ مياه عذبة', warranty: 'سنة', description: 'عقد لؤلؤ بطول مزدوج يمكن ارتداؤه لفة واحدة أو لفّتين حسب الإطلالة.' },
  { id: 4, name: 'قلادة فضة بحجر العقيق', category: 'necklaces', price: 240, image: img(4), material: 'فضة مطروقة وعقيق أحمر', warranty: '6 أشهر', description: 'قلادة بتصميم هندسي من الفضة المطروقة يتوسطها حجر عقيق أحمر مصقول.' },
  { id: 5, name: 'سوار فضة مطروق', category: 'bracelets', price: 210, image: img(5), material: 'فضة عيار 925', warranty: '6 أشهر', description: 'سوار عريض مفتوح من الفضة المطروقة يدويًا، يعكس الضوء بلمسة عصرية.' },
  { id: 6, name: 'سوار خرز ملوّن', category: 'bracelets', price: 65, badge: 'هدية', image: img(6), material: 'خرز زجاجي منسوج', warranty: '3 أشهر', description: 'سوار منسوج يدويًا من الخرز الملوّن بنقوش هندسية، خفيف ومناسب للاستخدام اليومي.' },
  { id: 7, name: 'سوار سلسلة فضية', category: 'bracelets', price: 150, image: img(7), material: 'فضة مؤكسدة', warranty: '6 أشهر', description: 'سوار سلسلة بحلقات منقوشة وقفل آمن، يُلبس منفردًا أو مع ساعة.' },
  { id: 8, name: 'خاتم ألماس ذهبي', category: 'rings', price: 1450, badge: 'قطعة فاخرة', image: img(8), material: 'ذهب عيار 18 وألماس', warranty: 'سنتان', description: 'خاتم خطوبة كلاسيكي بفص ألماس منفرد على حلقة من الذهب الأصفر.' },
  { id: 9, name: 'خاتم فضة عريض', category: 'rings', price: 180, image: img(9), material: 'فضة عيار 925', warranty: '6 أشهر', description: 'خاتم عريض بطبقات متعددة ونقش ناعم، تصميم جريء للإطلالات اليومية.' },
  { id: 10, name: 'خاتم فضة ملتفّ', category: 'rings', price: 120, image: img(10), material: 'فضة عيار 925', warranty: '6 أشهر', description: 'خاتم بتصميم ملتفّ مستوحى من أغصان الشجر، قابل لتعديل المقاس.' },
  { id: 11, name: 'خاتم ذهبي بحجر الأوبال', category: 'rings', price: 980, image: img(11), material: 'ذهب عيار 18 وأوبال', warranty: 'سنة', description: 'خاتم ذهبي يحتضن حجر أوبال بألوان الأزرق والأخضر المتلألئة مع فص لامع.' },
  { id: 12, name: 'أقراط ذهبية متدلية', category: 'earrings', price: 430, badge: 'الأكثر طلبًا', image: img(12), material: 'ذهب عيار 18', warranty: 'سنة', description: 'أقراط ذهبية منقوشة بتفاصيل متدلية، مستوحاة من الحليّ الشرقية التقليدية.' },
  { id: 13, name: 'طقم أقراط ملوّنة', category: 'earrings', price: 95, image: img(13), material: 'فضة وأحجار ملوّنة', warranty: '3 أشهر', description: 'مجموعة أقراط صغيرة بأحجار ملوّنة لتنسيق مختلف كل يوم.' },
  { id: 14, name: 'ساعة فضية كلاسيكية', category: 'watches', price: 560, image: img(14), material: 'ستانلس ستيل', warranty: 'سنتان', description: 'ساعة رجالية بمينا أسود وأرقام رومانية وسوار معدني فضي مقاوم للماء.' },
  { id: 15, name: 'ساعة كرونوغراف ذهبية', category: 'watches', price: 890, badge: 'الأكثر طلبًا', image: img(15), material: 'ستانلس ستيل مطلي', warranty: 'سنتان', description: 'ساعة كرونوغراف بثلاث موانئ فرعية وسوار ذهبي-فضي، تجمع الرياضة والأناقة.' },
  { id: 16, name: 'ساعة بسوار جلدي', category: 'watches', price: 340, image: img(16), material: 'جلد طبيعي', warranty: 'سنة', description: 'ساعة بطابع عتيق وسوار جلدي مدرّز، مناسبة للإطلالات الكلاسيكية.' },
  { id: 17, name: 'ساعة ذكية', category: 'watches', price: 690, badge: 'جديد', image: img(17), material: 'ألومنيوم وسوار معدني', warranty: 'سنة', description: 'ساعة ذكية تتابع النشاط والنوم ونبض القلب وتعرض الإشعارات، بشاشة ملوّنة.' },
  { id: 18, name: 'نظارة شمسية بتصميم الطيار', category: 'sunglasses', price: 260, image: img(18), material: 'إطار معدني وعدسات مستقطبة', warranty: 'سنة', description: 'نظارة بتصميم الطيار الكلاسيكي وعدسات داكنة مستقطبة تحمي من الأشعة فوق البنفسجية.' },
  { id: 19, name: 'نظارة طيار بإطار ذهبي', category: 'sunglasses', price: 290, image: img(19), material: 'إطار ذهبي وعدسات بنية', warranty: 'سنة', description: 'إطار ذهبي رفيع وعدسات بلون بني دافئ، إطلالة صيفية أنيقة.' },
  { id: 20, name: 'نظارة بعدسات زرقاء عاكسة', category: 'sunglasses', price: 220, image: img(20), material: 'إطار معدني وعدسات عاكسة', warranty: '6 أشهر', description: 'نظارة شمسية بعدسات زرقاء عاكسة تناسب الأيام المشمسة والرحلات.' },
]
