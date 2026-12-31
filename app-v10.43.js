window.__SB = {"url":"https://yxdigojoyneujiwewsaa.supabase.co","key":"sb_publishable_qkgSaf-53Cm04zm5AnSPZA_UJG2WbFa"}
;
window.__POSTER = "poster-fallback.jpg";
window.__LECTURES = [{"chapters": [{"id": "c1", "title": "إيه الـ BST", "summary": "تعريف الشجرة الثنائية للبحث"}, {"id": "c2", "title": "البحث في الـ BST", "summary": "إزاي ندور على key"}, {"id": "c3", "title": "الإدخال", "summary": "إزاي نضيف node جديدة"}, {"id": "c4", "title": "الحذف", "summary": "إزاي نشيل node من الشجرة"}], "scenes": [{"id": "s1", "chapter_id": "c1", "narration": "الـ BST هو tree binary كل node فيه key.", "on_screen": ["BST = Binary Search Tree", "node = عنصر", "key = قيمة"], "duration_sec": 12, "visual": {"kind": "tree", "tree": {"nodes": [{"id": "n1", "value": "50"}, {"id": "n2", "value": "30"}, {"id": "n3", "value": "70"}], "edges": [{"from": "n1", "to": "n2"}, {"from": "n1", "to": "n3"}], "state": {"current": "n1", "visited": [], "pending": ["n2", "n3"]}}}}, {"id": "s2", "chapter_id": "c1", "narration": "الـ left subtree فيه كل keys أصغر من key بتاع الـ node الحالي. والـ right subtree فيه كل keys أكبر.", "on_screen": ["left  <  current", "right >  current"], "duration_sec": 15, "visual": {"kind": "tree", "tree": {"nodes": [{"id": "n1", "value": "50"}, {"id": "n2", "value": "30"}, {"id": "n3", "value": "70"}], "edges": [{"from": "n1", "to": "n2"}, {"from": "n1", "to": "n3"}], "state": {"current": "n1", "visited": ["n1"], "pending": ["n2", "n3"]}}}}, {"id": "s3", "chapter_id": "c1", "narration": "الـ root هو أول node في الـ tree وبيبقى فوق.", "on_screen": ["root = n1"], "duration_sec": 10, "visual": {"kind": "statement"}}, {"id": "s4", "chapter_id": "c2", "narration": "البحث بيبدأ من الـ root. بنقارن target key مع key الـ node الحالي.", "on_screen": ["if target == key → found", "else"], "duration_sec": 14, "visual": {"kind": "code", "code": {"lines": ["node = root", "while node != null:", "    if target == node.key:", "        return node", "    elif target < node.key:", "        node = node.left", "    else:", "        node = node.right"], "highlight": 0}}}, {"id": "s5", "chapter_id": "c2", "narration": "لو target أصغر، نروح للـ left child. لو أكبر، نروح للـ right child.", "on_screen": ["target < key → left", "target > key → right"], "duration_sec": 12, "visual": {"kind": "code", "code": {"lines": ["node = root", "while node != null:", "    if target == node.key:", "        return node", "    elif target < node.key:", "        node = node.left", "    else:", "        node = node.right"], "highlight": 5}}}, {"id": "s6", "chapter_id": "c3", "narration": "الإدخال بيتبع نفس الخطوات بتاعة البحث لحد ما نوصل لمكان فاضي.", "on_screen": ["follow search path", "insert at null"], "duration_sec": 13, "visual": {"kind": "code", "code": {"lines": ["node = root", "parent = null", "while node != null:", "    parent = node", "    if key < node.key:", "        node = node.left", "    else:", "        node = node.right", "new_node = Node(key)", "if key < parent.key:", "    parent.left = new_node", "else:", "    parent.right = new_node"], "highlight": 9}}}, {"id": "s7", "chapter_id": "c3", "narration": "بعد ما نلاقي null، بنعمل leaf جديدة وتبقى child للـ parent.", "on_screen": ["new leaf added"], "duration_sec": 10, "visual": {"kind": "statement"}}, {"id": "s8", "chapter_id": "c4", "narration": "فيه 3 حالات للحذف. أول حالة leaf بيتشال مباشرة.", "on_screen": ["case 1: leaf"], "duration_sec": 11, "visual": {"kind": "statement"}}, {"id": "s9", "chapter_id": "c4", "narration": "ثاني حالة node ليه child واحد؛ بنستبدله بالـ child ده.", "on_screen": ["case 2: one child"], "duration_sec": 12, "visual": {"kind": "statement"}}, {"id": "s10", "chapter_id": "c4", "narration": "ثالث حالة node ليه طفلين؛ بنستبدله بالـ in-order successor اللي هو أصغر key في الـ right subtree.", "on_screen": ["case 3: two children", "in-order successor"], "duration_sec": 18, "visual": {"kind": "statement"}}], "terms": [{"en": "node", "said": "نود", "gloss": "العنصر اللي بيخزن key في الشجرة"}, {"en": "tree", "said": "تري", "gloss": "التركيب اللي بيجمع الـ nodes"}, {"en": "root", "said": "روت", "gloss": "أول node في الـ tree"}, {"en": "key", "said": "كي", "gloss": "القيمة اللي بنقارن بيها"}, {"en": "leaf", "said": "ليف", "gloss": "node من غير أطفال"}, {"en": "child", "said": "تشايلد", "gloss": "node مرتبط بـ parent"}, {"en": "left", "said": "ليفت", "gloss": "الاتجاه اللي فيه القيم أصغر"}, {"en": "right", "said": "رايت", "gloss": "الاتجاه اللي فيه القيم أكبر"}, {"en": "in-order successor", "said": "إن-أوردر سكسيسور", "gloss": "أصغر key في الـ right subtree"}], "questions": [{"question": "الـ root في الـ BST هو:", "choices": ["أصغر node", "أول node", "آخر node"], "answer_index": 1, "explanation": "الـ root هو أول node في الشجرة."}, {"question": "لو target key أصغر من key الـ node الحالي، نتحرك لـ:", "choices": ["right child", "left child", "parent"], "answer_index": 1, "explanation": "القيم الأصغر بتكون في الـ left subtree."}, {"question": "في حالة حذف node عنده طفلين، بنستبدله بـ:", "choices": ["leaf", "in-order successor", "right child"], "answer_index": 1, "explanation": "الـ in-order successor هو أصغر key في الـ right subtree."}, {"question": "الـ complexity المتوقعة للبحث في شجرة متوازنة هي:", "choices": ["O(n)", "O(log n)", "O(n log n)"], "answer_index": 1, "explanation": "البحث في شجرة متوازنة بياخد O(log n)."}]}, {"chapters": [{"id": 1, "title": "إيه هو الـ Binary Search Tree", "summary": "تعريف الـ node, الـ tree, والـ root وعلاقتهم."}, {"id": 2, "title": "البحث في الـ BST", "summary": "إزاي ندوّر على key من خلال الـ root."}, {"id": 3, "title": "الإضافة (Insertion)", "summary": "إزاي بنضيف node جديدة في المكان الصح."}, {"id": 4, "title": "الحذف (Deletion)", "summary": "ثلاث حالات للحذف وإزاي نتعامل معاها."}, {"id": 5, "title": "التوازن والـ Complexity", "summary": "إيه الـ height وإيه تأثيره على الـ complexity."}], "scenes": [{"chapter_id": 1, "narration": "الـ node هو عنصر فيه الـ key. الـ tree هو مجموعة الـ nodes متربطة ببعض. الـ Binary Search Tree يعني tree ثنائي بيخلي كل key في الـ left subtree أصغر، والـ right subtree أكبر. الـ root هو أول node في الـ tree.", "on_screen": ["node = element with key", "tree = collection of nodes", "Binary Search Tree = binary tree", "left subtree < node.key", "right subtree > node.key", "root = first node"], "duration_sec": 20}, {"chapter_id": 2, "narration": "البحث بيبدأ من الـ root. نقارن الـ target key مع key الـ node اللي عندنا. لو مساوي، خلصنا. لو أصغر، نمشي للـ left child. لو أكبر، نمشي للـ right child.", "on_screen": ["Start at root", "Compare target with node.key", "Equal → found", "Smaller → go left", "Bigger → go right"], "duration_sec": 18}, {"chapter_id": 3, "narration": "الإضافة بتتبع نفس الخطوات بتاعة البحث. لما نوصل لمكان ما فيهش node، بنحط الـ new node هناك، يبقى leaf جديد.", "on_screen": ["Insertion follows search path", "Reach null spot", "Insert new node → leaf"], "duration_sec": 15}, {"chapter_id": 4, "narration": "في الحذف فيه ثلاث حالات. أولاً، لو الـ node leaf، نحذفه مباشرة. ثانياً، لو عنده child واحد، نستبدله بالـ child ده. ثالثاً، لو عنده childين، نستبدله بالـ in-order successor، وهو أصغر key في الـ right subtree.", "on_screen": ["Deletion cases:", "1) leaf → remove", "2) one child → replace with child", "3) two children → replace with in-order successor", "in-order successor = smallest in right subtree"], "duration_sec": 25}, {"chapter_id": 5, "narration": "الـ height هو عدد المستويات من الـ root للـ leaf أبعد. لو الـ height متوازن (balanced)، الـ search والـ insertion والـ deletion كلهم بـ O(log n). لو الـ tree غير متوازن، الـ height يبقى O(n) والـ complexity بتقل.", "on_screen": ["height = max depth", "balanced → height ≈ log n", "unbalanced → height ≈ n", "Complexity:", "balanced → O(log n)", "unbalanced → O(n)"], "duration_sec": 22}], "terms": [{"en": "node", "said": "نود", "gloss": "الـ node هو العنصر اللي فيه الـ key."}, {"en": "tree", "said": "تري", "gloss": "الـ tree هو مجموعة الـ nodes المرتبطة."}, {"en": "root", "said": "روت", "gloss": "الـ root هو أول node في الـ tree."}, {"en": "left child", "said": "ليفت تشايلد", "gloss": "الـ left child هو الـ node اللي على شمال الـ parent."}, {"en": "right child", "said": "رايت تشايلد", "gloss": "الـ right child هو الـ node اللي على يمين الـ parent."}, {"en": "leaf", "said": "ليف", "gloss": "الـ leaf هو node ما لهش أي children."}, {"en": "insertion", "said": "إنسيرشن", "gloss": "الـ insertion يعني إضافة node جديدة."}, {"en": "deletion", "said": "ديليشِن", "gloss": "الـ deletion يعني إزالة node من الـ tree."}, {"en": "height", "said": "هايـت", "gloss": "الـ height هو عدد المستويات من الـ root لأبعد leaf."}, {"en": "balanced", "said": "بالانسد", "gloss": "الـ balanced يعني الـ height قريب من log n."}, {"en": "complexity", "said": "كومبليكستي", "gloss": "الـ complexity بتقيس تكلفة العمليات."}], "questions": [{"question": "في الـ Binary Search Tree، الـ left subtree بيحتوي على:", "choices": ["قيم أكبر من الـ node", "قيم أصغر من الـ node", "قيم مساوية للـ node", "ما فيش علاقة"], "answer_index": 1, "explanation": "الـ left subtree فيه قيم أصغر من key الـ node."}, {"question": "لو عايز تحذف node leaf، هتعمل إيه؟", "choices": ["تستبدله بالـ left child", "تحذفه مباشرة", "تستبدله بالـ right child", "تضيفه تاني"], "answer_index": 1, "explanation": "الـ leaf بيتحذف مباشرة من غير أي تعديل."}, {"question": "الـ height المتوازن بيدّيكم تكلفة بحث إيه؟", "choices": ["O(n)", "O(log n)", "O(1)", "O(n log n)"], "answer_index": 1, "explanation": "لو الـ tree بالانسد، الـ search بيكون O(log n)."}, {"question": "في حالة حذف node عنده childين، بنستبدله بـ:", "choices": ["أصغر node في الـ left subtree", "أكبر node في الـ right subtree", "أصغر node في الـ right subtree", "الـ root"], "answer_index": 2, "explanation": "بنستبدله بالـ in-order successor، وهو أصغر key في الـ right subtree."}]}, {"schema_version": "1.0", "meta": {"title": "CPU Scheduling", "subject": "Operating Systems", "source": "", "lang": "ar-EG", "duration_sec": 272, "video": "os-scheduling.mp4", "generated_by": "hand-authored sample (converted from the earlier seed data)"}, "chapters": [{"id": "c1", "title": "الفكرة", "start_sec": 1, "end_sec": 15, "part_ids": ["s1"]}, {"id": "c2", "title": "مثال من الحياة", "start_sec": 15, "end_sec": 50, "part_ids": ["s2"]}, {"id": "c3", "title": "ليه مهم", "start_sec": 50, "end_sec": 66, "part_ids": ["s3"]}, {"id": "c4", "title": "المقياسين", "start_sec": 66, "end_sec": 96, "part_ids": ["s4"]}, {"id": "c5", "title": "نحط الأرقام", "start_sec": 96, "end_sec": 116, "part_ids": ["s5"]}, {"id": "c6", "title": "FCFS", "start_sec": 116, "end_sec": 153, "part_ids": ["s6"]}, {"id": "c7", "title": "SJF", "start_sec": 153, "end_sec": 188, "part_ids": ["s7"]}, {"id": "c8", "title": "Round Robin", "start_sec": 188, "end_sec": 238, "part_ids": ["s8"]}, {"id": "c9", "title": "المقارنة", "start_sec": 238, "end_sec": 260, "part_ids": ["s9"]}, {"id": "c10", "title": "الخلاصة", "start_sec": 260, "end_sec": 272, "part_ids": ["s10"]}], "parts": [{"id": "s1", "chapter_id": "c1", "kind": "concept", "title": "الفكرة", "start_sec": 1, "end_sec": 15, "summary": null, "beats": []}, {"id": "s2", "chapter_id": "c2", "kind": "concept", "title": "مثال من الحياة", "start_sec": 15, "end_sec": 50, "summary": null, "beats": []}, {"id": "s3", "chapter_id": "c3", "kind": "concept", "title": "ليه مهم", "start_sec": 50, "end_sec": 66, "summary": null, "beats": []}, {"id": "s4", "chapter_id": "c4", "kind": "concept", "title": "المقياسين", "start_sec": 66, "end_sec": 96, "summary": null, "beats": []}, {"id": "s5", "chapter_id": "c5", "kind": "concept", "title": "نحط الأرقام", "start_sec": 96, "end_sec": 116, "summary": null, "beats": []}, {"id": "s6", "chapter_id": "c6", "kind": "concept", "title": "FCFS", "start_sec": 116, "end_sec": 153, "summary": null, "beats": []}, {"id": "s7", "chapter_id": "c7", "kind": "concept", "title": "SJF", "start_sec": 153, "end_sec": 188, "summary": null, "beats": []}, {"id": "s8", "chapter_id": "c8", "kind": "concept", "title": "Round Robin", "start_sec": 188, "end_sec": 238, "summary": null, "beats": []}, {"id": "s9", "chapter_id": "c9", "kind": "concept", "title": "المقارنة", "start_sec": 238, "end_sec": 260, "summary": null, "beats": []}, {"id": "s10", "chapter_id": "c10", "kind": "concept", "title": "الخلاصة", "start_sec": 260, "end_sec": 272, "summary": null, "beats": []}], "terms": [{"id": "t01", "term": "CPU Scheduling", "definition": "", "definition_ar": "اختيار مين يشتغل على CPU دلوقتي.", "part_id": null, "at_sec": null}, {"id": "t02", "term": "ready queue", "definition": "", "definition_ar": "طابور الـ processes اللي مستنية دورها.", "part_id": null, "at_sec": null}, {"id": "t03", "term": "burst time", "definition": "", "definition_ar": "الوقت اللي الـ process محتاجاه في الـ CPU.", "part_id": null, "at_sec": null}, {"id": "t04", "term": "waiting time", "definition": "", "definition_ar": "من لحظة الوصول لحد ما تبدأ.", "part_id": null, "at_sec": null}, {"id": "t05", "term": "turnaround time", "definition": "", "definition_ar": "من لحظة الوصول لحد ما تخلص.", "part_id": null, "at_sec": null}, {"id": "t06", "term": "response time", "definition": "", "definition_ar": "من لحظة الوصول لحد أول مرة تاخد الـ CPU.", "part_id": null, "at_sec": null}, {"id": "t07", "term": "Gantt chart", "definition": "", "definition_ar": "شريط زمني بيوضح مين ماسك الـ CPU في كل لحظة.", "part_id": null, "at_sec": null}, {"id": "t08", "term": "convoy effect", "definition": "", "definition_ar": "وظيفة طويلة بتعطّل كل اللي وراها.", "part_id": null, "at_sec": null}, {"id": "t09", "term": "starvation", "definition": "", "definition_ar": "process ممكن متاخدش الـ CPU خالص.", "part_id": null, "at_sec": null}, {"id": "t10", "term": "quantum", "definition": "", "definition_ar": "شريحة الوقت اللي بياخدها كل process في Round Robin.", "part_id": null, "at_sec": null}], "questions": [{"id": "q01", "question": "احسب متوسط الـ waiting time في FCFS للأربع processes (burst = 8, 4, 2, 6) وكلهم arrival = 0.", "answer": "8.5", "reason": "الـ waiting لكل واحد = مجموع اللي قبله: 0 + 8 + 12 + 14 = 34، على 4 = 8.5.", "part_ids": null, "at_sec": null, "kind": null, "difficulty": null}, {"id": "q02", "question": "نفس المثال بـ SJF — المتوسط كام؟", "answer": "5.0", "reason": "الترتيب بقى 2, 4, 6, 8، فالـ waiting: 0 + 2 + 6 + 12 = 20، على 4 = 5.0.", "part_ids": null, "at_sec": null, "kind": null, "difficulty": null}, {"id": "q03", "question": "ليه SJF مش مستخدم في الأنظمة الحقيقية؟", "answer": "لأنه مش عملي", "reason": "الـ burst time مش معروف قبل التنفيذ، والـ process الطويلة ممكن تستنى للأبد (starvation).", "part_ids": null, "at_sec": null, "kind": null, "difficulty": null}, {"id": "q04", "question": "إيه الفرق بين الـ waiting time والـ turnaround time؟", "answer": "waiting = start − arrival، turnaround = finish − arrival", "reason": "وبالتالي turnaround = waiting + burst. الـ turnaround دايمًا أكبر أو يساوي الـ waiting.", "part_ids": null, "at_sec": null, "kind": null, "difficulty": null}, {"id": "q05", "question": "إزاي Round Robin بيقلل الـ response time مع إن الـ waiting أعلى؟", "answer": "لأن كل process بتاخد الـ CPU في أول quantum", "reason": "الـ waiting 9.0 (أعلى من 8.5) بس كلهم بدأوا في أول شوية، فالـ response time أقل بكتير.", "part_ids": null, "at_sec": null, "kind": null, "difficulty": null}, {"id": "q06", "question": "يعني إيه convoy effect؟", "answer": "وظيفة طويلة بتعمل زحمة وراها", "reason": "في FCFS أول process طويلة بتخلي كل اللي بعدها يستنى، فالـ waiting المتوسط بيكبر.", "part_ids": null, "at_sec": null, "kind": null, "difficulty": null}, {"id": "q07", "question": "لو الـ quantum بقى 1 بدل 2 في Round Robin، إيه اللي يتغير؟", "answer": "context switches أكتر", "reason": "الـ response بيبقى أحسن، بس الـ overhead بيزيد والـ waiting المتوسط غالبًا بيكبر.", "part_ids": null, "at_sec": null, "kind": null, "difficulty": null}, {"id": "q08", "question": "إيه التلات مقاييس اللي بنقارن بيهم بين الـ algorithms؟", "answer": "waiting time · turnaround time · response time", "reason": "الأول والثاني بيقيسوا العدل والكفاءة، والتالت بيقيس إحساس المستخدم إن الجهاز سريع.", "part_ids": null, "at_sec": null, "kind": null, "difficulty": null}]}, {"schema_version": "1.0", "meta": {"id": "lec_d2e784bc6cba", "title": "Page Replacement", "subject": "Operating Systems", "source": "CSE 120 Fall 2025, Lecture 11 (UCSD)", "lang": "ar-EG", "duration_sec": 551.76, "thumbnail_sec": 300.0, "video": "pagerank-720.mp4", "generated_by": "lecture2video pipeline"}, "chapters": [{"id": "c1", "title": "المشكلة", "start_sec": 0.55, "end_sec": 43.3, "part_ids": ["s1", "s2"]}, {"id": "c2", "title": "الجدول: hit و fault", "start_sec": 43.3, "end_sec": 78.35, "part_ids": ["s3"]}, {"id": "c3", "title": "Belady's optimal", "start_sec": 78.35, "end_sec": 146.36, "part_ids": ["s4"]}, {"id": "c4", "title": "FIFO و Belady's anomaly", "start_sec": 146.36, "end_sec": 319.94, "part_ids": ["s5", "s6", "s7"]}, {"id": "c5", "title": "LRU", "start_sec": 319.94, "end_sec": 402.63, "part_ids": ["s8"]}, {"id": "c6", "title": "تقريب LRU بالعدادات", "start_sec": 402.63, "end_sec": 434.64, "part_ids": ["s9"]}, {"id": "c7", "title": "Clock و Second chance", "start_sec": 434.64, "end_sec": 477.08, "part_ids": ["s10"]}, {"id": "c8", "title": "الطرد في الحقيقة", "start_sec": 477.08, "end_sec": 527.55, "part_ids": ["sev"]}, {"id": "c9", "title": "الخلاصة", "start_sec": 527.55, "end_sec": 551.76, "part_ids": ["s11"]}], "parts": [{"id": "s1", "chapter_id": "c1", "kind": "title", "title": "Page Replacement", "summary": "الفيديو بيبدأ بالسؤال: لما الـ memory تتملي، مين يطلع؟", "start_sec": 0.55, "end_sec": 17.99, "beats": [{"id": "s1b01", "text": "لما الـ memory تتملي، الـ system لازم تقرر: مين يطلع عشان الجديدة تدخل؟", "caption": "مين يطلع؟", "start_sec": 1.0, "end_sec": 6.4}, {"id": "s1b02", "text": "القرار ده اسمه page replacement، وهو اللي بيحدد أداء الـ memory كلها.", "caption": "page replacement", "start_sec": 6.75, "end_sec": 12.51}, {"id": "s1b03", "text": "في المحاضرة دي هنحسبها بإيدينا خطوة خطوة، مش هنحفظها.", "caption": "نحسبها بإيدينا", "start_sec": 12.86, "end_sec": 17.54}]}, {"id": "s2", "chapter_id": "c1", "kind": "figure", "title": "المشكلة", "summary": "رسمة توضح إن الـ pages أكتر من الـ frames، وإن الجديدة محتاجة مكان.", "start_sec": 17.99, "end_sec": 43.3, "beats": [{"id": "s2b01", "text": "الـ process بتشتغل على pages أكتر بكتير من الـ frames اللي في الـ memory.", "caption": "pages > frames", "start_sec": 18.44, "end_sec": 23.28}, {"id": "s2b02", "text": "أي page مش موجودة وقت الحاجة ليها اسمها page fault، والـ CPU بيقف يستنى الـ disk.", "caption": "page fault = وقت ضايع", "start_sec": 23.63, "end_sec": 30.99}, {"id": "s2b03", "text": "ولو مفيش frame فاضي، لازم نطرد page عشان نحط الجديدة.", "caption": "نطرد عشان ننزل", "start_sec": 31.34, "end_sec": 36.14}, {"id": "s2b04", "text": "السؤال كله: نطرد مين؟ الاختيار الغلط معناه faults أكتر وبرنامج أبطأ.", "caption": "نطرد مين؟", "start_sec": 36.49, "end_sec": 42.85}]}, {"id": "s3", "chapter_id": "c2", "kind": "trace", "title": "الجدول: hit و fault", "summary": "مثال صغير بيوضح إزاي الجدول بيتقري: fault و hit.", "start_sec": 43.3, "end_sec": 78.35, "beats": [{"id": "s3b01", "text": "خلينا الأول نشوف الجدول نفسه بيتقري إزاي. 3 frames، وأربع طلبات بس.", "caption": "مثال صغير", "start_sec": 43.75, "end_sec": 50.99}, {"id": "s3b02", "text": "1 مش موجودة، fault. الـ frame فاضي، ننزلها فيه.", "caption": "1 · fault", "start_sec": 51.34, "end_sec": 56.1}, {"id": "s3b03", "text": "2 مش موجودة، fault. الـ frame فاضي، ننزلها فيه.", "caption": "2 · fault", "start_sec": 56.45, "end_sec": 61.49}, {"id": "s3b04", "text": "3 مش موجودة، fault. الـ frame فاضي، ننزلها فيه.", "caption": "3 · fault", "start_sec": 61.84, "end_sec": 66.52}, {"id": "s3b05", "text": "1 موجودة في الـ frame، hit. مفيش أي طرد.", "caption": "1 · hit", "start_sec": 66.87, "end_sec": 71.23}, {"id": "s3b06", "text": "تلات faults ورا بعض، وبعدين hit. كل algorithm هيتمشي على نفس الجدول ده.", "caption": "3 faults", "start_sec": 71.58, "end_sec": 77.9}]}, {"id": "s4", "chapter_id": "c3", "kind": "trace", "title": "Belady's optimal: نشوف المستقبل", "summary": "Belady's optimal: نطرد أبعد page في المستقبل، وده أقل عدد faults ممكن.", "start_sec": 78.35, "end_sec": 146.36, "beats": [{"id": "s4b01", "text": "أحسن اختيار ممكن: نطرد الـ page اللي مش هنحتاجها لأطول وقت جاي.", "caption": "OPT · 3 frames", "start_sec": 78.8, "end_sec": 84.6}, {"id": "s4b02", "text": "1 مش موجودة، والـ frame فاضي، ننزلها.", "caption": "1 · fault", "start_sec": 84.95, "end_sec": 89.55}, {"id": "s4b03", "text": "2 مش موجودة، والـ frame فاضي، ننزلها.", "caption": "2 · fault", "start_sec": 89.9, "end_sec": 93.38}, {"id": "s4b04", "text": "3 مش موجودة، والـ frame فاضي، ننزلها.", "caption": "3 · fault", "start_sec": 93.73, "end_sec": 98.77}, {"id": "s4b05", "text": "4 مش موجودة. أبعد page في المستقبل هي 3، فنطردها.", "caption": "4 → 3", "start_sec": 99.12, "end_sec": 104.84}, {"id": "s4b06", "text": "1 موجودة، hit.", "caption": "1 · hit", "start_sec": 105.19, "end_sec": 107.95}, {"id": "s4b07", "text": "2 موجودة، hit.", "caption": "2 · hit", "start_sec": 108.3, "end_sec": 112.06}, {"id": "s4b08", "text": "5 مش موجودة. أبعد page في المستقبل هي 4، فنطردها.", "caption": "5 → 4", "start_sec": 112.41, "end_sec": 118.21}, {"id": "s4b09", "text": "1 موجودة، hit.", "caption": "1 · hit", "start_sec": 118.56, "end_sec": 122.36}, {"id": "s4b10", "text": "2 موجودة، hit.", "caption": "2 · hit", "start_sec": 122.71, "end_sec": 125.27}, {"id": "s4b11", "text": "3 مش موجودة. أبعد page في المستقبل هي 1، فنطردها.", "caption": "3 → 1", "start_sec": 125.62, "end_sec": 131.06}, {"id": "s4b12", "text": "4 مش موجودة. أبعد page في المستقبل هي 2، فنطردها.", "caption": "4 → 2", "start_sec": 131.41, "end_sec": 137.01}, {"id": "s4b13", "text": "5 موجودة، hit.", "caption": "5 · hit", "start_sec": 137.36, "end_sec": 140.0}, {"id": "s4b14", "text": "7 faults. ده أقل رقم ممكن، فبنقيس بيه أي algorithm تاني.", "caption": "7 faults", "start_sec": 140.35, "end_sec": 145.91}]}, {"id": "s5", "chapter_id": "c4", "kind": "trace", "title": "FIFO: الأقدم يطلع", "summary": "FIFO على نفس الـ string بـ 3 frames: 9 faults.", "start_sec": 146.36, "end_sec": 226.33, "beats": [{"id": "s5b01", "text": "FIFO أبسط فكرة: اللي دخل الأول يطلع الأول، من غير ما نبص على أي حاجة تانية.", "caption": "FIFO · 3 frames", "start_sec": 146.81, "end_sec": 153.05}, {"id": "s5b02", "text": "1 مش موجودة، fault، وفيه frame فاضي، ننزلها.", "caption": "1 · fault", "start_sec": 153.4, "end_sec": 158.44}, {"id": "s5b03", "text": "2 مش موجودة، fault، وفيه frame فاضي، ننزلها.", "caption": "2 · fault", "start_sec": 158.79, "end_sec": 165.47}, {"id": "s5b04", "text": "3 مش موجودة، fault، وفيه frame فاضي، ننزلها.", "caption": "3 · fault", "start_sec": 165.82, "end_sec": 171.18}, {"id": "s5b05", "text": "4 مش موجودة، fault. 1 أقدم واحد في الـ frames، فنطرده.", "caption": "4 → 1", "start_sec": 171.53, "end_sec": 177.61}, {"id": "s5b06", "text": "1 مش موجودة، fault. 2 أقدم واحد في الـ frames، فنطرده.", "caption": "1 → 2", "start_sec": 177.96, "end_sec": 185.16}, {"id": "s5b07", "text": "2 مش موجودة، fault. 3 أقدم واحد في الـ frames، فنطرده.", "caption": "2 → 3", "start_sec": 185.51, "end_sec": 192.27}, {"id": "s5b08", "text": "5 مش موجودة، fault. 4 أقدم واحد في الـ frames، فنطرده.", "caption": "5 → 4", "start_sec": 192.62, "end_sec": 198.3}, {"id": "s5b09", "text": "1 موجودة، hit، ومفيش حد بيطلع.", "caption": "1 · hit", "start_sec": 198.65, "end_sec": 201.93}, {"id": "s5b10", "text": "2 موجودة، hit، ومفيش حد بيطلع.", "caption": "2 · hit", "start_sec": 202.28, "end_sec": 205.92}, {"id": "s5b11", "text": "3 مش موجودة، fault. 1 أقدم واحد في الـ frames، فنطرده.", "caption": "3 → 1", "start_sec": 206.27, "end_sec": 212.07}, {"id": "s5b12", "text": "4 مش موجودة، fault. 2 أقدم واحد في الـ frames، فنطرده.", "caption": "4 → 2", "start_sec": 212.42, "end_sec": 218.7}, {"id": "s5b13", "text": "5 موجودة، hit، ومفيش حد بيطلع.", "caption": "5 · hit", "start_sec": 219.05, "end_sec": 222.77}, {"id": "s5b14", "text": "9 faults بـ 3 frames.", "caption": "9 faults", "start_sec": 223.12, "end_sec": 225.88}]}, {"id": "s6", "chapter_id": "c4", "kind": "trace", "title": "نفس الـ string، 4 frames", "summary": "نفس الـ string بـ 4 frames: 10 faults، يعني الأنومالي.", "start_sec": 226.33, "end_sec": 301.5, "beats": [{"id": "s6b01", "text": "نفس الـ string بالحرف، ونفس FIFO، بس دلوقتي 4 frames. المفروض faults تقل.", "caption": "FIFO · 4 frames", "start_sec": 226.78, "end_sec": 233.54}, {"id": "s6b02", "text": "1 مش موجودة، fault، ننزلها في الـ frame الفاضي.", "caption": "1 · fault", "start_sec": 233.89, "end_sec": 239.05}, {"id": "s6b03", "text": "2 مش موجودة، fault، ننزلها في الـ frame الفاضي.", "caption": "2 · fault", "start_sec": 239.4, "end_sec": 244.08}, {"id": "s6b04", "text": "3 مش موجودة، fault، ننزلها في الـ frame الفاضي.", "caption": "3 · fault", "start_sec": 244.43, "end_sec": 248.79}, {"id": "s6b05", "text": "4 مش موجودة، fault، ننزلها في الـ frame الفاضي.", "caption": "4 · fault", "start_sec": 249.14, "end_sec": 253.82}, {"id": "s6b06", "text": "1 موجودة، hit.", "caption": "1 · hit", "start_sec": 254.17, "end_sec": 256.41}, {"id": "s6b07", "text": "2 موجودة، hit.", "caption": "2 · hit", "start_sec": 256.76, "end_sec": 259.24}, {"id": "s6b08", "text": "5 مش موجودة، fault. نطرد 1 لأنه أقدم واحد.", "caption": "5 → 1", "start_sec": 259.59, "end_sec": 264.75}, {"id": "s6b09", "text": "1 مش موجودة، fault. نطرد 2 لأنه أقدم واحد.", "caption": "1 → 2", "start_sec": 265.1, "end_sec": 270.54}, {"id": "s6b10", "text": "2 مش موجودة، fault. نطرد 3 لأنه أقدم واحد.", "caption": "2 → 3", "start_sec": 270.89, "end_sec": 275.85}, {"id": "s6b11", "text": "3 مش موجودة، fault. نطرد 4 لأنه أقدم واحد.", "caption": "3 → 4", "start_sec": 276.2, "end_sec": 281.84}, {"id": "s6b12", "text": "4 مش موجودة، fault. نطرد 5 لأنه أقدم واحد.", "caption": "4 → 5", "start_sec": 282.19, "end_sec": 288.51}, {"id": "s6b13", "text": "5 مش موجودة، fault. نطرد 1 لأنه أقدم واحد.", "caption": "5 → 1", "start_sec": 288.86, "end_sec": 294.5}, {"id": "s6b14", "text": "10 faults! أكتر من الـ 3 frames. الـ memory كبرت والـ faults زادت.", "caption": "10 faults", "start_sec": 294.85, "end_sec": 301.05}]}, {"id": "s7", "chapter_id": "c4", "kind": "compare", "title": "Belady's anomaly", "summary": "Belady's anomaly في كارت واحد: 9 مقابل 10.", "start_sec": 301.5, "end_sec": 319.94, "beats": [{"id": "s7b01", "text": "اللي حصل ده اسمه Belady's anomaly: تزود الـ frames، faults تزيد.", "caption": "faults زادت", "start_sec": 301.95, "end_sec": 306.95}, {"id": "s7b02", "text": "مع FIFO بس. مش قانون في الـ memory، ده عيب في الـ algorithm نفسه.", "caption": "عيب في FIFO", "start_sec": 307.3, "end_sec": 312.3}, {"id": "s7b03", "text": "وجرب الـ optimal: 7 faults بـ 3 frames، و6 بـ 4. مفيش أنومالي خالص.", "caption": "OPT: 7 ثم 6", "start_sec": 312.65, "end_sec": 319.49}]}, {"id": "s8", "chapter_id": "c5", "kind": "trace", "title": "LRU: اللي مش مستخدم من زمان", "summary": "LRU على نفس الـ string: 10 faults، ومقارنته بـ FIFO والـ optimal.", "start_sec": 319.94, "end_sec": 402.63, "beats": [{"id": "s8b01", "text": "LRU بيبص على الماضي: نطرد الـ page اللي أطول وقت عدى من غير ما تتستخدم.", "caption": "LRU · 3 frames", "start_sec": 320.39, "end_sec": 327.47}, {"id": "s8b02", "text": "1 مش موجودة، والـ frame فاضي، ننزلها.", "caption": "1 · fault", "start_sec": 327.82, "end_sec": 331.58}, {"id": "s8b03", "text": "2 مش موجودة، والـ frame فاضي، ننزلها.", "caption": "2 · fault", "start_sec": 331.93, "end_sec": 336.81}, {"id": "s8b04", "text": "3 مش موجودة، والـ frame فاضي، ننزلها.", "caption": "3 · fault", "start_sec": 337.16, "end_sec": 341.48}, {"id": "s8b05", "text": "4 مش موجودة. 1 أطول واحدة قاعدة من غير استخدام، فنطردها.", "caption": "4 → 1", "start_sec": 341.83, "end_sec": 348.59}, {"id": "s8b06", "text": "1 مش موجودة. 2 أطول واحدة قاعدة من غير استخدام، فنطردها.", "caption": "1 → 2", "start_sec": 348.94, "end_sec": 354.9}, {"id": "s8b07", "text": "2 مش موجودة. 3 أطول واحدة قاعدة من غير استخدام، فنطردها.", "caption": "2 → 3", "start_sec": 355.25, "end_sec": 362.21}, {"id": "s8b08", "text": "5 مش موجودة. 4 أطول واحدة قاعدة من غير استخدام، فنطردها.", "caption": "5 → 4", "start_sec": 362.56, "end_sec": 368.08}, {"id": "s8b09", "text": "1 موجودة، hit.", "caption": "1 · hit", "start_sec": 368.43, "end_sec": 370.51}, {"id": "s8b10", "text": "2 موجودة، hit.", "caption": "2 · hit", "start_sec": 370.86, "end_sec": 373.46}, {"id": "s8b11", "text": "3 مش موجودة. 5 أطول واحدة قاعدة من غير استخدام، فنطردها.", "caption": "3 → 5", "start_sec": 373.81, "end_sec": 381.05}, {"id": "s8b12", "text": "4 مش موجودة. 1 أطول واحدة قاعدة من غير استخدام، فنطردها.", "caption": "4 → 1", "start_sec": 381.4, "end_sec": 387.56}, {"id": "s8b13", "text": "5 مش موجودة. 2 أطول واحدة قاعدة من غير استخدام، فنطردها.", "caption": "5 → 2", "start_sec": 387.91, "end_sec": 394.35}, {"id": "s8b14", "text": "10 faults. خد بالك: FIFO في نفس الحالة طلع 9، فالـ LRU مش دايمًا أحسن.", "caption": "10 faults", "start_sec": 394.7, "end_sec": 402.18}]}, {"id": "s9", "chapter_id": "c6", "kind": "grid", "title": "تقريب LRU بالـ hardware", "summary": "إزاي بنقرّب LRU بـ reference bit و counter بدل تسجيل الوقت.", "start_sec": 402.63, "end_sec": 434.64, "beats": [{"id": "s9b01", "text": "الـ hardware مش بيسجل وقت كل استخدام، فبيقرب LRU بطريقة أرخص.", "caption": "مش وقت، ترتيب", "start_sec": 403.08, "end_sec": 408.76}, {"id": "s9b02", "text": "كل page ليها reference bit، بتتخلي 1 أول ما الـ page تتستخدم.", "caption": "ref bit = 1", "start_sec": 409.11, "end_sec": 414.51}, {"id": "s9b03", "text": "وكل فترة: لو الـ bit بـ 0، الـ counter بيزيد واحد.", "caption": "counter++", "start_sec": 414.86, "end_sec": 419.22}, {"id": "s9b04", "text": "ولو الـ bit بـ 1، الـ counter بيترجع صفر، والـ bit يتمسح.", "caption": "counter = 0", "start_sec": 419.57, "end_sec": 424.21}, {"id": "s9b05", "text": "يعني الـ counter = عدد الفترات اللي عدت من غير استخدام.", "caption": "بعيد = مرشح للطرد", "start_sec": 424.56, "end_sec": 429.4}, {"id": "s9b06", "text": "أكبر counter = أطول page قاعدة، وده اللي نطرده.", "caption": "نطرد أكبر counter", "start_sec": 429.75, "end_sec": 434.19}]}, {"id": "s10", "chapter_id": "c7", "kind": "ring", "title": "Clock: إيد بتلف", "summary": "Clock: الـ frames في دايرة والإيد بتلف وتدي فرصة تانية.", "start_sec": 434.64, "end_sec": 477.08, "beats": [{"id": "s10b01", "text": "Clock: الـ frames مرصوصة في دايرة، وإيد بتلف عليهم واحدة واحدة.", "caption": "4 frames", "start_sec": 435.09, "end_sec": 439.61}, {"id": "s10b02", "text": "عايزين نحط page 5، والإيد واقفة على أول frame، والـ ref bit بتاعه 1.", "caption": "5 عايزة مكان", "start_sec": 439.96, "end_sec": 446.48}, {"id": "s10b03", "text": "يعني الـ page دي مستخدمة قريب، فبنديها فرصة تانية: نخلي الـ bit صفر ونسيبها.", "caption": "فرصة تانية", "start_sec": 446.83, "end_sec": 452.83}, {"id": "s10b04", "text": "نفس الحاجة مع اللي بعده، واللي بعده، واللي بعده.", "caption": "بنلف ونصفر", "start_sec": 453.18, "end_sec": 457.74}, {"id": "s10b05", "text": "لفينا لفة كاملة، وكل الـ bits بقت صفر.", "caption": "كله صفر", "start_sec": 458.09, "end_sec": 461.85}, {"id": "s10b06", "text": "أول frame بيقابلنا بـ bit صفر هو الضحية: نطرد 1 ونحط 5.", "caption": "نطرد 1", "start_sec": 462.2, "end_sec": 468.64}, {"id": "s10b07", "text": "وده second chance: بنلف ونصفر، والضحية أول واحد بيقابلنا صفر.", "caption": "second chance", "start_sec": 468.99, "end_sec": 476.63}]}, {"id": "sev", "chapter_id": "c8", "kind": "flow", "title": "الطرد في الحقيقة", "summary": null, "start_sec": 477.08, "end_sec": 527.55, "beats": [{"id": "sevb01", "text": "لحد هنا كل الطرد كان جوه الـ page fault نفسه، وده بيخلي كل fault ياخد وقت أطول.", "caption": "الطرد جوه الـ fault؟", "start_sec": 477.53, "end_sec": 483.57}, {"id": "sevb02", "text": "الحل إن النظام يحتفظ بقايمة frames فاضية جاهزة، اسمها free list.", "caption": "free list", "start_sec": 483.92, "end_sec": 490.4}, {"id": "sevb03", "text": "الـ fault بياخد frame من القايمة على طول، من غير ما يطرد أي حاجة بنفسه.", "caption": "ياخد جاهز", "start_sec": 490.75, "end_sec": 495.71}, {"id": "sevb04", "text": "ولو الـ process لمست page لسه في الـ free list، النظام بيرجعها لها. دي الـ second chance الحقيقية.", "caption": "page رجعت = second chance", "start_sec": 496.06, "end_sec": 502.82}, {"id": "sevb05", "text": "لما القايمة تنزل لحد واطي، low water mark، الـ daemon بيصحى.", "caption": "low water mark", "start_sec": 503.17, "end_sec": 508.97}, {"id": "sevb06", "text": "الـ daemon ده هو اللي بيطرد، مش الـ fault. في Linux اسمه kswapd.", "caption": "kswapd", "start_sec": 509.32, "end_sec": 514.08}, {"id": "sevb07", "text": "وبيقف لما يوصل لحد عالي، high water mark، بعد ما طرد صفحات كتير مرة واحدة.", "caption": "high water mark", "start_sec": 514.43, "end_sec": 520.79}, {"id": "sevb08", "text": "والـ reference bit بيقوله مين اتستخدم قريب ومين لأ، فالعملية كلها بره الـ critical path.", "caption": "بره الـ critical path", "start_sec": 521.14, "end_sec": 527.1}]}, {"id": "s11", "chapter_id": "c9", "kind": "recap", "title": "الخلاصة", "summary": "أربع نقط تلخص المحاضرة كلها.", "start_sec": 527.55, "end_sec": 551.76, "beats": [{"id": "s11b01", "text": "fault معناها الـ page مش في الـ memory، والقرار كله في مين يطلع.", "caption": "fault = قرار", "start_sec": 528.0, "end_sec": 533.36}, {"id": "s11b02", "text": "OPT أحسن رقم ممكن، بس محتاج يعرف المستقبل، فبنقيس بيه.", "caption": "OPT = المرجع", "start_sec": 533.71, "end_sec": 539.31}, {"id": "s11b03", "text": "FIFO بسيط، وممكن faults تزيد لما الـ frames تزيد.", "caption": "Belady's anomaly", "start_sec": 539.66, "end_sec": 544.22}, {"id": "s11b04", "text": "LRU بيقيس الماضي، والـ clock بيقربه بـ ref bit وcounter.", "caption": "LRU → clock", "start_sec": 544.57, "end_sec": 550.09}]}], "terms": [{"id": "t01", "term": "page replacement", "aliases": [], "definition": "Choosing which page to evict when a page fault occurs and no frame is free.", "definition_ar": "اختيار الـ page اللي تطلع من الـ memory لما يحصل page fault ومفيش frame فاضي.", "part_id": "s1", "at_sec": 0.55}, {"id": "t02", "term": "page fault", "aliases": [], "definition": "A reference to a page that is not in memory, so the CPU waits for it to be read from disk.", "definition_ar": "طلب page مش موجودة في الـ memory، فالـ CPU بيقف يستنى الـ disk.", "part_id": "s2", "at_sec": 23.63}, {"id": "t03", "term": "frame", "aliases": [], "definition": "A slot of physical memory that holds exactly one page.", "definition_ar": "مكان في الـ memory بيشيل page واحدة بالظبط.", "part_id": "s2", "at_sec": 18.44}, {"id": "t04", "term": "Belady's optimal", "aliases": ["optimal"], "definition": "Evict the page that will not be used for the longest time in the future; the lowest possible faults, but it needs knowledge of the future.", "definition_ar": "نطرد الـ page اللي مش هنستخدمها لأطول وقت جاي: أحسن رقم ممكن، بس محتاج يعرف المستقبل.", "part_id": "s4", "at_sec": 78.35}, {"id": "t05", "term": "FIFO", "aliases": [], "definition": "Evict the page that entered memory first, ignoring how recently it was used.", "definition_ar": "اللي دخل الأول يطلع الأول، من غير ما نبص على آخر استخدام.", "part_id": "s5", "at_sec": 146.36}, {"id": "t06", "term": "Belady's anomaly", "aliases": [], "definition": "With FIFO, adding more frames can increase the number of page faults.", "definition_ar": "في FIFO، زيادة الـ frames ممكن تزوّد عدد الـ faults.", "part_id": "s7", "at_sec": 301.5}, {"id": "t07", "term": "LRU", "aliases": [], "definition": "Evict the page that has not been used for the longest time in the past.", "definition_ar": "نطرد الـ page اللي أطول وقت عدى من غير استخدام.", "part_id": "s8", "at_sec": 319.94}, {"id": "t08", "term": "reference bit", "aliases": [], "definition": "One hardware bit per page, set to 1 when the page is used and cleared by the OS.", "definition_ar": "bit في الـ page table بيتخلي 1 أول ما الـ page تتستخدم.", "part_id": "s9", "at_sec": 409.11}, {"id": "t09", "term": "counter", "aliases": ["counter"], "definition": "Per-page counter: incremented each interval while the reference bit is 0, zeroed when it is 1; the largest counter marks the least recently used page.", "definition_ar": "عداد لكل page: بيزيد كل فترة لو الـ ref bit صفر، وبيتصفر لو 1، وأكبر رقم هو أقدم page.", "part_id": "s9", "at_sec": 414.86}, {"id": "t10", "term": "free list", "aliases": [], "definition": "A list of frames that are already empty, so a page fault can take one without evicting anything itself.", "definition_ar": "قايمة frames فاضية جاهزة، الـ fault بياخد منها على طول.", "part_id": "sev", "at_sec": 483.92}, {"id": "t11", "term": "water mark", "aliases": ["low water mark", "high water mark"], "definition": "Low and high thresholds on the free list: falling to the low mark wakes the page daemon, reaching the high mark stops it.", "definition_ar": "حدين على الـ free list: تحت الـ low الـ daemon بيصحى، وفوق الـ high بيقف.", "part_id": "sev", "at_sec": 503.17}, {"id": "t12", "term": "page daemon", "aliases": ["kswapd", "daemon"], "definition": "A background process that evicts pages in batches when the free list runs low, so eviction happens off the critical path of a fault.", "definition_ar": "process في الخلفية بيطرد صفحات كتير مرة واحدة، وده اللي بيخلي الطرد بره الـ fault.", "part_id": "sev", "at_sec": 503.17}, {"id": "t13", "term": "clock algorithm", "aliases": ["clock", "second chance"], "definition": "Frames arranged in a circle with a hand: a page with reference bit 1 is cleared and skipped, a page with 0 is evicted.", "definition_ar": "الـ frames في دايرة وإيد بتلف: bit = 1 تتصفر وتتخطى، bit = 0 تطلع.", "part_id": "s10", "at_sec": 434.64}], "questions": [{"id": "q01", "question": "ليه محتاجين page replacement algorithm أصلاً؟", "answer": "لأن الـ physical memory فيها frames أقل من الـ pages اللي الـ process ممكن تستخدمها. لما يحصل page fault ومفيش frame فاضي، لازم page تطلع عشان الجديدة تدخل. الـ algorithm هو اللي بيقرر مين الضحية، والاختيار ده هو اللي بيحدد عدد الـ faults وأداء البرنامج.", "reason": "المحاضرة بتفتح بالسؤال ده، وهو أول سؤال بيتسأل في أي امتحان page replacement.", "part_ids": ["s1", "s2"], "at_sec": 0.55, "kind": "explain", "difficulty": "easy"}, {"id": "q02", "question": "إيه Belady's optimal، وليه مش بنستخدمه؟", "answer": "بنطرد الـ page اللي مش هنستخدمها لأطول وقت في المستقبل، فبيدي أقل عدد faults ممكن. بس محتاج يعرف الـ reference string اللي جاي، والـ OS مش قادر يعرف المستقبل، فبيتستخدم كمرجع نقيس بيه أي algorithm تاني.", "reason": "المحاضرة بتسميه الـ yardstick وبتدي سبب واضح إنه مش قابل للتنفيذ، فشكل السؤال ثابت.", "part_ids": ["s4"], "at_sec": 78.35, "kind": "explain", "difficulty": "easy"}, {"id": "q03", "question": "اذكر Belady's anomaly بالمثال.", "answer": "في FIFO، زيادة عدد الـ frames ممكن تزوّد عدد الـ page faults. بالـ reference string 1,2,3,4,1,2,5,1,2,3,4,5 الـ FIFO بيدي 9 faults بـ 3 frames و10 faults بـ 4 frames.", "reason": "أنومالي مشهور بتعريف سطر واحد ومثال بيتعد، وده الشكل اللي بيتسأل بيه.", "part_ids": ["s5", "s6", "s7"], "at_sec": 146.36, "kind": "trace", "difficulty": "medium"}, {"id": "q04", "question": "إزاي بنقرّب LRU في الـ hardware، والـ counter معناه إيه؟", "answer": "بـ reference bit في الـ page table. كل page ليها counter: كل فترة لو الـ ref bit بـ 0 الـ counter بيزيد واحد، ولو بـ 1 الـ counter بيترجع صفر والـ bit يتمسح. فالـ counter = عدد الفترات اللي عدت من غير استخدام، وأكبر counter هو أقدم page.", "reason": "بيختبر فهم التقريب مش حفظ تعريف LRU، وده اللي بيفرق في الامتحان.", "part_ids": ["s9"], "at_sec": 402.63, "kind": "explain", "difficulty": "medium"}, {"id": "q05", "question": "اشرح clock algorithm.", "answer": "الـ frames بتبقى مرصوصة في دايرة وإيد بتلف عليهم. لو الـ ref bit بـ 1، بنخليها 0 ونسيب الـ page ونكمل؛ ولو بـ 0، الـ page دي هي الضحية. هو تقريب رخيص لـ LRU، ودقته بتقل لما الـ memory تكبر.", "reason": "algorithm باسمه وخطوات، وبيتسأل عليه عادة مع عيوبه.", "part_ids": ["s10"], "at_sec": 434.64, "kind": "explain", "difficulty": "medium"}, {"id": "q06", "question": "إيه second chance وإيه المشكلة اللي بيحلها؟", "answer": "الـ pages بتتحفظ في free list بدل ما تتطرد على طول. لو الـ process لمست page لسه في الـ free list، بترجع لها تاني، فبتاخد فرصة تانية من غير ما نطرد page لسه مستخدمة. ده بيصحح جزء من أخطاء التقريب بتكلفة صغيرة.", "reason": "بيتبني على مسار الطرد في الحقيقة، وبيتسأل معاه عادة.", "part_ids": ["sev"], "at_sec": 477.08, "kind": "explain", "difficulty": "hard"}, {"id": "q07", "question": "ليه الـ OS بيطرد الـ pages بره الـ critical path بتاع الـ page fault؟", "answer": "لو الطرد حصل جوه الـ fault، كل fault بيبقى أبطأ. عشان كده الـ OS بيحتفظ بـ free list، والـ page daemon (kswapd في Linux) بيعبيها في الخلفية: بيصحى لما الـ free list تنزل تحت low water mark، ويقف عند high water mark، فبيطرد صفحات كتير مرة واحدة والتكلفة بتتوزع.", "reason": "سؤال تصميم أنظمة من سلايد الـ eviction in practice، وبيفرق بين اللي حافظ واللي فاهم.", "part_ids": ["sev"], "at_sec": 477.08, "kind": "explain", "difficulty": "hard"}]}, {"schema_version": "1.0", "meta": {"id": "lec_97dff309f479_full", "group_id": "lec_97dff309f479", "level": "full", "level_label_ar": "شرح كامل", "title": "Trees", "subject": "Data Structures", "source": "Authored for Data Structures (no source deck)", "lang": "ar-EG", "duration_sec": 530.5, "thumbnail_sec": 22.43, "video": "trees-real.mp4", "generated_by": "lecture2video pipeline", "poster": "trees-real.jpg"}, "chapters": [{"id": "c1", "title": "ليه الـ tree", "start_sec": 0.55, "end_sec": 63.99, "part_ids": ["t1", "t2"]}, {"id": "c2", "title": "المصطلحات", "start_sec": 63.99, "end_sec": 128.64, "part_ids": ["t3"]}, {"id": "c3", "title": "يعني إيه binary tree", "start_sec": 128.64, "end_sec": 162.1, "part_ids": ["t4"]}, {"id": "c4", "title": "إزاي تلف الـ tree: traversal", "start_sec": 162.1, "end_sec": 351.15, "part_ids": ["t5", "t6", "t7", "t8"]}, {"id": "c5", "title": "ليه inorder مرتب", "start_sec": 351.15, "end_sec": 385.2, "part_ids": ["t9"]}, {"id": "c6", "title": "البحث في الـ tree", "start_sec": 385.2, "end_sec": 434.2, "part_ids": ["t10"]}, {"id": "c7", "title": "الـ tree المايلة", "start_sec": 434.2, "end_sec": 489.75, "part_ids": ["t11"]}, {"id": "c8", "title": "الخلاصة", "start_sec": 489.75, "end_sec": 530.5, "part_ids": ["t12"]}], "parts": [{"id": "t1", "chapter_id": "c1", "kind": "title", "title": "Trees", "summary": null, "start_sec": 0.55, "end_sec": 20.43, "beats": [{"id": "t1b01", "text": "خد عندك سؤال قبل أي حاجة: عندك مليون رقم، وعايز تدوّر على واحد فيهم. هتعمل إيه؟", "caption": "مليون رقم", "start_sec": 1.0, "end_sec": 7.92}, {"id": "t1b02", "text": "الـ list بتخليك تمشي عليهم واحد واحد. وده مش بطيء وبس، ده مش هينفع أصلاً.", "caption": "list: واحد واحد", "start_sec": 8.27, "end_sec": 13.23}, {"id": "t1b03", "text": "الـ tree بتخليك تستبعد نص الباقي في كل خطوة. النهاردة هنفهم إزاي، وبأي تمن.", "caption": "tree: نص كل خطوة", "start_sec": 13.58, "end_sec": 19.98}]}, {"id": "t2", "chapter_id": "c1", "kind": "concept", "title": "ليه الـ list مش كفاية", "summary": null, "start_sec": 20.43, "end_sec": 63.99, "beats": [{"id": "t2b01", "text": "تخيل مكتبة فيها مليون كتاب، كلهم على رف واحد. عايز كتاب معين، تبدأ من أول واحد؟", "caption": "رف واحد", "start_sec": 20.88, "end_sec": 27.92}, {"id": "t2b02", "text": "الـ array سريع لو انت عارف المكان. بس انت مش عارف المكان، انت بتدوّر على قيمة.", "caption": "index سريع، search بطيء", "start_sec": 28.27, "end_sec": 33.95}, {"id": "t2b03", "text": "فبتعدي على الكل. مليون مقارنة في أسوأ حالة، ومتوسط نص مليون.", "caption": "O(n)", "start_sec": 34.3, "end_sec": 39.9}, {"id": "t2b04", "text": "فالسؤال اللي بيفرق: إيه اللي يخليني أستبعد نص البيانات في خطوة واحدة؟", "caption": "إزاي تستبعد نص؟", "start_sec": 40.25, "end_sec": 44.61}, {"id": "t2b05", "text": "محتاج ترتيب. مش ترتيب في الـ memory، ترتيب في القرار: كل خطوة تقولك تروح فين.", "caption": "ترتيب في القرار", "start_sec": 44.96, "end_sec": 51.08}, {"id": "t2b06", "text": "ده بالظبط اللي الـ tree بتعمله: كل node بتقسّم الباقي لفرعين، فبتشيل نصهم من دماغك.", "caption": "node بتقسّم", "start_sec": 51.43, "end_sec": 57.19}, {"id": "t2b07", "text": "فالـ tree مش رسمة حلوة في الكتاب. الـ tree قرار، وكل قرار بيقصّر الطريق.", "caption": "الـ tree قرار", "start_sec": 57.54, "end_sec": 63.54}]}, {"id": "t3", "chapter_id": "c2", "kind": "tree", "title": "المصطلحات على tree واحدة", "summary": null, "start_sec": 63.99, "end_sec": 128.64, "beats": [{"id": "t3b01", "text": "الـ tree دي كلها nodes. كل دايرة فيها قيمة، والخطوط اللي بينهم هي اللي بتعمل الشكل.", "caption": "nodes و edges", "start_sec": 64.44, "end_sec": 70.0}, {"id": "t3b02", "text": "اللي فوق خالص، اللي مفيش حاجة فوقه، ده الـ root node. الـ root node عندها 8.", "caption": "root = 8", "start_sec": 70.35, "end_sec": 76.15}, {"id": "t3b03", "text": "أي node موصولة تحتها مباشرة دي child، واللي فوقها parent. 3 و10 children للـ 8.", "caption": "child و parent", "start_sec": 76.5, "end_sec": 83.58}, {"id": "t3b04", "text": "و3 نفسها عندها children: 1 و6.", "caption": "3 → 1 و 6", "start_sec": 83.93, "end_sec": 86.69}, {"id": "t3b05", "text": "الـ node اللي ملهاش children خالص اسمها leaf. عندنا 1 و4 و7 و13.", "caption": "leaf = 1, 4, 7, 13", "start_sec": 87.04, "end_sec": 93.6}, {"id": "t3b06", "text": "الـ depth بتحسب الخطوات من الـ root: 8 عندها depth صفر، 3 عندها واحد، 4 عندها تلاتة.", "caption": "depth", "start_sec": 93.95, "end_sec": 101.23}, {"id": "t3b07", "text": "والـ height بتاعة الـ tree = أطول مسار من الـ root لـ leaf. هنا تلاتة.", "caption": "height بتاعة الـ tree", "start_sec": 101.58, "end_sec": 107.38}, {"id": "t3b08", "text": "خلي بالك من الفرق: الـ depth بتاعة node معينة، والـ height بتاعة الـ tree كلها.", "caption": "depth ≠ height", "start_sec": 107.73, "end_sec": 113.85}, {"id": "t3b09", "text": "والـ subtree: أي node مع كل اللي تحتها تعتبر tree صغيرة جوه الـ tree. الـ 6 مع 4 و7 دي subtree.", "caption": "subtree", "start_sec": 114.2, "end_sec": 122.56}, {"id": "t3b10", "text": "المصطلحات دي هنتكلم بيها من دلوقتي. لو واحدة مش واضحة، ارجع للـ tree دي.", "caption": "ارجع للـ tree", "start_sec": 122.91, "end_sec": 128.19}]}, {"id": "t4", "chapter_id": "c3", "kind": "concept", "title": "binary tree", "summary": null, "start_sec": 128.64, "end_sec": 162.1, "beats": [{"id": "t4b01", "text": "الـ binary tree معناها إن كل node ليها childين بالكتير، مش أكتر.", "caption": "childين بالكتير", "start_sec": 129.09, "end_sec": 133.37}, {"id": "t4b02", "text": "ليه اتنين بالظبط؟ مش رقم سحري. لأنه بيخليك تاخد قرار واحد واضح: يمين ولا شمال.", "caption": "قرار واحد", "start_sec": 133.72, "end_sec": 142.16}, {"id": "t4b03", "text": "لو كانوا تلاتة، كل خطوة بقت تلات احتمالات، ومفيش قرار واحد تقدر تبنى عليه بحث.", "caption": "تلاتة لخبطة", "start_sec": 142.51, "end_sec": 148.59}, {"id": "t4b04", "text": "ومهم: binary tree مش معناها إنها مرتبة. كل node ليها childين بالكتير، وخلاص.", "caption": "مش معناها مرتبة", "start_sec": 148.94, "end_sec": 156.34}, {"id": "t4b05", "text": "الترتيب ده حاجة تانية خالص، وهو اللي بيعمل search tree. هيجي كمان شوية.", "caption": "search tree بعدين", "start_sec": 156.69, "end_sec": 161.65}]}, {"id": "t5", "chapter_id": "c4", "kind": "tree", "title": "الـ tree اللي هنمشي عليها", "summary": null, "start_sec": 162.1, "end_sec": 187.49, "beats": [{"id": "t5b01", "text": "هنشتغل على الـ tree دي. سبع nodes، وكل حاجة شمال node أصغر منها، وكل حاجة يمين أكبر.", "caption": "سبع nodes", "start_sec": 162.55, "end_sec": 169.39}, {"id": "t5b02", "text": "عايزين نزور كل node مرة واحدة بالظبط، ولا مرة زيادة. والـ traversal هو ترتيب الزيارة، وده اللي بيفرق.", "caption": "الـ traversal هو الترتيب", "start_sec": 169.74, "end_sec": 177.18}, {"id": "t5b03", "text": "فيه تلات ترتيبات مشهورة، وكلهم على نفس الـ tree. هنمشي التلاتة ورا بعض.", "caption": "تلات ترتيبات", "start_sec": 177.53, "end_sec": 183.13}, {"id": "t5b04", "text": "خلي عينك على الأرقام اللي بتطلع تحت، مش على الـ tree بس.", "caption": "تابع الأرقام", "start_sec": 183.48, "end_sec": 187.04}]}, {"id": "t6", "chapter_id": "c4", "kind": "tree", "title": "preorder: الـ root الأول", "summary": null, "start_sec": 187.49, "end_sec": 247.6, "beats": [{"id": "t6b01", "text": "الأول pre-order. القاعدة: الـ node نفسها، بعدين الشمال، بعدين اليمين.", "caption": "node, left, right", "start_sec": 187.94, "end_sec": 194.58}, {"id": "t6b02", "text": "نبدأ من 50، نسجلها على طول. أول رقم: 50.", "caption": "50", "start_sec": 194.93, "end_sec": 200.33}, {"id": "t6b03", "text": "بعدين الشمال: 30، نسجلها.", "caption": "30", "start_sec": 200.68, "end_sec": 205.04}, {"id": "t6b04", "text": "شمال تاني: 20، مفيش children، نسجلها ونرجع.", "caption": "20", "start_sec": 205.39, "end_sec": 211.63}, {"id": "t6b05", "text": "نرجع لـ 30 ونروح يمين: 40، نسجلها.", "caption": "40", "start_sec": 211.98, "end_sec": 217.7}, {"id": "t6b06", "text": "خلص شمال 50. نروح يمين: 70، بعدين شمالها 60، بعدين يمينها 80.", "caption": "70, 60, 80", "start_sec": 218.05, "end_sec": 227.17}, {"id": "t6b07", "text": "الترتيب كامل: 50، 30، 20، 40، 70، 60، 80. جت 50 الأول، يعني الـ root، وده معنى pre-order.", "caption": "50, 30, 20, 40, 70, 60, 80", "start_sec": 227.52, "end_sec": 239.28}, {"id": "t6b08", "text": "فين ينفع؟ لما تحب تنسخ الـ tree بنفس شكلها: تبدأ من الـ root وتعيد بناءها زي ما هي.", "caption": "نسخ الـ tree", "start_sec": 239.63, "end_sec": 247.15}]}, {"id": "t7", "chapter_id": "c4", "kind": "tree", "title": "inorder: من الأصغر للأكبر", "summary": null, "start_sec": 247.6, "end_sec": 301.59, "beats": [{"id": "t7b01", "text": "التاني in-order. بيقرا الـ tree من الأصغر للأكبر: الشمال، بعدين الـ node، بعدين اليمين.", "caption": "left, node, right", "start_sec": 248.05, "end_sec": 256.01}, {"id": "t7b02", "text": "من 50 مانسجلهاش. ننزل شمال لـ 30، مانسجلهاش. ننزل شمال لـ 20.", "caption": "انزل لآخر الشمال", "start_sec": 256.36, "end_sec": 262.52}, {"id": "t7b03", "text": "20 ملهاش شمال، فنسجلها. أول رقم: 20.", "caption": "20", "start_sec": 262.87, "end_sec": 267.71}, {"id": "t7b04", "text": "نرجع لـ 30، دلوقتي نسجلها. بعدين يمينها 40، نسجلها.", "caption": "30, 40", "start_sec": 268.06, "end_sec": 274.62}, {"id": "t7b05", "text": "دلوقتي بس نسجل 50.", "caption": "50", "start_sec": 274.97, "end_sec": 277.33}, {"id": "t7b06", "text": "بعدين يمين: 70. ننزل شمالها لـ 60، نسجلها، بعدين 70، بعدين 80.", "caption": "60, 70, 80", "start_sec": 277.68, "end_sec": 286.68}, {"id": "t7b07", "text": "الترتيب كامل: 20، 30، 40، 50، 60، 70، 80.", "caption": "20, 30, 40, 50, 60, 70, 80", "start_sec": 287.03, "end_sec": 294.59}, {"id": "t7b08", "text": "بص على الأرقام دي تاني. طالعة مرتبة. مش صدفة، وهنقول ليه حالاً.", "caption": "مرتبة!؟", "start_sec": 294.94, "end_sec": 301.14}]}, {"id": "t8", "chapter_id": "c4", "kind": "tree", "title": "postorder: الـ root الآخر", "summary": null, "start_sec": 301.59, "end_sec": 351.15, "beats": [{"id": "t8b01", "text": "التالت postorder: الشمال، اليمين، وبعدين الـ node نفسها. الـ node آخر حاجة.", "caption": "left, right, node", "start_sec": 302.04, "end_sec": 308.56}, {"id": "t8b02", "text": "ننزل لآخر الشمال: 20، نسجلها. ملهاش يمين، نرجع لـ 30.", "caption": "20", "start_sec": 308.91, "end_sec": 315.35}, {"id": "t8b03", "text": "30 ليها يمين 40، نسجلها الأول، وبعدين نسجل 30.", "caption": "40, 30", "start_sec": 315.7, "end_sec": 321.46}, {"id": "t8b04", "text": "نفس الحكاية على اليمين: 60، بعدين 80، بعدين 70.", "caption": "60, 80, 70", "start_sec": 321.81, "end_sec": 327.37}, {"id": "t8b05", "text": "وأخيرًا 50. الـ root، آخر واحدة تطلع، الـ root عندها 50.", "caption": "50 آخر واحد", "start_sec": 327.72, "end_sec": 333.52}, {"id": "t8b06", "text": "الترتيب كامل: 20، 40، 30، 60، 80، 70، 50.", "caption": "20, 40, 30, 60, 80, 70, 50", "start_sec": 333.87, "end_sec": 343.83}, {"id": "t8b07", "text": "وده اللي تستخدمه لما تمسح node: تخلص الـ children الأول، بعدين الـ parent، وإلا الـ tree بتتكسر.", "caption": "الحذف", "start_sec": 344.18, "end_sec": 350.7}]}, {"id": "t9", "chapter_id": "c5", "kind": "concept", "title": "ليه inorder بيطلع مرتب؟", "summary": null, "start_sec": 351.15, "end_sec": 385.2, "beats": [{"id": "t9b01", "text": "تعالى نفسر اللي شوفناه، لأن ده أشهر سؤال في الامتحان.", "caption": "ليه مرتب؟", "start_sec": 351.6, "end_sec": 355.28}, {"id": "t9b02", "text": "في search tree، كل حاجة شمال node أصغر منها، وكل حاجة يمين أكبر.", "caption": "شمال أصغر، يمين أكبر", "start_sec": 355.63, "end_sec": 360.55}, {"id": "t9b03", "text": "وinorder بيمشي بالظبط كده: كل الشمال، بعدين الـ node، بعدين كل اليمين.", "caption": "نفس الترتيب", "start_sec": 360.9, "end_sec": 367.14}, {"id": "t9b04", "text": "يعني هو بيمشي على نفس القانون اللي الـ tree اتبنت بيه. مش بيجتهد، بيتبع.", "caption": "بيتبع القانون", "start_sec": 367.49, "end_sec": 373.97}, {"id": "t9b05", "text": "لو الترتيب طالع تصاعدي، يبقى الـ tree سليمة. ولو مش مرتب، يبقى فيه غلطة في البناء.", "caption": "مش مرتب يبقى غلطة", "start_sec": 374.32, "end_sec": 379.64}, {"id": "t9b06", "text": "فده استخدام inorder الحقيقي: ترتيب، وكشف غلطة في الـ tree في نفس الوقت.", "caption": "ترتيب + كشف غلط", "start_sec": 379.99, "end_sec": 384.75}]}, {"id": "t10", "chapter_id": "c6", "kind": "tree", "title": "البحث في search tree", "summary": null, "start_sec": 385.2, "end_sec": 434.2, "beats": [{"id": "t10b01", "text": "بندوّر على 40. 40 أصغر من الـ root، والـ root عندها 50، يبقى شمال. شيلنا نص الـ tree من غير ما نبص عليه.", "caption": "40 < 50 → شمال", "start_sec": 385.65, "end_sec": 393.65}, {"id": "t10b02", "text": "عند 30: 40 أكبر، يبقى يمين.", "caption": "40 > 30 → يمين", "start_sec": 394.0, "end_sec": 396.88}, {"id": "t10b03", "text": "عند 40: لقيناها. تلات مقارنات.", "caption": "لقيناها · 3", "start_sec": 397.23, "end_sec": 399.99}, {"id": "t10b04", "text": "وندوّر على 65. أكبر من 50، يمين. عند 70 أصغر، شمال. عند 60 أكبر، يمين... مفيش.", "caption": "65 مش موجودة", "start_sec": 400.34, "end_sec": 412.5}, {"id": "t10b05", "text": "تلات مقارنات ووصلنا لـ null. يعني مش موجودة، من غير ما نعدي على الـ tree كلها.", "caption": "null يعني مش موجودة", "start_sec": 412.85, "end_sec": 418.65}, {"id": "t10b06", "text": "كل خطوة بتنصّف الباقي، فالشغل بيبقى log. في tree سبع nodes، ده تلات خطوات بالكتير.", "caption": "log n", "start_sec": 419.0, "end_sec": 426.12}, {"id": "t10b07", "text": "تلات خطوات مقابل سبع لو مشيت على الكل. وكل ما الـ tree تكبر، الفرق ده بيكبر معاها.", "caption": "الفرق بيكبر", "start_sec": 426.47, "end_sec": 433.75}]}, {"id": "t11", "chapter_id": "c7", "kind": "tree", "title": "لما الـ tree تبقى مايلة", "summary": null, "start_sec": 434.2, "end_sec": 489.75, "beats": [{"id": "t11b01", "text": "بس فيه شرط مخفي في كل اللي فات: الـ tree تكون قصيرة.", "caption": "شرط مخفي", "start_sec": 434.65, "end_sec": 440.05}, {"id": "t11b02", "text": "إيه اللي يحصل لو دخلت الأرقام مرتبة؟ 10، 20، 30، 40، 50، 60، 70.", "caption": "دخلت مرتبة", "start_sec": 440.4, "end_sec": 447.64}, {"id": "t11b03", "text": "كل رقم جديد أكبر من اللي قبله، فبيروح يمين على طول. النتيجة خط مايل، مش tree.", "caption": "خط مايل", "start_sec": 447.99, "end_sec": 453.95}, {"id": "t11b04", "text": "ده اسمه degenerate tree. شكله tree، لكن سلوكه list بالحرف.", "caption": "degenerate tree", "start_sec": 454.3, "end_sec": 459.46}, {"id": "t11b05", "text": "ندوّر على 70؟ سبع مقارنات. وفي balanced tree، تلاتة.", "caption": "7 مقابل 3", "start_sec": 459.81, "end_sec": 465.81}, {"id": "t11b06", "text": "يعني البحث بقى O(n) بدل O(log n). الـ tree بقت unbalanced، ونفس الكود، أداء مختلف تماماً.", "caption": "O(n) بدل O(log n)", "start_sec": 466.16, "end_sec": 475.2}, {"id": "t11b07", "text": "والحل مش في البحث، الحل في إزاي تبني الـ tree وتحافظ على توازنها. وده موضوع محاضرة تانية.", "caption": "التوازن محاضرة تانية", "start_sec": 475.55, "end_sec": 482.67}, {"id": "t11b08", "text": "فالدرس: الـ tree بتسرّع لما تكون قصيرة، والـ height بتاعها مش مضمون من نفسها.", "caption": "الطول مش مضمون", "start_sec": 483.02, "end_sec": 489.3}]}, {"id": "t12", "chapter_id": "c8", "kind": "recap", "title": "الخلاصة", "summary": null, "start_sec": 489.75, "end_sec": 530.5, "beats": [{"id": "t12b01", "text": "نلخص. الـ tree قرار: كل خطوة تستبعد نص الباقي، وده اللي الـ list مش بتعمله.", "caption": "الـ tree قرار", "start_sec": 490.2, "end_sec": 497.56}, {"id": "t12b02", "text": "root فوق، leaf ملهاش children، الـ depth من الـ root، والـ height أطول مسار.", "caption": "المصطلحات", "start_sec": 497.91, "end_sec": 506.07}, {"id": "t12b03", "text": "binary معناها childين بالكتير. وsearch tree معناها شمال أصغر ويمين أكبر.", "caption": "binary و search tree", "start_sec": 506.42, "end_sec": 513.86}, {"id": "t12b04", "text": "pre-order: الـ root الأول. in-order: في النص، وبيطلع مرتب. post-order: الـ root الآخر.", "caption": "التلات ترتيبات", "start_sec": 514.21, "end_sec": 521.65}, {"id": "t12b05", "text": "والأداء مربوط بطول الـ tree مش بشكلها. tree مايلة بتبقى list، ولو الكود زي ما هو.", "caption": "الطول هو كل حاجة", "start_sec": 522.0, "end_sec": 528.84}]}], "terms": [{"id": "t01", "term": "tree", "aliases": [], "definition": "A set of nodes connected by edges, with one root and no cycles.", "definition_ar": "مجموعة nodes موصولة بـ edges، ليها root واحد ومفيش فيها دايرة مقفولة.", "part_id": "t1", "at_sec": 0.55}, {"id": "t02", "term": "node", "aliases": [], "definition": "One element of the tree: a value plus links to its children.", "definition_ar": "العنصر الواحد في الـ tree: قيمة، ومعاها وصلات لـ children بتوعها.", "part_id": "t2", "at_sec": 51.43}, {"id": "t03", "term": "root", "aliases": [], "definition": "The single node with no parent; the tree is entered from it.", "definition_ar": "الـ node الوحيدة اللي ملهاش parent، والدخول للـ tree بيبقى منها.", "part_id": "t3", "at_sec": 70.35}, {"id": "t04", "term": "leaf", "aliases": [], "definition": "A node with no children.", "definition_ar": "node ملهاش children خالص.", "part_id": "t3", "at_sec": 87.04}, {"id": "t05", "term": "parent", "aliases": [], "definition": "The node directly above another node, connected by one edge.", "definition_ar": "الـ node اللي فوق node تانية مباشرة، موصولة بيها بـ edge واحد.", "part_id": "t3", "at_sec": 76.5}, {"id": "t06", "term": "child", "aliases": [], "definition": "A node directly below another node, connected by one edge.", "definition_ar": "الـ node اللي تحت node تانية مباشرة، موصولة بيها بـ edge واحد.", "part_id": "t3", "at_sec": 76.5}, {"id": "t07", "term": "subtree", "aliases": [], "definition": "Any node together with all of its descendants.", "definition_ar": "أي node مع كل اللي تحتها، بتتعامل كtree صغيرة جوه الـ tree.", "part_id": "t3", "at_sec": 114.2}, {"id": "t08", "term": "binary tree", "aliases": [], "definition": "A tree where every node has at most two children.", "definition_ar": "tree كل node فيها childين بالكتير.", "part_id": "t4", "at_sec": 128.64}, {"id": "t09", "term": "traversal", "aliases": [], "definition": "A defined order for visiting every node exactly once.", "definition_ar": "ترتيب محدد لزيارة كل node مرة واحدة بالظبط.", "part_id": "t5", "at_sec": 169.74}, {"id": "t10", "term": "preorder", "aliases": [], "definition": "Visit the node, then its left subtree, then its right subtree.", "definition_ar": "الـ node الأول، بعدين الشمال، بعدين اليمين.", "part_id": "t6", "at_sec": 187.49}, {"id": "t11", "term": "inorder", "aliases": [], "definition": "Visit the left subtree, then the node, then the right subtree; on a search tree it comes out sorted.", "definition_ar": "الشمال، بعدين الـ node، بعدين اليمين؛ وفي search tree بيطلع مرتب.", "part_id": "t7", "at_sec": 247.6}, {"id": "t12", "term": "postorder", "aliases": [], "definition": "Visit the left subtree, then the right subtree, then the node.", "definition_ar": "الشمال، بعدين اليمين، بعدين الـ node نفسها.", "part_id": "t8", "at_sec": 301.59}, {"id": "t13", "term": "search tree", "aliases": [], "definition": "A binary tree where everything in the left subtree is smaller and everything in the right subtree is larger.", "definition_ar": "binary tree كل اللي في الشمال أصغر، وكل اللي في اليمين أكبر.", "part_id": "t4", "at_sec": 156.69}, {"id": "t14", "term": "depth", "aliases": [], "definition": "The number of edges from the root down to a node.", "definition_ar": "عدد الـ edges من الـ root لحد الـ node.", "part_id": "t3", "at_sec": 93.95}, {"id": "t15", "term": "height", "aliases": [], "definition": "The length of the longest path from the root to a leaf.", "definition_ar": "أطول مسار من الـ root لـ leaf.", "part_id": "t3", "at_sec": 101.58}, {"id": "t16", "term": "balanced", "aliases": [], "definition": "A tree whose height stays close to log of the number of nodes.", "definition_ar": "tree طولها قريب من log عدد الـ nodes.", "part_id": "t11", "at_sec": 459.81}, {"id": "t17", "term": "unbalanced", "aliases": [], "definition": "A tree whose height has grown towards the number of nodes, so search degrades to a list.", "definition_ar": "tree طولها قرب من عدد الـ nodes، فالبحث بيرجع زي الـ list.", "part_id": "t11", "at_sec": 466.16}], "questions": [{"id": "q01", "question": "ليه محتاجين tree أصلاً، والـ array مش كفاية؟", "answer": "الـ array سريع لو انت عارف المكان، لكن لو بتدوّر على قيمة لازم تعدي على العناصر. الـ tree بتحوّل البحث لقرارات: كل node بتقولك تروح يمين ولا شمال، فبتستبعد نص الباقي كل خطوة، والبحث بيبقى O(log n) في الـ tree المتوازنة.", "reason": "أول سؤال بيفتح المحاضرة، وبيتسأل كسؤال مقارنة بين تراكيب البيانات.", "part_ids": ["t1", "t2"], "at_sec": 0.55, "kind": "explain", "difficulty": "easy"}, {"id": "q02", "question": "عرّف root و leaf و height و depth.", "answer": "root هي الـ node الوحيدة اللي ملهاش parent. leaf هي node ملهاش children. depth بتاعة node هي عدد الـ edges من الـ root ليها. height بتاعة الـ tree هي أطول مسار من الـ root لأي leaf.", "reason": "تعريفات بتتسأل في أول سؤال في الامتحان، والخلط بين depth و height شائع.", "part_ids": ["t3"], "at_sec": 63.99, "kind": "explain", "difficulty": "easy"}, {"id": "q03", "question": "اكتب preorder و inorder و postorder للـ tree اللي فيها 50 root و30 و70 و20 و40 و60 و80.", "answer": "preorder: 50, 30, 20, 40, 70, 60, 80. inorder: 20, 30, 40, 50, 60, 70, 80. postorder: 20, 40, 30, 60, 80, 70, 50.", "reason": "سؤال تمشية كلاسيكي، وبيتقاس بيه إنك فاهم مش حافظ.", "part_ids": ["t6", "t7", "t8"], "at_sec": 187.49, "kind": "trace", "difficulty": "medium"}, {"id": "q04", "question": "ليه inorder على search tree بيطلع مرتب؟", "answer": "لأن inorder بيمشي على نفس قانون بناء الـ tree: كل الشمال (الأصغر)، بعدين الـ node، بعدين كل اليمين (الأكبر). فلو الـ tree سليمة، الترتيب لازم يطلع تصاعدي، ولو مش طالع مرتب يبقى فيه غلطة في البناء.", "reason": "سؤال السبب مش الحفظ، وبيوصل مباشرة لاستخدام inorder في الترتيب.", "part_ids": ["t9"], "at_sec": 351.15, "kind": "explain", "difficulty": "medium"}, {"id": "q05", "question": "اشرح البحث في search tree، واذكر عدد المقارنات للبحث عن 40.", "answer": "نقارن بالـ root: 40 أصغر من 50 فنروح شمال، عند 30 نلاقي 40 أكبر فنروح يمين، عند 40 نلاقيها. تلات مقارنات، وكل مقارنة استبعدت نص الـ tree الباقية.", "reason": "بيختبر التتبع خطوة بخطوة، وده اللي بيفرق في الامتحان.", "part_ids": ["t10"], "at_sec": 385.2, "kind": "trace", "difficulty": "medium"}, {"id": "q06", "question": "إيه اللي يحصل للأداء لو الـ tree بقت unbalanced؟", "answer": "لو الأرقام دخلت مرتبة، كل node جديدة بتروح يمين، فالـ tree تبقى خط مايل (degenerate tree). البحث بيبقى O(n) بدل O(log n)، لأن كل خطوة بتشيل node واحدة مش نص الباقي. نفس الكود، أداء مختلف تماماً.", "reason": "سؤال تصميم بيفصل اللي فاهم من اللي حافظ، وبيوصل لمحاضرة التوازن.", "part_ids": ["t11"], "at_sec": 434.2, "kind": "explain", "difficulty": "hard"}, {"id": "q07", "question": "امتى تستخدم postorder بدل preorder؟", "answer": "postorder بيعالج الـ children قبل الأب، فبيستخدم في الحذف وتحرير الـ memory وحساب أي قيمة بتتعتمد على subtree كامل. preorder بيبدأ بالأب، فبيستخدم في النسخ وإعادة بناء الـ tree.", "reason": "سؤال استخدام عملي، وبيتسأل مع الحذف في search tree.", "part_ids": ["t6", "t8"], "at_sec": 187.49, "kind": "explain", "difficulty": "medium"}]}];
window.__POSTERS = {"pagerank-720.mp4": "poster-pagerank-720.jpg"};
/* بيانات التطبيق — النسخة الأولى: محاضرة OS حقيقية بالفيديو، والباقي عيّنات */

