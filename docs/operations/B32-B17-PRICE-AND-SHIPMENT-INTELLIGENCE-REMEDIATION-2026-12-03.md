# B32/B17 — حل فجوتَي واقعية السعر وحساسية حجم الشحنة
**التاريخ:** 2026-12-03  
**الحالة:** تصميم بحثي قابل للاختبار؛ لا تغيير إنتاجي ولا اعتماد معاملات جديدة.

## القرار التنفيذي
لا نعالج فشل الدقة بإضافة معامل ميل جديد، ولا نعالج حساسية الحجم بتحويل غرف النوم إلى أرطال. نفصل بين ثلاثة أشياء:
1. **المسافة:** متغير مسار وتكلفة تشغيلية، وليست وحدها مقياسًا لسعر انتقال المنزل.
2. **الشحنة:** ملف مستقل له وزن صافٍ وحجم مكعب، ويجب تقديره من جرد قابل للتعديل، لا من عدد الغرف وحده.
3. **السعر:** دليل سوقي مستقل عن تكلفة تشغيل الشاحنة؛ لا يتحول تقدير تكلفة الناقل إلى سعر عميل بإضافة هامش ربح غير موثق.

## الحل الأول — واقعية السعر (B15/B24)
### ما الذي نوقفه
- لا نعاير سعر المستهلك من fuel/BLS/ATRI أو تعرفة 400NG؛ هذه مدخلات تشغيلية/حكومية ذات نطاق تطبيق مختلف.
- لا نخلط completed-paid moves وbooked estimates وprovider quotes وsurveys/editorial estimates في متوسط واحد.
- لا نستخدم $/mile وحده ولا نضيف markup افتراضيًا إلى تكلفة تشغيلية.
- لا نعلن نطاقًا وطنيًا أو دقة متحققة دون عينات مستقلة ومقارنة متجانسة.

### النموذج البديل
**Market Price Engine** يكوّن cohorts قابلة للمقارنة حسب:
service_type × dedicated/shared × shipment_weight_band × shipment_cube_band × route_distance_band × move_period × scope.
يحفظ نوع السعر وحالته (paid/completed, booked estimate, quote, survey, published estimate)، الشبكة/الملكية، عدد العينات، الضرائب والرسوم والخدمات المشمولة. يعرض كل فئة مصدر منفصلة؛ لا pooling إلا بعد إثبات قابلية المقارنة والاستقلال.

**Transport Economics Engine** منفصل تمامًا: تكلفة ثابتة لكل رحلة + متغيرات لكل ميل/ساعة/حمولة/حجم + الوصول والخدمات الإضافية. يظل نموذج التكلفة تفسيرًا/اختبارًا بنيويًا، وليس سعر بيع. لا margin أو retail markup بلا دليل.

**بديل المنتج حتى تكتمل الأدلة:** نسمّي ناتج الحاسبة بوضوح planning scenario لا market quote. نعرض الافتراضات وحدود الثقة بجانب الناتج، ونستخدم Quote Comparator لمقارنة عروض حقيقية يدخلها الزائر. إذا كانت خلية السوق لا تملك أدلة كافية، نعرض insufficient comparable evidence بدل نطاق رقمي مصطنع. هذا لا يدّعي أن مشكلة معايرة السعر حُلّت؛ إنه يمنع التضليل إلى أن تتوفر بيانات تحقق.

### بوابة إثبات السعر
- ثلاث عائلات أدلة مستقلة على الأقل للخلية، بعد فحص الملكية/تداخل الشبكات؛ وإلا تبقى الخلية غير كافية.
- تطابق نوع الخدمة، حالة السعر، نطاق الخدمات، وحدات الوزن/الحجم، نطاق المسافة والفترة.
- اختبار أعمى على عائلة مصدر أو نافذة زمنية محجوزة لم تدخل في الملاءمة.
- تقرير MAE/MAPE، signed bias، interval coverage، وعدد السجلات/المفقودات، منفصلًا حسب الحجم والمسافة والخدمة وdedicated/shared.
- تحديد حدود النجاح قبل الاطلاع على نتائج الاختبار؛ لا تعديل لاحق لإنقاذ النموذج.
- لا تغيير أسعار/معاملات الإنتاج قبل اجتياز هذه البوابة ومراجعة مستقلة.

## الحل الثاني — حساسية حجم الشحنة (B17 + B24)
### النموذج البديل
إنشاء **Shipment Intelligence** اختياري:
- جرد عناصر قابل للتحرير: العنصر، الكمية، متوسط ft³/قطعة، ومتوسط lb/قطعة عند وجود مرجع.
- يبدأ المستخدم من قائمة منزلية/غرف قابلة للتعديل، لكن القائمة مجرد نقطة بداية؛ العدد لا يُستنتج على أنه حقيقة من عدد غرف النوم.
- يحسب الحجم والوزن كلًّا على حدة، مع نطاق عدم يقين ومصدر كل متوسط.
- يستخدم وزن/حجم فعليين إذا أدخلهما المستخدم؛ وإلا يوسم الناتج «تقدير جردي» ويظهر ما الذي افترضه.
- ملاءمة المركبة تتطلب **usable cargo cube AND legal payload** معًا؛ لا تكفي سعة الشاحنة الاسمية وحدها.
- تبقى الغرف الأربع الحالية presets أولية، ولا تتحول multipliers (1، 1.35، 1.8، 2.4) إلى أرطال/قدم مكعب دون سجلات شحن فعلية مجهولة الهوية.

