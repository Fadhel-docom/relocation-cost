# سجل مقارنة المنافسين — Relocation Cost

## Addendum — focused calculator-page audit (2026-10-27 UTC)

> Scope: public page content and exposed form structure only. No form was submitted, no personal data entered, and no claim is made that a full interactive estimate flow was completed.

### GoodMigrations — moving-cost calculator
- **Official page:** https://goodmigrations.com/moving-cost-calculator/ (checked 2026-10-27).
- The page publishes cost bands by distance and home-size category directly before asking for contact details: <50 miles, 250 miles, 500–1,000 miles, and >2,000 miles; the table includes Studio/1-bedroom, 2–3 bedrooms, and 3+ bedrooms.
- It explicitly labels the values as ballpark estimates based on historical pricing and warns that they may not reflect a user's actual cost. The page discusses added cost drivers such as date, packing, extra services, supplies, storage/valuation, and travel expenses.
- The page also shows “Moving from” / “Moving to” fields and a “Compare movers” label (Claude's re-read on 2026-10-27: the page text does not say whether these fields take city names, ZIP codes, or both; the earlier “City-or-ZIP” wording was not confirmed).
- Claude re-read of this page on 2026-10-27 confirmed the distance categories, the home-size categories, the “ballpark estimates based on historical pricing” label and the cost drivers listed above. The public text did not expose a completed personalized estimate without progressing through the form, so no personalized result was tested.
- **Competitive lesson:** visible ranges give visitors an immediate baseline; the caveat is adjacent to the numbers. Relocation Cost should keep assumptions and uncertainty next to its estimate, but should not copy GoodMigrations' historical price bands without validating their source, recency, and comparability.

### Allied Van Lines — long-distance moving calculator
- **Official page:** https://www.allied.com/moving-resources/tools-forms/long-distance-moving-calculator (checked 2026-10-27).
- **Verification status (Claude, 2026-10-27):** NOT independently confirmed. This page was not fetchable from Claude's session (URL not on the allowlist). Allied's Tools/Forms index page does list this calculator and says it helps factor in the variables of long-distance pricing, but it does not state the calculator's inputs or outputs. Everything in this Allied section below comes from ChatGPT's read of the page and should be treated as unverified until a second read.
- The exposed flow is multi-step (per ChatGPT's read, unverified): origin/destination addresses, move timing, home type and bedroom count, then a contact step requesting name, email, and phone before submission. The page's explanatory text says distance, home size, and estimated shipment weight affect the estimate; it also says a specialist may follow up for a more precise quote.
- The page exposes an “InstaQuote” section and options for processing/volume, but no result was generated during this audit because that would require completing the flow and supplying contact information. Do not describe the flow as a fully tested interactive quote.
- The same page publishes general cost ranges and explains additional variables, including packing, special handling, storage, vehicle transport, timing, and day of week. These are the company's own claims and figures, not independent market benchmarks.
- **Competitive lesson:** a lead-generation quote flow is not the same product as an anonymous planning calculator. Relocation Cost can differentiate by returning an immediate, no-contact planning estimate and explaining its assumptions clearly; don't add a lead form just to imitate a mover.

### Decision
- No product/code change is justified by these two page reviews alone. Keep the existing scope: transparent, immediate planning estimates; no fabricated market averages; no new lead-capture step.
- This closes the **textual page-review gap** for these calculator pages, but not the originally requested full interactive usability audit. A human/authorized browser session would still be needed to test all steps, validation, error handling, and the final quote behavior without submitting personal data.

الهدف: بناء قائمة موثقة من 20 منافسًا قويًا أو بديلًا مباشرًا، ثم استخراج أفكار قابلة للتطبيق دون نسخ المحتوى أو التصميم.

## قواعد البحث
- لا تُدرج موقعًا لمجرد أنه مشهور؛ وضّح صلته بتخطيط الانتقال أو تقدير التكلفة أو سوق خدمات النقل.
- افحص الحاسبة والمدخلات والنتائج والشفافية ومصادر الأسعار والخطوات التالية وتجربة الهاتف والثقة والسرعة والوصول والبنية الداخلية وميزات الحفظ/المشاركة.
- سجّل تاريخ الفحص والرابط المباشر والسوق ونوع الخدمة. ميّز بين ما تمت معاينته وما استنتجته من صفحات عامة.
- لا تنسخ نصوص المنافسين أو أصولهم. استخرج مبدأً عامًا ثم صمّم تطبيقًا أصليًا يناسب المستخدمين.
- لا تنفذ فكرة لمجرد وجودها لدى منافس؛ قيّم أثرها وتكلفتها ومخاطرها وملاءمتها للمشروع.
- يجب أن تستند الادعاءات عن ميزات المنافسين إلى مصدر يمكن فتحه. لا تخمّن البيانات.
- حدود الجولة الأولى (2026-10-24): تمت مراجعة النص المنشور والصفحات المتاحة عبر نتائج البحث، لا اختبار تفاعلي كامل داخل المتصفح. لا توجد قياسات سرعة أو إمكانية وصول موثقة في هذه الجولة.

## جدول التقييم (20 من 20 منافسًا موثقًا بتاريخ 2026-10-24؛ مراجعة نصية فقط ما لم يُذكر غير ذلك)
| # | المنافس / الرابط | سبب اختياره | ما تم فحصه وتاريخه | نقاط القوة المثبتة | فرص لنا | فكرة قابلة للتطبيق | الأثر | الجهد | الأولوية |
|---|---|---|---|---|---|---|---|---|---|
| 1 | [moveBuddha Moving Cost Calculator](https://www.movebuddha.com/moving-cost-calculator/) | منافس مباشر بارز لحاسبة تكاليف الانتقال في الولايات المتحدة | صفحة الحاسبة والنص الظاهر في نتائج البحث؛ 2026-10-24 | يعرض مدخلات موقع الانطلاق والوصول وحجم الانتقال وتاريخه؛ يذكر تقديرات دون بريد إلكتروني؛ يقارن النقل الاحترافي والحاويات وشاحنات الإيجار؛ يشرح منهجية البيانات وحدود التقدير | لا ندّعي تكافؤ الدقة دون بيانات معايرة خاصة بنا | مقارنة سيناريوهات DIY / truck + labor / full-service مع شرح الفروق والافتراضات | مرتفع | متوسط/عالٍ | P1 |
| 2 | [Moving.com Moving Cost Calculator](https://www.moving.com/movers/moving-cost-calculator.asp) | حاسبة مباشرة ومرجع لمعلومات تكاليف النقل | صفحة الحاسبة والجداول والنص الظاهر؛ 2026-10-24 | يعرض نطاقات سعرية وأمثلة حسب حجم المنزل والمسافة وخدمات التعبئة، ويربط التقدير بخيارات طلب عروض | إبقاء التخطيط شفافًا وغير مشروط بإرسال بيانات الاتصال | إظهار نطاق تخطيط مع فصل المصدر المنشور عن الافتراض وتوضيح ما لا يشمله التقدير | مرتفع | متوسط | P1 |
| 3 | [Move.org Moving Costs](https://www.move.org/moving-costs/) | ناشر متخصص في أدلة تكاليف الانتقال | صفحة تقدير التكلفة ومعلومات المنهجية الظاهرة؛ 2026-10-24 | يربط تقدير التكلفة بمصادر بيانات ومراجعة تحريرية، ويشرح اختلاف السعر حسب ظروف الانتقال ويبرز إشارات الثقة | دمج الشرح المفيد داخل مسار الحاسبة دون إطالة مربكة | إظهار رابط المنهجية بجوار النتيجة وقائمة بالعوامل التي قد تغيّر التكلفة وخطوات للتحقق من عروض الأسعار | متوسط/مرتفع | منخفض/متوسط | P1 |
| 4 | [HireAHelper Moving Cost Calculator](https://www.hireahelper.com/moving-cost-calculator/) | سوق خدمات نقل وعمالة؛ حاسبة وجداول تكاليف منشورة | نص الصفحة عبر WebFetch (قراءة نصية، دون اختبار تفاعلي)؛ 2026-10-24 | مدخلات المسافة وحجم المنزل؛ ثلاثة خيارات (شاحنة إيجار / حاوية / خدمة كاملة) مع تكلفة إضافة عمال للتحميل والتفريغ؛ جداول ثابتة للمسافات المحلية والطويلة وأجور العمال بالساعة؛ قسم منهجية يسمّي قاعدة البيانات المصدر (ادعاء من الموقع نفسه، لم نتحقق منه)؛ قائمة رسوم إضافية محتملة (حمل طويل، سلالم، تخزين، أغراض خاصة) وتوصية بهامش 10% | لدينا أصلًا هامش 10% وقسم «تكاليف ينساها الناس» وصفحة المنهجية؛ لا فجوة كبيرة هنا | لا فكرة جديدة ذات أولوية؛ يؤكد صواب اتجاه الشفافية الحالي | متوسط | — | لا إجراء |
| 5 | [U-Pack Moving Cost Calculator](https://www.upack.com/moving-cost-calculator) | ناقل مباشر للمسافات الطويلة؛ مقالة تقدير تكلفة | نص المقالة (مؤرخة 2026-04-29 حسب الصفحة) عبر WebFetch؛ 2026-10-24. أول رابط جرّبته (`/moving-resources/moving-cost-calculator`) فشل، فاستخدمت الرابط الظاهر في نتائج البحث | لا توجد حاسبة مستقلة بل نموذج عرض سعر؛ يوضح ما يشمله السعر وما لا يشمله (مواد التعبئة وسفر الأشخاص)؛ يوصي بميزانية إضافية للطوارئ ويربط بدليل ميزانية | لدينا قسم «ما الذي يشمله تقديرنا» (اليوم 10)، فالفكرة مغطاة | فصل صريح بين «تكلفة النقل» و«ما لا يشمله أي عرض» موجود لدينا؛ لا جديد | متوسط | — | لا إجراء |
| 6 | [PODS Moving Costs](https://www.pods.com/en-us/moving-services/moving-costs) | شركة حاويات نقل مباشرة؛ بديل واقعي للشاحنة والنقل الكامل | صفحة الأسعار وعوامل التكلفة وأحجام الحاويات المنشورة؛ 2026-10-24، قراءة نصية عبر نتائج البحث دون اختبار تفاعلي | يشرح أن السعر يتأثر بعدد/حجم الحاويات والمسافة والموعد والموسم؛ يربط أحجام الحاويات بمساحات منزلية تقريبية؛ يوضح المرونة في التخزين والدفع المرحلي وما يتطلب عرض سعر شخصيًا | لا نملك حاليًا تقديرًا منفصلًا لحاويات النقل؛ يجب ألا نمثل سعر شركة واحدة على أنه متوسط سوق | إضافة عامل «حاوية/تخزين» إلى مقارنة السيناريوهات مستقبلًا فقط إذا توفر مصدر بيانات صالح ومنهجية معلنة؛ حاليًا أولوية أدنى من موثوقية الحاسبة الحالية | متوسط | عالٍ | P2 مؤجل |
| 7 | [FreightWaves Checkpoint Moving Costs](https://www.freightwaves.com/checkpoint/moving-costs/) | حاسبة ومحتوى مقارنة حديث لتكاليف الانتقال | صفحة المقالة/الحاسبة والنطاقات النموذجية الظاهرة؛ 2026-10-24، قراءة نصية فقط | يصف مدخلات ZIP والموعد وحجم المنزل والخدمات الإضافية؛ يعرض مقارنة حسب نوع الخدمة وأمثلة نطاقات تكلفة؛ يذكر أن النطاقات اتجاهية وأن عروض الأسعار الملزمة تتطلب خطوة لاحقة | فرصة لشرح الفرق بين تقدير تخطيطي وعرض ملزم، وإظهار العوامل الإضافية التي قد تغيّر النتيجة | إبراز بطاقة «ما الذي قد يغيّر هذا التقدير؟» بجانب النتيجة، مع فصل الافتراضات عن الأسعار الموثقة؛ تجنب إضافة أسعار جديدة دون مصادر معايرة | مرتفع | منخفض/متوسط | P1 |
| 8 | [Extra Space Storage Moving Tools](https://www.extraspace.com/moving/tools/) | مجموعة أدوات متكاملة من جهة تخزين تخدم رحلة الانتقال | صفحة الأدوات العامة وأوصاف الحاسبات؛ 2026-10-24، قراءة نصية فقط، لم تُختبر الأدوات تفاعليًا | يجمع حاسبة تكلفة الانتقال مع حاسبة حجم الشاحنة ومواد التعبئة وتكلفة المعيشة؛ كل أداة تحل سؤالًا محددًا بدل حشر كل شيء في حاسبة واحدة | يمكن بناء تجربة انتقال مفيدة حول الحاسبة، لكن كثرة الأدوات الآن قد تشتت عن قيمة MVP | لا ننشئ أدوات متعددة الآن؛ نسجل فرصة لاحقة لاختبار أداة مكملة واحدة فقط إذا أظهرت بيانات الاستخدام حاجة فعلية | متوسط | متوسط/عالٍ | P3 مؤجل |
| 9 | [GoodMigrations: مقال «Best Moving Cost Calculators»](https://goodmigrations.com/blog/best-moving-cost-calculators/) | سوق/وسيط نقل أمريكي يقدّم حاسبة خاصة ويقيّم الحاسبات الأخرى | نص المقال عبر WebFetch (منشور 2025-06-10 حسب الصفحة)؛ 2026-10-24. **لم أفتح الحاسبة نفسها**، فمدخلاتها غير معروفة لي | المقال (وهو تقييم الموقع لنفسه ولغيره، وليس قياسًا مستقلًا) يعدّ إظهار السعر دون طلب بيانات الاتصال علامة جودة، ويوصي بالمقارنة بين حاسبتين أو ثلاث لكشف القيم الشاذة، ويعدّ شرح المنهجية والمدخلات التفصيلية (الرمز البريدي، حجم المنزل، التاريخ، نوع الخدمة) معيارًا للحاسبة الجيدة | لدينا حاسبة تعرض النتيجة بلا أي بيانات اتصال، لكن لا يوجد في `src` نص صريح يقول ذلك للزائر (بحث نصي على main 37284a4) | جملة قصيرة قرب زر الحساب: التقدير يظهر دون بريد أو تسجيل. لا تغيير في الحساب | متوسط | منخفض جدًا | P2 |
| 10 | [Allied Van Lines: Tools/Forms](https://allied.com/moving-resources/tools-forms) | ناقل وطني كبير؛ ما يقدّمه يوضح ما يتوقعه الزائر من ناقل | صفحة الأدوات عبر WebFetch؛ 2026-10-24 | أربع أدوات: حاسبة مواد تعبئة، وثلاث حاسبات تكلفة (مسافات طويلة، بين الولايات، عبر البلاد)؛ تعد الأخيرتان بتقدير مبني على حجم الشحنة والوجهة وعوامل أخرى؛ نماذج «طلب عرض» منفصلة عن الحاسبات | لدينا أصلًا دليل صناديق التعبئة (اليوم 20) وحاسبة تكلفة واحدة؛ لا فجوة تخص الميزانية | لا فكرة جديدة؛ يؤكد أن «حاسبة مواد التعبئة» أداة يتوقعها الزوار، ونحن نغطيها بدليل لا بأداة | متوسط | — | لا إجراء |
| 11 | Mayflower: مقالان ([تقدير التكلفة](https://www.mayflower.com/moving-tips/blog/estimate-moving-costs) و[كم يكلف النقل](https://www.mayflower.com/moving-tips/blog/how-much-do-movers-cost)) | ناقل وطني؛ محتوى تخطيطي يشرح عوامل السعر | نص المقالين عبر WebFetch (مؤرخان 2019-10-03 و2022-05-13 مع تعديل وصفي في أبريل 2026)؛ 2026-10-24 | لا أرقام أسعار في المقالين ولا حاسبة (رابط لطلب عرض فقط)؛ يعدّان من العوامل: المسافة، حجم النقل وغالبًا عدد الغرف، **الموسم** (يضع الذروة بين مايو ومنتصف سبتمبر)، الأغراض الخاصة، الإضافات (حماية، تعبئة، سلالم)؛ يقولان إن التقدير الأولي قد يُراجع إن تغيّرت الظروف؛ ينصحان بمقارنة عروض عدة شركات على قائمة خدمات موحدة | لدينا دليل «قراءة عرض السعر» بمصادر رسمية؛ **لا يرد لدينا أي ذكر لتأثير الموسم/التاريخ** على السعر (بحث نصي على `src`: لا نتائج) | فقرة بلا أرقام في الحاسبة والمنهجية: السعر الفعلي يتأثر بموسم الذروة، وهذا التقدير لا يعدّل حسب التاريخ | مرتفع (يمنع سوء فهم) | منخفض | P1 |
| 12 | [United Van Lines: دليل تكلفة النقل لمسافات طويلة](https://www.unitedvanlines.com/moving-services/long-distance/cost-of-a-long-distance-move) ومقال [النقل خارج الولاية](https://www.unitedvanlines.com/moving-tips/blog/how-much-does-it-cost-to-move-out-of-state) | ناقل وطني؛ يربط التكلفة بخيار DIY مقابل المحترفين | نص الصفحتين عبر WebFetch؛ المقال مؤرخ 2022-05-26 مع تعديل وصفي في أبريل 2026؛ 2026-10-24 | الدليل ليس حاسبة؛ يعرض نطاقين تقريبيين لمنزل 2–3 غرف و4–5 غرف **دون مصدر أو تاريخ أو منهجية** (لذلك لا نستخدم أرقامه)؛ يعدّد تكاليف DIY (وقود، وجبات، مبيت، شاحنة، مواد تعبئة، تخزين، إجازة من العمل، نقل حيوانات) وتكاليف إضافية (تخزين، شحن سيارة، حماية)؛ ينصح بتحديد موعد معاينة للأغراض عند طلب العرض ويحيل إلى مصدرين حكوميين لأسعار الوقود | لدينا حقول الوقود والتخزين ونفقات أخرى؛ **لا يوجد في حقول الحاسبة (تحققت من `src/pages/calculator.astro`) حقل مستقل للإجازة من العمل (دخل مفقود) ولا لنقل الحيوانات الأليفة ولا لشحن السيارة**؛ أقرب الحقول: «Travel» و«Packing / extras» و«Specialty items» | قبل أي إضافة: التحقق من حقول الحاسبة الحالية، ثم النظر في بنود «ينساها الناس» (حيوانات، سيارة، أيام عمل مفقودة) كسطر تذكير بلا أسعار | متوسط | منخفض | P2 |
| 13 | [North American Van Lines: Moving FAQs](https://www.northamerican.com/household-moving/faqs) | ناقل وطني؛ شرح حساب تكلفة النقل والفرق بين أنواع التقدير | صفحة الأسئلة الشائعة المنشورة؛ 2026-10-24، قراءة نصية عبر نتائج البحث | يشرح أن النقل بين الولايات يعتمد على الوزن والمسافة، ويسمي خدمات إضافية محتملة مثل التعبئة والصناديق الخاصة والتغطية والعمالة الإضافية؛ يشرح الفرق بين التقدير الملزم وغير الملزم | لدينا شرح عام للتقدير، لكن من المفيد أن يعرف الزائر أن السعر النهائي لدى الناقل قد يعتمد على الوزن الفعلي والخدمات المنفذة | تحسين توضيح حدود تقديرنا التخطيطي مقارنةً بتقدير ناقل يعتمد على الجرد والوزن؛ لا نضيف أرقام أسعار | مرتفع | منخفض | P1 |
| 14 | [Atlas Van Lines: FAQs](https://www.atlasvanlines.com/resources/faqs) | ناقل وطني؛ توضيح منهجية تقدير التكلفة | صفحة الأسئلة الشائعة المنشورة؛ 2026-10-24، قراءة نصية عبر نتائج البحث | يذكر الوزن والمسافة كعاملين رئيسيين، ويشرح أن المعاينة المنزلية أو الافتراضية تساعد في تحديد الأغراض والوزن؛ يميز بين التقدير الملزم وغير الملزم ويشير إلى تأثير وقت السنة | يتفق مع فجوة الموسم المسجلة في الصف 11؛ لا يبرر استخدام أرقام Atlas في نموذجنا | لا نكرر توصية الموسم؛ تبقى الفقرة التوضيحية بلا نسبة سعرية هي الحل الأدنى المقترح | متوسط | — | لا إجراء مستقل |
| 15 | [International Van Lines: Moving Cost Calculator](https://internationalvanlines.com/moving-cost-calculator/) | حاسبة مباشرة تشمل خيارات وطنية ودولية | نص صفحة الحاسبة المنشورة؛ 2026-10-24، لم تُختبر تفاعليًا | تتيح اختيار الولايات وحجم المنزل أو مساحة/حجم الشحنة، ومستوى الخدمة والإضافات مثل التعبئة والتأمين والتخزين؛ تعرض نطاقًا للتخطيط وتصرّح بأنه ليس عرضًا ملزمًا؛ تشير إلى اختلاف السعر حسب الموسم والسوق | أفضل درس هو بيان حدود التقدير بوضوح؛ لا نضيف خدمات دولية إلى منتجنا الأمريكي الحالي | لا إجراء جديد؛ تؤكد أولوية بيان أن تاريخ الانتقال والسوق لا يدخلان في معادلتنا الحالية | متوسط | — | لا إجراء مستقل |
| 16 | [American Van Lines: Moving Cost](https://www.americanvanlines.com/moving-cost/) و[شرح التسعير الثابت](https://www.americanvanlines.com/flat-rate-moving-pricing-our-transparent-breakdown-and-cost-guarantee/) | ناقل وطني يشرح عناصر السعر وخدماته المشمولة | صفحات التكلفة والتسعير المنشورة؛ 2026-10-24، قراءة نصية عبر نتائج البحث | يشرح أن تقديره الشخصي يراعي حجم/وزن الأغراض والمسافة والعمالة والخدمات الخاصة؛ يوضح عناصر مشمولة وإضافات مثل نقل البيانو والتخزين؛ يربط السعر الأكثر تخصيصًا بتقييم فعلي للأغراض | التفصيل المفيد هو قائمة واضحة بما يشمله التقدير وما لا يشمله، لكن لا ينبغي الإيحاء بأن نموذجنا يضمن سعرًا ثابتًا | لا إضافة جديدة؛ نواصل فصل تقدير التخطيط عن عرض السعر الحقيقي وعدم استخدام أسعار الناقل كمعيار سوق مستقل | مرتفع | — | لا إجراء مستقل |
| 18 | [Penske Truck Rental](https://www.pensketruckrental.com/) | بديل مباشر لشاحنات الإيجار للانتقال المحلي وبين الولايات | الصفحة الرسمية الرئيسية وخيارات التأجير المنشورة؛ 2026-10-24، قراءة نصية | يفرّق بين رحلة باتجاه واحد ورحلة محلية؛ يذكر أن الأميال غير محدودة في بعض حجوزات الاتجاه الواحد بينما تحاسب الرحلات المحلية حسب الأميال/الأيام؛ يوضح أحجام الشاحنات وخيارات سحب السيارة | لا ينبغي أن يُعرض تقدير DIY كتكلفة شاحنة فقط؛ الوقود والتأمين والمعدات والمدة قد تغيّر الإجمالي | التأكد من بقاء قائمة تكاليف DIY مفصلة وواضحة؛ لا نستخدم سعرًا لحظيًا واحدًا كمعيار ثابت | متوسط | منخفض | P2 |
| 19 | [Budget Truck Rental: FAQ](https://www.budgettruck.com/faq/faqid/64) | بديل مباشر لتأجير شاحنات النقل | صفحة الأسئلة الشائعة الرسمية؛ 2026-10-24، قراءة نصية | يوضح اختلاف التسعير بين المحلي والاتجاه الواحد، وأن رسوم الأميال/الأيام الإضافية قد تكون أعلى عند شرائها بعد الاستلام؛ صفحة الأسئلة تذكر أحجام الشاحنات المتاحة | يعزز أهمية التنبيه إلى الرسوم المتغيرة والمدة والأميال الإضافية في ميزانية DIY | لا إضافة منفصلة الآن؛ مراجعة قسم التكاليف المنسية عند تنفيذ تحسين الموسم، وتجنب تثبيت رسوم قد تتغير حسب الموقع والتاريخ | متوسط | منخفض | P2 |
| 20 | [1-800-PACK-RAT: Cost review](https://www.nerdwallet.com/home-ownership/moving/reviews/1-800-pack-rat) و[FreightWaves cost breakdown](https://www.freightwaves.com/checkpoint/pack-rat-cost/) | خيار حاويات نقل مع توصيل وتخزين؛ بديل للشاحنات والنقل الكامل | مراجعة NerdWallet وصفحة FreightWaves المنشورة؛ 2026-10-24، قراءة نصية فقط، لا حاسبة تفاعلية | التكلفة تعتمد على حجم/عدد الحاويات والمسافة وتاريخ الانتقال ومدة التخزين؛ المصدران يشرحان نموذج توصيل الحاوية وتحميلها ثم نقلها أو تخزينها؛ أرقام الأسعار المنشورة تختلف بين المصادر ولا تصلح وحدها لمعايرة نموذجنا | لا نقدم خيار الحاويات الآن، ولا نخلط سعر مزود واحد بمتوسط السوق | لا تنفيذ الآن؛ نؤجل مقارنة الحاويات إلى أن تدعمها بيانات استخدام أو منهجية سعر مستقلة وموثقة | متوسط | عالٍ | P3 مؤجل |
| 17 | [U-Haul Truck Rentals](https://www.uhaul.com/Truck-Rentals/) | مصدر المتوسطات التي نعتمد عليها في الحاسبة | نص الصفحة عبر WebFetch؛ 2026-10-24 | جدول «اختر الحجم المناسب» يربط الشاحنة بحجم المنزل؛ جداول أبعاد وحمولة وسحب؛ جدول وقود يعطي سعة الخزان وعدد الأميال لكل جالون ومدى تقديري مع تنبيه بأنه لظروف قيادة مثالية؛ لا يشرح طريقة حساب السعر | لدينا دليل حجم الشاحنة (اليوم 16) | مساعد تقدير وقود حسب نوع الشاحنة: يحتاج أرقام الميل/الجالون من المصدر وسعر وقود متغيّر؛ يبقى حقل الوقود يدويًا حتى نجد مصدرًا رسميًا لسعر الوقود | منخفض/متوسط | متوسط | P2 (مؤجل) |

## حالة القائمة بعد مراجعة 2026-10-25
| # | المنافس | الحالة |
|---|---|---|
| 6 | PODS | تمت مراجعة صفحة الأسعار نصيًا في 2026-10-24 |
| 7 | FreightWaves moving cost calculator | تمت مراجعة صفحة الحاسبة/المقالة نصيًا في 2026-10-24 |
| 8 | Extra Space Storage moving tools | تمت مراجعة صفحة الأدوات نصيًا في 2026-10-24 |
| 9 | GoodMigrations | فُحص مقال التقييم نصيًا في 2026-10-24؛ **صفحة الحاسبة نفسها لم تُفتح** (تبقى مفتوحة للفحص) |
| 10 | Allied Van Lines | فُحصت صفحة الأدوات نصيًا في 2026-10-24؛ الحاسبات الثلاث نفسها لم تُفتح |
| 11 | Mayflower | فُحص مقالان نصيًا في 2026-10-24 |
| 12 | United Van Lines | فُحصت صفحتان نصيًا في 2026-10-24 |
| 13 | North American Van Lines | تمت مراجعة صفحات الشركة العامة ومصادر مستقلة نصيًا؛ لم تُختبر الحاسبة تفاعليًا (2026-10-25) |
| 14 | Atlas Van Lines | تمت مراجعة FAQ الرسمية عن آلية التسعير والتقدير؛ لم تُختبر أداة عرض السعر (2026-10-25) |
| 15 | International Van Lines | تمت مراجعة صفحة الحاسبة الوطنية/الدولية وحقولها الظاهرة نصيًا (2026-10-25) |
| 16 | American Van Lines | تمت مراجعة صفحة «Moving Cost» الرسمية؛ نموذج عرض سعر وليس حاسبة مستقلة ظاهرة (2026-10-25) |
| 18 | Penske Truck Rental | تمت مراجعة مواصفات الشاحنات وTruck Wizard ومصادر التخطيط الرسمية نصيًا (2026-10-25) |
| 19 | Budget Truck Rental | تمت مراجعة دليل النقل وFAQ ووقود الشاحنات رسميًا نصيًا (2026-10-25) |
| 20 | 1-800-PACK-RAT | تمت مراجعة تفاصيل الخدمة ومقاسات الحاويات عبر مصدرين مستقلين؛ لم تُختبر أداة عرض السعر (2026-10-25) |

## خلاصة الجولة الأولى (ملاحظة تاريخية)
أفضلية تنافسية يمكن بناؤها دون ادعاء بيانات سوق غير متوفرة: تجربة تخطيط شفافة، مقارنة سهلة بين سيناريوهات الانتقال، تفصيل التكاليف، وتوضيح حدود كل تقدير بجوار النتيجة. هذه الملاحظة كتبت قبل اكتمال المراجعة المكتبية للأسماء العشرين؛ راجع خلاصة المقارنة النهائية أدناه.

## ملحق الجولة الثانية — المنافسون 13–16 (2026-10-25)

> النطاق: قراءة صفحات عامة/نتائج بحث موثقة؛ لم تُجرَ اختبارات تفاعلية كاملة، ولم تُقَس السرعة أو إمكانية الوصول. لا تُعامل أرقام الأسعار المنشورة لدى الشركات أو المراجعين كمعيار معايرة لنا.

### 13. North American Van Lines
- **المصادر:** [الموقع الرسمي](https://www.northamerican.com/) و[مركز المساعدة/الأدوات](https://www.northamerican.com/moving-help)؛ كما تمت مراجعة [تحليل Move.org](https://www.move.org/north-american-moving-reviews/) بوصفه مصدرًا ثانويًا لا تسعيرًا مستقلًا مؤكدًا.
- **ما أمكن إثباته:** الموقع يعرض موارد متعددة، منها حاسبة لمواد التعبئة، ومساعدة التخطيط، وتتبع الشحنة وطلب تقدير. المصادر الثانوية تذكر أن تقدير النقل الكامل يتأثر بالوزن والمسافة والخدمات والتاريخ، وأن التقدير الملزم يختلف عن غير الملزم.
- **الفرصة لنا:** نوضح بجوار النتيجة أن وزن الشحنة الفعلي، والأغراض والخدمات، وتاريخ الانتقال قد يغير السعر النهائي. لا نضيف أرقام NAVL إلى معادلتنا.
- **القرار:** لا ميزة جديدة كبيرة؛ راجعنا ملاحظة الموسم الموجودة بالفعل في الحاسبة والمنهجية، لذا لا نكررها.

### 14. Atlas Van Lines
- **المصدر:** [الأسئلة الشائعة الرسمية](https://www.atlasvanlines.com/resources/faqs).
- **ما أمكن إثباته:** تشرح الشركة أن تكلفة المسافات الطويلة تعتمد على وزن الشحنة والمسافة؛ أداة السعر الفوري تقريبية، والتقدير الأدق يتطلب جردًا لما سينقل. تفرق الصفحة بين التقدير الملزم وغير الملزم، وتشير إلى التقدير الافتراضي/عن بعد.
- **الفرصة لنا:** التأكيد على أن حجم المنزل مجرد وكيل تقريبي لكمية الأغراض، وليس قياسًا فعليًا للوزن أو الحجم.
- **القرار:** فكرة مفيدة لتفسير الحدود، لكن لا نضيف حقل وزن الآن؛ لن يكون لدى معظم المستخدمين وزن موثوق للشحنة، وسيزيد الاحتكاك.

### 15. International Van Lines
- **المصدر:** [حاسبة تكلفة النقل الوطنية والدولية](https://internationalvanlines.com/moving-cost-calculator/).
- **ما أمكن إثباته:** تعرض الصفحة اختيار النقل داخل الولايات المتحدة أو دوليًا، والمسار، وحجم المنزل أو مساحة/حجم الشحنة، ومستوى الخدمة، وإضافات اختيارية مثل التعبئة والتأمين والتخزين وشحن السيارة. تذكر أن النطاق تخطيطي وليس عرضًا ملزمًا، وأن الأسعار تتغير بحسب الموسم وظروف السوق.
- **الفرصة لنا:** حقل حجم الشحنة بالمتر/القدم المكعب أو حاسبة منفصلة قد يفيد مستقبلًا، لكنه يوسع النطاق من MVP المحلي الأمريكي إلى النقل الدولي.
- **القرار:** لا نوسع المنتج دوليًا الآن. نبقي تحسين جودة الحاسبة الأمريكية وقياس استخدام الميزات الحالية أولوية.

### 16. American Van Lines
- **المصدر:** [صفحة تكلفة النقل الرسمية](https://www.americanvanlines.com/moving-cost/).
- **ما أمكن إثباته:** الصفحة التي ظهرت في المراجعة تقود أساسًا إلى طلب عرض مجاني ومعلومات عن الخدمة، ولم يتأكد وجود حاسبة مستقلة تعطي نتيجة رقمية قبل جمع بيانات الاتصال.
- **الفرصة لنا:** الحفاظ على نتيجة تخطيط فورية دون إجبار المستخدم على تقديم بيانات اتصال ميزة عملية، لكن يجب أن تظل هذه الميزة واضحة ولا تتحول إلى وعد بدقة تسعير شركة نقل.
- **القرار:** لا تعديل عاجل؛ لا ننسخ مسار جمع العملاء المحتملين.

### الخلاصة العملية بعد 13/20
1. لا تظهر من هذه الجولة ميزة جديدة تستحق تأخير إصلاح/تقييم منطق الحاسبة.
2. تبقى الأولوية التقنية الأعلى: دراسة أثر حد U-Haul على تمايز نتائج DIY، مع اختبارات لمسافة × حجم منزل × نوع انتقال قبل أي تغيير في المعادلة.
3. تبقى ميزة الثقة الأساسية لدينا هي عرض تقدير فوري مع الافتراضات والحدود والمصادر، لا ادعاء محاكاة عرض سعر ملزم.
4. **قائمة الفحص:** 13 من 20 موثقة إجمالًا بحسب السجل السابق؛ أُضيفت الآن مراجعة 13–16، ليصبح الإجمالي 17 من 20 موثقًا اسميًا (مع بقاء حدود القراءة النصية). المتبقي: Penske، Budget، و1-800-PACK-RAT. (تحديث تاريخي: المتبقون الثلاثة وُثّقوا في الجولة الثالثة أدناه، والحالة النهائية 20 من 20.)


## ملحق الجولة الثالثة — المنافسون 18–20 (2026-10-25)

### 18. Penske Truck Rental
- **المصادر الرسمية:** [مواصفات الشاحنات](https://www.pensketruckrental.com/trucks-and-vans/)، [Truck Wizard وشرح اختيار الحجم](https://www.pensketruckrental.com/knowledge-center/moving-truck-sizes/)، [أدوات التخطيط](https://www.pensketruckrental.com/knowledge-center/tools-to-move-like-a-pro/).
- **ما أمكن التحقق منه نصيًا:** خيارات شاحنات من 12 إلى 26 قدمًا، وربط تقريبي بين حجم الشاحنة وعدد الغرف، وأداة تفاعلية توصي بحجم مناسب بعد جرد أغراض المنزل. الشركة نفسها تنبه أن MPG والأبعاد الفعلية تتغير بحسب الحمولة والظروف والطراز.
- **الفرصة لنا:** توضيح أن «حجم المنزل» مجرد مؤشر تقريبي لكمية الأغراض، وأن الوقود والتكاليف الفعلية تتغير بحسب ظروف الرحلة.
- **القرار:** لا نضيف أداة اختيار شاحنة الآن؛ ستوسّع نطاق المنتج من تقدير ميزانية إلى تخطيط لوجستي. يمكن اعتبارها ميزة مستقبلية فقط إذا أثبتت بيانات الاستخدام حاجة الزوار إليها.

### 19. Budget Truck Rental
- **المصادر الرسمية:** [دليل النقل](https://www.budgettruck.com/resources/moving-guide)، [الأسئلة الشائعة عن الرسوم الإضافية](https://www.budgettruck.com/faq/faqid/194)، [دليل استهلاك الوقود](https://www.budgettruck.com/resources/moving-truck-gas-mileage).
- **ما أمكن التحقق منه نصيًا:** تشرح الشركة أن تكاليف الاستئجار المحلي تعتمد على الأيام والأميال الفعلية، وأن الرحلات باتجاه واحد قد تتضمن وقتًا/أميالًا مقدرة، وقد تُفرض رسوم إضافية عند تجاوز المخصص. وتعرض نطاقات MPG تختلف حسب الشاحنة والحمولة والطقس والتضاريس.
- **الفرصة لنا:** إبقاء الوقود عنصرًا منفصلًا يحدده المستخدم، وعدم تقديم رقم MPG ثابت على أنه مضمون. وضّح أيضًا أن رسوم الأيام/الأميال الإضافية قد تختلف حسب العقد والموقع والتوقيت.
- **القرار:** الحاسبة لديها بالفعل حقل وقود يدوي؛ لا نكرر الوظيفة ولا نُدخل أسعار Budget في المعادلة.

### 20. 1-800-PACK-RAT
- **المصادر:** [مراجعة NerdWallet](https://www.nerdwallet.com/home-ownership/moving/reviews/1-800-pack-rat)، و[مراجعة This Old House](https://www.thisoldhouse.com/moving/moving-with-1-800-pack-rat). لم أتمكن من التحقق من صفحة رسمية تشرح التسعير عبر البحث الحالي، لذلك لا أزعم مراجعة حاسبة الشركة نفسها.
- **ما أمكن التحقق منه:** خدمة حاويات متنقلة بثلاثة أحجام شائعة (8 و12 و16 قدمًا)، يمكن تحميلها تدريجيًا، ونقلها إلى منزل جديد أو تخزينها. يجب مراعاة مساحة الوصول والوقوف، ووقت التخزين، وعدد الحاويات.
- **الفرصة لنا:** إضافة سطر تذكير غير مسعّر مستقبلًا بأن «الحاويات المتنقلة» خيار مختلف عن الشاحنة المستأجرة وشركة النقل الكاملة، مع توضيح أن السعر يتأثر بالحجم والمسافة ومدة التخزين.
- **القرار:** لا نضيف حاسبة خاصة بهذا النوع الآن؛ لا توجد بعد إشارة استخدام تثبت أن هذا التوسّع سيخدم جمهور MVP الحالي.

## خلاصة المقارنة بعد الجولة الثالثة
- تم توثيق المنافسين الـ20 المدرجين في قائمة البحث، لكن هذا **لا يعني** إجراء اختبار تفاعلي شامل لكل حاسبة أو تدقيق أداء وإمكانية وصول لكل موقع. نطاق المراجعة ومصدر كل ادعاء مذكوران لكل منافس.
- لا توجد ميزة جديدة من هذه الجولة تبرر تغيير نطاق MVP. أفضل فرصة قريبة هي تحسين فهم التقدير والشفافية، لا إضافة المزيد من الحقول.
- **قضية DIY تحت أرضية U-Haul مؤكدة في اختبارات الكود الحالية:** اختبار «CA → TX home-size comparison with DIY» يثبت أن أحجام المنازل الأربعة تعطي إجماليًا واحدًا عند 1317 ميلًا، واختبار التدقيق يثبت أن أرضية benchmark هي السبب. اختبار آخر يوثق قفزة في النتيجة عند عبور حد شريحة 1000 إلى 1001 ميل. هذه اختبارات توثّق السلوك الحالي ولا تثبت أن أسعار النموذج دقيقة سوقيًا.
- **لا تغيّر المعادلة اعتمادًا على المنافسين وحدهم.** الخطوة الهندسية الصحيحة هي مقارنة تصميم بديل بمعايير واضحة، ثم اختيار معامل مدعوم بمصادر/بيانات قابلة للتكرار؛ لا توجد بيانات كافية في هذه الجولة لمعايرة أسعار النقل أو استبدال أرضية U-Haul بأرقام مخترعة.


## Addendum — newly detected competitors and evidence gaps (2026-11-09)

> Scope: public search-result content and accessible indexed excerpts. This is a focused desk review, not a complete interactive product, pricing, performance, or accessibility audit. Do not count these as a completed expansion of the original 20-company audit; track them as newly detected watchlist entrants until direct page review is completed.

### 21. RelocateMath — interstate moving-cost and relocation decision tools
- **Sources reviewed:** [Moving cost calculator](https://relocatemath.com/moving-cost/), [methodology](https://relocatemath.com/methodology/), [homepage](https://relocatemath.com/); search evidence retrieved 2026-11-09.
- **What the public methodology says:** it converts Census state population-center straight-line distance using a 1.17 median road/straight-line ratio on its calibration routes. For three move methods and home sizes, it says it fitted low/high cost lines to 198 published price ranges across 22 interstate routes, then checked against 47 independent published prices from U-Pack, U-Haul, Penske, Budget, U-Box, PODS, HireAHelper and Move.org. It also lists source and retrieval dates.
- **Product overlap:** route cost ranges by rental truck/container/full-service, plus salary and personal-budget comparisons (including monthly impact and recovery of moving cost) on the homepage. This reinforces the existing no-build decision for a generic take-home-pay/payback widget.
- **Strengths to learn from:** explicit sample size and calibration narrative; multiple transport modes; transparent source dates; road-distance approximation disclosed.
- **Limits / not independently verified:** the counts and fit quality are competitor-reported, not independently audited here. A 1.17 ratio is a model approximation, not an actual road route for every state pair. We did not reproduce their calculations or validate their underlying quote data.
- **Implication for Relocation Cost:** our precomputed route table is a more direct route-distance method for supported pairs than a single ratio, but our transport price coefficients remain assumptions and are not calibrated against a route-specific quote sample. Do not claim superior cost accuracy. Preserve the road-distance work; prioritize building a defensible, dated validation sample before expanding price claims.

### 22. Haulest — reviewer-reported moving prices and route pages
- **Sources reviewed:** [home](https://haulest.com/), [cost calculator and comparison table](https://haulest.com/calculators/cost?market=us), [California to Texas lane surfaced in home excerpt], and route examples including [Texas to New York](https://haulest.com/us/routes/states/texas-to-new-york); search evidence retrieved 2026-11-09.
- **What the public pages report:** 16,131 priced interstate moves, 421 state-to-state lanes, 4,800 licensed movers, 96,697 dated reviews and 2,740 USDOT checks. Its calculator displays medians, middle-half ranges and review counts by home size; for example, the displayed US 2-bedroom interstate cohort since 2025-01-01 shows $4,100 median, $3,426–$4,965 middle half and 1,181 priced reviews (page says read 2026-11-03). Lane pages show route-level review counts and median/middle-half prices, while warning that reviewer prices are self-reported and a written mover estimate controls.
- **Strengths to learn from:** actual reported outcomes rather than a single assumed coefficient; visible sample sizes; medians plus distribution ranges; dated data; route-level and size-level segmentation; clear warning about self-selection and quote limits.
- **Limits / not independently verified:** dataset provenance, representativeness, deduplication, review selection bias and licensing claims were not independently audited. A review sample is not a random market sample and does not automatically represent the visitor's inventory, date or service scope. Search-result evidence is not a full interactive audit.
- **Implication for Relocation Cost:** this is the strongest newly detected threat to a generic estimate-only proposition. Do not copy its prices or imply comparability. A defensible response is not to invent a competing national average: investigate a privacy-minimal, permissioned way to collect dated, route- and service-specific quote observations or validated user-reported outcomes, with sample thresholds, outlier policy, definitions and provenance. No collection flow or publication is approved yet.

### Competitive decision — 2026-11-09
1. Keep the employee payback feature unbuilt; RelocateMath further confirms that broad salary/moving-cost payback is already covered by another competitor.
2. Do not change price coefficients, ranges, or DIY/full-service formulas based on competitor pages.
3. Treat road-distance coverage as a useful product improvement, not a unique selling proposition. Explain that the stored route is between representative central points, not the visitor's addresses.
4. Next research task: define a minimum viable, legally and ethically sound evidence protocol for collecting comparable, dated moving-cost observations (route, home-size band, service type, included services, quote/paid status, source date, sample count, privacy and consent). Do not collect personal data or publish averages until provenance, permissions, sample thresholds and bias limitations are reviewed.
5. Next product task remains measurement-led: no new price model until the validation sample can test it; maintain current transparent assumptions and limitations.


## Addendum — distribution and product-flow checks (2026-11-09)

> This is a focused public-page check, not a full interactive audit. Sources were retrieved 2026-11-09; page snippets/search extracts are distinguished from independently verified underlying datasets.

### Haulest — embeddable distribution channel
- **New evidence:** the Haulest Moving Cost WordPress plugin listing documents shortcodes for embedding U.S. and Canadian moving-cost tables, a data feed fetched from `haulest.com/data/moving-costs-2026.json` every 12 hours with a cached fallback, and a “Data by Haulest” attribution link. The listing says the table renders on the publisher's server and sends no reader data to Haulest; outbound links carry UTM tags.
- **Why it matters:** this is a concrete distribution model: third-party publishers can embed a useful cost-data component rather than only linking to a calculator. It directly relates to our roadmap item on citeable/embeddable tools and practical distribution.
- **Limit:** the WordPress listing is the vendor's own description; we have not installed or independently audited the plugin, its code, privacy behavior or data accuracy.
- **Decision:** record as a distribution pattern to study, not a build request. No widget/plugin, API endpoint or data feed should be built until we have evidence of publisher demand, a defensible price dataset, licensing review, attribution terms, update process and abuse/security controls.

### Moving.com — quote-funnel product flow
- **Page reviewed:** [Moving.com Moving Cost Calculator](https://www.moving.com/movers/moving-cost-calculator.asp).
- **Observed flow:** origin, destination, move size, packing level and move date are requested; the page then offers to connect the visitor with up to four licensed/insured movers. The page also publishes recent estimates and general price ranges, and lists factors such as travel, inventory size, packing, add-ons, storage and move date.
- **Potential contrast for us:** the current Relocation Cost calculator page states that no email address or account is needed to see the estimate; its “Email this estimate to myself” button opens a draft in the visitor's own email app and does not send it. The tool also lets visitors add travel, temporary housing, setup, packing/extras and itemized costs, plus employer cash/direct support.
- **Decision:** this supports a clearer, evidence-based product distinction: an independent, editable planning budget before contacting movers, rather than a quote-matching funnel. It is not yet proof of superior estimate accuracy or market preference. Make the distinction understandable in the first screen and measure calculator completion and quote-intent behavior before claiming it is a differentiator.

### RelocateMath — broader methodology and relocation coverage
- **New evidence:** its methodology page describes moving-price ranges fitted to 198 published price ranges across 22 interstate routes, checked against 47 other published prices; a 1.17 median road/straight-line factor is used on state population-center distances. The page also documents detailed cost-of-living inputs (e.g. Census housing, EIA electricity, AAA fuel, insurance and health-cost references) and a personal budget comparison.
- **Implication:** the competitive bar is not just a moving-cost estimate. It includes transparent sourcing across the broader relocation decision. This strengthens the case for keeping our own cost categories, assumptions and dates explicit, while not expanding into a full tax/living-cost model without reliable data and demand evidence.
- **Limit:** these are statements on the competitor's own methodology page; we did not reproduce its model, validate every source snapshot or independently audit the sample.

### Priority decision after the focused review
1. **P1 — clarify the product distinction, not a new feature:** test whether the first screen clearly communicates “see an editable planning budget without giving contact details or requesting mover quotes.” Check this against the current page and analytics; do not change production copy in this research-only task.
2. **P2 — distribution research:** document a minimum viable publisher-embed concept and prerequisites only after a source-backed dataset and publisher demand exist. Haulest's plugin is evidence that the channel exists, not evidence that our own widget would be adopted.
3. **No-build:** no generic payback widget, no new pricing model, no copied competitor data, no new API/data feed, and no route-page expansion from this review.

### Sources
- Haulest WordPress plugin listing: https://wordpress.org/plugins/haulest-moving-cost/ (retrieved 2026-11-09).
- Moving.com calculator: https://www.moving.com/movers/moving-cost-calculator.asp (retrieved 2026-11-09).
- RelocateMath methodology: https://relocatemath.com/methodology/ (retrieved 2026-11-09).
- RelocateMath about/methodology summary: https://relocatemath.com/about/ (retrieved 2026-11-09).


## Addendum — deeper competitive product audit (2026-11-11)

Detailed product and methodology comparison, evidence limits, strategic positioning and the B14 homepage quick-start action are recorded in `COMPETITOR-DEEP-AUDIT-2026-11-11.md`. Key correction to prior shallow reviews: moveBuddha and Haulest have substantial price-evidence advantages; RelocateMath has a detailed public-data methodology. We should not imitate their claims or fabricate market accuracy. Our defensible difference is the editable full relocation cash budget, employer support and separate living reserve before any quote request.


## Weekly competitor review — 2026-11-23

Scope: changes since the 2026-11-16 review. Direct public pages were opened where accessible. This is a desk review, not a full interactive or independent audit.

### New material changes

#### Haulest — quarterly review-index refresh (important)
- The Moving Index page is reviewed as of 2026-11-19 and now reports 3,538 priced U.S. reviews posted from 2025-01-01 through 2026-11-19: 2,852 interstate and 686 same-state. The interstate median is $4,475 (middle half $3,400–$6,000); same-state median is $1,693. The page compares the interstate median with $4,646 in its prior comparison window and same-state with $1,600.
- Compared with the 2026-11-16 review's reported 3,349 total / 2,703 interstate / 646 same-state observations, the current published file adds 189 observations (+149 interstate, +40 same-state). The calculator's size table is also marked read 2026-11-19.
- The vendor describes the data as public reviewer-posted prices, filtered to U.S. reviews with both states named and prices between $100 and $60,000. It explicitly notes self-selection, uses at least 10 reviews for a size median and 20 for a lane median, and says the index refreshes quarterly. These are not booked quotes, a probability sample, or an independently audited national market estimate.
- User impact: more recent, more granular reviewer-reported context, with sample counts and explicit selection limitations.
- Relocation Cost implication: retain as an external comparison only. Do not import the CSV or blend its reviewer-price distribution with CMR booked-move cells. Service scope, sample selection and observation type differ.

Sources:
- https://haulest.com/data/moving-index-2026 (reviewed 2026-11-19; accessed 2026-11-23)
- https://haulest.com/calculators/cost?market=us (table says read 2026-11-19)
- https://haulest.com/ (homepage displays the dated review sample and lane summaries)

#### RelocateMath — rental-truck trip-cost expansion (important)
- Its moving-cost calculator is marked “Page updated Nov 20, 2026”. It now states that the rental-truck figure includes fuel and nights on the road, and exposes optional toll and overnight-stay inputs.
- The California–Texas example separates truck rental/taxes/fees ($1,020–$4,600), fuel ($770–$1,240), lodging (3 nights at $113 = $339), tolls (user-entered), and a displayed rental-truck all-in range of $2,130–$6,180 before other exclusions. The method describes a 450-mile/day planning pace, Penske truck-size/mileage references and Budget's loaded-mileage floor.
- User impact: makes several easily missed DIY trip costs visible instead of leaving the visitor with the truck rental charge alone.
- Relocation Cost comparison: our current calculator permits manual travel and temporary-housing entries and adds them as entered; it does not currently calculate route-specific truck fuel and overnight lodging automatically. This is a possible convenience gap, not yet evidence for a build. B24's truck-cost evidence is still incomplete, and competitor assumptions must not be copied as our coefficients.
- Evidence caveat: the page says it was updated Nov 20 and that truck-trip inputs were read Nov 20, but the same fuel section labels AAA fuel prices Nov 22. The dates are not internally consistent as displayed. Do not repeat its fuel-price freshness claim without reconciling that chronology.

Sources:
- https://relocatemath.com/moving-cost/ (page updated Nov 20, 2026; accessed Nov 23)
- https://relocatemath.com/methodology/ (methodology and source definitions; accessed Nov 23)

### New watchlist discovery — not a change this week

#### MovingCal
- Directly reviewed its homepage and methodology. It presents five linked calculators (cost of living, salary after tax, relocation budget, rent vs. buy, country comparison), claims 500+ calculator-backed pages across 65 cities and 35 countries, and labels its data “Updated June 2026”.
- Its methodology describes 2026 city-cost estimates aggregated from listing platforms, national statistical offices and crowd-sourced price databases, plus 2026 tax models. This is a broad relocation-suite competitor, especially relevant to future international scope, but the displayed data vintage is June 2026 and the public methodology is high-level. It is not a newly verified weekly update or proof of accuracy.
- Sources: https://www.movingcal.com/ and https://www.movingcal.com/methodology/ (both accessed 2026-11-23; pages say updated June 2026).

#### Oomove — unable to verify directly
- Identified as a potentially relevant moving-cost calculator, but the direct homepage and methodology URL returned HTTP 403 in the available page reader. A third-party Oct 5 launch release and indexed search text exist, but these are not a substitute for inspecting the primary pages.
- Classification: unable to verify; no product, coverage, price or accuracy claims accepted into the competitor comparison.
- Candidate URLs: https://www.oomove.com/ and https://www.oomove.com/moving-prices-methodology/

### No material dated change verified since 2026-11-16
- moveBuddha: its methodology page still shows last updated Nov 4, 2026; no newer dated pricing-methodology update found.
- Moving.com: calculator page still carries an April 9, 2026 page date; no newer dated calculator change found.
- This Old House: long-distance movers page remains updated Nov 11, 2026 (already captured last week); the 2026 homeowner survey page is dated Oct 6, 2026.
- MoveInBills: its updates page's newest listed changes remain Nov 10, 2026.
- GoodMigrations: current calculator retains historical ballpark table language and no visible recent update date.
- MoveDayMap and Have a Good Move: current public product pages were accessible, but no dated changelog or new update since the prior review was found.
- No dated competitor SEO / AI-answer visibility release was verified in this pass.

### Decisions
1. Keep B15 evidence separation and all production prices, coefficients and route data unchanged. Haulest is an external reviewer-price comparator only; do not blend it with CMR booked-price ranges. Any future comparison must show observation type, service scope, time window and cell sample counts.
2. Treat RelocateMath's fuel/lodging breakdown as a research prompt only: before any feature proposal, validate independent truck class, MPG, fuel type, route distance, toll and lodging inputs and test whether the existing manual travel fields are a real user friction point. No build is approved. A future research gate should require dated primary inputs for every component, an explicit sensitivity range and a no-double-counting test.

### Limits
- No competitor dataset/CSV was downloaded; no user price data was collected.
- No competitor calculator was exhaustively tested through every interaction; no competitor figures were independently audited.
- No SEO ranking or AI-answer appearance experiment was run.
- No production code, prices, coefficients, route data, pages, sitemap, analytics or outreach changed.


> Added 2026-11-27 from draft PR #257 as written on 2026-11-16, not re-checked. Its "B25" for source dates is now B27.

## Weekly competitor scan — 2026-11-16

**Comparison window:** previous documented scan on 2026-11-09 through 2026-11-16.  
**Scope:** direct public pages and dated changelogs. This is not a complete interactive, pricing, accessibility, or dataset audit.

| Competitor | Classification and verified change | Evidence / date | User impact and comparison | Evidence strength / Relocation Cost opportunity |
|---|---|---|---|---|
| Haulest | **New important change:** published The Haulest Moving Index 2026. | https://haulest.com/data/moving-index-2026 — reviewed 2026-11-10; data window 2025-01-01 to 2026-11-10. | The report states 3,349 priced reviews: 2,703 interstate and 646 same-state. It publishes a $4,480 interstate median and $3,400–$6,000 middle half, bedroom medians, lane/state cuts, a downloadable CSV and embeddable charts, with reuse under CC BY 4.0 and an attribution line. It explicitly says reviewers who choose to post are over-represented and this is not a survey or a bid. | Strong evidence that the asset and method are publicly presented; medium evidence for representativeness because the source is self-selected reviews. This is not comparable to CMR booked estimates and is not a price coefficient or national random sample. Treat as a source-transparency/distribution benchmark only; do not download or ingest the CSV in this monitoring task. |
| MoveInBills | **Newly detected relevant competitor; important dated updates on Nov 10.** Its own changelog dates launch Nov 9, so exact ordering relative to the previous Nov 9 scan cannot be established; the Nov 10 updates are definitely later. | https://moveinbills.com/updates/ (launch Nov 9; updates Nov 10); https://moveinbills.com/tools/move-in-budget-calculator/; https://moveinbills.com/how-we-price/ | Its move-in budget combines moving method, rent/deposit, utilities, internet, phone, storage and small fees, then shows upfront and 3/6/12-month totals. Nov 10 added cost-saving suggestions and ZIP-based internet provider lookup. Each line displays its basis and a last-checked date/status. Its freshness policy labels prices checked within 45 days “Verified”, 46–90 days “may have changed”, and older than 90 days or changed source pages “not recently verified”; a script flags pages but a person rechecks before changing prices. | Strong evidence for the published product/changelog and the stated process; price accuracy and provider availability were not independently audited. Our calculator currently has employer support and a separate cash buffer until first income, but does not automatically model rent and recurring utility/internet/phone costs. This is a real adjacent gap to test, not a unique feature claim or an automatic build request. |
| This Old House | **New important update:** long-distance mover page updated Nov 11, with 2026 survey and refreshed price evidence. | https://www.thisoldhouse.com/moving/best-long-distance-moving-companies — updated 2026-11-11. | The page describes a 2026 survey of 1,000 homeowners, price research using more than 3,700 moving quotes across its research, and long-distance cost tables by distance and bedroom count. It reports $3,124 as its long-distance average and $2,074–$3,945 by distance. The 85% quote-match statement applies to long-distance survey respondents; the subset denominator is not stated on the page. | Strong evidence for what the page says and its update date; the underlying quote/survey records were not independently audited. Potential external cross-check for B15 only after service, period, distance and bedroom definitions are matched. Do not blend its averages with CMR percentiles. |
| RelocateMath | **New important update, but not to its moving-price model:** methodology page now says updated Nov 13 and documents 2026 tax-year calculations and broader living-cost inputs. | https://relocatemath.com/methodology/ — methodology updated 2026-11-13. | Relevant to whole-relocation decisions, not just transport cost. Its moving-cost section still describes the 1.17 straight-line multiplier and lines fitted to 198 price ranges on 22 routes retrieved Sep 24, 2026, checked against 47 published prices retrieved Sep 25, 2026. | Strong evidence for the page's update date and disclosed inputs; no new moving-price sample or refreshed moving-price retrieval date was verified. Opportunity: keep our source dates and assumptions similarly explicit; no generic payback feature or price-model copy. |
| MoveCostMatrix | **Newly detected watchlist entrant; no change since last report verified.** Its press page says it launched July 2026 and its calculator says data updated September 2026. | https://movecostmatrix.com/press and https://movecostmatrix.com/ — current pages checked 2026-11-16. | It compares DIY truck, containers and full-service across multiple countries and advertises a privacy-first, embeddable tool. Its press page describes a 20% road adjustment and fixed per-mile rates. | Direct evidence of its own claims, not independent validation of the model. Watchlist only; no reason to change our model or build an embed. |
| ReloFig | **Newly detected watchlist entrant; no dated change verified.** | https://relofig.com/ — checked 2026-11-16; page states data current as of 2025-08. | Offers household and commercial moving calculators, state guidance and privacy-first positioning. | Direct page evidence, but its stated data date is stale relative to this review. Lower immediate threat; do not treat its coverage claims as independently audited. |

### No material change verified in the existing watchlist

No dated, material change since the prior report was verified on the current pages for moveBuddha, Moving.com, GoodMigrations, MoveDayMap, or Have a Good Move. MoveDayMap and Have a Good Move currently expose broader inventory, quote-comparison and planning workflows, but the pages checked did not provide a dated launch/update that would justify classifying those as changes this week. The Have a Good Move quote-review page is therefore not represented as a new launch. No new change was confirmed for the named competitors beyond the rows above.

### Current Relocation Cost baseline checked against production

PR #254 was merged on 2026-11-16 and its production alias is https://relocation-cost-psi.vercel.app/. The live calculator now shows bedroom-labelled size choices and a separate CMR 25th–75th percentile booked-price reference with cell sample counts; it keeps the current model estimate separate and retains employer support and a separate cash buffer until first income. The methodology says CMR covers one mover network and is not a national market range. No coefficient change was made in this scan.

A source-date clarity issue is now visible: the methodology page still has a global “Data last reviewed: 2026-10-03” label while the new CMR table states a data period ending September 2026 and the methodology comparison is dated November 16. The global date may refer to older model inputs rather than every source, but that distinction is not explicit. MoveInBills' source-by-source dates make this ambiguity more noticeable.

### Decisions

1. Add B25: distinguish each source's **data period**, **last verified date**, and the **model/methodology review date**. Do not infer missing dates or silently auto-update prices. Proposed acceptance metric: every displayed benchmark has all applicable date fields or an explicit “not disclosed”; zero ambiguous global dates; all calculator and methodology labels match the source register.
2. Keep B15 open. Haulest's review index and This Old House's quote/survey tables are possible external cross-checks only; their populations and statistics differ from CMR bookings. No data was collected, no CSV downloaded, and no coefficients or production values changed.

Home Scan was also directly observed at https://haulest.com/estimator: it claims to produce an inventory, volume/weight range, box list and truck/crew size from room photos, but no launch/update date was visible. It is not classified as a new weekly change; it is additional evidence for existing backlog item B17, not a new build approval.


## Weekly competitor review — 2026-12-14

### MovingPriced — newly identified active competitor; material dated product updates
- Primary pages reviewed: https://www.movingpriced.com/ and https://www.movingpriced.com/methodology/ (accessed 2026-12-14; methodology says last updated Dec 8, 2026).
- Its homepage displays a live 2-bedroom / 1,000-mile worked comparison across rental truck, container and full-service options, with each figure labelled by source and scope. It decomposes a truck total into rental, fuel and lodging, while explicitly labelling the 500-mile/day pace as its own assumption and excluding loading labor. Container and full-service figures are presented as single published figures, not blended estimates.
- Its methodology says it preserves public company price-page readings with source URL and read date; uses FMCSA/BLS for regulatory and wage context; compares sources only after matching home size, distance band and service level; and acknowledges that some ranges rely on one secondary publisher. It also has a public price log and source-specific dates. These are the competitor's stated methods, not independently audited evidence of accuracy.
- Homepage's dated update list reports new tools Dec 12–13 (moving expense deduction, claim deadline, weight-ticket check, state pay comparison) and a Pennsylvania rules update Dec 14. Its Dec 3 correction log says 17 overlapping guides were merged and 12 state pages consolidated, showing active pruning as well as feature additions.
- User-value implications: source-by-source dates, explicit separation of assumptions from published amounts, itemized trip-cost decomposition and regulatory utility are useful trust/decision patterns. Do not copy its content or assume its figures are accurate. Our calculator already lets users enter travel/fuel/lodging and itemized extras, but does not automatically calculate those components; no automated trip-cost feature is approved because B24 remains paused and inputs need validation.
- New actionable gap: our live /guides/reading-a-moving-quote/ says FMCSA pages were last read 2026-10-18 and eCFR pages last verified 2026-10-19. Add B33 to re-check primary sources and update visible verification dates only after direct review. No legal statement is changed by this competitor scan.

### Existing competitor watchlist check
- moveBuddha's current calculator page still claims monthly collection of 1,000+ new pricing points and a mixed feed/API, direct quote and user-submitted data process; its methodology page remains dated Nov 4, 2026. These are self-published claims, not independently validated by this review: https://www.movebuddha.com/moving-cost-calculator/ and https://www.movebuddha.com/blog/moving-pricing-methodology/.
- RelocateMath's methodology page is currently crawled with a recent update (search result indexed four days before this review) and describes truck fuel, mileage, lodging and toll components. It remains a competitor model, not a source for our coefficients: https://relocatemath.com/methodology/.
- No competitor figures were imported; no prices, formulas, route data or production content were changed.