/* Lectures are not shipped in this file any more - they come from lectures/*.json
   (inlined as window.__LECTURES at build, or fetched from lectures.json at runtime). */

const SEED = {
  subjects: [
    { id: "os", name: "Operating Systems", ar: "نظم التشغيل", code: "CSE 214" }
  ],
  lectures: []
};

const GEN_STEPS = [
  "بنقرا المحاضرة ونطلع النقط",
  "بنرتّب الأفكار في تسلسل",
  "بنكتب السكريبت بالمصري",
  "بنسجل الصوت",
  "بنعمل الـ animation والـ Gantt",
  "بنركّب الفيديو ونطلّعه جاهز"
];

/* فهم — cloud: accounts, per-user storage, and the lecture state machine.
   Everything here is inert until window.__SB exists (the project URL and the
   publishable key). No service-role key ever reaches this file. */

const SB = window.__SB || null;
const CLOUD = { enabled: !!(SB && SB.url && SB.key), session: null, userId: null, timer: null };
window.__CLOUD_ON = CLOUD.enabled;

const SB_STORE = "fahm.sb.session";

/* ---------- session ---------- */
function sbLoadSession() {
  try {
    const raw = JSON.parse(localStorage.getItem(SB_STORE) || "null");
    if (!raw || !raw.access_token) return null;
    CLOUD.session = raw;
    CLOUD.userId = (raw.user && raw.user.id) || null;
    return raw;
  } catch (e) { return null; }
}