### كيف نستخدم المسافة
- المسافة تبقى متغيرًا مستقلًا: مسافة الطريق الفعلية × أساس تكلفة مناسب ومثبت، مع فصل الأميال غير المدفوعة عند توافر دليل.
- لا نستخدم distance × bedrooms أو distance × assumed weight كقانون سعر.
- Dedicated: تكلفة الرحلة الكاملة تخص الشحنة إذا كانت الشاحنة مخصصة لها؛ لذلك لا يجوز خفض التكلفة آليًا بنسبة الحجم.
- Shared: لا نوزع التكلفة بنسبة الوزن أو الحجم قبل إثبات قاعدة التخصيص من بيانات تشغيل/فواتير. نختبر الوزن والحجم كفرضيتين منفصلتين، مع إبقاء الوضع unresolved حتى التحقق.
- لا نخلط dedicated/shared في cohort واحدة.

### إصلاح عيب CA→TX / DIY
الحالة المرصودة: عند 1,317 ميلًا تعطي مقارنة أحجام المنزل الأربعة $1,822.70 لأن حد U-Haul الأدنى يهيمن على المجموع. لا نعالجها بإضافة نسبة حجم اعتباطية. نعيد تصميم مسار DIY بحيث:
1. يحدد ملف الجرد حجم الحمولة والوزن؛
2. يختار فئة الشاحنة/عدد الرحلات وفق قيود الحجم والحمولة، لا وفق bedrooms؛
3. يفصل الإيجار الأساسي عن الأميال والوقود والتأمين/الرسوم الموثقة؛
4. إذا لم تتوفر أسعار موثوقة لفئة المركبة/المسار، لا نعرض مقارنة حجمية رقمية زائفة؛ نعرض أن السعر الحالي لا يميّز الأحجام ونصنف الاختبار FAIL.
لا نغيّر U-Haul floor أو أي سعر إنتاجي حتى تتوفر جداول/عروض قابلة للتحقق لكل فئة مركبة ونطاق مسافة.

## الأدلة الموجودة وحدودها
- 49 CFR §375.401 يقر بأن تقدير الانتقال غير الملزم يعتمد على الوزن أو الحجم والخدمات المطلوبة؛ وإذا حُوّل الحجم إلى وزن يجب شرح صيغة التحويل كتابةً: https://www.ecfr.gov/current/title-49/section-375.401
- 49 CFR §375.507 يوجب الوزن على ميزان معتمد عندما تكون الرسوم غير الملزمة معتمدة على الوزن، ويطلب شرح تحويل الحجم إلى وزن: https://www.ecfr.gov/current/title-49/section-375.507
- 14 FAM 612.3-1 / Exhibit 612.3-1 يقدم متوسطات حجم ووزن على مستوى القطعة، مع التنبيه إلى أنها متوسطات إرشادية وأن الوزن الفعلي يُقاس عند الإمكان: https://fam.state.gov/FAM/14FAM/14FAM0610.html
- هذه المراجع تسند طريقة قياس الشحنة لا متوسطًا وطنيًا لحجم كل منزل ولا سعرًا تجاريًا.
- 400NG تعرفة برنامج حكومي؛ لا تستخدم كتعرفة سوق استهلاكي.
- لا يوجد في السجل حتى الآن أساس موثق لتوزيع تكلفة الشاحنة المشتركة؛ لا نخترع نسبة.

## خطة تنفيذ قابلة للقياس
1. **Prototype A (research-only):** جرد من 14 FAM مع 20–30 عنصرًا شائعًا، وإدخالات كمية قابلة للتعديل، ونطاقات منخفض/أساسي/مرتفع للكمية لا للأوزان المرجعية. أخرج lb وft³ كلًا على حدة.
2. **Prototype B (research-only):** اختبار vehicle-fit على فئات مركبات موثقة من مصدر الشركة المصنعة/المشغل: usable cube، payload/GVWR limits، وعدد الرحلات. لا تعتمد سعة صندوق معلنة دون payload.
3. **Scenario suite:** قارن الأحجام الأربعة الحالية مع حالات جرد قليلة/متوسطة/كثيرة الأثاث؛ اختبر مسافات قصيرة/متوسطة/طويلة، وDIY/full-service، وdedicated/shared حيث تتوفر بيانات.
4. **Price evidence:** أنشئ خريطة خلايا B15 وحدد الخلايا التي تملك مصادر مستقلة متجانسة؛ لا تستنتج أسعار الخلايا الفارغة.
5. **Blind validation:** ثبّت مجموعة اختبار لم تدخل في التصميم. لا إنتاج قبل اجتيازها.

