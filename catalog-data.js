/* ============================================================
   CATALOG DATA  -  >>> EDIT THIS FILE TO ADD OR UPDATE PRODUCTS <<<

   One structured list feeds the six category cards that were still
   empty (Endodontics, Orthodontics, Implant, Prosthetics,
   Perio & Surgery, Hygiene & Prevention).

   Each product:
     id       : unique slug (used for the Details panel id)
     cat      : data-category of its parent product-card
     sub      : subcategory label - must match a sidebar item so that
                clicking that item in the sidebar finds this product
     kind     : key in playbooks (shared "How to use" / notes)
     name     : { en, ar }  product title on the card
     tag      : { en, ar }  short type line inside Details
     summary  : { en, ar }  one-line description inside Details
     specs    : array of { en, ar } bullets (packing, sizes, etc.)
     keywords : extra English words for the search box

   Prices are intentionally not listed: ask on WhatsApp for the current
   price and availability. Keep the data factual - do not list items the
   store does not stock.
   ============================================================ */
window.SD_CATALOG = {

  /* Shared clinical usage + general notes, grouped by product type.
     Product-specific facts always go in that product's `specs`. */
  playbooks: {
    file: {
      how: {
        en: [
          'Use rubber dam isolation and establish a straight-line access cavity before instrumenting.',
          'Irrigate generously with sodium hypochlorite between files and recapitulate to working length.',
          'Use the files with a gentle watch-winding or balanced-force motion; never force a file apically.',
          'Finish with irrigation, dry the canal with paper points and proceed to obturation.'
        ],
        ar: [
          'استخدم العزل بفاتون مطاطي وافتح تجويف وصول مستقيم قبل استخدام المبردات.',
          'اشطف القناة بوفرة بمحلول هيبوكلوريت الصوديوم بين المبردات وتأكد من طول العمل باستمرار.',
          'استخدم المبرد بحركة لطفة دون ضغط نحو الذروة، ولا تجبر الأداة داخل القناة.',
          'أنهِ بالشطف، وجفّف القناة بنقاط ورقية ثم انتقل إلى الحشو.'
        ]
      },
      extra: {
        en: [
          'Single-use or carefully sterilizable according to the manufacturer’s instructions; discard any file with visible unwinding or distortion.',
          'Always follow the manufacturer’s speed, torque and sterilization guidelines.'
        ],
        ar: [
          'يُستخدم لمرة واحدة أو يُعقم وفق تعليمات الشركة المصنعة، ويُستبعد أي مبرد يظهر عليه التفكك أو الاعوجاج.',
          'التزم دائماً بتعليمات الشركة الخاصة بالسرعة والعزم والتعقيم.'
        ]
      }
    },
    endoFill: {
      how: {
        en: [
          'After shaping and irrigation, dry the root canal completely with absorbent paper points.',
          'Select the matching cone size and verify the fit with a trial cone and an X-ray if needed.',
          'Place sealer according to the manufacturer’s mixing instructions, then insert the master cone to working length.',
          'Complete the obturation with the matching technique and check the final radiograph.'
        ],
        ar: [
          'بعد تشكيل القناة والشطف، جفّفها تماماً باستخدام النقاط الورقية الماصة.',
          'اختر المقاس المناسب وتأكد من ملاءمته باستخدام مخروط تجريبي أو بالأشعة عند الحاجة.',
          'جهّز المانع حسب تعليمات الخلط، ثم أدخل المخروط الرئيسي حتى طول العمل.',
          'أكمل الحشو بالتقنية المناسبة وتأكد من الأشعة النهائية.'
        ]
      },
      extra: {
        en: [
          'Store in a dry place away from direct sunlight and seal the container after use.',
          'Use cones and points that match the file size used for canal preparation.'
        ],
        ar: [
          'يُحفظ في مكان جاف بعيداً عن أشعة الشمس المباشرة مع إغلاق العبوة بعد الاستخدام.',
          'استخدم مخاريط ونقاطاً تطابق مقاس المبرد المستخدم في تحضير القناة.'
        ]
      }
    },
    endoEquip: {
      how: {
        en: [
          'Connect and calibrate the unit according to the user manual before starting treatment.',
          'Attach the file or apex probe securely and check the reading on a test tooth or simulator first.',
          'Keep the file clean and irrigate the canal regularly while working.',
          'Disinfect all contact surfaces and detachable parts after every patient.'
        ],
        ar: [
          'وصل الجهاز واضبطه حسب دليل الاستخدام قبل بدء العلاج.',
          'ثبّت المبرد أو مجس الذروة جيداً وتحقق من القراءة على سن تجريبي قبل البدء.',
          'حافظ على نظافة الأداة واشطف القناة بانتظام أثناء العمل.',
          'طهّر جميع الأسطح والأجزاء القابلة للفصل بعد كل مريض.'
        ]
      },
      extra: {
        en: [
          'Recharge or replace batteries as recommended; keep the display and sensors dry.',
          'Use only compatible files and accessories supplied for the unit.'
        ],
        ar: [
          'اشحن البطارية أو استبدلها حسب التوصية وحافظ على جفاف الشاشة والمستشعرات.',
          'استخدم فقط المبردات والملحقات المتوافقة مع الجهاز.'
        ]
      }
    },
    ortho: {
      how: {
        en: [
          'Clean, isolate and etch or prepare the tooth surface as required by the bonding protocol.',
          'Position the bracket, band or appliance using a bracket holder or band seater and check the alignment.',
          'Light cure or set the adhesive fully, then engage the wire or elastic tie carefully.',
          'Give the patient oral-hygiene instructions and schedule regular orthodontic adjustments.'
        ],
        ar: [
          'نظّف السن واعزله ثم جهّز السطح حسب بروتوكول اللصق المطلوب.',
          'ضع الحاصرة أو الشريط أو الجهاز باستخدام أداة التثبيت وتأكد من المحاذاة.',
          'عالج اللاصق بالضوء أو انتظر تمام التصلب ثم ثبّت السلك أو الرباط المطاطي.',
          'قدّم للمريض تعليمات العناية بالفم وحدّد مواعيد الضبط الدورية.'
        ]
      },
      extra: {
        en: [
          'Choose the prescription, size and torque required for each case before ordering.',
          'Keep materials tightly closed and protected from moisture and direct light.'
        ],
        ar: [
          'حدّد المواصفة والمقاس وعزم الحاصرة المطلوب لكل حالة قبل الطلب.',
          'أغلق المواد بإحكام واحمِها من الرطوبة والضوء المباشر.'
        ]
      }
    },
    impression: {
      how: {
        en: [
          'Mix the material with the recommended water or catalyst ratio for the stated working time.',
          'Load the tray evenly and seat it gently, keeping the tissues and tongue clear.',
          'Hold the tray steady until the material has fully set, then remove it with a straight pull.',
          'Rinse the impression, disinfect it according to protocol and dry it before pouring.'
        ],
        ar: [
          'اخلط المادة بنسبة الماء أو المحفّز الموصى بها بما يناسب زمن العمل المذكور.',
          'ضع المادة بالتساوي في الصينية وأدخلها برفق مع تجنب الأنسجة واللسان.',
          'ثبّت الصينية حتى اكتمال التصلب ثم أزلها بسحب مستقيم.',
          'اشطف الطبعة وعقّمها حسب البروتوكول وجفّفها قبل صبّ النموذج.'
        ]
      },
      extra: {
        en: [
          'Use fresh material within its shelf life; incorrect mixing shortens working time and reduces detail.',
          'Store powder and pastes in a cool, dry place with lids tightly closed.'
        ],
        ar: [
          'استخدم مادة صالحة ضمن تاريخ الصلاحية؛ فالخلط الخاطئ يقصّر زمن العمل ويقلّل دقة التفاصيل.',
          'يُحفظ المسحوق والمعاجين في مكان بارد وجاف مع إحكام إغلاق الأغطية.'
        ]
      }
    },
    cement: {
      how: {
        en: [
          'Clean and dry the preparation without over-drying dentine, and protect the pulp when indicated.',
          'Mix or dispense the cement following the manufacturer’s ratio and working-time instructions.',
          'Apply a thin, uniform layer and seat the restoration or post with steady pressure.',
          'Remove excess cement after the recommended set time and check the margins and occlusion.'
        ],
        ar: [
          'نظّف التحضير وجفّفه دون إفراط في تجفيف العاج، واحمِ اللب عند الحاجة.',
          'اخلط أو صرّف الأسمنت بنسبة وزمن العمل الموصى بهما من الشركة المصنعة.',
          'ضع طبقة رقيقة ومتساوية وثبّت الترميم أو الدوبل بضغط ثابت.',
          'أزل الفائض بعد زمن التصلب الموصى به وتحقق من الحواف والإطباق.'
        ]
      },
      extra: {
        en: [
          'Follow the instructions for dentine conditioning or bonding agents if the system requires them.',
          'Check the expiry date and keep capsules or pastes sealed until the moment of use.'
        ],
        ar: [
          'اتبع تعليمات معالجة العاج أو عوامل اللصق إذا كان النظام يتطلبها.',
          'تحقق من تاريخ الصلاحية وأبقِ الكبسولات أو المعاجين مغلقة حتى لحظة الاستخدام.'
        ]
      }
    },
    labEquip: {
      how: {
        en: [
          'Clean the shade guide or articulator components before use and work under consistent lighting.',
          'For shade selection, compare in natural daylight and record the shade immediately.',
          'For articulation, mount accurate models with the bite registration and verify the hinge axis.',
          'Store the instrument in its case after cleaning to protect moving parts.'
        ],
        ar: [
          'نظّف دليل الألوان أو أجزاء المفصل قبل الاستخدام واعمل تحت إضاءة ثابتة.',
          'لاختيار اللون، قارن تحت ضوء النهار الطبيعي وسجّل الدرجة فوراً.',
          'للتركيب على المفصل، ثبّت النماذج باستخدام تسجيل الإطباق وتحقق من محور المفصل.',
          'احفظ الأداة في علبتها بعد التنظيف لحماية الأجزاء المتحركة.'
        ]
      },
      extra: {
        en: [
          'Replace worn or faded shade tabs to keep colour communication accurate.',
          'Calibrate and maintain moving parts periodically.'
        ],
        ar: [
          'استبدل الشرائح الباهتة أو التالفة لضمان دقة التواصل اللوني مع المختبر.',
          'اضبط الأجزاء المتحركة وصيانتها بشكل دوري.'
        ]
      }
    },
    implant: {
      how: {
        en: [
          'Review the patient’s radiographs and surgical guide, and follow the accepted implant protocol.',
          'Perform the osteotomy with the matching drills and copious irrigation at the recommended speed.',
          'Place the implant with controlled torque and verify position and primary stability radiographically.',
          'Close the surgical site and provide post-operative instructions and the correct healing period.'
        ],
        ar: [
          'راجع أشعة المريض ودليل الجراحة واتبع بروتوكول الزراعة المعتمد.',
          'أجرِ الحفر بالمثاقب المخصصة مع شطف وفير وبالسرعة الموصى بها.',
          'ثبّت الزرعة بعزم محكوم وتحقق من الموضع والثبات الأولي بالأشعة.',
          'أغلق موقع الجراحة وقدّم تعليمات ما بعد العملية وفترة الشفاء المناسبة.'
        ]
      },
      extra: {
        en: [
          'Implant systems, diameters and lengths must be selected per case by a qualified clinician.',
          'Use only original matching prosthetic components and sterile surgical accessories.'
        ],
        ar: [
          'يختار الطبيب المختص نظام الزراعة والقطر والطول المناسبين لكل حالة.',
          'استخدم فقط مكونات التعويض الأصلية المطابقة وملحقات الجراحة المعقمة.'
        ]
      }
    },
    surgery: {
      how: {
        en: [
          'Prepare a sterile field and use sterile instruments and disposables for every surgical procedure.',
          'Handle blades, sutures and grafts with sterile instruments and avoid touching working surfaces.',
          'Control bleeding with pressure and the appropriate haemostatic agent before closing.',
          'Dispose of sharps in a approved container and document all placed materials.'
        ],
        ar: [
          'جهّز مجالاً معقماً واستخدم أدوات ومستلزمات معقمة لكل إجراء جراحي.',
          'تناول الشفرات والخيوط والطعوم بأدوات معقمة وتجنب لمس الأسطح العاملة.',
          'تحكم في النزيف بالضغط وباستخدام المرقئ المناسب قبل الإغلاق.',
          'تخلّص من الأدوات الحادة في حاوية معتمدة وسجّل جميع المواد الموضوعة.'
        ]
      },
      extra: {
        en: [
          'Single-use items must never be resterilized or reused.',
          'Check pack integrity and expiry dates before opening; do not use a damaged sterile pack.'
        ],
        ar: [
          'لا يُعاد تعقيم أو استخدام المواد المصممة للاستعمال مرة واحدة.',
          'تحقق من سلامة العبوة وتاريخ الصلاحية قبل فتحها، ولا تستخدم عبوة معقمة تالفة.'
        ]
      }
    },
    sterilization: {
      how: {
        en: [
          'Brush and ultrasonically clean instruments to remove all organic debris before sterilization.',
          'Pack instruments in suitable sterilization pouches with chemical indicators and load loosely.',
          'Run the validated cycle for the load type and let packs dry completely before storage.',
          'Check cycle prints, indicator changes and maintenance logs regularly.'
        ],
        ar: [
          'نظّف الأدوات بالفرشاة والموجات فوق الصوتية لإزالة كل البقايا العضوية قبل التعقيم.',
          'عبّئ الأدوات في أكياس تعقيم مناسبة مع مؤشرات كيميائية ولا تزحم الجهاز.',
          'شغّل الدورة المعتمدة لنوع الحمل واترك الأكياس تجف تماماً قبل التخزين.',
          'راجع تقارير الدورات وتغيّر المؤشرات وسجلات الصيانة بانتظام.'
        ]
      },
      extra: {
        en: [
          'Use only sterilizers and disinfectants approved for medical/dental instruments.',
          'Keep disinfectant containers closed, labelled and away from direct sunlight.'
        ],
        ar: [
          'استخدم أجهزة التعقيم والمطهرات المعتمدة لأدوات الأسنان فقط.',
          'أبقِ عبوات المطهر مغلقة ومُعلّمة وبعيدة عن أشعة الشمس المباشرة.'
        ]
      }
    },
    clinicEquip: {
      how: {
        en: [
          'Inspect the unit, handpiece or accessory and connect it securely before each session.',
          'Follow the manufacturer’s settings for speed, water spray, power or air pressure.',
          'Run the recommended flush or test cycle at the start and end of the working day.',
          'Clean and disinfect external surfaces and sterilize detachable handpieces between patients.'
        ],
        ar: [
          'افحص الجهاز أو القطعة اليدوية وثبّت التوصيل جيداً قبل كل جلسة.',
          'اتبع إعدادات الشركة المصنعة للسرعة أو رش الماء أو القدرة أو ضغط الهواء.',
          'شغّل دورة الشطف أو الاختبار الموصى بها في بداية ونهاية يوم العمل.',
          'نظّف وعقّم الأسطح الخارجية وعقّم القطع اليدوية القابلة للفصل بين المرضى.'
        ]
      },
      extra: {
        en: [
          'Arrange periodic servicing by a qualified technician and keep the warranty and manual.',
          'Use genuine spare parts, filters and consumables compatible with the unit.'
        ],
        ar: [
          'احجز صيانة دورية لدى فني معتمد واحتفظ بدليل الاستخدام وورقة الضمان.',
          'استخدم قطع الغيار والفلاتر والمستلزمات الأصلية المتوافقة مع الجهاز.'
        ]
      }
    },
    anesthesia: {
      how: {
        en: [
          'Check the patient’s medical history, allergies and weight before administering local anesthesia.',
          'Use a sterile needle and cartridge, aspirate before injection and inject slowly.',
          'Wait for the onset of anesthesia and confirm comfort before starting the procedure.',
          'Dispose of cartridges and needles immediately in a sharps container.'
        ],
        ar: [
          'راجع التاريخ المرضي والحساسية والوزن قبل إعطاء التخدير الموضعي.',
          'استخدم إبرة وكبسولة معقمتين، واسحب المكبس للتحقق قبل الحقن، واحقن ببطء.',
          'انتظر بدء مفعول التخدير وتأكد من راحة المريض قبل بدء الإجراء.',
          'تخلّص من الكبسولات والإبر فوراً في حاوية الأدوات الحادة.'
        ]
      },
      extra: {
        en: [
          'Administer only by a licensed dental professional and observe maximum recommended doses.',
          'Store cartridges at room temperature away from light and never use a damaged cartridge.'
        ],
        ar: [
          'يُعطى فقط بواسطة طبيب أسنان مرخّص مع الالتزام بالجرعة القصوى الموصى بها.',
          'يُحفظ في درجة حرارة الغرفة بعيداً عن الضوء، ولا تُستخدم كبسولة تالفة.'
        ]
      }
    },
    preventive: {
      how: {
        en: [
          'Clean and dry the teeth and isolate the area before applying the preventive material.',
          'Apply a thin, even layer with the supplied applicator and allow it to set as directed.',
          'Advise the patient not to eat or drink for the recommended period after application.',
          'Schedule regular recall visits and professional cleaning.'
        ],
        ar: [
          'نظّف الأسنان وجفّفها وعزل المنطقة قبل وضع المادة الوقائية.',
          'ضع طبقة رقيقة ومتساوية بالأداة المرفقة وانتظر التصلب حسب التعليمات.',
          'انصح المريض بعدم الأكل أو الشرب خلال الفترة الموصى بها بعد التطبيق.',
          'حدّد زيارات متابعة دورية وتنظيفاً احترافياً للأسنان.'
        ]
      },
      extra: {
        en: [
          'Choose fluoride or preventive products according to the patient’s age and caries risk.',
          'Keep the container closed and follow the stated storage and shelf-life instructions.'
        ],
        ar: [
          'اختر منتجات الفلورايد أو الوقاية حسب عمر المريض ودرجة خطر التسوس.',
          'أغلق العبوة والتزم بتعليمات التخزين وتاريخ الصلاحية.'
        ]
      }
    }
,
    'ortho-bracket': {
      how: {
        en: ['Select the prescription/slot that matches the case plan.', 'Bond on a clean, isolated enamel surface following the adhesive protocol.', 'Seat and position the bracket, remove excess, then light-cure as directed.'],
        ar: ['اختر الوصفة/السلوت المناسبة لخطة الحالة.', 'الصق على سطح مينا نظيف ومعزول حسب بروتوكول اللاصق.', 'ثبّت الحاصرة واضبط موضعها وأزل الزيادة ثم صلّب بالضوء حسب التعليمات.']
      },
      extra: { en: ['Confirm system (MBT/Roth), slot size, and kit contents before ordering.'], ar: ['أكد النظام (MBT/Roth) ومقاس السلوت ومحتوى الطقم قبل الطلب.'] }
    },
    'ortho-adhesive': {
      how: {
        en: ['Clean and etch/condition enamel as per the adhesive system.', 'Apply primer/adhesive to the tooth and bracket base as instructed.', 'Position the bracket, remove flash, and light-cure from recommended angles.'],
        ar: ['نظّف المينا واشتغل conditioning/etch حسب نظام اللاصق.', 'ضع البرايمر/اللاصق على السن وقاعدة الحاصرة حسب التعليمات.', 'ضع الحاصرة وأزل الزيادة وصلّب بالضوء من الزوايا الموصى بها.']
      },
      extra: { en: ['Store and handle according to manufacturer instructions.', 'Confirm kit format and compatibility with your brackets.'], ar: ['يُخزّن ويُستخدم حسب تعليمات الشركة المصنعة.', 'أكد شكل العبوة والتوافق مع الحاصرات المستخدمة.'] }
    },
    'ortho-wire': {
      how: {
        en: ['Select wire size/type for the treatment stage.', 'Insert into bracket slots/tubes and ligate as planned.', 'Check comfort and trim distal ends safely.'],
        ar: ['اختر مقاس/نوع السلك حسب مرحلة العلاج.', 'أدخل السلك في سلوت الحاصرات/الأنابيب واربطه حسب الخطة.', 'تأكد من الراحة وقص الأطراف الخلفية بأمان.']
      },
      extra: { en: ['Confirm alloy, size, arch form (U/L), and quantity.'], ar: ['أكد الخامة والمقاس وشكل القوس (علوي/سفلي) والكمية.'] }
    },
    'ortho-screw': {
      how: {
        en: ['Incorporate in the expansion appliance as designed by the lab/clinician.', 'Activate (turn) according to the prescribed expansion protocol.', 'Monitor expansion progress at follow-ups.'],
        ar: ['يُدمج في جهاز التوسيع حسب تصميم المعمل/الطبيب.', 'يتم تفعيله (اللف) حسب بروتوكول التوسيع الموصوف.', 'تابع تقدم التوسيع في زيارات المتابعة.']
      },
      extra: { en: ['Confirm screw size/expansion range and activation key availability.'], ar: ['أكد مقاس البرغي/مدى التوسيع وتوفر مفتاح التفعيل.'] }
    },
    'ortho-band': {
      how: {
        en: ['Select the correct band size by trying on the tooth.', 'Cement/seat the band fully and remove excess cement.', 'Attach the planned tubes/attachments as needed.'],
        ar: ['اختر مقاس الحلقة المناسب بالتجربة على السن.', 'ثبّت الحلقة بالأسمنت بالكامل وأزل الزيادة.', 'ركّب الأنابيب/الملحقات المطلوبة حسب الخطة.']
      },
      extra: { en: ['Confirm tooth (UR/UL/LR/LL), size range, and quantity.'], ar: ['أكد السن (علوي/سفلي يمين/يسار) ونطاق المقاسات والكمية.'] }
    },
    'ortho-ligature': {
      how: {
        en: ['Place the ligature over bracket wings to secure the archwire.', 'Use a ligature gun or instrument for quick placement.', 'Replace as needed during adjustment visits.'],
        ar: ['ضع الرباطة على أجنحة الحاصرة لتثبيت السلك القوسي.', 'استخدم مسدس/أداة الرباط للتركيب السريع.', 'استبدلها عند الحاجة أثناء زيارات الضبط.']
      },
      extra: { en: ['Confirm color/size and pack quantity.'], ar: ['أكد اللون/المقاس وكمية العبوة.'] }
    },
    'ortho-button': {
      how: {
        en: ['Bond to a clean, conditioned enamel surface.', 'Use for elastics, chains, or traction as planned.', 'Check attachment security after curing.'],
        ar: ['الصق على سطح مينا نظيف ومجهّز.', 'يُستخدم للمطاط أو السلاسل أو السحب حسب الخطة.', 'تأكد من ثبات الملحق بعد التصلب.']
      },
      extra: { en: ['Confirm base type and pack size.'], ar: ['أكد نوع القاعدة وحجم العبوة.'] }
    },
    'ortho-tube': {
      how: {
        en: ['Select tube type compatible with the archwire and prescription.', 'Bond or weld to the molar band/tooth as indicated.', 'Verify archwire insertion and free sliding.'],
        ar: ['اختر نوع الأنبوب المتوافق مع السلك والوصفة.', 'الصق أو اللحمه على حلقة/سن الضرس حسب الحالة.', 'تأكد من دخول السلك وحركته بحرية.']
      },
      extra: { en: ['Confirm tube configuration, slot size, and side (UR/UL/LR/LL).'], ar: ['أكد تكوين الأنبوب ومقاس السلوت والجهة (علوي/سفلي يمين/يسار).'] }
    },
    'ortho-retractor': {
      how: {
        en: ['Place gently to retract cheeks/lips and improve visibility.', 'Use during bonding, photos, or isolation as needed.', 'Clean/disinfect after use per clinic protocol.'],
        ar: ['ضعه بلطف لإبعاد الخد/الشفاه وتحسين الرؤية.', 'يُستخدم أثناء اللصق أو التصوير أو العزل حسب الحاجة.', 'نظّفه/عقّمه بعد الاستخدام حسب بروتوكول العيادة.']
      },
      extra: { en: ['Confirm size/type and whether autoclavable or disposable.'], ar: ['أكد المقاس/النوع وهل هو قابل للتعقيم أم للاستخدام مرة واحدة.'] }
    },
    'ortho-alginate': {
      how: {
        en: ['Measure powder and water per manufacturer ratio and mix to a smooth consistency.', 'Load tray and take the impression with steady pressure.', 'Pour the model within the recommended time.'],
        ar: ['قِس البودر والماء حسب نسبة الشركة المصنعة واخلط حتى قوام متجانس.', 'حمّل الطبعة في التراي وخذ الطبعة بضغط ثابت.', 'اصب الموديل خلال الوقت الموصى به.']
      },
      extra: { en: ['Confirm set time/pack size and storage conditions.'], ar: ['أكد زمن التصلب/حجم العبوة وشروط التخزين.'] }
    },
    'ortho-instrument': {
      how: {
        en: ['Use for the intended orthodontic clinical step.', 'Clean and sterilize after each use according to clinic protocol.', 'Inspect tips/joints regularly for wear.'],
        ar: ['استخدمها للخطوة السريرية التقويمية المخصصة لها.', 'نظّفها وعقّمها بعد كل استخدام حسب بروتوكول العيادة.', 'افحص الأطراف والمفاصل دوريًا للتأكد من عدم التآكل.']
      },
      extra: { en: ['Confirm instrument model/size and brand before ordering.'], ar: ['أكد موديل/مقاس الأداة والماركة قبل الطلب.'] }
    }
  },

  products: [

    /* ===================== ENDODONTICS ===================== */
    {
      id: 'endo-mani-kfile', cat: 'endodontics', sub: 'Manual Files', kind: 'file',
      img: 'img/endo/endo-mani-kfile.jpg',
      alt: { en: 'Mani K-File stainless steel hand files, pack of 6', ar: 'مبردات Mani K-File اليدوية من الفولاذ المقاوم للصدأ، عبوة 6 قطع' },
      name: { en: 'Mani K-File Stainless Steel', ar: 'مبرد Mani K-File يدوي' },
      tag:  { en: 'Hand K-Files · Root Canal Preparation', ar: 'مبردات K يدوية · تحضير قناة الجذر' },
      summary: { en: 'Stainless steel hand files for tactile canal scouting, negotiation and shaping.', ar: 'مبردات يدوية من الفولاذ المقاوم للصدأ لاستكشاف القناة وتشكيلها بالحس اللمسي.' },
      specs: [
        { en: 'Sizes 08–40, lengths 21 / 25 / 29 mm; colour-coded handles.', ar: 'المقاسات 08–40 بأطوال 21 / 25 / 29 مم بمقابض مميزة بالألوان.' },
        { en: 'Pack of 6 files per size; ISO standard.', ar: 'عبوة من 6 مبردات لكل مقاس وفق معيار ISO.' }
      ],
      keywords: 'mani k-file k file hand stainless steel iso root canal'
    },
    {
      id: 'endo-waveone', cat: 'endodontics', sub: 'Rotary Files', kind: 'file',
      img: 'img/endo/endo-waveone.jpg',
      alt: { en: 'WaveOne Gold reciprocating NiTi files, sterile pack of 3', ar: 'مبردات WaveOne Gold الترددية من نيكل تيتانيوم، عبوة معقمة من 3 قطع' },
      name: { en: 'WaveOne Gold Reciprocating Files', ar: 'مبردات WaveOne Gold الترددية' },
      tag:  { en: 'NiTi Reciprocating Single-Use Files', ar: 'مبردات نيكل تيتانيوم ترددية لمرة واحدة' },
      summary: { en: 'Gold-treated NiTi reciprocating files designed for single-file canal shaping.', ar: 'مبردات نيكل تيتانيوم معالجة ذهبياً لتشكيل القناة بمبرد واحد بنظام الحركة الترددية.' },
      specs: [
        { en: 'Primary, Medium and Small sizes; 25 mm length.', ar: 'المقاسات Primary و Medium و Small بطول 25 مم.' },
        { en: 'Single-use pack of 3 files; use only with a compatible reciprocating motor.', ar: 'عبوة من 3 مبردات للاستعمال مرة واحدة، وتُستخدم مع محرك ترددي متوافق.' }
      ],
      keywords: 'dentsply sirona waveone gold reciprocating niti rotary single file'
    },
    {
      id: 'endo-gp', cat: 'endodontics', sub: 'Gutta Percha', kind: 'endoFill',
      img: 'img/endo/endo-gp.jpg',
      alt: { en: 'Dentsply Sirona ISO colour-coded gutta-percha points box', ar: 'علبة مخاريط جوتا بيرشا Dentsply Sirona بألوان ISO القياسية' },
      name: { en: 'Dentsply Sirona Gutta-Percha Points', ar: 'مخاريط جوتا بيرشا Dentsply Sirona' },
      tag:  { en: 'Standardized Obturation Cones', ar: 'مخاريط حشو قياسية' },
      summary: { en: 'Standardized gutta-percha cones matched to ISO file sizes for root canal obturation.', ar: 'مخاريط جوتا بيرشا قياسية تطابق مقاسات مبردات ISO لحشو قناة الجذر.' },
      specs: [
        { en: 'Sizes 15–60, 0.02 and 0.04 taper; 30 mm length.', ar: 'المقاسات 15–60 بزاوية 0.02 و 0.04 وطول 30 مم.' },
        { en: 'Box of 60 or 120 points; also available in accessory assorted sizes.', ar: 'علبة 60 أو 120 نقطة، وتتوفر أيضاً المقاسات الإضافية المشتركة.' }
      ],
      keywords: 'dentsply gutta percha gp points cones obturation iso'
    },
    {
      id: 'endo-paper', cat: 'endodontics', sub: 'Paper Points', kind: 'endoFill',
      img: 'img/endo/endo-paper.jpg',
      alt: { en: 'Meta Biomed sterile absorbent paper points sliding dispenser box', ar: 'علبة نقاط ورقية ماصة معقمة Meta Biomed' },
      name: { en: 'Meta Biomed Absorbent Paper Points', ar: 'نقاط ورقية ماصة Meta Biomed' },
      tag:  { en: 'Sterile Canal Drying Points', ar: 'نقاط تجفيف قناة معقمة' },
      summary: { en: 'Highly absorbent sterile paper points for drying the canal before obturation.', ar: 'نقاط ورقية معقمة عالية الامتصاص لتجفيف القناة قبل الحشو.' },
      specs: [
        { en: 'Standardized sizes matching ISO files (2%, 4%, 6% taper).', ar: 'مقاسات قياسية مطابقة لمبردات ISO (زاوية 2%، 4%، 6%).' },
        { en: 'Sliding dispenser box of 60 / 120 / 200 points; colour-coded and length marked.', ar: 'علبة منزلقة بـ 60 أو 120 أو 200 نقطة، مميزة بالألوان وعلامات الطول.' }
      ],
      keywords: 'meta biomed absorbent paper points sterile drying canal iso'
    },
    {
      id: 'endo-ahplus', cat: 'endodontics', sub: 'Sealers', kind: 'endoFill',
      img: 'img/endo/endo-ahplus.jpg',
      alt: { en: 'Dentsply AH Plus root canal sealer Paste A and Paste B tubes', ar: 'عبوة مانع حشو قناة الجذر AH Plus عجينة A و B' },
      name: { en: 'AH Plus Root Canal Sealer', ar: 'مانع حشو قناة الجذر AH Plus' },
      tag:  { en: 'Epoxy-Amine Permanent Sealer', ar: 'مانع دائم من الإيبوكسي والأمين' },
      summary: { en: 'Two-paste epoxy-amine sealer with low shrinkage and long-term dimensional stability.', ar: 'مانع عجينتين من الإيبوكسي والأمين بانكماش منخفض وثبات أبعادي طويل الأمد.' },
      specs: [
        { en: 'Paste A + Paste B, 4 g each; mixing ratio 1:1 by length.', ar: 'عجينة A + عجينة B بوزن 4 جم لكل منهما، بنسبة خلط 1:1 بالطول.' },
        { en: 'Working time about 4 hours; final set about 8 hours; radiopaque.', ar: 'زمن العمل حوالي 4 ساعات والتصلب النهائي حوالي 8 ساعات، ومقاوم للأشعة.' }
      ],
      keywords: 'dentsply ah plus epoxy sealer root canal two paste'
    },
    {
      id: 'endo-naocl', cat: 'endodontics', sub: 'Medication & Irrigation', kind: 'endoFill',
      img: 'img/endo/endo-naocl.jpg',
      alt: { en: 'Cerkamed Chloraxid 5.25% sodium hypochlorite bottle with adapter and dispenser', ar: 'زجاجة كلوراكسيد 5.25% هيبوكلوريت الصوديوم مع المحول والرأس الموزع' },
      name: { en: 'Cerkamed Chloraxid 5.25% NaOCl', ar: 'كلوراكسيد 5.25% هيبوكلوريت الصوديوم Cerkamed' },
      tag:  { en: 'Endodontic Irrigant · Antimicrobial', ar: 'محلول شطف قناة · مضاد للبكتيريا' },
      summary: { en: 'Stabilized 5.25% sodium hypochlorite solution for root canal irrigation and disinfection.', ar: 'محلول هيبوكلوريت صوديوم 5.25% مثبّت لشطف القناة وتطهيرها.' },
      specs: [
        { en: 'Bottle of 200 g or 400 g with screw-cap Luer-Lock adapter and dispensing syringe.', ar: 'زجاجة 200 جم أو 400 جم مع غطاء محول Luer-Lock ورأس توزيع.' },
        { en: 'Use with a side-vented irrigation needle; never bind the needle in the canal.', ar: 'يُستخدم بإبرة شطف جانبية التهوية، ولا تُحبس الإبرة داخل القناة أبداً.' }
      ],
      keywords: 'cerkamed chloraxid naocl sodium hypochlorite irrigant 5.25'
    },
    {
      id: 'endo-woodpex', cat: 'endodontics', sub: 'Apex Locator', kind: 'endoEquip',
      img: 'img/endo/endo-woodpex.jpg',
      alt: { en: 'Woodpecker Woodpex III electronic apex locator with colour LCD display', ar: 'جهاز Woodpecker Woodpex III الإلكتروني لتحديد ذروة الجذر بشاشة ملونة' },
      name: { en: 'Woodpex III Apex Locator', ar: 'جهاز تحديد ذروة الجذر Woodpex III' },
      tag:  { en: 'Electronic Apex Locator', ar: 'جهاز إلكتروني لتحديد الذروة' },
      summary: { en: 'Multi-frequency electronic apex locator with colour display and adjustable sensitivity.', ar: 'جهاز إلكتروني متعدد الترددات لتحديد الذروة بشاشة ملونة وحساسية قابلة للضبط.' },
      specs: [
        { en: 'Works in dry or wet canals; auto-calibration and audio signal.', ar: 'يعمل في القنوات الجافة أو الرطبة مع معايرة تلقائية وإشارة صوتية.' },
        { en: 'Supplied with file clip, lip clip, probe and rechargeable battery.', ar: 'مرفق به مشبك المبرد ومشبك الشفة والمجس وبطارية قابلة للشحن.' }
      ],
      keywords: 'woodpecker woodpex iii apex locator foramen electronic'
    },
    {
      id: 'endo-xsmart', cat: 'endodontics', sub: 'Endomotors', kind: 'endoEquip',
      img: 'img/endo/endo-xsmart.jpg',
      alt: { en: 'Dentsply X-Smart Plus cordless endodontic motor and contra-angle handpiece', ar: 'محرك علاج الجذور اللاسلكي Dentsply X-Smart Plus مع القطعة الزاوية' },
      name: { en: 'X-Smart Plus Endo Motor', ar: 'محرك علاج الجذور X-Smart Plus' },
      tag:  { en: 'Cordless Endodontic Motor with Apex Locator', ar: 'محرك لاسلكي لعلاج الجذور مع محدد ذروة' },
      summary: { en: 'Cordless endodontic motor with preset NiTi programs and integrated apex locator.', ar: 'محرك لاسلكي لعلاج الجذور ببرامج جاهزة لمبردات النيكل تيتانيوم ومحدد ذروة مدمج.' },
      specs: [
        { en: 'Adjustable speed and torque; contra-angle handpiece autoclavable.', ar: 'سرعة وعزم قابلان للضبط، والقطعة الزاوية قابلة للتعقيم بالأوتوكلاف.' },
        { en: 'Rechargeable base station with LED display and file-adapter accessories.', ar: 'قاعدة شحن بشاشة LED مع محولات المبردات الملحقة.' }
      ],
      keywords: 'dentsply x-smart plus endo motor cordless apex locator niti'
    },

    /* --- Manual Files · extra brands --- */
    {
      id: 'endo-dentsply-kfile', cat: 'endodontics', sub: 'Manual Files', kind: 'file',
      img: 'img/endo/endo-dentsply-kfile.webp',
      alt: { en: 'Dentsply M-Access K-Files 21 mm stainless steel hand files', ar: 'مبردات Dentsply M-Access K يدوية من الفولاذ المقاوم للصدأ بطول 21 مم' },
      name: { en: 'Dentsply M-Access K-Files', ar: 'مبردات Dentsply M-Access K يدوية' },
      tag:  { en: 'Hand K-Files · ISO Standard', ar: 'مبردات K يدوية · معيار ISO' },
      summary: { en: 'Stainless steel hand K-files with ergonomic handle for canal negotiation and scouting.', ar: 'مبردات K يدوية من الفولاذ المقاوم للصدأ بمقبض مريح لاستكشاف القناة وتشكيلها.' },
      specs: [
        { en: 'Sizes #06–#130, 21 mm length; 2% taper.', ar: 'المقاسات #06–#130 بطول 21 مم وبزاوية 2%.' },
        { en: 'Pack of 6 files; square cross-section up to size #40 and triangular above.', ar: 'عبوة 6 مبردات، مقطع مربع حتى المقاس #40 ومثلث فوق ذلك.' }
      ],
      keywords: 'dentsply m-access k files hand stainless steel iso root canal'
    },
    {
      id: 'endo-neoendo-kfile', cat: 'endodontics', sub: 'Manual Files', kind: 'file',
      img: 'img/endo/endo-neoendo-kfile.png',
      alt: { en: 'Neoendo stainless steel K-Files hand instruments pack', ar: 'عبوة مبردات Neoendo K اليدوية من الفولاذ المقاوم للصدأ' },
      name: { en: 'Neoendo K-Files Stainless Steel', ar: 'مبردات Neoendo K يدوية' },
      tag:  { en: 'Hand K-Files · Root Canal Negotiation', ar: 'مبردات K يدوية · تحضير قناة الجذر' },
      summary: { en: 'ISO hand K-files for initial canal penetration, patency and working-length establishment.', ar: 'مبردات K قياسية لفتح القناة والتأكد من سالكيتها وتحديد طول العمل.' },
      specs: [
        { en: 'Stainless steel with colour-coded silicone stoppers and handles.', ar: 'من الفولاذ المقاوم للصدأ مع محددات ومقابض ملونة.' },
        { en: 'Available in assorted ISO sizes and standard lengths; pack of 6.', ar: 'متوفرة بمقاسات ISO مختلفة وأطوال قياسية، عبوة 6 قطع.' }
      ],
      keywords: 'neoendo orikam k file hand stainless steel iso root canal'
    },

    /* --- Rotary Files · extra brands --- */
    {
      id: 'endo-protaper-gold', cat: 'endodontics', sub: 'Rotary Files', kind: 'file',
      img: 'img/endo/endo-protaper-gold.jpg',
      alt: { en: 'Dentsply Sirona ProTaper Gold rotary NiTi file system', ar: 'نظام مبردات ProTaper Gold الدورانية من نيكل تيتانيوم' },
      name: { en: 'ProTaper Gold Rotary Files', ar: 'مبردات ProTaper Gold الدورانية' },
      tag:  { en: 'NiTi Continuous Rotation · Variable Taper', ar: 'نيكل تيتانيوم دوران مستمر · تدرج متغير' },
      summary: { en: 'Gold heat-treated NiTi rotary files for efficient shaping of straight and curved canals.', ar: 'مبردات نيكل تيتانيوم معالجة ذهبياً لتشكيل القنوات المستقيمة والمنحنية بكفاءة.' },
      specs: [
        { en: 'Shaping and finishing files F1–F3 plus S1/S2; 21 mm and 25 mm lengths.', ar: 'مبردات التشكيل والإنهاء F1–F3 مع S1/S2 بأطوال 21 و 25 مم.' },
        { en: 'For use with a torque-controlled endodontic motor; single-patient use.', ar: 'تُستخدم مع محرك إندو مضبوط العزم، وتخصص لمريض واحد.' }
      ],
      keywords: 'dentsply protaper gold rotary niti files shaping variable taper'
    },
    {
      id: 'endo-reciproc-blue', cat: 'endodontics', sub: 'Rotary Files', kind: 'file',
      img: 'img/endo/endo-reciproc-blue.jpg',
      alt: { en: 'VDW Reciproc Blue reciprocating NiTi file pack', ar: 'عبوة مبردات VDW Reciproc Blue الترددية من نيكل تيتانيوم' },
      name: { en: 'VDW Reciproc Blue Files', ar: 'مبردات VDW Reciproc Blue الترددية' },
      tag:  { en: 'NiTi Reciprocating · Single-File Shaping', ar: 'نيكل تيتانيوم ترددي · تشكيل بمبرد واحد' },
      summary: { en: 'Blue-treated NiTi reciprocating files with enhanced flexibility for single-file canal shaping.', ar: 'مبردات نيكل تيتانيوم معالجة بالأزرق ومرنة لتشكيل القناة بمبرد واحد بنظام التردد.' },
      specs: [
        { en: 'Sizes R25, R40 and R50; 25 mm length; S-shaped cross-section.', ar: 'المقاسات R25 و R40 و R50 بطول 25 مم ومقطع على شكل S.' },
        { en: 'Sterile single-use blister pack; use with a compatible reciprocating motor.', ar: 'عبوة معقمة للاستعمال مرة واحدة، مع محرك ترددي متوافق.' }
      ],
      keywords: 'vdw reciproc blue reciprocating niti single file sterile'
    },

    /* --- Gutta Percha · extra brands --- */
    {
      id: 'endo-metagp', cat: 'endodontics', sub: 'Gutta Percha', kind: 'endoFill',
      img: 'img/endo/endo-metagp.webp',
      alt: { en: 'Meta Biomed 0.02 taper gutta-percha points box', ar: 'علبة مخاريط جوتا بيرشا Meta Biomed بزاوية 0.02' },
      name: { en: 'Meta Biomed Gutta-Percha Points 0.02', ar: 'مخاريط جوتا بيرشا Meta Biomed 0.02' },
      tag:  { en: 'Standardized ISO Obturation Cones', ar: 'مخاريط حشو قياسية ISO' },
      summary: { en: 'ISO colour-coded 0.02 taper gutta-percha cones matched to hand files for canal obturation.', ar: 'مخاريط جوتا بيرشا قياسية بزاوية 0.02 ومميزة بألوان ISO لمطابقة المبردات اليدوية.' },
      specs: [
        { en: '0.02 taper; assorted or single ISO sizes 15–60; 30 mm length.', ar: 'زاوية 0.02، بمقاسات ISO مشتركة أو منفردة 15–60 وطول 30 مم.' },
        { en: 'Box of 120 points; colour-coded for quick size identification.', ar: 'علبة 120 نقطة مميزة بالألوان لسهولة التعرف على المقاس.' }
      ],
      keywords: 'meta biomed gutta percha points 0.02 iso obturation cones'
    },
    {
      id: 'endo-reciproc-gp', cat: 'endodontics', sub: 'Gutta Percha', kind: 'endoFill',
      img: 'img/endo/endo-reciproc-gp.jpg',
      alt: { en: 'VDW Reciproc Blue matching gutta-percha points', ar: 'مخاريط جوتا بيرشا مطابقة لمبردات VDW Reciproc Blue' },
      name: { en: 'VDW Reciproc Blue Gutta-Percha', ar: 'جوتا بيرشا VDW Reciproc Blue' },
      tag:  { en: 'Matched Obturation Cones', ar: 'مخاريط حشو مطابقة لنظام التشكيل' },
      summary: { en: 'Gutta-percha cones matched to Reciproc Blue canal preparation for a tight apical seal.', ar: 'مخاريط جوتا بيرشا مطابقة لتحضير مبردات Reciproc Blue لإحكام إغلاق الذروة.' },
      specs: [
        { en: 'Available for R25, R40 and R50 sizes; 25 mm length.', ar: 'متوفرة للمقاسات R25 و R40 و R50 بطول 25 مم.' },
        { en: 'Use with a matching root canal sealer and compacted obturation technique.', ar: 'تُستخدم مع مانع حشو مناسب وتقنية حشو مكثف.' }
      ],
      keywords: 'vdw reciproc blue gutta percha gp cones matched obturation'
    },

    /* --- Paper Points · extra brands --- */
    {
      id: 'endo-protaper-paper', cat: 'endodontics', sub: 'Paper Points', kind: 'endoFill',
      img: 'img/endo/endo-protaper-paper.jpg',
      alt: { en: 'Dentsply ProTaper Next absorbent paper points box', ar: 'علبة نقاط ورقية ماصة Dentsply ProTaper Next' },
      name: { en: 'Dentsply ProTaper Paper Points', ar: 'نقاط ورقية ماصة ProTaper' },
      tag:  { en: 'Taper-Matched Canal Drying Points', ar: 'نقاط تجفيف مطابقة لتدرج القناة' },
      summary: { en: 'Sterile absorbent paper points matched to ProTaper file tapers for drying shaped canals.', ar: 'نقاط ورقية معقمة عالية الامتصاص مطابقة لتدرج مبردات ProTaper لتجفيف القناة بعد التشكيل.' },
      specs: [
        { en: 'Matched to ProTaper / ProTaper Next file sizes; colour-coded.', ar: 'مطابقة لمقاسات مبردات ProTaper / ProTaper Next ومميزة بالألوان.' },
        { en: 'Sterile dispenser box; single-use per canal.', ar: 'علبة توزيع معقمة، وتُستخدم مرة واحدة لكل قناة.' }
      ],
      keywords: 'dentsply protaper next paper points absorbent sterile drying'
    },
    {
      id: 'endo-reciproc-paper', cat: 'endodontics', sub: 'Paper Points', kind: 'endoFill',
      img: 'img/endo/endo-reciproc-paper.jpg',
      alt: { en: 'VDW Reciproc Blue absorbent paper points', ar: 'نقاط ورقية ماصة مطابقة لـ VDW Reciproc Blue' },
      name: { en: 'VDW Reciproc Blue Paper Points', ar: 'نقاط ورقية ماصة Reciproc Blue' },
      tag:  { en: 'Taper-Matched Canal Drying Points', ar: 'نقاط تجفيف مطابقة لتدرج القناة' },
      summary: { en: 'Absorbent paper points sized for Reciproc Blue preparations to dry canals before obturation.', ar: 'نقاط ورقية ماصة بمقاسات تناسب تحضير Reciproc Blue لتجفيف القناة قبل الحشو.' },
      specs: [
        { en: 'Available for R25, R40 and R50 sizes; 25 mm length.', ar: 'متوفرة للمقاسات R25 و R40 و R50 بطول 25 مم.' },
        { en: 'Sterile, single-use points in a dispenser box.', ar: 'نقاط معقمة للاستعمال مرة واحدة داخل علبة توزيع.' }
      ],
      keywords: 'vdw reciproc blue paper points absorbent sterile canal drying'
    },

    /* --- Sealers · extra brands --- */
    {
      id: 'endo-ahplus-bio', cat: 'endodontics', sub: 'Sealers', kind: 'endoFill',
      img: 'img/endo/endo-ahplus-bio.jpg',
      alt: { en: 'Dentsply AH Plus Bioceramic Sealer syringe', ar: 'حقنة مانع حشو قناة الجذر AH Plus Bioceramic' },
      name: { en: 'AH Plus Bioceramic Sealer', ar: 'مانع حشو حيوي سيراميكي AH Plus' },
      tag:  { en: 'Ready-to-Use Bioceramic Sealer', ar: 'مانع سيراميكي حيوي جاهز للاستخدام' },
      summary: { en: 'Premixed bioceramic root canal sealer delivered directly from a syringe with no mixing.', ar: 'مانع قناة سيراميكي حيوي جاهز الخلط يُحقن مباشرة من السرنجة دون مزج.' },
      specs: [
        { en: 'Ready-to-use syringe with disposable intra-canal applicator tips.', ar: 'سرنجة جاهزة مع رؤوس تطبيق داخل القناة لمرة واحدة.' },
        { en: 'High radiopacity, low solubility and biocompatible setting reaction.', ar: 'مقاومة عالية للأشعة، ذوبان منخفض وتفاعل تصلب متوافق حيوياً.' }
      ],
      keywords: 'dentsply ah plus bioceramic sealer premixed syringe root canal'
    },
    {
      id: 'endo-guttaflow2', cat: 'endodontics', sub: 'Sealers', kind: 'endoFill',
      img: 'img/endo/endo-guttaflow2.jpg',
      alt: { en: 'Coltene GuttaFlow 2 flowable gutta-percha and sealer kit', ar: 'طقم Coltene GuttaFlow 2 جوتا بيرشا سيالة ومانع حشو' },
      name: { en: 'Coltene GuttaFlow 2', ar: 'نظام Coltene GuttaFlow 2 للحشو' },
      tag:  { en: 'Flowable Gutta-Percha + Sealer', ar: 'جوتا بيرشا سيالة مع مانع حشو' },
      summary: { en: 'Room-temperature flowable gutta-percha combined with a sealer for single-step obturation.', ar: 'جوتا بيرشا سيالة بدرجة حرارة الغرفة ممزوجة بمانع حشو لحشو القناة في خطوة واحدة.' },
      specs: [
        { en: 'Capsule / applicator system with mixing tips; no heating required.', ar: 'نظام كبسولة ورأس تطبيق مع رؤوس خلط، دون الحاجة للتسخين.' },
        { en: 'Radiopaque, well-adapted flow into lateral canals and irregularities.', ar: 'مقاوم للأشعة ويتدفق لملء القنوات الجانبية والتفاوتات داخل القناة.' }
      ],
      keywords: 'coltene roeko guttaflow 2 flowable gutta percha sealer obturation'
    },

    /* --- Medication & Irrigation · extra brands --- */
    {
      id: 'endo-chlorcid', cat: 'endodontics', sub: 'Medication & Irrigation', kind: 'endoFill',
      img: 'img/endo/endo-chlorcid.jpg',
      alt: { en: 'Ultradent ChlorCid V 3% sodium hypochlorite IndiSpense syringe', ar: 'سرنجة Ultradent ChlorCid V 3% هيبوكلوريت الصوديوم' },
      name: { en: 'Ultradent ChlorCid V 3% NaOCl', ar: 'كلورسيد V 3% هيبوكلوريت الصوديوم Ultradent' },
      tag:  { en: 'Viscous Endodontic Irrigant', ar: 'محلول شطف قناة لزج' },
      summary: { en: 'Viscous 3% sodium hypochlorite solution for controlled irrigation and organic tissue dissolution.', ar: 'محلول هيبوكلوريت صوديوم 3% لزج لشطف القناة بتحكم أفضل وإذابة الأنسجة العضوية.' },
      specs: [
        { en: '30 ml IndiSpense syringe; delivered with NaviTip side-port irrigation tips.', ar: 'سرنجة IndiSpense سعة 30 مل، مع رؤوس شطف جانبية NaviTip.' },
        { en: 'Viscous formulation improves flow control and canal lubrication.', ar: 'التركيبة اللزجة تحسّن التحكم في التدفق وتليين القناة أثناء التحضير.' }
      ],
      keywords: 'ultradent chlorcid v 3% sodium hypochlorite naocl irrigant syringe'
    },
    {
      id: 'endo-pulpdent-edta', cat: 'endodontics', sub: 'Medication & Irrigation', kind: 'endoFill',
      img: 'img/endo/endo-pulpdent-edta.jpg',
      alt: { en: 'Pulpdent EDTA 17% solution bottles', ar: 'زجاجات محلول Pulpdent EDTA 17%' },
      name: { en: 'Pulpdent EDTA 17% Solution', ar: 'محلول Pulpdent EDTA 17%' },
      tag:  { en: 'Chelating Agent · Smear Layer Removal', ar: 'عامل مخلّب · إزالة الطبقة الملطخة' },
      summary: { en: 'Neutral-pH buffered 17% EDTA solution to decalcify canal walls and remove the smear layer.', ar: 'محلول EDTA 17% متعادل الأس الهيدروجيني لإزالة الكالسيوم من جدار القناة والطبقة الملطخة.' },
      specs: [
        { en: 'Bottles of 30 ml, 60 ml, 120 ml and 480 ml.', ar: 'متوفر بزجاجات 30 و 60 و 120 و 480 مل.' },
        { en: 'Final irrigation step after NaOCl; do not mix sodium hypochlorite and EDTA in one syringe.', ar: 'يُستخدم كخطوة شطف أخيرة بعد هيبوكلوريت الصوديوم، ولا يُخلط الاثنان في سرنجة واحدة.' }
      ],
      keywords: 'pulpdent edta 17% solution chelating smear layer irrigation root canal'
    },

    /* --- Apex Locator · extra brands --- */
    {
      id: 'endo-raypex6', cat: 'endodontics', sub: 'Apex Locator', kind: 'endoEquip',
      img: 'img/endo/endo-raypex6.png',
      alt: { en: 'VDW Raypex 6 electronic apex locator with touchscreen', ar: 'جهاز VDW Raypex 6 الإلكتروني لتحديد الذروة بشاشة لمس' },
      name: { en: 'VDW Raypex 6 Apex Locator', ar: 'جهاز تحديد الذروة VDW Raypex 6' },
      tag:  { en: 'Touchscreen Electronic Apex Locator', ar: 'جهاز إلكتروني لتحديد الذروة بشاشة لمس' },
      summary: { en: 'Electronic apex locator with colour touchscreen and Touch & Zoom precise length display.', ar: 'جهاز إلكتروني لتحديد الذروة بشاشة ملونة وميزة Touch & Zoom لعرض دقيق لطول القناة.' },
      specs: [
        { en: 'Plug-and-Start / Plug-and-Check operation with audio signals.', ar: 'تشغيل Plug-and-Start و Plug-and-Check مع إشارات صوتية.' },
        { en: 'Supplied with measuring cable, file holder, lip clip and charger.', ar: 'مرفق بكابل القياس وحامل المبرد ومشبك الشفة والشاحن.' }
      ],
      keywords: 'vdw raypex 6 apex locator touchscreen electronic working length'
    },
    {
      id: 'endo-rootzx2', cat: 'endodontics', sub: 'Apex Locator', kind: 'endoEquip',
      img: 'img/endo/endo-rootzx2.png',
      alt: { en: 'J. Morita Root ZX II apex locator unit with probe cord and holders', ar: 'جهاز J. Morita Root ZX II لتحديد الذروة مع الكابل والحاملات' },
      name: { en: 'J. Morita Root ZX II Apex Locator', ar: 'جهاز تحديد الذروة J. Morita Root ZX II' },
      tag:  { en: 'Ratio-Technique Apex Locator', ar: 'جهاز تحديد ذروة بتقنية النسبة' },
      summary: { en: 'Electronic apex locator using the ratio technique to measure working length in wet or dry canals.', ar: 'جهاز إلكتروني يعمل بتقنية النسبة لقياس طول العمل في القنوات الرطبة أو الجافة.' },
      specs: [
        { en: 'Accurate measurement unaffected by blood, discharge or electrolytes.', ar: 'قياس دقيق لا يتأثر بالدم أو الإفرازات أو المحاليل الكهربائية.' },
        { en: 'Kit includes probe cord, 3 file holders, lip clips and function tester.', ar: 'يشمل كابل المجس و 3 حوامل مبردات ومشابك شفة وجهاز فحص.' }
      ],
      keywords: 'j morita root zx ii apex locator ratio technique electronic'
    },

    /* --- Endomotors · extra brands --- */
    {
      id: 'endo-triautozx2', cat: 'endodontics', sub: 'Endomotors', kind: 'endoEquip',
      img: 'img/endo/endo-triautozx2.jpg',
      alt: { en: 'J. Morita Tri Auto ZX2 cordless endo motor with built-in apex locator', ar: 'محرك J. Morita Tri Auto ZX2 اللاسلكي مع محدد الذروة المدمج' },
      name: { en: 'J. Morita Tri Auto ZX2 Endo Motor', ar: 'محرك علاج الجذور J. Morita Tri Auto ZX2' },
      tag:  { en: 'Cordless Motor + Integrated Apex Locator', ar: 'محرك لاسلكي مع محدد ذروة مدمج' },
      summary: { en: 'Cordless endodontic handpiece combining rotary shaping with an integrated apex locator.', ar: 'قطعة إندو لاسلكية تجمع بين التشكيل الدوار ومحدد الذروة المدمج في يد واحدة.' },
      specs: [
        { en: 'Optimum Glide Path (OGP) and Optimum Torque Reverse (OTR) safety functions.', ar: 'وظائف أمان OGP لمسار الانزلاق و OTR لعكس العزم التلقائي.' },
        { en: 'Rechargeable handpiece with LCD display and autoclavable contra-angle.', ar: 'قطعة قابلة للشحن بشاشة LCD وزاوية قابلة للتعقيم بالأوتوكلاف.' }
      ],
      keywords: 'j morita tri auto zx2 cordless endo motor built in apex locator'
    },
    {
      id: 'endo-e-connect-s', cat: 'endodontics', sub: 'Endomotors', kind: 'endoEquip',
      img: 'img/endo/endo-e-connect-s.png',
      alt: { en: 'Eighteeth E-Connect S cordless brushless endo motor with apex locator', ar: 'محرك Eighteeth E-Connect S اللاسلكي بدون فرشاة مع محدد ذروة' },
      name: { en: 'Eighteeth E-Connect S Endo Motor', ar: 'محرك علاج الجذور Eighteeth E-Connect S' },
      tag:  { en: 'Brushless Cordless Motor + Apex Locator', ar: 'محرك لاسلكي بدون فرشاة مع محدد ذروة' },
      summary: { en: 'Cordless brushless endo motor with built-in apex locator, OLED display and smart torque control.', ar: 'محرك إندو لاسلكي بدون فرشاة مع محدد ذروة مدمج وشاشة OLED وتحكم ذكي بالعزم.' },
      specs: [
        { en: 'Multiple working modes (forward, reciprocation, auto-reverse); 1500 mAh battery.', ar: 'أوضاع عمل متعددة (أمامي، ترددي، عكسي تلقائي) وبطارية 1500 مللي أمبير.' },
        { en: 'Smart torque calibration and contra-angle handpiece for NiTi files.', ar: 'معايرة عزم ذكية وقطعة زاوية متوافقة مع مبردات النيكل تيتانيوم.' }
      ],
      keywords: 'eighteeth e-connect s brushless endo motor apex locator cordless'
    },

    /* ===================== ORTHODONTICS ===================== */








    /* ===================== IMPLANT ===================== */
    {
      id: 'imp-ts3', cat: 'implant', sub: 'Dental Implants', kind: 'implant',
      name: { en: 'Osstem TS III SA Implant', ar: 'زرعة Osstem TS III SA' },
      tag:  { en: 'Tapered Sandblasted & Anodized Implant', ar: 'زرعة مخروطية بالرمل والأنودة' },
      summary: { en: 'Tapered bone-level implant with sandblasted anodized surface for stable osseointegration.', ar: 'زرعة مخروطية على مستوى العظم بسطح معالج بالرمل والأنودة لثبات الاندماج العظمي.' },
      specs: [
        { en: 'Diameters 3.5 / 4.0 / 4.5 / 5.0 mm; lengths 7–14 mm.', ar: 'الأقطار 3.5 / 4.0 / 4.5 / 5.0 مم والأطوال من 7 إلى 14 مم.' },
        { en: 'Internal hex connection; sterile single-use titanium pack.', ar: 'اتصال سداسي داخلي، عبوة تيتانيوم معقمة للاستعمال مرة واحدة.' }
      ],
      keywords: 'osstem ts iii sa implant tapered anodized titanium'
    },
    {
      id: 'imp-blt', cat: 'implant', sub: 'Dental Implants', kind: 'implant',
      name: { en: 'Straumann Bone Level Tapered (BLT)', ar: 'زرعة Straumann Bone Level Tapered' },
      tag:  { en: 'Tapered Bone-Level Implant · SLActive', ar: 'زرعة مخروطية على مستوى العظم · SLActive' },
      summary: { en: 'Tapered bone-level implant with hydrophobic SLActive surface for demanding sites.', ar: 'زرعة مخروطية على مستوى العظم بسطح SLActive المحب للماء للحالات المعقدة.' },
      specs: [
        { en: 'Regular and Narrow CrossFit connections; multiple diameters and lengths.', ar: 'وصلات CrossFit Regular و Narrow بمقاسات وأطوال متعددة.' },
        { en: 'Sterile titanium grade 4 implant with matching prosthetic platform.', ar: 'زرعة تيتانيوم درجة 4 معقمة مع منصة تعويضية مطابقة.' }
      ],
      keywords: 'straumann blt bone level tapered slactive crossfit implant'
    },
    {
      id: 'imp-variobase', cat: 'implant', sub: 'Prosthetic Parts', kind: 'implant',
      name: { en: 'Variobase Abutment', ar: 'دعامة Variobase' },
      tag:  { en: 'Prosthetic Abutment Base', ar: 'قاعدة دعامة تعويضية' },
      summary: { en: 'Versatile titanium abutment base for screw-retained crowns and bridges.', ar: 'قاعدة دعامة تيتانيوم متعددة الاستخدامات للتيجان والجسور المثبتة بالبراغي.' },
      specs: [
        { en: 'Available for Regular and Narrow platforms with different cuff heights.', ar: 'تتوفر لمنصات Regular و Narrow بارتفاعات عنق مختلفة.' },
        { en: 'Use with the matching torque wrench and original screw.', ar: 'تُستخدم مع مفتاح العزم المخصص والبرغي الأصلي.' }
      ],
      keywords: 'straumann variobase abutment prosthetic screw retained titanium'
    },
    {
      id: 'imp-kit', cat: 'implant', sub: 'Surgical Kits', kind: 'implant',
      name: { en: 'Implant Surgical Kit', ar: 'طقم الجراحة لزراعة الأسنان' },
      tag:  { en: 'Organized Drill & Instrument Kit', ar: 'طقم منظم للمثاقب والأدوات' },
      summary: { en: 'Complete surgical kit holding sequence drills, guides, taps and depth gauges.', ar: 'طقم جراحي متكامل يضم مثاقب التسلسل ودلائل التوجيه والصنابير ومقاييس العمق.' },
      specs: [
        { en: 'Colour-coded drill sequence with cassette for sterilization.', ar: 'تسلسل مثاقب مميز بالألوان مع علبة قابلة للتعقيم.' },
        { en: 'Compatible drills can be purchased individually as replacements.', ar: 'يمكن شراء المثاقب المتوافقة بشكل فردي كقطع بديلة.' }
      ],
      keywords: 'implant surgical kit drill cassette guide tap depth gauge'
    },
    {
      id: 'imp-drills', cat: 'implant', sub: 'Burs & Drills', kind: 'implant',
      name: { en: 'Meisinger Implant Drill Set', ar: 'طقم مثاقب زراعة Meisinger' },
      tag:  { en: 'Sterile / Autoclavable Implant burs', ar: 'مثاقب زراعة معقمة / قابلة للتعقيم' },
      summary: { en: 'Precision surgical burs for implant site preparation and bone profiling.', ar: 'مثاقب جراحية دقيقة لتحضير موقع الزرعة وتشكيل العظم.' },
      specs: [
        { en: 'Round bur, pilot drill, sequence drills and bone profiler options.', ar: 'تشمل المثاقب الكروية ومثقب التوجيه ومثاقب التسلسل وأداة تشكيل العظم.' },
        { en: 'Use with copious sterile irrigation at the recommended speed.', ar: 'تُستخدم مع شطف معقم وفير وبالسرعة الموصى بها.' }
      ],
      keywords: 'meisinger implant drills pilot bur surgical bone profiler'
    },
    {
      id: 'imp-motormed', cat: 'implant', sub: 'Implant Micro-Motors', kind: 'implant',
      name: { en: 'W&H Implantmed SI-1015', ar: 'محرك زراعة W&H Implantmed SI-1015' },
      tag:  { en: 'Implant Micro-Motor with Torque Control', ar: 'محرك زراعة بالتحكم في العزم' },
      summary: { en: 'Implantology motor with adjustable torque, speed and cooling for surgical drilling.', ar: 'محرك زراعة بعزم وسرعة وتبريد قابلين للضبط للحفر الجراحي.' },
      specs: [
        { en: 'Torque range up to 70 Ncm with automatic torque stop.', ar: 'نطاق عزم يصل إلى 70 نيوتن سم مع إيقاف تلقائي عند الحد المضبوط.' },
        { en: 'Connects to a saline pump and foot control; handpiece autoclavable.', ar: 'يتصل بمضخة المحلول الملحي ودواسة القدم، والقطعة اليدوية قابلة للتعقيم.' }
      ],
      keywords: 'w&h implantmed si-1015 implant motor torque surgical'
    },

    /* ===================== PROSTHETICS ===================== */
    {
      id: 'pro-elitehd', cat: 'prosthetics', sub: 'Impression Materials & Accessories', kind: 'impression',
      name: { en: 'Zhermack Elite HD+ Putty & Light', ar: 'مادة طبعة Elite HD+ باتي ولايت' },
      tag:  { en: 'A-Silicone (VPES) Two-Step Impression', ar: 'سيليكون A بخطوتين للطبعة' },
      summary: { en: 'Addition silicone putty and light body for highly accurate crown and bridge impressions.', ar: 'سيليكون إضافة باتي ولايت بدي لطبعات دقيقة للتيجان والجسور.' },
      specs: [
        { en: 'Putty 300 ml + Light body 50 ml; fast or normal set.', ar: 'باتي 300 مل + لايت 50 مل، بتصلب سريع أو عادي.' },
        { en: 'Excellent dimensional stability and hydrophobic detail reproduction.', ar: 'ثبات أبعادي ممتاز ونقل دقيق للتفاصيل.' }
      ],
      keywords: 'zhermack elite hd+ putty light addition silicone vp es impression'
    },
    {
      id: 'pro-impregum', cat: 'prosthetics', sub: 'Impression Materials & Accessories', kind: 'impression',
      name: { en: '3M Impregum Penta Polyether', ar: 'مادة طبعة Impregum Penta بولي إيثر' },
      tag:  { en: 'Polyether Impression Material', ar: 'مادة طبعة بولي إيثر' },
      summary: { en: 'Hydrophilic polyether material for precise impressions in moist conditions.', ar: 'مادة بولي إيثر محبة للماء لطبعات دقيقة حتى في وجود الرطوبة.' },
      specs: [
        { en: 'Penta soft or regular consistency; 360 ml cartridge.', ar: 'قوام Penta Soft أو Regular بخرطوشة 360 مل.' },
        { en: 'Mixes automatically with the 3M Pentamix system; high tear resistance.', ar: 'تُخلط تلقائياً بنظام Pentamix ومقاومة عالية للتمزق.' }
      ],
      keywords: '3m impregum penta polyether hydrophilic impression pentamix'
    },
    {
      id: 'pro-relyx', cat: 'prosthetics', sub: 'Permanent Cements', kind: 'cement',
      name: { en: '3M RelyX Ultimate Adhesive Cement', ar: 'أسمنت لصق RelyX Ultimate' },
      tag:  { en: 'Dual-Cure Adhesive Resin Cement', ar: 'أسمنت راتنجي لاصق بالتصلب المزدوج' },
      summary: { en: 'Dual-cure adhesive cement for permanent cementation of crowns, bridges and inlays.', ar: 'أسمنت راتنجي لاصق بالتصلب المزدوج لتثبيت التيجان والجسور والحشوات غير المباشرة.' },
      specs: [
        { en: 'Syringe 4.5 g; used with Scotchbond Universal adhesive and catalyst.', ar: 'سرنجة 4.5 جم، وتُستخدم مع لاصق Scotchbond Universal والمحفّز.' },
        { en: 'Suitable for zirconia, ceramic, metal and composite restorations.', ar: 'مناسب للزيركونيا والسيراميك والمعادن والترميمات المركبة.' }
      ],
      keywords: '3m relyx ultimate dual cure resin cement zirconia crown bridge'
    },
    {
      id: 'pro-tempbond', cat: 'prosthetics', sub: 'Temporary Cements', kind: 'cement',
      name: { en: 'TempBond NE Temporary Cement', ar: 'أسمنت مؤقت TempBond NE' },
      tag:  { en: 'Eugenol-Free Temporary Luting Cement', ar: 'أسمنت تثبيت مؤقت خالٍ من الأوجينول' },
      summary: { en: 'Eugenol-free temporary cement that holds provisionals securely yet removes cleanly.', ar: 'أسمنت مؤقت خالٍ من الأوجينول يثبّت الترميم المؤقت ويسهل إزالته دون أثر.' },
      specs: [
        { en: 'Base + catalyst tubes, 50 g each; mixing ratio 1:1.', ar: 'أنبوب الأساس والمحفّز بوزن 50 جم لكل منهما بنسبة خلط 1:1.' },
        { en: 'Safe for composite provisionals; does not inhibit final resin bonding.', ar: 'آمن مع التيجان المؤقتة المركبة ولا يؤثر على اللصق النهائي بالراتنج.' }
      ],
      keywords: 'kerr tempbond ne eugenol free temporary cement provisional'
    },
    {
      id: 'pro-protemp', cat: 'prosthetics', sub: 'Temporary Crown', kind: 'cement',
      name: { en: 'Protemp 4 Temporary Crown & Bridge', ar: 'مادة التيجان المؤقتة Protemp 4' },
      tag:  { en: 'Bis-Acryl Temporary Crown Material', ar: 'مادة بيس أكريل للتيجان المؤقتة' },
      summary: { en: 'High-strength bis-acryl composite for chairside provisional crowns and bridges.', ar: 'مركب بيس أكريل عالي القوة لتحضير التيجان والجسور المؤقتة بجانب الكرسي.' },
      specs: [
        { en: 'Automix cartridge 5 g with mixing tips; A3 shade.', ar: 'خرطوشة خلط آلي 5 جم مع رؤوس خلط بدرجة اللون A3.' },
        { en: 'Low shrinkage, good polishability and reduced exothermic heat.', ar: 'انكماش منخفض وقابلية تلميع جيدة وحرارة طرد منخفضة.' }
      ],
      keywords: '3m protemp 4 bis-acryl provisional temporary crown bridge automix'
    },
    {
      id: 'pro-rebilda', cat: 'prosthetics', sub: 'Posts & Drills', kind: 'cement',
      name: { en: 'Rebilda Post Fibre Posts & Drills', ar: 'أوتاد Rebilda الليفية والمثاقب' },
      tag:  { en: 'Glass-Fibre Post System', ar: 'نظام أوتاد من الألياف الزجاجية' },
      summary: { en: 'Radiopaque glass-fibre posts matched to dedicated drills for endodontically treated teeth.', ar: 'أوتاد ألياف زجاجية مقاومة للأشعة مع مثاقب مخصصة للأسنان المعالجة جذرياً.' },
      specs: [
        { en: 'Sizes S / M / L / XL with corresponding reamers and length 40 mm.', ar: 'المقاسات S / M / L / XL مع المثاقب المطابقة بطول 40 مم.' },
        { en: 'Bond with a dual-cure composite core material and adhesive.', ar: 'تُلصق باستخدام مادة بناء نواة مركبة بالتصلب المزدوج ولاصق مناسب.' }
      ],
      keywords: 'voco rebilda post glass fibre post drill endo core'
    },
    {
      id: 'pro-softliner', cat: 'prosthetics', sub: 'Softliner', kind: 'cement',
      name: { en: 'Molloplast B Soft Liner', ar: 'بطانة Molloplast B الناعمة' },
      tag:  { en: 'Heat-Cured Silicone Denture Liner', ar: 'بطانة سيليكون لأطقم الأسنان بالحرارة' },
      summary: { en: 'Long-term soft silicone relining material for comfortable removable dentures.', ar: 'مادة تبطين سيليكون ناعمة طويلة الأمد لراحة أطقم الأسنان المتحركة.' },
      specs: [
        { en: 'Base 50 g + catalyst 12.5 g; heat-cured in a flask.', ar: 'أساس 50 جم + محفّز 12.5 جم، وتُعالج حرارياً داخل القالب.' },
        { en: 'Bond to acrylic with the dedicated adhesive; stays soft for months.', ar: 'تُرطب بالأكريليك باستخدام اللاصق المخصص وتحافظ على نعومتها لشهور.' }
      ],
      keywords: 'molloplast b soft liner silicone denture reline heat cure'
    },
    {
      id: 'pro-vita', cat: 'prosthetics', sub: 'Shade Guide', kind: 'labEquip',
      name: { en: 'VITA Classical A1–D4 Shade Guide', ar: 'دليل ألوان VITA Classical A1–D4' },
      tag:  { en: '16-Shade Ceramic Colour Guide', ar: 'دليل 16 درجة لونية للسيراميك' },
      summary: { en: 'The classic 16-tab shade guide for communicating tooth colour to the laboratory.', ar: 'الدليل الكلاسيكي ذو 16 درجة لتواصل لون الأسنان مع المختبر.' },
      specs: [
        { en: 'Grouped A–D with holder and hygienic removable tabs.', ar: 'مرتبة في مجموعات A–D مع حامل وشرائح قابلة للإزالة والتنظيف.' },
        { en: 'Compare in natural daylight; replace faded tabs regularly.', ar: 'تُقارن تحت ضوء النهار الطبيعي وتُستبدل الشرائح الباهتة دورياً.' }
      ],
      keywords: 'vita classical a1 d4 shade guide 16 tabs tooth colour'
    },
    {
      id: 'pro-kavo', cat: 'prosthetics', sub: 'Articulators', kind: 'labEquip',
      name: { en: 'KaVo Protar evo Articulator', ar: 'مفصل الأسنان KaVo Protar evo' },
      tag:  { en: 'Semi-Adjustable Dental Articulator', ar: 'مفصل نصف قابل للضبط' },
      summary: { en: 'Semi-adjustable articulator for accurate mounting and occlusal analysis of casts.', ar: 'مفصل نصف قابل للضبط لتركيب النماذج وتحليل الإطباق بدقة.' },
      specs: [
        { en: 'Adjustable condylar inclination and Bennett angle; incisal table.', ar: 'زاوية ميل اللقمة وزاوية بينيت قابلتان للضبط مع طاولة قاطعة.' },
        { en: 'Supplied with mounting plates and accessories for face-bow transfer.', ar: 'مرفق بألواح التثبيت وملحقات نقل القوس الوجهي.' }
      ],
      keywords: 'kavo protar evo semi adjustable articulator face bow occlusion'
    },

    /* ===================== PERIO & SURGERY ===================== */
    {
      id: 'per-blades', cat: 'perio-surgery', sub: 'Scalpels & Surgical Blades', kind: 'surgery',
      name: { en: 'Swann-Morton Surgical Blades No. 15', ar: 'شفرة جراحية Swann-Morton رقم 15' },
      tag:  { en: 'Sterile Carbon / Stainless Steel Blades', ar: 'شفرات جراحية معقمة' },
      summary: { en: 'Sterile single-use surgical blades for gingival incisions and periodontal surgery.', ar: 'شفرات جراحية معقمة للاستعمال مرة واحدة لشقوق اللثة وجراحة اللثة.' },
      specs: [
        { en: 'No. 15 / 15C for delicate incisions; fits standard No. 3 scalpel handle.', ar: 'المقاس 15 / 15C للشقوق الدقيقة وتناسب مقبض المشرط رقم 3.' },
        { en: 'Box of 100 individually foil-wrapped sterile blades.', ar: 'علبة 100 شفرة معقمة مغلقة فردياً.' }
      ],
      keywords: 'swann-morton surgical blade no 15 15c scalpel sterile'
    },
    {
      id: 'per-vicryl', cat: 'perio-surgery', sub: 'Sutures & Needles', kind: 'surgery',
      name: { en: 'Vicryl 3-0 Absorbable Suture', ar: 'خيوط جراحية Vicryl 3-0 قابلة للامتصاص' },
      tag:  { en: 'Braided Absorbable Suture with Needle', ar: 'خيط مضفور قابل للامتصاص مع إبرة' },
      summary: { en: 'Braided polyglactin 910 absorbable suture for soft-tissue closure in oral surgery.', ar: 'خيط بولي جلاكتين 910 مضفور قابل للامتصاص لإغلاق الأنسجة الرخوة في جراحة الفم.' },
      specs: [
        { en: '3-0, 75 cm, 19 mm reverse-cutting needle; 12 sutures per box.', ar: 'مقاس 3-0 بطول 75 سم وإبرة عكسية القطع 19 مم، 12 خيطاً بالعلبة.' },
        { en: 'Absorption approximately 90 days; violet or undyed option.', ar: 'الامتصاص خلال حوالي 90 يوماً، وتتوفر بلون بنفسجي أو غير مصبوغ.' }
      ],
      keywords: 'ethicon vicryl 3-0 absorbable suture polyglactin needle oral surgery'
    },
    {
      id: 'per-viscostat', cat: 'perio-surgery', sub: 'Haemostatic agents', kind: 'surgery',
      name: { en: 'ViscoStat Clear Haemostatic Gel', ar: 'جل ViscoStat Clear المرقئ' },
      tag:  { en: 'Clear Ferric Sulphate Haemostatic', ar: 'مرقئ كبريتات الحديديك الشفاف' },
      summary: { en: 'Clear haemostatic gel for rapid control of capillary bleeding during restorative and surgical work.', ar: 'جل مرقئ شفاف للسيطرة السريعة على نزيف الشعيرات أثناء العمل الترميمي والجراحي.' },
      specs: [
        { en: '25% aluminium chloride, clear formula leaves no stain.', ar: 'تركيب شفاف بـ 25% كلوريد الألومنيوم لا يترك بقعاً.' },
        { en: 'Syringe 3 ml with blue tip applicators; apply with pressure.', ar: 'سرنجة 3 مل مع رؤوس تطبيق زرقاء، وتُوضع مع الضغط.' }
      ],
      keywords: 'ultradent viscost clear haemostatic aluminum chloride gel bleeding'
    },
    {
      id: 'per-periodputty', cat: 'perio-surgery', sub: 'Perio packs', kind: 'surgery',
      name: { en: 'Perio Putty Periodontal Dressing', ar: 'معجون الضماد اللثوي Perio Putty' },
      tag:  { en: 'Zinc Oxide Eugenol Periodontal Pack', ar: 'ضماد لثوي من أكسيد الزنك والأوجينول' },
      summary: { en: 'Periodontal dressing to protect the surgical site and support healing after gum surgery.', ar: 'ضماد لثوي لحماية موقع الجراحة ودعم الشفاء بعد جراحة اللثة.' },
      specs: [
        { en: 'Putty + liquid; pads 24 g and liquid 15 ml.', ar: 'عجينة + سائل، العبوة 24 جم والسائل 15 مل.' },
        { en: 'Mix to a non-sticky consistency and press gently into the sulcus.', ar: 'يُخلط حتى يصبح غير لاصق ثم يُضغط برفق في الميزاب اللثوي.' }
      ],
      keywords: 'kerr perio putty periodontal dressing pack zinc oxide eugenol'
    },
    {
      id: 'per-graft', cat: 'perio-surgery', sub: 'Membrane & Bone grafts', kind: 'surgery',
      name: { en: 'Bio-Oss Bone Graft & Bio-Gide Membrane', ar: 'طعم عظمي Bio-Oss وغشاء Bio-Gide' },
      tag:  { en: 'Xenograft Bone Substitute & Collagen Membrane', ar: 'بديل عظمي وغشاء كولاجين' },
      summary: { en: 'Bone substitute and resorbable collagen membrane for guided bone regeneration.', ar: 'بديل عظمي وغشاء كولاجين قابل للامتصاص للتجديد العظمي الموجّه.' },
      specs: [
        { en: 'Bio-Oss granules 0.25–1 mm or 1–2 mm; Bio-Gide 13×15 / 16×22 mm.', ar: 'حبيبات Bio-Oss بحجم 0.25–1 مم أو 1–2 مم، وغشاء Bio-Gide بمقاسات 13×15 / 16×22 مم.' },
        { en: 'Hydrate the graft with sterile saline or blood before placement.', ar: 'يُرطب الطعم بمحلول ملحي معقم أو بالدم قبل الوضع.' }
      ],
      keywords: 'geistlich bio-oss bio-gide bone graft collagen membrane gbr'
    },
    {
      id: 'per-gracey', cat: 'perio-surgery', sub: 'Perio probes, scalers & Curettes', kind: 'surgery',
      name: { en: 'Gracey Curettes Set', ar: 'طقم مكاشط Gracey' },
      tag:  { en: 'Area-Specific Periodontal Curettes', ar: 'مكاشط لثوية مخصصة لكل منطقة' },
      summary: { en: 'Area-specific curettes for subgingival scaling and root planing.', ar: 'مكاشط مخصصة لكل منطقة لتنظيف تحت اللثة وتسطيح جذور الأسنان.' },
      specs: [
        { en: 'Standard set: Gracey 1/2, 3/4, 5/6, 7/8, 11/12, 13/14, 15/16.', ar: 'الطقم القياسي: Gracey 1/2 و 3/4 و 5/6 و 7/8 و 11/12 و 13/14 و 15/16.' },
        { en: 'Stainless steel with double-ended handles; autoclavable.', ar: 'من الفولاذ المقاوم للصدأ بمقبض مزدوج الطرف وقابل للتعقيم.' }
      ],
      keywords: 'hu-friedy gracey curette periodontal scaler root planing set'
    },
    {
      id: 'per-forceps', cat: 'perio-surgery', sub: 'Extraction Forceps', kind: 'surgery',
      name: { en: 'Dental Extraction Forceps', ar: 'كلابة خلع الأسنان' },
      tag:  { en: 'Surgical Extraction Instruments', ar: 'أدوات خلع جراحية' },
      summary: { en: 'Ergonomic extraction forceps with serrated beaks for a secure grip on the tooth.', ar: 'كلابات خلع مريحة بفكات مسننة لثبات أفضل على السن أثناء الخلع.' },
      specs: [
        { en: 'Upper and lower patterns for anterior, premolar and molar teeth.', ar: 'تصاميم للفكين العلوي والسفلي للأسنان الأمامية والضواحك والأرحاء.' },
        { en: 'Autoclavable stainless steel; inspect beak alignment regularly.', ar: 'من الفولاذ المقاوم للصدأ قابلة للتعقيم، مع فحص محاذاة الفكات دورياً.' }
      ],
      keywords: 'extraction forceps dental upper lower molar hu-friedy surgical'
    },
    {
      id: 'per-xrayfilm', cat: 'perio-surgery', sub: 'X-Ray Film & Materials', kind: 'surgery',
      name: { en: 'Intraoral X-Ray Film · Size 2', ar: 'فيلم أشعة داخل الفم · مقاس 2' },
      tag:  { en: 'D-Speed / E-Speed Radiographic Film', ar: 'فيلم شعاعي D-Speed / E-Speed' },
      summary: { en: 'Standard intraoral periapical film for diagnostic radiographs in film-based systems.', ar: 'فيلم بيريابيكال قياسي للأشعة التشخيصية في أنظمة الأفلام التقليدية.' },
      specs: [
        { en: 'Size 2 (31×41 mm), 25 films per box; lead foil backing.', ar: 'المقاس 2 (31×41 مم)، 25 فيلماً بالعلبة مع بطانة رصاصية.' },
        { en: 'Store away from heat, moisture and radiation; process in fresh solutions.', ar: 'يُحفظ بعيداً عن الحرارة والرطوبة والإشعاع، ويُظهر بمحاليل طازجة.' }
      ],
      keywords: 'carestream kodak intraoral x-ray film size 2 periapical d-speed'
    },

    /* ===================== HYGIENE & PREVENTION ===================== */
    {
      id: 'hyg-midmark', cat: 'hygiene', sub: 'Sterilization Systems', kind: 'sterilization',
      name: { en: 'Midmark M11 UltraClave Autoclave', ar: 'أوتوكلاف Midmark M11 UltraClave' },
      tag:  { en: 'Automatic Table-Top Steam Sterilizer', ar: 'جهاز تعقيم بخاري أوتوماتيكي سطح المكتب' },
      summary: { en: 'Automatic steam sterilizer with closed-door drying and validated instrument cycles.', ar: 'جهاز تعقيم بخاري أوتوماتيكي بتجفيف داخل الباب ودورات معتمدة للأدوات.' },
      specs: [
        { en: 'Chamber capacity about 17–18 L; gravity and prevacuum cycles.', ar: 'سعة الحجرة حوالي 17–18 لتراً بدورات الجاذبية والتفريغ المسبق.' },
        { en: 'Printed cycle documentation and self-test diagnostics.', ar: 'طباعة توثيق الدورات واختبارات تشخيص ذاتية.' }
      ],
      keywords: 'midmark m11 ultraclave autoclave steam sterilizer table top'
    },
    {
      id: 'hyg-cs2100', cat: 'hygiene', sub: 'x-Ray', kind: 'clinicEquip',
      name: { en: 'Carestream CS 2100 Intraoral X-Ray', ar: 'جهاز أشعة داخل الفم CS 2100' },
      tag:  { en: 'DC Intraoral X-Ray Unit', ar: 'جهاز أشعة داخل الفم تيار مستمر' },
      summary: { en: 'High-frequency DC intraoral X-ray unit with consistent output and low radiation dose.', ar: 'جهاز أشعة داخل الفم عالي التردد بخرج ثابت وجرعة إشعاعية منخفضة.' },
      specs: [
        { en: '90 kV / 15 mA; digital-compatible with optional sensor holder.', ar: '90 كيلوفولت / 15 مللي أمبير، متوافق مع المستشعرات الرقمية.' },
        { en: 'Wall-mounted or floor-stand configuration with remote exposure switch.', ar: 'تثبيت حائطي أو على قاعدة أرضية مع مفتاح تعريض عن بُعد.' }
      ],
      keywords: 'carestream cs 2100 dc intraoral x-ray unit dental radiography'
    },
    {
      id: 'hyg-z95l', cat: 'hygiene', sub: 'Turbines & Micromotors', kind: 'clinicEquip',
      name: { en: 'NSK Ti-Max Z95L Turbine', ar: 'توربين NSK Ti-Max Z95L' },
      tag:  { en: 'High-Speed Air Turbine Handpiece', ar: 'قطعة يدوية توربينية عالية السرعة' },
      summary: { en: 'Compact high-speed turbine with ceramic bearings, triple spray and long-life durability.', ar: 'توربين عالي السرعة بحجم صغير ومحامل سيراميك ورش ثلاثي وعمر تشغيلي طويل.' },
      specs: [
        { en: 'Standard head, 4-hole connection; 380,000–420,000 rpm.', ar: 'رأس قياسي بتوصيل 4 ثقوب وسرعة 380,000–420,000 دورة/دقيقة.' },
        { en: 'Autoclavable at 135 °C; use genuine NSK lubricants.', ar: 'قابل للتعقيم عند 135 درجة مئوية، مع استخدام زيوت التشحيم الأصلية.' }
      ],
      keywords: 'nsk ti-max z95l turbine handpiece high speed 4 hole ceramic'
    },
    {
      id: 'hyg-synea', cat: 'hygiene', sub: 'Handpieces', kind: 'clinicEquip',
      name: { en: 'W&H Synea TG-98 Handpiece', ar: 'قطعة يدوية W&H Synea TG-98' },
      tag:  { en: 'High-Speed LED Turbine', ar: 'توربين عالي السرعة بإضاءة LED' },
      summary: { en: 'High-speed handpiece with bright LED illumination and smooth, quiet running.', ar: 'قطعة يدوية عالية السرعة بإضاءة LED قوية وتشغيل هادئ وسلس.' },
      specs: [
        { en: 'Standard head with LED generator; 4-hole coupling.', ar: 'رأس قياسي مع مولّد LED وتوصيل 4 ثقوب.' },
        { en: 'Thermodisinfectable and autoclavable; service with original spray oil.', ar: 'قابلة للتطهير الحراري والتعقيم، وتُصان بزيت الرش الأصلي.' }
      ],
      keywords: 'w&h synea tg-98 led turbine high speed handpiece'
    },
    {
      id: 'hyg-udsj', cat: 'hygiene', sub: 'Ultrasonic Scaler & Polisher', kind: 'clinicEquip',
      name: { en: 'Woodpecker UDS-J Ultrasonic Scaler', ar: 'جهاز تنظيف فوق صوتي Woodpecker UDS-J' },
      tag:  { en: 'Magnetostrictive / Piezo Scaler with LED Handpiece', ar: 'جهاز تنظيف فوق صوتي بقطعة يدوية LED' },
      summary: { en: 'Ultrasonic scaler for plaque and calculus removal with adjustable power and water flow.', ar: 'جهاز تنظيف فوق صوتي لإزالة البلاك والجير بطاقة وتدفق ماء قابلين للضبط.' },
      specs: [
        { en: 'Automatic frequency tracking; scalable tips compatible with EMS-style tips.', ar: 'تتبع تلقائي للتردد، ورؤوس متوافقة مع أنظمة EMS.' },
        { en: 'Includes handpiece, foot pedal, water bottle and assorted tips.', ar: 'يشمل القطعة اليدوية ودواسة القدم وزجاجة الماء ومجموعة رؤوس.' }
      ],
      keywords: 'woodpecker uds-j ultrasonic scaler piezo tips led water'
    },
    {
      id: 'hyg-epicx', cat: 'hygiene', sub: 'Lasers', kind: 'clinicEquip',
      name: { en: 'Biolase Epic X Diode Laser', ar: 'ليزر دايود Biolase Epic X' },
      tag:  { en: 'Portable Dental Diode Laser', ar: 'ليزر دايود سني محمول' },
      summary: { en: 'Portable diode laser for soft-tissue procedures, biostimulation and whitening.', ar: 'ليزر دايود محمول لإجراءات الأنسجة الرخوة والتحفيز الحيوي والتبييض.' },
      specs: [
        { en: 'Wavelength 940 nm; adjustable power with preset clinical programs.', ar: 'الطول الموجي 940 نانومتر بقدرة قابلة للضبط وبرامج سريرية جاهزة.' },
        { en: 'Includes protective goggles, fibre tips and rechargeable battery pack.', ar: 'مرفق بنظارات حماية ورؤوس ليفية وحزمة بطارية قابلة للشحن.' }
      ],
      keywords: 'biolase epic x diode laser 940nm soft tissue dental'
    },
    {
      id: 'hyg-tecno3', cat: 'hygiene', sub: 'Compressors', kind: 'clinicEquip',
      name: { en: 'Dürr Tecno 3 Dental Compressor', ar: 'كمبروسر الأسنان Dürr Tecno 3' },
      tag:  { en: 'Oil-Free Dental Air Compressor', ar: 'كمبروسر هواء خالٍ من الزيت' },
      summary: { en: 'Oil-free, quiet compressor supplying clean dry air for dental units and handpieces.', ar: 'كمبروسر خالٍ من الزيت وهادئ يوفّر هواءً نظيفاً وجافاً لوحدة الأسنان والقطع اليدوية.' },
      specs: [
        { en: 'Twin-piston oil-free motor with air receiver and dryer.', ar: 'محرك مزدوج المكبس خالٍ من الزيت مع خزان هواء ومجفف.' },
        { en: 'Check pressure gauge, drain condensate and service filters regularly.', ar: 'راجع مقياس الضغط وصرّف التكثيف وصيانة الفلاتر بانتظام.' }
      ],
      keywords: 'durr tecno 3 oil free dental compressor air dryer'
    },
    {
      id: 'hyg-septocaine', cat: 'hygiene', sub: 'Needles', kind: 'anesthesia',
      name: { en: 'Septocaine 4% + Septoject Needles', ar: 'مخدر Septocaine 4% مع إبر Septoject' },
      tag:  { en: 'Articaine HCl 4% with Epinephrine · Cartridges', ar: 'أرتكايين 4% مع إبينفرين · كبسولات' },
      summary: { en: 'Local anesthetic cartridges paired with sterile dental needles for infiltration and block anesthesia.', ar: 'كبسولات تخدير موضعي مع إبر أسنان معقمة للتخدير بالارتشاح أو الكتلة العصبية.' },
      specs: [
        { en: '1.7 ml cartridges, 4% articaine with 1:100,000 epinephrine; box of 50.', ar: 'كبسولات 1.7 مل بتركيز 4% أرتكايين مع إبينفرين 1:100,000، علبة 50 كبسولة.' },
        { en: 'Needles available in 27G and 30G, short and long; sterile single use.', ar: 'تتوفر الإبر بمقاس 27G و 30G بطول قصير وطويل، معقمة للاستعمال مرة واحدة.' }
      ],
      keywords: 'septodont septocaine articaine 4% septoject needle local anesthetic'
    },
    {
      id: 'hyg-duraphat', cat: 'hygiene', sub: 'Preventive Products', kind: 'preventive',
      name: { en: 'Duraphat Fluoride Varnish 5%', ar: 'ورنيش فلورايد Duraphat 5%' },
      tag:  { en: 'Topical Fluoride Varnish', ar: 'ورنيش فلورايد موضعي' },
      summary: { en: '5% sodium fluoride varnish for professional caries prevention in children and adults.', ar: 'ورنيش فلورايد صوديوم 5% للوقاية المهنية من التسوس للأطفال والبالغين.' },
      specs: [
        { en: '10 ml tube; one application contains about 22.6 mg fluoride.', ar: 'أنبوب 10 مل، وتحتوي التطبيق الواحد على حوالي 22.6 ملجم فلورايد.' },
        { en: 'Paint a thin layer on dry teeth; sets on contact with saliva.', ar: 'يُدهن بطبقة رقيقة على الأسنان الجافة ويتصلب عند ملامسة اللعاب.' }
      ],
      keywords: 'colgate duraphat 5% fluoride varnish caries prevention topical'
    },
    {
      id: 'hyg-mikrozid', cat: 'hygiene', sub: 'Disinfectants for instrument', kind: 'sterilization',
      name: { en: 'mikrozid AF Liquid Disinfectant', ar: 'مطهر الأسطح mikrozid AF سائل' },
      tag:  { en: 'Rapid Surface Disinfection', ar: 'تطهير سريع للأسطح' },
      summary: { en: 'Alcohol-based ready-to-use disinfectant for dental chair surfaces and small equipment.', ar: 'مطهر جاهز للاستخدام أساسه الكحول لأسطح كرسي الأسنان والأجهزة الصغيرة.' },
      specs: [
        { en: '1 L bottle or 500 ml spray; short contact time.', ar: 'عبوة 1 لتر أو بخاخ 500 مل بزمن تأثير قصير.' },
        { en: 'Wipe surfaces thoroughly and keep visibly wet for the stated contact time.', ar: 'امسح الأسطح جيداً وأبقِها رطبة طوال زمن التأثير المذكور.' }
      ],
      keywords: 'schulke mikrozid af liquid surface disinfectant alcohol dental'
    }
  ,

    /* ===================== ORTHODONTICS ===================== */
    {
      id: 'ortho-dc-33645',
      cat: 'orthodontics', sub: 'Bracket Systems', kind: 'ortho-bracket',
      name: { en: 'Dentaurum Discovery Smart MBT 22 Bracket Case', ar: 'طقم حاصرات Dentaurum Discovery Smart MBT 22' },
      tag: { en: 'MBT .022 metal bracket case', ar: 'طقم حاصرات معدنية MBT .022' },
      summary: { en: 'Dentaurum Discovery Smart metal bracket case in MBT .022 prescription for fixed appliance treatment.', ar: 'طقم حاصرات معدنية Dentaurum Discovery Smart بوصفة MBT .022 لعلاج التقويم الثابت.' },
      img: 'img/ortho/ortho-dc-33645.jpg',
      alt: { en: 'Dentaurum Discovery Smart MBT 22 bracket case', ar: 'طقم حاصرات Dentaurum Discovery Smart MBT 22' },
      specs: [
        { en: 'Prescription: MBT .022', ar: 'الوصفة: MBT .022' },
        { en: 'System: Discovery Smart metal brackets', ar: 'النظام: حاصرات Discovery Smart المعدنية' },
        { en: 'Case format; confirm tooth/kit contents on WhatsApp', ar: 'شكل الطقم؛ يُؤكد محتوى الطقم والأسنان على واتساب' }
      ],
      keywords: 'dentaurum discovery smart MBT 22 metal brackets case orthodontic'
    },
    {
      id: 'ortho-dc-10063',
      cat: 'orthodontics', sub: 'Bracket Systems', kind: 'ortho-bracket',
      name: { en: 'Dentaurum Dinamique Ceramic Self-Ligating Bracket 0.22 Mini', ar: 'حاصرات Dentaurum Dinamique السيراميكية ذاتية الربط 0.22 ميني' },
      tag: { en: 'Ceramic self-ligating brackets', ar: 'حاصرات سيراميكية ذاتية الربط' },
      summary: { en: 'Mini ceramic self-ligating brackets in 0.22 slot for aesthetic fixed orthodontic treatment.', ar: 'حاصرات سيراميكية ميني ذاتية الربط بسلوت 0.22 لعلاج تقويم ثابت ذو مظهر جمالي.' },
      img: 'img/ortho/ortho-dc-10063.jpg',
      alt: { en: 'Dentaurum Dinamique ceramic self-ligating bracket 0.22 mini', ar: 'حاصرات Dentaurum Dinamique السيراميكية ذاتية الربط 0.22 ميني' },
      specs: [
        { en: 'Slot: .022', ar: 'السلوت: .022' },
        { en: 'Type: ceramic self-ligating, mini', ar: 'النوع: سيراميكية ذاتية الربط، ميني' },
        { en: 'Brand: Dentaurum', ar: 'الماركة: Dentaurum' }
      ],
      keywords: 'dentaurum dinamique ceramic self ligating bracket 0.22 mini orthodontic'
    },
    {
      id: 'ortho-dc-33777',
      cat: 'orthodontics', sub: 'Bracket Systems', kind: 'ortho-bracket',
      name: { en: 'Dentaurum Discovery Smart Roth 22 Mini Brackets', ar: 'حاصرات Dentaurum Discovery Smart Roth 22 ميني' },
      tag: { en: 'Roth .022 metal brackets', ar: 'حاصرات معدنية Roth .022' },
      summary: { en: 'Mini metal brackets with Roth .022 prescription from the Dentaurum Discovery Smart line.', ar: 'حاصرات معدنية ميني بوصفة Roth .022 من خط Dentaurum Discovery Smart.' },
      img: 'img/ortho/ortho-dc-33777.jpg',
      alt: { en: 'Dentaurum Discovery Smart Roth 22 mini brackets', ar: 'حاصرات Dentaurum Discovery Smart Roth 22 ميني' },
      specs: [
        { en: 'Prescription: Roth .022', ar: 'الوصفة: Roth .022' },
        { en: 'Size: mini', ar: 'المقاس: ميني' },
        { en: 'Brand: Dentaurum', ar: 'الماركة: Dentaurum' }
      ],
      keywords: 'dentaurum discovery smart Roth 22 mini metal brackets orthodontic'
    },
    {
      id: 'ortho-rl-light-bond-kit',
      cat: 'orthodontics', sub: 'Adhesives', kind: 'ortho-adhesive',
      name: { en: 'Reliance Light Bond Regular Push Syringe Kit with Fluoride & Assure', ar: 'طقم لاصق Reliance Light Bond بسرنجة دفع مع فلورايد و Assure' },
      tag: { en: 'Light-cure bracket adhesive kit', ar: 'طقم لاصق حاصرات ضوئي' },
      summary: { en: 'Light-cure bracket adhesive kit with fluoride and Assure bonding agent for routine bracket bonding.', ar: 'طقم لاصق حاصرات ضوئي مع فلورايد وعامل لصق Assure للّصق الروتيني للحاصرات.' },
      img: 'img/ortho/ortho-reliance-light-bond-kit.jpg',
      alt: { en: 'Reliance Light Bond push syringe adhesive kit', ar: 'طقم لاصق Reliance Light Bond بسرنجة الدفع' },
      specs: [
        { en: 'Cure: light-cure', ar: 'التصلب: ضوئي' },
        { en: 'Kit: paste syringe + Assure', ar: 'الطقم: سرنجة معجون + Assure' },
        { en: 'Brand: Reliance Orthodontic Products', ar: 'الماركة: Reliance Orthodontic Products' }
      ],
      keywords: 'reliance light bond regular push syringe fluoride assure bracket adhesive'
    },
    {
      id: 'ortho-rl-assure-plus',
      cat: 'orthodontics', sub: 'Adhesives', kind: 'ortho-adhesive',
      name: { en: 'Reliance Assure Plus Bonding Agent 6 ml', ar: 'عامل لصق Reliance Assure Plus 6 مل' },
      tag: { en: 'Bonding agent / primer', ar: 'عامل لصق / برايمر' },
      summary: { en: 'Bonding agent used with orthodontic adhesives to support reliable bracket bonding.', ar: 'عامل لصق يُستخدم مع لاصقات التقويم لدعم ثبات لصق الحاصرات.' },
      img: 'img/ortho/ortho-reliance-assure-plus.jpg',
      alt: { en: 'Reliance Assure Plus 6 ml bonding agent bottle', ar: 'زجاجة عامل لصق Reliance Assure Plus 6 مل' },
      specs: [
        { en: 'Bottle: 6 ml', ar: 'العبوة: 6 مل' },
        { en: 'Use: bonding agent with light-cure adhesives', ar: 'الاستخدام: عامل لصق مع اللاصقات الضوئية' },
        { en: 'Brand: Reliance Orthodontic Products', ar: 'الماركة: Reliance Orthodontic Products' }
      ],
      keywords: 'reliance assure plus bonding agent 6ml orthodontic primer adhesive'
    },
    {
      id: 'ortho-rl-light-bond-sealant',
      cat: 'orthodontics', sub: 'Adhesives', kind: 'ortho-adhesive',
      name: { en: 'Reliance Light Bond Sealant with Fluoride 7 cc', ar: 'مانع تسرب Reliance Light Bond بالفلورايد 7 مل' },
      tag: { en: 'Fluoride-releasing sealant', ar: 'مانع تسرب بالفلورايد' },
      summary: { en: 'Light-cure fluoride sealant for protecting enamel around bonded orthodontic attachments.', ar: 'مانع تسرب ضوئي بالفلورايد لحماية المينا حول الملحقات التقويمية الملصقة.' },
      img: 'img/ortho/ortho-reliance-light-bond-sealant.jpg',
      alt: { en: 'Reliance Light Bond Sealant with fluoride 7 cc', ar: 'مانع تسرب Reliance Light Bond بالفلورايد 7 مل' },
      specs: [
        { en: 'Syringe: 7 cc', ar: 'السرنجة: 7 مل' },
        { en: 'Cure: light-cure with fluoride', ar: 'التصلب: ضوئي مع فلورايد' },
        { en: 'Brand: Reliance Orthodontic Products', ar: 'الماركة: Reliance Orthodontic Products' }
      ],
      keywords: 'reliance light bond sealant fluoride 7cc orthodontic adhesive'
    },
    {
      id: 'ortho-ak-niti-archwire',
      cat: 'orthodontics', sub: 'Wires & Expansion screws', kind: 'ortho-wire',
      name: { en: 'Koden Preformed NiTi Round Archwire', ar: 'سلك قوسي نيكل تيتانيوم دائري جاهز Koden' },
      tag: { en: 'Nickel-titanium archwire', ar: 'سلك نيكل تيتانيوم' },
      summary: { en: 'Preformed super-elastic NiTi round archwire for initial leveling and alignment stages.', ar: 'سلك قوسي دائري من نيكل تيتانيوم فائق المرونة لمراحل التسوية والمحاذاة الأولى.' },
      img: 'img/ortho/ortho-ak-niti-archwire.webp',
      alt: { en: 'Koden preformed NiTi round orthodontic archwire', ar: 'سلك قوسي نيكل تيتانيوم دائري جاهز Koden' },
      specs: [
        { en: 'Material: nickel-titanium (NiTi)', ar: 'الخامة: نيكل تيتانيوم' },
        { en: 'Form: preformed round archwire', ar: 'الشكل: سلك قوسي دائري جاهز' },
        { en: 'Size/upper-lower: confirm on WhatsApp', ar: 'المقاس/علوي-سفلي: يُؤكد على واتساب' }
      ],
      keywords: 'koden preformed niti round archwire nickel titanium orthodontic'
    },
    {
      id: 'ortho-ak-ss-archwire',
      cat: 'orthodontics', sub: 'Wires & Expansion screws', kind: 'ortho-wire',
      name: { en: 'Koden Preformed Stainless Steel Round Archwire', ar: 'سلك قوسي ستانلس ستيل دائري جاهز Koden' },
      tag: { en: 'Stainless steel archwire', ar: 'سلك ستانلس ستيل' },
      summary: { en: 'Preformed stainless steel round archwire for later aligning and finishing stages.', ar: 'سلك قوسي دائري من ستانلس ستيل جاهز لمراحل الضبط والإنهاء.' },
      img: 'img/ortho/ortho-ak-ss-archwire.webp',
      alt: { en: 'Koden preformed stainless steel round archwire', ar: 'سلك قوسي ستانلس ستيل دائري جاهز Koden' },
      specs: [
        { en: 'Material: stainless steel', ar: 'الخامة: ستانلس ستيل' },
        { en: 'Form: preformed round archwire', ar: 'الشكل: سلك قوسي دائري جاهز' },
        { en: 'Size/upper-lower: confirm on WhatsApp', ar: 'المقاس/علوي-سفلي: يُؤكد على واتساب' }
      ],
      keywords: 'koden preformed stainless steel round archwire orthodontic'
    },
    {
      id: 'ortho-dc-2709',
      cat: 'orthodontics', sub: 'Wires & Expansion screws', kind: 'ortho-screw',
      name: { en: 'Dentaurum Hyrax Expansion Screw', ar: 'برغي توسيع Dentaurum Hyrax' },
      tag: { en: 'Rapid palatal expansion screw', ar: 'برغي توسيع حنكي سريع' },
      summary: { en: 'Dentaurum Hyrax palatal expansion screw for rapid maxillary expansion appliances.', ar: 'برغي توسيع حنكي Dentaurum Hyrax لأجهزة التوسيع السريع للفك العلوي.' },
      img: 'img/ortho/ortho-dc-2709.jpg',
      alt: { en: 'Dentaurum Hyrax palatal expansion screw', ar: 'برغي توسيع حنكي Dentaurum Hyrax' },
      specs: [
        { en: 'Type: Hyrax rapid palatal expansion screw', ar: 'النوع: برغي توسيع حنكي سريع Hyrax' },
        { en: 'Brand: Dentaurum', ar: 'الماركة: Dentaurum' },
        { en: 'Size/expansion range: confirm on WhatsApp', ar: 'المقاس/مدى التوسيع: يُؤكد على واتساب' }
      ],
      keywords: 'dentaurum hyrax rapid palatal expansion screw RPE orthodontic'
    },
    {
      id: 'ortho-dc-34446',
      cat: 'orthodontics', sub: 'Bands', kind: 'ortho-band',
      name: { en: 'Dentaurum Elastic Orthodontic Separators (20 Rings)', ar: 'فواصل مطاطية تقويمية Dentaurum (20 حلقة)' },
      tag: { en: 'Elastomeric separators', ar: 'فواصل مرنة' },
      summary: { en: 'Radiopaque elastic separators for quick and easy tooth separation before band placement.', ar: 'فواصل مطاطية معتمة للأشعة لفصل الأسنان بسهولة قبل تركيب الحلقات.' },
      img: 'img/ortho/ortho-dc-34446.jpg',
      alt: { en: 'Dentaurum elastic orthodontic separators 20 rings', ar: 'فواصل مطاطية تقويمية Dentaurum 20 حلقة' },
      specs: [
        { en: 'Pack: 20 rings', ar: 'العبوة: 20 حلقة' },
        { en: 'Feature: radiopaque', ar: 'ميزة: معتمة للأشعة' },
        { en: 'Brand: Dentaurum', ar: 'الماركة: Dentaurum' }
      ],
      keywords: 'dentaurum elastic orthodontic separators 20 rings radiopaque bands'
    },
    {
      id: 'ortho-dc-34472',
      cat: 'orthodontics', sub: 'Bands', kind: 'ortho-band',
      name: { en: 'Dentaurum Safety Module for Headgear', ar: 'وحدة أمان Dentaurum للهيدجير' },
      tag: { en: 'Headgear safety module', ar: 'وحدة أمان للهيدجير' },
      summary: { en: 'Dentaurum safety module designed for use with orthodontic headgear/neck bands.', ar: 'وحدة أمان Dentaurum مصممة للاستخدام مع الهيدجير أو الحلقات العنقية التقويمية.' },
      img: 'img/ortho/ortho-dc-34472.jpg',
      alt: { en: 'Dentaurum safety module for headgear', ar: 'وحدة أمان Dentaurum للهيدجير' },
      specs: [
        { en: 'Brand: Dentaurum', ar: 'الماركة: Dentaurum' },
        { en: 'Use: headgear / neck band safety', ar: 'الاستخدام: أمان الهيدجير / الحلقات العنقية' },
        { en: 'Pack quantity: confirm on WhatsApp', ar: 'الكمية في العبوة: يُؤكد على واتساب' }
      ],
      keywords: 'dentaurum safety module neck bands headgear orthodontic 2pcs'
    },
    {
      id: 'ortho-dc-34436',
      cat: 'orthodontics', sub: 'Bands', kind: 'ortho-band',
      name: { en: 'Orthodontic Flat Retainer Wire', ar: 'سلك تثبيت تقويمي مسطح' },
      tag: { en: 'Flat retainer wire', ar: 'سلك تثبيت مسطح' },
      summary: { en: 'Flat retainer wire used for fixed lingual retainers after orthodontic treatment.', ar: 'سلك تثبيت مسطح يُستخدم للريتاينر الثابت بعد علاج التقويم.' },
      img: 'img/ortho/ortho-dc-34436.jpg',
      alt: { en: 'Orthodontic flat retainer wire', ar: 'سلك تثبيت تقويمي مسطح' },
      specs: [
        { en: 'Type: flat retainer wire', ar: 'النوع: سلك تثبيت مسطح' },
        { en: 'Use: fixed lingual retainer', ar: 'الاستخدام: ريتاينر لساني ثابت' },
        { en: 'Length/diameter: confirm on WhatsApp', ar: 'الطول/القطر: يُؤكد على واتساب' }
      ],
      keywords: 'dentaurum flat retainer wire orthodontic lingual retainer'
    },
    {
      id: 'ortho-dc-34455',
      cat: 'orthodontics', sub: 'Elastic O-Ties & Ligatures', kind: 'ortho-ligature',
      name: { en: 'Dentaurum Kobayashi Ligatures with Hook (100 pcs)', ar: 'رباطات Dentaurum Kobayashi بخطاف (100 قطعة)' },
      tag: { en: 'Kobayashi ligature ties', ar: 'رباطات Kobayashi' },
      summary: { en: 'Ligature ties with a hook for elastics, supplied in a pack of 100 pieces.', ar: 'رباطات بخطاف لتثبيت المطاط، عبوة 100 قطعة.' },
      img: 'img/ortho/ortho-dc-34455.jpg',
      alt: { en: 'Dentaurum Kobayashi ligatures with hook', ar: 'رباطات Dentaurum Kobayashi بخطاف' },
      specs: [
        { en: 'Pack: 100 pieces', ar: 'العبوة: 100 قطعة' },
        { en: 'Feature: hook for elastics', ar: 'ميزة: خطاف للمطاط' },
        { en: 'Brand: Dentaurum', ar: 'الماركة: Dentaurum' }
      ],
      keywords: 'dentaurum kobayashi ligatures hook elastics 100 pcs orthodontic'
    },
    {
      id: 'ortho-dc-39795',
      cat: 'orthodontics', sub: 'Elastic O-Ties & Ligatures', kind: 'ortho-ligature',
      name: { en: 'Dentaurum Preformed Ligature Wires (1000 pcs)', ar: 'أسلاك رباط Dentaurum جاهزة (1000 قطعة)' },
      tag: { en: 'Preformed stainless ligature wire', ar: 'سلك رباط ستانلس جاهز' },
      summary: { en: 'Preformed stainless steel ligature wires supplied in a pack of 1000 pieces.', ar: 'أسلاك رباط ستانلس ستيل جاهزة، عبوة 1000 قطعة.' },
      img: 'img/ortho/ortho-dc-39795.jpg',
      alt: { en: 'Dentaurum preformed ligature wires 1000 pieces', ar: 'أسلاك رباط Dentaurum جاهزة 1000 قطعة' },
      specs: [
        { en: 'Pack: 1000 pieces', ar: 'العبوة: 1000 قطعة' },
        { en: 'Material: stainless steel', ar: 'الخامة: ستانلس ستيل' },
        { en: 'Diameter: confirm on WhatsApp', ar: 'القطر: يُؤكد على واتساب' }
      ],
      keywords: 'dentaurum preformed ligature wire 1000 pcs stainless orthodontic'
    },
    {
      id: 'ortho-dc-41232',
      cat: 'orthodontics', sub: 'Elastic O-Ties & Ligatures', kind: 'ortho-ligature',
      name: { en: 'Elastic O-Ties Ligatures', ar: 'رباطات مرنة O-Ties' },
      tag: { en: 'Elastomeric O-ties', ar: 'رباطات مرنة O-Ties' },
      summary: { en: 'Elastic O-tie ligatures that fit around brackets to hold the archwire in place.', ar: 'رباطات مرنة تُركّب حول الحاصرات لتثبيت السلك القوسي.' },
      img: 'img/ortho/ortho-dc-41232.jpg',
      alt: { en: 'Elastic orthodontic O-tie ligatures', ar: 'رباطات تقويمية مرنة O-Ties' },
      specs: [
        { en: 'Type: elastomeric O-ties', ar: 'النوع: رباطات مرنة O-Ties' },
        { en: 'Colors/pack: confirm on WhatsApp', ar: 'الألوان/العبوة: يُؤكد على واتساب' },
        { en: 'Use: archwire ligation', ar: 'الاستخدام: ربط السلك القوسي' }
      ],
      keywords: 'elastic o ties elastomeric ligatures orthodontic brackets'
    },
    {
      id: 'ortho-dc-10064',
      cat: 'orthodontics', sub: 'Buttons & Cleats', kind: 'ortho-button',
      name: { en: 'Dentaurum Tomas Pin Mini Screw', ar: 'برغي Dentaurum Tomas Pin الميني' },
      tag: { en: 'Skeletal anchorage mini screw', ar: 'برغي تثبيت هيكلي ميني' },
      summary: { en: 'Tomas pin mini screw used as a skeletal anchorage attachment in orthodontic mechanics.', ar: 'برغي Tomas Pin الميني يُستخدم كملحق تثبيت هيكلي في ميكانيكا التقويم.' },
      img: 'img/ortho/ortho-dc-10064.jpg',
      alt: { en: 'Dentaurum Tomas pin mini anchorage screw', ar: 'برغي تثبيت Dentaurum Tomas Pin الميني' },
      specs: [
        { en: 'System: Tomas pin anchorage', ar: 'النظام: تثبيت Tomas Pin' },
        { en: 'Brand: Dentaurum', ar: 'الماركة: Dentaurum' },
        { en: 'Length/diameter: confirm on WhatsApp', ar: 'الطول/القطر: يُؤكد على واتساب' }
      ],
      keywords: 'dentaurum tomas pin mini screw skeletal anchorage orthodontic'
    },
    {
      id: 'ortho-dc-10065',
      cat: 'orthodontics', sub: 'Buttons & Cleats', kind: 'ortho-button',
      name: { en: 'Dentaurum Tomas Anchorage Screw Driver', ar: 'مفك براغي Dentaurum Tomas للتثبيت' },
      tag: { en: 'Anchorage screw driver', ar: 'مفك براغي التثبيت' },
      summary: { en: 'Driver for placing and removing Tomas anchorage screws in orthodontic anchorage systems.', ar: 'مفك لتركيب وإزالة براغي Tomas في أنظمة التثبيت التقويمية.' },
      img: 'img/ortho/ortho-dc-10065.jpg',
      alt: { en: 'Dentaurum Tomas anchorage system screw driver', ar: 'مفك براغي نظام التثبيت Dentaurum Tomas' },
      specs: [
        { en: 'Use: Tomas pin placement/removal', ar: 'الاستخدام: تركيب/إزالة براغي Tomas' },
        { en: 'Brand: Dentaurum', ar: 'الماركة: Dentaurum' },
        { en: 'Authenticity/compatibility: confirm on WhatsApp', ar: 'التوافق/الأصل: يُؤكد على واتساب' }
      ],
      keywords: 'dentaurum tomas anchorage screw driver orthodontic instrument'
    },
    {
      id: 'ortho-dc-39666',
      cat: 'orthodontics', sub: 'Buttons & Cleats', kind: 'ortho-button',
      name: { en: 'Dentaurum Tomas RPE Eyelet for MARPE', ar: 'عينة ربط Dentaurum Tomas RPE لـ MARPE' },
      tag: { en: 'RPE coupling eyelet', ar: 'عينة ربط برغي التوسيع' },
      summary: { en: 'Coupling eyelet for direct connection between Tomas pin and Hyrax click RPE screws.', ar: 'عينة ربط لتوصيل برغي Tomas مباشرة ببراغي التوسيع Hyrax click.' },
      img: 'img/ortho/ortho-dc-39666.jpg',
      alt: { en: 'Dentaurum Tomas RPE eyelet for MARPE', ar: 'عينة ربط Dentaurum Tomas RPE لـ MARPE' },
      specs: [
        { en: 'Use: hybrid RPE / MARPE appliances', ar: 'الاستخدام: أجهزة التوسيع الهجينة / MARPE' },
        { en: 'Brand: Dentaurum', ar: 'الماركة: Dentaurum' },
        { en: 'Pack quantity: confirm on WhatsApp', ar: 'الكمية في العبوة: يُؤكد على واتساب' }
      ],
      keywords: 'dentaurum tomas rpe eyelet marpe hyrax coupling orthodontic'
    },
    {
      id: 'ortho-dc-39713',
      cat: 'orthodontics', sub: 'Buccal Tubes', kind: 'ortho-tube',
      name: { en: 'Dentaurum Buccal Tube Tooth 26', ar: 'أنبوب شدقي Dentaurum للسن 26' },
      tag: { en: 'Upper left first molar buccal tube', ar: 'أنبوب شدفي للضرس العلوي الأيسر الأول' },
      summary: { en: 'Dentaurum buccal tube for tooth 26 (upper left first molar).', ar: 'أنبوب شدفي Dentaurum مخصص للسن 26 (الضرس العلوي الأيسر الأول).' },
      img: 'img/ortho/ortho-dc-39713.jpg',
      alt: { en: 'Dentaurum buccal tube tooth 26', ar: 'أنبوب شدفي Dentaurum للسن 26' },
      specs: [
        { en: 'Tooth: 26 (upper left first molar)', ar: 'السن: 26 (الضرس العلوي الأيسر الأول)' },
        { en: 'Brand: Dentaurum', ar: 'الماركة: Dentaurum' },
        { en: 'Slot/configuration: confirm on WhatsApp', ar: 'السلوت/التكوين: يُؤكد على واتساب' }
      ],
      keywords: 'dentaurum buccal tube tooth 26 upper left molar orthodontic'
    },
    {
      id: 'ortho-dc-34807',
      cat: 'orthodontics', sub: 'Buccal Tubes', kind: 'ortho-tube',
      name: { en: 'Dentaurum Buccal Tube Tooth 16', ar: 'أنبوب شدفي Dentaurum للسن 16' },
      tag: { en: 'Upper right first molar buccal tube', ar: 'أنبوب شدفي للضرس العلوي الأيمن الأول' },
      summary: { en: 'Dentaurum buccal tube for tooth 16 (upper right first molar).', ar: 'أنبوب شدفي Dentaurum مخصص للسن 16 (الضرس العلوي الأيمن الأول).' },
      img: 'img/ortho/ortho-dc-34807.jpg',
      alt: { en: 'Dentaurum buccal tube tooth 16', ar: 'أنبوب شدفي Dentaurum للسن 16' },
      specs: [
        { en: 'Tooth: 16 (upper right first molar)', ar: 'السن: 16 (الضرس العلوي الأيمن الأول)' },
        { en: 'Brand: Dentaurum', ar: 'الماركة: Dentaurum' },
        { en: 'Slot/configuration: confirm on WhatsApp', ar: 'السلوت/التكوين: يُؤكد على واتساب' }
      ],
      keywords: 'dentaurum buccal tube tooth 16 upper right molar orthodontic'
    },
    {
      id: 'ortho-dc-50417',
      cat: 'orthodontics', sub: 'Buccal Tubes', kind: 'ortho-tube',
      name: { en: 'Buccal Tubes (4 pcs)', ar: 'أنابيب شدقية (4 قطع)' },
      tag: { en: 'Molar buccal tubes set', ar: 'طقم أنابيب شدقية للأضراس' },
      summary: { en: 'Pack of 4 orthodontic buccal tubes for molar anchorage and archwire engagement.', ar: 'عبوة من 4 أنابيب شدقية تقويمية لتثبيت الأضراس وإدخال السلك القوسي.' },
      img: 'img/ortho/ortho-dc-50417.jpg',
      alt: { en: 'Orthodontic buccal tubes 4 pcs pack', ar: 'عبوة أنابيب شدقية تقويمية 4 قطع' },
      specs: [
        { en: 'Pack: 4 pieces', ar: 'العبوة: 4 قطع' },
        { en: 'Use: molar anchorage / archwire', ar: 'الاستخدام: تثبيت الأضراس / السلك القوسي' },
        { en: 'Slot/size: confirm on WhatsApp', ar: 'السلوت/المقاس: يُؤكد على واتساب' }
      ],
      keywords: 'buccal tubes 4pcs orthodontic molar'
    },
    {
      id: 'ortho-dc-3007',
      cat: 'orthodontics', sub: 'Cheek Retractors', kind: 'ortho-retractor',
      name: { en: 'Cheek Retractor Minnesota', ar: 'مباعد خد Minnesota' },
      tag: { en: 'Cheek & lip retractor', ar: 'مباعد خد وشفاه' },
      summary: { en: 'Minnesota-style cheek retractor for clear intraoral access during orthodontic procedures.', ar: 'مباعد خد بطراز Minnesota لتوفير رؤية واضحة داخل الفم أثناء إجراءات التقويم.' },
      img: 'img/ortho/ortho-dc-3007.jpg',
      alt: { en: 'Minnesota orthodontic cheek retractor', ar: 'مباعد خد تقويمي Minnesota' },
      specs: [
        { en: 'Style: Minnesota', ar: 'الطراز: Minnesota' },
        { en: 'Use: cheek/lip retraction, isolation, photos', ar: 'الاستخدام: إبعاد الخد/الشفاه، العزل، التصوير' },
        { en: 'Material/sterilization: confirm on WhatsApp', ar: 'الخامة/التعقيم: يُؤكد على واتساب' }
      ],
      keywords: 'cheek retractor minnesota orthodontic lip retractor'
    },
    {
      id: 'ortho-dc-38988',
      cat: 'orthodontics', sub: 'Cheek Retractors', kind: 'ortho-retractor',
      name: { en: 'Cheek Retractor T Type (2 pcs)', ar: 'مباعد خد من نوع T (قطعتان)' },
      tag: { en: 'T-type cheek retractor', ar: 'مباعد خد من نوع T' },
      summary: { en: 'T-type cheek retractors supplied as 2 pieces for clinical access and photography.', ar: 'مباعدات خد من نوع T، عبوة قطعتان لتسهيل الوصول السريري والتصوير.' },
      img: 'img/ortho/ortho-dc-38988.jpg',
      alt: { en: 'T-type cheek retractor 2 pcs', ar: 'مباعد خد من نوع T قطعتان' },
      specs: [
        { en: 'Type: T-type', ar: 'النوع: من نوع T' },
        { en: 'Pack: 2 pieces', ar: 'العبوة: قطعتان' },
        { en: 'Use: retraction / photography', ar: 'الاستخدام: إبعاد / تصوير' }
      ],
      keywords: 'cheek retractor T type 2pcs orthodontic'
    },
    {
      id: 'ortho-dc-47003',
      cat: 'orthodontics', sub: 'Cheek Retractors', kind: 'ortho-retractor',
      name: { en: 'Optiview Lip and Cheek Retractor Standard Refill', ar: 'مباعد الشفاه والخد Optiview Standard Refill' },
      tag: { en: 'Lip & cheek retractor refill', ar: 'مباعد شفاه وخد' },
      summary: { en: 'Optiview standard lip and cheek retractor refill for bonding and intraoral visibility.', ar: 'إعادة تعبئة مباعد الشفاه والخد Optiview القياسي للّصق وتحسين الرؤية داخل الفم.' },
      img: 'img/ortho/ortho-dc-47003.jpg',
      alt: { en: 'Optiview lip and cheek retractor standard refill', ar: 'مباعد الشفاه والخد Optiview القياسي' },
      specs: [
        { en: 'Brand: Optiview', ar: 'الماركة: Optiview' },
        { en: 'Type: standard refill', ar: 'النوع: إعادة تعبئة قياسية' },
        { en: 'Use: lip/cheek retraction and isolation', ar: 'الاستخدام: إبعاد الشفاه والخد والعزل' }
      ],
      keywords: 'optiview lip cheek retractor standard refill orthodontic'
    },
    {
      id: 'ortho-zhermack-orthoprint',
      cat: 'orthodontics', sub: 'Alginate', kind: 'ortho-alginate',
      name: { en: 'Zhermack Orthoprint Alginate', ar: 'الجينيت Zhermack Orthoprint' },
      tag: { en: 'Orthodontic alginate', ar: 'جينيت تقويمي' },
      summary: { en: 'Extra-fast orthodontic alginate recommended for study models and appliance fabrication.', ar: 'جينيت تقويمي سريع التصلب موصى به لنماذج الدراسة وتصنيع الأجهزة.' },
      img: 'img/ortho/ortho-zhermack-orthoprint.jpg',
      alt: { en: 'Zhermack Orthoprint orthodontic alginate', ar: 'الجينيت التقويمي Zhermack Orthoprint' },
      specs: [
        { en: 'Brand: Zhermack', ar: 'الماركة: Zhermack' },
        { en: 'Type: extra-fast orthodontic alginate', ar: 'النوع: جينيت تقويمي سريع' },
        { en: 'Pack size: confirm on WhatsApp', ar: 'حجم العبوة: يُؤكد على واتساب' }
      ],
      keywords: 'zhermack orthoprint alginate orthodontic impression'
    },
    {
      id: 'ortho-zhermack-tropicalgin',
      cat: 'orthodontics', sub: 'Alginate', kind: 'ortho-alginate',
      name: { en: 'Zhermack Tropicalgin Fast Alginate', ar: 'جينيت Zhermack Tropicalgin السريع' },
      tag: { en: 'Fast-set alginate', ar: 'جينيت سريع التصلب' },
      summary: { en: 'Fast-setting alginate impression material with tropical scent from Zhermack.', ar: 'مادة طبعة جينيت سريعة التصلب برائحة استوائية من Zhermack.' },
      img: 'img/ortho/ortho-zhermack-tropicalgin.jpg',
      alt: { en: 'Zhermack Tropicalgin fast alginate pack', ar: 'عبوة جينيت Zhermack Tropicalgin السريع' },
      specs: [
        { en: 'Brand: Zhermack', ar: 'الماركة: Zhermack' },
        { en: 'Setting: fast', ar: 'التصلب: سريع' },
        { en: 'Pack size: confirm on WhatsApp', ar: 'حجم العبوة: يُؤكد على واتساب' }
      ],
      keywords: 'zhermack tropicalgin fast alginate impression material'
    },
    {
      id: 'ortho-zhermack-neocolloid',
      cat: 'orthodontics', sub: 'Alginate', kind: 'ortho-alginate',
      name: { en: 'Zhermack Neocolloid Alginate', ar: 'جينيت Zhermack Neocolloid' },
      tag: { en: 'High-precision alginate', ar: 'جينيت عالي الدقة' },
      summary: { en: 'High-precision alginate for detailed preliminary impressions and study casts.', ar: 'جينيت عالي الدقة لطبعات أولية مفصلة ونماذج دراسة.' },
      img: 'img/ortho/ortho-zhermack-neocolloid.jpg',
      alt: { en: 'Zhermack Neocolloid high precision alginate', ar: 'جينيت Zhermack Neocolloid عالي الدقة' },
      specs: [
        { en: 'Brand: Zhermack', ar: 'الماركة: Zhermack' },
        { en: 'Type: high-precision preliminary alginate', ar: 'النوع: جينيت أولي عالي الدقة' },
        { en: 'Pack size: confirm on WhatsApp', ar: 'حجم العبوة: يُؤكد على واتساب' }
      ],
      keywords: 'zhermack neocolloid high precision alginate impression'
    },
    {
      id: 'ortho-hf-678-212',
      cat: 'orthodontics', sub: 'Bracket Holders', kind: 'ortho-instrument',
      name: { en: 'Hu-Friedy Direct Bond Bracket Holder 678-212', ar: 'ملقط حاصرات Hu-Friedy 678-212' },
      tag: { en: 'Direct bond bracket holder', ar: 'ماسك حاصرات للّصق المباشر' },
      summary: { en: 'Direct bond bracket holding tweezer for precise bracket pickup and placement.', ar: 'ملقط مسك حاصرات للّصق المباشر لالتقاط الحاصرات ووضعها بدقة.' },
      img: 'img/ortho/ortho-hf-678-212.jpg',
      alt: { en: 'Hu-Friedy direct bond bracket holder 678-212', ar: 'ملقط حاصرات Hu-Friedy 678-212' },
      specs: [
        { en: 'SKU: 678-212', ar: 'رقم الصنف: 678-212' },
        { en: 'Brand: Hu-Friedy', ar: 'الماركة: Hu-Friedy' },
        { en: 'Use: bracket placement', ar: 'الاستخدام: وضع الحاصرات' }
      ],
      keywords: 'hu-friedy 678-212 direct bond bracket holder tweezer orthodontic'
    },
    {
      id: 'ortho-hf-678-504',
      cat: 'orthodontics', sub: 'Bracket Holders', kind: 'ortho-instrument',
      name: { en: 'Hu-Friedy Slim Direct Bond Bracket Tweezers 678-504', ar: 'ملقط حاصرات Hu-Friedy النحيف 678-504' },
      tag: { en: 'Slim bracket tweezers', ar: 'ملقط حاصرات نحيف' },
      summary: { en: 'Slim-profile direct bond bracket tweezers for accessible bracket placement.', ar: 'ملقط حاصرات نحيف للّصق المباشر لتسهيل الوصول أثناء وضع الحاصرات.' },
      img: 'img/ortho/ortho-hf-678-504.jpg',
      alt: { en: 'Hu-Friedy slim direct bond bracket tweezers 678-504', ar: 'ملقط حاصرات Hu-Friedy النحيف 678-504' },
      specs: [
        { en: 'SKU: 678-504', ar: 'رقم الصنف: 678-504' },
        { en: 'Brand: Hu-Friedy', ar: 'الماركة: Hu-Friedy' },
        { en: 'Design: slim profile', ar: 'التصميم: نحيف' }
      ],
      keywords: 'hu-friedy 678-504 slim direct bond bracket tweezers orthodontic'
    },
    {
      id: 'ortho-hf-678-505',
      cat: 'orthodontics', sub: 'Bracket Holders', kind: 'ortho-instrument',
      name: { en: 'Hu-Friedy Slim Buccal Tube Bonder Tweezers 678-505', ar: 'ملقط لصق الأنابيب الشدقية Hu-Friedy 678-505' },
      tag: { en: 'Buccal tube bonder tweezers', ar: 'ملقط لصق أنابيب شدقية' },
      summary: { en: 'Slim tweezers designed for holding and bonding buccal tubes.', ar: 'ملقط نحيف مصمم لمسك ولصق الأنابيب الشدقية.' },
      img: 'img/ortho/ortho-hf-678-505.jpg',
      alt: { en: 'Hu-Friedy slim buccal tube bonder tweezers 678-505', ar: 'ملقط لصق الأنابيب الشدقية Hu-Friedy 678-505' },
      specs: [
        { en: 'SKU: 678-505', ar: 'رقم الصنف: 678-505' },
        { en: 'Brand: Hu-Friedy', ar: 'الماركة: Hu-Friedy' },
        { en: 'Use: buccal tube placement', ar: 'الاستخدام: وضع الأنابيب الشدقية' }
      ],
      keywords: 'hu-friedy 678-505 slim buccal tube bonder tweezers orthodontic'
    },
    {
      id: 'ortho-hf-678-205',
      cat: 'orthodontics', sub: 'Band Seaters', kind: 'ortho-instrument',
      name: { en: 'Hu-Friedy Band Seating Pliers 678-205', ar: 'زرادية تثبيت الحلقات Hu-Friedy 678-205' },
      tag: { en: 'Band seating pliers', ar: 'زرادية تثبيت حلقات' },
      summary: { en: 'Band seating pliers for firm and controlled seating of orthodontic molar bands.', ar: 'زرادية لتثبيت حلقات الأضراس التقويمية بثبات وتحكم.' },
      img: 'img/ortho/ortho-hf-678-205.jpg',
      alt: { en: 'Hu-Friedy band seating pliers 678-205', ar: 'زرادية تثبيت الحلقات Hu-Friedy 678-205' },
      specs: [
        { en: 'SKU: 678-205', ar: 'رقم الصنف: 678-205' },
        { en: 'Brand: Hu-Friedy', ar: 'الماركة: Hu-Friedy' },
        { en: 'Use: seating molar bands', ar: 'الاستخدام: تثبيت حلقات الأضراس' }
      ],
      keywords: 'hu-friedy 678-205 band seating pliers orthodontic'
    },
    {
      id: 'ortho-hf-678-906',
      cat: 'orthodontics', sub: 'Band Seaters', kind: 'ortho-instrument',
      name: { en: 'Hu-Friedy Band Pusher / Scaler 678-906', ar: 'دافع حلقات / سكيلر Hu-Friedy 678-906' },
      tag: { en: 'Band pusher / dull scaler', ar: 'دافع حلقات / سكيلر' },
      summary: { en: 'Band pusher with scaler end for seating molar bands and cleaning around attachments.', ar: 'دافع حلقات بطرف سكيلر لتثبيت حلقات الأضراس وتنظيف المنطقة حول الملحقات.' },
      img: 'img/ortho/ortho-hf-678-906.jpg',
      alt: { en: 'Hu-Friedy band pusher scaler 678-906', ar: 'دافع حلقات / سكيلر Hu-Friedy 678-906' },
      specs: [
        { en: 'SKU: 678-906', ar: 'رقم الصنف: 678-906' },
        { en: 'Brand: Hu-Friedy', ar: 'الماركة: Hu-Friedy' },
        { en: 'Use: band seating / scaling', ar: 'الاستخدام: تثبيت الحلقات / تنظيف' }
      ],
      keywords: 'hu-friedy 678-906 band pusher dull scaler orthodontic'
    },
    {
      id: 'ortho-hf-678-907',
      cat: 'orthodontics', sub: 'Band Seaters', kind: 'ortho-instrument',
      name: { en: 'Hu-Friedy Small Plugger / Picker 678-907', ar: 'أداة حزم / التقاط صغيرة Hu-Friedy 678-907' },
      tag: { en: 'Orthodontic plugger / picker', ar: 'أداة حزم / التقاط تقويمية' },
      summary: { en: 'Small plugger/picker instrument from Hu-Friedy for placing and adapting orthodontic materials.', ar: 'أداة حزم/التقاط صغيرة من Hu-Friedy لوضع وتشكيل المواد التقويمية.' },
      img: 'img/ortho/ortho-hf-678-907.jpg',
      alt: { en: 'Hu-Friedy small plugger picker 678-907', ar: 'أداة حزم / التقاط صغيرة Hu-Friedy 678-907' },
      specs: [
        { en: 'SKU: 678-907', ar: 'رقم الصنف: 678-907' },
        { en: 'Brand: Hu-Friedy', ar: 'الماركة: Hu-Friedy' },
        { en: 'Use: small plugger / picker', ar: 'الاستخدام: حزم / التقاط' }
      ],
      keywords: 'hu-friedy 678-907 small plugger picker orthodontic instrument'
    },
    {
      id: 'ortho-hf-678-501',
      cat: 'orthodontics', sub: 'Pliers', kind: 'ortho-instrument',
      name: { en: 'Hu-Friedy Lingual Weingart Pliers 678-501', ar: 'زرادية Hu-Friedy Weingart اللسانية 678-501' },
      tag: { en: 'Utility orthodontic pliers', ar: 'زرادية تقويم متعددة الاستخدام' },
      summary: { en: 'Lingual Weingart utility pliers for guiding, inserting and removing archwires.', ar: 'زرادية Weingart اللسانية متعددة الاستخدام لتوجيه ووضع وإزالة الأسلاك القوسية.' },
      img: 'img/ortho/ortho-hf-678-501.jpg',
      alt: { en: 'Hu-Friedy lingual Weingart pliers 678-501', ar: 'زرادية Hu-Friedy Weingart اللسانية 678-501' },
      specs: [
        { en: 'SKU: 678-501', ar: 'رقم الصنف: 678-501' },
        { en: 'Brand: Hu-Friedy', ar: 'الماركة: Hu-Friedy' },
        { en: 'Use: archwire placement / removal', ar: 'الاستخدام: وضع/إزالة الأسلاك القوسية' }
      ],
      keywords: 'hu-friedy 678-501 lingual weingart pliers orthodontic utility'
    },
    {
      id: 'ortho-hf-678-211',
      cat: 'orthodontics', sub: 'Pliers', kind: 'ortho-instrument',
      name: { en: 'Hu-Friedy Coon Style Ligature Tying Pliers 678-211', ar: 'زرادية ربط الرباطات Coon من Hu-Friedy 678-211' },
      tag: { en: 'Ligature tying pliers', ar: 'زرادية ربط الرباطات' },
      summary: { en: 'Coon-style pliers for tying ligature wires around brackets efficiently.', ar: 'زرادية بطراز Coon لربط أسلاك الرباط حول الحاصرات بكفاءة.' },
      img: 'img/ortho/ortho-hf-678-211.jpg',
      alt: { en: 'Hu-Friedy Coon style ligature tying pliers 678-211', ar: 'زرادية ربط الرباطات Coon من Hu-Friedy 678-211' },
      specs: [
        { en: 'SKU: 678-211', ar: 'رقم الصنف: 678-211' },
        { en: 'Brand: Hu-Friedy', ar: 'الماركة: Hu-Friedy' },
        { en: 'Use: ligature wire tying', ar: 'الاستخدام: ربط أسلاك الرباط' }
      ],
      keywords: 'hu-friedy 678-211 coon style ligature tying pliers orthodontic'
    },
    {
      id: 'ortho-dc-43569',
      cat: 'orthodontics', sub: 'Pliers', kind: 'ortho-instrument',
      name: { en: 'Orthodontic Adam Plier (1 pc)', ar: 'زرادية تقويم Adam (قطعة)' },
      tag: { en: 'Wire bending plier', ar: 'زرادية ثني الأسلاك' },
      summary: { en: 'Adam orthodontic plier for bending and adapting wires in appliance fabrication.', ar: 'زرادية Adam التقويمية لثني وتشكيل الأسلاك في تصنيع الأجهزة.' },
      img: 'img/ortho/ortho-dc-43569.jpg',
      alt: { en: 'Orthodontic Adam plier', ar: 'زرادية تقويم Adam' },
      specs: [
        { en: 'Pack: 1 piece', ar: 'العبوة: قطعة واحدة' },
        { en: 'Use: wire bending / appliance work', ar: 'الاستخدام: ثني الأسلاك / أعمال الأجهزة' },
        { en: 'Origin: Pakistan', ar: 'المنشأ: باكستان' }
      ],
      keywords: 'adam plier orthodontic wire bending 1pc pakistan'
    },
    {
      id: 'ortho-hf-678-101',
      cat: 'orthodontics', sub: 'Cutters', kind: 'ortho-instrument',
      name: { en: 'Hu-Friedy Universal Cut & Hold Distal End Cutter 678-101', ar: 'قاطع طرفي خلفي شامل مع إمساك Hu-Friedy 678-101' },
      tag: { en: 'Distal end cutter', ar: 'قاطع طرفي خلفي' },
      summary: { en: 'Universal cut-and-hold distal end cutter that cuts archwire flush while holding the cut end safely.', ar: 'قاطع طرفي خلفي شامل يقطع السلك بمحاذاة الأنبوب مع الإمساك بالطرف المقطوع بأمان.' },
      img: 'img/ortho/ortho-hf-678-101.jpg',
      alt: { en: 'Hu-Friedy universal cut and hold distal end cutter 678-101', ar: 'قاطع طرفي خلفي Hu-Friedy 678-101' },
      specs: [
        { en: 'SKU: 678-101', ar: 'رقم الصنف: 678-101' },
        { en: 'Brand: Hu-Friedy', ar: 'الماركة: Hu-Friedy' },
        { en: 'Feature: cut & hold distal end', ar: 'ميزة: قص مع إمساك الطرف' }
      ],
      keywords: 'hu-friedy 678-101 universal cut hold distal end cutter orthodontic'
    },
    {
      id: 'ortho-hf-678-107',
      cat: 'orthodontics', sub: 'Cutters', kind: 'ortho-instrument',
      name: { en: 'Hu-Friedy Mini Pin & Ligature Cutter 678-107', ar: 'قاطع دبابيس ورباطات ميني Hu-Friedy 678-107' },
      tag: { en: 'Mini pin & ligature cutter', ar: 'قاطع دبابيس ورباطات ميني' },
      summary: { en: 'Mini pin and ligature cutter with slim profile for cutting soft ligature wires and pins.', ar: 'قاطع دبابيس ورباطات ميني بنحيف لقص أسلاك الرباط اللينة والدبابيس.' },
      img: 'img/ortho/ortho-hf-678-107.jpg',
      alt: { en: 'Hu-Friedy mini pin and ligature cutter 678-107', ar: 'قاطع دبابيس ورباطات ميني Hu-Friedy 678-107' },
      specs: [
        { en: 'SKU: 678-107', ar: 'رقم الصنف: 678-107' },
        { en: 'Brand: Hu-Friedy', ar: 'الماركة: Hu-Friedy' },
        { en: 'Use: soft pins / ligature wires', ar: 'الاستخدام: دبابيس / أسلاك رباط لينة' }
      ],
      keywords: 'hu-friedy 678-107 mini pin ligature cutter orthodontic'
    },
    {
      id: 'ortho-dc-33363',
      cat: 'orthodontics', sub: 'Cutters', kind: 'ortho-instrument',
      name: { en: 'Orthodontic Wire Cutter (China)', ar: 'قاطع أسلاك تقويمي (الصين)' },
      tag: { en: 'Wire cutter', ar: 'قاطع أسلاك' },
      summary: { en: 'Utility wire cutter for cutting orthodontic archwires and ligature wires.', ar: 'قاطع أسلاك متعدد الاستخدام لقص الأسلاك القوسية وأسلاك الرباط التقويمية.' },
      img: 'img/ortho/ortho-dc-33363.jpg',
      alt: { en: 'Orthodontic wire cutter', ar: 'قاطع أسلاك تقويمي' },
      specs: [
        { en: 'Use: archwire / ligature cutting', ar: 'الاستخدام: قص الأسلاك القوسية / الرباط' },
        { en: 'Origin: China', ar: 'المنشأ: الصين' },
        { en: 'Wire capacity: confirm on WhatsApp', ar: 'سعة القص: يُؤكد على واتساب' }
      ],
      keywords: 'china wire cutter orthodontic archwire ligature cutter'
    },
    {
      id: 'ortho-dc-34419',
      cat: 'orthodontics', sub: 'Force Gauges', kind: 'ortho-instrument',
      name: { en: 'Dentaurum Measuring Gauge 25–250 g', ar: 'مقياس قوة Dentaurum من 25 إلى 250 جم' },
      tag: { en: 'Orthodontic force gauge', ar: 'مقياس قوة تقويمي' },
      summary: { en: 'Dentaurum gauge for measuring tensile and compressive orthodontic forces from 25 to 250 g.', ar: 'مقياس Dentaurum لقياس قوى الشد والضغط التقويمية من 25 إلى 250 جم.' },
      img: 'img/ortho/ortho-dc-34419.jpg',
      alt: { en: 'Dentaurum measuring gauge 25-250 g', ar: 'مقياس قوة Dentaurum 25–250 جم' },
      specs: [
        { en: 'Measuring range: 25–250 g', ar: 'مدى القياس: 25–250 جم' },
        { en: 'Use: tensile / compressive force measurement', ar: 'الاستخدام: قياس قوى الشد والضغط' },
        { en: 'Brand: Dentaurum', ar: 'الماركة: Dentaurum' }
      ],
      keywords: 'dentaurum measuring gauge 25-250 g orthodontic force gauge dynamometer'
    },
    {
      id: 'ortho-ds-boones-gauge',
      cat: 'orthodontics', sub: 'Force Gauges', kind: 'ortho-instrument',
      name: { en: 'API Boone’s Bracket Positioning Gauge', ar: 'مقياس وضع الحاصرات Boone’s من API' },
      tag: { en: 'Bracket positioning gauge', ar: 'مقياس وضع الحاصرات' },
      summary: { en: 'Boone’s gauge for measuring vertical bracket placement height from the incisal edge.', ar: 'مقياس Boone’s لقياس ارتفاع وضع الحاصرة من الحافة القاطعة بدقة.' },
      img: 'img/ortho/ortho-ds-boones-gauge.jpg',
      alt: { en: 'API Boone bracket positioning gauge', ar: 'مقياس وضع الحاصرات Boone’s من API' },
      specs: [
        { en: 'Brand: API', ar: 'الماركة: API' },
        { en: 'Use: bracket height positioning', ar: 'الاستخدام: تحديد ارتفاع الحاصرة' },
        { en: 'Material: stainless steel', ar: 'الخامة: ستانلس ستيل' }
      ],
      keywords: 'api boones gauge bracket positioning orthodontic'
    },
    {
      id: 'ortho-ds-height-gauge',
      cat: 'orthodontics', sub: 'Force Gauges', kind: 'ortho-instrument',
      name: { en: 'GDC Height Gauge Wick Type', ar: 'مقياس ارتفاع GDC بنوع Wick' },
      tag: { en: 'Bracket height gauge', ar: 'مقياس ارتفاع الحاصرات' },
      summary: { en: 'Stainless steel bracket height gauge to set bracket slot distance from the incisal edge.', ar: 'مقياس ارتفاع ستانلس ستيل لضبط بعد سلوت الحاصرة عن الحافة القاطعة.' },
      img: 'img/ortho/ortho-ds-height-gauge.jpg',
      alt: { en: 'GDC height gauge wick type', ar: 'مقياس ارتفاع GDC بنوع Wick' },
      specs: [
        { en: 'Brand: GDC', ar: 'الماركة: GDC' },
        { en: 'Type: wick type height gauge', ar: 'النوع: مقياس ارتفاع بنوع Wick' },
        { en: 'Use: bracket placement height', ar: 'الاستخدام: ارتفاع وضع الحاصرات' }
      ],
      keywords: 'gdc height gauge wick type bracket positioning orthodontic'
    }

  ]
};