function sbSaveSession(s) {
  CLOUD.session = s;
  CLOUD.userId = (s && s.user && s.user.id) || null;
  try { localStorage.setItem(SB_STORE, JSON.stringify(s)); } catch (e) {}
}

function sbSignOut() {
  CLOUD.session = null; CLOUD.userId = null;
  try { localStorage.removeItem(SB_STORE); } catch (e) {}
  /* the player holds a copy of the session on the same origin: sign out there too */
  try { localStorage.removeItem("fahm_session"); localStorage.removeItem("fahm_refresh"); } catch (e) {}
  if (CLOUD.timer) { clearInterval(CLOUD.timer); CLOUD.timer = null; }
}

async function sbAuth(path, body) {
  const r = await fetch(SB.url + "/auth/v1/" + path, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: SB.key },
    body: JSON.stringify(body)
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error_description || j.msg || j.message || "تعذر تسجيل الدخول");
  return j;
}

async function sbSignIn(email, password) {
  const j = await sbAuth("token?grant_type=password", { email, password });
  sbSaveSession(j);
  return j;
}

async function sbSignUp(email, password) {
  const j = await sbAuth("signup", { email, password });
  if (j.access_token) sbSaveSession(j);
  return j;
}

async function sbRefresh() {
  if (!CLOUD.session || !CLOUD.session.refresh_token) return null;
  try {
    const j = await sbAuth("token?grant_type=refresh_token", { refresh_token: CLOUD.session.refresh_token });
    sbSaveSession(j);
    return j;
  } catch (e) { sbSignOut(); return null; }
}