## اختبارات قبول إلزامية
- زيادة كميات العناصر تزيد الحجم والوزن وفق بيانات القطعة، دون تحويل أحدهما إلى الآخر.
- عنصر ثقيل صغير الحجم يرفع الوزن أكثر من الحجم؛ عنصر كبير خفيف يرفع الحجم أكثر من الوزن.
- حمولة تتجاوز usable cube أو legal payload تفشل ملاءمة المركبة أو تتطلب مركبة/رحلات إضافية.
- كل تغيير جوهري في الجرد يؤثر في vehicle-fit عندما يعبر حد السعة؛ لا يشترط تغير السعر إذا بقيت نفس المركبة/الرحلة وكان السعر المصدر لا يتغير.
- CA→TX DIY: لا يجوز قبول تطابق الأحجام الأربعة إذا كانت أحجامها تتطلب فئات مركبات/عدد رحلات مختلفًا؛ إذا لم تتوفر أدلة سعر الفئات، يفشل الاختبار صراحةً بدل إظهار مساواة مضللة.
- Dedicated/shared منفصلان؛ لا allocation coefficient دون سجل مصدر.
- كل رقم سعر/تكلفة له مصدر ووحدة وتاريخ ونطاق تطبيق؛ المفقود يبقى مفقودًا.
- اختبار أعمى مستقل حسب cohort، مع قياس الخطأ والانحياز وتغطية النطاق.

## ما لم يُحل بعد
- لا توجد بيانات شحن منزلية مستقلة كافية للتحقق من عدد القطع المعتاد حسب نوع الأسرة/الغرف.
- لا يوجد توزيع مثبت لتكلفة الشحنات المشتركة.
- لا توجد بعد أسعار DIY موحدة موثقة لكل فئة مركبة ومسار.
- لا توجد ثلاث عائلات سوقية مستقلة قابلة للمقارنة لكل cohort.
لذلك: **الحل المعماري واضح، لكن إثبات الدقة السوقية لم يكتمل. لا نضع علامة PASS ولا نغيّر الإنتاج.**

## قرار المراجعة
يُطلب من Claude مراجعة هذا التصميم كحزمة واحدة قبل أي كود: تحدي نموذج السعر، تعريف cohort، أدلة 14 FAM/49 CFR، حدود dedicated/shared، vehicle-fit، واختبارات CA→TX. المطلوب قبول/تعديل/رفض مع ذكر دليل كل اعتراض. لا دمج ولا تعديل أسعار حتى إغلاق البوابات.

## 2026-12-04 — public price evidence gate implemented (PR review pending)

The calculator's public price output has been changed to stop presenting the legacy mileage-only coefficient model as a market price.

- **DIY and rental truck + labor:** no public total is produced until the visitor enters a provider quote specific to the route, truck size and move date. The U-Haul mileage-band average remains visible only as context; it is no longer used as a minimum or as a price substitute.
- **Full service:** when a matching CMR distance/shipment-size cell exists, the public calculator uses that cell's published booked median as its central budget reference and displays its published 25th–75th percentile range. It identifies CMR as one mover network, not a national market or route-specific quote. If no matching cell exists, a written provider quote is required.
- **Visitor-entered quote:** overrides the central move amount. Fuel, insurance, packing and other separately entered expenses remain separate to avoid double counting. A quote is shown as entered; no uncertainty band is fabricated.
- The existing coefficient-based calculator function remains for historical tests/audit only. The public calculator, comparison cards, print and email flows now use the evidence-gated calculation.
- The 10% contingency remains an explicit planning buffer; it is not represented as a provider fee or statistical error margin.

**Boundary:** this is an evidence gate and quote-first product correction, not completion of the multi-source Market Price Engine. The DIY market dataset still lacks comparable route/date/truck-size quotes; full-service public reference currently depends on one network. No new price coefficients were fitted or invented. CI and independent review are required before merge.


## 2026-12-04 — live quote source discovered (permission required)

Research found iMoving's official Agent API for live full-service quotes by origin ZIP, destination ZIP, move-size ID and date. It returns named mover offers, prices, ratings and booking URLs without an API key; prices are based on typical inventory and ZIP-code centers, and final totals can change after exact inventory/addresses are confirmed. One official LA→Austin 3-bedroom example returned 14 offers at $11,277.36–$14,097.60 for 2027-01-03. This is a strong candidate for the full-service live-price engine, not a DIY/U-Haul source.

**Permission boundary:** iMoving's general Terms and Conditions (updated 2026-11-26) state that third-party use requires prior written consent and prohibit mass-access/scraping. Do not embed, proxy, cache or redistribute its API data in Relocation Cost until written permission explicitly covers this product. Keep the public calculator quote-first meanwhile. Full research and API fields are documented in `docs/operations/IMOVING-LIVE-QUOTE-API-RESEARCH-2026-12-04.md`.