async function sbToken() {
  if (!CLOUD.session) return null;
  const exp = (CLOUD.session.expires_at || 0) * 1000;
  if (exp && Date.now() > exp - 60000) return (await sbRefresh() || {}).access_token || null;
  return CLOUD.session.access_token;
}

/* ---------- data ---------- */
async function sbRest(path, opts) {
  const t = await sbToken();
  if (!t) throw new Error("مفيش جلسة");
  const r = await fetch(SB.url + "/rest/v1/" + path, Object.assign({
    headers: {
      apikey: SB.key,
      Authorization: "Bearer " + t,
      "Content-Type": "application/json",
      Prefer: "return=representation"
    }
  }, opts || {}));
  if (!r.ok) throw new Error("خطأ من السيرفر (" + r.status + ")");
  return r.status === 204 ? null : r.json();
}

async function sbListLectures() {
  return sbRest("lectures?select=*&order=created_at.desc");
}

async function sbInsertLecture(row) {
  const out = await sbRest("lectures", { method: "POST", body: JSON.stringify(row) });
  return Array.isArray(out) ? out[0] : out;
}

/* the file goes to the signed-in user's own folder: the bucket policy checks
   the first path segment against auth.uid(), so another account cannot read it */
async function sbUploadFile(userId, lectureId, file) {
  const t = await sbToken();
  if (!t) throw new Error("مفيش جلسة");
  const safe = String(file.name || "lecture").replace(/[^\w.\-]+/g, "_");
  const path = userId + "/" + lectureId + "/" + safe;
  const r = await fetch(SB.url + "/storage/v1/object/lectures/" + path, {
    method: "POST",
    headers: {
      apikey: SB.key,
      Authorization: "Bearer " + t,
      "Content-Type": file.type || "application/octet-stream",
      "x-upsert": "true"
    },
    body: file
  });
  if (!r.ok) {
    let m = "مش قادر أرفع الملف (" + r.status + ")";
    try { const j = await r.json(); m = j.message || j.error || m; } catch (e) {}
    throw new Error(m);
  }
  return path;
}

/* the bucket is private: playback goes through a short-lived signed URL */
async function sbSignPath(path, secs) {
  const t = await sbToken();
  if (!t || !path) return "";
  const r = await fetch(SB.url + "/storage/v1/object/sign/lectures/" + path, {
    method: "POST",
    headers: { apikey: SB.key, Authorization: "Bearer " + t, "Content-Type": "application/json" },
    body: JSON.stringify({ expiresIn: secs || 3600 })
  });
  if (!r.ok) return "";
  const j = await r.json().catch(() => ({}));
  return j.signedURL ? (SB.url + "/storage/v1" + j.signedURL) : "";
}

/* ---------- the term gate, on the client side of the call path ----------
   a student's upload gets no human review, so every explanation that comes back
   from the worker is checked here before it can be shown */
/* gate:list-start */
const TERM_HARD = ["المعالج", "معالج", "الذاكرة", "ذاكرة", "القرص", "قرص", "الكاش", "كاش", "الإطار", "الأطر", "الشجرة", "شجرة", "العقدة", "عقدة"];
const MSA_TELLS = ["ليس", "حيث", "يُعتبر", "يعتبر", "من أجل", "بالإضافة إلى", "كذلك", "إذ", "قد يكون"];
/* gate:list-end */

function termGateText(s) {
  const t = String(s || "");
  const hits = TERM_HARD.filter(w => t.indexOf(w) >= 0);
  const msa = MSA_TELLS.filter(w => t.indexOf(w) >= 0);
  return { ok: hits.length === 0, hits, msa };
}

function termGateLecture(j) {
  const parts = [];
  (j.chapters || []).forEach(c => parts.push(c.title || ""));
  (j.parts || []).forEach(p => {
    if (p.summary) parts.push(p.summary);
    (p.beats || []).forEach(b => parts.push(b.text || ""));
  });
  (j.questions || []).forEach(q => { parts.push(q.question || ""); parts.push(q.answer || ""); });
  (j.terms || []).forEach(t => parts.push(t.definition_ar || ""));
  const bad = [], msa = [];
  parts.forEach(txt => {
    const r = termGateText(txt);
    if (!r.ok) bad.push(txt.slice(0, 60));
    if (r.msa.length) msa.push(txt.slice(0, 60));
  });
  return { ok: bad.length === 0, bad: bad.slice(0, 5), msa: msa.slice(0, 5), checked: parts.length };
}

/* ---------- the generation call path (prompt lives behind the function) ---------- */
/* the function takes TEXT, not a file, and wants the publishable key in both headers.
   JWT verification is on, so apikey alone or Authorization alone is a 401 before our code runs. */
async function sbExplain(payload) {
  const r = await fetch(SB.url + "/functions/v1/explain", {
    method: "POST",
    headers: { apikey: SB.key, Authorization: "Bearer " + SB.key, "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  let j = null;
  try { j = await r.json(); } catch (e) { j = null; }
  if (r.status === 401) throw new Error("التوليد رفض الطلب (401)");
  if (r.status === 422 && j && j.error === "gate_failed") return { ok: false, status: "rejected", detail: j };
  if (!j) throw new Error("التوليد مش رجع رد (" + r.status + ")");
  /* 200 with status "waiting" is a real state: every provider is spent and the lecture is queued */
  return j;
}

/* the app's own chapter shape is {t, title}: the plan arrives as start_sec */
function sbChaptersFromPlan(plan) {
  const chs = plan.chapters || [];
  return chs.map(c => ({ t: Number(c.start_sec ?? c.t ?? 0), title: c.title || "جزء" }));
}
function sbPlanKey(id) { return "fahm.plan." + id; }
function sbSavePlan(id, plan) { try { localStorage.setItem(sbPlanKey(id), JSON.stringify(plan)); } catch (e) {} }
function sbLoadPlan(id) { try { return JSON.parse(localStorage.getItem(sbPlanKey(id)) || "null"); } catch (e) { return null; } }

/* the page can only send text it can read: plain text and markdown go up as they are.
   a pdf or a video needs extraction first, and that is not in the page yet. */
async function sbFileText(file) {
  const name = String(file.name || "").toLowerCase();
  const ok = /^text\//.test(file.type || "") || /\.(txt|md|markdown|csv)$/.test(name);
  if (!ok) return null;
  return await new Promise(res => { const fr = new FileReader(); fr.onload = () => res(String(fr.result || "")); fr.onerror = () => res(null); fr.readAsText(file); });
}

/* a pdf has to give up its text before the function can see it. pdf.js comes from a CDN,
   loaded once, and the worker points at the same version so it never falls back to a fake one. */
const PDFJS = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/";
let pdfjsPromise = null;
function sbLoadPdfJs() {
  if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
  if (pdfjsPromise) return pdfjsPromise;
  pdfjsPromise = new Promise((res, rej) => {
    const s = document.createElement("script");
    s.src = PDFJS + "pdf.min.js";
    s.onload = () => {
      const lib = window.pdfjsLib;
      if (!lib) return rej(new Error("pdf.js مش اتحمل"));
      lib.GlobalWorkerOptions.workerSrc = PDFJS + "pdf.worker.min.js";
      res(lib);
    };
    s.onerror = () => rej(new Error("pdf.js مش اتحمل"));
    document.head.appendChild(s);
  });
  return pdfjsPromise;
}

async function sbPdfText(file, limit) {
  const lib = await sbLoadPdfJs();
  const buf = await file.arrayBuffer();
  const doc = await lib.getDocument({ data: buf }).promise;
  const out = [];
  let used = 0;
  const cap = limit || 12000;
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const tc = await page.getTextContent();
    const line = tc.items.map(it => it.str).join(" ").replace(/\s+/g, " ").trim();
    if (line) { out.push(line); used += line.length; }
    if (used >= cap) break;
  }
  return out.join("\n").slice(0, cap);
}

async function sbRunExplain(row, file, text) {
  const body = { text: text, title: row.title, subject: row.subject };
  await sbRest("lectures?id=eq." + encodeURIComponent(row.id), {
    method: "PATCH", body: JSON.stringify({ status: "processing", updated_at: new Date().toISOString() })
  });
  sbSetNote(row.id, "بيتشرح دلوقتي · التوليد بياخد وقته، سيب الصفحة مفتوحة");
  const j = await sbExplain(body);
  const plan = j.lecture || j;
  if (j.status === "busy") {
    const wait = Math.max(15, Math.min(180, Number(j.retry_after_sec) || 60));
    await sbRest("lectures?id=eq." + encodeURIComponent(row.id), {
      method: "PATCH", body: JSON.stringify({ status: "waiting", updated_at: new Date().toISOString() })
    });
    sbSetNote(row.id, "الشرح مشغول دلوقتي · التوليد بيرجع بعد " + wait + " ثانية، والملف في حسابك");
    setTimeout(() => { sbRunExplain(row, file, text).catch(() => {}); }, wait * 1000);
    return { state: "busy", retry_after_sec: wait };
  }
  if (j.status === "waiting" || (j.ok === false && j.status === "waiting")) {
    await sbRest("lectures?id=eq." + encodeURIComponent(row.id), {
      method: "PATCH", body: JSON.stringify({ status: "waiting", updated_at: new Date().toISOString() })
    });
    sbSetNote(row.id, "الشرح مستني دوره · خلصت حصة النهاردة من الشرح المجاني، وملفك محفوظ. هيبدأ لوحده، ومش محتاج ترفع تاني.");
    return { state: "waiting", message: j.message || "الشرح في الطابور" };
  }
  if (j.ok === false) {
    await sbRest("lectures?id=eq." + encodeURIComponent(row.id), {
      method: "PATCH", body: JSON.stringify({ status: "failed", updated_at: new Date().toISOString() })
    });
    return { state: "failed", message: j.error || "التوليد مردّش" };
  }
  sbSavePlan(row.id, plan);
  const chapters = sbChaptersFromPlan(plan);
  const patch = { status: "audio_pending", scenes: Array.isArray(plan.scenes) ? plan.scenes : [], chapters: chapters, terms: plan.terms || [], questions: plan.questions || [], updated_at: new Date().toISOString() };
  try {
    await sbRest("lectures?id=eq." + encodeURIComponent(row.id), { method: "PATCH", body: JSON.stringify(patch) });
  } catch (e) {
    /* terms/questions columns exist; if a column is missing the row still goes ready with chapters */
    await sbRest("lectures?id=eq." + encodeURIComponent(row.id), {
      method: "PATCH", body: JSON.stringify({ status: "audio_pending", scenes: Array.isArray(plan.scenes) ? plan.scenes : [], chapters: chapters, updated_at: new Date().toISOString() })
    });
  }
  return { state: "ready", plan: plan };
}

/* a failed lecture is retried from the copy already in storage: the student should
   never have to find the file again because our generation fell over */
async function sbRetryExplain(id) {
  const rows = await sbRest("lectures?id=eq." + encodeURIComponent(id) + "&select=*");
  const row = rows && rows[0];
  if (!row) throw new Error("مش لاقي المحاضرة في حسابك");
  const src = String(row.source_path || "");
  if (!src) throw new Error("الملف الأصلي مش محفوظ في حسابك");
  const url = await sbSignPath(src, 600);
  const r = await fetch(url);
  if (!r.ok) throw new Error("مش قادر أفتح الملف المحفوظ (" + r.status + ")");
  const blob = await r.blob();
  const isPdf = /\.pdf$/i.test(src);
  const file = new File([blob], (row.title || "lecture") + (isPdf ? ".pdf" : ""), { type: blob.type || "application/octet-stream" });
  let text = await sbFileText(file);
  if (!text && isPdf) { try { text = await sbPdfText(file); } catch (e) { text = null; } }
  if (!text) throw new Error("الملف مفيش فيه نص يتشرح");
  return await sbRunExplain(row, file, text);
}

/* ---------- server rows become lectures ---------- */
/* the same subject name must always land on the same id, or the list grows a
   second heading with the same words */
function sbSubjectId(name) {
  const n = String(name || "").trim();
  if (!n || n === "ملفاتي") return "files";
  const slug = n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return slug ? "subj-" + slug : "files";
}

/* the function writes questions as {question, choices, answer_index, explanation} and
   terms as {en, said, gloss}; the page reads {q, a, why} and {en, ar}. the row is the
   truth, so the shape is settled here once instead of in every view */
function sbQ(x) {
  if (!x) return null;
  if (x.q != null || x.a != null) return x;
  const ch = Array.isArray(x.choices) ? x.choices : [];
  const ai = Number.isInteger(x.answer_index) ? x.answer_index : -1;
  const pick = ai >= 0 && ch[ai] != null ? ch[ai] : (ch[0] != null ? ch[0] : "");
  return {
    q: String(x.question || ""),
    a: String(pick),
    why: String(x.explanation || x.why || ""),
    choices: ch,
    answer_index: ai
  };
}
function sbT(x) {
  if (!x) return null;
  if (x.ar != null) return x;
  return { en: String(x.en || ""), ar: String(x.gloss || x.said || x.ar_gloss || "") };
}

function sbLectureFromRow(row) {
  const l = {
    id: String(row.id),
    cloud: true,
    subjectId: sbSubjectId(row.subject),
    subjectName: row.subject || "ملفاتي",
    title: row.title || "محاضرة",
    ar: "",
    status: sbRowStuck(row) ? "failed" : (row.status || "waiting"),
    stateLine: sbRowLine(row),
    createdAt: row.created_at || "",
    cloudError: row.error || "",
    cloudStatus: row.status || "queued",
    cloudGenState: row.gen_state || "",
    cloudScheduledFor: row.scheduled_for || "",
    cloudUpdatedAt: row.updated_at || row.created_at || "",
    cloudSource: row.source_path || "",
    /* the file name the student picked, so the waiting screen says which file it is */
    source: (function () {
      const p = String(row.source_path || "");
      const base = p ? decodeURIComponent(p.split("/").pop() || "") : "";
      return base ? { name: base, kind: /\.pdf$/i.test(base) ? "pdf" : "file", pages: 0 } : null;
    })()
  };
  const st = String(row.status || "");
  const playable = st === "ready" || st === "audio_pending" || st === "audio_ready" || st === "audio_partial";
  if (playable && (row.scenes || row.chapters)) {
    l.status = "ready";
    l.audioStatus = st;
    l.scenes = Array.isArray(row.scenes) ? row.scenes : null;
    /* a lecture the worker has assembled carries its own video file; without one the
       length of the lecture is the length of its scenes */
    const secs = (Array.isArray(row.scenes) ? row.scenes : []).reduce((n, sc) => n + (Number(sc && sc.duration_sec) || 0), 0);
    const vpath = String(row.video_path || "");
    l.cloudVideo = !!vpath;
    l.video = { src: vpath, poster: String(row.poster_path || ""), duration: Number(row.duration_sec) || secs || 0 };
    l.chapters = { 18: row.chapters || [], 12: row.chapters || [] };
    const qs = (row.questions || []).map(sbQ).filter(Boolean);
    l.questions = { 18: qs, 12: qs };
    l.terms = (row.terms || []).map(sbT).filter(t => t && t.en);
  }
  return l;
}

/* one signature for the whole list: an unchanged poll must not rebuild the page under
   the student's finger, because rebuilding the lecture screen sends him back to scene 1 */
let SB_SIG = "";
function sbRowsSig(rows) {
  return (rows || []).map(r => [r.id, r.status, r.updated_at || "",
    Array.isArray(r.scenes) ? r.scenes.length : 0,
    Array.isArray(r.scenes) ? r.scenes.filter(x => x && (x.audio_path || x.audio)).length : 0].join("~")).join("|");
}

function sbApplyRows(rows) {
  const mine = (rows || []).map(r => { try { return sbLectureFromRow(r); } catch (e) { return null; } }).filter(Boolean);
  /* a signed-in account sees its own rows and nothing else: no bundled demos, no device leftovers */
  const keep = CLOUD.enabled ? [] : flatVariants().filter(l => !l.cloud);
  const subj = state.subjects.slice();
  mine.forEach(l => {
    if (l.subjectName && !subj.some(s => s.id === l.subjectId)) subj.push({ id: l.subjectId, name: l.subjectName, ar: l.subjectName, code: "" });
  });
  state.subjects = subj;
  state.lectures = regroup(keep.concat(mine));
  SB_SIG = sbRowsSig(rows);
  save();
  route();
}

async function cloudSync() {
  if (!CLOUD.enabled || !CLOUD.userId) return;
  try {
    const rows = await sbListLectures();
    /* nothing changed since the last poll: leave the screen exactly as it is */
    if (rows && SB_SIG && sbRowsSig(rows) === SB_SIG) return;
    sbApplyRows(rows || []);
    const busy = (rows || []).some(r => r.status === "waiting" || r.status === "processing");
    if (busy && !CLOUD.timer) {
      CLOUD.timer = setInterval(cloudSync, 15000);
    } else if (!busy && CLOUD.timer) {
      clearInterval(CLOUD.timer); CLOUD.timer = null;
    }
  } catch (e) { /* a failed poll leaves the last good list on screen */ }
}

/* a signed-in account sees its own lectures and nothing else: strip device rows at load,
   so a fresh account on a used browser never inherits someone else's list */
try {
  if (CLOUD.enabled && CLOUD.userId && typeof state !== "undefined" && Array.isArray(state.lectures)) {
    state.lectures = state.lectures.filter(l => l && l.cloud);
  }
} catch (e) {}

/* ---------- upload: account first, device as the fallback ---------- */
/* the two halves of an upload, split so the page can leave the sheet the moment the
   file is safely in storage and let the waiting screen carry the rest */
/* the queue reads the row: text and its hash go in with the row so the worker can
   pick it up without the page having to call anything */
async function sbTextHash(text) {
  try {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
  } catch (e) { return ""; }
}

async function cloudUploadOnly(file) {
  const t = await sbToken();
  if (!t) throw new Error("لازم تسجل دخول الأول.");
  let text = "";
  try { text = await sbFileText(file); } catch (e) { text = ""; }
  if ((!text || text.trim().length < 200) && /\.pdf$/i.test(file.name || "")) {
    try { text = await sbPdfText(file); } catch (e) { text = text || ""; }
  }
  const hash = text && text.trim().length > 200 ? await sbTextHash(text) : "";
  /* the same lecture uploaded twice is one lecture: the row is keyed on the text hash,
     so a second upload of the same file lands on the row that already exists instead
     of dying on the duplicate */
  let row = null;
  try {
    row = await sbInsertLecture({
      user_id: CLOUD.userId,
      title: String(file.name || "محاضرة").replace(/\.[^.]+$/, ""),
      subject: "ملفاتي",
      status: "waiting",
      gen_state: "pending",
      counted: false,
      source_text: text && text.trim().length > 200 ? text : null,
      source_hash: hash || null
    });
  } catch (e) {
    if (hash && /409|duplicate/i.test(String(e.message || e))) {
      const found = await sbRest("lectures?select=id,title,status&source_hash=eq." + encodeURIComponent(hash) + "&limit=1");
      if (found && found[0] && found[0].id) row = found[0];
      else throw e;
    } else throw e;
  }
  const path = await sbUploadFile(CLOUD.userId, row.id, file);
  /* the row is what the worker reads, so the file pointer has to land on it: write it,
     then read the row back and write it again if the pointer did not stick */
  let stored = null;
  for (let i = 0; i < 2; i++) {
    try {
      await sbRest("lectures?id=eq." + encodeURIComponent(row.id), {
        method: "PATCH",
        body: JSON.stringify({ source_path: path, updated_at: new Date().toISOString() })
      });
      const back = await sbRest("lectures?select=source_path&id=eq." + encodeURIComponent(row.id));
      stored = back && back[0] ? back[0].source_path : null;
    } catch (e) { stored = null; }
    if (stored === path) break;
  }
  if (stored !== path) throw new Error("الملف اترفع بس مش اتسجل على المحاضرة. جرب ترفعه تاني.");
  await cloudSync();
  return row;
}

/* putting a lecture back in the queue: the worker owns the work, the page only asks */
async function sbRequeue(id) {
  await sbRest("lectures?id=eq." + encodeURIComponent(id), {
    method: "PATCH",
    body: JSON.stringify({ status: "waiting", gen_state: "pending", counted: false, error: null, updated_at: new Date().toISOString() })
  });
  await cloudSync();
}

async function cloudUpload(file) {
  const t = await sbToken();
  if (!t) throw new Error("لازم تسجل دخول الأول.");
  const row = await sbInsertLecture({
    user_id: CLOUD.userId,
    title: String(file.name || "محاضرة").replace(/\.[^.]+$/, ""),
    subject: "ملفاتي",
    status: "waiting"
  });
  const path = await sbUploadFile(CLOUD.userId, row.id, file);
  await sbRest("lectures?id=eq." + encodeURIComponent(row.id), {
    method: "PATCH",
    body: JSON.stringify({ source_path: path, updated_at: new Date().toISOString() })
  });
  try {
    let text = await sbFileText(file);
    if (!text && /\.pdf$/i.test(file.name || "")) {
      try { text = await sbPdfText(file); } catch (e) { text = null; }
      if (!text || text.trim().length < 200) {
        /* a scan or a photographed lecture: no text layer to explain */
        await sbRest("lectures?id=eq." + encodeURIComponent(row.id), {
          method: "PATCH", body: JSON.stringify({ status: "failed", updated_at: new Date().toISOString() })
        });
        sbSetNote(row.id, "الـ PDF ده صور مش نص، فمفيش كلام أشرحه. ارفع نسخة فيها نص، أو صور المحاضرة واكتبها.");
        return;
      }
    }
    if (text && text.trim().length > 200) await sbRunExplain(row, file, text);
    /* no readable text (pdf, video, images): the row stays waiting and says the text is not read yet */
  } catch (e) { /* a failed call leaves the row waiting: honest, not stuck */ }
  await cloudSync();
  return row;
}

/* a row that has been "processing" for longer than this is reported as stopped,
   because a spinner that never resolves reads as broken */
const STUCK_MINUTES = 12;

function sbRowStuck(row) {
  if (!row || row.status !== "processing") return false;
  const t = Date.parse(row.updated_at || row.created_at || "");
  return !!t && (Date.now() - t) > STUCK_MINUTES * 60000;
}

/* the player is its own page on its own Pages site: the app links out to it and never
   carries a copy */
const SB_PLAYER = "https://salemmohammd.github.io/fahm/play.html";

/* the player is a separate page on the same origin, and it keeps its own session in
   localStorage: the app hands its session over on the way out, so a student who just
   signed in here does not have to sign in again there */
function sbHandoffPlayer() {
  try {
    const s = CLOUD.session;
    if (!s || !s.access_token) return;
    localStorage.setItem("fahm_session", s.access_token);
    localStorage.setItem("fahm_refresh", s.refresh_token || "");
  } catch (e) {}
}

/* the line a student sees when today's allowance is spent and the lecture waits for tomorrow */
const SB_DEFERRED = "النهاردة خلصت الـ 5 محاضرات بتوعك. محاضرتك محفوظة وهتتشرح بكرة أول ما اليوم يتجدد.";

/* a lecture that failed for a reason the row cannot carry gets its line from here */
function sbNoteKey(id) { return "fahm.note." + id; }
function sbSetNote(id, msg) { try { localStorage.setItem(sbNoteKey(id), msg); } catch (e) {} }
function sbGetNote(id) { try { return localStorage.getItem(sbNoteKey(id)) || ""; } catch (e) { return ""; } }

function sbRowLine(row) {
  if (!row) return "";
  const note = sbGetNote(row.id);
  if (note && (row.status === "failed" || row.status === "waiting" || row.status === "processing")) return note;
  if (row.status === "scheduled" || (row.scheduled_for && row.status !== "ready" && row.status !== "audio_ready" && row.status !== "audio_partial" && row.status !== "audio_pending")) return SB_DEFERRED;
  if (row.status === "waiting") return "الملف في حسابك · الشرح مستني دوره في الطابور";
  if (row.status === "processing") return sbRowStuck(row) ? "خد وقت أطول من المتوقع · جرّب ترفعه تاني" : "بيتشرح دلوقتي";
  if (row.status === "failed") return row.error ? String(row.error).slice(0, 80) : "الشرح وقف";
  return "";
}

/* ---------- sign-in screen ---------- */
function viewAuth() {
  return `<div class="screen ix auth">
    <div class="ix-top"><b class="ix-brand">فهم</b></div>
    <h1 class="ix-h">ادخل على حسابك</h1>
    <p class="auth-sub">محاضراتك بتتحفظ في حسابك، وتفضل معاك على أي جهاز.</p>
    <label class="auth-l">الإيميل</label>
    <input class="auth-i" id="auEmail" type="email" inputmode="email" autocomplete="email" dir="ltr">
    <label class="auth-l">الباسورد</label>
    <input class="auth-i" id="auPass" type="password" autocomplete="current-password" dir="ltr">
    <p class="auth-err" id="auErr" hidden></p>
    <button class="auth-go" id="auIn">ادخل</button>
    <button class="auth-alt" id="auUp">معنديش حساب — اعمل واحد</button>
  </div>`;
}

function afterAuth() {
  const err = document.getElementById("auErr");
  const show = m => { if (err) { err.hidden = false; err.textContent = m; } };
  const val = id => (document.getElementById(id) || {}).value || "";
  const go = async (fn) => {
    const b1 = document.getElementById("auIn"), b2 = document.getElementById("auUp");
    [b1, b2].forEach(b => { if (b) b.disabled = true; });
    if (err) err.hidden = true;
    try {
      await fn(val("auEmail").trim(), val("auPass"));
      if (!CLOUD.session) { show("اتعمل الحساب. محتاج تأكيد على الإيميل قبل الدخول."); }
      else { location.hash = "#/"; await cloudSync(); route(); }
    } catch (e) {
      show(String(e.message || e));
    }
    [b1, b2].forEach(b => { if (b) b.disabled = false; });
  };
  const inBtn = document.getElementById("auIn");
  const upBtn = document.getElementById("auUp");
  if (inBtn) inBtn.addEventListener("click", () => go(sbSignIn));
  if (upBtn) upBtn.addEventListener("click", () => go(sbSignUp));
}

document.addEventListener("DOMContentLoaded", () => {
  if (!CLOUD.enabled) return;
  sbLoadSession();
  if (CLOUD.userId) cloudSync();
});

/* the account page has to say which account this is, and let a student leave it */
function sbEmail() {
  return (CLOUD.session && CLOUD.session.user && CLOUD.session.user.email) || "";
}
async function fahmSignOut() {
  const t = await sbToken();
  try {
    if (t) await fetch(SB.url + "/auth/v1/logout", { method: "POST", headers: { apikey: SB.key, Authorization: "Bearer " + t } });
  } catch (e) {}
  try { localStorage.removeItem(SB_STORE); } catch (e) {}
  CLOUD.session = null; CLOUD.userId = null;
  if (CLOUD.timer) { clearInterval(CLOUD.timer); CLOUD.timer = null; }
  location.hash = "#/";
  location.reload();
}

/* ---------- scene renderer ----------
   draws a scene plan in the page: heading, body line, and one visual kind.
   the tree is the one that matters: node positions are fixed for the whole scene,
   only the state changes - filled = visited, outlined = pending, accent ring = current. */
const SCENE_TOKENS = { paper: "var(--bg,#E7DEC9)", plate: "var(--surface,#D3C6A9)", ink: "var(--ink,#2A2620)", muted: "var(--ink-muted,#574E3F)", accent: "var(--accent,#7A3D0E)" };

function scEl(tag, cls, txt) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (txt != null) e.textContent = txt;
  return e;
}

/* the plan arrives from the function; the names below are the ones we have seen plus the
   obvious synonyms, so a rename upstream does not blank the screen */
function scScene(raw) {
  const s = raw || {};
  const v = (s.visual && typeof s.visual === "object") ? s.visual : {};
  const kind = String(v.kind || s.visual_kind || s.kind || "statement").toLowerCase();
  const data = v.tree || v.code || v.table || v.data || v || {};
  return {
    id: s.id || "",
    heading: s.heading || s.title || "",
    body: Array.isArray(s.on_screen) ? s.on_screen.join("\n") : (s.on_screen || s.body || ""),
    linesOnScreen: Array.isArray(s.on_screen) ? s.on_screen : null,
    narration: s.narration || s.text || "",
    duration: Number(s.duration_sec || s.duration || 0),
    kind: kind,
    nodes: data.nodes || [],
    edges: data.edges || [],
    state: data.state || {},
    code: data.lines || data.code || [],
    highlight: data.highlight != null ? data.highlight : null,
    rows: data.rows || []
  };
}

/* the scene carries the state, not the node: current wins, then visited, then pending, else plain */
function scTreeState(id, st) {
  st = st || {};
  const key = String(id);
  if (st.current != null && String(st.current) === key) return "current";
  if ((st.visited || []).map(String).indexOf(key) >= 0) return "visited";
  if ((st.pending || []).map(String).indexOf(key) >= 0) return "pending";
  return "plain";
}

/* a tree is drawn by depth: the root at the top, its children spread under it, and the
   position is fixed for the whole scene - only the state changes between beats. */
function scTreeLayout(nodes, edges, w, h) {
  const ids = nodes.map((n, i) => String(n.id ?? i));
  const kids = {}, hasParent = {};
  (edges || []).forEach(e => {
    const a = String(e.from ?? e.source ?? e[0]), b = String(e.to ?? e.target ?? e[1]);
    (kids[a] = kids[a] || []).push(b); hasParent[b] = true;
  });
  const roots = ids.filter(id => !hasParent[id]);
  const depth = {}, order = [];
  let queue = (roots.length ? roots : ids.slice(0, 1)).map(id => ({ id: id, d: 0 }));
  while (queue.length) {
    const cur = queue.shift();
    if (depth[cur.id] != null) continue;
    depth[cur.id] = cur.d; order.push(cur.id);
    (kids[cur.id] || []).forEach(k => queue.push({ id: k, d: cur.d + 1 }));
  }
  ids.forEach(id => { if (depth[id] == null) { depth[id] = 0; order.push(id); } });
  const levels = {};
  ids.forEach(id => { (levels[depth[id]] = levels[depth[id]] || []).push(id); });
  const maxD = Math.max.apply(null, Object.keys(levels).map(Number));
  const pos = {};
  Object.keys(levels).forEach(d => {
    const row = levels[d], n = row.length;
    row.forEach((id, i) => {
      pos[id] = { x: w * ((i + 0.5) / n), y: h * ((Number(d) + 0.5) / (maxD + 1)) };
    });
  });
  return ids.map(id => pos[id]);
}

function scDrawTree(scene, box) {
  const w = box.clientWidth || 350, h = 380;
  const nodes = scene.nodes || [];
  const pos = scTreeLayout(nodes, scene.edges, w, h);
  const byId = {};
  nodes.forEach((n, i) => { byId[String(n.id ?? i)] = pos[i]; });
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  svg.setAttribute("class", "sc-tree");
  svg.setAttribute("width", "100%"); svg.setAttribute("height", String(h));
  (scene.edges || []).forEach(e => {
    const a = byId[String(e.from ?? e.source ?? e[0])], b = byId[String(e.to ?? e.target ?? e[1])];
    if (!a || !b) return;
    const ln = document.createElementNS(NS, "line");
    ln.setAttribute("x1", a.x); ln.setAttribute("y1", a.y);
    ln.setAttribute("x2", b.x); ln.setAttribute("y2", b.y);
    ln.setAttribute("stroke", SCENE_TOKENS.muted);
    ln.setAttribute("stroke-width", "1.25");
    svg.appendChild(ln);
  });
  nodes.forEach((n, i) => {
    const p = pos[i], st = scTreeState(n.id, scene.state);
    const c = document.createElementNS(NS, "circle");
    c.setAttribute("cx", p.x); c.setAttribute("cy", p.y); c.setAttribute("r", "34");
    c.setAttribute("fill", st === "visited" ? SCENE_TOKENS.ink : SCENE_TOKENS.paper);
    c.setAttribute("stroke", st === "current" ? SCENE_TOKENS.accent : SCENE_TOKENS.ink);
    c.setAttribute("stroke-width", st === "current" ? "3.5" : "1.5");
    svg.appendChild(c);
    const t = document.createElementNS(NS, "text");
    t.setAttribute("x", p.x); t.setAttribute("y", p.y + 7);
    t.setAttribute("text-anchor", "middle");
    t.setAttribute("font-size", "20");
    t.setAttribute("fill", st === "visited" ? SCENE_TOKENS.paper : SCENE_TOKENS.ink);
    t.textContent = String(n.value ?? n.label ?? n.id ?? i + 1);
    svg.appendChild(t);
  });
  box.appendChild(svg);
}

function scDrawCode(scene, box) {
  const pre = scEl("pre", "sc-code");
  (scene.code || []).forEach((ln, i) => {
    const row = scEl("div", "sc-code-line" + (Number(scene.highlight) === i ? " is-hot" : ""), String(ln));
    pre.appendChild(row);
  });
  box.appendChild(pre);
}

function scDrawTable(scene, box) {
  const t = scEl("table", "sc-table");
  (scene.rows || []).forEach((r, i) => {
    const tr = scEl("tr", i === 0 ? "is-head" : "");
    (Array.isArray(r) ? r : Object.values(r || {})).forEach(c => tr.appendChild(scEl(i === 0 ? "th" : "td", "", String(c))));
    t.appendChild(tr);
  });
  box.appendChild(t);
}

function scRenderScene(scene, host) {
  const s = scScene(scene);
  host.innerHTML = "";
  if (s.heading) host.appendChild(scEl("h2", "sc-h", s.heading));
  const kind = String(s.kind || "");
  const lines = s.linesOnScreen || [];
  const structural = (s.nodes || []).length || (s.code || []).length || (s.rows || []).length;
  /* a scene with nothing structural to draw is a words scene: no empty box, and the
     words take the middle of the frame at reading size instead of the top edge */
  host.className = structural ? "" : "sc-text";
  if (s.body && !lines.length) host.appendChild(scEl("p", "sc-body", s.body));
  const linesBefore = lines.length && (!structural || kind.indexOf("statement") < 0);
  if (linesBefore) {
    const ls = scEl("div", "sc-lines");
    lines.forEach(x => { const d = scEl("div", "sc-line", x); d.setAttribute("dir", "auto"); ls.appendChild(d); });
    host.appendChild(ls);
  }
  if (structural) {
    const box = scEl("div", "sc-visual");
    host.appendChild(box);
    if (kind.indexOf("tree") >= 0 || (s.nodes || []).length) scDrawTree(s, box);
    else if (kind.indexOf("code") >= 0 || (s.code || []).length) scDrawCode(s, box);
    else if (kind.indexOf("table") >= 0 || (s.rows || []).length) scDrawTable(s, box);
    if (!linesBefore && lines.length) {
      const l = scEl("div", "sc-lines");
      lines.forEach(x => { const d = scEl("div", "sc-line", x); d.setAttribute("dir", "auto"); l.appendChild(d); });
      box.appendChild(l);
    }
  }
  if (s.narration) host.appendChild(scEl("p", "sc-narr", s.narration));
  return s;
}

function scPlanScenes(plan) {
  const p = plan || {};
  return (p.scenes || (p.lecture && p.lecture.scenes) || []).map(scScene);
}

/* فهم — sheet, generating, player */

/* ---------------- upload sheet ---------------- */
/* one control, one job: pick a file. Nothing is claimed beyond what happens. */
let pickedFile = null;

function openSheet() {
  pickedFile = null;
  const ov = document.getElementById("overlay");
  ov.innerHTML = `
    <div class="scrim" data-close></div>
    <div class="sheet" role="dialog" aria-label="ارفع محاضرة">
      <div class="grab"></div>
      <h2>ارفع محاضرة</h2>
      <p class="sub">اختار ملف المحاضرة - PDF أو صورة أو ملف نص. الملف بيتحفظ على جهازك.</p>
      <button class="pickrow" id="pickOne">${IC.doc}<span class="pn" id="nOne">اختار الملف</span><span class="ps mono">PDF</span></button>
      <p class="intake-err" id="errOne" hidden></p>
      <p class="intake-note">الشرح مش بيتعمل جوه التطبيق. الملف بيستنى على جهازك، وأول ما يبقى فيه طريقة نحوّله لشرح هتلاقيه هنا.</p>
      <div class="sheet-foot">
        <button class="primary" id="addBtn" disabled>أضف الملف</button>
        <button class="ghost" data-close>إلغاء</button>
      </div>
    </div>`;
  ov.classList.add("open");

  const inp = document.createElement("input");
  inp.type = "file";
  inp.accept = ".pdf,application/pdf,.pptx,.docx,.txt,text/plain,image/*";
  inp.style.cssText = "position:absolute;left:0;bottom:0;width:1px;height:1px;opacity:.01;pointer-events:none";
  ov.appendChild(inp);

  const addBtn = ov.querySelector("#addBtn");
  inp.addEventListener("change", () => {
    const f = inp.files && inp.files[0];
    if (!f) return;
    pickedFile = f;
    ov.querySelector("#nOne").textContent = f.name + " · " + (f.size > 1048576 ? (f.size / 1048576).toFixed(1) + " ميجا" : Math.max(1, Math.round(f.size / 1024)) + " كيلو");
    ov.querySelector("#errOne").hidden = true;
    addBtn.disabled = false;
  });
  ov.querySelector("#pickOne").addEventListener("click", () => inp.click());
  ov.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", closeSheet));
  addBtn.addEventListener("click", async () => {
    if (!pickedFile) return;
    addBtn.disabled = true; addBtn.textContent = "بيتحفظ…";
    let r;
    if (typeof CLOUD !== "undefined" && CLOUD.enabled) {
      try {
        /* the file lands in storage first, then the sheet goes away and the waiting
           screen takes over while the generation runs behind it */
        const row = await cloudUploadOnly(pickedFile);
        closeSheet();
        location.hash = "#/gen/" + row.id;
        return;
      } catch (e) { r = { ok: false, msg: String(e.message || e) }; }
    } else {
      r = await intakeAddFile(pickedFile);
    }
    if (!r.ok) {
      addBtn.disabled = false; addBtn.textContent = "أضف الملف";
      const e = ov.querySelector("#errOne");
      e.hidden = false; e.textContent = r.msg;
      return;
    }
    closeSheet();
    location.hash = "#/";
    route();
  });
}

function closeSheet() {
  document.getElementById("overlay").classList.remove("open");
  setTimeout(() => { document.getElementById("overlay").innerHTML = ""; }, 320);
}

function attachDemo(l) {
  /* nothing is fabricated here: if a shipped lecture matches, adopt its content;
     otherwise the lecture stays "working" until real content arrives. */
  const shipped = (window.__LECTURES || []).find(x => x && (x.id === l.id || (x.meta && x.meta.id === l.id)));
  if (shipped && typeof lecFromFile === "function") {
    const full = lecFromFile(shipped);
    l.status = "ready";
    l.placeholder = false;
    l.video = full.video;
    l.chapters = full.chapters;
    l.questions = full.questions;
    l.terms = full.terms;
    return;
  }
  l.status = "working";
  l.progress = 100;
}

function startGenerate() {
  const ov = document.getElementById("overlay");
  let sid = sheetPick.subjectId;
  if (sid === "__new") {
    const nm = (ov.querySelector("#newSubjName")?.value || "").trim() || "New Subject";
    const id = "sub-" + Date.now().toString(36);
    state.subjects.push({ id, name: nm, ar: "", code: "—" });
    sid = id;
  }
  const fname = sheetPick.file?.name || "محاضرة من نص";
  const title = fname.replace(/\.[a-z0-9]+$/i, "").replace(/[_-]+/g, " ").slice(0, 48) || "محاضرة جديدة";
  const lv = sheetPick.level || state.level;
  const lec = {
    id: "lec-" + Date.now().toString(36),
    subjectId: sid,
    title: title,
    ar: "مستوى " + lv,
    status: "working",
    placeholder: true,
    progress: 0,
    step: GEN_STEPS[0],
    level: lv,
    source: { name: fname, kind: sheetPick.kind || "text", pages: 0 },
    video: null,
    chapters: {},
    questions: {},
    terms: [],
    createdAt: new Date().toISOString()
  };
  state.lectures.push(lec);
  state.level = lv;
  save();
  closeSheet();
  location.hash = "#/gen/" + lec.id;
}

/* ---------------- generating ---------------- */
/* what the server actually says about this lecture. no invented percentage, no
   countdown: if the row says it is queued, the screen says it is queued. */
function genState(l) {
  const st = String(l.cloudStatus || "");
  const upd = Date.parse(l.cloudUpdatedAt || "");
  const mins = upd ? (Date.now() - upd) / 60000 : 0;
  if (st === "failed") {
    return { label: "الشرح وقف", line: l.cloudError ? String(l.cloudError).slice(0, 120) : "التوليد مردّش",
      sub: "الملف لسه محفوظ في حسابك. جرّب تاني من غير ما ترفعه من الأول.", retry: true };
  }
  if (st === "scheduled" || (l.cloudScheduledFor && st !== "ready" && st !== "audio_ready" && st !== "audio_partial" && st !== "audio_pending")) {
    /* the row may be scheduled for its own reason (the day's model quota, not the
       student's five): the row's own words win, the cap line is the fallback */
    const why = String(l.cloudError || "").trim();
    return { label: "بكرة", line: why || SB_DEFERRED,
      sub: "مش محتاج ترفع الملف تاني، والصفحة هتفتح الشرح لوحدها أول ما يبدأ.", retry: false };
  }
  if (st === "waiting" || st === "queued" || st === "pending" || !st) {
    return { label: "في الطابور", line: "الملف اتحفظ في حسابك، والشرح لسه ما بدأش",
      sub: "هيبدأ لوحده أول ما الخدمة تفضى. مش محتاج ترفع الملف تاني، والصفحة هتفتح الشرح لوحدها.", retry: false };
  }
  if (st === "processing") {
    if (mins > 12) {
      return { label: "خد وقت أطول من المتوقع", line: "التوليد واقف أطول من اللازم",
        sub: "الملف لسه محفوظ في حسابك. جرّب تاني، أو استنى شوية وافتح المحاضرة من ملفاتك.", retry: true };
    }
    return { label: "بيتشرح دلوقتي", line: "بيتشرح دلوقتي",
      sub: "التوليد بياخد وقته. سيب الصفحة مفتوحة، وهتفتح على الشرح لوحدها أول ما يخلص.", retry: false };
  }
  if (st === "audio_pending" || st === "audio_ready" || st === "audio_partial" || st === "ready") {
    return { label: "خلص", line: "الشرح جاهز", sub: "بيفتح على صفحة الشرح…", retry: false, player: true };
  }
  return { label: "بيتشرح دلوقتي", line: "بيتشرح دلوقتي", sub: "الملف في حسابك، والشرح هيظهر هنا لوحده.", retry: false };
}

function viewGen(id) {
  const l = byId(id);
  const sub = subjById(l?.subjectId);
  const g = genState(l);
  return `<div class="gen" id="genScreen">
    <div class="gen-top">
      <span class="mono">${esc(g.label)}${sub?.code ? " · " + esc(sub.code) : ""}</span>
      <h2>${esc(l?.title || "محاضرة جديدة")}</h2>
      <span class="gen-src">من ملف ${esc(l?.source?.name || "المحاضرة")}${l?.source?.pages ? ` · ${plural(l.source.pages, ["صفحة واحدة", "صفحتين", "صفحات", "صفحة"])}` : ""}</span>
    </div>
    <div class="gen-mid gen-wait">
      <p class="genstage" id="genStage">${esc(g.line)}</p>
      <p class="gen-what" id="genSub">${esc(g.sub)}</p>
      <div class="gen-foot" id="genFoot"></div>
    </div>
  </div>`;
}

function afterGen(id, resume) {
  const l = byId(id);
  if (!l) { location.hash = "#/"; return; }
  /* a lecture that lives in an account is only ever finished by its own row.
     nothing is attached from the bundle here, at any point, for any reason. */
  if (!l.cloud) { legacyGen(id, resume); return; }
  let stopped = false;
  let busy = false;

  function paintGen() {
    const g = genState(l);
    const stage = document.getElementById("genStage");
    const sub = document.getElementById("genSub");
    const foot = document.getElementById("genFoot");
    const top = document.querySelector("#genScreen .gen-top .mono");
    if (stage) stage.textContent = g.line;
    if (sub) sub.textContent = g.sub;
    if (top) top.textContent = g.label + (subjById(l.subjectId)?.code ? " · " + subjById(l.subjectId).code : "");
    if (!foot) return;
    if (g.player) {
      foot.innerHTML = `<a class="gen-cancel" href="${SB_PLAYER}" onclick="sbHandoffPlayer()" style="color:#8FE0B0">افتح الشرح</a>`;
      if (!afterGen._opened) {
        afterGen._opened = true;
        setTimeout(() => { if (location.hash.indexOf("#/gen/" + l.id) === 0) { sbHandoffPlayer(); window.location.href = SB_PLAYER; } }, 2500);
      }
      return;
    }
    if (g.retry) {
      foot.innerHTML = `<button class="gen-cancel" id="genRetry" style="color:#8FE0B0">جرّب تاني</button>`;
      const b = document.getElementById("genRetry");
      if (b) b.onclick = async () => {
        if (busy) return;
        busy = true;
        b.disabled = true; b.textContent = "بيحاول تاني…";
        try { await sbRequeue(l.id); } catch (e) { sbSetNote(l.id, String(e.message || e)); }
        busy = false;
        poll();
      };
    } else {
      foot.innerHTML = `<span class="gen-eta">الملف في حسابك</span>`;
    }
  }

  async function poll() {
    if (stopped) return;
    try {
      const rows = await sbRest("lectures?id=eq." + encodeURIComponent(id) + "&select=*");
      const row = rows && rows[0];
      if (row) {
        l.cloudStatus = row.status || l.cloudStatus;
        l.cloudUpdatedAt = row.updated_at || l.cloudUpdatedAt;
        l.cloudError = row.error || "";
        l.stateLine = sbRowLine(row);
        const hasScenes = Array.isArray(row.scenes) && row.scenes.length > 0;
        if (hasScenes) {
          stopped = true;
          await cloudSync();
          sbHandoffPlayer();
          window.location.href = SB_PLAYER;
          return;
        }
        paintGen();
      }
    } catch (e) { /* a failed poll leaves the last honest line on screen */ }
    setTimeout(poll, 4000);
  }

  paintGen();
  poll();
}

/* device-only lectures (no account) keep the old sample attach; never used for a cloud row */
function legacyGen(id, resume) {
  const l = byId(id);
  if (!l || l.cloud) return;
  const pctEl = document.getElementById("genPct");
  const arcEl = document.getElementById("genArc");
  const stageEl = document.getElementById("genStage");
  const CIRC = 2 * Math.PI * 88;
  const stepEls = [...document.querySelectorAll("#genSteps li")];
  const etaEl = document.getElementById("genEta");
  let start = resume ? Math.min(70, l.progress || 0) : 0;
  const DURATION = 13000;
  const t0 = performance.now() - (start / 100) * DURATION;
  const cancel = document.getElementById("genCancel");
  if (cancel) cancel.addEventListener("click", () => {
    l.status = "queued";
    save();
    location.hash = "#/s/" + l.subjectId;
  });
  function tick(now) {
    const p = Math.min(100, ((now - t0) / DURATION) * 100);
    if (pctEl) pctEl.textContent = String(Math.round(p));
    if (arcEl) arcEl.setAttribute("stroke-dashoffset", String(CIRC * (1 - p / 100)));
    if (stageEl && p < 100) stageEl.textContent = GEN_STEPS[Math.min(GEN_STEPS.length - 1, Math.floor((p / 100) * GEN_STEPS.length))];
    if (etaEl) etaEl.textContent = p >= 100 ? "خلص" : "";
    if (p < 100) requestAnimationFrame(tick);
    else { attachDemo(l); location.hash = "#/l/" + l.id; }
  }
  requestAnimationFrame(tick);
}

/* ---------------- player ---------------- */
function viewPlayer(id) {
  const l = byId(id);
  if (!l || statusOf(l) !== "ready") { location.hash = "#/"; return ""; }
  const s = subjById(l.subjectId);
  const lv = l.levels ? l.lv : state.level;
  return `<div class="cine">
    <div class="cine-head">
      <a class="iconbtn" href="#/s/${l.subjectId}">${IC.back}</a>
      <span class="mono" style="color:rgba(246,243,234,.42)">${esc(s?.name || "")}</span>
      <span style="width:38px"></span>
    </div>

    <div class="stage" id="stage">
      ${(!l.cloudVideo && (l.cloud || (l.scenes && l.scenes.length) || (typeof sbLoadPlan === "function" && sbLoadPlan(l.id))))
        ? `<div class="scstage" id="scStage"><div id="scHost"></div>
             <div class="scnav"><button id="scNext" aria-label="اللي بعده">‹</button>
             <button id="scPlay" class="scplay" aria-label="شغّل">شغّل</button>
             <span id="scCount" class="mono"></span>
             <button id="scPrev" aria-label="اللي قبله">›</button></div>
             ${((l.questions && l.questions[l.levels ? l.lv : state.level]) || []).length || (l.terms || []).length ? `<div class="sc-links">
               ${((l.questions && l.questions[l.levels ? l.lv : state.level]) || []).length ? `<a href="#/q/${l.id}">اختبر نفسك</a>` : ""}
               ${(l.terms || []).length ? `<button id="scTerms" type="button">المصطلحات</button>` : ""}
             </div>` : ""}</div>`
        : `<video id="vid" playsinline preload="metadata" poster="${posterForLec(l)}" src="${vSrc(l)}"></video>`}
      <div class="fsbar" id="fsbar">
        <button class="pp" id="fspp" aria-label="تشغيل">${IC.play}</button>
        <span class="time" id="fstime">0:00</span>
        <button class="fsexit" id="fsexit" aria-label="اقفل">&#10005;</button>
      </div>
    </div>

    <div class="finish" id="finish" hidden>
      <div class="finish-k">خلصت المحاضرة</div>
      <div class="finish-stats">
        ${(() => { const a = statCount((l.chapters?.[lv] || []).length, ["جزء واحد", "جزئين", "أجزاء", "جزءًا"]);
                   const q = statCount((l.questions?.[lv] || []).length, ["سؤال متوقع", "سؤالين متوقعين", "أسئلة متوقعة", "سؤال متوقع"]);
                   const m = statCount((l.terms || []).length, ["مصطلح واحد", "مصطلحين", "مصطلحات", "مصطلحًا"]);
                   return `<div><b>${a.num}</b><span>${a.label}</span></div><div><b>${q.num}</b><span>${q.label}</span></div>` + ((l.terms || []).length ? `<div><b>${m.num}</b><span>${m.label}</span></div>` : ""); })()}
      </div>
      <div class="finish-btns">
        <button id="finishQa" class="finish-main">اختبر نفسك</button>
        <button id="finishAgain">من الأول</button>
        <button id="finishFs">ملء الشاشة</button>
      </div>
      ${nextLec(l) ? `<a class="finish-next" href="#/l/${nextLec(l).id}">
        <span class="mono">بعدها</span>
        <span class="fn-t">${esc(nextLec(l).title)}</span>
        <span class="fn-m">${esc(nextLec(l).ar || "")} · ${fmt(dur(nextLec(l)))}</span>
      </a>` : ""}
    </div>
    <div class="ctrl">
      <button class="pp" id="pp" aria-label="تشغيل">${IC.play}</button>
      <div class="scrub" id="scrub"><div class="track"><div class="buf" id="buf"></div><div class="fill" id="fill"></div></div></div>
      <span class="time" id="time">0:00 / ${fmt(dur(l))}</span>
      <button class="skip" id="skip" aria-label="الجزء اللي بعده"><svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13" style="transform:scaleX(-1)"><path d="M6 5.5v13l9-6.5-9-6.5Z"/><rect x="16" y="5.5" width="2.4" height="13" rx="1"/></svg></button>
      <button class="rate" id="rate">1×</button>
    </div>

    <div class="nowbar"><span class="vtick" id="vtick"></span></div>

    <div class="phead">
      ${(() => { const s = String(l.source?.name || "").trim();
        /* only a real document belongs here; pipeline build metadata is not a student's business */
        const isDoc = /\.(pdf|pptx|ppt|docx|doc|txt|md)$/i.test(s);
        return isDoc ? `<span class="mono" style="display:inline-block">محاضرة · <span style="direction:ltr;unicode-bidi:isolate">${esc(s)}</span></span>` : "";
      })()}
      <h1>${esc(l.title)}</h1>
      <p class="ar">${esc(l.ar || "")}</p>
      <div class="pmeta">
        <span class="chip green">${plural(l.questions?.[lv]?.length || 0, ["سؤال متوقع", "سؤالين متوقعين", "أسئلة متوقعة", "سؤال متوقع"])}</span>
        <span class="chip">${plural(l.chapters?.[lv]?.length || 0, ["جزء واحد", "جزئين", "أجزاء", "جزء"])}</span>
      </div>
    </div>

    ${l.levels ? `<div class="lvlrow">
      <span class="lbl">مستوى الشرح</span>
      ${l.levels ? `<div class="lvlswitch" id="lvlSwitch" role="group" aria-label="مستوى الشرح">
        ${[18, 12].filter(x => l.levels[x]).map(x => `<button data-lv="${x}" class="${lv === x ? "on" : ""}">${esc(l.levels[x].lvlLabel || levelLabel(x))}</button>`).join("")}
      </div>` : ""}</div>` : ""}

    <div class="ix-sec"><h2 class="ix-h">المحتوى</h2><div class="toc" id="toc"></div></div>
    <div class="ix-sec"><h2 class="ix-h">النص</h2><div class="doc" id="doc"></div></div>
    ${(l.terms || []).length ? `<div class="ix-sec"><h2 class="ix-h">المصطلحات</h2><div id="termsSec"></div></div>` : ""}
    ${(l.questions?.[lv] || []).length ? `<div class="ix-sec"><h2 class="ix-h">الأسئلة المتوقعة</h2><div id="qaSec"></div></div>
      <a class="qz-link" href="#/q/${l.id}">اختبر نفسك · ${plural((l.questions?.[lv] || []).length, ["سؤال واحد", "سؤالين", "أسئلة", "سؤال"])}</a>` : ""}
    ${(l.placeholder === true) ? `<div class="notebar">الفيديو ده عيّنة من محاضرة تانية. التوليد الفعلي من ملفك لسه مش متوصل — الشكل والتدفق هو اللي بتشوفه دلوقتي.</div>` : ""}
  </div>`;
}

/* a cloud lecture with a plan plays scenes: the plan is the lecture, the audio comes later */
function wireScenes(l) {
  /* the row is the truth: scenes jsonb holds what the function produced and what the
     voicing job wrote back. the cached plan is only a fallback for a lecture mid-flight. */
  const rowScenes = Array.isArray(l.scenes) && l.scenes.length ? l.scenes : null;
  const chs = Array.isArray(l.chapters) ? l.chapters : ((l.chapters && (l.chapters[18] || l.chapters[12])) || []);
  const plan = rowScenes ? { scenes: rowScenes, chapters: chs } : sbLoadPlan(l.id);
  const scenes = (typeof scPlanScenes === "function" ? scPlanScenes(plan) : []);
  if (!scenes.length) return;
  const host = document.getElementById("scHost");
  const count = document.getElementById("scCount");
  const prev = document.getElementById("scPrev");
  const next = document.getElementById("scNext");
  /* a row refresh re-mounts this view. the student's place belongs to the lecture, not
     to the DOM node, so it is remembered per lecture and put back after a re-render.
     playback resumes only when it was playing a moment ago: reopening a lecture later
     starts where he stopped, but does not start talking at him. */
  const memo = (window.__SC_POS = window.__SC_POS || {})[l.id] || null;
  let i = memo && Number.isFinite(memo.i) ? Math.max(0, Math.min(memo.i, scenes.length - 1)) : 0;
  let playing = !!(memo && memo.playing && (Date.now() - (memo.at || 0) < 10000));
  let timer = null, audio = null;
  function remember() {
    (window.__SC_POS = window.__SC_POS || {})[l.id] = { i: i, playing: playing, at: Date.now() };
  }

  /* one clip per scene. the path in the row may be a storage path or a full url;
     whatever it is, it is signed once and remembered for this lecture */
  const signedUrl = {};
  const clipAt = {};
  function sceneAudio(sc) {
    return String((sc && (sc.audio || sc.audio_path || sc.audio_url || sc.audio_clip || sc.clip)) || "");
  }
  function clipUrl(sc) {
    const raw = sceneAudio(sc);
    if (!raw) return Promise.resolve("");
    if (/^https?:|^blob:/.test(raw)) return Promise.resolve(raw);
    if (signedUrl[raw]) return Promise.resolve(signedUrl[raw]);
    if (typeof sbSignPath !== "function" || !l.cloud) return Promise.resolve(raw);
    return sbSignPath(raw, 3600).then(u => { signedUrl[raw] = u || raw; return signedUrl[raw]; }).catch(() => raw);
  }
  /* only the next scene is fetched ahead: a student who stops halfway pays for the
     scene he is on and the one after it, not the whole lecture */
  function prefetchNext() {
    const nxt = (plan.scenes || [])[i + 1];
    if (!nxt) return;
    if (clipAt[i + 1] || !sceneAudio(nxt)) return;
    clipUrl(nxt).then(u => {
      if (!u || clipAt[i + 1]) return;
      const a = new Audio();
      a.preload = "auto";
      a.src = u;
      clipAt[i + 1] = a;
    });
  }

  function stopAll() {
    if (timer) { clearTimeout(timer); timer = null; }
    if (audio) { try { audio.pause(); } catch (e) {} }
    if (window.speechSynthesis) { try { window.speechSynthesis.cancel(); } catch (e) {} }
  }

  function advance() {
    if (i < scenes.length - 1) { i++; paint(); }
    else { playing = false; paintPlay(); }
  }

  function paintPlay() {
    const b = document.getElementById("scPlay");
    if (b) b.textContent = playing ? "إيقاف" : "شغّل";
  }

  /* the phone voice is a stand-in until the voiced mp3 arrives. it is only ever the
     Egyptian voice: an MSA reading of Egyptian lines reads as a different product, so
     when the device has no ar-EG voice we stay silent and let the scene advance on time. */
  function egVoice() {
    if (!window.speechSynthesis) return null;
    const vs = window.speechSynthesis.getVoices() || [];
    return vs.filter(v => /^ar[-_]?eg/i.test(String(v.lang || "").replace(/[-_]/g, "-")))[0] || null;
  }

  function speakScene(sc) {
    const text = String(sc.narration || "").trim();
    const v = egVoice();
    if (!text || !v) { armTimer(Number(sc.duration_sec) || 12); return; }
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.voice = v; u.lang = v.lang;
      u.onend = () => { if (playing) advance(); };
      u.onerror = () => { if (playing) armTimer(Number(sc.duration_sec) || 12); };
      window.speechSynthesis.speak(u);
    } catch (e) { armTimer(Number(sc.duration_sec) || 12); }
  }

  function startAudio() {
    const sc = plan.scenes[i] || {};
    if (!sceneAudio(sc)) { speakScene(sc); prefetchNext(); return; }
    clipUrl(sc).then(url => {
      if (!url) { speakScene(sc); return; }
      const a = clipAt[i] || new Audio();
      clipAt[i] = a;
      if (a.src !== url) a.src = url;
      a.onended = () => { if (playing) advance(); };
      a.onerror = () => { if (playing) armTimer(Number(sc.duration_sec) || 12); };
      audio = a;
      const p = a.play();
      if (p && p.catch) p.catch(() => { if (playing) armTimer(Number(sc.duration_sec) || 12); });
      prefetchNext();
    }).catch(() => { if (playing) armTimer(Number(sc.duration_sec) || 12); });
  }

  function armTimer(sec) {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => { if (playing) advance(); }, Math.max(3, sec) * 1000);
  }

  function paint() {
    stopAll();
    const sc = (plan.scenes || [])[i] || {};
    /* chapters carry id, title, summary; the app's own chapter rows carry t and title.
       when the row has no ids, the scenes' own order decides which chapter a scene belongs to */
    const chList = plan.chapters || [];
    const chIds = [];
    (plan.scenes || []).forEach(s => { const k = String(s.chapter_id); if (chIds.indexOf(k) < 0) chIds.push(k); });
    const ch = chList.find(c => String(c.id) === String(sc.chapter_id)) || chList[chIds.indexOf(String(sc.chapter_id))] || {};
    scRenderScene(Object.assign({}, sc, { heading: sc.heading || (ch && ch.title) || "" }), host);
    remember();
    if (count) count.textContent = (i + 1) + " / " + scenes.length;
    if (prev) prev.disabled = i === 0;
    if (next) next.disabled = i === scenes.length - 1;
    paintPlay();
    if (playing) startAudio();
  }

  /* a scene lecture hides the sections below the stage, so the quiz and the terms
     get their own way in from under the scene bar */
  /* the terms are drawn here, not by unhiding the sections below: those are empty on a
     scene lecture, and empty headings read as a broken page */
  const termsBtn = document.getElementById("scTerms");
  if (termsBtn) termsBtn.onclick = () => {
    const open = document.getElementById("scTermsBox");
    if (open) { open.remove(); termsBtn.textContent = "المصطلحات"; return; }
    const box = document.createElement("div");
    box.id = "scTermsBox";
    box.className = "sc-terms-box";
    box.innerHTML = (l.terms || []).map(t => `<div class="trow"><b dir="ltr">${esc(t.en)}</b><span>${esc(t.ar)}</span></div>`).join("");
    const links = document.querySelector(".sc-links");
    if (links && links.parentNode) links.parentNode.insertBefore(box, links.nextSibling);
    termsBtn.textContent = "اقفل المصطلحات";
  };
  const playBtn = document.getElementById("scPlay");
  if (playBtn) playBtn.onclick = () => {
    playing = !playing;
    remember();
    paintPlay();
    if (playing) startAudio(); else stopAll();
  };
  if (prev) prev.onclick = () => { if (i > 0) { i--; paint(); } };
  if (next) next.onclick = () => { if (i < scenes.length - 1) { i++; paint(); } };
  paint();
  /* a card can ask for the terms directly: #/l/<id>?terms=1 */
  if (/terms=1/.test(location.hash)) {
    const tb = document.getElementById("scTerms");
    if (tb) setTimeout(() => tb.click(), 150);
  }
}

function afterPlayer(id) {
  const l = byId(id);
  /* an account lecture is scenes and clips only: there is no video file in it and no
     code path here that should look for one */
  if (l && l.cloud && !l.cloudVideo) { wireScenes(l); return; }
  const vid = document.getElementById("vid");
  if (!vid && document.getElementById("scStage") && l) { wireScenes(l); return; }
  if (l && l.cloud && vid && typeof sbSignPath === "function") {
    const raw = String(l.video && l.video.src || "");
    if (raw && !/^https?:|^blob:/.test(raw)) {
      sbSignPath(raw, 3600).then(u => { if (u && vid.isConnected) { vid.src = u; vid.load(); } });
    }
    const pos = String(l.video && l.video.poster || "");
    if (pos && !/^https?:|^blob:/.test(pos)) {
      sbSignPath(pos, 3600).then(u => { if (u && vid.isConnected) vid.poster = u; });
    }
  }
  const stage = document.getElementById("stage");
  const fill = document.getElementById("fill");
  const buf = document.getElementById("buf");
  const time = document.getElementById("time");
  const pp = document.getElementById("pp");
  const rateBtn = document.getElementById("rate");
  const lv = state.level;
  let tab = "video";
  const rates = [1, 1.25, 1.5, 2];
  let ri = 0;

  const seekTo = t => { try { vid.currentTime = t; } catch (e) {} };

  const pend = window.__SEEK;
  if (pend && pend.id === l.id) {
    window.__SEEK = null;
    const jump = () => { seekTo(pend.t + 0.05); vid.pause(); };
    if (vid.readyState >= 1) jump();
    else vid.addEventListener("loadedmetadata", jump, { once: true });
  }

  function paintChapters() {
    const chapters = l.chapters?.[state.level] || [];
    const cur = vid.currentTime || 0;
    let active = 0;
    chapters.forEach((c, i) => { if (cur >= c.t) active = i; });
    document.querySelectorAll(".toc-row").forEach((el, i) => el.classList.toggle("on", i === active));
    let curBeat = null;
    document.querySelectorAll(".doc-row").forEach(el => { if (Number(el.dataset.t) <= cur + 0.15) curBeat = el; el.classList.remove("cur"); });
    if (curBeat) curBeat.classList.add("cur");
    return active;
  }

  function chaptersHTML() {
    const chapters = l.chapters?.[state.level] || [];
    return chapters.map((c, i) => {
      /* beats can start inside the same second: one line per second, not two rows reading 0:01 */
      const merged = [];
      (c.beats || []).forEach(b => {
        const sec = Math.floor(b.t);
        const last = merged[merged.length - 1];
        if (last && last.sec === sec) last.texts.push(b.text);
        else merged.push({ sec, t: b.t, texts: [b.text] });
      });
      const lines = merged.map(m => `<button class="beat" data-t="${m.t}">
          <span class="bt">${m.texts.map(mathHTML).join(" ")}</span>
          <span class="bs">${fmt(m.t)}</span>
        </button>`).join("");
      return `<div class="chap" data-t="${c.t}" data-i="${i}">
        <button class="chap-h" data-t="${c.t}">
          <span class="t">${fmt(c.t)}</span>
          <span class="c"><b>${String(i + 1).padStart(2, "0")} · ${bidi(esc(c.title))}</b>${c.text ? `<p>${mathHTML(c.text)}</p>` : ""}</span>
        </button>
        ${lines ? `<span class="beats">${lines}</span>` : ""}
      </div>`;
    }).join("");
  }
  function seenKey() { return l.id + ":" + state.level; }
  function seenSet() {
    state.qaSeen = state.qaSeen || {};
    if (!Array.isArray(state.qaSeen[seenKey()])) state.qaSeen[seenKey()] = [];
    return state.qaSeen[seenKey()];
  }
  function qaHTML() {
    const qs = l.questions?.[l.levels ? l.lv : state.level] || [];
    const seen = seenSet();
    const cards = qs.map((q, i) => {
      const open = seen.indexOf(i) >= 0;
      return `<div class="qa${open ? " open" : ""}" data-i="${i}">
      <button class="qa-h"><span class="n">${String(i + 1).padStart(2, "0")}</span><span class="q">${mathHTML(q.q)}</span><span class="cv">${IC.down}</span></button>
      <div class="qa-b">
        <div class="anslab">الإجابة</div>
        <div class="ans">${mathHTML(q.a)}</div>
        <div class="why"><span class="whylab">ليه؟ </span>${mathHTML(q.why)}</div>
        ${q.at_sec != null ? `<button class="qa-hear" data-t="${q.at_sec}">اسمع الجزء: ${bidi(esc(chapterAtFor(l, q.at_sec)?.title || "اللي بيجاوب عليه"))}</button>` : ""}
      </div>
    </div>`;
    }).join("");
    return `<div class="qhead">
      <div><h3>الأسئلة المتوقعة</h3><span class="sub">اضغط على السؤال تشوف الإجابة والسبب. الأسئلة دي متوقعة من المحاضرة نفسها.</span></div>
      <span class="qcount" id="qcount">${seen.length} من ${qs.length}</span>
    </div>
    <div class="qbar"><i id="qfill" style="width:${qs.length ? Math.round((seen.length / qs.length) * 100) : 0}%"></i></div>
    ${cards}
    <button class="qall" id="qall">${seen.length === qs.length && qs.length ? "اقفل الكل" : "افتح الكل"}</button>`;
  }
  function termWhere(en) {
    const chs = l.chapters?.[state.level] || [];
    const k = (en || "").toLowerCase();
    const i = chs.findIndex(c => (c.text || "").toLowerCase().includes(k) || (c.title || "").toLowerCase().includes(k));
    return i >= 0 ? { i, t: chs[i].t, title: chs[i].title } : null;
  }
  function termsHTML() {
    const terms = l.terms || [];
    if (!terms.length) {
      return `<div class="tempty"><b>المحاضرة دي مفيش فيها مصطلحات لسه</b><p>المصطلحات بتتجمّع من شرح المحاضرة نفسها. لما تكون موجودة هتلاقيها هنا: الكلمة بالإنجليزي، معناها بالمصري، والجزء اللي بتتشرح فيه.</p></div>`;
    }
    const chs = l.chapters?.[state.level] || [];
    const cards = terms.map(t => {
      const w = (t.part && t.t != null)
        ? { i: t.part - 1, t: t.t, title: chs[t.part - 1]?.title || "" }
        : termWhere(t.en);
      return `<div class="tcard" data-en="${esc(t.en)}">
        <b class="ten" dir="ltr">${esc(t.en)}</b>
        <span class="tar">${esc(t.ar)}</span>
        ${w ? `<button class="twhere" data-t="${w.t}"><span class="mono">${String(w.i + 1).padStart(2, "0")}</span><span>${bidi(esc(w.title))}</span><span class="mono">${fmt(w.t)}</span></button>` : ""}
      </div>`;
    }).join("");
    return `<div class="qhead">
      <div><h3>مصطلحات المحاضرة</h3><span class="sub">عندك ${(() => { const t = statCount(terms.length, ["مصطلح واحد", "مصطلحين", "مصطلحات", "مصطلحًا"]); return (t.num ? t.num + " " : "") + t.label; })()}، كل واحد بمعناه بالمصري والجزء اللي بيتشرح فيه. اضغط الجزء تسمعه من هناك.</span></div>
    </div>
    ${cards}`;
  }

  function tocHTML() {
    const chs = l.chapters?.[l.levels ? l.lv : state.level] || [];
    return chs.map((c, i) => `<button class="toc-row" data-t="${c.t}">
      <span class="tt">${fmt(c.t)}</span>
      <span class="tx">${bidi(esc(c.title))}</span>
      <span class="tn">${String(i + 1).padStart(2, "0")}</span>
    </button>`).join("");
  }
  function docHTML() {
    const chs = l.chapters?.[l.levels ? l.lv : state.level] || [];
    const rows = [];
    chs.forEach(c => {
      (c.beats || []).forEach(b => {
        const sec = Math.floor(b.t);
        const last = rows[rows.length - 1];
        if (last && last.sec === sec) { last.texts.push(b.text); return; }
        rows.push({ sec, t: b.t, texts: [b.text] });
      });
    });
    return rows.map(r => `<button class="doc-row" data-t="${r.t}">
      <span class="tt">${fmt(r.t)}</span>
      <span class="tx">${r.texts.map(mathHTML).join(" ")}</span>
    </button>`).join("");
  }
  function paintPanel() {
    const toc = document.getElementById("toc");
    const doc = document.getElementById("doc");
    if (toc) toc.innerHTML = tocHTML();
    if (doc) doc.innerHTML = docHTML();
    const ts = document.getElementById("termsSec");
    if (ts) ts.innerHTML = termsHTML();
    const qa = document.getElementById("qaSec");
    if (qa) qa.innerHTML = qaHTML();
    bindSections();
  }
  function bindSections() {
    document.querySelectorAll(".toc-row, .doc-row").forEach(el => el.addEventListener("click", e => {
      e.stopPropagation();
      seekTo(Number(el.dataset.t) + 0.05);
      play();
    }));
    document.querySelectorAll(".twhere").forEach(b => b.addEventListener("click", () => {
      seekTo(Number(b.dataset.t) + 0.05);
      play();
    }));
    document.querySelectorAll(".qa-hear").forEach(b => b.addEventListener("click", e => {
      e.stopPropagation();
      goSeek(l.id, b.dataset.t);
    }));
    const qs = l.questions?.[l.levels ? l.lv : state.level] || [];
    const countEl = document.getElementById("qcount");
    const fillEl = document.getElementById("qfill");
    const allBtn = document.getElementById("qall");
    function sync() {
      const seen = seenSet();
      if (countEl) countEl.textContent = seen.length + " من " + qs.length;
      if (fillEl) fillEl.style.width = (qs.length ? Math.round((seen.length / qs.length) * 100) : 0) + "%";
      if (allBtn) allBtn.textContent = (qs.length && seen.length === qs.length) ? "اقفل الكل" : "افتح الكل";
    }
    document.querySelectorAll(".qa-h").forEach(h => h.addEventListener("click", () => {
      const card = h.parentElement;
      const i = Number(card.dataset.i);
      card.classList.toggle("open");
      const seen = seenSet();
      const at = seen.indexOf(i);
      if (card.classList.contains("open") && at < 0) seen.push(i);
      if (!card.classList.contains("open") && at >= 0) seen.splice(at, 1);
      save();
      sync();
    }));
    if (allBtn) allBtn.addEventListener("click", () => {
      const seen = seenSet();
      const openAll = !(qs.length && seen.length === qs.length);
      document.querySelectorAll(".qa").forEach(card => card.classList.toggle("open", openAll));
      state.qaSeen[seenKey()] = openAll ? qs.map((_, i) => i) : [];
      save();
      sync();
    });
    sync();
  }
  function paintPanel_old() {
    const p = document.getElementById("panel");
    if (!p) return;
    p.innerHTML = "";
    if (tab === "video") {
      paintChapters();
      p.querySelectorAll(".chap-h, .beat").forEach(el => el.addEventListener("click", e => {
        e.stopPropagation();
        seekTo(Number(el.dataset.t) + 0.05);
        play();
      }));
    }
    if (tab === "terms") {
      p.querySelectorAll(".twhere").forEach(b => b.addEventListener("click", () => {
        const vt = document.querySelector('[data-tab="video"]');
        if (vt) vt.click();
        seekTo(Number(b.dataset.t) + 0.05);
        play();
      }));
    }
    if (tab === "qa") {
      p.querySelectorAll(".qa-hear").forEach(b => b.addEventListener("click", e => {
        e.stopPropagation();
        goSeek(l.id, b.dataset.t);
      }));
      const qs = l.questions?.[l.levels ? l.lv : state.level] || [];
      const countEl = document.getElementById("qcount");
      const fillEl = document.getElementById("qfill");
      const allBtn = document.getElementById("qall");
      function sync() {
        const seen = seenSet();
        if (countEl) countEl.textContent = seen.length + " من " + qs.length;
        if (fillEl) fillEl.style.width = (qs.length ? Math.round((seen.length / qs.length) * 100) : 0) + "%";
        if (allBtn) allBtn.textContent = (qs.length && seen.length === qs.length) ? "اقفل الكل" : "افتح الكل";
      }
      p.querySelectorAll(".qa-h").forEach(h => h.addEventListener("click", () => {
        const card = h.parentElement;
        const i = Number(card.dataset.i);
        card.classList.toggle("open");
        const seen = seenSet();
        const at = seen.indexOf(i);
        if (card.classList.contains("open") && at < 0) seen.push(i);
        if (!card.classList.contains("open") && at >= 0) seen.splice(at, 1);
        save();
        sync();
      }));
      if (allBtn) allBtn.addEventListener("click", () => {
        const seen = seenSet();
        const openAll = !(qs.length && seen.length === qs.length);
        p.querySelectorAll(".qa").forEach(card => card.classList.toggle("open", openAll));
        state.qaSeen[seenKey()] = openAll ? qs.map((_, i) => i) : [];
        save();
        sync();
      });
      sync();
    }
  }

  function play() {
    const p = vid.play();
    if (p && p.catch) p.catch(() => {});
    stage.classList.add("playing");
    pp.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><rect x="7" y="5.5" width="3.6" height="13" rx="1"/><rect x="13.4" y="5.5" width="3.6" height="13" rx="1"/></svg>';
  }
  function pause() {
    vid.pause();
    stage.classList.remove("playing");
    pp.innerHTML = IC.play;
  }
  const rail = document.getElementById("rail");
  let railAt = -1;
  function paintRail() {
    if (!rail) return;
    const chs = l.chapters?.[state.level] || [];
    let ai = 0;
    chs.forEach((c, i) => { if ((vid.currentTime || 0) >= c.t) ai = i; });
    if (ai === railAt) return;
    railAt = ai;
    [...rail.children].forEach((el, i) => {
      el.classList.toggle("on", i === ai);
      el.classList.toggle("done", i < ai);
    });
    const act = rail.children[ai];
    if (act) act.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }
  if (rail) {
    rail.querySelectorAll(".rpill").forEach(el => el.addEventListener("click", () => {
      seekTo(Number(el.dataset.t) + 0.05);
      play();
    }));
  }
  const skipBtn = document.getElementById("skip");
  if (skipBtn) skipBtn.addEventListener("click", () => {
    const chs = l.chapters?.[state.level] || [];
    const cur = vid.currentTime || 0;
    const nxt = chs.find(c => c.t > cur + 0.6);
    if (nxt) { seekTo(nxt.t + 0.05); play(); }
  });
  const finishCard = document.getElementById("finish");
  vid.addEventListener("ended", () => {
    stage.classList.remove("playing");
    if (vtick) { clearTimeout(vtickTimer); vtick.classList.remove("on"); }
    if (finishCard) {
      finishCard.hidden = false;
      setTimeout(() => finishCard.scrollIntoView({ block: "nearest", behavior: "smooth" }), 250);
    }
  });
  if (finishCard) {
    const fq = document.getElementById("finishQa");
    const fa = document.getElementById("finishAgain");
    if (fq) fq.addEventListener("click", () => { location.hash = "#/q/" + l.id; });
    if (fa) fa.addEventListener("click", () => { seekTo(0); play(); finishCard.scrollIntoView({ block: "start", behavior: "smooth" }); });
    const ffs = document.getElementById("finishFs");
    if (ffs) ffs.addEventListener("click", () => fsEnter());
  }
  paintRail();

  /* ---- fullscreen stage: tap the video, tap again to come back ---- */
  let fsOn = false;
  const stageHome = stage.parentElement;
  let stageAnchor = stage.nextElementSibling;
  function fsEnter() {
    if (fsOn) return;
    fsOn = true;
    stageAnchor = stage.nextElementSibling;
    document.body.appendChild(stage); // outside any transformed ancestor, so fixed = viewport
    stage.classList.add("fs");
    document.documentElement.classList.add("fs-lock");
    try { if (stage.requestFullscreen) stage.requestFullscreen().catch(() => {}); } catch (e) {}
    try { if (screen.orientation && screen.orientation.lock) screen.orientation.lock("landscape").catch(() => {}); } catch (e) {}
    try { history.pushState({ fs: 1 }, ""); } catch (e) {}
  }
  function fsExit() {
    if (!fsOn) return;
    fsOn = false;
    stage.classList.remove("fs");
    if (stageHome && stage.parentElement !== stageHome) stageHome.insertBefore(stage, stageAnchor);
    document.documentElement.classList.remove("fs-lock");
    try { if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {}); } catch (e) {}
    try { if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock(); } catch (e) {}
  }
  window.addEventListener("popstate", () => fsExit());
  vid.addEventListener("click", () => { if (fsOn) fsExit(); else fsEnter(); });
  const fspp = document.getElementById("fspp");
  const fstime = document.getElementById("fstime");
  const fsExitBtn = document.getElementById("fsexit");
  if (fspp) fspp.addEventListener("click", e => { e.stopPropagation(); vid.paused ? play() : pause(); });
  if (fsExitBtn) fsExitBtn.addEventListener("click", e => { e.stopPropagation(); fsExit(); });
  const endfs = document.getElementById("endfs");


  /* ---- in-video ticker: part title + the English term in it ---- */
  const vtick = document.getElementById("vtick");
  let vtickAt = -1, vtickTimer = null;
  function latinTerm(txt) {
    const m = (txt || "").match(/[A-Za-z][A-Za-z0-9 \-\/]{2,26}/);
    return m ? m[0].trim().replace(/[\s\-\/\.]+$/, "") : "";
  }
  function paintTick() {
    if (!vtick) return;
    const chs = l.chapters?.[state.level] || [];
    let ai = 0;
    chs.forEach((c, i) => { if ((vid.currentTime || 0) >= c.t) ai = i; });
    if (ai === vtickAt) return;
    vtickAt = ai;
    const c = chs[ai];
    if (!c) return;
    const own = (l.terms || []).find(t => t.part === ai + 1);
    const term = own ? own.en : latinTerm(c.text);
    vtick.dataset.term = term || "";
    vtick.innerHTML = `<span class="vt-n">${String(ai + 1).padStart(2, "0")}</span><span class="vt-t">${bidi(esc(c.title))}</span>${term ? `<span class="vt-e"><span class="vt-go">مصطلح</span><span dir="ltr">${esc(term)}</span></span>` : ""}`;
    vtick.classList.add("on");
    clearTimeout(vtickTimer);
    vtickTimer = setTimeout(() => vtick.classList.remove("on"), 4200);
  }
  paintTick();
  if (vtick) vtick.addEventListener("click", e => {
    e.stopPropagation();
    const want = (vtick.dataset.term || "").toLowerCase();
    const tt = document.querySelector('[data-tab="terms"]');
    if (!tt) return;
    tt.click();
    if (!want) return;
    // the tab switch re-renders the panel, so wait for the cards to exist
    let tries = 0;
    const mark = () => {
      const cards = [...document.querySelectorAll(".tcard")];
      if (!cards.length && tries++ < 8) return setTimeout(mark, 90);
      const card = cards.find(c => (c.dataset.en || "").toLowerCase() === want)
        || cards.find(c => want.includes((c.dataset.en || "").toLowerCase()))
        || cards.find(c => (c.dataset.en || "").toLowerCase().includes(want));
      if (!card) return;
      card.classList.add("hit");
      card.scrollIntoView({ block: "center", behavior: "smooth" });
      setTimeout(() => card.classList.remove("hit"), 2800);
    };
    setTimeout(mark, 60);
  });

  const bp = document.getElementById("bigplay");
  if (bp) bp.addEventListener("click", play);
  pp.addEventListener("click", () => (vid.paused ? play() : pause()));
  vid.addEventListener("play", () => { stage.classList.add("playing"); });
  vid.addEventListener("pause", () => { stage.classList.remove("playing"); pp.innerHTML = IC.play; });
  vid.addEventListener("timeupdate", () => {
    const d = vid.duration || dur(l);
    const p = Math.min(1, vid.currentTime / d);
    if (fill) fill.style.width = (p * 100) + "%";
    if (time) time.textContent = fmt(vid.currentTime) + " / " + fmt(d);
    if (tab === "video") paintChapters();
    paintRail();
    paintTick();
    if (fstime) fstime.textContent = fmt(vid.currentTime) + " / " + fmt(d);
    const chs = l.chapters?.[state.level] || [];
    let ai = 0;
    chs.forEach((c, i) => { if ((vid.currentTime || 0) >= c.t) ai = i; });
    const numEl = document.getElementById("nowchapNum"), ttlEl = document.getElementById("nowchapTitle");
    if (numEl && chs[ai]) numEl.textContent = String(ai + 1).padStart(2, "0");
    if (ttlEl && chs[ai]) ttlEl.textContent = chs[ai].title;
    state.progress = state.progress || {};
    state.progress[pk(l)] = p;
    if (Math.floor(vid.currentTime) % 5 === 0) save();
  });
  vid.addEventListener("progress", () => {
    if (!vid.buffered.length) return;
    const d = vid.duration || 1;
    if (buf) buf.style.width = (vid.buffered.end(vid.buffered.length - 1) / d * 100) + "%";
  });
  document.getElementById("scrub").addEventListener("click", e => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = 1 - (e.clientX - r.left) / r.width; // RTL: progress grows right-to-left
    seekTo(Math.max(0, Math.min(1, x)) * (vid.duration || dur(l)));
  });
  rateBtn.addEventListener("click", () => {
    ri = (ri + 1) % rates.length;
    vid.playbackRate = rates[ri];
    rateBtn.textContent = rates[ri] + "×";
  });

  document.querySelectorAll("#lvlSwitch [data-lv]").forEach(b => b.addEventListener("click", () => {
    const nv = Number(b.dataset.lv);
    if (!l.levels || !l.levels[nv] || nv === l.lv) return;
    applyLevel(l, nv);
    save();
    if (typeof document.startViewTransition === "function") document.startViewTransition(route);
    else route();
  }));
  document.querySelectorAll("#lvlSeg [data-level]").forEach(b => b.addEventListener("click", () => {
    const nv = Number(b.dataset.level);
    if (nv === state.level) return;
    state.level = nv;
    save();
    document.querySelectorAll("#lvlSeg [data-level]").forEach(x => x.classList.toggle("on", x === b));
    const hint = document.getElementById("lvlHint");
    if (hint) hint.textContent = nv === 12 ? "شرح مبسّط — أهدى وأبسط" : "شرح كامل — بالمصطلحات";
    const p = document.getElementById("panel");
    if (p) { p.style.opacity = ".25"; }
    setTimeout(() => { paintPanel(); if (p) p.style.opacity = "1"; }, 420);
  }));
  function drawTicks() {
    const d = vid.duration || dur(l);
    const track = document.querySelector(".scrub .track");
    if (!track || !d) return;
    track.querySelectorAll(".ctick").forEach(t => t.remove());
    (l.chapters?.[state.level] || []).forEach(c => {
      const s = document.createElement("span");
      s.className = "ctick";
      s.style.right = ((c.t / d) * 100) + "%";
      track.appendChild(s);
    });
  }
  vid.addEventListener("loadedmetadata", drawTicks, { once: true });
  drawTicks();

  paintPanel();
  if (state.progress[pk(l)] > 0.02) {
    vid.addEventListener("loadedmetadata", () => seekTo(state.progress[pk(l)] * (vid.duration || dur(l))), { once: true });
  }
}

/* which chapter holds a given second - shared by the player, the questions tab and the quiz */
function chapterAtFor(l, t) {
  const chs = l.chapters?.[18] || [];
  let hit = null;
  chs.forEach(c => { if (Number(t) >= c.t - 0.5) hit = c; });
  return hit;
}

/* ---------------- quiz: اختبر نفسك ---------------- */
function quizStore() { state.quiz = state.quiz || {}; return state.quiz; }
function quizResult(l) {
  const r = quizStore()[pk(l) + "-" + (l.levels ? l.lv : state.level)];
  return r && r.total ? r : null;
}

function viewQuiz(id) {
  const l = byId(id);
  if (!l || statusOf(l) !== "ready") { location.hash = "#/"; return ""; }
  const qs = l.questions?.[l.levels ? l.lv : state.level] || [];
  const head = `<div class="cine-head">
      <a class="iconbtn" href="#/l/${l.id}">${IC.back}</a>
      <span class="qz-kicker">اختبر نفسك</span>
      <span style="width:38px"></span>
    </div>`;
  if (!qs.length) {
    return `<div class="cine">${head}<div class="qz-empty">
      <b>المحاضرة دي مفيش فيها أسئلة لسه</b>
      <p>الأسئلة المتوقعة بتتطلع من المحاضرة نفسها، وبتتغير مع مستوى الشرح.</p>
      <a class="qz-back" href="#/l/${l.id}">ارجع للشرح</a>
    </div></div>`;
  }
  return `<div class="cine">${head}
    <div class="qz" id="qz">
      <div class="qz-head"><span class="qz-lec">${esc(l.title)}</span><span class="qz-n" id="qzN"></span></div>
      <div class="qz-bar"><i id="qzFill" style="width:0%"></i></div>
      <div class="qz-body" id="qzBody"></div>
    </div>
  </div>`;
}

function afterQuiz(id) {
  const l = byId(id);
  if (!l) return;
  const qs = l.questions?.[l.levels ? l.lv : state.level] || [];
  const body = document.getElementById("qzBody");
  if (!body) return;
  const nEl = document.getElementById("qzN");
  const fill = document.getElementById("qzFill");
  const n = qs.length;
  let idx = 0;
  const marks = [];
  const pad = v => String(v).padStart(2, "0");
  const swap = () => { body.classList.remove("in"); void body.offsetWidth; body.classList.add("in"); };

  function paint() {
    if (idx >= n) { done(); return; }
    nEl.textContent = "سؤال " + (idx + 1) + " من " + n;
    fill.style.width = Math.round((idx / n) * 100) + "%";
    const q = qs[idx];
    body.innerHTML = `<div class="qz-card">
      <div class="qz-q">${mathHTML(q.q)}</div>
      <button class="qz-reveal" id="qzReveal">شوف الإجابة</button>
      <div class="qz-a" id="qzA" hidden>
        <div class="anslab">الإجابة</div>
        <div class="ans">${mathHTML(q.a)}</div>
        <div class="why"><span class="whylab">ليه؟ </span>${mathHTML(q.why)}</div>
        ${q.at_sec != null ? (() => { const c = chapterAtFor(l, q.at_sec); const chs = l.chapters?.[l.levels ? l.lv : state.level] || []; const i = chs.indexOf(c); return `<button class="qz-hear" data-t="${q.at_sec}"><span class="mono">${i >= 0 ? String(i + 1).padStart(2, "0") : ""}</span><span>${bidi(esc(c?.title || "اللي بيجاوب عليه"))}</span><span class="mono">${fmt(q.at_sec)}</span></button>`; })() : ""}
        <div class="qz-grade">
          <span class="qz-glab">جبتها؟</span>
          <button class="qz-ok" data-ok="1">صح</button>
          <button class="qz-no" data-ok="0">لأ</button>
        </div>
      </div>
    </div>`;
    swap();
    document.getElementById("qzReveal").addEventListener("click", e => {
      const a = document.getElementById("qzA");
      a.hidden = false;
      e.currentTarget.style.display = "none";
      a.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
    const hear = body.querySelector(".qz-hear");
    if (hear) hear.addEventListener("click", () => goSeek(l.id, hear.dataset.t));
    body.querySelectorAll(".qz-grade button").forEach(b => b.addEventListener("click", () => {
      marks[idx] = b.dataset.ok === "1";
      idx++;
      paint();
    }));
  }

  function done() {
    const ok = marks.filter(Boolean).length;
    quizStore()[l.id + "-" + state.level] = { ok, total: n, at: new Date().toISOString() };
    save();
    nEl.textContent = "النتيجة";
    fill.style.width = "100%";
    const line = ok === n
      ? "كلهم صح. المحاضرة دي معاك."
      : ok >= Math.ceil(n * 0.7)
        ? "كويس. راجع اللي غلطت فيه تحت."
        : "محتاج ترجع للشرح تاني. الأسئلة اللي غلطت فيها تحت.";
    const rows = qs.map((q, i) => `<div class="qz-row ${marks[i] ? "ok" : "no"}">
        <span class="n">${pad(i + 1)}</span>
        <span class="t">${mathHTML(q.q)}</span>
        ${q.at_sec != null ? `<button class="qz-rev" data-t="${q.at_sec}">راجع · ${fmt(q.at_sec)}</button>` : ""}
        <span class="m">${marks[i] ? IC.tick : "&#10005;"}</span>
      </div>`).join("");
    body.innerHTML = `<div class="qz-done">
      <div class="qz-score"><b>${ok}</b><span>من ${n}</span></div>
      <p class="qz-line">${line}</p>
      <div class="qz-rows">${rows}</div>
      <div class="qz-acts">
        <button id="qzAgain">اختبر تاني</button>
        <a href="#/l/${l.id}">ارجع للمحاضرة</a>
      </div>
    </div>`;
    swap();
    body.querySelectorAll(".qz-rev").forEach(b => b.addEventListener("click", () => goSeek(l.id, b.dataset.t)));
    document.getElementById("qzAgain").addEventListener("click", () => { idx = 0; marks.length = 0; paint(); });
  }

  paint();
}

/* فهم — core: state, router, home, subject */

const LS = "fahm.state.v2";

const IC = {
  play: '<svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M8 5.5v13l11-6.5z"/></svg>',
  playBig: '<svg viewBox="0 0 24 24" fill="currentColor" width="26" height="26"><path d="M8 5.5v13l11-6.5z"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" width="20" height="20"><path d="M12 5v14M5 12h14" stroke-linecap="round"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" width="18" height="18"><path d="M9 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" width="16" height="16"><path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 5.5A2.5 2.5 0 016.5 3H19v15H6.5A2.5 2.5 0 004 20.5z"/><path d="M4 20.5A2.5 2.5 0 016.5 18H19v3H6.5"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="8.5" r="3.6"/><path d="M4.8 20c1.2-3.6 4-5.3 7.2-5.3S18 16.4 19.2 20" stroke-linecap="round"/></svg>',
  upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 15v3.5A2.5 2.5 0 006.5 21h11a2.5 2.5 0 002.5-2.5V15" stroke-linecap="round"/></svg>',
  doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"/><path d="M14 3v5h5"/></svg>',
  tick: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" width="10" height="10"><path d="M5 12.5l4.5 4.5L19 7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  chevL: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" width="16" height="16"><path d="M15 5l-7 7 7 7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};

/* Every lecture the app shows comes from a lecture.json embedded at build time
   (window.__LECTURES). No lecture content lives in the app code. */
const POSTER_BY_VIDEO = { "pagerank-720.mp4": "C", "os-scheduling.mp4": "A" };
function subjectIdFromName(name) {
  const n = String(name || "").trim().toLowerCase();
  const pool = (window.__SUBJECTS || SEED.subjects || []);
  const hit = pool.find(x => x.name.toLowerCase() === n || (x.ar || "") === String(name || "").trim() || (x.code || "").toLowerCase() === n);
  return hit ? hit.id : "subj-" + n.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/* one lecture, two depths: variants share a group_id and are shown as one entry */
function makeGroup(vs) {
  const levels = {};
  vs.forEach(v => { levels[v.lvl === 12 ? 12 : 18] = v; });
  const base = levels[18] || levels[12];
  const g = Object.assign({}, base);
  g.levels = levels;
  g.group = base.group;
  g.lv = (state && state.lvPick && state.lvPick[g.group]) || (levels[18] ? 18 : 12);
  return g;
}
function applyLevel(g, lv) {
  if (!g || !g.levels || !g.levels[lv]) return g;
  const keep = g.levels;
  Object.assign(g, g.levels[lv]);
  g.levels = keep;
  g.lv = lv;
  if (state.lvPick) state.lvPick[g.group] = lv;
  return g;
}
function regroup(list) {
  const singles = [], groups = {};
  list.forEach(l => {
    if (!l) return;
    if (!l.group) { singles.push(l); return; }
    (groups[l.group] = groups[l.group] || []).push(l);
  });
  const out = singles.slice();
  Object.keys(groups).forEach(k => {
    const vs = groups[k];
    out.push(vs.length > 1 ? makeGroup(vs) : vs[0]);
  });
  return out;
}
/* progress and quiz scores belong to a variant, because the content differs */
function pk(l) { return l && l.levels ? l.id + ":" + l.lv : (l ? l.id : ""); }

function lecFromFile(j) {
  const meta = j.meta || {};
  const parts = (j.parts || []).map(p => ({ ...p }));
  const beatsOf = pid => (parts.find(p => p.id === pid) || {}).beats || [];
  const chapters = (j.chapters || []).map(c => {
    const chParts = parts.filter(p => (c.part_ids || []).includes(p.id));
    const beats = chParts.reduce((acc, p) => acc.concat((p.beats || []).map(b => ({ t: b.start_sec, text: b.text }))), []);
    const summaries = chParts.map(p => p.summary).filter(Boolean);
    return {
      t: c.start_sec,
      title: c.title,
      part_ids: c.part_ids || [],
      beats,
      text: summaries.length ? summaries.join(" ") : ""
    };
  });
  const questions = (j.questions || []).map(q => ({
    q: q.question, a: q.answer, why: q.reason,
    part_ids: q.part_ids || null, at_sec: q.at_sec == null ? null : q.at_sec
  }));
  const partIndex = pid => { const k = parts.findIndex(p => p.id === pid); return k >= 0 ? k + 1 : null; };
  const terms = (j.terms || []).map(t => ({
    en: t.term, ar: t.definition_ar || "", def: t.definition || "",
    part: partIndex(t.part_id), t: t.at_sec == null ? null : t.at_sec
  }));
  const slug = String(meta.title || "lecture").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return {
    id: meta.id ? String(meta.id) : "lec-" + (slug || "lecture"),
    subjectId: subjectIdFromName(meta.subject),
    subjectName: String(meta.subject || "").trim(),
    title: meta.title || "محاضرة",
    ar: "",
    status: "ready",
    placeholder: false,
    source: { name: meta.source || "", kind: "pipeline", pages: 0 },
    video: { src: meta.video, poster: meta.poster || POSTER_BY_VIDEO[meta.video] || "A", duration: meta.duration_sec || 0 },
    chapters: { 18: chapters, 12: chapters },
    questions: { 18: questions, 12: questions },
    terms,
    parts,
    group: meta.group_id ? String(meta.group_id) : null,
    lvl: meta.level === 12 ? 12 : meta.level === 18 ? 18 : null,
    lvlLabel: String(meta.level_label_ar || "").trim() || null,
    single: true,
    createdAt: meta.generated_by || ""
  };
}

let state = load();

function cloudOn() { try { return !!(window.__CLOUD_ON); } catch (e) { return false; } }

function load() {
  const files = window.__LECTURES || [];
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(LS) || "null"); } catch (e) {}
  if (saved && saved.lectures) {
    /* lectures that ship with the app always come from the app, never from an older saved copy:
       progress and settings are the user's, lecture content is the build's */
    const subjects = (saved.subjects || []).slice();
    files.forEach(j => {
      const name = String((j.meta || {}).subject || "").trim();
      if (!name) return;
      if (subjects.some(s => s.name.toLowerCase() === name.toLowerCase())) return;
      subjects.push({ id: "subj-" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), name, ar: name, code: "" });
    });
    window.__SUBJECTS = subjects;
    const bundled = cloudOn() ? [] : regroup(files.map(lecFromFile));
    return Object.assign({}, saved, { subjects, lectures: bundled });
  }
  const subjects = SEED.subjects.map(s => ({ ...s }));
  window.__SUBJECTS = subjects;
  files.forEach(j => {
    const name = String((j.meta || {}).subject || "").trim();
    if (!name) return;
    if (subjects.some(s => s.name.toLowerCase() === name.toLowerCase())) return;
    const id = "subj-" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    subjects.push({ id, name, ar: name, code: "" });
  });
  return {
    level: 18,
    subjects,
    lectures: cloudOn() ? [] : regroup(files.map(lecFromFile)),
    progress: {},
    quiz: {},
    lvPick: {},
    seen: false
  };
}
function save() {
  try {
    /* lectures added on this device keep their files in IndexedDB, not in localStorage:
       a blob url dies with the page, so only the bundled ones are written here */
    const copy = Object.assign({}, state, { lectures: state.lectures.filter(l => !l.local && !l.remote) });
    localStorage.setItem(LS, JSON.stringify(copy));
  } catch (e) {}
}
function fmt(s) {
  /* floor, never round up: a duration is the time already passed */
  s = Math.max(0, Math.floor(s || 0));
  const m = Math.floor(s / 60), r = s % 60;
  return m + ":" + String(r).padStart(2, "0");
}
function posterForLec(l){
  const v = (l && l.video) || {};
  /* a lecture fetched at runtime names its own poster file */
  if (v.poster && /\.(jpg|jpeg|png|webp)$/i.test(String(v.poster))) return v.poster;
  return (window.__POSTERS && window.__POSTERS[v.src]) || posterSrc(posterOf(l));
}
function posterSrc(p){ return window.__POSTER || ""; }
function bidi(str) {
  const src = String(str);
  return src.replace(/[A-Za-z0-9][A-Za-z0-9 .,+\-=()\/:'\u2019\u00d7%]*/g, function (m, offset) {
    const trail = m.match(/\s+$/);
    const tail = trail ? trail[0] : "";
    /* an isolate swallows the space before it, so "الـ tree" renders as "الـtree":
       keep a non-breaking space between an Arabic letter and the Latin run */
    return "\u2068" + m.slice(0, m.length - tail.length) + "\u2069" + tail;
  }).replace(/([\u0600-\u06FF])[ \t]+\u2068/g, "$1\u00A0\u2068");
}
function escRaw(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
/* Arabic sentence stays intact; every number run is isolated, and a calculation goes on its own
   left-to-right line so it never reorders or reads backwards. */
/* Arabic sentence with English technical terms: each latin run is isolated so it neither
   reorders the sentence nor steals its punctuation. */
function arChunk(t) {
  const s = escRaw(t).replace(/[A-Za-z][A-Za-z0-9\u2019'\u2019\-]*(?:[ \u00a0]+[A-Za-z][A-Za-z0-9\u2019'\u2019\-]*)*/g,
    m => m.length <= 28 ? '<span class="ltr" dir="ltr">' + m + '</span>' : '\u2068' + m + '\u2069');
  /* a term and the punctuation that follows it are one unit: no break, no orphan mark */
  return s.replace(/(<\/span>|\u2069)([\u061f?!.,\u060c:])/g, '$1\u2060$2');
}
function mathHTML(text) {
  const s = String(text == null ? "" : text);
  const re = /[0-9][0-9A-Za-z\s.,+\-\u2212\u00d7\u00f7*\/=()%]*[0-9)%.]/g;
  const parts = [];
  let last = 0, m;
  while ((m = re.exec(s)) !== null) {
    if (m.index > last) parts.push({ t: "ar", v: s.slice(last, m.index) });
    const raw = m[0];
    parts.push({ t: "math", v: raw.trim(), eq: /[=+\u00d7\u00f7]/.test(raw) && raw.trim().length > 3 });
    last = m.index + raw.length;
  }
  if (last < s.length) parts.push({ t: "ar", v: s.slice(last) });

  let out = "";
  parts.forEach((p, i) => {
    if (p.t === "math") {
      out += p.eq
        ? `<b class="eq" dir="ltr">${escRaw(p.v)}</b>`
        : `<bdi dir="ltr">${escRaw(p.v)}</bdi>`;
      return;
    }
    const txt = p.v.replace(/\s+$/, "");
    const nxt = parts[i + 1];
    const bare = txt.replace(/[\u060c,:\s]/g, "");
    const shortConnector = bare.length <= 14 && !/[.:]/.test(txt) && nxt && nxt.t === "math" && nxt.eq;
    out += shortConnector
      ? `<span class="eqlab">${escRaw(txt.replace(/^[\u060c,\s]+/, ""))}</span>`
      : arChunk(p.v);
  });
  return out;
}
function statCount(n, forms) {
  if (n === 0) return { num: "0", label: forms[2] };
  if (n === 1) return { num: "", label: forms[0] };
  if (n === 2) return { num: "", label: forms[1] };
  const t = n % 100;
  if (t >= 3 && t <= 10) return { num: String(n), label: forms[2] };
  return { num: String(n), label: forms[3] };
}
function plural(n, forms) {
  if (n === 1) return forms[0];
  if (n === 2) return forms[1];
  const t = n % 100;
  if (t >= 3 && t <= 10) return n + " " + forms[2];
  return n + " " + forms[3];
}
function attachContent(id, payload) {
  const l = byId(id);
  if (!l || !payload) return false;
  if (payload.video) l.video = payload.video;
  if (payload.chapters) l.chapters = payload.chapters;
  if (payload.questions) l.questions = payload.questions;
  if (payload.terms) l.terms = payload.terms;
  if (payload.source) l.source = payload.source;
  l.placeholder = false;
  l.status = "ready";
  l.progress = 100;
  save();
  if (location.hash.indexOf("#/l/" + l.id) === 0 || location.hash.indexOf("#/gen/" + l.id) === 0) route();
  return true;
}
function esc(t) { return bidi(t == null ? "" : t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
function byId(id) { return state.lectures.find(l => l.id === id); }
/* a question knows the second it is answered in the lecture; tapping it opens the player there */
function goSeek(lecId, t) {
  window.__SEEK = { id: lecId, t: Number(t) || 0 };
  location.hash = "#/l/" + lecId;
}
function dur(l) { return (l && (l.video?.duration || l.secs)) || 0; }
function statusOf(l) { return (l && (l.status || l.state)) || "queued"; }
function vSrc(l) { return (l && (l.video?.src || l.media)) || ""; }
function posterOf(l) { return (l && (l.video?.poster || l.poster)) || "A"; }
function subjById(id) { return state.subjects.find(s => s.id === id); }
function nextLec(l) {
  if (!l) return null;
  const ls = lecturesOf(l.subjectId).filter(x => statusOf(x) === "ready");
  const i = ls.findIndex(x => x.id === l.id);
  return i >= 0 && ls[i + 1] ? ls[i + 1] : null;
}
/* signed in, the account is the whole list: a bundled sample must never appear
   beside a student's own uploads */
function lecturesOf(sid) {
  const all = state.lectures.filter(l => l.subjectId === sid);
  return (typeof CLOUD !== "undefined" && CLOUD.enabled) ? all.filter(l => l && l.cloud) : all;
}
function readyCount(sid) { return lecturesOf(sid).filter(l => statusOf(l) === "ready").length; }
function allReady() { return state.lectures.filter(l => statusOf(l) === "ready"); }
function levelLabel(lv) { return lv === 12 ? "شرح مبسّط" : "شرح كامل"; }
function todayLabel() {
  try {
    return new Date().toLocaleDateString("ar-EG-u-nu-latn", { weekday: "long", day: "numeric", month: "long" });
  } catch (e) {
    const d = new Date();
    return d.getDate() + "/" + (d.getMonth() + 1);
  }
}

/* ---------- shared chrome ---------- */
function topbar() {
  return `<div class="topbar">
    <div class="brand"><b>فهم</b><span>FAHM</span></div>
    <div class="avatar">S</div>
  </div>`;
}
function nav(active) {
  return `<nav class="nav">
    <a href="#/" class="${active === "home" ? "on" : ""}">${IC.grid}<span>موادي</span></a>
    <button class="add" data-open-sheet aria-label="محاضرة جديدة">${IC.plus}</button>
    <a href="#/me" class="${active === "me" ? "on" : ""}">${IC.user}<span>حسابي</span></a>
  </nav>`;
}

/* ---------- home ---------- */
function resumeStrip() {
  const open = state.lectures.filter(l => statusOf(l) === "ready" && (state.progress[pk(l)] || 0) > 0.02 && (state.progress[pk(l)] || 0) < 0.97);
  if (!open.length) return "";
  const l = open.slice(-1)[0];
  const p = state.progress[pk(l)] || 0;
  return `<a class="resume" href="#/l/${l.id}">
    <span class="resume-k">كمّل من هنا</span>
    <span class="resume-t">${esc(l.title)}</span>
    <span class="resume-m">وقفت عند ${fmt(Math.round(p * dur(l)))} من ${fmt(dur(l))}</span>
    <span class="resume-go">${IC.play}</span>
    <span class="resume-bar"><i style="width:${Math.round(p * 100)}%"></i></span>
  </a>`;
}

function emptyHome() {
  return `<div class="empty">
    <span class="mono">من هنا</span>
    <b>لسه مفيش محاضرات</b>
    <p>اختار ملف المحاضرة والفيديو بتاعها، وبتتضاف على جهازك بفصولها وأسئلتها. كل مادة بتتجمع لوحدها.</p>
    <button class="empty-cta" data-open-sheet>${IC.upload} ارفع أول محاضرة</button>
  </div>`;
}
function emptySubject() {
  return `<button class="door" data-open-sheet style="margin-top:16px">
      <span class="mono">أول محاضرة في المادة دي</span>
      <b>ارفع محاضرة، وخد الشرح</b>
      <small>ملف المحاضرة والفيديو بتاعها، وبتتضاف بفصولها وأسئلتها ومصطلحاتها زي ما هي في الملف.</small>
      <span class="go">${IC.upload} ارفع المحاضرة</span>
    </button>
    <div class="promise">
      <div class="pl"><span class="mono">01</span><div><b>شرح، مش تلخيص</b><span>بيبدأ من الفكرة ومثال من الحياة، وبعدين المصطلح الإنجليزي.</span></div></div>
      <div class="pl"><span class="mono">02</span><div><b>أسئلة متوقعة</b><span>كل سؤال بإجابته، وليه هو متوقع من المحاضرة دي.</span></div></div>
      <div class="pl"><span class="mono">03</span><div><b>درجتين لنفس المحاضرة</b><span>شرح كامل أو شرح مبسّط، لنفس المحاضرة.</span></div></div>
    </div>`;
}

function viewHome() {
  const ready = allReady();
  const subs = state.subjects.filter(s => lecturesOf(s.id).length);
  const rows = [];
  subs.forEach(sub => {
    const ls = lecturesOf(sub.id);
    if (!ls.length) return;
    rows.push(`<div class="ix-sub"><span class="ix-sub-n">${esc(sub.name)}</span><span class="ix-sub-c">${plural(ls.length, ["محاضرة واحدة", "محاضرتين", "محاضرات", "محاضرة"])}</span></div>`);
    ls.forEach((l, i) => {
      const pr = state.progress[pk(l)] || 0;
      const pct = Math.round(pr * 100);
      const here = pr > 0.02 && pr < 0.97;
      const st = statusOf(l);
      const stateWord = st === "waiting" ? "مستنية" : (st === "processing" || st === "working") ? "بتتجهز" : st === "failed" ? "وقفت" : st === "queued" ? "في الطابور" : "";
      if (l.cloud && st !== "ready") {
        /* an account lecture that is not ready yet still opens: it goes to the honest
           waiting screen, which is the only place that can tell him what the row says */
        rows.push(`<a class="ix-row ${st} cloud-${st}" href="#/gen/${l.id}">
          <span class="ix-n">${String(i + 1).padStart(2, "0")}</span>
          <span class="ix-main">
            <span class="ix-t">${esc(l.title)}</span>
            <span class="ix-m">${esc(l.stateLine || "")}</span>
          </span>
          ${stateWord ? `<span class="ix-state ${st}">${stateWord}</span>` : ""}
        </a>`);
        return;
      }
      if (l.fileOnly) {
        rows.push(`<div class="ix-row waiting">
          <span class="ix-n">${String(i + 1).padStart(2, "0")}</span>
          <span class="ix-main">
            <span class="ix-t">${esc(l.title)}</span>
            <span class="ix-m">ملفك محفوظ على جهازك · الشرح لسه بيتعمل بره التطبيق</span>
          </span>
          <span class="ix-state waiting">مستنية</span>
        </div>`);
        return;
      }
      const qn = (l.questions?.[l.levels ? l.lv : 18] || []).length;
      const hasTn = (l.terms || []).length > 0;
      const card = `<a class="ix-row ${st}" href="${(l.cloud && typeof SB_PLAYER !== "undefined") ? SB_PLAYER : "#/l/" + l.id}"${(l.cloud && typeof SB_PLAYER !== "undefined") ? ` onclick="sbHandoffPlayer()"` : ""}>
        <span class="ix-n">${String(i + 1).padStart(2, "0")}</span>
        <span class="ix-main">
          <span class="ix-t">${esc(l.title)}</span>
          <span class="ix-m">${fmt(dur(l))} · ${plural((l.chapters?.[l.levels ? l.lv : 18] || []).length, ["جزء واحد", "جزئين", "أجزاء", "جزء"])}${qn ? ` · ${plural(qn, ["سؤال متوقع", "سؤالين متوقعين", "أسئلة متوقعة", "سؤال متوقع"])}` : ""}</span>
          ${here ? `<span class="ix-here">وقفت عند ${fmt(Math.round(pr * dur(l)))}</span>` : ""}
        </span>
        ${stateWord ? `<span class="ix-state ${st}">${stateWord}</span>` : ""}
      </a>`;
      /* the video is the main path, but the quiz and the terms are one tap away:
         they are study tools and a student must not lose them to a link out */
      const under = (st === "ready" && (qn || hasTn))
        ? `<div class="ix-under">${qn ? `<a href="#/q/${l.id}">اختبر نفسك · ${qn}</a>` : ""}${hasTn ? `<a href="#/l/${l.id}?terms=1">المصطلحات</a>` : ""}</div>`
        : "";
      rows.push(under ? `<div class="ix-card">${card}${under}</div>` : card);
    });
  });

  return `<div class="screen ix">
    <div class="ix-top">
      <b class="ix-brand">فهم</b>
      <div class="ix-acts">
        <a class="ix-quiet" href="#/me">حسابي</a>
        <button class="ix-add" data-open-sheet>ارفع محاضرة</button>
      </div>
    </div>
    <h1 class="ix-h">محاضراتك</h1>
    ${rows.length ? `<div class="ix-list">${rows.join("")}</div>`
      : `<div class="ix-empty"><b>مفيش محاضرات لسه</b><p>ارفع ملف محاضرة، وهتلاقيها هنا.</p><button class="ix-add empty-add" data-open-sheet>ارفع محاضرة</button></div>`}
  </div>`;
}

function lecRow(l, i) {
  const idx = String(i + 1).padStart(2, "0");
  const st = statusOf(l);
  const stateIcon = st === "ready" ? IC.play
    : st === "working" ? '<svg class="spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="15" height="15"><path d="M12 3a9 9 0 019 9" stroke-linecap="round"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" width="14" height="14"><circle cx="12" cy="12" r="7.5"/><path d="M12 8v4.2l2.6 1.6" stroke-linecap="round"/></svg>';
  const cloudish = !!l.cloud;
  const href = st === "ready" ? `#/l/${l.id}`
    : st === "working" ? `#/gen/${l.id}?resume=1`
    : cloudish ? `#/gen/${l.id}` : null;
  const tag = href ? "a" : "div";
  const pr = state.progress[pk(l)] || 0;
  const qr = st === "ready" ? quizResult(l) : null;
  const partial = st === "ready" && pr > 0.02 && pr < 0.97;
  const chips = st === "ready"
    ? `<span class="chip green">${l.questions?.[state.level]?.length || 0} أسئلة</span>${partial ? `<span class="chip amber">كمّل · ${fmt(Math.round(pr * dur(l)))}</span>` : `<span class="chip">${levelLabel(state.level)}</span>`}${qr ? `<span class="chip ${qr.ok === qr.total ? "green" : "amber"}">الاختبار · ${qr.ok} من ${qr.total}</span>` : ""}`
      
    : cloudish
      ? `<span class="chip ${st === "failed" ? "amber" : ""}">${esc(l.stateLine || (st === "failed" ? "الشرح وقف" : "بيتشرح دلوقتي"))}</span>`
      : st === "working"
        ? `<span class="chip amber">بيتعمل · ${l.progress || 40}%</span><span class="chip">${esc(l.step || "بنسجل الصوت")}</span>`
        : `<span class="chip">في الطابور</span>`;
  return `<${tag} class="lec spine-${st}" ${href ? `href="${href}"` : ""}>
    <span class="lec-thumb ${st}">${st === "ready" ? `<img src="${posterForLec(l)}" alt=""><span class="lec-dur">${fmt(dur(l))}</span>` : `<span class="lec-idx">${idx}</span>`}</span>
    <span class="lec-main">
      <span class="lec-title">${esc(l.title)}</span>
      <span class="lec-ar">${esc(l.ar || "")}</span>
      <span class="lec-chips">${chips}</span>
      ${partial ? `<span class="lec-prog"><i style="width:${Math.round(pr * 100)}%"></i></span>` : ""}
    </span>
    <span class="lec-state ${st}">${stateIcon}</span>
  </${tag}>`;
}

/* ---------- account ---------- */
function viewMe() {
  return `<div class="screen">
    ${topbar()}
    <div class="hello"><span class="mono">الحساب</span><h1>${(typeof sbEmail === "function" && sbEmail()) ? esc(sbEmail()) : "سالم"}</h1></div>
    ${(typeof sbEmail === "function" && sbEmail()) ? `<div class="list"><div class="row"><div class="row-main"><span class="row-title">مسجل دخول</span><div class="row-sub"><span class="mono">${esc(sbEmail())}</span></div></div><button class="rm" onclick="fahmSignOut()">خروج</button></div></div>` : ""}
    <div class="list">
      <div class="row"><div class="row-main"><span class="row-title">مستوى الشرح الافتراضي</span><div class="row-sub"><span class="mono">${levelLabel(state.level)}</span></div></div></div>
      <div class="row"><div class="row-main"><span class="row-title">محاضراتي</span><div class="row-sub"><span class="mono">${plural(state.lectures.length, ["محاضرة واحدة", "محاضرتين", "محاضرات", "محاضرة"])} · ${plural(state.subjects.length, ["مادة واحدة", "مادتين", "مواد", "مادة"])}</span></div></div></div>
    </div>
    ${state.lectures.filter(l => l.local).length ? `<div class="sec"><h2>من الجهاز</h2><span class="mono">${plural(state.lectures.filter(l => l.local).length, ["محاضرة واحدة", "محاضرتين", "محاضرات", "محاضرة"])}</span></div>
    <div class="list">
      ${state.lectures.filter(l => l.local).map(l => `<div class="row">
        <div class="row-main"><span class="row-title">${esc(l.title)}</span><div class="row-sub"><span class="mono">${esc(subjById(l.subjectId)?.name || "")}</span></div></div>
        <button class="rm" data-rm="${l.id}">امسح</button>
      </div>`).join("")}
    </div>` : ""}
    <p class="footnote">ارفع ملف المحاضرة، والتطبيق يستخرج النص ويولّد الشرح والفصول والأسئلة. لو الملف صور من غير نص، هيقولك كده بدل ما يفشل في صمت.</p>
    ${nav("me")}
  </div>`;
}

/* ---------- router ---------- */
function route() {
  const ov = document.getElementById("overlay");
  if (ov && ov.classList.contains("open")) { ov.classList.remove("open"); ov.innerHTML = ""; }
  const h = location.hash.replace(/^#/, "") || "/";
  const app = document.getElementById("app");
  let m;
  if (typeof CLOUD !== "undefined" && CLOUD.enabled && !CLOUD.userId && h !== "/auth") {
    app.innerHTML = viewAuth(); afterAuth(); window.scrollTo(0, 0); return;
  }
  if (h === "/auth") { app.innerHTML = viewAuth(); afterAuth(); window.scrollTo(0, 0); return; }
  if (h === "/" || h === "") { app.innerHTML = viewHome(); }
  else if (h === "/me") { app.innerHTML = viewMe(); }
  else if ((m = h.match(/^\/s\/([\w-]+)/))) { app.innerHTML = viewSubject(m[1]); }
  else if ((m = h.match(/^\/l\/([\w-]+)/))) { app.innerHTML = viewPlayer(m[1]); afterPlayer(m[1]); }
  else if ((m = h.match(/^\/gen\/([\w-]+)/))) { app.innerHTML = viewGen(m[1]); afterGen(m[1], /resume=1/.test(h)); }
  else if ((m = h.match(/^\/q\/([\w-]+)/))) { app.innerHTML = viewQuiz(m[1]); afterQuiz(m[1]); }
  else { app.innerHTML = viewHome(); }
  window.scrollTo(0, 0);
  bindCommon();
}

function routeWithTransition() {
  if (document.startViewTransition) document.startViewTransition(route);
  else route();
}

function bindCommon() {
  /* two taps, no dialog: the first asks, the second deletes */
  document.querySelectorAll("[data-rm]").forEach(b => b.addEventListener("click", () => {
    if (b.dataset.armed === "1") { intakeRemove(b.dataset.rm); return; }
    b.dataset.armed = "1";
    b.textContent = "متأكد؟";
    b.classList.add("armed");
    setTimeout(() => { if (b.isConnected) { b.dataset.armed = ""; b.textContent = "امسح"; b.classList.remove("armed"); } }, 4000);
  }));
  document.querySelectorAll("[data-open-sheet]").forEach(b => b.addEventListener("click", openSheet));
  document.querySelectorAll("[data-seg] [data-level]").forEach(b => {
    b.addEventListener("click", () => {
      state.level = Number(b.dataset.level);
      save();
      document.querySelectorAll("[data-seg] [data-level]").forEach(x => x.classList.toggle("on", x === b));
      if (location.hash.startsWith("#/l/")) { setLevelUI(); }
      else { route(); }
    });
  });
}

window.addEventListener("hashchange", routeWithTransition);
/* lectures the app did not ship with: read from the manifest at runtime, so a new
   lecture is an upload, not a rebuild */
async function loadRemoteLectures() {
  let list = [];
  try {
    const r = await fetch("lectures.json?t=" + Date.now(), { cache: "no-store" });
    if (!r.ok) return;
    list = (await r.json()).lectures || [];
  } catch (e) { return; }
  if (!list.length) return;
  let added = false;
  const bodies = await Promise.all(list.map(name =>
    fetch(name + "?t=" + Date.now(), { cache: "no-store" }).then(r => r.ok ? r.text() : null).catch(() => null)));
  for (const raw of bodies) {
    try {
      if (!raw) continue;
      const j = JSON.parse(raw);
      const l = lecFromFile(j);
      if (l.local) continue;
      if (state.lectures.some(x => x.id === l.id || (x.levels && x.levels[18] && x.levels[18].id === l.id))) continue;
      l.remote = true;
      if (l.subjectId && !state.subjects.some(s => s.id === l.subjectId)) {
        state.subjects.push({ id: l.subjectId, name: l.subjectName || "Lecture", ar: "", code: "—" });
      }
      state.lectures = regroup(flatVariants().concat([l]));
      added = true;
    } catch (e) {}
  }
  if (added) { save(); route(); }
}

document.addEventListener("DOMContentLoaded", () => {
  if (!location.hash) location.replace("#/");
  route();
  if (typeof intakeHydrate === "function") intakeHydrate();
  loadRemoteLectures();
});

/* Seam for the production pipeline. A lecture is fully self-contained: its own video, chapters,
   questions and terms. Nothing in the app is bound to the sample lecture.
   window.FAHM.attachContent("lec-xxxx", { video:{src:"lec-xxxx.mp4", duration:272, poster:"A"},
     chapters:{18:[{t,title,text}],12:[...]}, questions:{18:[{q,a,why}],12:[...]},
     terms:[{en,ar}], source:{name:"OS_Lecture7.pdf"} })
   window.FAHM.lectures() lists id/title/status so the pipeline can find what is waiting. */
window.FAHM = {
  version: "v10.42",
  attachContent,
  lectures: () => state.lectures.map(l => ({ id: l.id, title: l.title, subjectId: l.subjectId, status: statusOf(l), placeholder: !!l.placeholder })),
  addLecture: (subjectId, title) => { const l = { id: "lec-" + Date.now().toString(36), subjectId, title, ar: "", status: "working", placeholder: true, progress: 0, source: { name: title, kind: "pipeline", pages: 0 }, video: null, chapters: {}, questions: {}, terms: [], createdAt: new Date().toISOString() }; state.lectures.push(l); save(); return l.id; }
};

/* فهم — intake: a lecture bundle the app has never seen, added from the phone.
   The student picks a lecture.json, its video and (optionally) a poster.
   Everything is kept in IndexedDB on the device: no server, survives a reload, removable. */

const INTAKE_DB = "fahm.intake";
const INTAKE_STORE = "lectures";
const LOCAL_IDS = new Set();   /* ids added on this device, so the UI can offer removal */
const LOCAL_URLS = [];         /* object URLs to revoke when a lecture is removed */

function idb() {
  return new Promise((res, rej) => {
    const r = indexedDB.open(INTAKE_DB, 1);
    r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains(INTAKE_STORE)) r.result.createObjectStore(INTAKE_STORE, { keyPath: "id" }); };
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}
async function idbAll() {
  const db = await idb();
  return new Promise((res, rej) => {
    const tx = db.transaction(INTAKE_STORE, "readonly").objectStore(INTAKE_STORE).getAll();
    tx.onsuccess = () => res(tx.result || []);
    tx.onerror = () => rej(tx.error);
  });
}
async function idbPut(rec) {
  const db = await idb();
  return new Promise((res, rej) => {
    const tx = db.transaction(INTAKE_STORE, "readwrite").objectStore(INTAKE_STORE).put(rec);
    tx.onsuccess = () => res(true);
    tx.onerror = () => rej(tx.error);
  });
}
async function idbDel(id) {
  const db = await idb();
  return new Promise((res, rej) => {
    const tx = db.transaction(INTAKE_STORE, "readwrite").objectStore(INTAKE_STORE).delete(id);
    tx.onsuccess = () => res(true);
    tx.onerror = () => rej(tx.error);
  });
}

/* ---- validation: every message is a plain Arabic line, never a stack trace ---- */
function intakeCheck(j) {
  const bad = (msg) => ({ ok: false, msg });
  if (!j || typeof j !== "object") return bad("الملف مش ملف محاضرة صالح.");
  const m = j.meta;
  if (!m || typeof m !== "object") return bad("الملف ناقصه الجزء اللي فيه بيانات المحاضرة (meta).");
  if (!String(m.title || "").trim()) return bad("الملف مش مكتوب فيه عنوان المحاضرة.");
  if (!String(m.subject || "").trim()) return bad("الملف مش مكتوب فيه اسم المادة.");
  if (!Array.isArray(j.parts) || !j.parts.length) return bad("الملف مفيهوش ولا جزء من المحاضرة (parts).");
  if (!Array.isArray(j.chapters) || !j.chapters.length) return bad("الملف مفيهوش فصول (chapters).");
  const ids = new Set(j.parts.map(p => p && p.id).filter(Boolean));
  if (ids.size !== j.parts.length) return bad("فيه جزء في الملف من غير معرف، أو معرف مكرر.");
  for (const c of j.chapters) {
    if (!c || typeof c.start_sec !== "number") return bad("فيه فصل في الملف من غير وقت بداية صحيح.");
    const refs = c.part_ids || [];
    const missing = refs.filter(r => !ids.has(r));
    if (missing.length) return bad("فصل " + (c.title || "") + " بيشاور على جزء مش موجود في الملف.");
  }
  if (!Number.isFinite(Number(m.duration_sec)) || Number(m.duration_sec) <= 0) return bad("الملف مش مكتوب فيه مدة المحاضرة بالثواني.");
  return { ok: true };
}

function intakeVideoDuration(file) {
  return new Promise((res) => {
    const v = document.createElement("video");
    const url = URL.createObjectURL(file);
    v.preload = "metadata";
    v.onloadedmetadata = () => { const d = v.duration || 0; URL.revokeObjectURL(url); res(d); };
    v.onerror = () => { URL.revokeObjectURL(url); res(0); };
    v.src = url;
  });
}

/* turn a stored record back into the lecture shape the app already renders */
function localLecture(rec) {
  const j = rec.json;
  const l = lecFromFile(j);
  l.local = true;
  l.id = rec.id;
  if (rec.videoBlob) {
    const u = URL.createObjectURL(rec.videoBlob);
    LOCAL_URLS.push(u);
    l.video = { src: u, poster: l.video.poster, duration: Number((j.meta || {}).duration_sec) || l.video.duration };
  }
  if (rec.posterBlob) {
    const p = URL.createObjectURL(rec.posterBlob);
    LOCAL_URLS.push(p);
    l.video.poster = p;
  }
  LOCAL_IDS.add(l.id);
  return l;
}

/* every variant the app knows, flat: bundled ones and the ones on this device */
function flatVariants() {
  const out = [];
  state.lectures.forEach(l => { if (l.levels) Object.keys(l.levels).forEach(k => out.push(l.levels[k])); else out.push(l); });
  return out;
}

async function intakeHydrate() {
  /* signed in: the account is the list, device copies are not merged into it */
  if (typeof CLOUD !== "undefined" && CLOUD.enabled) return;
  let recs = [];
  try { recs = await idbAll(); } catch (e) { return; }
  if (!recs.length) return;
  let changed = false;
  const flat = flatVariants();
  recs.forEach(rec => {
    if (rec && rec.kind === "file") {
      const l = fileLecture(rec);
      if (!flat.some(x => x.id === l.id)) { flat.push(l); changed = true; }
      if (!state.subjects.some(s => s.id === "files")) { state.subjects.push({ id: "files", name: "ملفاتي", ar: "ملفاتي", code: "" }); changed = true; }
      return;
    }
    if (!rec || !rec.json) return;
    const l = localLecture(rec);
    const i = flat.findIndex(x => x.id === l.id);
    if (i >= 0) flat[i] = l; else flat.push(l);
    const nm = String((rec.json.meta || {}).subject || "").trim();
    if (nm && !state.subjects.some(s => s.name.toLowerCase() === nm.toLowerCase())) {
      state.subjects.push({ id: subjectIdFromName(nm), name: nm, ar: nm, code: "" });
    }
    changed = true;
  });
  if (changed) { state.lectures = regroup(flat); save(); route(); }
}


/* a student's own file: stored on the device, shown as waiting, never claimed to be processed */
async function intakeAddFile(file) {
  if (!file) return { ok: false, msg: "مفيش ملف." };
  const id = "file-" + Date.now().toString(36);
  const rec = { id, kind: "file", fileName: file.name, fileSize: file.size, fileType: file.type || "", fileBlob: file, addedAt: Date.now() };
  try { await idbPut(rec); } catch (e) { return { ok: false, msg: "مش قادر أحفظ الملف على الجهاز. المساحة ممكن تكون مليانة." }; }
  state.lectures = regroup(flatVariants().concat([fileLecture(rec)]));
  if (!state.subjects.some(s => s.id === "files")) state.subjects.push({ id: "files", name: "ملفاتي", ar: "ملفاتي", code: "" });
  save();
  return { ok: true, id };
}

function fileLecture(rec) {
  return {
    id: rec.id,
    subjectId: "files",
    title: String(rec.fileName || "ملف").replace(/\.[^.]+$/, ""),
    ar: "",
    status: "waiting",
    fileOnly: true,
    local: true,
    fileName: rec.fileName || "",
    fileSize: rec.fileSize || 0,
    createdAt: new Date(rec.addedAt || Date.now()).toISOString()
  };
}

async function intakeAdd(bundle) {
  /* bundle: { json, jsonName, video, poster } — already validated, nothing is written before every check passes */
  const j = bundle.json;
  const meta = j.meta;
  const id = meta.id ? String(meta.id) : "lec-" + (String(meta.title || "lecture").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "lecture");
  const group = meta.group_id ? String(meta.group_id) : null;
  const lvl = meta.level === 12 ? 12 : meta.level === 18 ? 18 : null;
  const flat = flatVariants();
  const twin = group ? flat.find(x => x.group === group && (x.lvl === lvl || !lvl)) : null;
  if (flat.some(l => l.id === id && !(twin && l.group === group))) return { ok: false, where: "json", msg: "فيه محاضرة على الجهاز بنفس المعرف (" + id + "). امسحها الأول لو عايز تحل محلها." };

  const real = await intakeVideoDuration(bundle.video);
  const said = Number(meta.duration_sec) || 0;
  if (!real) return { ok: false, where: "vid", msg: "مش قادر أقرا الفيديو ده. جرّب ملف mp4 تاني." };
  if (Math.abs(real - said) > 2.5) return { ok: false, where: "vid", msg: "مدة الفيديو " + fmt(real) + " والملف بيقول " + fmt(said) + ". الاتنين لازم يتطابقوا." };

  const rec = { id, json: j, jsonName: bundle.jsonName || "", videoBlob: bundle.video, posterBlob: bundle.poster || null, addedAt: Date.now(), group, lvl };
  try { await idbPut(rec); } catch (e) { return { ok: false, where: "json", msg: "مش قادر أحفظ المحاضرة على الجهاز. المساحة ممكن تكون مليانة." }; }

  const l = localLecture(rec);
  const all = flatVariants();
  const k = all.findIndex(x => x.id === l.id);
  if (k >= 0) all[k] = l; else all.push(l);
  state.lectures = regroup(all);
  const nm = String(meta.subject).trim();
  if (!state.subjects.some(s => s.name.toLowerCase() === nm.toLowerCase())) state.subjects.push({ id: subjectIdFromName(nm), name: nm, ar: nm, code: "" });
  save();
  const entry = state.lectures.find(x => x.id === l.id) || state.lectures.find(x => x.levels && x.levels[l.lvl === 12 ? 12 : 18] === l) || state.lectures.find(x => x.group && x.group === group);
  return { ok: true, id: entry ? entry.id : l.id };
}

async function intakeRemove(id) {
  id = String(id || "").replace(/[\u2066-\u2069]/g, "");
  const entry = state.lectures.find(l => l.id === id);
  if (entry && entry.levels) {
    const lv = entry.lv;
    const v = entry.levels[lv];
    await idbDel(v.id);
    const keep = Object.keys(entry.levels).filter(k => Number(k) !== lv).map(k => entry.levels[k]);
    if (keep.length === 1) { keep[0].levels = null; }
    state.lectures = regroup(flatVariants().filter(x => x.id !== v.id));
    delete state.progress[id + ":" + lv];
    save();
    route();
    return;
  }
  try { await idbDel(id); } catch (e) {}
  state.lectures = state.lectures.filter(l => l.id !== id);
  delete state.progress[id];
  LOCAL_IDS.delete(id);
  save();
  route();
}
