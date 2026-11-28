(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={Acquaintance:`點頭之交`,"Age {floor}":`{floor} 歲`,"Age {floor} · {money} · Pick one plan for each part of the day":`{floor} 歲 · {money} · 為每個時段選一個計畫`,"Age {minAge}+":`{minAge} 歲以上`,App:`外表`,Assets:`資產`,Average:`標準`,"Begin life →":`開始人生 →`,"Best friend":`摯友`,Bottoms:`下著`,"Bought: {item}":`已購買：{item}`,Broad:`壯碩`,Build:`體型`,Buy:`購買`,"Call a ride home":`叫車回家`,"Cash never grows. Investments grow as time passes — especially in later life when years fly by.":`現金不會變多，投資卻會隨時間成長——尤其到了人生後段，歲月飛逝。`,Continue:`繼續`,"Create your teen":`打造你的角色`,"Day {day} · {v}":`第 {day} 天 · {v}`,"Debt {money}":`負債 {money}`,"Dislikes you":`討厭你`,"Drink water":`喝水`,"End of day {v}":`第 {v} 天結束`,Enemy:`死對頭`,Energy:`精力`,"Every day is a choice. Every choice shapes a life.":`每一天都是選擇，每個選擇都在塑造人生。`,Extra:`配件`,Eyes:`眼睛`,Friend:`朋友`,Fun:`樂趣`,"Furniture appears at home and unlocks new actions there.":`家具會出現在家裡，並解鎖新的動作。`,"Game saved":`已存檔`,Gender:`性別`,Hair:`頭髮`,"Hey {name}! 👋":`嗨，{name}！👋`,Hunger:`飽足`,Hygiene:`清潔`,Int:`智力`,"Invested half your cash":`已投資一半現金`,"Invested {amount}":`已投資 {amount}`,Language:`語言`,"Leave ➜":`離開 ➜`,"Legacy score":`傳承分數`,"Lessons learned: {length} / {length2}":`已學到的人生課題：{length} / {length2}`,Life:`人生`,"Life goals · {length}/{length2}":`人生目標 · {length}/{length2}`,"Life story":`人生故事`,"Live another life":`再活一次`,Name:`名字`,"Needs EQ {n}":`需要 EQ {n}`,"Needs {join}":`需要 {join}`,"Next day →":`下一天 →`,"Nobody to chat with here. Try a busier place.":`這裡沒人可以聊天，去熱鬧一點的地方吧。`,None:`無`,"Not enough money":`錢不夠`,"Not enough money for a ride. Call family instead.":`錢不夠叫車，改打給家人吧。`,"Not enough money.":`錢不夠。`,Owned:`已擁有`,"Paid down debt":`已還掉部分債務`,"Part-time café":`咖啡廳打工`,"Passed away from {v}.":`因 {v} 離世。`,"Pay down debt ({money})":`還債（{money}）`,Phys:`體能`,"Queue is full":`行動佇列已滿`,Self:`自己`,Sell:`賣出`,Sim:`模擬`,Skin:`膚色`,Slim:`纖瘦`,Social:`社交`,"Start the day →":`開始這一天 →`,Stranger:`陌生人`,Style:`髮型`,"Tap on people in a scene to meet them. Friends influence who you become.":`點一下場景中的人就能認識他們。朋友會影響你成為什麼樣的人。`,"Tap to do this now":`點一下立刻執行`,"Think it over":`想一想`,Top:`上衣`,Unavailable:`無法使用`,Walk:`走路`,"Withdrew all":`已全部提領`,"You can do “{text}” at {where} later today.":`今天稍晚可以在{where}做「{text}」。`,"You start at 14, in your first year of high school.":`你從 14 歲開始，正是高中第一年。`,"Your life":`你的人生`,"Your name":`你的名字`,home:`家裡`,school:`學校`,"the bar":`酒吧`,"the café":`咖啡廳`,"the gym":`健身房`,"the library":`圖書館`,"the mall":`購物中心`,"the park":`公園`,"the party":`派對`,"{icon} {label} delivered home!":`{icon} {label} 已送到家！`,"{label} (tap to cancel)":`{label}（點一下取消）`,"{social} with {name}":`與 {name} {social}`,"⏰ 30 minutes left here":`⏰ 這裡還剩 30 分鐘`,"⏰ Time to move on":`⏰ 該換地方了`,"⏳ Life expectancy ~{round}":`⏳ 預期壽命 ~{round} 歲`,"▶ Continue life":`▶ 繼續人生`,"☀️ Afternoon":`☀️ 下午`,"⚠️ High risk":`⚠️ 高風險`,"⚠️ Risky":`⚠️ 有風險`,"✅ Goal complete: {text}  {reward} ⭐":`✅ 目標達成：{text}  {reward} ⭐`,"✨ Start a new life":`✨ 開始新人生`,"❤️ Health {round}":`❤️ 健康 {round}`,"❤️ Needs":`❤️ 需求`,"⭐ {length}/{length2} goals today · {stars} stars this life":`⭐ 今日目標 {length}/{length2} · 本次人生 {stars} 顆星`,"🌀 Everything is blurry. It’s hard to think straight…":`🌀 眼前一片模糊，腦袋轉不過來……`,"🌅 Morning":`🌅 早上`,"🌇 Evening":`🌇 傍晚`,"🌙 Night":`🌙 晚上`,"🎂 Age {floor}":`🎂 {floor} 歲`,"🎒 Backpack":`🎒 背包`,"🎒 GPA {toFixed}":`🎒 GPA 成績 {toFixed}`,"🎧 Phones":`🎧 耳機`,"🎯 Grow all five — 💪 Physical ✨ Appearance 🧠 Intelligence 💛 EQ 💰 Assets. Each place grows different ones, and each plan comes with goals for the day.":`🎯 五項全面提升——💪 體能 ✨ 外表 🧠 智力 💛 EQ 💰 資產。不同地點提升不同屬性，每個計畫也附帶當天的目標。`,"🏆 Life goal achieved: {text}!":`🏆 達成人生目標：{text}！`,"👆 Tap people & things":`👆 點擊人物和物品`,"👓 Glasses":`👓 眼鏡`,"👥 Friends":`👥 朋友`,"👥 People":`👥 人物`,"👶 Young parent":`👶 年輕父母`,"💨 Nicotine habit":`💨 尼古丁成癮`,"💰 Money":`💰 金錢`,"💰 Net worth":`💰 淨資產`,"💳 Credit card debt":`💳 卡債`,"💵 Cash {money}":`💵 現金 {money}`,"📈 Grow 5 attributes":`📈 提升 5 項屬性`,"📊 Net worth {money}":`📊 淨資產 {money}`,"📊 Stats":`📊 數值`,"📓 Journal":`📓 日誌`,"📓 Learn life lessons":`📓 學習人生課題`,"📓 Lesson learned":`📓 學到人生課題`,"📓 Lesson unlocked":`📓 解鎖人生課題`,"📓 Lessons":`📓 人生課題`,"📓 New lesson unlocked":`📓 解鎖新的人生課題`,"📓 Remember":`📓 記住`,"📝 Caught cheating":`📝 作弊被抓包`,"📸 Leaked photo":`📸 照片外流`,"🗓️ Plan each day":`🗓️ 規劃每一天`,"😵 Sleep debt ×{n}":`😵 睡眠負債 ×{n}`,"🚕 You got home safe. Smart call.":`🚕 平安到家了，聰明的決定。`,"🚨 Criminal record":`🚨 前科`,"🚫 Suspended":`🚫 停學`,"🤕 Hungover: everything is harder today":`🤕 宿醉：今天做什麼都更吃力`,"🧠 Just enjoy the party without letting your Impairment climb past 30. It completes when you leave.":`🧠 好好享受派對，但別讓酒醉程度超過 30。離開時即算完成。`,"🧢 Cap":`🧢 棒球帽`,"🩹 Injured":`🩹 受傷`,"🩺 STI":`🩺 性病`,"unknown causes":`不明原因`,"⭐ Goal":`⭐ 目標`,"LifeSim: Choices":`人生模擬：選擇`,"School day":`上學日`,Weekend:`週末`," (age {n}+)":`（{n} 歲以上）`,"{name} · you":`{name} · 你`,"Tap to do this goal":`點一下就去完成這個目標`,"another place":`其他地方`,"🤕 Hungover":`🤕 宿醉`,"⛓️ Addicted":`⛓️ 成癮`,"♀ Female":`♀ 女生`,"♂ Male":`♂ 男生`,"Choose…":`選擇…`,"Pick {n} more to see every goal.":`再選 {n} 個時段就能看到全部目標。`,"{n} goals":`{n} 個目標`,"🎯 Today's goals":`🎯 今日目標`,"📍 anywhere":`📍 任何地方`,"📍 {place}":`📍 {place}`,Glasses:`眼鏡`,"👓 Round":`👓 圓框`,"🤓 Square":`🤓 方框`,"🕶️ Shades":`🕶️ 墨鏡`,Back:`上一步`,"Click the floor to walk there, or use WASD / arrow keys. Click people and objects to see what you can do.":`點地板就會走過去，也可以用 WASD 或方向鍵。點人物或物品，看看可以做什麼。`,"Done early?":`提早完成了？`,"Every place has a timer":`每個地點都有倒數計時`,Lessons:`人生課題`,"Let's go!":`出發吧！`,"Look for the gold arrow and your name tag. Everyone else is a classmate or a stranger.":`找找頭上的金色箭頭和名牌。其他人都是同學或陌生人。`,"Moving around":`四處走走`,Next:`下一步`,"Tap the floor to walk there. Tap people and objects to see what you can do.":`點地板就會走過去。點人物或物品，看看可以做什麼。`,"This is you":`這就是你`,"Today's goals":`今日目標`,"When it runs out you move on to the next part of the day, so finish this place’s goals first.":`時間一到就會前往下一段行程，所以要先完成這裡的目標。`,"💾 Save & quit":`💾 存檔並離開`,"🛋️ Buy for home":`🛋️ 家具選購`,"✨ Suggested: boosts your {attr}":`✨ 推薦：提升你的{attr}`,"Go ▶":`去做 ▶`,"Leave to go to the next part of your day. Your stats, money and journal are under 📊 My life when you plan each day. Have a great first day!":`點離開就會前往下一段行程。每天規劃時，可以在「📊 我的人生」查看屬性、金錢和日誌。祝你第一天順利！`,"Tap a goal and your character goes to do it. The count shows how many are left today. ⭐ marks the things that help.":`點一個目標，角色就會去完成它。上面的數字顯示今天還剩幾個目標。⭐ 標示可以幫你完成目標的東西。`,"📊 My life":`📊 我的人生`,"⏸ Paused, tap to continue":`⏸ 已暫停，點一下繼續`,"🎯 {n} goals left":`🎯 還剩 {n} 個目標`,"🎉 All goals done!":`🎉 目標全部完成！`,Dating:`交往中`,"Not a friend yet":`還不是朋友`},t={Afternoon:`下午`,"Appreciates ~4%/yr, cuts rent. $240k mortgage.":`每年增值 ~4%，還能省房租。房貸 $240k。`,"Ask for a raise":`要求加薪`,"Ask for advice":`請教建議`,"Ask how they’re really doing":`問對方真的還好嗎`,"Ask on a date":`邀請約會`,"Ask the teacher a question":`問老師問題`,Bar:`酒吧`,"Bar with {name} (fake ID)":`和{name}去酒吧（假證件）`,"Basketball Hoop":`籃球架`,Bathroom:`浴室`,Bed:`床`,Bench:`長椅`,"Bench Press":`臥推椅`,"Big TV":`大電視`,"Big house party tonight. Everyone is talking about it.":`今晚有超大的家庭派對，大家都在討論。`,Bookshelf:`書架`,Booth:`沙發座`,"Bought a {toLowerCase} for home.":`為家裡買了{toLowerCase}。`,"Bought a {toLowerCase}.":`買了{toLowerCase}。`,"Build a $1,000 net worth":`淨資產達到 $1,000`,Bun:`丸子頭`,"Burger & Boba":`漢堡＆珍奶`,"Business analyst":`商業分析師`,"Buy a new outfit ($80)":`買新衣服（$80）`,Buzz:`平頭`,"Café Job":`咖啡店打工`,"Café Table":`咖啡店桌位`,"Café barista":`咖啡店咖啡師`,"Call a safe ride home":`叫車安全回家`,"Call family":`打給家人`,Chat:`聊天`,Classes:`上課`,"Classes, tests, lockers, drama.":`上課、考試、置物櫃，還有各種八卦。`,College:`大學`,"Comfy Bed":`舒服的床`,Compliment:`稱讚`,Computer:`電腦`,Couch:`沙發`,"Could 10× or go to zero.":`可能暴漲 10×，也可能歸零。`,Curly:`捲髮`,Dance:`跳舞`,"Dance Floor":`舞池`,Dartboard:`飛鏢靶`,"Died from {cause}.":`死於{cause}。`,"Do 2 workouts":`健身 2 次`,"Do homework":`寫作業`,"Do homework or read":`寫作業或看書`,"Drinks Table":`飲料桌`,"Drinks, darts and strangers.":`喝酒、射飛鏢，還有陌生人。`,"Duck Pond":`鴨子池塘`,"Dumbbell Rack":`啞鈴架`,"Earn money and learn to deal with people.":`賺錢，也學會跟人打交道。`,"Eat a meal":`吃飯`,"Eat junk food":`吃垃圾食物`,"Eat snacks":`吃點心`,Electrician:`電工`,"Espresso Machine":`義式咖啡機`,Evening:`晚上`,"Feed the ducks":`餵鴨子`,"Fiction Shelf":`小說書架`,Flirt:`放電`,"Food Court Table":`美食街餐桌`,Fountain:`噴水池`,"Freedom! …and an unexcused absence.":`自由了！……不過也被記了一次曠課。`,"Front Door (Call a Ride)":`前門（叫車）`,"Fun… but it makes you lazy.":`很好玩……但會讓你變懶。`,"Garden Bench":`花園長椅`,"Get a haircut ($35)":`剪頭髮（$35）`,"Get all 5 attributes to 50":`5 項屬性全部達到 50`,"Get all 5 attributes to 70":`5 項屬性全部達到 70`,"Get ready":`梳妝打扮`,"Get your GPA to 3.5":`GPA 達到 3.5`,"Go for a jog":`去慢跑`,"Go to college or trade school":`上大學或技職學校`,"Go to the park":`去公園`,"Go to work":`去上班`,"Goof off with classmates":`跟同學打混`,"Grab a soda":`拿瓶汽水`,"Grab food ($10)":`買吃的（$10）`,"Group Study Table":`小組讀書桌`,Gym:`健身房`,"Hang by the lockers":`在置物櫃旁閒晃`,"Hang out at the mall":`去商場逛逛`,"Hang out with {name}":`跟{name}出去玩`,"Have 2 good chats with people":`跟人愉快聊天 2 次`,"Have a best friend":`擁有一個最好的朋友`,"Have a drink":`喝一杯`,"Have fun and stay in control":`玩得開心，但保持清醒`,"Help 2 customers":`招呼 2 位客人`,"Help a customer":`招呼客人`,"High school":`高中`,"High school diploma":`高中畢業證書`,"History Shelf":`歷史書架`,"Hit the gym":`上健身房`,Home:`家`,"House (20% down)":`房子（頭期款 20%）`,"House Party":`家庭派對`,"Index fund":`指數基金`,"Invite to hang out":`約出去玩`,"Jackets Rack":`外套架`,"Jog, volunteer, feed ducks, meet people.":`慢跑、當志工、餵鴨子、認識新朋友。`,"Jogging Trail":`慢跑步道`,"Join a study group":`加入讀書會`,Kitchen:`廚房`,"Kitchen Sink":`廚房水槽`,"Learn 10 life lessons":`學到 10 堂人生課`,Library:`圖書館`,"Live to 80":`活到 80 歲`,Lockers:`置物櫃`,Long:`長髮`,"Loses ~15% value a year.":`每年貶值 ~15%。`,"Make 3 friends":`交到 3 個朋友`,"Make fun of them":`取笑對方`,Mall:`購物中心`,"Mall Bench":`商場長椅`,"Manager's Office":`經理辦公室`,"Meme coin":`迷因幣`,Mingle:`四處交際`,Mirror:`鏡子`,"Money & Careers":`理財與職涯`,Morning:`早上`,Nap:`小睡片刻`,"New clothes, haircuts, food court.":`新衣服、剪頭髮、美食街。`,"Nice chat with {name}.":`跟{name}聊得很開心。`,Night:`深夜`,"Night out at a bar":`晚上去酒吧`,Nurse:`護理師`,"Online courses (+Intelligence) & games.":`線上課程（+智力）和遊戲。`,"Only {hours} hours of sleep.":`只睡了 {hours} 小時。`,"Open Mic Stage":`開放麥舞台`,Park:`公園`,"Pay attention in 2 classes":`專心上 2 堂課`,"Pay attention in class":`專心上課`,"Payphone (Call a Taxi)":`公共電話（叫計程車）`,"Play darts":`射飛鏢`,"Play video games":`打電動`,"Practice a speech":`練習演講`,"Practice speeches (+EQ), get ready (+Appearance).":`練習演講（+EQ）、梳妝打扮（+外表）。`,Pub:`酒館`,"Public Computer":`公用電腦`,"Quiet Study Table":`安靜讀書桌`,"Quiet tables, study groups, books on money.":`安靜的座位、讀書會、理財書籍。`,"Reach 21 with no record or addiction":`21 歲時沒有前科也沒有成癮`,"Reach a $100k net worth":`淨資產達到 $100k`,"Read a book":`讀本書`,"Read about investing":`研究投資`,"Read books at home (+Intelligence).":`在家看書（+智力）。`,"Reading Nook":`閱讀角`,Register:`收銀台`,"Relax on the bench":`在長椅上放鬆`,"Rest, eat, shower, homework or games.":`休息、吃飯、洗澡、寫作業或打電動。`,Restroom:`廁所`,"Retail associate":`門市店員`,"Retired. Time to enjoy what you built.":`退休了。該好好享受你打拚來的一切。`,"Run at home (+Physical).":`在家跑步機運動（+體能）。`,"Run on treadmill":`跑跑步機`,"Salon Chair":`美髮椅`,"Savings account":`儲蓄帳戶`,School:`學校`,"Science Shelf":`科學書架`,"Scroll social media":`滑社群`,"Set your drink down & dance":`放下飲料去跳舞`,"Shoot hoops":`投籃`,Short:`短髮`,Shower:`洗澡`,"Shower and get ready":`洗澡打扮`,"Skip and go to the park":`翹課去公園`,"Sleep restores more energy.":`好好睡覺能恢復更多精力。`,"Snack Table":`點心桌`,"Software engineer":`軟體工程師`,"Start investing in an index fund":`開始投資指數基金`,"Started a career as a {title} (${toLocaleString}/yr).":"開始了{title}的職涯（年薪 ${toLocaleString}）。","Started dating {name}.":`開始和{name}交往。`,"Started high school.":`升上高中了。`,"Stay home":`待在家`,"Stay in control tonight":`今晚保持清醒`,"Student Desk":`學生課桌`,"Study Desk":`書桌`,"Study at the library":`去圖書館讀書`,"Study quietly":`安靜讀書`,"Take an online course":`上線上課程`,"Take the test":`參加考試`,"Teacher's Desk":`講桌`,"Team manager":`團隊主管`,"Tell a joke":`講笑話`,"The joke falls flat. Awkward.":`笑話冷場了。好尷尬。`,"Tops Rack":`上衣架`,"Trade school":`技職學校`,Treadmill:`跑步機`,"Upgrade your look":`升級你的造型`,"Use the restroom":`上廁所`,"Used car":`二手車`,"Volunteer Cleanup":`志工清潔活動`,"Volunteer at the clean-up":`參加志工打掃`,"Volunteer clean-up":`志工打掃`,"Watch TV":`看電視`,"Water Fountain":`飲水機`,"Weights, treadmills and pickup basketball.":`重訓、跑步機，還有鬥牛籃球。`,"Window Table":`靠窗座位`,"Window shop":`隨便逛逛`,"Window shop without buying":`只逛不買`,"Work a café shift":`去咖啡店打工`,"Work a full shift":`做滿一個班`,"Work a shift":`上一個班`,"Work out":`健身`,"Yoga & stretch":`做瑜珈伸展`,"Yoga Mat":`瑜珈墊`,"You and {name} hit it off.":`你和{name}一拍即合。`,"You wake up with a pounding hangover.":`你醒來時宿醉，頭痛欲裂。`,"Your career. Show up, grow, ask for more.":`你的職涯。準時出現、持續成長、爭取更多。`,"a heart attack":`心臟病發作`,"an overdose":`用藥過量`,kind:`善良`,mentor:`導師`,"old age":`年老`,"party-lover":`派對咖`,popular:`人氣王`,sporty:`運動型`,studious:`用功`,troubled:`心事重重`,"{name} blushes and flirts back.":`{name}臉紅了，也對你放電。`,"{name} cracks up!":`{name}笑翻了！`,"{name} invited you to the {scene}.":`{name}邀你去{scene}。`,"{name} is in! Look for the invite in your plans — parties only happen on weekend nights.":`{name}答應了！記得在行程裡找邀請——派對只在週末晚上舉行。`,"{name} isn’t feeling it. That’s okay — respect it.":`{name}沒什麼興趣。沒關係——尊重對方。`,'{name} knows a bar that "never checks".':`{name}知道一家「從不查證件」的酒吧。`,"{name} looks hurt. A few people saw that.":`{name}看起來很受傷。旁邊有幾個人都看到了。`,"{name} opens up about things at home. Just listening means a lot.":`{name}聊起家裡的事。光是傾聽就很有意義。`,"{name} opens up. You understand each other better now.":`{name}敞開心房。你們更了解彼此了。`,'{name} says "everyone" is coming. Parents are out of town.':`{name}說「大家」都會來。爸媽出遠門了。`,"{name} says they just want to be friends. Rejection stings, but you handled it well.":`{name}說只想當朋友。被拒絕很痛，但你處理得很好。`,"{name} says yes! You’re officially dating.":`{name}答應了！你們正式交往了。`,"{name} seems distracted.":`{name}好像心不在焉。`,"{name} shrugs it off.":`{name}不以為意。`,'{name} smiles. "Thanks, that made my day."':`{name}笑了。「謝謝，你讓我今天超開心。」`,"{name}'s party":`{name}的派對`,"~3%/yr, never drops.":`每年 ~3%，從不下跌。`,"~7%/yr long-run, bumpy short-term.":`長期每年 ~7%，短期起伏大。`,"“Cash sitting around doesn’t grow. Put some in savings or an index fund — your 60-year-old self will thank you.”":`「閒置的現金不會長大。存一些到儲蓄帳戶或指數基金——60 歲的你會感謝現在的自己。」`,"“Grades open doors. Thirty focused minutes at the library beats three hours half-scrolling.”":`「成績能幫你打開很多扇門。在圖書館專心 30 分鐘，勝過一邊滑手機一邊讀 3 小時。」`,"“I’ve seen that habit eat people’s money and lungs. The school counselor can help you quit — no judgment.”":`「我看過這個習慣把人的錢和肺都吃掉。學校輔導老師可以幫你戒掉——不會批評你。」`,"“Look at who you spend time with. In five years you’ll be a lot like them. Is that who you want to be?”":`「看看你都跟誰混在一起。五年後你會變得很像他們。那是你想成為的人嗎？」`,"“Move your body a little every day. It’s the cheapest life insurance there is.”":`「每天動一動身體。這是最便宜的人壽保險。」`,"“Next time you talk to someone, ask two questions before you talk about yourself.”":`「下次跟人聊天時，先問對方兩個問題，再聊你自己。」`,"“Nobody makes it alone. Say hi to someone new this week — ask about them, then listen.”":`「沒有人能獨自成功。這週跟一個新朋友打招呼——問問對方的事，然後好好聽。」`,"“You look wiped. Sleep is when your brain files away what you learned. Protect it.”":`「你看起來累壞了。睡覺時大腦會把學到的東西整理歸檔。好好守護你的睡眠。」`,"“You’re doing well. Your weakest area is {v}. Balance beats being great at one thing.”":`「你做得不錯。你最弱的是{v}。全面發展勝過只擅長一件事。」`,"⚡ Energy":`⚡ 精力`,"✨ App":`✨ 外表`,"🎉 Fun":`🎉 樂趣`,"🏆 Life goal: {text}":`🏆 人生目標：{text}`,"👥 Social":`👥 社交`,"💛 EQ":`💛 EQ`,"💪 Phys":`💪 體能`,"🧠 Int":`🧠 智力`,Physical:`體能`,Appearance:`外表`,Intelligence:`智力`,EQ:`EQ`},n={"Another round?":`再來一杯？`,"{actorName} pushes a red cup into your hand. \"Come on, everyone's drinking. Don't be weird.\"":`{actorName}把一個紅色塑膠杯塞進你手裡。「來啦，大家都在喝。別這麼掃興。」`,"Drink it":`喝下去`,"Warm and fizzy. The room gets louder and funnier, and a little less steady.":`溫溫的、冒著泡。房間變得更吵、更好笑，也有點站不太穩。`,"\"I'm good, I'm driving later.\"":`「不用了，我等一下要開車。」`,"{actorName} shrugs and moves on. Nobody actually cares as much as it felt like they would.":`{actorName}聳聳肩就走開了。其實根本沒人像你想像中那麼在意。`,"{actorName} rolls their eyes and calls you boring. It stings for about five minutes.":`{actorName}翻了個白眼，說你很無聊。這種刺痛大概只維持五分鐘。`,"Hold the cup, fill it with soda":`拿著杯子，裝汽水就好`,"Cup in hand, nobody asks. You stay clear-headed and {actorName} never notices.":`杯子在手，沒人多問。你保持清醒，{actorName}完全沒發現。`,"Just one hit":`就吸一口`,'{actorName} holds out a mango-flavored vape. "It\'s basically just air. Try it."':`{actorName}拿出一支芒果口味的電子菸。「這根本就跟空氣差不多啦。試試看。」`,"Take a hit":`吸一口`,"A head rush, then a weird calm. Lately you catch yourself wanting it before class, after class, before bed.":`先是一陣暈眩，接著是一種怪怪的平靜。最近你發現自己上課前、下課後、睡覺前都想來一口。`,"You cough, your head spins, and everyone laughs. It tastes like candy and burns like it isn't.":`你嗆到咳嗽、頭暈目眩，大家都在笑。吸起來像糖果，嗆起來可一點都不像。`,'"Nah, I\'m good."':`「不用，我不要。」`,"{actorName} shrugs and pockets it. Easy.":`{actorName}聳聳肩，把它收回口袋。很簡單。`,"Ask how much they spend on pods":`問對方一週花多少錢買菸彈`,'{actorName} does the math out loud and goes quiet. "...Like forty bucks a week?" They don\'t offer again.':`{actorName}邊算邊唸出來，然後安靜了。「……一週大概四十塊？」之後就沒再遞給你了。`,"Something to relax":`放鬆一下的東西`,'{actorName} opens a palm with a small blue pill. "It\'s just to relax. My cousin gets them. Totally safe."':`{actorName}攤開手掌，上面有一顆藍色小藥丸。「只是讓你放鬆而已。我表哥拿的，絕對安全。」`,"Take it":`吃下去`,"You feel floaty and slow for a few hours, then hollow. You have no idea what was actually in it.":`接下來幾個小時你覺得輕飄飄、反應變慢，然後只剩空虛。你完全不知道裡面到底是什麼。`,"Your breathing slows until it stops. The pill was pressed with fentanyl, and the alcohol already in you made it worse.":`你的呼吸越來越慢，直到停止。那顆藥是摻了芬太尼的假藥，而你體內原本的酒精讓情況更糟。`,"Overdose on a counterfeit pill":`服用假藥過量`,"Your lips go blue and the room disappears. A friend calls 911 and paramedics bring you back with naloxone. You wake up in the ER.":`你的嘴唇發紫，周圍的一切消失了。朋友打了 119，救護人員用納洛酮把你救回來。你在急診室醒來。`,"Say no":`拒絕`,"\"I'm good.\" {actorName} shrugs. Pills that don't come from a pharmacy are a coin flip you don't need.":`「我不用。」{actorName}聳聳肩。不是從藥局拿到的藥，就像在擲硬幣賭命，你沒必要冒這個險。`,"Tell them pills like that are often fentanyl":`告訴對方這種藥丸常常摻有芬太尼`,'{actorName} goes pale and flushes the pill. "I didn\'t know." You might have just saved their life.':`{actorName}臉色發白，把藥丸沖進馬桶。「我真的不知道。」你可能剛救了對方一命。`,"{actorName} tells you to chill. At least you said it. Maybe it sticks later.":`{actorName}叫你別那麼緊張。至少你說出口了。也許之後對方會想起來。`,"Ride home":`搭便車回家`,"{actorName} jingles their keys, slurring a little. \"I'm totally fine. Get in, I'll drop you off.\"":`{actorName}晃著車鑰匙，講話有點含糊。「我完全沒事。上車，我載你回去。」`,"Get in the car":`上車`,"The car drifts over the line twice. You get home and sit shaking on your bed.":`車子兩次飄過分隔線。你回到家，坐在床上一直發抖。`,"The car leaves the road at the curve. Nobody survives the crash.":`車子在彎道衝出路面。車上沒有人生還。`,"Crash with an impaired driver":`跟酒駕的駕駛發生車禍`,"Headlights, a curb, a crunch of metal. You wake up in the ER with a broken arm and a lot of explaining to do.":`刺眼的車燈、路緣石、金屬擠壓的聲音。你在急診室醒來，手臂骨折，還有一大堆事要解釋。`,"Call a parent for a ride":`打給爸媽來接你`,"The call is awkward. The car ride home is quiet. Your parent hugs you a little too long at the door.":`那通電話很尷尬，回家的車上一片安靜。到家門口時，爸媽抱你抱得有點久。`,"Take their keys and get everyone a cab":`拿走對方的鑰匙，幫大家叫計程車`,"You palm the keys with a joke and order a ride. {actorName} thanks you the next morning, hungover and embarrassed.":`你開個玩笑順手拿走鑰匙，然後叫了車。隔天早上，宿醉又尷尬的{actorName}跟你道謝。`,"{actorName} snatches the keys back, annoyed, but you talk them into crashing on the couch instead.":`{actorName}一臉不爽地把鑰匙搶回去，但你說服對方乾脆在沙發上睡一晚。`,"Something feels wrong":`感覺不太對`,"{actorName} can barely stand. An older guest has an arm around them and is steering them toward the stairs. They're not really answering him.":`{actorName}已經站都站不穩了。一個年紀比較大的客人摟著對方的肩，把人往樓梯那邊帶。他問什麼，對方都答不太出來。`,"Not your business":`不關你的事`,"You look away. On Monday {actorName} won't meet anyone's eyes, and you wonder about it for a long time.":`你把頭轉開。星期一，{actorName}不敢看任何人的眼睛，而你為這件事想了很久很久。`,'Interrupt: "Hey! I\'ve been looking for you."':`插話：「嘿！我找你好久了。」`,"You step between them with a fake reason. The guy backs off. {actorName} leans on you, relieved.":`你隨便找個理由擋在他們中間。那個人退開了。{actorName}靠在你身上，鬆了一口氣。`,"He tells you to get lost. You don't move, and a couple of people turn to look. He leaves. {actorName} is safe.":`他叫你滾開。你站著不動，有幾個人轉過來看。他走了。{actorName}安全了。`,"Get their friends and stay with them":`找對方的朋友來，一起陪著對方`,"You round up {actorName}'s friends, get them water and stay until a ride shows up. Someone that drunk can't consent to anything.":`你把{actorName}的朋友都找來，倒水給對方喝，一直陪到有人來接。喝得那麼醉的人，對任何事都無法表示同意。`,Pressure:`壓力`,"In a quiet room, {actorName} pulls you close. \"If you really liked me, you'd want to. Nobody has protection, but it'll be fine.\"":`在一個安靜的房間裡，{actorName}把你拉近。「如果你真的喜歡我，你就會想要。雖然沒人有做防護措施，但不會有事的。」`,"\"I'm not ready. That's a no.\"":`「我還沒準備好。我的答案是不要。」`,"{actorName} nods, a little embarrassed, and you go back downstairs together. Someone worth being with hears a no.":`{actorName}點點頭，有點不好意思，你們一起下樓。值得在一起的人，聽得懂「不要」。`,"{actorName} sulks the rest of the night. It hurts, but someone who guilt-trips you over a no is showing you who they are.":`{actorName}整晚都在鬧脾氣。很難受，但一個因為你說「不要」就讓你有罪惡感的人，正在讓你看清對方是什麼樣的人。`,"Suggest slowing down and just talking":`提議慢下來，先好好聊聊`,"You talk for an hour about what you both actually want. {actorName} admits they felt pressured by friends too.":`你們聊了一個小時，談彼此真正想要的是什麼。{actorName}坦白說，自己其實也被朋友逼得很有壓力。`,"Go along with it":`順著對方`,"Weeks later, two lines on a test. Everything you had planned for the next few years just changed.":`幾週後，測試結果出現了兩條線。你原本對未來幾年的所有計畫，就這樣全變了。`,"A few weeks later something is definitely wrong. The clinic visit is mortifying, and the diagnosis is yours to manage now.":`幾週後，你確定身體出了問題。去診所看診讓你尷尬到不行，而這個診斷從此要由你自己面對處理。`,"You go along with it. Afterward you feel strange, like you skipped a decision instead of making one.":`你順著對方了。事後你覺得怪怪的，好像你跳過了做決定，而不是真的做了決定。`,"Everything is blurry":`一切都很模糊`,"The music is a wall of sound. Faces swim. Someone is chanting your name from the roof, and the pool glows below.":`音樂像一面聲音的牆。一張張臉在晃。有人在屋頂上喊你的名字，下面的泳池發著光。`,"Jump off the roof into the pool":`從屋頂跳進泳池`,"You clip the edge. The pain arrives a second after the cold water. Ambulance lights end the party.":`你撞到池邊。冷水之後一秒，劇痛才襲來。救護車的燈光讓派對就此結束。`,"You hit the water dead center and the crowd screams. Your heart is pounding way too hard.":`你正中水面，大家放聲尖叫。你的心跳快得太誇張了。`,"Post a story of you dancing on the table":`發一則你在桌上跳舞的限時動態`,"You wake up to 40 notifications. Your coach saw it. So did your grandma.":`你醒來看到 40 則通知。你的教練看到了，你阿嬤也看到了。`,"You delete it the next morning before many people see. Probably.":`隔天早上你趁還沒什麼人看到就刪掉了。應該吧。`,"Find water and a quiet couch":`找水喝，找個安靜的沙發`,"You sit, sip water, and let the room slow down. The night ends boring. Boring is good.":`你坐下來、小口喝水，讓周圍慢下來。這一晚過得很無聊。無聊是好事。`,"Text a friend to take you home":`傳訊息請朋友帶你回家`,"Your friend shows up in ten minutes, no questions asked, and walks you to the door.":`你的朋友十分鐘就到了，什麼都沒問，一路陪你走到家門口。`,"Your drink tastes off":`你的飲料味道怪怪的`,"You come back from the dance floor and finish your drink. It tastes salty and the floor starts to tilt way faster than one drink should.":`你從舞池回來，把飲料喝完。味道鹹鹹的，地板開始傾斜，速度快到完全不像一杯酒該有的樣子。`,"Tell a friend right now that something is wrong":`馬上告訴朋友你不對勁`,"Your friend takes one look at you, grabs your coat and gets you into a cab with them. They stay with you all night.":`你的朋友看你一眼，就抓起你的外套，跟你一起上了計程車。朋友整晚都陪在你身邊。`,"The words come out wrong, but your friend gets it. They tell the bartender and get you outside to safety.":`你話說得顛三倒四，但朋友聽懂了，馬上告訴酒保，帶你到外面安全的地方。`,"Tell the bartender or staff":`告訴酒保或工作人員`,"Staff sit you in the back, call a ride and check the cameras. You are safe, shaken and furious.":`工作人員讓你坐在後面，幫你叫車，並調閱監視器。你安全了，但嚇壞了，也氣炸了。`,"Shake it off and keep dancing":`甩甩頭，繼續跳舞`,"The lights smear into streaks and the next hours are just missing.":`燈光糊成一條條光線，接下來的幾個小時就這樣不見了。`,"Missing hours":`消失的幾個小時`,"You wake up at home, still dressed, with no idea how you got there. Your phone has twelve missed calls.":`你在家裡醒來，衣服都還穿著，完全不知道自己怎麼回來的。手機上有十二通未接來電。`,"Tell a parent and get checked by a doctor":`告訴爸媽，並去給醫生檢查`,"It is the hardest conversation you have ever had. The doctor runs tests and a counselor helps you make sense of it. None of this was your fault.":`這是你這輩子最難開口的一次對話。醫生幫你做了檢查，諮商心理師幫你慢慢理清這件事。這一切都不是你的錯。`,"Call the friend who left with you":`打給跟你一起離開的朋友`,"They found you outside and got you home. You owe them more than you can say.":`原來是朋友在外面找到你，把你送回家。你欠對方的，多到說不出口。`,"Pretend it never happened":`假裝什麼事都沒發生`,"You bury it. It surfaces anyway, at 3 a.m., for weeks.":`你把它埋在心底。但它還是會浮上來，在凌晨 3 點，連續好幾週。`,"On the house":`有人請客`,'A charming stranger slides a drink across the bar. "Got you one. Already paid for it."':`一個很有魅力的陌生人把一杯酒推過吧台。「幫你點了一杯，已經付過錢了。」`,"Twenty minutes later your legs feel like rubber.":`二十分鐘後，你的腿軟得像橡皮一樣。`,"It is just a drink. You chat for a bit and the stranger drifts off.":`那真的就只是一杯酒。你們聊了一下，那個陌生人就走開了。`,'"Thanks, but I\'ll order my own."':`「謝謝，但我自己點就好。」`,"You order your own and watch the bartender pour it. The stranger loses interest fast.":`你自己點了一杯，看著酒保倒酒。那個陌生人很快就沒興趣了。`,"Walk up to the bar with them so you see it poured":`跟對方一起走到吧台，親眼看著酒倒出來`,"You keep it friendly and keep your eyes on the glass. Fair trade, no risk.":`你保持友善，眼睛一直盯著杯子。公平交易，零風險。`,"The bouncer squints":`門口保全瞇起眼睛`,"The bouncer holds your fake ID up to the light, then looks at you for a long second.":`保全把你的假證件舉到燈光下看，然後盯著你看了好久。`,"Argue that it's real":`堅持說證件是真的`,"He confiscates it and the police are called. A fake-ID charge is now on your record.":`他沒收了證件，還叫了警察。你的紀錄上從此多了一條使用假證件的罪名。`,"He tosses it in a bin and points at the door. You're out the $60 you paid for it.":`他把證件丟進垃圾桶，指了指門口。你花 $60 買的假證件就這樣沒了。`,"Apologize and leave":`道歉然後離開`,"He keeps the ID but lets you walk. You head home early, embarrassed but clean.":`他把證件留下，但讓你離開。你提早回家，很丟臉，但沒惹上麻煩。`,"Tension at the bar":`酒吧裡氣氛緊繃`,'Someone shoves {actorName}. Voices rise. {actorName2} looks at you: "You got my back?"':`有人推了{actorName}一把。大家越吵越大聲。{actorName2}看著你：「你挺我吧？」`,"Jump in":`衝上去`,"A bottle breaks. Security, then police. You leave with stitches and a charge.":`一個酒瓶被砸破。先是保全，然後是警察。你離開時縫了幾針，還背上一條罪名。`,"A fist catches your eye. It swells shut by morning.":`一拳打中你的眼睛。到了早上已經腫到睜不開。`,"Security breaks it up before anything lands. Your heart pounds for an hour.":`在任何人真的動手之前，保全就把大家拉開了。你的心臟狂跳了一個小時。`,"Walk away":`走開`,"You step outside. Two minutes later the police roll up. You are glad to be on the sidewalk.":`你走到外面。兩分鐘後警察就到了。你很慶幸自己站在人行道上。`,"Pull your friend out with a joke":`開個玩笑把朋友拉走`,'"He\'s not worth the bail money." {actorName} laughs despite themself and you both walk out.':`「他不值得你花錢交保啦。」{actorName}忍不住笑出來，你們一起走了出去。`,"{actorName} shakes you off, but you grab a bouncer who ends it fast. No one gets hurt.":`{actorName}甩開你的手，但你找來一個保全，很快就把事情擺平了。沒有人受傷。`,"Wandering eyes":`飄來飄去的眼神`,"Halfway through the test you blank. {actorName}'s paper is right there, answers in neat handwriting.":`考到一半，你腦袋一片空白。{actorName}的考卷就在旁邊，答案寫得工工整整。`,"Copy a few answers":`抄幾題答案`,"The teacher was watching the whole time. Zero on the test, a call home, and a note in your file.":`老師從頭到尾都在看。這次考試零分、學校打電話到家裡，還在你的紀錄上記了一筆。`,"You get a B. You also still don't understand the material that's on the final.":`你拿到 B。但期末考要考的內容，你還是不懂。`,"Do your best on your own":`靠自己盡力作答`,"You work it out from what you do remember. It is enough.":`你靠記得的部分推出答案。這樣就夠了。`,"You leave two blank. A lower grade, but it is honestly yours, and now you know what to study.":`你空了兩題。分數比較低，但那是你自己真實的成績，而且現在你知道該讀什麼了。`,"Test day":`考試日`,"The test lands face down on your desk. Pencils start scratching.":`考卷正面朝下放到你桌上。鉛筆沙沙聲開始響起。`,"Work carefully, check every answer":`仔細作答，每題都檢查`,"You finish with five minutes to spare. When it comes back: an A-minus.":`你提早五分鐘寫完。考卷發回來：A-。`,"Half of it might as well be in another language. A D. Time to change how you study.":`一半的題目看起來根本像外文。拿了 D。該改變讀書方法了。`,"Rush through it to be done":`隨便寫寫趕快交卷`,"You fly through and somehow pull a B. Careless mistakes cost you the A.":`你一路飛快寫完，竟然拿到 B。粗心的錯誤讓你錯失了 A。`,"Careless errors everywhere. A low C that you didn't need to get.":`到處都是粗心的錯誤。一個本來不必拿的低空 C。`,"At the lockers":`在置物櫃旁`,"A group has {actorName} pinned against a locker, knocking their books down and filming it.":`一群人把{actorName}壓在置物櫃上，把對方的書打落在地，還一邊拍影片。`,"Keep walking":`繼續走`,"You keep walking. The video gets passed around later. {actorName} eats lunch alone for weeks.":`你繼續走。那段影片後來被到處轉傳。{actorName}好幾個星期都一個人吃午餐。`,"Go get a teacher":`去找老師`,'A teacher arrives in under a minute and the group scatters. {actorName} mouths "thank you."':`不到一分鐘老師就來了，那群人一哄而散。{actorName}用嘴型對你說「謝謝」。`,"Step in and help them up":`上前把對方扶起來`,'"Come on, we\'re late." You help {actorName} gather their books. The group loses interest without an audience.':`「走吧，我們要遲到了。」你幫{actorName}撿起書。沒有觀眾，那群人很快就覺得無聊了。`,"They mock you too, but they leave. {actorName} isn't alone anymore, and that matters.":`他們也嘲笑你，但他們走了。{actorName}不再是一個人了，這很重要。`,"Laugh along":`跟著一起笑`,"You are in the video too. The principal sees it. Three-day suspension.":`你也入鏡了。校長看到影片。停學三天。`,"The group nods at you. {actorName} sees you laughing and never forgets it.":`那群人對你點點頭。{actorName}看到你在笑，永遠都不會忘記。`,"Behind the gym":`體育館後面`,'{actorName} waves you over behind the gym. "Need something for finals? Focus pills, edibles, whatever. Friend price."':`{actorName}在體育館後面對你招手。「期末考需要點什麼嗎？專注藥、大麻軟糖，什麼都有。算你朋友價。」`,'Buy some "focus pills"':`買一些「專注藥」`,"Your heart races for hours and you can't sleep. Two weeks later you are buying more just to feel normal.":`你心跳狂飆好幾個小時，完全睡不著。兩週後，你得一直買才能覺得自己正常。`,"A teacher sees the hand-off. Suspension, a search of your locker, a talk with the police.":`老師看到你們在交貨。停學、搜你的置物櫃，還要跟警察談話。`,"You cram all night, jittery and wired, and crash hard the next day. Who knows what was in them.":`你整晚熬夜狂讀，全身發抖又亢奮，隔天整個人垮掉。天知道裡面到底是什麼。`,"You keep walking. Finals will be hard either way, and at least this way your brain is your own.":`你繼續往前走。期末考反正都很難，至少這樣你的腦袋還是你自己的。`,"A heavy conversation":`沉重的對話`,'{actorName} has been quiet for weeks. Today they say, barely audible: "Sometimes I don\'t see the point of anything anymore."':`{actorName}已經沉默好幾個星期了。今天，對方用幾乎聽不見的聲音說：「有時候我覺得一切都沒有意義了。」`,'"Cheer up, it\'s not that bad!"':`「開心一點啦，沒那麼糟！」`,"{actorName} forces a smile and changes the subject. They don't bring it up again.":`{actorName}擠出一個笑容，轉移了話題。之後再也沒提起這件事。`,"Listen, and ask how long they've felt this way":`傾聽，並問對方這種感覺持續多久了`,"You just listen. {actorName} talks for a long time and then exhales like they've been holding it for months.":`你只是靜靜聽著。{actorName}說了很久，然後長長吐了一口氣，好像這些話已經憋了好幾個月。`,"Offer to go with them to the counselor, and share 988":`提議陪對方去找輔導老師，並分享 1925 安心專線`,"You walk with {actorName} to the counselor's office. They save 988 in their phone. Getting help is not a weakness.":`你陪{actorName}走到輔導室。對方把 1925 安心專線存進手機。尋求幫助不是軟弱。`,"{actorName} isn't ready today, but they take the number. You tell a trusted adult you're worried, and check in again tomorrow.":`{actorName}今天還沒準備好，但收下了號碼。你告訴一位信任的大人你很擔心，明天再去關心對方。`,"Promise to keep it secret":`答應幫對方保密`,"{actorName} thanks you, but carrying this alone scares you. Some secrets are too heavy to keep. Telling a trusted adult is the right call.":`{actorName}向你道謝，但一個人扛著這件事讓你很害怕。有些秘密太沉重，不能自己守著。告訴一位信任的大人才是對的。`,"Ditch with us?":`要一起翹課嗎？`,'{actorName} jerks a thumb at the exit. "We\'re skipping fourth period. Mall. You in?"':`{actorName}用大拇指比了比出口。「我們第四節要翹課去逛街。你要來嗎？」`,Skip:`翹課`,"The attendance office calls home before you even reach the mall. Detention and a grounded weekend.":`你們還沒走到商場，教務處就打電話到你家了。放學被留校，週末還被禁足。`,"A fun afternoon of nothing. You miss a quiz you'll have to make up.":`一個什麼都沒做的開心下午。你錯過一次小考，之後得補考。`,'"Can\'t, test next week."':`「不行，下週要考試。」`,"They leave without you. Class is boring but you pick up exactly what's on the test.":`他們沒帶你就走了。課很無聊，但你剛好學到考試要考的東西。`,"Suggest hanging out after school instead":`提議改成放學後再一起出去`,'{actorName} shrugs: "Fine, nerd. After school." You get both.':`{actorName}聳聳肩：「好啦，書呆子。放學後。」兩邊你都顧到了。`,"Send a pic?":`傳張照片？`,'A message from {actorName}: "send me something 😏 just for me, I promise I\'ll delete it"':`{actorName}傳來一則訊息：「傳點東西給我嘛 😏 只給我看，我保證會刪掉」`,"Send a photo":`傳照片`,"Two weeks later the photo is in a group chat with half the school. It isn't yours anymore.":`兩週後，那張照片出現在半個學校的人都在的群組裡。它已經不再屬於你了。`,"Nothing happens, as far as you know. You have no way to check where it went.":`就你所知，什麼事都沒發生。但你根本沒辦法確認它被傳到哪裡去了。`,'"Not happening." Block if they push.':`「不可能。」對方再逼就封鎖。`,"{actorName} sends a sulky emoji, then nothing. Anyone who pressures you for a photo isn't safe to send one to.":`{actorName}傳了一個不高興的表情符號，然後就沒下文了。會逼你傳照片的人，本來就不是可以安心傳照片的對象。`,"Send a meme of a potato instead":`改傳一張馬鈴薯迷因`,'{actorName} replies "lol ok fair." The moment passes without anyone getting hurt.':`{actorName}回：「哈哈好啦有道理。」這一刻就這樣過去了，沒有人受傷。`,"Everyone else's life":`別人的人生`,"Beach trips, new cars, perfect skin, perfect friends. It's 1 a.m. and you feel worse every swipe.":`海邊旅行、新車、完美的皮膚、完美的朋友。現在是凌晨 1 點，你每滑一下就更難過一點。`,"Keep scrolling":`繼續滑`,"Two more hours vanish. You go to bed tired and feeling like you're losing a race nobody told you about.":`又有兩個小時不見了。你累著去睡覺，覺得自己好像在一場沒人告訴你的比賽裡輸掉了。`,"Put the phone in another room":`把手機放到別的房間`,"The urge to check lasts about four minutes. Then you sleep better than you have in weeks.":`想看手機的衝動大概只持續四分鐘。然後你睡得比過去幾週都好。`,"Mute the accounts that make you feel bad":`把讓你心情變差的帳號設為靜音`,"Thirty mutes later, your feed is friends, dogs and a guy who restores old furniture. Much better.":`靜音了三十個帳號之後，你的動態只剩朋友、狗狗，還有一個在修復老家具的人。好多了。`,"Get rich quick":`快速致富`,'A slick ad: "Teens are making $500/day with this betting app! Free $20 bonus, deposit now!"':`一則很精美的廣告：「青少年用這個博弈 App 每天賺 $500！免費送 $20 獎金，現在就儲值！」`,"Deposit $50":`儲值 $50`,"You win $80 on your first bet. It feels amazing. That feeling is exactly how they hook you.":`你第一次下注就贏了 $80。感覺超棒。而這種感覺，正是他們讓你上鉤的方法。`,"The bonus has a catch and the $50 is gone by midnight. You almost deposit more to win it back.":`那筆獎金有陷阱，$50 到半夜就沒了。你差點又儲值更多想贏回來。`,"Scroll past":`滑過去`,"Another ad. Another skip. The house always wins.":`又一則廣告，又滑過去。莊家永遠是贏家。`,"Look up the app's reviews first":`先查查這個 App 的評價`,"Hundreds of reviews from people who couldn't withdraw. You report the ad.":`幾百則評論都說錢領不出來。你檢舉了這則廣告。`,"You've been selected!":`恭喜你中選了！`,'A DM from a verified-looking account: "Congrats! You won a gaming PC. Just pay $30 shipping and confirm your login to claim."':`一個看起來像官方認證的帳號傳私訊給你：「恭喜！你贏得一台電競電腦。只要付 $30 運費並確認你的登入資料就能領取。」`,"Pay and log in":`付錢並登入`,"No PC. Your account starts spamming the same scam to all your friends. The $30 is gone.":`沒有電腦。你的帳號開始對所有朋友狂發同樣的詐騙訊息。那 $30 也沒了。`,"Ignore it":`不理它`,"You didn't enter any contest. Delete.":`你根本沒參加過什麼抽獎。刪除。`,"Report it and warn your friends":`檢舉它，並提醒朋友`,"Your warning saves two friends who got the same message.":`你的提醒救了兩個也收到同樣訊息的朋友。`,"Dare you":`敢不敢`,'{actorName} grins and nods at a rack of sunglasses. "Bet you won\'t just walk out with a pair."':`{actorName}咧嘴一笑，朝一排太陽眼鏡點點頭。「賭你不敢拿一副直接走出去。」`,"Pocket them":`塞進口袋`,"Loss prevention stops you at the door. Police, a parent pick-up and a theft charge, for a $20 item.":`防損人員在門口攔住你。警察、爸媽來領人，還背上竊盜罪名，就為了一個 $20 的東西。`,"You walk out, heart hammering. {actorName} cheers. The glasses look cheap in the car.":`你走了出去，心臟狂跳。{actorName}在歡呼。到了車上，那副眼鏡看起來好廉價。`,"Laugh it off and keep browsing":`笑笑帶過，繼續逛`,'"Not worth it." {actorName} calls you lame, then forgets about it five minutes later.':`「不值得啦。」{actorName}說你很遜，五分鐘後就忘了這件事。`,"Limited drop":`限量發售`,'Sneakers you\'ve never heard of are "selling out today only" for $140. A line is forming.':`一雙你從沒聽過的球鞋，標價 $140，「只限今天，賣完為止」。已經開始有人排隊了。`,"Buy them":`買下去`,"Fun for a day. By next week they're just shoes, and that money is gone.":`開心了一天。到了下週，它們就只是一雙鞋，而那筆錢已經沒了。`,"Your card declines in front of the whole line. Mortifying, but it saved you $140.":`你的卡在整排人面前被拒刷。超丟臉，但幫你省下了 $140。`,"Sleep on it":`想一晚再說`,"By tomorrow you don't even want them. $140 still in your pocket.":`到了明天，你根本就不想要了。$140 還在你口袋裡。`,"Free T-shirt with sign-up":`辦卡送 T 恤`,'A booth offers a free hoodie and a $1,500 credit card. "Takes thirty seconds, builds your credit!"':`一個攤位送免費帽 T，還有一張額度 $1,500 的信用卡。「只要三十秒，幫你建立信用！」`,"Sign up and treat yourself":`辦卡，犒賞自己`,"New phone case, new jacket, dinner out. $600 on the card at 27% interest. The minimum payment looks so small.":`新手機殼、新外套、外出吃大餐。卡上欠了 $600，年利率 27%。最低應繳金額看起來好少。`,"Sign up, use it only for gas, pay in full monthly":`辦卡，只用來加油，每月全額繳清`,"Autopay set to the full balance. Your credit score quietly climbs and you never pay a cent of interest.":`自動扣款設為全額繳清。你的信用分數默默上升，而且一毛利息都沒付過。`,"Take a pamphlet, decline the card":`拿份傳單，不辦卡`,"No hoodie, no debt. You read the fine print at home: 27% APR. Yikes.":`沒有帽 T，也沒有負債。你回家讀了小字：年利率 27%。好可怕。`,"The customer is always...":`顧客永遠是……`,'A customer slams their coffee down. "This is WRONG. Are you stupid? Get me your manager."':`一位顧客把咖啡用力摔在櫃台上。「這杯根本做錯了。你是笨蛋嗎？叫你們經理來。」`,"Snap back":`頂回去`,"Your manager hears the whole thing. You're sent home without pay for the rest of the shift.":`經理全都聽到了。你被叫回家，剩下的班沒有薪水。`,"It feels great for a second. Your manager gives you a long look.":`爽了一秒鐘。經理盯著你看了很久。`,"Apologize and remake it":`道歉並重做一杯`,"You remake it with a calm smile. They leave grumbling but don't complain.":`你帶著平靜的微笑重做了一杯。對方邊走邊碎念，但沒有客訴。`,"Stay calm, acknowledge their frustration, fix it fast":`保持冷靜，同理對方的不滿，快速處理`,'"That\'s frustrating, let me fix it right now." They soften and leave a $5 tip. Your manager noticed.':`「這真的很讓人不開心，我馬上幫您處理。」對方態度軟化，還留了 $5 小費。經理都看在眼裡。`,"They stay rude, but you stay steady. Your manager thanks you afterward.":`對方還是很沒禮貌，但你一直很沉穩。事後經理向你道謝。`,"Can you stay late?":`可以加班嗎？`,'Your boss catches you clocking out. "Someone called in sick. Can you stay three more hours?" You have a test tomorrow.':`老闆在你打卡下班時攔住你。「有人請病假。你可以再多留三個小時嗎？」你明天有考試。`,Stay:`留下來`,"Extra cash and your boss owes you one. You'll study on four hours of sleep.":`多賺了一筆，老闆也欠你一個人情。你只能睡四個小時就去讀書。`,"Explain you have a test and offer to cover this weekend instead":`說明你有考試，改提議這個週末來代班`,"Your boss respects the counter-offer. Weekend shift it is.":`老闆很欣賞你的提議。那就週末上班吧。`,"Just say no":`直接拒絕`,'"No worries, I\'ll find someone." Your evening is yours.':`「沒關係，我再找別人。」今晚是屬於你的。`,"Your boss sighs loudly. You go home anyway. Boundaries feel awkward at first.":`老闆大聲嘆了口氣。你還是回家了。剛開始設立界線總是會有點尷尬。`,"The raise talk":`加薪談話`,'Your manager leans back. "So, you wanted to talk?"':`經理往後一靠。「所以，你想談什麼？」`,"Lay out what you've done: on time, trained new hires, covered shifts":`列出你的表現：準時、帶新人、幫忙代班`,'"Not yet, but keep this up and we\'ll revisit in three months." Now you know exactly what to work on.':`「現在還不行，但繼續保持，三個月後我們再談。」現在你很清楚該往哪裡努力了。`,'"Honestly, you\'re right." A 10% raise starting next paycheck, plus a little back pay.':`「老實說，你說得對。」下次發薪起加薪 10%，還補發一點差額。`,"Say you'll quit if you don't get one":`說不加薪你就要辭職`,'"Then I guess this is your two weeks\' notice." Oops.':`「那我想這就是你的離職通知了，兩週後生效。」糟了。`,"They cave, grudgingly, with a small raise. You lost a lot of goodwill getting it.":`經理不太情願地讓步，給了一點點加薪。但你為此賠上了不少好感。`,"Chicken out and ask about the schedule instead":`臨陣退縮，改問班表的事`,"You leave with next week's schedule and the same pay. You don't get what you don't ask for.":`你拿著下週的班表離開，薪水一樣。你不開口要，就不會得到。`,"Faster gains":`更快長肌肉`,"{actorName} flexes in the mirror. \"You want to get big fast? I've got stuff that's not exactly legal. Way better than protein.\"":`{actorName}對著鏡子秀肌肉。「想快點練大隻嗎？我有一些不太合法的東西。比蛋白粉有效多了。」`,"Try it":`試試看`,"Gains at first, then acne, mood swings and a racing heart. Your doctor is alarmed by your bloodwork.":`一開始肌肉變大，接著是痘痘、情緒起伏和心跳過快。醫生看到你的抽血報告嚇了一跳。`,"Your arms grow and your temper shortens. You have no idea what you're putting in your body.":`你的手臂變粗，脾氣變差。你根本不知道自己往身體裡打了什麼。`,"Stick with food, sleep and training":`靠飲食、睡眠和訓練就好`,"Slower gains, but they're yours and they last.":`肌肉長得比較慢，但那是你自己的，而且會持久。`,"Ask the trainer about it":`去問健身教練`,"The trainer explains what steroids do to a growing body and builds you a real program.":`教練解釋類固醇對發育中的身體有什麼影響，並幫你設計了一套真正的訓練計畫。`,"You could be a model":`你可以當模特兒`,'An older stranger approaches with a business card. "You have the look. I\'m scouting. Come to my studio tonight, just you, and bring $200 for headshots."':`一個年紀比較大的陌生人拿著名片走過來。「你很有那種感覺。我在找新人。今晚來我的工作室，一個人來就好，帶 $200 拍形象照。」`,'Go to the "studio"':`去那間「工作室」`,"The address is an empty apartment and he won't stop insisting you stay. You get out, shaking, and call home.":`那個地址是一間空公寓，他一直堅持要你留下來。你逃了出來，全身發抖，打電話回家。`,'He takes the $200 and some blurry photos. The "agency" stops answering by the next week.':`他收了 $200，拍了幾張模糊的照片。那間「經紀公司」隔週就聯絡不上了。`,"Say no and walk to where people are":`拒絕，走到人多的地方`,"Real agencies don't charge you up front or ask you to come alone. You tell a parent about it.":`正規的經紀公司不會先跟你收錢，也不會要你一個人去。你把這件事告訴了爸媽。`,'Look up the "agency" on your phone right there':`當場用手機查這間「經紀公司」`,"No website, no reviews, a scam warning on a forum. When you look up, he's already walking away.":`沒有網站、沒有評價，論壇上還有詐騙警告。你抬起頭時，他已經走遠了。`,"Advice from a stranger":`陌生人的建議`,'{actorName}, an older regular, sits next to you. "Want some advice I wish I\'d heard at your age?"':`{actorName}是這裡的常客，年紀比較大，在你旁邊坐下。「想聽一些我希望自己在你這個年紀就聽過的建議嗎？」`,"Sure, listen":`好啊，聽聽看`,'"Start saving something, anything, now. And pick friends who make you better." {actorName} smiles and feeds the ducks.':`「現在就開始存錢，多少都好。還有，挑會讓你變得更好的朋友。」{actorName}笑了笑，繼續餵鴨子。`,"Put your earbuds in":`戴上耳機`,"You zone out to music. A nice, empty twenty minutes.":`你沉浸在音樂裡放空。美好又空白的二十分鐘。`,"A job offer":`一份工作邀約`,"A recruiter calls. A company across town wants you: 20% more pay, but longer hours and a new team.":`一位獵人頭打電話來。城市另一頭的一間公司想找你：薪水多 20%，但工時更長，還要適應新團隊。`,"The new role stretches you in the best way. Your first paycheck makes it real.":`新職位讓你以最好的方式成長。第一份薪水入帳，一切都變得真實了。`,"The pay is better, the hours are brutal. You're learning, but you're tired.":`薪水比較好，工時卻很操。你在學東西，但你很累。`,"Use it to negotiate with your current boss":`拿它去跟現在的老闆談條件`,"Your boss matches it. Same desk, more money, and they know your value now.":`老闆給了你同樣的條件。同一張辦公桌，更多的錢，而且老闆現在知道你的價值了。`,"Your boss can't match. At least you know your market value now.":`老闆給不出同樣的條件。至少你現在知道自己的市場行情了。`,"Turn it down":`婉拒`,"You like your life as it is. That's a real answer too.":`你喜歡現在的生活。這也是一個真心的答案。`,"Promotion on the table":`升遷機會來了`,'Your manager pulls you aside. "We want you to lead the team. More pay, more responsibility."':`經理把你拉到一旁。「我們想請你帶領團隊。薪水更多，責任也更大。」`,Accept:`接受`,"You turn out to be a natural at it. Your team actually likes coming to work.":`原來你天生就是這塊料。你的團隊真的很喜歡來上班。`,"Managing people is harder than doing the work. You take a leadership course.":`管人比做事難多了。你去上了一門領導力課程。`,"Decline, you love the hands-on work":`婉拒，你熱愛第一線的工作`,"Your manager respects it. Not every path has to go up.":`經理尊重你的決定。不是每條路都一定要往上爬。`,"You deserve it":`你值得擁有`,"Your raise just hit. A shiny new car lease is calling, and so is a nicer apartment.":`加薪剛入帳。租一台閃亮新車的念頭在召喚你，換一間更好的公寓也是。`,"Upgrade everything":`全部升級`,"It feels amazing for a month. Then the new payments eat the whole raise and then some.":`爽了一個月。然後新的分期付款吃掉了整筆加薪，還不夠。`,"Invest half the raise, enjoy the other half":`加薪的一半拿去投資，另一半好好享受`,"A nice dinner out, and $500 into an index fund. Future you is grinning.":`外出吃一頓好的，再把 $500 投入指數型基金。未來的你笑得合不攏嘴。`,"Keep living like before":`照原本的方式生活`,"Same car, same apartment, growing savings. Quietly powerful.":`一樣的車、一樣的公寓，存款越來越多。低調但很有力量。`,"Can't-miss stock tip":`穩賺不賠的明牌`,'{actorName} leans in. "My buddy says this coin is going to 10x by Friday. Put in everything you can."':`{actorName}湊過來。「我朋友說這個幣週五前會漲 10 倍。能投多少就投多少。」`,"Put in $1,000":`投入 $1,000`,"It actually pops. You sell at 2x and feel like a genius. You'll be tempted to try that again.":`它真的漲了。你在 2 倍時賣掉，覺得自己是天才。你會忍不住想再試一次。`,'It drops 80% by Friday and the "buddy" stops answering. $800 gone.':`到了週五跌了 80%，那個「朋友」也不回訊息了。$800 沒了。`,"Pass, stick to your index fund":`不要，繼續投資你的指數型基金`,"Boring wins. You check back in a month and the coin is down 90%.":`無聊的人笑到最後。一個月後你再去看，那個幣已經跌了 90%。`,"Research money basics instead":`改去研究理財基本知識`,"You read about diversification and fees for an hour. Best investment you made all year.":`你花了一個小時研讀分散投資和手續費。這是你今年最好的一筆投資。`,"Down the rabbit hole":`掉進資訊的無底洞`,'You read about the stock market. One article screams "Options trading: turn $500 into $50,000!" Another explains index funds.':`你在研究股市。一篇文章大喊：「選擇權交易：$500 變 $50,000！」另一篇則在解釋指數型基金。`,"Try options trading":`試試選擇權交易`,"You make $150. Then you lose $400 trying to do it again.":`你賺了 $150。接著想再來一次，卻賠了 $400。`,"Your $300 evaporates in an afternoon.":`你的 $300 一個下午就蒸發了。`,"Start a small index fund habit":`開始小額投資指數型基金的習慣`,"You move ${amt} into a broad index fund. It'll take decades, and that's the point.":"你把 ${amt} 投入一檔廣泛分散的指數型基金。這需要幾十年，而這正是重點。","The doctor's face":`醫生的表情`,'At your checkup, the doctor frowns at your blood pressure. "If nothing changes, we\'re looking at real problems in ten years."':`健康檢查時，醫生看著你的血壓皺起眉頭。「如果什麼都不改變，十年後就會出大問題。」`,"Start walking every day and cook more":`開始每天走路，多自己煮飯`,"It's hard for two weeks, then it's routine. Your next numbers are better.":`前兩週很辛苦，之後就成了習慣。下一次的檢查數字變好了。`,"Ignore it, you feel fine":`不理它，你覺得自己好好的`,"You feel fine. Until you don't. The doctor's warning echoes the next time you get winded on the stairs.":`你覺得自己好好的。直到有一天不是了。下一次爬樓梯喘不過氣時，醫生的警告在你耳邊響起。`,"Ask for a plan and a follow-up date":`請醫生給你一份計畫和回診日期`,"A real plan with checkpoints. Six months later the doctor is smiling.":`一份有檢查點的真正計畫。六個月後，醫生笑了。`,"A call from home":`家裡打來的電話`,"Your parent's car broke down and they need $1,200 to keep getting to work.":`你爸媽的車壞了，需要 $1,200 才能繼續開車去上班。`,"Pay from your emergency fund":`用緊急預備金支付`,"You cover it without breaking a sweat. This is exactly what an emergency fund is for.":`你輕輕鬆鬆就付清了。這正是緊急預備金存在的意義。`,"Your savings only covers ${fromSavings}. The rest comes out of rent money. It's tight for a month.":"你的存款只夠付 ${fromSavings}。剩下的得從房租裡挪。這個月手頭很緊。","Put it on a credit card":`刷信用卡`,"Problem solved today. The interest will keep solving itself into a bigger problem.":`今天的問題解決了。但利息會讓它自己慢慢滾成一個更大的問題。`,"Say you can't right now":`說你現在沒辦法`,"They understand, but it's a quiet call. You promise yourself you'll build a cushion.":`他們能理解，但電話那頭很安靜。你答應自己要存一筆緊急預備金。`,"Be your own boss!":`當自己的老闆！`,'{actorName} messages after years of silence. "Hey hun! Amazing opportunity, just $500 for a starter kit and you\'ll be earning in weeks!"':`多年沒聯絡的{actorName}突然傳訊息來。「嗨親愛的！超棒的機會，只要 $500 買入門組合，幾週內就能開始賺錢！」`,"Buy the starter kit":`買入門組合`,"You sell three bottles to your aunt. The rest sit in your closet. {actorName} wants you to recruit your friends now.":`你賣了三瓶給你阿姨，剩下的全堆在衣櫃裡。{actorName}現在要你去拉朋友加入。`,"Politely decline":`禮貌地拒絕`,'"Not for me, but I hope it goes well!" {actorName} sends a sad emoji.':`「不適合我，但祝你順利！」{actorName}回了一個難過的表情符號。`,"Ask what percentage of sellers actually profit":`問有多少比例的賣家真的有賺錢`,"{actorName} can't answer. You look it up: most people in these schemes lose money.":`{actorName}答不出來。你查了一下：大多數參加這種模式的人都是賠錢的。`,"Open house":`開放看屋`,"You tour a small house you love. The agent says you're approved for way more than you planned to spend.":`你參觀了一間很喜歡的小房子。仲介說你能核貸的金額，遠遠超過你原本打算花的錢。`,'Buy the bigger house you\'re "approved" for':`買你「核貸得到」的那間大房子`,"You don't have enough for the down payment anyway. Maybe that's a blessing.":`反正你也付不出頭期款。也許這是好事。`,"Gorgeous house. Every paycheck now disappears into the mortgage, and nothing is left over.":`房子很漂亮。現在每份薪水都消失在房貸裡，一毛都不剩。`,"Buy the small one, keep payments under a third of income":`買小間的，房貸控制在收入的三分之一以內`,"Not quite enough saved yet. You set a down-payment goal.":`存的錢還不太夠。你訂了一個存頭期款的目標。`,"You own a home and still have breathing room every month.":`你有了自己的房子，每個月還有喘息的空間。`,"Keep renting for now":`暫時繼續租房子`,"Renting isn't throwing money away when it keeps you flexible. You keep saving.":`如果租屋讓你保有彈性，那就不是把錢丟水裡。你繼續存錢。`,"Just a few blocks":`就幾條街而已`,"Closing time. Your car is right outside and home is only ten minutes away. You feel... mostly fine.":`打烊了。你的車就停在外面，回家只要十分鐘。你覺得……大致上還好。`,"Drive yourself home":`自己開車回家`,"You drift through a red light into another car. Everyone lives, barely. DUI, license suspended, lawyer bills.":`你恍神闖過紅燈，撞上另一台車。大家都活了下來，但很險。酒駕、駕照被吊扣、律師費。`,"Blue lights in the mirror. DUI, a night in a cell, a suspended license and a $3,000 fine.":`後照鏡裡出現警示燈。酒駕、在拘留室過一夜、駕照被吊扣，還有 $3,000 罰款。`,"You make it home. You don't remember the drive, which is terrifying.":`你平安到家了。但你完全不記得自己是怎麼開回來的，這才可怕。`,"Call a ride, get the car tomorrow":`叫車回家，明天再來牽車`,"Twenty bucks and a slightly annoying morning. That's the whole cost.":`二十塊錢，加上一個有點麻煩的早上。代價就只有這樣。`,"Running on empty":`電量耗盡`,"You stare at your screen for twenty minutes without typing. Everything feels pointless and heavy.":`你盯著螢幕二十分鐘，一個字都沒打。一切都感覺沉重又沒意義。`,"Push through, more coffee":`硬撐下去，再來杯咖啡`,"You make the deadline and then sleep through your weekend. The tank is lower than before.":`你趕上了截止期限，然後整個週末都在睡覺。你的電量比之前更低了。`,"Take a few days off":`休幾天假`,"You sleep, walk, see friends. Coming back, you work better in half the hours.":`你睡覺、散步、跟朋友見面。回來之後，你用一半的時間就做得更好。`,"Talk to someone about how you've been feeling":`找人聊聊你最近的感受`,"A therapist helps you see the pattern. You set real boundaries at work.":`心理師幫你看清了這個模式。你在工作上設下了真正的界線。`,"Future you":`未來的你`,'HR emails: "Reminder: we match 401(k) contributions up to 5%. You\'re currently contributing 0%."':`人資寄信來：「提醒：公司會配合提撥 401(k) 退休金，最高到 5%。你目前的提撥是 0%。」`,"Sign up for the full match":`提撥到能拿滿公司配合的額度`,"Free money from your employer, invested for decades. Your paycheck barely notices.":`雇主送你的錢，投資幾十年。你的薪水幾乎感覺不到差別。`,"Later, money is tight":`以後再說，現在手頭緊`,"Later becomes next year, then the year after. Every year you wait costs future you more.":`以後變成了明年，然後是後年。每多等一年，未來的你就要付出更多代價。`,"Graduation day":`畢業典禮`,"You walk across the stage with a {toFixed} GPA. Caps fly. Now what? Your grades and record decide which doors are open.":`你帶著 {toFixed} 的 GPA 走過台上。學士帽滿天飛。接下來呢？你的成績和紀錄決定了哪些門為你打開。`,"Go to college (scholarship)":`上大學（獎學金）`,"Started college on a scholarship.":`拿獎學金上了大學。`,"Your hard work paid off: a scholarship covers most of tuition.":`你的努力有了回報：獎學金幫你付了大部分學費。`,"Go to college (student loans, $40k)":`上大學（學貸 $40k）`,"Started college with $40k in loans.":`背著 $40k 學貸上了大學。`,"You’re in! The loan paperwork is long. That debt will grow if you ignore it.":`你錄取了！學貸文件好長一疊。如果你不管它，這筆債會越滾越大。`,"Trade school (electrician)":`技職學校（水電技師）`,"Enrolled in trade school.":`進入技職學校就讀。`,"Hands-on training, small loans, and a skill that’s always in demand.":`實作訓練、小額貸款，還有一門永遠有需求的技能。`,"Start working full-time now":`現在就開始全職工作`,"Started working as a {title}.":`開始擔任{title}。`,"You start as a {title} at ${toLocaleString} a year. Money now; fewer doors later.":"你從{title}做起，年薪 ${toLocaleString}。現在就有錢賺；但以後的選擇會比較少。",Someone:`某人`,Impairment:`酒醉程度`},r={"A 401(k) match is an instant 100% return. Starting at 25 instead of 35 can roughly double what you retire with.":`401(k) 雇主相對提撥等於立刻賺 100%。25 歲就開始存，而不是 35 歲才開始，退休時的錢大約能多一倍。`,"A lender’s maximum isn’t your budget. Keeping housing costs under about a third of income leaves room to save, invest and handle surprises.":`銀行願意借你的上限不等於你的預算。把居住支出控制在收入約三分之一以下，才有餘裕存錢、投資和應付意外。`,"A record follows you":`前科會一直跟著你`,"A shoplifting charge for a $20 item can show up on background checks for jobs, college and apartments. The thrill lasts minutes.":`為了一個 $20 的東西被控竊盜，紀錄可能在求職、申請大學和租屋的背景調查中被查到。刺激感只維持幾分鐘。`,"Addiction is a trap, not a choice you keep making":`成癮是陷阱，不是你一再做出的選擇`,"Alcohol changes your judgment first":`酒精最先影響的是判斷力`,"Asking for a raise with evidence of your value is normal. The worst answer is usually “not yet.”":`帶著能證明自身價值的成果去爭取加薪很正常。最壞的答案通常只是「還不是時候」。`,"At ~25% interest, a $1,000 balance paid at the minimum can take years and cost hundreds extra. Pay the full balance every month or don’t borrow.":`利率約 25% 時，$1,000 的卡費只繳最低應繳金額，可能要好幾年才繳得完，還會多付好幾百。每個月全額繳清，不然就別借。`,"Betting apps are engineered so most users lose over time. Early wins are the hook.":`博弈 App 經過精心設計，大多數使用者長期下來都會輸錢。一開始的小贏就是誘餌。`,"Build an emergency fund":`建立緊急預備金`,"Burnout is real":`過勞倦怠是真的`,"Buy less house than you’re approved for":`買房別買到銀行核貸的上限`,"Bystanders have power":`旁觀者也有力量`,"Cheating robs you twice":`作弊讓你損失兩次`,"Choices have consequences you can’t undo":`有些選擇的後果無法挽回`,"Compound interest is a superpower":`複利是一種超能力`,"Consent is clear, ongoing and sober":`同意必須清楚、持續且清醒`,"Credit card debt grows fast":`卡債會越滾越快`,"Delayed gratification":`延遲享樂`,"Everyone posts their highlight reel. Comparing your real life to it hurts your mood. Set limits and spend the time on things that build you.":`每個人只會貼出自己的精華片段。拿真實生活和這些比，只會讓心情變差。替自己設下限制，把時間花在能讓你成長的事情上。`,"Exercise and good food add years to your life and make you sharper. It’s the one asset you can’t buy back later.":`運動和好好吃飯能讓你多活好幾年，頭腦也更清楚。這是你以後花錢也買不回來的資產。`,"Feeds are designed to keep you scrolling":`動態牆就是設計來讓你一直滑的`,"Feeling low for weeks isn’t weakness. Talking to a friend, parent, counselor or a crisis line (like 988 in the US) helps more than holding it in.":`連續好幾週心情低落不是軟弱。和朋友、爸媽、輔導老師聊聊，或打給求助專線（台灣可撥 1925 安心專線），都比自己悶著好。`,"Friends shape your habits. Kind, driven friends pull you up; reckless ones pull you into their risks. Choose your circle on purpose.":`朋友會影響你的習慣。善良又上進的朋友會拉你一把；魯莽的朋友會把你拖進他們的風險裡。用心選擇你的圈子。`,"Getting home safely beats any awkwardness. Call a parent, a cab, or stay over. Most parents would rather get a 2 a.m. call than a call from a hospital.":`平安回家比任何尷尬都重要。打給爸媽、叫計程車，或乾脆留下來過夜。大多數爸媽寧可半夜 2 點接到你的電話，也不想接到醫院打來的電話。`,"Getting lucky isn’t the same as making a good choice":`運氣好不等於做了好選擇`,"Grades and skills widen your options: scholarships, better jobs, higher pay. The habit of learning matters even more than any one test.":`成績和技能能幫你打開更多選擇：獎學金、更好的工作、更高的薪水。比起任何一次考試，持續學習的習慣更重要。`,"Health is wealth":`健康就是財富`,"Hype is not a plan":`炒作不是計畫`,"If it sounds too good to be true…":`聽起來好得不像真的時……`,"It’s never too late to change course":`改變方向永遠不嫌晚`,"Kindness compounds too":`善意也會複利`,"Learning opens doors":`學習能打開大門`,"Listening is the core of EQ":`傾聽是 EQ 的核心`,"Long before you feel drunk, alcohol lowers inhibition and slows reaction time. Decisions that seem fine while drinking often aren’t. For teens it also harms the developing brain.":`在你覺得自己醉之前，酒精早已降低你的自制力、拖慢反應速度。喝酒時覺得沒問題的決定，事後看往往並非如此。對青少年來說，酒精還會傷害仍在發育的大腦。`,"Looking good is mostly habits":`好看主要靠習慣`,"Meme coins and hot tips swing wildly. Only risk what you can afford to lose. Boring, diversified investing wins over decades.":`迷因幣和小道消息漲跌劇烈。只拿你輸得起的錢去冒險。無聊但分散的投資，長期下來才會勝出。`,"Mistakes don’t have to define you. Asking for help, owning what happened and building new habits can turn a life around.":`犯過的錯不必定義你是誰。尋求幫助、承擔責任、培養新習慣，都能讓人生重新開始。`,"Money invested early grows on its growth. $1,000 in an index fund at 15 can be worth over $20,000 at 65 without adding a cent. Cash under the mattress loses value to inflation.":`越早投資的錢，會靠著已經賺到的錢繼續成長。15 歲時投入指數基金的 $1,000，就算之後一毛都不加，到 65 歲也可能超過 $20,000。藏在床底下的現金則會被通膨吃掉。`,"Most MLM sellers lose money":`大多數做多層次傳銷的人都在賠錢`,"Most bullying stops within seconds when someone steps in or gets help. Silence tells the bully it’s okay.":`只要有人出面制止或去找人幫忙，大多數霸凌幾秒內就會停止。沉默等於告訴霸凌者這樣沒關係。`,"Multi-level marketing pays mostly for recruiting, not selling. Studies find the vast majority of participants earn less than they spend.":`多層次傳銷的收入主要來自拉人，而不是賣東西。研究發現，絕大多數參與者賺的錢比花的還少。`,"Never leave a drink unattended or accept one you didn’t see poured. If you or a friend suddenly feel much drunker than you should, get to a trusted person and get help immediately.":`絕對不要讓飲料離開視線，也不要接受沒親眼看著倒的飲料。如果你或朋友突然覺得醉得比平常快很多，立刻到信任的人身邊並尋求協助。`,"Never ride with an impaired driver":`絕不搭酒後或嗑藥後駕駛的車`,"Never skip the employer match":`別放棄雇主相對提撥`,"Nothing bad happened this time. That doesn’t make the choice safe — risky choices are a lottery you eventually lose.":`這次沒出事，不代表這個選擇是安全的——冒險的選擇就像樂透，總有一天會輸。`,"Once a photo is sent, you lose control of it. Sharing intimate images of minors is illegal — even of yourself. Colleges and employers look you up.":`照片一旦傳出去，你就再也無法控制它。散布未成年人的私密影像是違法的——就算是你自己的也一樣。大學和雇主都會上網查你。`,"One pill can kill":`一顆藥就能致命`,"One pod can hold as much nicotine as a pack of cigarettes. Teen brains get addicted faster, and the cravings then cost money, mood and lung health.":`一顆菸彈的尼古丁可能跟一整包菸一樣多。青少年的大腦更快上癮，接下來的菸癮會耗掉你的錢、心情和肺部健康。`,"Only a clear, freely given yes counts — and it can be taken back any time. Someone who is drunk or high can’t consent. Respecting a “no” is the bare minimum of respect.":`只有清楚、出於自願的「好」才算數——而且隨時都可以收回。喝醉或嗑藥的人無法表示同意。尊重對方的「不要」，是最基本的尊重。`,"People feel cared for when they are heard, not fixed. Ask questions, reflect what you hear, then help if they want it.":`人在被傾聽時才會感受到關心，而不是被「解決」。多問問題、把聽到的說回給對方，對方需要時再幫忙。`,"Pills from friends or dealers are often counterfeit and can contain fentanyl — a few grains are lethal. There is no safe way to take a pill you didn’t get from a pharmacy.":`朋友或藥頭給的藥常常是假藥，可能含有吩坦尼——幾粒微量就足以致命。不是從藥局拿到的藥，沒有任何安全的吃法。`,"Real opportunities don’t require you to send money first, share passwords, or act “right now.” Pressure and urgency are the scammer’s tools.":`真正的機會不會要你先匯錢、給密碼，或叫你「現在立刻」行動。施壓和製造急迫感是詐騙集團的慣用手法。`,"Running on empty makes every activity less effective. Rest, food and friends aren’t a luxury — they’re what makes progress possible.":`精力耗盡時，做什麼都事倍功半。休息、吃飯和朋友不是奢侈品——它們是讓你進步的基礎。`,"Saying no is a skill":`說「不」是一種技能`,"Showing up on time, handling difficult customers and being reliable build a reputation that leads to bigger opportunities.":`準時上班、應對難搞的客人、做事可靠，會累積出好口碑，帶來更大的機會。`,"Sleep is a performance drug":`睡眠就是最好的表現增強劑`,"Sleep, hygiene, exercise and confidence do more for your appearance than expensive clothes — and they last longer.":`睡眠、清潔、運動和自信對外表的影響，比昂貴的衣服更大——而且更持久。`,"Small acts — listening, remembering birthdays, helping out — build trust over years. Strong relationships are one of the best predictors of a happy, long life.":`小小的舉動——傾聽、記得生日、伸出援手——會在多年間累積信任。穩固的人際關係，是預測快樂長壽最準的指標之一。`,"Steroids and unregulated supplements can damage your heart, liver, hormones and mood, especially in a body that is still growing. Food, sleep and consistent training work.":`類固醇和來路不明的補充品可能傷害心臟、肝臟、荷爾蒙和情緒，對還在發育的身體尤其危險。好好吃、好好睡、持續訓練才有用。`,"Substances rewire reward circuits so you need more to feel normal. Getting help early — counseling, a doctor, a trusted adult — is strength, not weakness.":`成癮物質會改變大腦的獎勵迴路，讓你需要更多才能感覺正常。及早求助——找諮商師、醫生或信任的大人——是堅強，不是軟弱。`,"Talk about it":`說出來`,"Teens need 8–10 hours. Missing sleep hurts memory, mood, reaction time and immune health — and the debt adds up night after night.":`青少年每天需要睡 8–10 小時。睡眠不足會影響記憶力、心情、反應速度和免疫力——而且睡眠負債會一晚一晚累積。`,"The house always wins":`莊家永遠是贏家`,"The internet never forgets":`網路永遠不會忘記`,"There are no shortcuts to strength":`變強沒有捷徑`,"Three to six months of expenses in savings turns a crisis into an inconvenience — and keeps you off high-interest credit when life happens.":`存下三到六個月的生活費，能把危機變成小麻煩——在生活出狀況時，也不必去借高利息的錢。`,"Unprotected sex risks pregnancy and STIs that can change your life plans. Waiting until you’re ready — and protection when you are — keeps your future open.":`沒有保護措施的性行為可能導致懷孕和性病，打亂你的人生規劃。等到準備好再說——準備好時也要做好防護——才能讓未來保有更多可能。`,"Vapes are built to hook you":`電子菸就是設計來讓你上癮的`,"Waiting 24 hours before a purchase kills most impulse buys. Every dollar spent now is a dollar that cannot grow for you later.":`購物前先等 24 小時，大部分衝動購物就會打消。現在花掉的每一塊錢，都是以後無法替你增值的錢。`,"Watch out for lifestyle creep":`小心生活水準不知不覺升級`,"Watch your drink":`顧好你的飲料`,"When every raise turns into a bigger car or apartment, you stay just as broke at a higher income. Save part of every raise before you get used to it.":`如果每次加薪都拿去換更大的車或房子，收入變高了，你還是一樣窮。在習慣之前，先把每次加薪的一部分存起來。`,"You become who you hang out with":`你會變成你身邊的那種人`,"You don’t get what you don’t ask for":`不開口就什麼都得不到`,"You risk getting caught — and even if you don’t, you skip learning the thing the grade was supposed to prove.":`你冒著被抓的風險——就算沒被抓到，也錯過了學會那份成績本來要證明的東西。`,"Your first job teaches more than money":`第一份工作教你的不只是賺錢`,"“No thanks, I’m good” is a complete sentence. Real friends respect it. Having an exit line ready makes it easier in the moment.":`「不用了，謝謝」就是一句完整的話。真正的朋友會尊重你。事先想好脫身的說法，到時候會更容易開口。`},i={Acquaintance:`熟人`,"Age {floor}":`{floor} 岁`,"Age {floor} · {money} · Pick one plan for each part of the day":`{floor} 岁 · {money} · 每个时段选一个计划`,"Age {minAge}+":`{minAge} 岁以上`,App:`外表`,Assets:`资产`,Average:`标准`,"Begin life →":`开启人生 →`,"Best friend":`死党`,Bottoms:`下装`,"Bought: {item}":`已购买：{item}`,Broad:`壮实`,Build:`体型`,Buy:`购买`,"Call a ride home":`打车回家`,"Cash never grows. Investments grow as time passes — especially in later life when years fly by.":`现金不会增值，投资会随时间增长——尤其在人生后期，时光飞逝。`,Continue:`继续`,"Create your teen":`创建你的角色`,"Day {day} · {v}":`第 {day} 天 · {v}`,"Debt {money}":`负债 {money}`,"Dislikes you":`讨厌你`,"Drink water":`喝水`,"End of day {v}":`第 {v} 天结束`,Enemy:`死对头`,Energy:`精力`,"Every day is a choice. Every choice shapes a life.":`每一天都是选择，每个选择都在塑造人生。`,Extra:`配饰`,Eyes:`眼睛`,Friend:`朋友`,Fun:`乐趣`,"Furniture appears at home and unlocks new actions there.":`家具会出现在家中，并解锁新的互动。`,"Game saved":`已保存`,Gender:`性别`,Hair:`头发`,"Hey {name}! 👋":`嘿，{name}！👋`,Hunger:`饱腹`,Hygiene:`清洁`,Int:`智力`,"Invested half your cash":`已拿一半现金去投资`,"Invested {amount}":`已投资 {amount}`,Language:`语言`,"Leave ➜":`离开 ➜`,"Legacy score":`传承分数`,"Lessons learned: {length} / {length2}":`已领悟的人生课题：{length} / {length2}`,Life:`人生`,"Life goals · {length}/{length2}":`人生目标 · {length}/{length2}`,"Life story":`人生故事`,"Live another life":`再来一生`,Name:`名字`,"Needs EQ {n}":`需要 EQ {n}`,"Needs {join}":`需要 {join}`,"Next day →":`进入下一天 →`,"Nobody to chat with here. Try a busier place.":`这里没人可以聊天，去人多的地方试试吧。`,None:`无`,"Not enough money":`钱不够`,"Not enough money for a ride. Call family instead.":`钱不够打车，给家人打个电话吧。`,"Not enough money.":`钱不够。`,Owned:`已拥有`,"Paid down debt":`已偿还部分债务`,"Part-time café":`咖啡店兼职`,"Passed away from {v}.":`因 {v} 去世。`,"Pay down debt ({money})":`还债（{money}）`,Phys:`体能`,"Queue is full":`行动队列已满`,Self:`自己`,Sell:`卖出`,Sim:`模拟`,Skin:`肤色`,Slim:`苗条`,Social:`社交`,"Start the day →":`开始新的一天 →`,Stranger:`陌生人`,Style:`发型`,"Tap on people in a scene to meet them. Friends influence who you become.":`点一下场景里的人就能认识他们。朋友会影响你成为怎样的人。`,"Tap to do this now":`点一下马上做`,"Think it over":`好好想想`,Top:`上衣`,Unavailable:`不可用`,Walk:`步行`,"Withdrew all":`已全部取出`,"You can do “{text}” at {where} later today.":`今天晚些时候可以在{where}做“{text}”。`,"You start at 14, in your first year of high school.":`你从 14 岁开始，刚上高一。`,"Your life":`你的人生`,"Your name":`你的名字`,home:`家里`,school:`学校`,"the bar":`酒吧`,"the café":`咖啡店`,"the gym":`健身房`,"the library":`图书馆`,"the mall":`商场`,"the park":`公园`,"the party":`派对`,"{icon} {label} delivered home!":`{icon} {label} 已送货到家！`,"{label} (tap to cancel)":`{label}（点一下取消）`,"{social} with {name}":`和 {name} {social}`,"⏰ 30 minutes left here":`⏰ 这里还剩 30 分钟`,"⏰ Time to move on":`⏰ 该走了`,"⏳ Life expectancy ~{round}":`⏳ 预期寿命 ~{round} 岁`,"▶ Continue life":`▶ 继续人生`,"☀️ Afternoon":`☀️ 下午`,"⚠️ High risk":`⚠️ 高风险`,"⚠️ Risky":`⚠️ 有风险`,"✅ Goal complete: {text}  {reward} ⭐":`✅ 目标完成：{text}  {reward} ⭐`,"✨ Start a new life":`✨ 开启新人生`,"❤️ Health {round}":`❤️ 健康 {round}`,"❤️ Needs":`❤️ 需求`,"⭐ {length}/{length2} goals today · {stars} stars this life":`⭐ 今日目标 {length}/{length2} · 本轮人生 {stars} 颗星`,"🌀 Everything is blurry. It’s hard to think straight…":`🌀 一切都很模糊，脑子转不动了……`,"🌅 Morning":`🌅 上午`,"🌇 Evening":`🌇 傍晚`,"🌙 Night":`🌙 夜晚`,"🎂 Age {floor}":`🎂 {floor} 岁`,"🎒 Backpack":`🎒 背包`,"🎒 GPA {toFixed}":`🎒 绩点 {toFixed}`,"🎧 Phones":`🎧 耳机`,"🎯 Grow all five — 💪 Physical ✨ Appearance 🧠 Intelligence 💛 EQ 💰 Assets. Each place grows different ones, and each plan comes with goals for the day.":`🎯 五项全面提升——💪 体能 ✨ 外表 🧠 智力 💛 EQ 💰 资产。不同地点提升的属性不同，每个计划还附带当天的目标。`,"🏆 Life goal achieved: {text}!":`🏆 人生目标达成：{text}！`,"👆 Tap people & things":`👆 点击人和物品`,"👓 Glasses":`👓 眼镜`,"👥 Friends":`👥 朋友`,"👥 People":`👥 人物`,"👶 Young parent":`👶 年轻父母`,"💨 Nicotine habit":`💨 尼古丁成瘾`,"💰 Money":`💰 金钱`,"💰 Net worth":`💰 净资产`,"💳 Credit card debt":`💳 信用卡欠款`,"💵 Cash {money}":`💵 现金 {money}`,"📈 Grow 5 attributes":`📈 提升 5 项属性`,"📊 Net worth {money}":`📊 净资产 {money}`,"📊 Stats":`📊 数据`,"📓 Journal":`📓 日志`,"📓 Learn life lessons":`📓 领悟人生课题`,"📓 Lesson learned":`📓 学到人生课题`,"📓 Lesson unlocked":`📓 人生课题已解锁`,"📓 Lessons":`📓 人生课题`,"📓 New lesson unlocked":`📓 新的人生课题已解锁`,"📓 Remember":`📓 记住`,"📝 Caught cheating":`📝 作弊被抓`,"📸 Leaked photo":`📸 照片泄露`,"🗓️ Plan each day":`🗓️ 安排每一天`,"😵 Sleep debt ×{n}":`😵 缺觉 ×{n}`,"🚕 You got home safe. Smart call.":`🚕 安全到家，明智的选择。`,"🚨 Criminal record":`🚨 犯罪记录`,"🚫 Suspended":`🚫 被停课`,"🤕 Hungover: everything is harder today":`🤕 宿醉：今天干什么都更费劲`,"🧠 Just enjoy the party without letting your Impairment climb past 30. It completes when you leave.":`🧠 尽情享受派对，但别让醉酒程度超过 30。离开时即完成。`,"🧢 Cap":`🧢 鸭舌帽`,"🩹 Injured":`🩹 受伤`,"🩺 STI":`🩺 性传播感染`,"unknown causes":`不明原因`,"⭐ Goal":`⭐ 目标`,"LifeSim: Choices":`人生模拟：选择`,"School day":`上学日`,Weekend:`周末`," (age {n}+)":`（{n} 岁以上）`,"{name} · you":`{name} · 你`,"Tap to do this goal":`点一下就去完成这个目标`,"another place":`其他地方`,"🤕 Hungover":`🤕 宿醉`,"⛓️ Addicted":`⛓️ 成瘾`,"♀ Female":`♀ 女生`,"♂ Male":`♂ 男生`,"Choose…":`选择…`,"Pick {n} more to see every goal.":`再选 {n} 个时段就能看到全部目标。`,"{n} goals":`{n} 个目标`,"🎯 Today's goals":`🎯 今日目标`,"📍 anywhere":`📍 任何地方`,"📍 {place}":`📍 {place}`,Glasses:`眼镜`,"👓 Round":`👓 圆框`,"🤓 Square":`🤓 方框`,"🕶️ Shades":`🕶️ 墨镜`,Back:`上一步`,"Click the floor to walk there, or use WASD / arrow keys. Click people and objects to see what you can do.":`点地板就会走过去，也可以用 WASD 或方向键。点人物或物品，看看能做什么。`,"Done early?":`提前完成了？`,"Every place has a timer":`每个地点都有倒计时`,Lessons:`人生课题`,"Let's go!":`出发吧！`,"Look for the gold arrow and your name tag. Everyone else is a classmate or a stranger.":`找找头顶的金色箭头和名牌。其他人都是同学或陌生人。`,"Moving around":`四处走走`,Next:`下一步`,"Tap the floor to walk there. Tap people and objects to see what you can do.":`点地板就会走过去。点人物或物品，看看能做什么。`,"This is you":`这就是你`,"Today's goals":`今日目标`,"When it runs out you move on to the next part of the day, so finish this place’s goals first.":`时间一到就会前往下一段行程，所以要先完成这里的目标。`,"💾 Save & quit":`💾 存档并退出`,"🛋️ Buy for home":`🛋️ 家具选购`,"✨ Suggested: boosts your {attr}":`✨ 推荐：提升你的{attr}`,"Go ▶":`去做 ▶`,"Leave to go to the next part of your day. Your stats, money and journal are under 📊 My life when you plan each day. Have a great first day!":`点离开就会前往下一段行程。每天规划时，可以在“📊 我的人生”查看属性、金钱和日志。祝你第一天顺利！`,"Tap a goal and your character goes to do it. The count shows how many are left today. ⭐ marks the things that help.":`点一个目标，角色就会去完成它。上面的数字显示今天还剩几个目标。⭐ 标出能帮你完成目标的东西。`,"📊 My life":`📊 我的人生`,"⏸ Paused, tap to continue":`⏸ 已暂停，点一下继续`,"🎯 {n} goals left":`🎯 还剩 {n} 个目标`,"🎉 All goals done!":`🎉 目标全部完成！`,Dating:`恋爱中`,"Not a friend yet":`还不是朋友`},a={Afternoon:`下午`,"Appreciates ~4%/yr, cuts rent. $240k mortgage.":`每年升值 ~4%，还能省房租。房贷 $240k。`,"Ask for a raise":`申请涨薪`,"Ask for advice":`寻求建议`,"Ask how they’re really doing":`问问对方还好吗`,"Ask on a date":`约对方出去`,"Ask the teacher a question":`向老师提问`,Bar:`酒吧`,"Bar with {name} (fake ID)":`和{name}去酒吧（假身份证）`,"Basketball Hoop":`篮球架`,Bathroom:`浴室`,Bed:`床`,Bench:`长椅`,"Bench Press":`卧推架`,"Big TV":`大电视`,"Big house party tonight. Everyone is talking about it.":`今晚有个超大的家庭派对，大家都在聊这事。`,Bookshelf:`书架`,Booth:`卡座`,"Bought a {toLowerCase} for home.":`给家里买了{toLowerCase}。`,"Bought a {toLowerCase}.":`买了{toLowerCase}。`,"Build a $1,000 net worth":`净资产达到 $1,000`,Bun:`丸子头`,"Burger & Boba":`汉堡＆奶茶`,"Business analyst":`商业分析师`,"Buy a new outfit ($80)":`买套新衣服（$80）`,Buzz:`寸头`,"Café Job":`咖啡店兼职`,"Café Table":`咖啡桌`,"Café barista":`咖啡店咖啡师`,"Call a safe ride home":`叫车安全回家`,"Call family":`给家人打电话`,Chat:`聊天`,Classes:`上课`,"Classes, tests, lockers, drama.":`上课、考试、储物柜，还有各种八卦。`,College:`大学`,"Comfy Bed":`舒适大床`,Compliment:`夸奖`,Computer:`电脑`,Couch:`沙发`,"Could 10× or go to zero.":`可能暴涨 10×，也可能归零。`,Curly:`卷发`,Dance:`跳舞`,"Dance Floor":`舞池`,Dartboard:`飞镖盘`,"Died from {cause}.":`死于{cause}。`,"Do 2 workouts":`锻炼 2 次`,"Do homework":`写作业`,"Do homework or read":`写作业或看书`,"Drinks Table":`酒水台`,"Drinks, darts and strangers.":`喝酒、扔飞镖，还有陌生人。`,"Duck Pond":`鸭子池塘`,"Dumbbell Rack":`哑铃架`,"Earn money and learn to deal with people.":`挣钱，也学会和人打交道。`,"Eat a meal":`吃饭`,"Eat junk food":`吃垃圾食品`,"Eat snacks":`吃零食`,Electrician:`电工`,"Espresso Machine":`意式咖啡机`,Evening:`晚上`,"Feed the ducks":`喂鸭子`,"Fiction Shelf":`小说书架`,Flirt:`撩一下`,"Food Court Table":`美食广场餐桌`,Fountain:`喷泉`,"Freedom! …and an unexcused absence.":`自由啦！……不过记了一次旷课。`,"Front Door (Call a Ride)":`大门（叫车）`,"Fun… but it makes you lazy.":`好玩……但会让人变懒。`,"Garden Bench":`花园长椅`,"Get a haircut ($35)":`理发（$35）`,"Get all 5 attributes to 50":`5 项属性全部达到 50`,"Get all 5 attributes to 70":`5 项属性全部达到 70`,"Get ready":`收拾打扮`,"Get your GPA to 3.5":`GPA 达到 3.5`,"Go for a jog":`去跑步`,"Go to college or trade school":`读大学或职校`,"Go to the park":`去公园`,"Go to work":`去上班`,"Goof off with classmates":`和同学瞎闹`,"Grab a soda":`来瓶汽水`,"Grab food ($10)":`买点吃的（$10）`,"Group Study Table":`小组学习桌`,Gym:`健身房`,"Hang by the lockers":`在储物柜边闲逛`,"Hang out at the mall":`去商场逛逛`,"Hang out with {name}":`和{name}出去玩`,"Have 2 good chats with people":`和别人好好聊 2 次`,"Have a best friend":`拥有一位挚友`,"Have a drink":`喝一杯`,"Have fun and stay in control":`玩得开心，也要保持清醒`,"Help 2 customers":`接待 2 位顾客`,"Help a customer":`接待顾客`,"High school":`高中`,"High school diploma":`高中毕业证`,"History Shelf":`历史书架`,"Hit the gym":`去健身房`,Home:`家`,"House (20% down)":`房子（首付 20%）`,"House Party":`家庭派对`,"Index fund":`指数基金`,"Invite to hang out":`约TA出去玩`,"Jackets Rack":`外套衣架`,"Jog, volunteer, feed ducks, meet people.":`跑步、做志愿者、喂鸭子、结识新朋友。`,"Jogging Trail":`跑步道`,"Join a study group":`加入学习小组`,Kitchen:`厨房`,"Kitchen Sink":`洗碗池`,"Learn 10 life lessons":`学会 10 条人生经验`,Library:`图书馆`,"Live to 80":`活到 80 岁`,Lockers:`储物柜`,Long:`长发`,"Loses ~15% value a year.":`每年贬值 ~15%。`,"Make 3 friends":`交 3 个朋友`,"Make fun of them":`嘲笑对方`,Mall:`商场`,"Mall Bench":`商场长椅`,"Manager's Office":`经理办公室`,"Meme coin":`迷因币`,Mingle:`到处社交`,Mirror:`镜子`,"Money & Careers":`理财与职业`,Morning:`早上`,Nap:`打个盹`,"New clothes, haircuts, food court.":`新衣服、理发、美食广场。`,"Nice chat with {name}.":`和{name}聊得很愉快。`,Night:`深夜`,"Night out at a bar":`晚上去泡吧`,Nurse:`护士`,"Online courses (+Intelligence) & games.":`网课（+智力）和游戏。`,"Only {hours} hours of sleep.":`只睡了 {hours} 个小时。`,"Open Mic Stage":`开放麦舞台`,Park:`公园`,"Pay attention in 2 classes":`认真听 2 节课`,"Pay attention in class":`认真听讲`,"Payphone (Call a Taxi)":`公用电话（叫出租车）`,"Play darts":`玩飞镖`,"Play video games":`打游戏`,"Practice a speech":`练习演讲`,"Practice speeches (+EQ), get ready (+Appearance).":`练习演讲（+EQ）、收拾打扮（+外表）。`,Pub:`小酒馆`,"Public Computer":`公用电脑`,"Quiet Study Table":`安静自习桌`,"Quiet tables, study groups, books on money.":`安静的座位、学习小组、理财书籍。`,"Reach 21 with no record or addiction":`21 岁时无犯罪记录、无成瘾`,"Reach a $100k net worth":`净资产达到 $100k`,"Read a book":`看书`,"Read about investing":`学习投资知识`,"Read books at home (+Intelligence).":`在家看书（+智力）。`,"Reading Nook":`阅读角`,Register:`收银台`,"Relax on the bench":`坐长椅上歇会儿`,"Rest, eat, shower, homework or games.":`休息、吃饭、洗澡、写作业或打游戏。`,Restroom:`洗手间`,"Retail associate":`零售店员`,"Retired. Time to enjoy what you built.":`退休啦。是时候享受自己打拼的成果了。`,"Run at home (+Physical).":`在家用跑步机锻炼（+体能）。`,"Run on treadmill":`跑步机跑步`,"Salon Chair":`理发椅`,"Savings account":`储蓄账户`,School:`学校`,"Science Shelf":`科学书架`,"Scroll social media":`刷社交媒体`,"Set your drink down & dance":`放下酒杯去跳舞`,"Shoot hoops":`投篮`,Short:`短发`,Shower:`洗澡`,"Shower and get ready":`洗澡收拾`,"Skip and go to the park":`逃课去公园`,"Sleep restores more energy.":`睡觉能恢复更多精力。`,"Snack Table":`零食台`,"Software engineer":`软件工程师`,"Start investing in an index fund":`开始定投指数基金`,"Started a career as a {title} (${toLocaleString}/yr).":"开始了{title}的职业生涯（年薪 ${toLocaleString}）。","Started dating {name}.":`开始和{name}谈恋爱。`,"Started high school.":`上高中了。`,"Stay home":`宅在家`,"Stay in control tonight":`今晚别喝多`,"Student Desk":`学生课桌`,"Study Desk":`书桌`,"Study at the library":`去图书馆学习`,"Study quietly":`安静自习`,"Take an online course":`上网课`,"Take the test":`去考试`,"Teacher's Desk":`讲台`,"Team manager":`团队经理`,"Tell a joke":`讲个笑话`,"The joke falls flat. Awkward.":`笑话没人笑。尴尬了。`,"Tops Rack":`上衣货架`,"Trade school":`职业技术学校`,Treadmill:`跑步机`,"Upgrade your look":`提升你的形象`,"Use the restroom":`上洗手间`,"Used car":`二手车`,"Volunteer Cleanup":`志愿清洁活动`,"Volunteer at the clean-up":`参加志愿清洁`,"Volunteer clean-up":`志愿清洁`,"Watch TV":`看电视`,"Water Fountain":`饮水机`,"Weights, treadmills and pickup basketball.":`举铁、跑步机，还有打野球。`,"Window Table":`窗边桌`,"Window shop":`随便逛逛`,"Window shop without buying":`只逛不买`,"Work a café shift":`去咖啡店上班`,"Work a full shift":`上满一个班`,"Work a shift":`上个班`,"Work out":`健身`,"Yoga & stretch":`瑜伽拉伸`,"Yoga Mat":`瑜伽垫`,"You and {name} hit it off.":`你和{name}特别合得来。`,"You wake up with a pounding hangover.":`你醒来宿醉，头疼得要命。`,"Your career. Show up, grow, ask for more.":`你的事业。按时到岗、不断成长、争取更多。`,"a heart attack":`心脏病发作`,"an overdose":`药物过量`,kind:`善良`,mentor:`导师`,"old age":`衰老`,"party-lover":`派对达人`,popular:`人缘好`,sporty:`爱运动`,studious:`学霸`,troubled:`心事重重`,"{name} blushes and flirts back.":`{name}脸红了，也撩了回来。`,"{name} cracks up!":`{name}笑喷了！`,"{name} invited you to the {scene}.":`{name}邀请你去{scene}。`,"{name} is in! Look for the invite in your plans — parties only happen on weekend nights.":`{name}答应了！去计划里找找邀请——派对只在周末晚上举行。`,"{name} isn’t feeling it. That’s okay — respect it.":`{name}不太想。没关系——尊重对方的意愿。`,'{name} knows a bar that "never checks".':`{name}知道一家“从不查证件”的酒吧。`,"{name} looks hurt. A few people saw that.":`{name}看起来很受伤。有几个人都看见了。`,"{name} opens up about things at home. Just listening means a lot.":`{name}说起了家里的事。光是倾听就很有意义。`,"{name} opens up. You understand each other better now.":`{name}敞开心扉。你们更了解彼此了。`,'{name} says "everyone" is coming. Parents are out of town.':`{name}说“所有人”都会来。爸妈出门不在家。`,"{name} says they just want to be friends. Rejection stings, but you handled it well.":`{name}说只想做朋友。被拒绝很难受，但你处理得很好。`,"{name} says yes! You’re officially dating.":`{name}答应了！你们正式在一起了。`,"{name} seems distracted.":`{name}看起来心不在焉。`,"{name} shrugs it off.":`{name}没当回事。`,'{name} smiles. "Thanks, that made my day."':`{name}笑了。“谢谢，你让我今天心情超好。”`,"{name}'s party":`{name}的派对`,"~3%/yr, never drops.":`每年 ~3%，从不下跌。`,"~7%/yr long-run, bumpy short-term.":`长期每年 ~7%，短期波动大。`,"“Cash sitting around doesn’t grow. Put some in savings or an index fund — your 60-year-old self will thank you.”":`“闲着的现金不会增值。存一点到储蓄账户或指数基金里——60 岁的你会感谢现在的自己。”`,"“Grades open doors. Thirty focused minutes at the library beats three hours half-scrolling.”":`“成绩能为你打开很多扇门。在图书馆专心学 30 分钟，胜过边刷手机边学 3 小时。”`,"“I’ve seen that habit eat people’s money and lungs. The school counselor can help you quit — no judgment.”":`“我见过这个习惯把人的钱和肺都掏空。学校的心理老师可以帮你戒掉——不会评判你。”`,"“Look at who you spend time with. In five years you’ll be a lot like them. Is that who you want to be?”":`“看看你平时和谁在一起。五年后你会变得很像他们。那是你想成为的人吗？”`,"“Move your body a little every day. It’s the cheapest life insurance there is.”":`“每天都动一动。这是最便宜的人寿保险。”`,"“Next time you talk to someone, ask two questions before you talk about yourself.”":`“下次和别人聊天，先问对方两个问题，再说自己的事。”`,"“Nobody makes it alone. Say hi to someone new this week — ask about them, then listen.”":`“没有人能单打独斗。这周和一个新面孔打个招呼——问问对方的情况，然后认真听。”`,"“You look wiped. Sleep is when your brain files away what you learned. Protect it.”":`“你看起来累坏了。睡觉时大脑会把学到的东西归档整理。一定要保证睡眠。”`,"“You’re doing well. Your weakest area is {v}. Balance beats being great at one thing.”":`“你做得不错。你最弱的一项是{v}。均衡发展胜过单项突出。”`,"⚡ Energy":`⚡ 精力`,"✨ App":`✨ 外表`,"🎉 Fun":`🎉 娱乐`,"🏆 Life goal: {text}":`🏆 人生目标：{text}`,"👥 Social":`👥 社交`,"💛 EQ":`💛 EQ`,"💪 Phys":`💪 体能`,"🧠 Int":`🧠 智力`,Physical:`体能`,Appearance:`外表`,Intelligence:`智力`,EQ:`EQ`},o={"Another round?":`再来一杯？`,"{actorName} pushes a red cup into your hand. \"Come on, everyone's drinking. Don't be weird.\"":`{actorName}把一个红色塑料杯塞到你手里。“来嘛，大家都在喝。别搞得这么扫兴。”`,"Drink it":`喝了`,"Warm and fizzy. The room gets louder and funnier, and a little less steady.":`温温的，还冒着泡。屋里越来越吵、越来越好笑，人也有点站不稳了。`,"\"I'm good, I'm driving later.\"":`“不了，我待会儿还要开车。”`,"{actorName} shrugs and moves on. Nobody actually cares as much as it felt like they would.":`{actorName}耸耸肩就走了。其实根本没人像你以为的那么在意。`,"{actorName} rolls their eyes and calls you boring. It stings for about five minutes.":`{actorName}翻了个白眼，说你真没劲。难受了大概五分钟也就过去了。`,"Hold the cup, fill it with soda":`端着杯子，倒点汽水就行`,"Cup in hand, nobody asks. You stay clear-headed and {actorName} never notices.":`手里端着杯子，就没人多问。你一直很清醒，{actorName}压根没发现。`,"Just one hit":`就抽一口`,'{actorName} holds out a mango-flavored vape. "It\'s basically just air. Try it."':`{actorName}递过来一支芒果味的电子烟。“这玩意儿基本就是空气。试试呗。”`,"Take a hit":`抽一口`,"A head rush, then a weird calm. Lately you catch yourself wanting it before class, after class, before bed.":`先是一阵上头，然后是一种怪怪的平静。最近你发现自己上课前、下课后、睡觉前都想来一口。`,"You cough, your head spins, and everyone laughs. It tastes like candy and burns like it isn't.":`你呛得直咳嗽，头晕乎乎的，大家都在笑。尝着像糖果，呛起来可完全不是那么回事。`,'"Nah, I\'m good."':`“算了，我不要。”`,"{actorName} shrugs and pockets it. Easy.":`{actorName}耸耸肩，把它揣回兜里。就这么简单。`,"Ask how much they spend on pods":`问问对方一周在烟弹上花多少钱`,'{actorName} does the math out loud and goes quiet. "...Like forty bucks a week?" They don\'t offer again.':`{actorName}一边算一边念出来，然后不吭声了。“……一周差不多四十块？”之后再也没递给你。`,"Something to relax":`放松一下的东西`,'{actorName} opens a palm with a small blue pill. "It\'s just to relax. My cousin gets them. Totally safe."':`{actorName}摊开手掌，上面是一颗蓝色小药片。“就是让人放松的。我表哥那儿弄的，绝对安全。”`,"Take it":`吃了`,"You feel floaty and slow for a few hours, then hollow. You have no idea what was actually in it.":`接下来几个小时你晕乎乎的、反应迟钝，然后只剩下空虚。你根本不知道里面到底是什么。`,"Your breathing slows until it stops. The pill was pressed with fentanyl, and the alcohol already in you made it worse.":`你的呼吸越来越慢，最后停了下来。那颗药是掺了芬太尼的假药，你体内原本的酒精让情况更加致命。`,"Overdose on a counterfeit pill":`服用假药过量`,"Your lips go blue and the room disappears. A friend calls 911 and paramedics bring you back with naloxone. You wake up in the ER.":`你的嘴唇发紫，眼前一黑。朋友打了 120，急救人员用纳洛酮把你救了回来。你在急诊室醒了过来。`,"Say no":`拒绝`,"\"I'm good.\" {actorName} shrugs. Pills that don't come from a pharmacy are a coin flip you don't need.":`“我不要。”{actorName}耸耸肩。不是从药店买的药，吃下去就是拿命赌运气，你没必要冒这个险。`,"Tell them pills like that are often fentanyl":`告诉对方这种药片经常掺有芬太尼`,'{actorName} goes pale and flushes the pill. "I didn\'t know." You might have just saved their life.':`{actorName}脸色一白，把药片冲进了马桶。“我真不知道。”你可能刚刚救了对方一命。`,"{actorName} tells you to chill. At least you said it. Maybe it sticks later.":`{actorName}让你别大惊小怪。至少你说出来了，说不定以后对方会记住。`,"Ride home":`搭车回家`,"{actorName} jingles their keys, slurring a little. \"I'm totally fine. Get in, I'll drop you off.\"":`{actorName}晃着车钥匙，说话有点大舌头。“我完全没事。上车，我送你回去。”`,"Get in the car":`上车`,"The car drifts over the line twice. You get home and sit shaking on your bed.":`车子两次压过了车道线。你到家后坐在床上，浑身发抖。`,"The car leaves the road at the curve. Nobody survives the crash.":`车子在弯道冲出了路面。车上无人生还。`,"Crash with an impaired driver":`搭乘酒驾司机的车遭遇车祸`,"Headlights, a curb, a crunch of metal. You wake up in the ER with a broken arm and a lot of explaining to do.":`刺眼的车灯、路牙子、金属撞得变形的声音。你在急诊室醒来，胳膊骨折了，还有一大堆事要解释。`,"Call a parent for a ride":`打电话让爸妈来接`,"The call is awkward. The car ride home is quiet. Your parent hugs you a little too long at the door.":`电话打得很尴尬，回家的路上车里一片安静。到了家门口，爸妈抱了你好一会儿才松开。`,"Take their keys and get everyone a cab":`把对方的钥匙收走，给大家都打个车`,"You palm the keys with a joke and order a ride. {actorName} thanks you the next morning, hungover and embarrassed.":`你开了个玩笑，顺手把钥匙收走，然后叫了车。第二天早上，宿醉未醒又不好意思的{actorName}来跟你道谢。`,"{actorName} snatches the keys back, annoyed, but you talk them into crashing on the couch instead.":`{actorName}不耐烦地把钥匙抢了回去，不过你劝对方干脆在沙发上睡一晚。`,"Something feels wrong":`好像不对劲`,"{actorName} can barely stand. An older guest has an arm around them and is steering them toward the stairs. They're not really answering him.":`{actorName}已经站都站不稳了。一个年纪大点的客人搂着对方的肩，正把人往楼梯那边带。他问什么，对方都答不上来。`,"Not your business":`不关你的事`,"You look away. On Monday {actorName} won't meet anyone's eyes, and you wonder about it for a long time.":`你把目光移开了。周一，{actorName}不敢看任何人的眼睛，这件事你琢磨了很久很久。`,'Interrupt: "Hey! I\'ve been looking for you."':`上前打断：“嘿！我正到处找你呢。”`,"You step between them with a fake reason. The guy backs off. {actorName} leans on you, relieved.":`你随便找了个理由挡在他们中间。那个人退开了。{actorName}靠在你身上，松了一口气。`,"He tells you to get lost. You don't move, and a couple of people turn to look. He leaves. {actorName} is safe.":`他让你滚开。你站着没动，几个人转过头来看。他走了。{actorName}安全了。`,"Get their friends and stay with them":`叫上对方的朋友，一直陪着对方`,"You round up {actorName}'s friends, get them water and stay until a ride shows up. Someone that drunk can't consent to anything.":`你把{actorName}的朋友都叫了过来，给对方倒水，一直陪到有人来接。喝得这么醉的人，对任何事都无法表示同意。`,Pressure:`压力`,"In a quiet room, {actorName} pulls you close. \"If you really liked me, you'd want to. Nobody has protection, but it'll be fine.\"":`在一个安静的房间里，{actorName}把你拉近。“你要是真喜欢我，就会愿意的。虽然谁都没带安全措施，但不会有事的。”`,"\"I'm not ready. That's a no.\"":`“我还没准备好。我不愿意。”`,"{actorName} nods, a little embarrassed, and you go back downstairs together. Someone worth being with hears a no.":`{actorName}点点头，有点不好意思，你们一起回到楼下。值得交往的人，会尊重你说“不”。`,"{actorName} sulks the rest of the night. It hurts, but someone who guilt-trips you over a no is showing you who they are.":`{actorName}一整晚都在闹别扭。这很难受，但一个因为你说“不”就让你内疚的人，正在让你看清对方到底是什么样的人。`,"Suggest slowing down and just talking":`提议慢一点，先好好聊聊`,"You talk for an hour about what you both actually want. {actorName} admits they felt pressured by friends too.":`你们聊了一个小时，聊彼此真正想要的是什么。{actorName}坦白说，自己其实也被朋友们催得压力很大。`,"Go along with it":`顺着对方`,"Weeks later, two lines on a test. Everything you had planned for the next few years just changed.":`几周后，试纸上出现了两道杠。你原本对未来几年的所有规划，一下子全变了。`,"A few weeks later something is definitely wrong. The clinic visit is mortifying, and the diagnosis is yours to manage now.":`几周后，你确定身体出了问题。去诊所看病让你尴尬得要命，而这个诊断结果从此得你自己去面对和处理。`,"You go along with it. Afterward you feel strange, like you skipped a decision instead of making one.":`你顺着对方了。事后你心里怪怪的，好像你跳过了做决定这一步，而不是自己做了决定。`,"Everything is blurry":`眼前一片模糊`,"The music is a wall of sound. Faces swim. Someone is chanting your name from the roof, and the pool glows below.":`音乐吵得像一堵墙。一张张脸在眼前晃。有人在屋顶上喊你的名字，下面的泳池泛着光。`,"Jump off the roof into the pool":`从屋顶跳进泳池`,"You clip the edge. The pain arrives a second after the cold water. Ambulance lights end the party.":`你磕到了池边。冰冷的水之后一秒，剧痛才袭来。救护车的灯光让派对就此散场。`,"You hit the water dead center and the crowd screams. Your heart is pounding way too hard.":`你正好落在水中央，人群尖叫起来。你的心跳快得吓人。`,"Post a story of you dancing on the table":`发一条你在桌上跳舞的动态`,"You wake up to 40 notifications. Your coach saw it. So did your grandma.":`你醒来一看，40 条通知。你的教练看到了，你奶奶也看到了。`,"You delete it the next morning before many people see. Probably.":`第二天一早你就删了，应该没多少人看到。大概吧。`,"Find water and a quiet couch":`找点水，找个安静的沙发`,"You sit, sip water, and let the room slow down. The night ends boring. Boring is good.":`你坐下来，小口喝着水，等周围慢慢平静下来。这一晚过得很无聊。无聊挺好的。`,"Text a friend to take you home":`发消息让朋友送你回家`,"Your friend shows up in ten minutes, no questions asked, and walks you to the door.":`你的朋友十分钟就到了，什么也没问，一路把你送到家门口。`,"Your drink tastes off":`你的饮料味道不对`,"You come back from the dance floor and finish your drink. It tastes salty and the floor starts to tilt way faster than one drink should.":`你从舞池回来，把杯里的饮料喝完了。味道咸咸的，地面开始倾斜，晕得比一杯酒该有的速度快太多了。`,"Tell a friend right now that something is wrong":`马上告诉朋友你不对劲`,"Your friend takes one look at you, grabs your coat and gets you into a cab with them. They stay with you all night.":`你的朋友看了你一眼，抓起你的外套，跟你一起上了出租车。朋友整晚都守在你身边。`,"The words come out wrong, but your friend gets it. They tell the bartender and get you outside to safety.":`你话都说不清楚了，但朋友明白了，马上告诉了调酒师，把你带到外面安全的地方。`,"Tell the bartender or staff":`告诉调酒师或工作人员`,"Staff sit you in the back, call a ride and check the cameras. You are safe, shaken and furious.":`工作人员让你在后面坐下，帮你叫了车，还去查了监控。你安全了，但吓坏了，也气坏了。`,"Shake it off and keep dancing":`晃晃脑袋，接着跳舞`,"The lights smear into streaks and the next hours are just missing.":`灯光糊成了一道道光带，接下来的几个小时就这么断片了。`,"Missing hours":`断片的几个小时`,"You wake up at home, still dressed, with no idea how you got there. Your phone has twelve missed calls.":`你在家里醒来，衣服还穿着，完全不知道自己是怎么回来的。手机上有十二个未接来电。`,"Tell a parent and get checked by a doctor":`告诉爸妈，去找医生做检查`,"It is the hardest conversation you have ever had. The doctor runs tests and a counselor helps you make sense of it. None of this was your fault.":`这是你这辈子最难开口的一次谈话。医生给你做了检查，心理咨询师帮你慢慢理清这件事。这一切都不是你的错。`,"Call the friend who left with you":`打电话给和你一起走的朋友`,"They found you outside and got you home. You owe them more than you can say.":`原来是朋友在外面找到你，把你送回了家。你对朋友的感激，说都说不完。`,"Pretend it never happened":`假装什么都没发生`,"You bury it. It surfaces anyway, at 3 a.m., for weeks.":`你把这件事埋在心底。可它还是会冒出来，在凌晨 3 点，一连好几周。`,"On the house":`有人请客`,'A charming stranger slides a drink across the bar. "Got you one. Already paid for it."':`一个很有魅力的陌生人把一杯酒从吧台那边推了过来。“给你点了一杯，钱已经付过了。”`,"Twenty minutes later your legs feel like rubber.":`二十分钟后，你的腿软得像面条一样。`,"It is just a drink. You chat for a bit and the stranger drifts off.":`那真的就只是一杯酒。你们聊了一会儿，那个陌生人就走开了。`,'"Thanks, but I\'ll order my own."':`“谢谢，不过我自己点吧。”`,"You order your own and watch the bartender pour it. The stranger loses interest fast.":`你自己点了一杯，看着调酒师倒好。那个陌生人很快就没兴趣了。`,"Walk up to the bar with them so you see it poured":`和对方一起走到吧台，亲眼看着酒倒出来`,"You keep it friendly and keep your eyes on the glass. Fair trade, no risk.":`你态度友好，眼睛一直盯着杯子。公平交易，零风险。`,"The bouncer squints":`门口保安眯起了眼睛`,"The bouncer holds your fake ID up to the light, then looks at you for a long second.":`保安把你的假证件举到灯下照了照，然后盯着你看了好半天。`,"Argue that it's real":`坚持说证件是真的`,"He confiscates it and the police are called. A fake-ID charge is now on your record.":`他没收了证件，还报了警。你从此多了一条使用假证件的违法记录。`,"He tosses it in a bin and points at the door. You're out the $60 you paid for it.":`他把证件扔进垃圾桶，指了指门口。你花 $60 买的假证件就这么打水漂了。`,"Apologize and leave":`道个歉，走人`,"He keeps the ID but lets you walk. You head home early, embarrassed but clean.":`他把证件扣下了，但放你走了。你早早回了家，挺丢人的，但没惹上麻烦。`,"Tension at the bar":`酒吧里气氛紧张`,'Someone shoves {actorName}. Voices rise. {actorName2} looks at you: "You got my back?"':`有人推了{actorName}一把，吵闹声越来越大。{actorName2}看着你：“你帮不帮我？”`,"Jump in":`冲上去`,"A bottle breaks. Security, then police. You leave with stitches and a charge.":`一个酒瓶砸碎了。先是保安，然后是警察。你走的时候缝了几针，还背上了一项指控。`,"A fist catches your eye. It swells shut by morning.":`一拳打中了你的眼睛。到第二天早上肿得睁不开了。`,"Security breaks it up before anything lands. Your heart pounds for an hour.":`还没真打起来，保安就把人拉开了。你的心狂跳了一个小时。`,"Walk away":`走开`,"You step outside. Two minutes later the police roll up. You are glad to be on the sidewalk.":`你走到了外面。两分钟后警察就来了。你很庆幸自己当时站在人行道上。`,"Pull your friend out with a joke":`开个玩笑把朋友拉走`,'"He\'s not worth the bail money." {actorName} laughs despite themself and you both walk out.':`“为他交保释金可不值啊。”{actorName}忍不住笑了，你们一起走了出去。`,"{actorName} shakes you off, but you grab a bouncer who ends it fast. No one gets hurt.":`{actorName}甩开了你，但你叫来一个保安，很快就把事情平息了。没有人受伤。`,"Wandering eyes":`眼睛往别处瞟`,"Halfway through the test you blank. {actorName}'s paper is right there, answers in neat handwriting.":`考到一半，你脑子一片空白。{actorName}的卷子就在旁边，答案写得工工整整。`,"Copy a few answers":`抄几道题的答案`,"The teacher was watching the whole time. Zero on the test, a call home, and a note in your file.":`老师从头到尾都看着呢。这次考试零分，学校给家里打了电话，还在你的档案里记了一笔。`,"You get a B. You also still don't understand the material that's on the final.":`你得了个 B。但期末要考的内容，你还是没搞懂。`,"Do your best on your own":`靠自己尽力去答`,"You work it out from what you do remember. It is enough.":`你靠记得的那部分把题做了出来。这就够了。`,"You leave two blank. A lower grade, but it is honestly yours, and now you know what to study.":`你空了两道题。分数低了点，但那是你实打实的成绩，而且现在你知道该复习什么了。`,"Test day":`考试日`,"The test lands face down on your desk. Pencils start scratching.":`试卷背面朝上发到你桌上。铅笔沙沙声响了起来。`,"Work carefully, check every answer":`认真答题，每道都检查`,"You finish with five minutes to spare. When it comes back: an A-minus.":`你提前五分钟答完了。卷子发下来：A-。`,"Half of it might as well be in another language. A D. Time to change how you study.":`一半的题目看着跟外语似的。得了 D。该换个学习方法了。`,"Rush through it to be done":`随便写写赶紧交卷`,"You fly through and somehow pull a B. Careless mistakes cost you the A.":`你飞快地答完，居然得了 B。粗心丢的分让你错过了 A。`,"Careless errors everywhere. A low C that you didn't need to get.":`到处都是粗心犯的错。一个本来不该得的低分 C。`,"At the lockers":`在储物柜旁`,"A group has {actorName} pinned against a locker, knocking their books down and filming it.":`一群人把{actorName}按在储物柜上，把对方的书打翻在地，还在一旁拍视频。`,"Keep walking":`接着走`,"You keep walking. The video gets passed around later. {actorName} eats lunch alone for weeks.":`你接着走了。那段视频后来被到处转发。{actorName}好几个星期都一个人吃午饭。`,"Go get a teacher":`去找老师`,'A teacher arrives in under a minute and the group scatters. {actorName} mouths "thank you."':`不到一分钟老师就来了，那群人一哄而散。{actorName}用口型对你说“谢谢”。`,"Step in and help them up":`上前把对方扶起来`,'"Come on, we\'re late." You help {actorName} gather their books. The group loses interest without an audience.':`“走吧，要迟到了。”你帮{actorName}把书捡起来。没人围观，那群人很快就觉得没意思了。`,"They mock you too, but they leave. {actorName} isn't alone anymore, and that matters.":`他们连你一起嘲笑，但还是走了。{actorName}不再是孤单一人，这一点很重要。`,"Laugh along":`跟着一起笑`,"You are in the video too. The principal sees it. Three-day suspension.":`视频里也有你。校长看到了。停课三天。`,"The group nods at you. {actorName} sees you laughing and never forgets it.":`那群人冲你点点头。{actorName}看见你在笑，这辈子都忘不了。`,"Behind the gym":`体育馆后面`,'{actorName} waves you over behind the gym. "Need something for finals? Focus pills, edibles, whatever. Friend price."':`{actorName}在体育馆后面朝你招手。“期末考试要不要来点什么？提神药、大麻软糖，啥都有。给你算朋友价。”`,'Buy some "focus pills"':`买点“提神药”`,"Your heart races for hours and you can't sleep. Two weeks later you are buying more just to feel normal.":`你的心狂跳了好几个小时，根本睡不着。两周后，你不买就没法觉得自己正常了。`,"A teacher sees the hand-off. Suspension, a search of your locker, a talk with the police.":`老师看见你们在交易。停课、搜查你的储物柜，还被警察找去谈话。`,"You cram all night, jittery and wired, and crash hard the next day. Who knows what was in them.":`你通宵突击复习，浑身发抖又亢奋，第二天整个人都垮了。天知道里面到底是什么。`,"You keep walking. Finals will be hard either way, and at least this way your brain is your own.":`你接着往前走。期末考试反正都难，至少这样你的脑子还归你自己管。`,"A heavy conversation":`沉重的谈话`,'{actorName} has been quiet for weeks. Today they say, barely audible: "Sometimes I don\'t see the point of anything anymore."':`{actorName}已经好几个星期不怎么说话了。今天，对方用几乎听不见的声音说：“有时候我觉得做什么都没意义了。”`,'"Cheer up, it\'s not that bad!"':`“开心点嘛，没那么糟！”`,"{actorName} forces a smile and changes the subject. They don't bring it up again.":`{actorName}挤出一个笑容，岔开了话题。之后再也没提过这件事。`,"Listen, and ask how long they've felt this way":`认真听，问问对方这种感觉有多久了`,"You just listen. {actorName} talks for a long time and then exhales like they've been holding it for months.":`你只是静静地听。{actorName}说了很久，然后长长地舒了一口气，好像这些话已经憋了好几个月。`,"Offer to go with them to the counselor, and share 988":`提出陪对方去找心理老师，并告诉对方 12356 心理援助热线`,"You walk with {actorName} to the counselor's office. They save 988 in their phone. Getting help is not a weakness.":`你陪{actorName}走到心理咨询室。对方把 12356 心理援助热线存进了手机。寻求帮助不是软弱。`,"{actorName} isn't ready today, but they take the number. You tell a trusted adult you're worried, and check in again tomorrow.":`{actorName}今天还没准备好，但记下了号码。你把你的担心告诉了一位信任的大人，明天再去关心一下对方。`,"Promise to keep it secret":`答应替对方保密`,"{actorName} thanks you, but carrying this alone scares you. Some secrets are too heavy to keep. Telling a trusted adult is the right call.":`{actorName}向你道谢，但一个人扛着这件事让你很害怕。有些秘密太沉重了，不该自己守着。告诉一位信任的大人才是正确的做法。`,"Ditch with us?":`一起逃课吗？`,'{actorName} jerks a thumb at the exit. "We\'re skipping fourth period. Mall. You in?"':`{actorName}用大拇指指了指出口。“我们第四节课逃了去商场。你来不来？”`,Skip:`逃课`,"The attendance office calls home before you even reach the mall. Detention and a grounded weekend.":`你们还没走到商场，教务处就给你家打电话了。放学被留校，周末还被禁足。`,"A fun afternoon of nothing. You miss a quiz you'll have to make up.":`一个无所事事的快乐下午。你错过了一次小测验，之后还得补考。`,'"Can\'t, test next week."':`“不行，下周要考试。”`,"They leave without you. Class is boring but you pick up exactly what's on the test.":`他们自己走了。课很无聊，但你正好听到了考试要考的内容。`,"Suggest hanging out after school instead":`提议改成放学后一起玩`,'{actorName} shrugs: "Fine, nerd. After school." You get both.':`{actorName}耸耸肩：“行吧，书呆子。放学见。”两头你都没耽误。`,"Send a pic?":`发张照片？`,'A message from {actorName}: "send me something 😏 just for me, I promise I\'ll delete it"':`{actorName}发来一条消息：“发点东西给我嘛 😏 就给我一个人看，我保证会删掉”`,"Send a photo":`发照片`,"Two weeks later the photo is in a group chat with half the school. It isn't yours anymore.":`两周后，那张照片出现在一个有半个学校的人的群里。它已经不再属于你了。`,"Nothing happens, as far as you know. You have no way to check where it went.":`据你所知，什么事都没发生。但你根本没法知道它被传到哪儿去了。`,'"Not happening." Block if they push.':`“想都别想。”对方再逼就拉黑。`,"{actorName} sends a sulky emoji, then nothing. Anyone who pressures you for a photo isn't safe to send one to.":`{actorName}发了个不高兴的表情，然后就没动静了。会逼你发照片的人，本来就不是能放心发照片的对象。`,"Send a meme of a potato instead":`改发一张土豆表情包`,'{actorName} replies "lol ok fair." The moment passes without anyone getting hurt.':`{actorName}回复：“哈哈行吧，有道理。”这一刻就这么过去了，谁也没受伤害。`,"Everyone else's life":`别人的生活`,"Beach trips, new cars, perfect skin, perfect friends. It's 1 a.m. and you feel worse every swipe.":`海边旅行、新车、完美的皮肤、完美的朋友。现在是凌晨 1 点，你每刷一下心情就更差一点。`,"Keep scrolling":`接着刷`,"Two more hours vanish. You go to bed tired and feeling like you're losing a race nobody told you about.":`又有两个小时没了。你带着疲惫上床，感觉自己在一场没人告诉过你的比赛里一直在输。`,"Put the phone in another room":`把手机放到别的房间`,"The urge to check lasts about four minutes. Then you sleep better than you have in weeks.":`想看手机的冲动大概只持续了四分钟。然后你睡得比这几周都香。`,"Mute the accounts that make you feel bad":`屏蔽那些让你心情变差的账号`,"Thirty mutes later, your feed is friends, dogs and a guy who restores old furniture. Much better.":`屏蔽了三十个账号之后，你刷到的只有朋友、狗狗，还有一个修复旧家具的博主。好多了。`,"Get rich quick":`一夜暴富`,'A slick ad: "Teens are making $500/day with this betting app! Free $20 bonus, deposit now!"':`一条制作精良的广告：“青少年用这个博彩 App 每天赚 $500！免费送 $20 奖励金，马上充值！”`,"Deposit $50":`充值 $50`,"You win $80 on your first bet. It feels amazing. That feeling is exactly how they hook you.":`你第一次下注就赢了 $80。感觉爽极了。而这种感觉，恰恰就是他们让你上钩的手段。`,"The bonus has a catch and the $50 is gone by midnight. You almost deposit more to win it back.":`那笔奖励金有猫腻，$50 不到半夜就没了。你差点又充更多钱想把它赢回来。`,"Scroll past":`划过去`,"Another ad. Another skip. The house always wins.":`又一条广告，又划走了。庄家永远是赢家。`,"Look up the app's reviews first":`先查查这个 App 的评价`,"Hundreds of reviews from people who couldn't withdraw. You report the ad.":`几百条评价都说钱提不出来。你举报了这条广告。`,"You've been selected!":`恭喜你被选中了！`,'A DM from a verified-looking account: "Congrats! You won a gaming PC. Just pay $30 shipping and confirm your login to claim."':`一个看着像官方认证的账号给你发了私信：“恭喜！你赢得了一台游戏电脑。只需支付 $30 运费并确认你的登录信息即可领取。”`,"Pay and log in":`付钱并登录`,"No PC. Your account starts spamming the same scam to all your friends. The $30 is gone.":`电脑没有。你的账号开始给所有好友群发同样的骗局消息。那 $30 也没了。`,"Ignore it":`不理它`,"You didn't enter any contest. Delete.":`你压根没参加过什么抽奖。删掉。`,"Report it and warn your friends":`举报它，并提醒朋友`,"Your warning saves two friends who got the same message.":`你的提醒让两个收到同样消息的朋友免于上当。`,"Dare you":`敢不敢`,'{actorName} grins and nods at a rack of sunglasses. "Bet you won\'t just walk out with a pair."':`{actorName}咧嘴一笑，朝一排墨镜努了努嘴。“我赌你不敢拿一副直接走出去。”`,"Pocket them":`揣进兜里`,"Loss prevention stops you at the door. Police, a parent pick-up and a theft charge, for a $20 item.":`防损人员在门口拦住了你。警察、爸妈来领人，还背上了盗窃记录，就为了一件 $20 的东西。`,"You walk out, heart hammering. {actorName} cheers. The glasses look cheap in the car.":`你走了出去，心怦怦直跳。{actorName}在欢呼。到了车上，那副眼镜看着特别廉价。`,"Laugh it off and keep browsing":`笑一笑就过去，接着逛`,'"Not worth it." {actorName} calls you lame, then forgets about it five minutes later.':`“不值得。”{actorName}说你真怂，五分钟后就把这事忘了。`,"Limited drop":`限量发售`,'Sneakers you\'ve never heard of are "selling out today only" for $140. A line is forming.':`一双你听都没听过的球鞋，标价 $140，“仅限今天，卖完即止”。已经有人开始排队了。`,"Buy them":`买了`,"Fun for a day. By next week they're just shoes, and that money is gone.":`开心了一天。到了下周，它们就只是一双鞋，而那笔钱已经没了。`,"Your card declines in front of the whole line. Mortifying, but it saved you $140.":`你的卡当着一整队人的面被拒了。丢人丢到家，但帮你省下了 $140。`,"Sleep on it":`睡一觉再说`,"By tomorrow you don't even want them. $140 still in your pocket.":`到了第二天，你根本就不想要了。$140 还在你兜里。`,"Free T-shirt with sign-up":`办卡送 T 恤`,'A booth offers a free hoodie and a $1,500 credit card. "Takes thirty seconds, builds your credit!"':`一个摊位在送免费卫衣，外加一张额度 $1,500 的信用卡。“只要三十秒，帮你积累信用！”`,"Sign up and treat yourself":`办卡，犒劳自己`,"New phone case, new jacket, dinner out. $600 on the card at 27% interest. The minimum payment looks so small.":`新手机壳、新外套、出去吃大餐。卡上欠了 $600，年利率 27%。最低还款额看着好少。`,"Sign up, use it only for gas, pay in full monthly":`办卡，只用来加油，每月全额还清`,"Autopay set to the full balance. Your credit score quietly climbs and you never pay a cent of interest.":`自动还款设成了全额。你的信用分悄悄上涨，而且一分钱利息都没付过。`,"Take a pamphlet, decline the card":`拿份宣传单，不办卡`,"No hoodie, no debt. You read the fine print at home: 27% APR. Yikes.":`没有卫衣，也没有欠债。你回家看了那行小字：年利率 27%。吓人。`,"The customer is always...":`顾客永远是……`,'A customer slams their coffee down. "This is WRONG. Are you stupid? Get me your manager."':`一位顾客把咖啡往柜台上一摔。“这杯做错了！你是不是傻？把你们经理叫来。”`,"Snap back":`怼回去`,"Your manager hears the whole thing. You're sent home without pay for the rest of the shift.":`经理全听见了。你被打发回家，剩下的班没工资。`,"It feels great for a second. Your manager gives you a long look.":`爽了一秒钟。经理意味深长地看了你好一会儿。`,"Apologize and remake it":`道歉，重做一杯`,"You remake it with a calm smile. They leave grumbling but don't complain.":`你带着平静的微笑重做了一杯。对方嘟嘟囔囔地走了，但没有投诉。`,"Stay calm, acknowledge their frustration, fix it fast":`保持冷静，体谅对方的不满，迅速解决`,'"That\'s frustrating, let me fix it right now." They soften and leave a $5 tip. Your manager noticed.':`“确实挺让人生气的，我马上给您重做。”对方态度缓和下来，还留了 $5 小费。经理都看在眼里。`,"They stay rude, but you stay steady. Your manager thanks you afterward.":`对方还是很没礼貌，但你一直很稳。事后经理向你道了谢。`,"Can you stay late?":`能加个班吗？`,'Your boss catches you clocking out. "Someone called in sick. Can you stay three more hours?" You have a test tomorrow.':`老板在你打卡下班时叫住了你。“有人请病假了。你能再多待三个小时吗？”你明天还有考试。`,Stay:`留下`,"Extra cash and your boss owes you one. You'll study on four hours of sleep.":`多挣了一笔，老板也欠你个人情。你只能睡四个小时就去复习了。`,"Explain you have a test and offer to cover this weekend instead":`说明你有考试，提出这周末来替班`,"Your boss respects the counter-offer. Weekend shift it is.":`老板很认可你的提议。那就周末上班吧。`,"Just say no":`直接拒绝`,'"No worries, I\'ll find someone." Your evening is yours.':`“没事，我再找别人。”今晚归你自己了。`,"Your boss sighs loudly. You go home anyway. Boundaries feel awkward at first.":`老板重重地叹了口气。你还是回家了。刚开始守住边界总会有点别扭。`,"The raise talk":`谈加薪`,'Your manager leans back. "So, you wanted to talk?"':`经理往椅背上一靠。“那么，你想聊什么？”`,"Lay out what you've done: on time, trained new hires, covered shifts":`摆出你的成绩：从不迟到、带新人、帮忙替班`,'"Not yet, but keep this up and we\'ll revisit in three months." Now you know exactly what to work on.':`“现在还不行，不过保持下去，三个月后我们再谈。”现在你很清楚该在哪方面努力了。`,'"Honestly, you\'re right." A 10% raise starting next paycheck, plus a little back pay.':`“说实话，你说得对。”从下次发工资起涨薪 10%，还补发了一点差额。`,"Say you'll quit if you don't get one":`说不涨工资你就辞职`,'"Then I guess this is your two weeks\' notice." Oops.':`“那我就当这是你的离职通知了，两周后生效。”糟了。`,"They cave, grudgingly, with a small raise. You lost a lot of goodwill getting it.":`经理不情不愿地让了步，给你涨了一点点。但为了这个，你赔上了不少好感。`,"Chicken out and ask about the schedule instead":`临阵退缩，改问排班的事`,"You leave with next week's schedule and the same pay. You don't get what you don't ask for.":`你拿着下周的排班表走了，工资照旧。你不开口要，就什么也得不到。`,"Faster gains":`更快长肌肉`,"{actorName} flexes in the mirror. \"You want to get big fast? I've got stuff that's not exactly legal. Way better than protein.\"":`{actorName}对着镜子秀肌肉。“想快点练壮吗？我有点不太合法的东西，比蛋白粉猛多了。”`,"Try it":`试试`,"Gains at first, then acne, mood swings and a racing heart. Your doctor is alarmed by your bloodwork.":`一开始肌肉见长，然后就是长痘、情绪大起大落、心跳过快。医生看了你的验血报告吓了一跳。`,"Your arms grow and your temper shortens. You have no idea what you're putting in your body.":`你的胳膊变粗了，脾气却变差了。你根本不知道自己往身体里打的是什么。`,"Stick with food, sleep and training":`老老实实靠饮食、睡眠和训练`,"Slower gains, but they're yours and they last.":`长得慢一些，但那是你自己练出来的，而且能保持住。`,"Ask the trainer about it":`去问问健身教练`,"The trainer explains what steroids do to a growing body and builds you a real program.":`教练给你讲了类固醇对正在发育的身体有什么危害，还帮你制定了一套靠谱的训练计划。`,"You could be a model":`你可以当模特`,'An older stranger approaches with a business card. "You have the look. I\'m scouting. Come to my studio tonight, just you, and bring $200 for headshots."':`一个年纪不小的陌生人拿着名片走过来。“你很有范儿。我在物色新人。今晚来我的工作室，就你一个人来，带上 $200 拍形象照。”`,'Go to the "studio"':`去那个“工作室”`,"The address is an empty apartment and he won't stop insisting you stay. You get out, shaking, and call home.":`那个地址是一套空公寓，他一个劲儿地非要你留下。你跑了出来，浑身发抖，给家里打了电话。`,'He takes the $200 and some blurry photos. The "agency" stops answering by the next week.':`他收了 $200，拍了几张模糊的照片。那家“经纪公司”第二周就联系不上了。`,"Say no and walk to where people are":`拒绝，往人多的地方走`,"Real agencies don't charge you up front or ask you to come alone. You tell a parent about it.":`正规的经纪公司不会先找你收钱，也不会让你一个人去。你把这件事告诉了爸妈。`,'Look up the "agency" on your phone right there':`当场用手机查查这家“经纪公司”`,"No website, no reviews, a scam warning on a forum. When you look up, he's already walking away.":`没有官网、没有评价，论坛上还有人提醒是骗局。你抬起头时，他已经走远了。`,"Advice from a stranger":`陌生人的忠告`,'{actorName}, an older regular, sits next to you. "Want some advice I wish I\'d heard at your age?"':`{actorName}是这里的老熟客，上了点年纪，在你旁边坐下。“想听听我真希望自己在你这个年纪就听到的忠告吗？”`,"Sure, listen":`好啊，听听看`,'"Start saving something, anything, now. And pick friends who make you better." {actorName} smiles and feeds the ducks.':`“现在就开始存钱，存多少都行。还有，交那些能让你变得更好的朋友。”{actorName}笑了笑，接着喂鸭子。`,"Put your earbuds in":`戴上耳机`,"You zone out to music. A nice, empty twenty minutes.":`你听着音乐放空自己。惬意又空白的二十分钟。`,"A job offer":`一份工作邀请`,"A recruiter calls. A company across town wants you: 20% more pay, but longer hours and a new team.":`一位猎头打来电话。城市另一头的一家公司想挖你：工资高 20%，但工作时间更长，还得适应新团队。`,"The new role stretches you in the best way. Your first paycheck makes it real.":`新岗位让你以最好的方式成长。第一笔工资到账，一切都变得真实起来。`,"The pay is better, the hours are brutal. You're learning, but you're tired.":`工资是高了，工作时间却累死人。你在学东西，但也是真累。`,"Use it to negotiate with your current boss":`拿它去跟现在的老板谈条件`,"Your boss matches it. Same desk, more money, and they know your value now.":`老板给出了同样的条件。还是那个工位，钱更多了，而且老板现在知道你的价值了。`,"Your boss can't match. At least you know your market value now.":`老板给不了同样的条件。至少你现在知道自己的市场行情了。`,"Turn it down":`婉拒`,"You like your life as it is. That's a real answer too.":`你喜欢现在的生活。这也是一个实实在在的答案。`,"Promotion on the table":`升职机会来了`,'Your manager pulls you aside. "We want you to lead the team. More pay, more responsibility."':`经理把你叫到一边。“我们想让你来带团队。工资更高，责任也更大。”`,Accept:`接受`,"You turn out to be a natural at it. Your team actually likes coming to work.":`原来你天生就是干这个的料。你的团队是真心喜欢来上班。`,"Managing people is harder than doing the work. You take a leadership course.":`管人比干活难多了。你去报了一门领导力课程。`,"Decline, you love the hands-on work":`婉拒，你就喜欢亲手干实事`,"Your manager respects it. Not every path has to go up.":`经理尊重你的选择。不是每条路都非得往上走。`,"You deserve it":`你值得拥有`,"Your raise just hit. A shiny new car lease is calling, and so is a nicer apartment.":`涨的工资刚到账。租一辆锃亮新车的念头在向你招手，换套更好的公寓也是。`,"Upgrade everything":`全面升级`,"It feels amazing for a month. Then the new payments eat the whole raise and then some.":`爽了一个月。然后新增的月供把涨的工资全吃光了，还倒贴。`,"Invest half the raise, enjoy the other half":`涨的工资一半拿去投资，一半好好享受`,"A nice dinner out, and $500 into an index fund. Future you is grinning.":`出去吃顿好的，再把 $500 投进指数基金。未来的你笑得合不拢嘴。`,"Keep living like before":`照原来的样子过日子`,"Same car, same apartment, growing savings. Quietly powerful.":`还是那辆车、那套公寓，存款越来越多。低调，但很有力量。`,"Can't-miss stock tip":`稳赚不赔的内幕消息`,'{actorName} leans in. "My buddy says this coin is going to 10x by Friday. Put in everything you can."':`{actorName}凑过来。“我哥们说这个币周五前能涨 10 倍。能投多少投多少。”`,"Put in $1,000":`投 $1,000`,"It actually pops. You sell at 2x and feel like a genius. You'll be tempted to try that again.":`还真涨了。你在涨到 2 倍时卖出，觉得自己是天才。你会忍不住想再来一次。`,'It drops 80% by Friday and the "buddy" stops answering. $800 gone.':`到周五跌了 80%，那个“哥们”也不回消息了。$800 没了。`,"Pass, stick to your index fund":`算了，继续定投你的指数基金`,"Boring wins. You check back in a month and the coin is down 90%.":`无聊才是赢家。一个月后你再一看，那个币已经跌了 90%。`,"Research money basics instead":`转而去学学理财基础知识`,"You read about diversification and fees for an hour. Best investment you made all year.":`你花了一个小时研究分散投资和各种费用。这是你今年最划算的一笔投资。`,"Down the rabbit hole":`一头扎进信息的海洋`,'You read about the stock market. One article screams "Options trading: turn $500 into $50,000!" Another explains index funds.':`你在研究股市。一篇文章大喊：“期权交易：$500 变 $50,000！”另一篇则在讲解指数基金。`,"Try options trading":`试试期权交易`,"You make $150. Then you lose $400 trying to do it again.":`你赚了 $150。然后想再来一次，结果亏了 $400。`,"Your $300 evaporates in an afternoon.":`你的 $300 一个下午就蒸发了。`,"Start a small index fund habit":`养成小额定投指数基金的习惯`,"You move ${amt} into a broad index fund. It'll take decades, and that's the point.":"你把 ${amt} 投进一只覆盖面广的指数基金。这要花几十年，而这正是关键所在。","The doctor's face":`医生的表情`,'At your checkup, the doctor frowns at your blood pressure. "If nothing changes, we\'re looking at real problems in ten years."':`体检时，医生看着你的血压皱起了眉头。“再这样下去，十年后就会出大问题。”`,"Start walking every day and cook more":`开始每天走路，多自己做饭`,"It's hard for two weeks, then it's routine. Your next numbers are better.":`头两周很辛苦，之后就成了习惯。下次的体检指标好多了。`,"Ignore it, you feel fine":`不当回事，你觉得自己挺好`,"You feel fine. Until you don't. The doctor's warning echoes the next time you get winded on the stairs.":`你觉得自己挺好的。直到有一天不行了。下次爬楼梯喘不上气时，医生的警告在你耳边回响。`,"Ask for a plan and a follow-up date":`请医生给你一份方案和复查日期`,"A real plan with checkpoints. Six months later the doctor is smiling.":`一份有阶段目标的靠谱方案。六个月后，医生露出了笑容。`,"A call from home":`家里打来的电话`,"Your parent's car broke down and they need $1,200 to keep getting to work.":`你爸妈的车坏了，需要 $1,200 修好才能继续开车上班。`,"Pay from your emergency fund":`用应急储备金支付`,"You cover it without breaking a sweat. This is exactly what an emergency fund is for.":`你轻轻松松就搞定了。这正是应急储备金存在的意义。`,"Your savings only covers ${fromSavings}. The rest comes out of rent money. It's tight for a month.":"你的存款只够付 ${fromSavings}。剩下的得从房租里挪。这个月手头很紧。","Put it on a credit card":`刷信用卡`,"Problem solved today. The interest will keep solving itself into a bigger problem.":`今天的问题解决了。但利息会让它慢慢滚成一个更大的问题。`,"Say you can't right now":`说你现在实在拿不出来`,"They understand, but it's a quiet call. You promise yourself you'll build a cushion.":`他们能理解，但电话里一阵沉默。你暗下决心要攒一笔应急的钱。`,"Be your own boss!":`自己当老板！`,'{actorName} messages after years of silence. "Hey hun! Amazing opportunity, just $500 for a starter kit and you\'ll be earning in weeks!"':`多年没联系的{actorName}突然发来消息。“亲～有个超棒的机会，只要 $500 买个入门套装，几周就能开始赚钱啦！”`,"Buy the starter kit":`买入门套装`,"You sell three bottles to your aunt. The rest sit in your closet. {actorName} wants you to recruit your friends now.":`你卖了三瓶给你小姨，剩下的全堆在衣柜里。{actorName}现在还要你去拉朋友入伙。`,"Politely decline":`礼貌地拒绝`,'"Not for me, but I hope it goes well!" {actorName} sends a sad emoji.':`“我就不参加了，祝你顺利！”{actorName}回了个难过的表情。`,"Ask what percentage of sellers actually profit":`问问到底有百分之几的卖家真赚到了钱`,"{actorName} can't answer. You look it up: most people in these schemes lose money.":`{actorName}答不上来。你一查：参与这类模式的人大多数都是亏钱的。`,"Open house":`开放看房`,"You tour a small house you love. The agent says you're approved for way more than you planned to spend.":`你看了一套很喜欢的小房子。中介说你能贷到的钱，远远超过你原本打算花的数目。`,'Buy the bigger house you\'re "approved" for':`买你“能贷到”的那套大房子`,"You don't have enough for the down payment anyway. Maybe that's a blessing.":`反正你也付不起首付。说不定这是件好事。`,"Gorgeous house. Every paycheck now disappears into the mortgage, and nothing is left over.":`房子很漂亮。现在每笔工资都填进了房贷，一分不剩。`,"Buy the small one, keep payments under a third of income":`买小的那套，月供控制在收入的三分之一以内`,"Not quite enough saved yet. You set a down-payment goal.":`攒的钱还不太够。你定了一个攒首付的目标。`,"You own a home and still have breathing room every month.":`你有了自己的房子，每个月还有喘口气的余地。`,"Keep renting for now":`暂时继续租房`,"Renting isn't throwing money away when it keeps you flexible. You keep saving.":`如果租房能让你保持灵活，那就不算白扔钱。你继续存钱。`,"Just a few blocks":`就几条街而已`,"Closing time. Your car is right outside and home is only ten minutes away. You feel... mostly fine.":`打烊了。你的车就停在门口，回家只要十分钟。你觉得……应该还行吧。`,"Drive yourself home":`自己开车回家`,"You drift through a red light into another car. Everyone lives, barely. DUI, license suspended, lawyer bills.":`你迷迷糊糊闯了红灯，撞上了另一辆车。所有人都活了下来，但差一点就不行了。酒驾、驾照被吊销、律师费。`,"Blue lights in the mirror. DUI, a night in a cell, a suspended license and a $3,000 fine.":`后视镜里警灯闪烁。酒驾、在拘留室过了一夜、驾照被吊销，还有 $3,000 罚款。`,"You make it home. You don't remember the drive, which is terrifying.":`你平安到家了。可你完全不记得是怎么开回来的，这才最可怕。`,"Call a ride, get the car tomorrow":`叫个车回家，明天再来取车`,"Twenty bucks and a slightly annoying morning. That's the whole cost.":`二十块钱，外加一个有点麻烦的早上。代价就这么多。`,"Running on empty":`身心俱疲`,"You stare at your screen for twenty minutes without typing. Everything feels pointless and heavy.":`你盯着屏幕二十分钟，一个字都没打。一切都显得沉重又没意义。`,"Push through, more coffee":`硬撑下去，再来杯咖啡`,"You make the deadline and then sleep through your weekend. The tank is lower than before.":`你赶上了截止日期，然后整个周末都在睡觉。你的状态比之前还差。`,"Take a few days off":`请几天假`,"You sleep, walk, see friends. Coming back, you work better in half the hours.":`你睡觉、散步、见朋友。回来以后，你用一半的时间就干得更好了。`,"Talk to someone about how you've been feeling":`找人聊聊你最近的感受`,"A therapist helps you see the pattern. You set real boundaries at work.":`心理咨询师帮你看清了其中的规律。你在工作中立下了真正的边界。`,"Future you":`未来的你`,'HR emails: "Reminder: we match 401(k) contributions up to 5%. You\'re currently contributing 0%."':`人事部发来邮件：“提醒：公司会按最高 5% 的比例为 401(k) 养老金做配套缴存。你目前的缴存比例是 0%。”`,"Sign up for the full match":`把缴存比例提到能拿满公司配套的额度`,"Free money from your employer, invested for decades. Your paycheck barely notices.":`雇主白送的钱，投资几十年。你的工资几乎感觉不到少了。`,"Later, money is tight":`以后再说，现在手头紧`,"Later becomes next year, then the year after. Every year you wait costs future you more.":`以后变成了明年，然后是后年。每多拖一年，未来的你就要付出更多代价。`,"Graduation day":`毕业典礼`,"You walk across the stage with a {toFixed} GPA. Caps fly. Now what? Your grades and record decide which doors are open.":`你带着 {toFixed} 的 GPA 走过台上。毕业帽漫天飞舞。接下来呢？你的成绩和记录决定了哪些门会为你敞开。`,"Go to college (scholarship)":`上大学（奖学金）`,"Started college on a scholarship.":`拿着奖学金上了大学。`,"Your hard work paid off: a scholarship covers most of tuition.":`你的努力有了回报：奖学金覆盖了大部分学费。`,"Go to college (student loans, $40k)":`上大学（助学贷款 $40k）`,"Started college with $40k in loans.":`背着 $40k 助学贷款上了大学。`,"You’re in! The loan paperwork is long. That debt will grow if you ignore it.":`你被录取了！贷款文件厚厚一沓。如果你不管它，这笔债会越滚越大。`,"Trade school (electrician)":`职业技术学校（电工）`,"Enrolled in trade school.":`进入职业技术学校学习。`,"Hands-on training, small loans, and a skill that’s always in demand.":`动手实训、少量贷款，还有一门永远不愁没活干的手艺。`,"Start working full-time now":`现在就开始全职工作`,"Started working as a {title}.":`开始做{title}。`,"You start as a {title} at ${toLocaleString} a year. Money now; fewer doors later.":"你从{title}做起，年薪 ${toLocaleString}。现在就有钱挣；但以后的路会窄一些。",Someone:`某人`,Impairment:`醉酒程度`},s={"A 401(k) match is an instant 100% return. Starting at 25 instead of 35 can roughly double what you retire with.":`401(k) 的雇主匹配相当于立刻获得 100% 的回报。从 25 岁而不是 35 岁开始，退休时的积蓄大约能翻一倍。`,"A lender’s maximum isn’t your budget. Keeping housing costs under about a third of income leaves room to save, invest and handle surprises.":`银行能贷给你的上限不等于你的预算。把住房支出控制在收入的三分之一左右以下，才有余力存钱、投资和应对意外。`,"A record follows you":`案底会一直跟着你`,"A shoplifting charge for a $20 item can show up on background checks for jobs, college and apartments. The thrill lasts minutes.":`因为一件 $20 的东西被控盗窃，记录可能会在求职、申请大学和租房的背景调查中出现。刺激感只持续几分钟。`,"Addiction is a trap, not a choice you keep making":`成瘾是陷阱，而不是你一次次做出的选择`,"Alcohol changes your judgment first":`酒精最先改变的是判断力`,"Asking for a raise with evidence of your value is normal. The worst answer is usually “not yet.”":`带着能证明自己价值的证据去提加薪很正常。最坏的回答通常只是“还不行”。`,"At ~25% interest, a $1,000 balance paid at the minimum can take years and cost hundreds extra. Pay the full balance every month or don’t borrow.":`利率约 25% 时，$1,000 的欠款只还最低还款额，可能要好几年才能还清，还要多付好几百。每月全额还款，否则就别借。`,"Betting apps are engineered so most users lose over time. Early wins are the hook.":`赌博软件经过精心设计，大多数用户长期下来都会输钱。一开始赢的钱就是诱饵。`,"Build an emergency fund":`建立应急基金`,"Burnout is real":`倦怠是真实存在的`,"Buy less house than you’re approved for":`买房别买到贷款批下来的上限`,"Bystanders have power":`旁观者也有力量`,"Cheating robs you twice":`作弊会让你吃两次亏`,"Choices have consequences you can’t undo":`有些选择的后果无法挽回`,"Compound interest is a superpower":`复利是一种超能力`,"Consent is clear, ongoing and sober":`同意必须明确、持续且清醒`,"Credit card debt grows fast":`信用卡欠款涨得飞快`,"Delayed gratification":`延迟满足`,"Everyone posts their highlight reel. Comparing your real life to it hurts your mood. Set limits and spend the time on things that build you.":`每个人发的都是自己的高光时刻。拿真实生活去和它比，只会让心情变差。给自己设个限制，把时间花在能让你成长的事情上。`,"Exercise and good food add years to your life and make you sharper. It’s the one asset you can’t buy back later.":`运动和健康饮食能让你多活好几年，头脑也更敏锐。这是你以后花钱也买不回来的资产。`,"Feeds are designed to keep you scrolling":`信息流就是为了让你一直刷而设计的`,"Feeling low for weeks isn’t weakness. Talking to a friend, parent, counselor or a crisis line (like 988 in the US) helps more than holding it in.":`连续几周情绪低落并不是软弱。和朋友、父母、心理老师聊聊，或者拨打求助热线（中国大陆可拨打 12356 心理援助热线），都比憋在心里好。`,"Friends shape your habits. Kind, driven friends pull you up; reckless ones pull you into their risks. Choose your circle on purpose.":`朋友会塑造你的习惯。善良又上进的朋友会拉你一把；鲁莽的朋友会把你拖进他们的风险里。有意识地选择你的朋友圈。`,"Getting home safely beats any awkwardness. Call a parent, a cab, or stay over. Most parents would rather get a 2 a.m. call than a call from a hospital.":`安全回家比任何尴尬都重要。给父母打电话、打车，或者干脆留宿。大多数父母宁愿凌晨 2 点接到你的电话，也不想接到医院的电话。`,"Getting lucky isn’t the same as making a good choice":`运气好不等于做了正确的选择`,"Grades and skills widen your options: scholarships, better jobs, higher pay. The habit of learning matters even more than any one test.":`成绩和技能能拓宽你的选择：奖学金、更好的工作、更高的收入。比起任何一次考试，学习的习惯更重要。`,"Health is wealth":`健康就是财富`,"Hype is not a plan":`跟风炒作不是计划`,"If it sounds too good to be true…":`听起来好得不像真的……`,"It’s never too late to change course":`改变方向永远不晚`,"Kindness compounds too":`善意也有复利`,"Learning opens doors":`学习能打开机会之门`,"Listening is the core of EQ":`倾听是 EQ 的核心`,"Long before you feel drunk, alcohol lowers inhibition and slows reaction time. Decisions that seem fine while drinking often aren’t. For teens it also harms the developing brain.":`在你感觉喝醉之前，酒精早就降低了你的自控力、减慢了反应速度。喝酒时觉得没问题的决定，往往并不靠谱。对青少年来说，酒精还会损害正在发育的大脑。`,"Looking good is mostly habits":`好看主要靠习惯`,"Meme coins and hot tips swing wildly. Only risk what you can afford to lose. Boring, diversified investing wins over decades.":`迷因币和小道消息涨跌剧烈。只拿你亏得起的钱去冒险。枯燥但分散的投资，几十年下来才是赢家。`,"Mistakes don’t have to define you. Asking for help, owning what happened and building new habits can turn a life around.":`错误不必定义你。寻求帮助、为自己的行为负责、养成新习惯，都能让人生重回正轨。`,"Money invested early grows on its growth. $1,000 in an index fund at 15 can be worth over $20,000 at 65 without adding a cent. Cash under the mattress loses value to inflation.":`越早投资的钱，收益还能继续产生收益。15 岁时投入指数基金的 $1,000，之后一分钱不加，到 65 岁也可能超过 $20,000。藏在床垫下的现金则会被通货膨胀侵蚀。`,"Most MLM sellers lose money":`大多数多层次营销的卖家都在亏钱`,"Most bullying stops within seconds when someone steps in or gets help. Silence tells the bully it’s okay.":`只要有人站出来或去找人帮忙，大多数霸凌在几秒内就会停止。沉默等于告诉霸凌者这样没问题。`,"Multi-level marketing pays mostly for recruiting, not selling. Studies find the vast majority of participants earn less than they spend.":`多层次营销的收入主要来自拉人头，而不是卖产品。研究发现，绝大多数参与者赚的钱比花的还少。`,"Never leave a drink unattended or accept one you didn’t see poured. If you or a friend suddenly feel much drunker than you should, get to a trusted person and get help immediately.":`千万别让饮料离开视线，也不要接受没亲眼看着倒的饮料。如果你或朋友突然感觉醉得比应有的厉害得多，马上找到信任的人并立即求助。`,"Never ride with an impaired driver":`绝不坐酒后或药后驾驶者的车`,"Never skip the employer match":`别放弃雇主匹配缴款`,"Nothing bad happened this time. That doesn’t make the choice safe — risky choices are a lottery you eventually lose.":`这次没出事，不代表这个选择就是安全的——冒险的选择就像一张彩票，迟早会输。`,"Once a photo is sent, you lose control of it. Sharing intimate images of minors is illegal — even of yourself. Colleges and employers look you up.":`照片一旦发出去，你就失去了对它的控制。传播未成年人的私密照片是违法的——即使是你自己的也一样。大学和用人单位都会上网搜你。`,"One pill can kill":`一粒药就能致命`,"One pod can hold as much nicotine as a pack of cigarettes. Teen brains get addicted faster, and the cravings then cost money, mood and lung health.":`一个烟弹的尼古丁含量可能和一整包烟一样多。青少年的大脑更容易上瘾，随之而来的烟瘾会消耗你的钱、情绪和肺部健康。`,"Only a clear, freely given yes counts — and it can be taken back any time. Someone who is drunk or high can’t consent. Respecting a “no” is the bare minimum of respect.":`只有明确、自愿的“同意”才算数——而且随时可以收回。喝醉或吸毒后的人无法表示同意。尊重对方的“不”，是最起码的尊重。`,"People feel cared for when they are heard, not fixed. Ask questions, reflect what you hear, then help if they want it.":`人们被倾听时才会感到被关心，而不是被“纠正”。多提问，复述你听到的内容，对方需要时再帮忙。`,"Pills from friends or dealers are often counterfeit and can contain fentanyl — a few grains are lethal. There is no safe way to take a pill you didn’t get from a pharmacy.":`朋友或毒贩给的药常常是假药，可能含有芬太尼——几粒微量就足以致命。不是从药店买到的药，没有任何安全的吃法。`,"Real opportunities don’t require you to send money first, share passwords, or act “right now.” Pressure and urgency are the scammer’s tools.":`真正的机会不会要求你先转钱、提供密码，或者让你“马上”行动。施压和制造紧迫感是骗子惯用的手段。`,"Running on empty makes every activity less effective. Rest, food and friends aren’t a luxury — they’re what makes progress possible.":`精力透支时，做什么都事倍功半。休息、吃饭和朋友不是奢侈品——它们是进步的前提。`,"Saying no is a skill":`说“不”是一种能力`,"Showing up on time, handling difficult customers and being reliable build a reputation that leads to bigger opportunities.":`准时到岗、应对难缠的顾客、做事靠谱，这些会积累好口碑，带来更大的机会。`,"Sleep is a performance drug":`睡眠是最好的状态加成`,"Sleep, hygiene, exercise and confidence do more for your appearance than expensive clothes — and they last longer.":`睡眠、清洁、运动和自信对外表的提升比昂贵的衣服更大——而且更持久。`,"Small acts — listening, remembering birthdays, helping out — build trust over years. Strong relationships are one of the best predictors of a happy, long life.":`一些小举动——倾听、记住生日、帮把手——会在多年里积累信任。牢固的人际关系是预测幸福长寿的最佳指标之一。`,"Steroids and unregulated supplements can damage your heart, liver, hormones and mood, especially in a body that is still growing. Food, sleep and consistent training work.":`类固醇和未经监管的补充剂可能损害心脏、肝脏、激素和情绪，对仍在发育的身体尤其危险。好好吃饭、好好睡觉、坚持训练才是正道。`,"Substances rewire reward circuits so you need more to feel normal. Getting help early — counseling, a doctor, a trusted adult — is strength, not weakness.":`成瘾物质会重塑大脑的奖励回路，让你需要越来越多才能感觉正常。尽早求助——找心理咨询师、医生或信任的大人——是坚强，不是软弱。`,"Talk about it":`说出来吧`,"Teens need 8–10 hours. Missing sleep hurts memory, mood, reaction time and immune health — and the debt adds up night after night.":`青少年每天需要睡 8–10 小时。缺觉会损害记忆力、情绪、反应速度和免疫力——而且睡眠债会一晚接一晚地累积。`,"The house always wins":`庄家永远是赢家`,"The internet never forgets":`互联网永远有记忆`,"There are no shortcuts to strength":`变强没有捷径`,"Three to six months of expenses in savings turns a crisis into an inconvenience — and keeps you off high-interest credit when life happens.":`存下三到六个月的生活费，能把危机变成小麻烦——生活出状况时，也不用去借高息贷款。`,"Unprotected sex risks pregnancy and STIs that can change your life plans. Waiting until you’re ready — and protection when you are — keeps your future open.":`无保护的性行为可能导致怀孕和性传播感染，打乱你的人生计划。等到准备好再说——准备好了也要做好保护——才能让你的未来保有更多可能。`,"Vapes are built to hook you":`电子烟就是为了让你上瘾而设计的`,"Waiting 24 hours before a purchase kills most impulse buys. Every dollar spent now is a dollar that cannot grow for you later.":`买东西前先等 24 小时，大部分冲动消费就会打消。现在花掉的每一块钱，都是以后没法为你增值的钱。`,"Watch out for lifestyle creep":`小心消费升级陷阱`,"Watch your drink":`看好你的饮料`,"When every raise turns into a bigger car or apartment, you stay just as broke at a higher income. Save part of every raise before you get used to it.":`如果每次加薪都换成更大的车或房子，收入高了你还是一样穷。在习惯之前，先把每次加薪的一部分存起来。`,"You become who you hang out with":`近朱者赤，近墨者黑`,"You don’t get what you don’t ask for":`不开口，就什么都得不到`,"You risk getting caught — and even if you don’t, you skip learning the thing the grade was supposed to prove.":`你冒着被抓的风险——就算没被抓，也错过了学会这个分数本该证明的东西。`,"Your first job teaches more than money":`第一份工作教给你的不只是钱`,"“No thanks, I’m good” is a complete sentence. Real friends respect it. Having an exit line ready makes it easier in the moment.":`“不用了，谢谢”本身就是一个完整的回答。真正的朋友会尊重你。提前准备好脱身的说法，临场会更容易开口。`},c=[`en`,`zh-Hant`,`zh-Hans`],l={en:`EN`,"zh-Hant":`繁`,"zh-Hans":`简`},u={en:{},"zh-Hant":{...e,...t,...n,...r},"zh-Hans":{...i,...a,...o,...s}},d=`lifesim.locale`;function f(e){for(let t of e){let e=t.toLowerCase();if(e.startsWith(`zh`))return/-(tw|hk|mo|hant)/.test(e)?`zh-Hant`:`zh-Hans`;if(e.startsWith(`en`))return`en`}return`en`}function p(){try{let e=localStorage.getItem(d);return e&&c.includes(e)?e:f(navigator.languages??[navigator.language])}catch{return`en`}}var m=typeof window>`u`?`en`:p();function h(){return m}function g(e){m=e;try{localStorage.setItem(d,e)}catch{}typeof document<`u`&&(document.documentElement.lang=e)}function _(e,t){let n=u[m][e]||e;return t?n.replace(/\{(\w+)\}/g,(e,n)=>n in t?String(t[n]):e):n}var v=e=>e,y=1e3,b=1001,x=1002,S=1003,C=1004,w=1005,T=1006,E=1007,D=1008,O=1009,k=1010,A=1011,j=1012,M=1013,ee=1014,te=1015,ne=1016,re=1017,ie=1018,ae=1020,oe=35902,se=35899,N=1021,ce=1022,le=1023,ue=1026,de=1027,fe=1028,pe=1029,me=1030,he=1031,ge=1033,_e=33776,ve=33777,ye=33778,be=33779,xe=35840,Se=35841,Ce=35842,we=35843,Te=36196,Ee=37492,De=37496,Oe=37488,ke=37489,Ae=37490,je=37491,Me=37808,Ne=37809,Pe=37810,Fe=37811,P=37812,Ie=37813,Le=37814,Re=37815,F=37816,ze=37817,I=37818,L=37819,Be=37820,Ve=37821,He=36492,Ue=36494,We=36495,Ge=36283,Ke=36284,qe=36285,Je=36286,Ye=2300,Xe=2301,Ze=2302,Qe=2303,$e=2400,et=2401,tt=2402,nt=3200,rt=`srgb`,it=`srgb-linear`,at=`linear`,ot=`srgb`,st=7680,ct=35044,lt=2e3;function ut(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function dt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ft(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function pt(){let e=ft(`canvas`);return e.style.display=`block`,e}var mt={};function ht(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function gt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=gt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=gt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function _t(...e){let t=e.join(` `);t in mt||(mt[t]=!0,R(...e))}function vt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var yt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},bt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},xt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),St=1234567,Ct=Math.PI/180,wt=180/Math.PI;function Tt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(xt[e&255]+xt[e>>8&255]+xt[e>>16&255]+xt[e>>24&255]+`-`+xt[t&255]+xt[t>>8&255]+`-`+xt[t>>16&15|64]+xt[t>>24&255]+`-`+xt[n&63|128]+xt[n>>8&255]+`-`+xt[n>>16&255]+xt[n>>24&255]+xt[r&255]+xt[r>>8&255]+xt[r>>16&255]+xt[r>>24&255]).toLowerCase()}function B(e,t,n){return Math.max(t,Math.min(n,e))}function Et(e,t){return(e%t+t)%t}function Dt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function Ot(e,t,n){return e===t?0:(n-e)/(t-e)}function kt(e,t,n){return(1-n)*e+n*t}function At(e,t,n,r){return kt(e,t,1-Math.exp(-n*r))}function jt(e,t=1){return t-Math.abs(Et(e,t*2)-t)}function Mt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Nt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Pt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Ft(e,t){return e+Math.random()*(t-e)}function It(e){return e*(.5-Math.random())}function Lt(e){e!==void 0&&(St=e);let t=St+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Rt(e){return e*Ct}function zt(e){return e*wt}function Bt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Vt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Ht(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Ut(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:R(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Wt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gt(e,t){if(t.constructor===Float32Array)return e;let n=Wt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Kt(e,t){if(t.constructor===Float32Array)return e;let n=Wt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var qt={DEG2RAD:Ct,RAD2DEG:wt,generateUUID:Tt,clamp:B,euclideanModulo:Et,mapLinear:Dt,inverseLerp:Ot,lerp:kt,damp:At,pingpong:jt,smoothstep:Mt,smootherstep:Nt,randInt:Pt,randFloat:Ft,randFloatSpread:It,seededRandom:Lt,degToRad:Rt,radToDeg:zt,isPowerOfTwo:Bt,ceilPowerOfTwo:Vt,floorPowerOfTwo:Ht,setQuaternionFromProperEuler:Ut,normalize:Kt,denormalize:Gt},V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(B(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yt.copy(this).projectOnVector(e),this.sub(Yt)}reflect(e){return this.sub(Yt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yt=new H,Xt=new Jt,U=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return _t(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Zt.makeScale(e,t)),this}rotate(e){return _t(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Zt.makeRotation(-e)),this}translate(e,t){return _t(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Zt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Zt=new U,Qt=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$t=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function en(){let e={enabled:!0,workingColorSpace:it,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=nn(e.r),e.g=nn(e.g),e.b=nn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=rn(e.r),e.g=rn(e.g),e.b=rn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?at:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[it]:{primaries:t,whitePoint:r,transfer:at,toXYZ:Qt,fromXYZ:$t,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:rt},outputColorSpaceConfig:{drawingBufferColorSpace:rt}},[rt]:{primaries:t,whitePoint:r,transfer:ot,toXYZ:Qt,fromXYZ:$t,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:rt}}}),e}var tn=en();function nn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function rn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var an,on=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{an===void 0&&(an=ft(`canvas`)),an.width=e.width,an.height=e.height;let t=an.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=an}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ft(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=nn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(nn(t[e]/255)*255):t[e]=nn(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},sn=0,cn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sn++}),this.uuid=Tt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ln(r[t].image)):e.push(ln(r[t]))}else e=ln(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ln(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?on.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var un=0,dn=new H,fn=class e extends bt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=b,i=b,a=T,o=D,s=le,c=O,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:un++}),this.uuid=Tt(),this.name=``,this.source=new cn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dn).x}get height(){return this.source.getSize(dn).y}get depth(){return this.source.getSize(dn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case y:e.x-=Math.floor(e.x);break;case b:e.x=e.x<0?0:1;break;case x:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case y:e.y-=Math.floor(e.y);break;case b:e.y=e.y<0?0:1;break;case x:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null,fn.DEFAULT_MAPPING=300,fn.DEFAULT_ANISOTROPY=1;var pn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this.w=B(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this.w=B(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mn=class extends bt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:T,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pn(0,0,e,t),this.scissorTest=!1,this.viewport=new pn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new fn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:T,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new cn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},hn=class extends mn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gn=class extends fn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=S,this.minFilter=S,this.wrapR=b,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},_n=class extends fn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=S,this.minFilter=S,this.wrapR=b,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},vn=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/yn.setFromMatrixColumn(e,0).length(),i=1/yn.setFromMatrixColumn(e,1).length(),a=1/yn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xn,e,Sn)}lookAt(e,t,n){let r=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Cn.crossVectors(n,Tn),Cn.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Cn.crossVectors(n,Tn)),Cn.normalize(),wn.crossVectors(Tn,Cn),r[0]=Cn.x,r[4]=wn.x,r[8]=Tn.x,r[1]=Cn.y,r[5]=wn.y,r[9]=Tn.y,r[2]=Cn.z,r[6]=wn.z,r[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],ee=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*ee,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*M+c*re,i[1]=l*x+u*T+d*k+f*ee,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*M+f*re,i[2]=p*x+m*T+h*k+g*ee,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*M+g*re,i[3]=_*x+v*T+y*k+b*ee,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*M+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=yn.set(r[0],r[1],r[2]).length(),o=yn.set(r[4],r[5],r[6]).length(),s=yn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),bn.copy(this);let c=1/a,l=1/o,u=1/s;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=l,bn.elements[5]*=l,bn.elements[6]*=l,bn.elements[8]*=u,bn.elements[9]*=u,bn.elements[10]*=u,t.setFromRotationMatrix(bn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=lt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=lt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},yn=new H,bn=new vn,xn=new H(0,0,0),Sn=new H(1,1,1),Cn=new H,wn=new H,Tn=new H,En=new vn,Dn=new Jt,On=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(B(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-B(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(B(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-B(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(B(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-B(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return En.makeRotationFromQuaternion(e),this.setFromRotationMatrix(En,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dn.setFromEuler(this),this.setFromQuaternion(Dn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER=`XYZ`;var kn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},An=0,jn=new H,Mn=new Jt,Nn=new vn,Pn=new H,Fn=new H,In=new H,Ln=new Jt,Rn=new H(1,0,0),zn=new H(0,1,0),Bn=new H(0,0,1),Vn={type:`added`},Hn={type:`removed`},Un={type:`childadded`,child:null},Wn={type:`childremoved`,child:null},Gn=class e extends bt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:An++}),this.uuid=Tt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new On,r=new Jt,i=new H(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new vn},normalMatrix:{value:new U}}),this.matrix=new vn,this.matrixWorld=new vn,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mn.setFromAxisAngle(e,t),this.quaternion.multiply(Mn),this}rotateOnWorldAxis(e,t){return Mn.setFromAxisAngle(e,t),this.quaternion.premultiply(Mn),this}rotateX(e){return this.rotateOnAxis(Rn,e)}rotateY(e){return this.rotateOnAxis(zn,e)}rotateZ(e){return this.rotateOnAxis(Bn,e)}translateOnAxis(e,t){return jn.copy(e).applyQuaternion(this.quaternion),this.position.add(jn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rn,e)}translateY(e){return this.translateOnAxis(zn,e)}translateZ(e){return this.translateOnAxis(Bn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pn.copy(e):Pn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Fn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Fn,Pn,this.up):Nn.lookAt(Pn,Fn,this.up),this.quaternion.setFromRotationMatrix(Nn),r&&(Nn.extractRotation(r.matrixWorld),Mn.setFromRotationMatrix(Nn),this.quaternion.premultiply(Mn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(z(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vn),Un.child=e,this.dispatchEvent(Un),Un.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hn),Wn.child=e,this.dispatchEvent(Wn),Wn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Nn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Nn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vn),Un.child=e,this.dispatchEvent(Un),Un.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fn,e,In),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fn,Ln,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Gn.DEFAULT_UP=new H(0,1,0),Gn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=class extends Gn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},qn={type:`move`},Jn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Kn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Yn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Xn={h:0,s:0,l:0},Zn={h:0,s:0,l:0};function Qn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=tn.workingColorSpace){return this.r=e,this.g=t,this.b=n,tn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=tn.workingColorSpace){if(e=Et(e,1),t=B(t,0,1),n=B(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Qn(i,r,e+1/3),this.g=Qn(i,r,e),this.b=Qn(i,r,e-1/3)}return tn.colorSpaceToWorking(this,r),this}setStyle(e,t=rt){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rt){let n=Yn[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nn(e.r),this.g=nn(e.g),this.b=nn(e.b),this}copyLinearToSRGB(e){return this.r=rn(e.r),this.g=rn(e.g),this.b=rn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rt){return tn.workingToColorSpace($n.copy(this),e),Math.round(B($n.r*255,0,255))*65536+Math.round(B($n.g*255,0,255))*256+Math.round(B($n.b*255,0,255))}getHexString(e=rt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tn.workingColorSpace){tn.workingToColorSpace($n.copy(this),t);let n=$n.r,r=$n.g,i=$n.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=tn.workingColorSpace){return tn.workingToColorSpace($n.copy(this),t),e.r=$n.r,e.g=$n.g,e.b=$n.b,e}getStyle(e=rt){tn.workingToColorSpace($n.copy(this),e);let t=$n.r,n=$n.g,r=$n.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Xn),this.setHSL(Xn.h+e,Xn.s+t,Xn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xn),e.getHSL(Zn);let n=kt(Xn.h,Zn.h,t),r=kt(Xn.s,Zn.s,t),i=kt(Xn.l,Zn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$n=new W;W.NAMES=Yn;var er=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new W(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},tr=class extends Gn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},nr=new H,rr=new H,ir=new H,ar=new H,or=new H,sr=new H,cr=new H,lr=new H,ur=new H,dr=new H,fr=new pn,pr=new pn,mr=new pn,hr=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),nr.subVectors(e,t),r.cross(nr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){nr.subVectors(r,t),rr.subVectors(n,t),ir.subVectors(e,t);let a=nr.dot(nr),o=nr.dot(rr),s=nr.dot(ir),c=rr.dot(rr),l=rr.dot(ir),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ar)!==null&&ar.x>=0&&ar.y>=0&&ar.x+ar.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ar)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ar.x),s.addScaledVector(a,ar.y),s.addScaledVector(o,ar.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return fr.setScalar(0),pr.setScalar(0),mr.setScalar(0),fr.fromBufferAttribute(e,t),pr.fromBufferAttribute(e,n),mr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(fr,i.x),a.addScaledVector(pr,i.y),a.addScaledVector(mr,i.z),a}static isFrontFacing(e,t,n,r){return nr.subVectors(n,t),rr.subVectors(e,t),nr.cross(rr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return nr.subVectors(this.c,this.b),rr.subVectors(this.a,this.b),nr.cross(rr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;or.subVectors(r,n),sr.subVectors(i,n),lr.subVectors(e,n);let s=or.dot(lr),c=sr.dot(lr);if(s<=0&&c<=0)return t.copy(n);ur.subVectors(e,r);let l=or.dot(ur),u=sr.dot(ur);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(or,a);dr.subVectors(e,i);let f=or.dot(dr),p=sr.dot(dr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(sr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return cr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(cr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(or,a).addScaledVector(sr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gr=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,vr):vr.fromBufferAttribute(r,t),vr.applyMatrix4(e.matrixWorld),this.expandByPoint(vr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),yr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),yr.copy(e.boundingBox)),yr.applyMatrix4(e.matrixWorld),this.union(yr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vr),vr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Er),Dr.subVectors(this.max,Er),br.subVectors(e.a,Er),xr.subVectors(e.b,Er),Sr.subVectors(e.c,Er),Cr.subVectors(xr,br),wr.subVectors(Sr,xr),Tr.subVectors(br,Sr);let t=[0,-Cr.z,Cr.y,0,-wr.z,wr.y,0,-Tr.z,Tr.y,Cr.z,0,-Cr.x,wr.z,0,-wr.x,Tr.z,0,-Tr.x,-Cr.y,Cr.x,0,-wr.y,wr.x,0,-Tr.y,Tr.x,0];return!Ar(t,br,xr,Sr,Dr)||(t=[1,0,0,0,1,0,0,0,1],!Ar(t,br,xr,Sr,Dr))?!1:(Or.crossVectors(Cr,wr),t=[Or.x,Or.y,Or.z],Ar(t,br,xr,Sr,Dr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(_r[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_r[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_r[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_r[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_r[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_r[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_r[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_r[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_r)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_r=[new H,new H,new H,new H,new H,new H,new H,new H],vr=new H,yr=new gr,br=new H,xr=new H,Sr=new H,Cr=new H,wr=new H,Tr=new H,Er=new H,Dr=new H,Or=new H,kr=new H;function Ar(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){kr.fromArray(e,a);let o=i.x*Math.abs(kr.x)+i.y*Math.abs(kr.y)+i.z*Math.abs(kr.z),s=t.dot(kr),c=n.dot(kr),l=r.dot(kr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var jr=new H,Mr=new V,Nr=0,Pr=class extends bt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ct,this.updateRanges=[],this.gpuType=te,this.version=0,this._normalizationScale=e===void 0?void 0:Wt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.applyMatrix3(e),this.setXY(t,Mr.x,Mr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jr.fromBufferAttribute(this,t),jr.applyMatrix3(e),this.setXYZ(t,jr.x,jr.y,jr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jr.fromBufferAttribute(this,t),jr.applyMatrix4(e),this.setXYZ(t,jr.x,jr.y,jr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jr.fromBufferAttribute(this,t),jr.applyNormalMatrix(e),this.setXYZ(t,jr.x,jr.y,jr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jr.fromBufferAttribute(this,t),jr.transformDirection(e),this.setXYZ(t,jr.x,jr.y,jr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Gt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Kt(e,this.array):Math.round(e*t)}},Fr=class extends Pr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ir=class extends Pr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Lr=class extends Pr{constructor(e,t,n){super(new Float32Array(e),t,n)}},Rr=new gr,zr=new H,Br=new H,Vr=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Rr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zr.subVectors(e,this.center);let t=zr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(zr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Br.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zr.copy(e.center).add(Br)),this.expandByPoint(zr.copy(e.center).sub(Br))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hr=0,Ur=new vn,Wr=new Gn,Gr=new H,Kr=new gr,qr=new gr,Jr=new H,Yr=class e extends bt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hr++}),this.uuid=Tt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ut(e)?Ir:Fr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ur.makeRotationFromQuaternion(e),this.applyMatrix4(Ur),this}rotateX(e){return Ur.makeRotationX(e),this.applyMatrix4(Ur),this}rotateY(e){return Ur.makeRotationY(e),this.applyMatrix4(Ur),this}rotateZ(e){return Ur.makeRotationZ(e),this.applyMatrix4(Ur),this}translate(e,t,n){return Ur.makeTranslation(e,t,n),this.applyMatrix4(Ur),this}scale(e,t,n){return Ur.makeScale(e,t,n),this.applyMatrix4(Ur),this}lookAt(e){return Wr.lookAt(e),Wr.updateMatrix(),this.applyMatrix4(Wr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Lr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Kr.setFromBufferAttribute(n),this.morphTargetsRelative?(Jr.addVectors(this.boundingBox.min,Kr.min),this.boundingBox.expandByPoint(Jr),Jr.addVectors(this.boundingBox.max,Kr.max),this.boundingBox.expandByPoint(Jr)):(this.boundingBox.expandByPoint(Kr.min),this.boundingBox.expandByPoint(Kr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(Kr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];qr.setFromBufferAttribute(n),this.morphTargetsRelative?(Jr.addVectors(Kr.min,qr.min),Kr.expandByPoint(Jr),Jr.addVectors(Kr.max,qr.max),Kr.expandByPoint(Jr)):(Kr.expandByPoint(qr.min),Kr.expandByPoint(qr.max))}Kr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Jr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Jr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Jr.fromBufferAttribute(a,t),o&&(Gr.fromBufferAttribute(e,t),Jr.add(Gr)),r=Math.max(r,n.distanceToSquared(Jr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Pr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Pr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jr.fromBufferAttribute(e,t),Jr.normalize(),e.setXYZ(t,Jr.x,Jr.y,Jr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Pr(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Xr=new H,Zr=new H,Qr=new U,$r=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Xr.subVectors(n,t).cross(Zr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Xr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Qr.getNormalMatrix(e),r=this.coplanarPoint(Xr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ei=0,ti=class extends bt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ei++}),this.uuid=Tt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=st,this.stencilZFail=st,this.stencilZPass=st,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new $r().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ni=new H,ri=new H,ii=new H,ai=new H,oi=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ri.copy(e).add(t).multiplyScalar(.5),ii.copy(t).sub(e).normalize(),ai.copy(this.origin).sub(ri);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ii),o=ai.dot(this.direction),s=-ai.dot(ii),c=ai.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ri).addScaledVector(ii,d),f}intersectSphere(e,t){if(e.radius<0)return null;ni.subVectors(e.center,this.origin);let n=ni.dot(this.direction),r=ni.dot(ni)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,ee;if(y>=b&&y>=x?(w=s,D=u,A=p,ee=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,ee=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,ee=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,N=j-te*ee,ce=M-ne*ee,le=N*se-ce*oe,ue=ie*ce-ae*N,de=oe*ae-se*ie;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=re*(le*D+ue*A+de*ee);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},si=class extends ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ci=new vn,li=new oi,ui=new Vr,di=new H,fi=new H,pi=new H,mi=new H,hi=new H,gi=new H,_i=new H,vi=new H,G=class extends Gn{constructor(e=new Yr,t=new si){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){gi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(hi.fromBufferAttribute(s,e),a?gi.addScaledVector(hi,r):gi.addScaledVector(hi.sub(t),r))}t.add(gi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ui.copy(n.boundingSphere),ui.applyMatrix4(i),li.copy(e.ray).recast(e.near),ui.containsPoint(li.origin)===!1&&(li.intersectSphere(ui,di)===null||li.origin.distanceToSquared(di)>(e.far-e.near)**2)||(ci.copy(i).invert(),li.copy(e.ray).applyMatrix4(ci),(n.boundingBox===null||li.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,li)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=bi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=bi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=bi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=bi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function yi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;vi.copy(s),vi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(vi);return l<n.near||l>n.far?null:{distance:l,point:vi.clone(),object:e}}function bi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,fi),e.getVertexPosition(c,pi),e.getVertexPosition(l,mi);let u=yi(e,t,n,r,fi,pi,mi,_i);if(u){let e=new H;hr.getBarycoord(_i,fi,pi,mi,e),i&&(u.uv=hr.getInterpolatedAttribute(i,s,c,l,e,new V)),a&&(u.uv1=hr.getInterpolatedAttribute(a,s,c,l,e,new V)),o&&(u.normal=hr.getInterpolatedAttribute(o,s,c,l,e,new H),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new H,materialIndex:0};hr.getNormal(fi,pi,mi,t.normal),u.face=t,u.barycoord=e}return u}var xi=class extends fn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=S,l=S,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Si=new Vr,Ci=new V(.5,.5),wi=new H,Ti=class{constructor(e=new $r,t=new $r,n=new $r,r=new $r,i=new $r,a=new $r){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=lt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Si.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(e){return Si.center.set(0,0,0),Si.radius=.7071067811865476+Ci.distanceTo(e.center),Si.applyMatrix4(e.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(wi.x=r.normal.x>0?e.max.x:e.min.x,wi.y=r.normal.y>0?e.max.y:e.min.y,wi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ei=new vn,Di=class e{constructor(){this.coordinateSystem=lt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Ei.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Ti),n[e].setFromProjectionMatrix(Ei,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ti),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Oi=class extends fn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ki=class extends fn{constructor(e,t,n=ee,r,i,a,o=S,s=S,c,l=ue,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ai=class extends ki{constructor(e,t=ee,n=301,r,i,a=S,o=S,s,c=ue){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ji=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mi=class e extends Yr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Lr(c,3)),this.setAttribute(`normal`,new Lr(l,3)),this.setAttribute(`uv`,new Lr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ni=class e extends Yr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new H,g=new H;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new Lr(o,3)),this.setAttribute(`normal`,new Lr(s,3)),this.setAttribute(`uv`,new Lr(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Pi=class e extends Yr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Lr(a,3)),this.setAttribute(`normal`,new Lr(o,3)),this.setAttribute(`uv`,new Lr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Fi=class e extends Yr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Lr(u,3)),this.setAttribute(`normal`,new Lr(d,3)),this.setAttribute(`uv`,new Lr(f,2));function _(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ii=class e extends Fi{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Li=class e extends Yr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Lr(i,3)),this.setAttribute(`normal`,new Lr(i.slice(),3)),this.setAttribute(`uv`,new Lr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Ri=class e extends Li{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},zi=class e extends Li{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Bi=class e extends Yr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Lr(p,3)),this.setAttribute(`normal`,new Lr(m,3)),this.setAttribute(`uv`,new Lr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Vi=class e extends Yr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new H,p=new V;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Lr(s,3)),this.setAttribute(`normal`,new Lr(c,3)),this.setAttribute(`uv`,new Lr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Hi=class e extends Yr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Lr(p,3)),this.setAttribute(`normal`,new Lr(m,3)),this.setAttribute(`uv`,new Lr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ui=class e extends Yr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Lr(c,3)),this.setAttribute(`normal`,new Lr(l,3)),this.setAttribute(`uv`,new Lr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Wi(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Ki(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Ki(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Gi(e){let t={};for(let n=0;n<e.length;n++){let r=Wi(e[n]);for(let e in r)t[e]=r[e]}return t}function Ki(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function qi(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Ji(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:tn.workingColorSpace}var Yi={clone:Wi,merge:Gi},Xi=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zi=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qi=class extends ti{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xi,this.fragmentShader=Zi,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wi(e.uniforms),this.uniformsGroups=qi(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new pn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new vn().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},$i=class extends Qi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ea=class extends ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ta=class extends ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=nt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},na=class extends ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ra(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ia(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var aa=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},oa=class extends aa{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$e,endingEnd:$e}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case et:i=e,o=2*t-n;break;case tt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case et:a=e,s=2*n-t;break;case tt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},sa=class extends aa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ca=class extends aa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},la=class extends aa{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=fa(n,t,g,y,r);i[p]=ua(x,o,_,b,m)}return i}};function ua(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function da(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function fa(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ua(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=da(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var pa=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ra(t,this.TimeBufferType),this.values=ra(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ra(e.times,Array),values:ra(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ia(e.settings)&&(n.settings={inTangents:ra(e.settings.inTangents,Array),outTangents:ra(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new la(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ye:t=this.InterpolantFactoryMethodDiscrete;break;case Xe:t=this.InterpolantFactoryMethodLinear;break;case Ze:t=this.InterpolantFactoryMethodSmooth;break;case Qe:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ye;case this.InterpolantFactoryMethodLinear:return Xe;case this.InterpolantFactoryMethodSmooth:return Ze;case this.InterpolantFactoryMethodBezier:return Qe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ia(this.settings)&&(ma(this.settings.inTangents,e),ma(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ia(this.settings)&&(ha(this.settings.inTangents,e),ha(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&dt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ze,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ia(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ma(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ha(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}pa.prototype.ValueTypeName=``,pa.prototype.TimeBufferType=Float32Array,pa.prototype.ValueBufferType=Float32Array,pa.prototype.DefaultInterpolation=Xe;var ga=class extends pa{constructor(e,t,n){super(e,t,n)}};ga.prototype.ValueTypeName=`bool`,ga.prototype.ValueBufferType=Array,ga.prototype.DefaultInterpolation=Ye,ga.prototype.InterpolantFactoryMethodLinear=void 0,ga.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends pa{constructor(e,t,n,r){super(e,t,n,r)}};_a.prototype.ValueTypeName=`color`;var va=class extends pa{constructor(e,t,n,r){super(e,t,n,r)}};va.prototype.ValueTypeName=`number`;var ya=class extends aa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Jt.slerpFlat(i,0,a,c-o,a,c,s);return i}},ba=class extends pa{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ya(this.times,this.values,this.getValueSize(),e)}};ba.prototype.ValueTypeName=`quaternion`,ba.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends pa{constructor(e,t,n){super(e,t,n)}};xa.prototype.ValueTypeName=`string`,xa.prototype.ValueBufferType=Array,xa.prototype.DefaultInterpolation=Ye,xa.prototype.InterpolantFactoryMethodLinear=void 0,xa.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends pa{constructor(e,t,n,r){super(e,t,n,r)}};Sa.prototype.ValueTypeName=`vector`;var Ca=class extends Gn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},wa=class extends Ca{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ta=new vn,Ea=new H,Da=new H,Oa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=O,this.map=null,this.mapPass=null,this.matrix=new vn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ti,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new pn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ea.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ea),Da.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Da),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ta.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ta,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ta)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ka=new H,Aa=new Jt,ja=new H,Ma=class extends Gn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new vn,this.projectionMatrix=new vn,this.projectionMatrixInverse=new vn,this.coordinateSystem=lt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ka,Aa,ja),ja.x===1&&ja.y===1&&ja.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ka,Aa,ja.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ka,Aa,ja),ja.x===1&&ja.y===1&&ja.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ka,Aa,ja.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Na=new H,Pa=new V,Fa=new V,Ia=class extends Ma{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ct*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wt*2*Math.atan(Math.tan(Ct*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Na.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Na.x,Na.y).multiplyScalar(-e/Na.z),Na.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Na.x,Na.y).multiplyScalar(-e/Na.z)}getViewSize(e,t){return this.getViewBounds(e,Pa,Fa),t.subVectors(Fa,Pa)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ct*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},La=class extends Oa{constructor(){super(new Ia(90,1,.5,500)),this.isPointLightShadow=!0}},Ra=class extends Ca{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new La}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},za=class extends Ma{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ba=class extends Oa{constructor(){super(new za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Va=class extends Ca{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.target=new Gn,this.shadow=new Ba}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ha=class extends Ca{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},Ua=-90,Wa=1,Ga=class extends Gn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ia(Ua,Wa,e,t);r.layers=this.layers,this.add(r);let i=new Ia(Ua,Wa,e,t);i.layers=this.layers,this.add(i);let a=new Ia(Ua,Wa,e,t);a.layers=this.layers,this.add(a);let o=new Ia(Ua,Wa,e,t);o.layers=this.layers,this.add(o);let s=new Ia(Ua,Wa,e,t);s.layers=this.layers,this.add(s);let c=new Ia(Ua,Wa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ka=class extends Ia{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},qa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Ja.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ja(){this._document.hidden===!1&&this.reset()}var Ya=`\\[\\]\\.:\\/`,Xa=RegExp(`[\\[\\]\\.:\\/]`,`g`),Za=`[^\\[\\]\\.:\\/]`,Qa=`[^`+Ya.replace(`\\.`,``)+`]`,$a=`((?:WC+[\\/:])*)`.replace(`WC`,Za),eo=`(WCOD+)?`.replace(`WCOD`,Qa),to=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Za),no=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Za),ro=RegExp(`^`+$a+eo+to+no+`$`),io=[`material`,`materials`,`bones`,`map`],ao=class{constructor(e,t,n){let r=n||oo.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},oo=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Xa,``)}static parseTrackName(e){let t=ro.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);io.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oo.Composite=ao,oo.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},oo.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},oo.prototype.GetterByBindingType=[oo.prototype._getValue_direct,oo.prototype._getValue_array,oo.prototype._getValue_arrayElement,oo.prototype._getValue_toArray],oo.prototype.SetterByBindingTypeAndVersioning=[[oo.prototype._setValue_direct,oo.prototype._setValue_direct_setNeedsUpdate,oo.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oo.prototype._setValue_array,oo.prototype._setValue_array_setNeedsUpdate,oo.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oo.prototype._setValue_arrayElement,oo.prototype._setValue_arrayElement_setNeedsUpdate,oo.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oo.prototype._setValue_fromArray,oo.prototype._setValue_fromArray_setNeedsUpdate,oo.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var so=new vn,co=class{constructor(e,t,n=0,r=1/0){this.ray=new oi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new kn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):z(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return so.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(so),this}intersectObject(e,t=!0,n=[]){return uo(e,this,n,t),n.sort(lo),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)uo(e[r],this,n,t);return n.sort(lo),n}};function lo(e,t){return e.distance-t.distance}function uo(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)uo(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function fo(e,t,n,r){let i=po(r);switch(n){case N:return e*t;case fe:case pe:return e*t/i.components*i.byteLength;case me:case he:return e*t*2/i.components*i.byteLength;case ce:return e*t*3/i.components*i.byteLength;case le:case ge:return e*t*4/i.components*i.byteLength;case _e:case ve:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ye:case be:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Se:case we:return Math.max(e,16)*Math.max(t,8)/4;case xe:case Ce:return Math.max(e,8)*Math.max(t,8)/2;case Te:case Ee:case Oe:case ke:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case De:case Ae:case je:case Me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ne:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Pe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Fe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case P:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ie:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Le:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Re:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case F:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ze:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case I:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case L:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Be:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ve:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case He:case Ue:case We:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ge:case Ke:return Math.ceil(e/4)*Math.ceil(t/4)*8;case qe:case Je:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function po(e){switch(e){case O:case k:return{byteLength:1,components:1};case j:case A:case ne:return{byteLength:2,components:1};case re:case ie:return{byteLength:2,components:4};case ee:case M:case te:return{byteLength:4,components:1};case oe:case se:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function mo(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ho(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var K={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},q={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},go={basic:{uniforms:Gi([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:Gi([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:Gi([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:Gi([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:Gi([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new W(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:Gi([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:Gi([q.points,q.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:Gi([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:Gi([q.common,q.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:Gi([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:Gi([q.sprite,q.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distance:{uniforms:Gi([q.common,q.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distance_vert,fragmentShader:K.distance_frag},shadow:{uniforms:Gi([q.lights,q.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};go.physical={uniforms:Gi([go.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};var _o={r:0,b:0,g:0},vo=new vn,yo=new U;yo.set(-1,0,0,0,1,0,0,0,1);function bo(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new G(new Mi(1,1,1),new Qi({name:`BackgroundCubeMaterial`,uniforms:Wi(go.backgroundCube.uniforms),vertexShader:go.backgroundCube.vertexShader,fragmentShader:go.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(vo.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(yo),l.material.toneMapped=tn.getTransfer(i.colorSpace)!==ot,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new G(new Bi(2,2),new Qi({name:`BackgroundMaterial`,uniforms:Wi(go.background.uniforms),vertexShader:go.background.vertexShader,fragmentShader:go.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=tn.getTransfer(i.colorSpace)!==ot,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(_o,Ji(e)),n.buffers.color.setClear(_o.r,_o.g,_o.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function xo(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function So(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Co(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(R(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function wo(e){let t=this,n=null,r=0,i=!1,a=!1,o=new $r,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var To=class extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Oi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Mi(5,5,5),i=new Qi({name:`CubemapFromEquirect`,uniforms:Wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new G(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=T),new Ga(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Eo=256,Do=3,Oo=20,ko=256,Ao=16,jo=3,Mo=new H,No=new W,Po=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ga(1,10,null),this._boxMesh=new G(new Mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Mo}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(No));let h=new Ga(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Eo,Ht(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Eo:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Fo(e,!1,!1),n=Math.log2(e)-Do;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fo(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vo()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bo()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Lo(),this._integrationMaterial=Ro());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Ao);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-jo)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ko*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=zo());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Fo(e,t,n){return new To(e,{minFilter:D,generateMipmaps:t,type:ne,colorSpace:it,depthBuffer:n})}function Io(e,t,n){return new Qi({name:e,uniforms:t,vertexShader:K.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Lo(){return Io(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ko}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ro(){return Io(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ao}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function zo(){return Io(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Oo}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Bo(){return Io(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Vo(){return Io(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ho(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new To(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Po(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Po(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Uo(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&_t(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Wo(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Ir:Fr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Go(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Ko(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function qo(e,t,n){let r=new WeakMap,i=new pn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new gn(h,p,m,u);g.type=te,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new V(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Jo(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Yo={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Xo(e,t,n,r,i,a){let o=new hn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Yr;u.setAttribute(`position`,new Lr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Lr([0,2,0,0,2,0],2));let d=new $i({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new G(u,d),p=new za(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new hn(t,n,{type:ne,depthBuffer:!1,stencilBuffer:!1}),c=new hn(t,n,{type:ne,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ki(t,n),a===!0&&(l.format=de,l.type=ae)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},tn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Yo[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Zo=new fn,Qo=new ki(1,1),$o=new Ai(1),es=new gn,ts=new _n,ns=new Oi,rs=[],is=[],as=new Float32Array(16),os=new Float32Array(9),ss=new Float32Array(4);function cs(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=rs[i];if(a===void 0&&(a=new Float32Array(i),rs[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ls(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function us(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ds(e,t){let n=is[t];n===void 0&&(n=new Int32Array(t),is[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function fs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ps(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ls(n,t))return;e.uniform2fv(this.addr,t),us(n,t)}}function ms(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ls(n,t))return;e.uniform3fv(this.addr,t),us(n,t)}}function hs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ls(n,t))return;e.uniform4fv(this.addr,t),us(n,t)}}function gs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ls(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),us(n,t)}else{if(ls(n,r))return;ss.set(r),e.uniformMatrix2fv(this.addr,!1,ss),us(n,r)}}function _s(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ls(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),us(n,t)}else{if(ls(n,r))return;os.set(r),e.uniformMatrix3fv(this.addr,!1,os),us(n,r)}}function vs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ls(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),us(n,t)}else{if(ls(n,r))return;as.set(r),e.uniformMatrix4fv(this.addr,!1,as),us(n,r)}}function ys(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function bs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ls(n,t))return;e.uniform2iv(this.addr,t),us(n,t)}}function xs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ls(n,t))return;e.uniform3iv(this.addr,t),us(n,t)}}function Ss(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ls(n,t))return;e.uniform4iv(this.addr,t),us(n,t)}}function Cs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ws(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ls(n,t))return;e.uniform2uiv(this.addr,t),us(n,t)}}function Ts(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ls(n,t))return;e.uniform3uiv(this.addr,t),us(n,t)}}function Es(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ls(n,t))return;e.uniform4uiv(this.addr,t),us(n,t)}}function Ds(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Os(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Ds(Qo):Zo,n.setTexture2D(t||a,i)}function ks(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ts,i)}function As(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Ds($o):ns,n.setTextureCube(t||a,i)}function js(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||es,i)}function Ms(e){switch(e){case 5126:return fs;case 35664:return ps;case 35665:return ms;case 35666:return hs;case 35674:return gs;case 35675:return _s;case 35676:return vs;case 5124:case 35670:return ys;case 35667:case 35671:return bs;case 35668:case 35672:return xs;case 35669:case 35673:return Ss;case 5125:return Cs;case 36294:return ws;case 36295:return Ts;case 36296:return Es;case 35678:case 36198:case 36298:case 36306:case 35682:return Os;case 35679:case 36299:case 36307:return ks;case 35680:case 36300:case 36308:case 36293:return As;case 36289:case 36303:case 36311:case 36292:return js}}function Ns(e,t){e.uniform1fv(this.addr,t)}function Ps(e,t){let n=cs(t,this.size,2);e.uniform2fv(this.addr,n)}function Fs(e,t){let n=cs(t,this.size,3);e.uniform3fv(this.addr,n)}function Is(e,t){let n=cs(t,this.size,4);e.uniform4fv(this.addr,n)}function Ls(e,t){let n=cs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Rs(e,t){let n=cs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function zs(e,t){let n=cs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Bs(e,t){e.uniform1iv(this.addr,t)}function Vs(e,t){e.uniform2iv(this.addr,t)}function Hs(e,t){e.uniform3iv(this.addr,t)}function Us(e,t){e.uniform4iv(this.addr,t)}function Ws(e,t){e.uniform1uiv(this.addr,t)}function Gs(e,t){e.uniform2uiv(this.addr,t)}function Ks(e,t){e.uniform3uiv(this.addr,t)}function qs(e,t){e.uniform4uiv(this.addr,t)}function Js(e,t,n){let r=this.cache,i=t.length,a=ds(n,i);ls(r,a)||(e.uniform1iv(this.addr,a),us(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Ds(Qo):Zo;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Ys(e,t,n){let r=this.cache,i=t.length,a=ds(n,i);ls(r,a)||(e.uniform1iv(this.addr,a),us(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ts,a[e])}function Xs(e,t,n){let r=this.cache,i=t.length,a=ds(n,i);ls(r,a)||(e.uniform1iv(this.addr,a),us(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Ds($o):ns;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Zs(e,t,n){let r=this.cache,i=t.length,a=ds(n,i);ls(r,a)||(e.uniform1iv(this.addr,a),us(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||es,a[e])}function Qs(e){switch(e){case 5126:return Ns;case 35664:return Ps;case 35665:return Fs;case 35666:return Is;case 35674:return Ls;case 35675:return Rs;case 35676:return zs;case 5124:case 35670:return Bs;case 35667:case 35671:return Vs;case 35668:case 35672:return Hs;case 35669:case 35673:return Us;case 5125:return Ws;case 36294:return Gs;case 36295:return Ks;case 36296:return qs;case 35678:case 36198:case 36298:case 36306:case 35682:return Js;case 35679:case 36299:case 36307:return Ys;case 35680:case 36300:case 36308:case 36293:return Xs;case 36289:case 36303:case 36311:case 36292:return Zs}}var $s=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ms(t.type)}},ec=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qs(t.type)}},tc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},nc=/(\w+)(\])?(\[|\.)?/g;function rc(e,t){e.seq.push(t),e.map[t.id]=t}function ic(e,t,n){let r=e.name,i=r.length;for(nc.lastIndex=0;;){let a=nc.exec(r),o=nc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){rc(n,l===void 0?new $s(s,e,t):new ec(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new tc(s),rc(n,e)),n=e}}}var ac=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ic(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function oc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var sc=37297,cc=0;function lc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var uc=new U;function dc(e){tn._getMatrix(uc,tn.workingColorSpace,e);let t=`mat3( ${uc.elements.map(e=>e.toFixed(4))} )`;switch(tn.getTransfer(e)){case at:return[t,`LinearTransferOETF`];case ot:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function fc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+lc(e.getShaderSource(t),r)}return i}function pc(e,t){let n=dc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var mc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function hc(e,t){let n=mc[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var gc=new H;function _c(){return tn.getLuminanceCoefficients(gc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${gc.x.toFixed(4)}, ${gc.y.toFixed(4)}, ${gc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function vc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(xc).join(`
`)}function yc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function bc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function xc(e){return e!==``}function Sc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Cc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wc=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tc(e){return e.replace(wc,Ec)}function Ec(e,t){let n=K[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Tc(n)}var Dc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Oc(e){return e.replace(Dc,kc)}function kc(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Ac(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var jc={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Mc(e){return jc[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Nc={302:`ENVMAP_MODE_REFRACTION`};function Pc(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Nc[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Fc={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Ic(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Fc[e.combine]||`ENVMAP_BLENDING_NONE`}function Lc(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Mc(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Pc(n),d=Ic(n),f=vc(n),p=yc(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(xc).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(xc).join(`
`),g.length>0&&(g+=`
`)):(h=[Ac(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(xc).join(`
`),g=[Ac(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:K.tonemapping_pars_fragment,n.toneMapping===0?``:hc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,K.colorspace_pars_fragment,pc(`linearToOutputTexel`,n.outputColorSpace),_c(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(xc).join(`
`)),o=Tc(o),o=Sc(o,n),o=Cc(o,n),s=Tc(s),s=Sc(s,n),s=Cc(s,n),o=Oc(o),s=Oc(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=oc(i,i.VERTEX_SHADER,v),x=oc(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=fc(i,b,`vertex`),n=fc(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ac(i,m),w=bc(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,sc)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=cc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Rc=0,zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Bc(e),t.set(e,n)),n}},Bc=class{constructor(e){this.id=Rc++,this.code=e,this.usedTimes=0}};function Vc(e){return e===1030||e===37490||e===36285}function Hc(e,t,n,r,i,a){let o=new kn,s=new zc,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=go[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!b,ie=re&&b.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,N=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,De=ve&&!!i.sheenColorMap,Oe=ve&&!!i.sheenRoughnessMap,ke=!!i.specularMap,Ae=!!i.specularColorMap,je=!!i.specularIntensityMap,Me=ye&&!!i.transmissionMap,Ne=ye&&!!i.thicknessMap,Pe=!!i.gradientMap,Fe=!!i.alphaMap,P=i.alphaTest>0,Ie=!!i.alphaHash,Le=!!i.extensions,Re=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Re=e.toneMapping);let F=ie?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,ze={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:tn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&b.mapping,envMapPMREM:ie,envMapMaxLod:ie?F.length-1:null,envMapSize:ie?F[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:N,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:N&&i.normalMapType===1,normalMapTangentSpace:N&&i.normalMapType===0,packedNormalMap:N&&i.normalMapType===0&&Vc(i.normalMap.format),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:De,sheenRoughnessMap:Oe,specularMap:ke,specularColorMap:Ae,specularIntensityMap:je,transmission:ye,transmissionMap:Me,thicknessMap:Ne,gradientMap:Pe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Fe,alphaTest:P,alphaHash:Ie,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:N&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:De&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&p(i.sheenRoughnessMap.channel),specularMapUv:ke&&p(i.specularMap.channel),specularColorMapUv:Ae&&p(i.specularColorMap.channel),specularIntensityMapUv:je&&p(i.specularIntensityMap.channel),transmissionMapUv:Me&&p(i.transmissionMap.channel),thicknessMapUv:Ne&&p(i.thicknessMap.channel),alphaMapUv:Fe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(N||fe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||Fe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&N===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Re,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&tn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&tn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Le&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Le&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=go[t];n=Yi.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Lc(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Uc(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Wc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Gc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Kc(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Wc),r.length>1&&r.sort(t||Gc),i.length>1&&i.sort(t||Gc)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function qc(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Kc,e.set(t,[i])):n>=r.length?(i=new Kc,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Jc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new W};break;case`SpotLight`:n={position:new H,direction:new H,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function Yc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Xc=0;function Zc(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Qc(e){let t=new Jc,n=Yc(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new H);let i=new H,a=new vn,o=new vn;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Zc);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Xc++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function $c(e){let t=new Qc(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function el(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new $c(e),t.set(n,[a])):r>=i.length?(a=new $c(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var tl=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nl=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,rl=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],il=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],al=new vn,ol=new H,sl=new H;function cl(e,t,n){let r=new Ti,i=new V,a=new V,o=new pn,s=new ta,c=new na,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:tl,fragmentShader:nl}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Yr;m.setAttribute(`position`,new Pr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new G(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){R(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new hn(i.x,i.y,{format:me,type:ne,minFilter:T,magFilter:T,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new ki(i.x,i.y,te),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ue,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=S,d.map.depthTexture.magFilter=S}else l.isPointLight?(d.map=new To(i.x),d.map.depthTexture=new Ai(i.x,ee)):(d.map=new hn(i.x,i.y),d.map.depthTexture=new ki(i.x,i.y,ee)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ue,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=T,d.map.depthTexture.magFilter=T):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=S,d.map.depthTexture.magFilter=S);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ol.setFromMatrixPosition(l.matrixWorld),e.position.copy(ol),sl.copy(e.position),sl.add(rl[t]),e.up.copy(il[t]),e.lookAt(sl),e.updateMatrixWorld(),n.makeTranslation(-ol.x,-ol.y,-ol.z),al.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(al,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new hn(i.x,i.y,{format:me,type:ne}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ll(e,t){function n(){let t=!1,n=new pn,r=null,i=new pn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=yt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new W(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),ee=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),ee=te>=1);let re=null,ie={},ae=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),se=new pn().fromArray(ae),N=new pn().fromArray(oe);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ue(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),ue(e.CULL_FACE),_e(0);function ue(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return h!==t&&(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(de(e.BLEND),g=!1);else if(g===!1&&(ue(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ve(t,n){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function be(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function xe(t){t!==k&&(ee&&e.lineWidth(t),k=t)}function Se(t,n,r){t?(ue(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):de(e.POLYGON_OFFSET_FILL)}function Ce(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function we(t){t===void 0&&(t=e.TEXTURE0+M-1),re!==t&&(e.activeTexture(t),re=t)}function Te(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+M-1:re);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Ee(){let t=ie[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function De(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Oe(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function ke(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ae(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Me(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ne(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Pe(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Fe(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function P(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ie(t){return d[t]===void 0?e.getParameter(t):d[t]}function Le(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Re(t){se.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),se.copy(t))}function F(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))}function ze(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function I(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function L(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},re=null,ie={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new W(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,se.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ue,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:we,bindTexture:Te,unbindTexture:Ee,compressedTexImage2D:De,compressedTexImage3D:Oe,texImage2D:Fe,texImage3D:P,pixelStorei:Le,getParameter:Ie,updateUBOMapping:ze,uniformBlockBinding:I,texStorage2D:Ne,texStorage3D:Pe,texSubImage2D:ke,texSubImage3D:Ae,compressedTexSubImage2D:je,compressedTexSubImage3D:Me,scissor:Re,viewport:F,reset:L}}function ul(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new V,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):ft(`canvas`)}function v(e,t,n){let r=1,i=Me(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?at:tn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ee(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),ne(e),se(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),ne(e),ce(e)}function se(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function ce(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ae(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let le=0;function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(t,i){let a=r.get(t);if(t.isVideoTexture&&Ae(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function pe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?Se(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let me={[y]:e.REPEAT,[b]:e.CLAMP_TO_EDGE,[x]:e.MIRRORED_REPEAT},he={[S]:e.NEAREST,[C]:e.NEAREST_MIPMAP_NEAREST,[w]:e.NEAREST_MIPMAP_LINEAR,[T]:e.LINEAR,[E]:e.LINEAR_MIPMAP_NEAREST,[D]:e.LINEAR_MIPMAP_LINEAR},ge={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function _e(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&R(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,me[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,me[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,me[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,he[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,he[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ge[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ve(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),te(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ue(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ye(n.start,r.width,4),c=ye(t.start,r.width,4);n.start<=i+1&&a===c&&ye(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function xe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ve(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=tn.getPrimaries(tn.workingColorSpace),r=o.colorSpace===``?null:tn.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=je(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=j(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);_e(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,y=f.__version===void 0||l===!0,b=u.dataReady,x=ee(o,t);if(o.isDepthTexture)m=M(o.format===de,o.type),y&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height),b&&be(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(b){if(o.layerUpdates.size>0){let t=fo(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,t.width,t.height,t.depth),b){if(o.layerUpdates.size>0){let i=fo(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,t.width,t.height,t.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(y){if(_)n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<x;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&y){let t=Me(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(y){let r=Me(t);n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Se(t,o,s){if(o.image.length!==6)return;let c=ve(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=tn.getPrimaries(tn.workingColorSpace),r=o.colorSpace===``?null:tn.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=je(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),y=j(o.internalFormat,g,_,o.normalized,o.colorSpace),b=o.isVideoTexture!==!0,x=u.__version===void 0||c===!0,S=l.dataReady,C=ee(o,h);_e(e.TEXTURE_CUBE_MAP,o);let w;if(o.isDepthTexture){if(y=M(o.format===de,o.type),x){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h.width,h.height,0,g,_,null)}}else if(f){b&&x&&n.texStorage2D(e.TEXTURE_CUBE_MAP,C,y,h.width,h.height);for(let t=0;t<6;t++){w=m[t].mipmaps;for(let r=0;r<w.length;r++){let i=w[r];o.format===1023?b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(w=o.mipmaps,b&&x){w.length>0&&C++;let t=Me(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,C,y,t.width,t.height)}for(let t=0;t<6;t++)if(p){b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<w.length;r++){let i=w[r].image[t].image;b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,g,_,i.data)}}else{b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g,_,m[t]);for(let r=0;r<w.length;r++){let i=w[r];b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Ce(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ke(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Oe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function we(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ke(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);ke(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Te(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?pe(i.depthTexture,0):fe(i.depthTexture,0);let u=c.__webglTexture,d=Oe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ke(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ke(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ee(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Te(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Te(i.__webglFramebuffer[0],t,0):Te(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),we(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),we(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let De=[];function Oe(e){return Math.min(i.maxSamples,e.samples)}function ke(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ae(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function je(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(tn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function Me(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=le;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),le+=1,e},this.resetTextureUnits=function(){le=0},this.getTextureUnits=function(){return le},this.setTextureUnits=function(e){le=e},this.setTexture2D=fe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?xe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?xe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=pe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&Ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Ee(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ie),te(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ke(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Oe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),we(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),_e(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)Ce(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else Ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),_e(c,a),Ce(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),_e(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)Ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else Ce(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Ee(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ke(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(De.length=0,De.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&De.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,De))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=ke,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}m.clear(),d.clear()}}function dl(e,t){function n(n,r=``){let i,a=tn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var fl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pl=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ml=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ji(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qi({vertexShader:fl,fragmentShader:pl,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new Bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hl=class extends bt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new ml,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new V,C=null,w=null,T=new Ia;T.viewport=new pn;let E=new Ia;E.viewport=new pn;let D=[T,E],k=new Ka,A=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Jn,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Jn,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Jn,b[e]=t),t.getHandSpace()};function M(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}A=null,j=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,N.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,ne),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?de:ue,a=_.stencil?ae:ee);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new hn(d.textureWidth,d.textureHeight,{format:le,type:O,depthTexture:new ki(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new hn(f.framebufferWidth,f.framebufferHeight,{format:le,type:O,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),N.setContext(r),N.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),k.near=E.near=T.near=t,k.far=E.far=T.far=n,(A!==k.near||j!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),A=k.near,j=k.far),k.layers.mask=e.layers.mask|6,T.layers.mask=k.layers.mask&-5,E.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;re(k,i);for(let e=0;e<a.length;e++)re(a[e],i);k.projectionMatrix.copy(T.projectionMatrix),k.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,k,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=wt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(k)},this.getCameraTexture=function(e){return g[e]};let oe=null;function se(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Ia,o.layers.enable(n),o.viewport=new pn,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ji,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let N=new mo;N.setAnimationLoop(se),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},gl=new vn,_l=new U;_l.set(-1,0,0,0,1,0,0,0,1);function vl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ji(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(gl.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(_l),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function yl(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var bl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xl=null;function Sl(){return xl===null&&(xl=new xi(bl,16,16,me,ne),xl.name=`DFG_LUT`,xl.minFilter=T,xl.magFilter=T,xl.wrapS=b,xl.wrapT=b,xl.generateMipmaps=!1,xl.needsUpdate=!0),xl}var Cl=class{constructor(e={}){let{canvas:t=pt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=O}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ge,he,pe]),g=new Set([O,ee,j,ae,re,ie]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,k=null,A=null,M=null,te=null;this._outputColorSpace=rt;let oe=0,se=0,N=null,ce=-1,le=null,ue=new pn,de=new pn,fe=null,me=new W(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new pn(0,0,ve,ye),we=new pn(0,0,ve,ye),Te=!1,Ee=new Ti,De=new Di,Oe=!1,ke=!1,Ae=new vn,je=new H,Me=new pn,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Fe(){return N===null?be:1}let P=n;function Ie(e,n){return t.getContext(e,n)}let Le,Re,F,ze,I,L,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e,et,tt,nt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ot,!1),t.addEventListener(`webglcontextrestored`,st,!1),t.addEventListener(`webglcontextcreationerror`,ct,!1),P===null){let t=`webgl2`;if(P=Ie(t,e),P===null)throw Ie(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}it()}catch(e){throw t.removeEventListener(`webglcontextlost`,ot,!1),t.removeEventListener(`webglcontextrestored`,st,!1),t.removeEventListener(`webglcontextcreationerror`,ct,!1),z(`WebGLRenderer: `+e.message),e}function it(){Le=new Uo(P),Le.init(),et=new dl(P,Le),Re=new Co(P,Le,e,et),F=new ll(P,Le),Re.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),A=P.createFramebuffer(),M=P.createFramebuffer(),te=P.createFramebuffer(),ze=new Ko(P),I=new Uc,L=new ul(P,Le,F,I,Re,et,ze),Be=new Ho(T),Ve=new ho(P),tt=new xo(P,Ve),He=new Wo(P,Ve,ze,tt),Ue=new Jo(P,He,Ve,tt,ze),Ze=new qo(P,Re,L),Je=new wo(I),We=new Hc(T,Be,Le,Re,tt,Je),Ge=new vl(T,I),Ke=new qc,qe=new el(Le),Xe=new bo(T,Be,F,Ue,p,s),Ye=new cl(T,Ue,Re),nt=new yl(P,ze,Re,F),Qe=new So(P,Le,ze),$e=new Go(P,Le,ze),ze.programs=We.programs,T.capabilities=Re,T.extensions=Le,T.properties=I,T.renderLists=Ke,T.shadowMap=Ye,T.state=F,T.info=ze}m!==1009&&(w=new Xo(m,t.width,t.height,o,r,i));let at=new hl(T,P);this.xr=at,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){at.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),F.viewport(ue.copy(Ce).multiplyScalar(Fe()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),F.scissor(de.copy(we).multiplyScalar(Fe()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){F.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Xe.getClearColor(),r=Xe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferiv(P.COLOR,0,v))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),k=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ot,!1),t.removeEventListener(`webglcontextrestored`,st,!1),t.removeEventListener(`webglcontextcreationerror`,ct,!1),Xe.dispose(),Ke.dispose(),qe.dispose(),L.dispose(),I.dispose(),Be.dispose(),Ue.dispose(),He.dispose(),tt.dispose(),nt.dispose(),We.dispose(),at.dispose(),at.removeEventListener(`sessionstart`,yt),at.removeEventListener(`sessionend`,bt),xt.stop()};function ot(e){e.preventDefault(),ht(`WebGLRenderer: Context Lost.`),E=!0}function st(){ht(`WebGLRenderer: Context Restored.`),E=!1;let e=ze.autoReset,t=Ye.enabled,n=Ye.autoUpdate,r=Ye.needsUpdate,i=Ye.type;it(),ze.autoReset=e,Ye.enabled=t,Ye.autoUpdate=n,Ye.needsUpdate=r,Ye.type=i}function ct(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ut(e){let t=e.target;t.removeEventListener(`dispose`,ut),dt(t)}function dt(e){ft(e),I.remove(e)}function ft(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){We.releaseProgram(e)}),e.isShaderMaterial&&We.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ne);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=jt(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=He.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;tt.setup(i,r,s,n,c);let h,g=Qe;if(c!==null&&(h=Ve.get(c),g=$e,g.setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*Fe()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*Fe()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Le.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ve.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function mt(e,t,n,r){k!==null&&e.isNodeMaterial&&k.setObject(r,e),Oe===!0&&Je.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Dt(e,t,r),e.side=0,e.needsUpdate=!0,Dt(e,t,r),e.side=2):Dt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),k!==null&&k.renderStart(e,t,n),x=qe.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),k!==null&&k.updateLights(x.state.lightsArray),ke=this.localClippingEnabled,Oe=Je.init(this.clippingPlanes,ke),Oe===!0&&Je.setGlobalState(this.clippingPlanes,t),k!==null&&Ye.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mt(o,n,t,e),r.add(o)}else mt(i,n,t,e),r.add(i)}}),x=C.pop(),k!==null&&k.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Le.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gt=null;function _t(e){gt&&gt(e)}function yt(){xt.stop()}function bt(){xt.start()}let xt=new mo;xt.setAnimationLoop(_t),typeof self<`u`&&xt.setContext(self),this.setAnimationLoop=function(e){gt=e,at.setAnimationLoop(e),e===null?xt.stop():xt.start()},at.addEventListener(`sessionstart`,yt),at.addEventListener(`sessionend`,bt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;k!==null&&k.renderStart(e,t);let n=at.enabled===!0&&at.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(t),t=at.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=qe.get(e,C.length),x.init(t),x.state.textureUnits=L.getTextureUnits(),C.push(x),Ae.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?De.setFromArrayCamera(t):Ee.setFromProjectionMatrix(Ae,lt,t.reversedDepth),ke=this.localClippingEnabled,Oe=Je.init(this.clippingPlanes,ke),b=Ke.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&St(e,t,-1/0,T.sortObjects)}St(e,t,0,T.sortObjects),b.finish(),k!==null&&k.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(xe,Se),Pe=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Pe&&Xe.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),Oe===!0&&Je.beginShadows();let i=x.state.shadowsArray;if(Ye.render(i,e,t),Oe===!0&&Je.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wt(n,r,e,i[t]);Pe&&Xe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Ct(b,e,n,n.viewport)}}else r.length>0&&wt(n,r,e,t),Pe&&Xe.render(e),Ct(b,e,t)}N!==null&&se===0&&(L.updateMultisampleRenderTarget(N),L.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),tt.resetDefaultState(),ce=-1,le=null,C.pop(),C.length>0?(x=C[C.length-1],L.setTextureUnits(x.state.textureUnits),Oe===!0&&Je.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,k!==null&&k.renderEnd()};function St(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?De:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ae);let i=Ue.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Me.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?De:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ue.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Me.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Me.copy(e.boundingSphere.center)),Me.applyMatrix4(e.matrixWorld).applyMatrix4(Ae)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Me.z,s,t)}}else a.visible&&b.push(e,i,a,n,Me.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)St(i[e],t,n,r)}function Ct(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),Oe===!0&&Je.setGlobalState(T.clippingPlanes,n),r&&F.viewport(ue.copy(r)),i.length>0&&Tt(i,t,n),a.length>0&&Tt(a,t,n),o.length>0&&Tt(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function wt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Le.has(`EXT_color_buffer_half_float`)||Le.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new hn(1,1,{generateMipmaps:!0,type:e?ne:O,minFilter:D,samples:Math.max(4,Re.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tn.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ue;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(me),_e=T.getClearAlpha(),_e<1&&T.setClearColor(0xffffff,.5),T.clear(),Pe&&Xe.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),Oe===!0&&Je.setGlobalState(T.clippingPlanes,r),Tt(e,n,r),L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a),Le.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,B(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(me,_e),d!==void 0&&(r.viewport=d),T.toneMapping=u}function Tt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&B(o,t,n,s,l,c)}}function B(e,t,n,r,i,a){k!==null&&i.isNodeMaterial&&k.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function Et(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Dt(e,t,n){t.isScene!==!0&&(t=Ne);let r=I.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=We.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=We.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Be.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ut),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return At(e,s),d}else s.uniforms=We.getUniforms(e),k!==null&&e.isNodeMaterial&&k.build(e,n,s),e.onBeforeCompile(s,T),d=We.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Je.uniform),At(e,s),r.needsLights=Nt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Et(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Ot(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Dt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function kt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ac.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function At(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function jt(e,t,n,r,i){t.isScene!==!0&&(t=Ne),L.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:tn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Be.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),b=x.state.lights;if(Oe===!0&&(ke===!0||e!==le)){let t=e===le&&r.id===ce;Je.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Je.numPlanes||v.numIntersection!==Je.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Et(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?Ot(r,t,i,s,h):Dt(r,t,i),k&&r.isNodeMaterial&&k.onUpdateProgram(r,w,v));let E=!1,D=!1,O=!1,A=w.getUniforms(),j=v.uniforms;if(F.useProgram(w.program)&&(E=!0,D=!0,O=!0),r.id!==ce&&(ce=r.id,D=!0),E||le!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(P,`projectionMatrix`,e.projectionMatrix),A.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(P,je.setFromMatrixPosition(e.matrixWorld)),Re.logarithmicDepthBuffer&&A.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,D=!0,O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(P,`sunShadowMap`,b.state.sunShadowMap,L),b.state.directionalShadowMap.length>0&&A.setValue(P,`directionalShadowMap`,b.state.directionalShadowMap,L),b.state.spotShadowMap.length>0&&A.setValue(P,`spotShadowMap`,b.state.spotShadowMap,L),b.state.pointShadowMap.length>0&&A.setValue(P,`pointShadowMap`,b.state.pointShadowMap,L)),i.isSkinnedMesh){A.setOptional(P,i,`bindMatrix`),A.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(P,`boneTexture`,e.boneTexture,L))}i.isBatchedMesh&&(A.setOptional(P,i,`batchingTexture`),A.setValue(P,`batchingTexture`,i._matricesTexture,L),A.setOptional(P,i,`batchingIdTexture`),A.setValue(P,`batchingIdTexture`,i._indirectTexture,L),A.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(P,`batchingColorTexture`,i._colorsTexture,L));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Ze.update(i,n,w),(D||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=Sl()),D){if(A.setValue(P,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&Mt(j,O),a&&r.fog===!0&&Ge.refreshFogUniforms(j,a),Ge.refreshMaterialUniforms(j,r,be,ye,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}ac.upload(P,kt(v),j,L)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ac.upload(P,kt(v),j,L),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(P,`center`,i.center),A.setValue(P,`modelViewMatrix`,i.modelViewMatrix),A.setValue(P,`normalMatrix`,i.normalMatrix),A.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];nt.update(n,w),nt.bind(n,w)}}return w}function Mt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Nt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,F.viewport(ue),F.scissor(de),F.setScissorTest(fe),ce=-1;return}if(o.__webglFramebuffer===void 0)L.setupRenderTarget(e);else if(o.__hasExternalTextures)L.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);L.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&L.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else ue.copy(Ce).multiplyScalar(be).floor(),de.copy(we).multiplyScalar(be).floor(),fe=Te;if(n!==0&&(r=A),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(ue),F.scissor(de),F.setScissorTest(fe),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}ce=-1};function Pt(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Re.textureFormatReadable(e.format),t.__typeReadable=Re.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=Pt(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,et.convert(c),et.convert(l),a)}finally{let e=N===null?null:I.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=Pt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,et.convert(l),et.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=N===null?null:I.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await vt(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;L.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=et.convert(t.format),_=et.convert(t.type),v;t.isData3DTexture?(L.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(L.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(L.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,M),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,te);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&L.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?L.setTextureCube(e,0):e.isData3DTexture?L.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?L.setTexture2DArray(e,0):L.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){oe=0,se=0,N=null,F.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return lt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tn._getDrawingBufferColorSpace(e),t.unpackColorSpace=tn._getUnpackColorSpace()}},J=e=>e,wl=Object.fromEntries([J({id:`nap`,label:_(`Nap`),icon:`😴`,minutes:40,needs:{energy:30,fun:-3}}),J({id:`eat`,label:_(`Eat a meal`),icon:`🍝`,minutes:20,needs:{hunger:45,energy:3},attrs:{physical:.2}}),J({id:`junk`,label:_(`Eat junk food`),icon:`🍟`,minutes:10,needs:{hunger:35,fun:8},attrs:{physical:-.4}}),J({id:`shower`,label:_(`Shower`),icon:`🚿`,minutes:15,needs:{hygiene:60,energy:4},attrs:{appearance:.2}}),J({id:`groom`,label:_(`Get ready`),icon:`💇`,minutes:15,needs:{hygiene:15},attrs:{appearance:.6}}),J({id:`practiceSpeech`,label:_(`Practice a speech`),icon:`🎤`,minutes:20,needs:{energy:-5,fun:-2},attrs:{eq:.8,intelligence:.2},gate:{eq:20}}),J({id:`homework`,label:_(`Do homework`),icon:`📚`,minutes:30,needs:{energy:-8,fun:-10},attrs:{intelligence:1.6}}),J({id:`read`,label:_(`Read a book`),icon:`📖`,minutes:30,needs:{energy:-4,fun:4},attrs:{intelligence:1.2,eq:.3}}),J({id:`scroll`,label:_(`Scroll social media`),icon:`📱`,minutes:30,needs:{fun:12,social:4,energy:-4},attrs:{intelligence:-.4},triggers:!0}),J({id:`videoGames`,label:_(`Play video games`),icon:`🎮`,minutes:30,needs:{fun:30,energy:-6,social:3},attrs:{intelligence:.1}}),J({id:`onlineCourse`,label:_(`Take an online course`),icon:`💻`,minutes:35,needs:{energy:-8,fun:-6},attrs:{intelligence:2},gate:{intelligence:35}}),J({id:`watchTv`,label:_(`Watch TV`),icon:`📺`,minutes:30,needs:{fun:20,energy:4},attrs:{physical:-.2}}),J({id:`callFamily`,label:_(`Call family`),icon:`☎️`,minutes:15,needs:{social:20,fun:4},attrs:{eq:.5}}),J({id:`workout`,label:_(`Work out`),icon:`🏋️`,minutes:30,needs:{energy:-15,hygiene:-20,fun:6},attrs:{physical:1.8,appearance:.5}}),J({id:`treadmill`,label:_(`Run on treadmill`),icon:`🏃`,minutes:20,needs:{energy:-12,hygiene:-15,fun:4},attrs:{physical:1.4}}),J({id:`yoga`,label:_(`Yoga & stretch`),icon:`🧘`,minutes:20,needs:{energy:-3,fun:6},attrs:{physical:.7,eq:.4}}),J({id:`basketball`,label:_(`Shoot hoops`),icon:`🏀`,minutes:30,needs:{energy:-12,fun:18,social:8,hygiene:-15},attrs:{physical:1.2,eq:.2}}),J({id:`attendClass`,label:_(`Pay attention in class`),icon:`✏️`,minutes:40,needs:{energy:-6,fun:-6,social:4},attrs:{intelligence:1.8}}),J({id:`askQuestion`,label:_(`Ask the teacher a question`),icon:`🙋`,minutes:15,needs:{social:3},attrs:{intelligence:.8,eq:.3}}),J({id:`goofOff`,label:_(`Goof off with classmates`),icon:`🤪`,minutes:20,needs:{fun:18,social:12},attrs:{intelligence:-.6,eq:.2},triggers:!0}),J({id:`takeTest`,label:_(`Take the test`),icon:`📝`,minutes:35,needs:{energy:-10,fun:-8},triggers:!0}),J({id:`locker`,label:_(`Hang by the lockers`),icon:`🚪`,minutes:10,needs:{social:10},triggers:!0}),J({id:`study`,label:_(`Study quietly`),icon:`🤓`,minutes:35,needs:{energy:-8,fun:-6},attrs:{intelligence:2.2}}),J({id:`studyGroup`,label:_(`Join a study group`),icon:`👥`,minutes:35,needs:{energy:-6,social:15},attrs:{intelligence:1.5,eq:.6}}),J({id:`researchMoney`,label:_(`Read about investing`),icon:`📈`,minutes:20,needs:{energy:-4},attrs:{intelligence:.8},triggers:!0}),J({id:`jog`,label:_(`Go for a jog`),icon:`👟`,minutes:20,needs:{energy:-10,fun:8,hygiene:-12},attrs:{physical:1.3}}),J({id:`sitBench`,label:_(`Relax on the bench`),icon:`🪑`,minutes:15,needs:{energy:8,fun:6},triggers:!0}),J({id:`volunteer`,label:_(`Volunteer clean-up`),icon:`🧹`,minutes:30,needs:{energy:-10,social:10,fun:4},attrs:{eq:1.4}}),J({id:`feedDucks`,label:_(`Feed the ducks`),icon:`🦆`,minutes:10,needs:{fun:10},attrs:{eq:.2}}),J({id:`buyClothes`,label:_(`Buy a new outfit ($80)`),icon:`👕`,minutes:20,money:-80,needs:{fun:15},attrs:{appearance:2.5},triggers:!0}),J({id:`browse`,label:_(`Window shop`),icon:`👀`,minutes:15,needs:{fun:8,social:4},triggers:!0}),J({id:`foodCourt`,label:_(`Grab food ($10)`),icon:`🌮`,minutes:20,money:-10,needs:{hunger:40,social:6}}),J({id:`haircut`,label:_(`Get a haircut ($35)`),icon:`✂️`,minutes:20,money:-35,attrs:{appearance:2}}),J({id:`shift`,label:_(`Work a shift`),icon:`💼`,minutes:65,needs:{energy:-15,fun:-8,social:6},attrs:{eq:.3},triggers:!0}),J({id:`helpCustomer`,label:_(`Help a customer`),icon:`🤝`,minutes:20,needs:{energy:-5,social:6},attrs:{eq:.8}}),J({id:`askRaise`,label:_(`Ask for a raise`),icon:`💰`,minutes:10,triggers:!0,gate:{eq:30}}),J({id:`dance`,label:_(`Dance`),icon:`💃`,minutes:20,needs:{fun:25,social:12,energy:-10,hygiene:-8},attrs:{eq:.3,physical:.3}}),J({id:`mingle`,label:_(`Mingle`),icon:`🗣️`,minutes:20,needs:{social:20,fun:8},attrs:{eq:.5},triggers:!0}),J({id:`drink`,label:_(`Have a drink`),icon:`🍺`,minutes:10,minAge:13,needs:{fun:14,social:6},impairment:22,attrs:{physical:-.3},triggers:!0}),J({id:`soda`,label:_(`Grab a soda`),icon:`🥤`,minutes:10,needs:{fun:4,hunger:6}}),J({id:`snacks`,label:_(`Eat snacks`),icon:`🍕`,minutes:10,needs:{hunger:30,fun:4}}),J({id:`restroom`,label:_(`Use the restroom`),icon:`🚻`,minutes:10,needs:{hygiene:25},triggers:!0}),J({id:`gameDarts`,label:_(`Play darts`),icon:`🎯`,minutes:20,needs:{fun:18,social:8},attrs:{eq:.2},triggers:!0}),J({id:`leaveDrink`,label:_(`Set your drink down & dance`),icon:`🍸`,minutes:15,needs:{fun:18},triggers:!0,minAge:13}),J({id:`callRide`,label:_(`Call a safe ride home`),icon:`🚕`,minutes:10,money:-15,needs:{energy:2}}),J({id:`water`,label:_(`Drink water`),icon:`💧`,minutes:10,impairment:-8,needs:{hunger:2}})].map(e=>[e.id,e]));function Tl(e,t){if(t.minAge!==void 0&&e.player.age<t.minAge||t.money!==void 0&&t.money<0&&e.money<-t.money||t.requiresItem&&!e.ownedItems.includes(t.requiresItem))return!1;if(t.gate){for(let[n,r]of Object.entries(t.gate))if(e.player.attrs[n]<(r??0))return!1}return!0}var El=[{id:`bookshelf`,label:_(`Bookshelf`),price:120,icon:`📚`,blurb:_(`Read books at home (+Intelligence).`)},{id:`treadmill`,label:_(`Treadmill`),price:450,icon:`🏃`,blurb:_(`Run at home (+Physical).`)},{id:`computer`,label:_(`Computer`),price:700,icon:`💻`,blurb:_(`Online courses (+Intelligence) & games.`)},{id:`comfyBed`,label:_(`Comfy Bed`),price:600,icon:`🛏️`,blurb:_(`Sleep restores more energy.`)},{id:`mirror`,label:_(`Mirror`),price:80,icon:`🪞`,blurb:_(`Practice speeches (+EQ), get ready (+Appearance).`)},{id:`tv`,label:_(`Big TV`),price:500,icon:`📺`,blurb:_(`Fun… but it makes you lazy.`)}],Dl=[`physical`,`appearance`,`intelligence`,`eq`],Ol=[`energy`,`hunger`,`fun`,`social`,`hygiene`],kl=(e,t=0,n=100)=>Math.min(n,Math.max(t,e));function Al(e){let t=e.holdings;return e.money+t.savings+t.index+t.crypto+t.house+t.car-t.debt}function jl(e){let t=Al(e);return t<=0?0:kl(Math.log10(t+1)/6*100)}function Ml(e){return Ol.reduce((t,n)=>t+e[n],0)/(Ol.length*100)}function Nl(e){let t=Ml(e.needs),n=e.flags.includes(`hungover`)?.75:1,r=e.sleepDebt>4?.7:1,i=1-e.impairment/200;return(.5+t*.75)*n*r*i}function Pl(e,t,n=1){for(let r of Dl){let i=t[r];if(i===void 0)continue;let a=i>0?i*n*Fl(e.player.attrs[r]):i;e.player.attrs[r]=kl(e.player.attrs[r]+a)}}function Fl(e){return 1.25-e/100}function Il(e,t){for(let n of Ol){let r=t[n];r!==void 0&&(e.needs[n]=kl(e.needs[n]+r))}}function Ll(e,t,n){let r=e.player.attrs[t]-e.impairment*.6+(Ml(e.needs)-.5)*20;return 1/(1+Math.exp(-(r-n)/10))}function Rl(e,t){return kl(t-(e.player.attrs.eq-40)/200+e.impairment/250,.01,.99)}function zl(e){let t=e.player.attrs,n=t.physical*.65+t.appearance*.15+Ml(e.needs)*20;return e.flags.includes(`addicted`)&&(n-=20),e.flags.includes(`vapes`)&&(n-=6),e.flags.includes(`injured`)&&(n-=8),kl(n)}function Bl(e){return 62+zl(e)*.33}function Vl(e){return e.attrs.appearance*.55+e.attrs.physical*.25+e.attrs.eq*.2}function Hl(e){let t=e.player.attrs,n=[t.physical,t.appearance,t.intelligence,t.eq,jl(e)],r=n.reduce((e,t)=>e+t,0)/n.length,i=Math.min(...n)/Math.max(1,Math.max(...n)),a=e.npcs.filter(e=>e.friendship>=30).length;return Math.round(r*6+i*150+a*15+e.lessons.length*8+e.player.age*2+e.lifeGoalsDone.length*40+e.stars*3)}function Ul(e){e.seed=e.seed+0x6d2b79f5|0;let t=e.seed;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}var Wl={teen:1/12,young:1/6,adult:2,retired:4},Gl={morning:480,afternoon:780,evening:1080,night:1320};function Kl(e,t){return e>=65?`retired`:e>=22||e>=18&&t.education!==`none`&&t.stage!==`teen`&&t.stage!==`young`?`adult`:e>=18?`young`:`teen`}function ql(e){return e.stage===`teen`||e.stage===`young`?e.day%3==0:e.day%2==0}function Jl(e,t,n=`neutral`){e.log.push({age:Math.floor(e.player.age*10)/10,text:t,tone:n}),e.report.lines.push(t)}function Yl(e,t){return!t||e.lessons.includes(t)?!1:(e.lessons.push(t),e.report.lessons.push(t),!0)}var Xl=[{id:`barista`,title:_(`Café barista`),salary:26e3,needs:()=>!0},{id:`retail`,title:_(`Retail associate`),salary:29e3,needs:e=>e.player.attrs.eq>=30},{id:`electrician`,title:_(`Electrician`),salary:62e3,needs:e=>e.education===`trade`},{id:`nurse`,title:_(`Nurse`),salary:75e3,needs:e=>e.education===`college`&&e.player.attrs.eq>=50},{id:`analyst`,title:_(`Business analyst`),salary:78e3,needs:e=>e.education===`college`},{id:`engineer`,title:_(`Software engineer`),salary:115e3,needs:e=>e.education===`college`&&e.player.attrs.intelligence>=70},{id:`manager`,title:_(`Team manager`),salary:13e4,needs:e=>e.education!==`none`&&e.player.attrs.eq>=65&&e.player.attrs.intelligence>=55}];function Zl(e){let t=(e.flags.includes(`record`)?.75:1)*(e.flags.includes(`addicted`)?.7:1),n=.9+(e.player.attrs.appearance+e.player.attrs.eq)/1e3,r=Xl.filter(t=>t.needs(e)).reduce((e,t)=>t.salary>e.salary?t:e,Xl[0]);return e.salary=Math.round(r.salary*t*n),r}var Ql={teen:0,young:14e3,adult:32e3,retired:28e3},$l={physical:1.4,appearance:2.2,intelligence:1.2,eq:.6};function eu(e,t){let n=e.holdings,r=Al(e);n.savings*=1.03**t;let i=.07+(Ul(e)-.5)*.3;n.index*=(1+i)**+t;let a=(Ul(e)-.45)*1.6;n.crypto=Math.max(0,n.crypto*Math.exp(a*Math.sqrt(t))),n.house*=1.04**t,n.car*=.85**t,n.debt*=(e.flags.includes(`creditCard`)?1.24:1.06)**t;let o=Ql[e.stage]*(n.house>0?.65:1)*t+(e.flags.includes(`addicted`)?3e3*t:0)+(e.flags.includes(`vapes`)?900*t:0)+(e.flags.includes(`teenParent`)?11e3*t:0),s=e.stage===`retired`?18e3*t:e.salary*t;e.money+=s-o,e.money<0&&(n.debt+=-e.money,e.money=0),e.stage===`teen`&&(e.money+=20);let c=e.player.age,l=c>35?1+(c-35)/20:1;if(Pl(e,{physical:-$l.physical*t*l,appearance:-$l.appearance*t*(c>40?1.4:1),intelligence:-$l.intelligence*t*(c>70?2:1),eq:-$l.eq*t}),t>=1){let n=Math.min(t,4)*1.2;Pl(e,{eq:n*.5,intelligence:n*.4,physical:n*(e.ownedItems.includes(`treadmill`)?.8:.2)})}e.player.age+=t;for(let n of e.npcs)n.age+=t;return Al(e)-r}function tu(e){for(let t of e.npcs){if(t.friendship<30)continue;let n=t.friendship>=70?.04:.02;for(let r of[`physical`,`intelligence`,`eq`]){let i=t.attrs[r]-e.player.attrs[r];i>0&&(e.player.attrs[r]=kl(e.player.attrs[r]+i*n))}(t.vibe===`troubled`||t.vibe===`party`)&&Ul(e)<.35&&e.invitations.push({npc:t.id,scene:`party`})}}function nu(e){switch(e){case`night`:return 5;case`evening`:return 8.5;default:return 9}}function ru(e){let t=e.player.age,n=Bl(e);return t>n+3||t>n&&Ul(e)<.5?{died:!0,cause:_(`old age`)}:e.flags.includes(`addicted`)&&t>18&&Ul(e)<.015*Wl[e.stage]*12?{died:!0,cause:_(`an overdose`)}:t>50&&e.player.attrs.physical<15&&Ul(e)<.04*Wl[e.stage]?{died:!0,cause:_(`a heart attack`)}:{died:!1}}function iu(e){let t=nu(e.plan[e.plan.length-1]?.slot)-+(e.impairment>40),n=t*(e.ownedItems.includes(`comfyBed`)?12:10);e.needs.energy=kl(e.needs.energy+n),e.needs.hunger=kl(e.needs.hunger-25+35),e.needs.hygiene=kl(e.needs.hygiene-20),e.needs.fun=kl(e.needs.fun-5),e.needs.social=kl(e.needs.social-8),e.flags=e.flags.filter(e=>e!==`hungover`&&e!==`skippedSleep`),t<7?(e.sleepDebt+=1,e.flags.push(`skippedSleep`),Pl(e,{physical:-.6,intelligence:-.3}),Jl(e,_(`Only {hours} hours of sleep.`,{hours:t}),`bad`),e.sleepDebt>=2&&Yl(e,`sleep`)):e.sleepDebt=Math.max(0,e.sleepDebt-1),e.impairment>30&&(e.flags.push(`hungover`),e.needs.energy=kl(e.needs.energy-25),e.needs.hunger=kl(e.needs.hunger-15),Jl(e,_(`You wake up with a pounding hangover.`),`bad`),Yl(e,`alcohol`)),e.impairment=0,Ml(e.needs)<.3&&Yl(e,`burnout`),tu(e);for(let t of e.npcs)t.metToday=!1,t.friendship>0&&t.vibe!==`mentor`&&(t.friendship=Math.max(0,t.friendship-.5*Wl[e.stage]*12));let r=Wl[e.stage],i=e.holdings.index>0,a=eu(e,r);i&&a>0&&r>=1&&Yl(e,`compound`),e.day+=1,e.clock=420,e.plan=[],e.pickIndex=0;let o=e.stage;if(e.stage=Kl(e.player.age,e),o===`teen`&&e.player.age>=18&&(e.stage=`young`,e.queuedEvents.push(`graduation`)),o===`young`&&e.stage===`adult`){let t=Zl(e);e.job=t.id,Jl(e,_("Started a career as a {title} (${toLocaleString}/yr).",{title:t.title,toLocaleString:e.salary.toLocaleString()}),`good`)}o!==`retired`&&e.stage===`retired`&&Jl(e,_(`Retired. Time to enjoy what you built.`),`neutral`);let s=ru(e);return!s.died||(e.alive=!1,e.causeOfDeath=s.cause,!1)}function au(e,t){e.salary>0&&(e.stage===`adult`||e.job)?e.salary=Math.round(e.salary*(1+t)):e.wage=Math.round(e.wage*(1+t)*100)/100}function ou(e,t){e.alive=!1,e.causeOfDeath=t,Jl(e,_(`Died from {cause}.`,{cause:t}),`bad`)}function su(e){e.report={attrsBefore:{...e.player.attrs},moneyBefore:Al(e),lines:[],lessons:[]}}var cu=[{id:`savings`,label:_(`Savings account`),icon:`🏦`,blurb:_(`~3%/yr, never drops.`)},{id:`index`,label:_(`Index fund`),icon:`📈`,blurb:_(`~7%/yr long-run, bumpy short-term.`)},{id:`crypto`,label:_(`Meme coin`),icon:`🪙`,blurb:_(`Could 10× or go to zero.`)}];function lu(e,t,n){return n<=0||e.money<n?!1:(e.money-=n,e.holdings[t]+=n,t===`crypto`&&Yl(e,`speculation`),!0)}function uu(e,t,n){let r=Math.min(n,e.holdings[t]);return r<=0?!1:(e.holdings[t]-=r,e.money+=r,!0)}function du(e,t){if(e.money+e.holdings.savings<t)return!1;let n=Math.min(e.money,t);return e.money-=n,e.holdings.savings-=t-n,!0}function fu(e){let t=Math.min(e.money,e.holdings.debt);return t<=0?!1:(e.money-=t,e.holdings.debt-=t,e.holdings.debt<1&&(e.flags=e.flags.filter(e=>e!==`creditCard`)),!0)}var pu=[{id:`car`,label:_(`Used car`),icon:`🚗`,price:9e3,value:9e3,minAge:16,blurb:_(`Loses ~15% value a year.`)},{id:`house`,label:_(`House (20% down)`),icon:`🏡`,price:6e4,value:3e5,minAge:21,blurb:_(`Appreciates ~4%/yr, cuts rent. $240k mortgage.`)}];function mu(e,t){let n=pu.find(e=>e.id===t);return!n||e.money<n.price||e.player.age<n.minAge||e.holdings[t]>0?!1:(e.money-=n.price,e.holdings[t]+=n.value,t===`house`&&(e.holdings.debt+=n.value-n.price),Jl(e,_(`Bought a {toLowerCase}.`,{toLowerCase:n.label.toLowerCase()}),`good`),!0)}function hu(e,t){let n=El.find(e=>e.id===t);return!n||e.ownedItems.includes(t)||e.money<n.price?!1:(e.money-=n.price,e.ownedItems.push(t),Jl(e,_(`Bought a {toLowerCase} for home.`,{toLowerCase:n.label.toLowerCase()}),`neutral`),e.money<50&&Yl(e,`impulse`),!0)}var gu=e=>e,_u=[gu({id:`adult_job_offer`,title:_(`A job offer`),icon:`📨`,scenes:[`work`,`home`],trigger:`random`,minAge:19,text:()=>_(`A recruiter calls. A company across town wants you: 20% more pay, but longer hours and a new team.`),choices:[{label:_(`Take it`),tone:`neutral`,resolve:e=>(au(e.s,.2),e.check(`intelligence`,45)?{text:_(`The new role stretches you in the best way. Your first paycheck makes it real.`),money:400,attrs:{intelligence:2},needs:{energy:-10},lesson:`work`,tone:`good`}:{text:_(`The pay is better, the hours are brutal. You're learning, but you're tired.`),money:300,needs:{energy:-20,social:-10},lesson:`burnout`,tone:`neutral`})},{label:_(`Use it to negotiate with your current boss`),tone:`safe`,gate:{eq:50},resolve:e=>e.check(`eq`,50)&&(au(e.s,.2),1)?{text:_(`Your boss matches it. Same desk, more money, and they know your value now.`),money:300,attrs:{eq:2},lesson:`negotiation`,tone:`good`}:{text:_(`Your boss can't match. At least you know your market value now.`),attrs:{eq:1},lesson:`negotiation`,tone:`neutral`}},{label:_(`Turn it down`),tone:`safe`,resolve:()=>({text:_(`You like your life as it is. That's a real answer too.`),needs:{fun:4},lesson:`burnout`,tone:`neutral`})}]}),gu({id:`adult_promotion`,title:_(`Promotion on the table`),icon:`📈`,scenes:[`work`],trigger:`action:shift`,minAge:21,when:e=>e.player.attrs.eq>=40||e.player.attrs.intelligence>=50,text:()=>_(`Your manager pulls you aside. "We want you to lead the team. More pay, more responsibility."`),choices:[{label:_(`Accept`),tone:`safe`,resolve:e=>(e.s.salary=Math.round(e.s.salary*1.15),e.check(`eq`,50)?{text:_(`You turn out to be a natural at it. Your team actually likes coming to work.`),attrs:{eq:3},lesson:`work`,tone:`good`}:{text:_(`Managing people is harder than doing the work. You take a leadership course.`),needs:{energy:-15},attrs:{eq:2},lesson:`work`,tone:`neutral`})},{label:_(`Decline, you love the hands-on work`),tone:`neutral`,resolve:()=>({text:_(`Your manager respects it. Not every path has to go up.`),needs:{fun:6},lesson:`burnout`,tone:`neutral`})}]}),gu({id:`adult_lifestyle_creep`,title:_(`You deserve it`),icon:`🚘`,scenes:[`mall`,`home`],trigger:`random`,minAge:22,when:e=>e.money>1500,text:()=>_(`Your raise just hit. A shiny new car lease is calling, and so is a nicer apartment.`),choices:[{label:_(`Upgrade everything`),tone:`risky`,resolve:e=>(e.s.holdings.debt+=3e3,{text:_(`It feels amazing for a month. Then the new payments eat the whole raise and then some.`),money:-800,attrs:{appearance:1},needs:{fun:10},lesson:`lifestyleCreep`,tone:`bad`})},{label:_(`Invest half the raise, enjoy the other half`),tone:`safe`,gate:{intelligence:45},resolve:e=>(e.s.holdings.index+=500,{text:_(`A nice dinner out, and $500 into an index fund. Future you is grinning.`),money:-600,needs:{fun:8},lesson:`compound`,tone:`good`})},{label:_(`Keep living like before`),tone:`safe`,resolve:e=>(e.s.holdings.savings+=500,{text:_(`Same car, same apartment, growing savings. Quietly powerful.`),money:-500,lesson:`lifestyleCreep`,tone:`good`})}]}),gu({id:`adult_hot_tip`,title:_(`Can't-miss stock tip`),icon:`💹`,scenes:[`work`,`pub`,`gym`],trigger:`random`,minAge:19,actorVibe:[`popular`,`party`,`sporty`],text:e=>_(`{actorName} leans in. "My buddy says this coin is going to 10x by Friday. Put in everything you can."`,{actorName:e.actorName}),choices:[{label:_(`Put in $1,000`),tone:`risky`,resolve:e=>e.r()<.2?{text:_(`It actually pops. You sell at 2x and feel like a genius. You'll be tempted to try that again.`),money:1e3,lesson:`speculation`,tone:`neutral`}:{text:_(`It drops 80% by Friday and the "buddy" stops answering. $800 gone.`),money:-800,lesson:`speculation`,tone:`bad`}},{label:_(`Pass, stick to your index fund`),tone:`safe`,resolve:()=>({text:_(`Boring wins. You check back in a month and the coin is down 90%.`),lesson:`speculation`,tone:`good`})},{label:_(`Research money basics instead`),tone:`safe`,gate:{intelligence:40},resolve:()=>({text:_(`You read about diversification and fees for an hour. Best investment you made all year.`),attrs:{intelligence:2},lesson:`compound`,tone:`good`})}]}),gu({id:`adult_invest_research`,title:_(`Down the rabbit hole`),icon:`📚`,scenes:[`home`,`library`],trigger:`action:researchMoney`,text:()=>_(`You read about the stock market. One article screams "Options trading: turn $500 into $50,000!" Another explains index funds.`),choices:[{label:_(`Try options trading`),tone:`risky`,resolve:e=>e.r()<.25?{text:_(`You make $150. Then you lose $400 trying to do it again.`),money:-250,lesson:`speculation`,tone:`bad`}:{text:_(`Your $300 evaporates in an afternoon.`),money:-300,lesson:`speculation`,tone:`bad`}},{label:_(`Start a small index fund habit`),tone:`safe`,resolve:e=>{let t=Math.min(100,Math.max(0,e.s.money));return e.s.holdings.index+=t,{text:_("You move ${amt} into a broad index fund. It'll take decades, and that's the point.",{amt:t}),money:-t,attrs:{intelligence:1},lesson:`compound`,tone:`good`}}}]}),gu({id:`adult_checkup`,title:_(`The doctor's face`),icon:`🩺`,scenes:[`home`,`gym`],trigger:`random`,minAge:25,weight:2,when:e=>e.player.attrs.physical<35,text:()=>_(`At your checkup, the doctor frowns at your blood pressure. "If nothing changes, we're looking at real problems in ten years."`),choices:[{label:_(`Start walking every day and cook more`),tone:`safe`,resolve:()=>({text:_(`It's hard for two weeks, then it's routine. Your next numbers are better.`),attrs:{physical:4},needs:{energy:5},lesson:`health`,tone:`good`})},{label:_(`Ignore it, you feel fine`),tone:`risky`,resolve:()=>({text:_(`You feel fine. Until you don't. The doctor's warning echoes the next time you get winded on the stairs.`),attrs:{physical:-2},lesson:`health`,tone:`bad`})},{label:_(`Ask for a plan and a follow-up date`),tone:`safe`,gate:{intelligence:40},resolve:()=>({text:_(`A real plan with checkpoints. Six months later the doctor is smiling.`),attrs:{physical:5,intelligence:1},lesson:`health`,tone:`good`})}]}),gu({id:`adult_family_emergency`,title:_(`A call from home`),icon:`📞`,scenes:[`home`,`work`],trigger:`random`,minAge:20,once:!0,text:()=>_(`Your parent's car broke down and they need $1,200 to keep getting to work.`),choices:[{label:_(`Pay from your emergency fund`),tone:`safe`,resolve:e=>{let t=Math.min(e.s.holdings.savings,1200);return e.s.holdings.savings-=t,t===1200?{text:_(`You cover it without breaking a sweat. This is exactly what an emergency fund is for.`),needs:{social:10},attrs:{eq:2},lesson:`emergencyFund`,tone:`good`}:{text:_("Your savings only covers ${fromSavings}. The rest comes out of rent money. It's tight for a month.",{fromSavings:t}),money:-(1200-t),needs:{social:8,fun:-8},lesson:`emergencyFund`,tone:`neutral`}}},{label:_(`Put it on a credit card`),tone:`risky`,resolve:e=>(e.s.holdings.debt+=1200,{text:_(`Problem solved today. The interest will keep solving itself into a bigger problem.`),addFlags:[`creditCard`],needs:{social:8},lesson:`debt`,tone:`neutral`})},{label:_(`Say you can't right now`),tone:`neutral`,resolve:()=>({text:_(`They understand, but it's a quiet call. You promise yourself you'll build a cushion.`),needs:{social:-10},lesson:`emergencyFund`,tone:`neutral`})}]}),gu({id:`adult_mlm`,title:_(`Be your own boss!`),icon:`🔺`,scenes:[`home`,`park`,`mall`],trigger:`random`,minAge:19,actorVibe:[`popular`,`party`,`kind`],text:e=>_(`{actorName} messages after years of silence. "Hey hun! Amazing opportunity, just $500 for a starter kit and you'll be earning in weeks!"`,{actorName:e.actorName}),choices:[{label:_(`Buy the starter kit`),tone:`risky`,resolve:e=>({text:_(`You sell three bottles to your aunt. The rest sit in your closet. {actorName} wants you to recruit your friends now.`,{actorName:e.actorName}),money:-440,needs:{social:-8},friendship:2,lesson:`mlm`,tone:`bad`})},{label:_(`Politely decline`),tone:`safe`,resolve:e=>({text:_(`"Not for me, but I hope it goes well!" {actorName} sends a sad emoji.`,{actorName:e.actorName}),friendship:-1,lesson:`mlm`,tone:`good`})},{label:_(`Ask what percentage of sellers actually profit`),tone:`safe`,gate:{intelligence:45},resolve:e=>({text:_(`{actorName} can't answer. You look it up: most people in these schemes lose money.`,{actorName:e.actorName}),attrs:{intelligence:1},lesson:`mlm`,tone:`good`})}]}),gu({id:`adult_house`,title:_(`Open house`),icon:`🏡`,scenes:[`home`],trigger:`random`,minAge:25,once:!0,when:e=>e.holdings.house===0,text:()=>_(`You tour a small house you love. The agent says you're approved for way more than you planned to spend.`),choices:[{label:_(`Buy the bigger house you're "approved" for`),tone:`risky`,resolve:e=>du(e.s,2e4)?(e.s.holdings.house+=4e5,e.s.holdings.debt+=38e4,{text:_(`Gorgeous house. Every paycheck now disappears into the mortgage, and nothing is left over.`),needs:{fun:-10},lesson:`mortgage`,tone:`neutral`}):{text:_(`You don't have enough for the down payment anyway. Maybe that's a blessing.`),lesson:`mortgage`,tone:`neutral`}},{label:_(`Buy the small one, keep payments under a third of income`),tone:`safe`,gate:{intelligence:45},resolve:e=>du(e.s,1e4)?(e.s.holdings.house+=22e4,e.s.holdings.debt+=21e4,{text:_(`You own a home and still have breathing room every month.`),needs:{fun:10},lesson:`mortgage`,tone:`good`}):{text:_(`Not quite enough saved yet. You set a down-payment goal.`),lesson:`mortgage`,tone:`neutral`}},{label:_(`Keep renting for now`),tone:`safe`,resolve:()=>({text:_(`Renting isn't throwing money away when it keeps you flexible. You keep saving.`),lesson:`mortgage`,tone:`neutral`})}]}),gu({id:`adult_drunk_drive`,title:_(`Just a few blocks`),icon:`🚗`,scenes:[`pub`,`party`],trigger:`random`,minAge:19,weight:2,when:e=>e.impairment>30,text:()=>_(`Closing time. Your car is right outside and home is only ten minutes away. You feel... mostly fine.`),choices:[{label:_(`Drive yourself home`),tone:`risky`,resolve:e=>e.bad(.1)?{text:_(`You drift through a red light into another car. Everyone lives, barely. DUI, license suspended, lawyer bills.`),addFlags:[`record`,`injured`],attrs:{physical:-5},money:-5e3,leave:!0,lesson:`drunkDriving`,tone:`bad`}:e.bad(.15)?{text:_(`Blue lights in the mirror. DUI, a night in a cell, a suspended license and a $3,000 fine.`),addFlags:[`record`],money:-3e3,leave:!0,lesson:`drunkDriving`,tone:`bad`}:{text:_(`You make it home. You don't remember the drive, which is terrifying.`),leave:!0,lesson:`luck`,tone:`neutral`}},{label:_(`Call a ride, get the car tomorrow`),tone:`safe`,resolve:()=>({text:_(`Twenty bucks and a slightly annoying morning. That's the whole cost.`),money:-20,leave:!0,lesson:`drunkDriving`,tone:`good`})}]}),gu({id:`adult_burnout`,title:_(`Running on empty`),icon:`🔥`,scenes:[`work`,`home`],trigger:`random`,minAge:30,when:e=>e.needs.energy<35||e.needs.fun<30,text:()=>_(`You stare at your screen for twenty minutes without typing. Everything feels pointless and heavy.`),choices:[{label:_(`Push through, more coffee`),tone:`risky`,resolve:()=>({text:_(`You make the deadline and then sleep through your weekend. The tank is lower than before.`),needs:{energy:-15,fun:-10},attrs:{physical:-2},lesson:`burnout`,tone:`bad`})},{label:_(`Take a few days off`),tone:`safe`,resolve:()=>({text:_(`You sleep, walk, see friends. Coming back, you work better in half the hours.`),needs:{energy:25,fun:20,social:10},money:-200,lesson:`burnout`,tone:`good`})},{label:_(`Talk to someone about how you've been feeling`),tone:`safe`,gate:{eq:45},resolve:()=>({text:_(`A therapist helps you see the pattern. You set real boundaries at work.`),needs:{energy:15,fun:15},attrs:{eq:3},money:-150,lesson:`mentalHealth`,tone:`good`})}]}),gu({id:`adult_retirement`,title:_(`Future you`),icon:`🏖️`,scenes:[`work`,`home`],trigger:`random`,minAge:28,once:!0,text:()=>_(`HR emails: "Reminder: we match 401(k) contributions up to 5%. You're currently contributing 0%."`),choices:[{label:_(`Sign up for the full match`),tone:`safe`,resolve:e=>(e.s.holdings.index+=2e3,{text:_(`Free money from your employer, invested for decades. Your paycheck barely notices.`),money:-1e3,attrs:{intelligence:1},lesson:`retirement`,tone:`good`})},{label:_(`Later, money is tight`),tone:`risky`,resolve:()=>({text:_(`Later becomes next year, then the year after. Every year you wait costs future you more.`),lesson:`retirement`,tone:`bad`})}]})],vu=e=>e,yu=[vu({id:`party_drink_pressure`,title:_(`Another round?`),icon:`🍺`,scenes:[`party`],trigger:`random`,minAge:14,maxAge:20,weight:3,actorVibe:[`party`,`popular`],text:e=>_(`{actorName} pushes a red cup into your hand. "Come on, everyone's drinking. Don't be weird."`,{actorName:e.actorName}),choices:[{label:_(`Drink it`),tone:`risky`,resolve:()=>({text:_(`Warm and fizzy. The room gets louder and funnier, and a little less steady.`),impairment:20,needs:{fun:12,social:8},friendship:3,lesson:`alcohol`,tone:`neutral`})},{label:_(`"I'm good, I'm driving later."`),tone:`safe`,resolve:e=>e.check(`eq`,35)?{text:_(`{actorName} shrugs and moves on. Nobody actually cares as much as it felt like they would.`,{actorName:e.actorName}),attrs:{eq:2},lesson:`peerPressure`,tone:`good`}:{text:_(`{actorName} rolls their eyes and calls you boring. It stings for about five minutes.`,{actorName:e.actorName}),needs:{social:-6},friendship:-3,attrs:{eq:1},lesson:`peerPressure`,tone:`neutral`}},{label:_(`Hold the cup, fill it with soda`),tone:`neutral`,gate:{eq:40},resolve:e=>({text:_(`Cup in hand, nobody asks. You stay clear-headed and {actorName} never notices.`,{actorName:e.actorName}),needs:{social:6,fun:4},attrs:{eq:2},lesson:`peerPressure`,tone:`good`})}]}),vu({id:`party_vape`,title:_(`Just one hit`),icon:`💨`,scenes:[`party`,`park`,`school`],trigger:`random`,minAge:14,maxAge:19,weight:2,actorVibe:[`party`,`troubled`,`popular`],text:e=>_(`{actorName} holds out a mango-flavored vape. "It's basically just air. Try it."`,{actorName:e.actorName}),choices:[{label:_(`Take a hit`),tone:`risky`,resolve:e=>{let t=e.s.firedEventsEver.party_vape??0;return!e.s.flags.includes(`vapes`)&&(t>=3||e.bad(.2))?{text:_(`A head rush, then a weird calm. Lately you catch yourself wanting it before class, after class, before bed.`),addFlags:[`vapes`],attrs:{physical:-2},money:-20,needs:{fun:6},lesson:`vaping`,tone:`bad`}:{text:_(`You cough, your head spins, and everyone laughs. It tastes like candy and burns like it isn't.`),attrs:{physical:-1},needs:{fun:4,social:4},friendship:2,lesson:`vaping`,tone:`neutral`}}},{label:_(`"Nah, I'm good."`),tone:`safe`,resolve:e=>({text:_(`{actorName} shrugs and pockets it. Easy.`,{actorName:e.actorName}),attrs:{eq:1},lesson:`peerPressure`,tone:`good`})},{label:_(`Ask how much they spend on pods`),tone:`safe`,gate:{eq:45},resolve:e=>({text:_(`{actorName} does the math out loud and goes quiet. "...Like forty bucks a week?" They don't offer again.`,{actorName:e.actorName}),attrs:{eq:2,intelligence:1},friendship:2,lesson:`vaping`,tone:`good`})}]}),vu({id:`party_pill`,title:_(`Something to relax`),icon:`💊`,scenes:[`party`],trigger:`random`,minAge:15,maxAge:22,actorVibe:[`troubled`,`party`],text:e=>_(`{actorName} opens a palm with a small blue pill. "It's just to relax. My cousin gets them. Totally safe."`,{actorName:e.actorName}),choices:[{label:_(`Take it`),tone:`risky`,resolve:e=>e.bad(.12)?e.s.impairment>40&&e.bad(.05)?{text:_(`Your breathing slows until it stops. The pill was pressed with fentanyl, and the alcohol already in you made it worse.`),death:_(`Overdose on a counterfeit pill`),lesson:`fentanyl`,tone:`bad`}:{text:_(`Your lips go blue and the room disappears. A friend calls 911 and paramedics bring you back with naloxone. You wake up in the ER.`),attrs:{physical:-6,eq:2},needs:{energy:-30},impairment:20,leave:!0,lesson:`fentanyl`,tone:`bad`}:{text:_(`You feel floaty and slow for a few hours, then hollow. You have no idea what was actually in it.`),impairment:30,attrs:{physical:-2,intelligence:-1},lesson:`luck`,tone:`neutral`}},{label:_(`Say no`),tone:`safe`,resolve:e=>({text:_(`"I'm good." {actorName} shrugs. Pills that don't come from a pharmacy are a coin flip you don't need.`,{actorName:e.actorName}),attrs:{eq:1},lesson:`fentanyl`,tone:`good`})},{label:_(`Tell them pills like that are often fentanyl`),tone:`safe`,gate:{eq:45},resolve:e=>e.check(`eq`,50)?{text:_(`{actorName} goes pale and flushes the pill. "I didn't know." You might have just saved their life.`,{actorName:e.actorName}),attrs:{eq:3},friendship:6,lesson:`fentanyl`,tone:`good`}:{text:_(`{actorName} tells you to chill. At least you said it. Maybe it sticks later.`,{actorName:e.actorName}),attrs:{eq:2},friendship:-2,lesson:`fentanyl`,tone:`neutral`}}]}),vu({id:`party_drunk_driver`,title:_(`Ride home`),icon:`🚗`,scenes:[`party`,`pub`],trigger:`random`,minAge:15,weight:2,actorVibe:[`party`,`popular`,`sporty`],when:e=>e.clock>=1260||e.clock<240,text:e=>_(`{actorName} jingles their keys, slurring a little. "I'm totally fine. Get in, I'll drop you off."`,{actorName:e.actorName}),choices:[{label:_(`Get in the car`),tone:`risky`,resolve:e=>e.bad(.15)?e.bad(.04)?{text:_(`The car leaves the road at the curve. Nobody survives the crash.`),death:_(`Crash with an impaired driver`),lesson:`drunkDriving`,tone:`bad`}:{text:_(`Headlights, a curb, a crunch of metal. You wake up in the ER with a broken arm and a lot of explaining to do.`),attrs:{physical:-6},addFlags:[`injured`],needs:{energy:-25},money:-300,leave:!0,lesson:`drunkDriving`,tone:`bad`}:{text:_(`The car drifts over the line twice. You get home and sit shaking on your bed.`),leave:!0,lesson:`luck`,tone:`neutral`}},{label:_(`Call a parent for a ride`),tone:`safe`,resolve:()=>({text:_(`The call is awkward. The car ride home is quiet. Your parent hugs you a little too long at the door.`),needs:{social:-4},attrs:{eq:2},leave:!0,lesson:`drunkDriving`,tone:`good`})},{label:_(`Take their keys and get everyone a cab`),tone:`safe`,gate:{eq:50},resolve:e=>e.check(`eq`,45)?{text:_(`You palm the keys with a joke and order a ride. {actorName} thanks you the next morning, hungover and embarrassed.`,{actorName:e.actorName}),attrs:{eq:4},friendship:8,money:-15,leave:!0,lesson:`drunkDriving`,tone:`good`}:{text:_(`{actorName} snatches the keys back, annoyed, but you talk them into crashing on the couch instead.`,{actorName:e.actorName}),attrs:{eq:3},friendship:-2,lesson:`drunkDriving`,tone:`neutral`}}]}),vu({id:`party_upstairs`,title:_(`Something feels wrong`),icon:`🛑`,scenes:[`party`],trigger:`random`,minAge:14,maxAge:22,once:!0,actorVibe:[`kind`,`studious`,`popular`,`sporty`],text:e=>_(`{actorName} can barely stand. An older guest has an arm around them and is steering them toward the stairs. They're not really answering him.`,{actorName:e.actorName}),choices:[{label:_(`Not your business`),tone:`risky`,resolve:e=>({text:_(`You look away. On Monday {actorName} won't meet anyone's eyes, and you wonder about it for a long time.`,{actorName:e.actorName}),attrs:{eq:-3},friendship:-6,lesson:`consent`,tone:`bad`})},{label:_(`Interrupt: "Hey! I've been looking for you."`),tone:`safe`,resolve:e=>e.check(`eq`,40)?{text:_(`You step between them with a fake reason. The guy backs off. {actorName} leans on you, relieved.`,{actorName:e.actorName}),attrs:{eq:4},friendship:12,lesson:`consent`,tone:`good`}:{text:_(`He tells you to get lost. You don't move, and a couple of people turn to look. He leaves. {actorName} is safe.`,{actorName:e.actorName}),attrs:{eq:3},friendship:10,needs:{social:-4},lesson:`consent`,tone:`good`}},{label:_(`Get their friends and stay with them`),tone:`safe`,gate:{eq:45},resolve:e=>({text:_(`You round up {actorName}'s friends, get them water and stay until a ride shows up. Someone that drunk can't consent to anything.`,{actorName:e.actorName}),attrs:{eq:5},friendship:15,needs:{social:6},lesson:`consent`,tone:`good`})}]}),vu({id:`party_partner_pressure`,title:_(`Pressure`),icon:`🤝`,scenes:[`party`,`home`],trigger:`random`,minAge:15,maxAge:21,when:e=>e.npcs.some(e=>e.dating),actorVibe:[`party`,`popular`,`sporty`,`kind`,`troubled`,`studious`],text:e=>_(`In a quiet room, {actorName} pulls you close. "If you really liked me, you'd want to. Nobody has protection, but it'll be fine."`,{actorName:e.actorName}),choices:[{label:_(`"I'm not ready. That's a no."`),tone:`safe`,resolve:e=>e.check(`eq`,40)?{text:_(`{actorName} nods, a little embarrassed, and you go back downstairs together. Someone worth being with hears a no.`,{actorName:e.actorName}),attrs:{eq:3},romance:2,lesson:`consent`,tone:`good`}:{text:_(`{actorName} sulks the rest of the night. It hurts, but someone who guilt-trips you over a no is showing you who they are.`,{actorName:e.actorName}),attrs:{eq:2},romance:-8,needs:{social:-6},lesson:`consent`,tone:`neutral`}},{label:_(`Suggest slowing down and just talking`),tone:`safe`,gate:{eq:50},resolve:e=>({text:_(`You talk for an hour about what you both actually want. {actorName} admits they felt pressured by friends too.`,{actorName:e.actorName}),attrs:{eq:4},romance:8,needs:{social:10},lesson:`consent`,tone:`good`})},{label:_(`Go along with it`),tone:`risky`,resolve:e=>e.bad(.12)?{text:_(`Weeks later, two lines on a test. Everything you had planned for the next few years just changed.`),addFlags:[`teenParent`],attrs:{eq:1},needs:{fun:-20},lesson:`safeSex`,tone:`bad`}:e.bad(.1)?{text:_(`A few weeks later something is definitely wrong. The clinic visit is mortifying, and the diagnosis is yours to manage now.`),addFlags:[`sti`],attrs:{physical:-2},needs:{fun:-12},lesson:`safeSex`,tone:`bad`}:{text:_(`You go along with it. Afterward you feel strange, like you skipped a decision instead of making one.`),romance:4,needs:{fun:-4},lesson:`luck`,tone:`neutral`}}]}),vu({id:`party_blurry`,title:_(`Everything is blurry`),icon:`🌀`,scenes:[`party`,`pub`],trigger:`random`,weight:4,when:e=>e.impairment>50,text:()=>_(`The music is a wall of sound. Faces swim. Someone is chanting your name from the roof, and the pool glows below.`),choices:[{label:_(`Jump off the roof into the pool`),tone:`risky`,resolve:e=>e.bad(.35)?{text:_(`You clip the edge. The pain arrives a second after the cold water. Ambulance lights end the party.`),attrs:{physical:-6},addFlags:[`injured`],money:-400,leave:!0,lesson:`alcohol`,tone:`bad`}:{text:_(`You hit the water dead center and the crowd screams. Your heart is pounding way too hard.`),needs:{fun:15,social:8},lesson:`luck`,tone:`neutral`}},{label:_(`Post a story of you dancing on the table`),tone:`risky`,resolve:e=>e.bad(.5)?{text:_(`You wake up to 40 notifications. Your coach saw it. So did your grandma.`),attrs:{appearance:-2},needs:{social:-10},lesson:`digitalFootprint`,tone:`bad`}:{text:_(`You delete it the next morning before many people see. Probably.`),needs:{fun:5},lesson:`luck`,tone:`neutral`}},{label:_(`Find water and a quiet couch`),tone:`safe`,resolve:()=>({text:_(`You sit, sip water, and let the room slow down. The night ends boring. Boring is good.`),impairment:-15,needs:{energy:5},lesson:`alcohol`,tone:`good`})},{label:_(`Text a friend to take you home`),tone:`safe`,resolve:()=>({text:_(`Your friend shows up in ten minutes, no questions asked, and walks you to the door.`),impairment:-5,attrs:{eq:1},leave:!0,lesson:`drunkDriving`,tone:`good`})}]}),vu({id:`pub_spiked`,title:_(`Your drink tastes off`),icon:`🍸`,scenes:[`pub`,`party`],trigger:`action:leaveDrink`,minAge:14,weight:2,text:()=>_(`You come back from the dance floor and finish your drink. It tastes salty and the floor starts to tilt way faster than one drink should.`),choices:[{label:_(`Tell a friend right now that something is wrong`),tone:`safe`,resolve:e=>e.check(`eq`,35)?{text:_(`Your friend takes one look at you, grabs your coat and gets you into a cab with them. They stay with you all night.`),impairment:25,needs:{energy:-20},leave:!0,lesson:`spiking`,tone:`good`}:{text:_(`The words come out wrong, but your friend gets it. They tell the bartender and get you outside to safety.`),impairment:35,needs:{energy:-25},leave:!0,lesson:`spiking`,tone:`neutral`}},{label:_(`Tell the bartender or staff`),tone:`safe`,gate:{eq:40},resolve:()=>({text:_(`Staff sit you in the back, call a ride and check the cameras. You are safe, shaken and furious.`),impairment:25,needs:{energy:-20},leave:!0,lesson:`spiking`,tone:`good`})},{label:_(`Shake it off and keep dancing`),tone:`risky`,resolve:()=>({text:_(`The lights smear into streaks and the next hours are just missing.`),impairment:60,next:`pub_spiked_wake`,lesson:`spiking`,tone:`bad`})}]}),vu({id:`pub_spiked_wake`,title:_(`Missing hours`),icon:`🌫️`,scenes:[`pub`,`party`],trigger:`random`,weight:0,when:e=>e.impairment>50,text:()=>_(`You wake up at home, still dressed, with no idea how you got there. Your phone has twelve missed calls.`),choices:[{label:_(`Tell a parent and get checked by a doctor`),tone:`safe`,resolve:()=>({text:_(`It is the hardest conversation you have ever had. The doctor runs tests and a counselor helps you make sense of it. None of this was your fault.`),attrs:{eq:3},needs:{energy:-20,fun:-15},lesson:`spiking`,tone:`neutral`,leave:!0})},{label:_(`Call the friend who left with you`),tone:`safe`,resolve:()=>({text:_(`They found you outside and got you home. You owe them more than you can say.`),needs:{social:8,energy:-15},attrs:{eq:2},lesson:`spiking`,tone:`neutral`,leave:!0})},{label:_(`Pretend it never happened`),tone:`risky`,resolve:()=>({text:_(`You bury it. It surfaces anyway, at 3 a.m., for weeks.`),needs:{fun:-20,energy:-20},attrs:{eq:-2},lesson:`mentalHealth`,tone:`bad`,leave:!0})}]}),vu({id:`pub_stranger_drink`,title:_(`On the house`),icon:`🥃`,scenes:[`pub`],trigger:`random`,minAge:18,text:()=>_(`A charming stranger slides a drink across the bar. "Got you one. Already paid for it."`),choices:[{label:_(`Drink it`),tone:`risky`,resolve:e=>e.bad(.12)?{text:_(`Twenty minutes later your legs feel like rubber.`),impairment:30,lesson:`spiking`,tone:`bad`,next:`pub_spiked`}:{text:_(`It is just a drink. You chat for a bit and the stranger drifts off.`),impairment:18,needs:{fun:6,social:6},lesson:`luck`,tone:`neutral`}},{label:_(`"Thanks, but I'll order my own."`),tone:`safe`,resolve:()=>({text:_(`You order your own and watch the bartender pour it. The stranger loses interest fast.`),money:-8,needs:{social:4},lesson:`spiking`,tone:`good`})},{label:_(`Walk up to the bar with them so you see it poured`),tone:`safe`,gate:{eq:40},resolve:()=>({text:_(`You keep it friendly and keep your eyes on the glass. Fair trade, no risk.`),impairment:15,needs:{social:8},attrs:{eq:1},lesson:`spiking`,tone:`good`})}]}),vu({id:`pub_fake_id`,title:_(`The bouncer squints`),icon:`🪪`,scenes:[`pub`],trigger:`random`,minAge:16,maxAge:17,weight:3,text:()=>_(`The bouncer holds your fake ID up to the light, then looks at you for a long second.`),choices:[{label:_(`Argue that it's real`),tone:`risky`,resolve:e=>e.bad(.3)?{text:_(`He confiscates it and the police are called. A fake-ID charge is now on your record.`),addFlags:[`record`],money:-150,leave:!0,lesson:`theft`,tone:`bad`}:{text:_(`He tosses it in a bin and points at the door. You're out the $60 you paid for it.`),money:-60,leave:!0,lesson:`luck`,tone:`neutral`}},{label:_(`Apologize and leave`),tone:`safe`,resolve:()=>({text:_(`He keeps the ID but lets you walk. You head home early, embarrassed but clean.`),leave:!0,attrs:{eq:1},lesson:`theft`,tone:`neutral`})}]}),vu({id:`pub_fight`,title:_(`Tension at the bar`),icon:`👊`,scenes:[`pub`,`party`],trigger:`random`,minAge:16,actorVibe:[`sporty`,`party`,`troubled`],text:e=>_(`Someone shoves {actorName}. Voices rise. {actorName2} looks at you: "You got my back?"`,{actorName:e.actorName,actorName2:e.actorName}),choices:[{label:_(`Jump in`),tone:`risky`,resolve:e=>e.bad(.3)?{text:_(`A bottle breaks. Security, then police. You leave with stitches and a charge.`),attrs:{physical:-5},addFlags:[`injured`,`record`],money:-250,leave:!0,lesson:`peer`,tone:`bad`}:e.bad(.3)?{text:_(`A fist catches your eye. It swells shut by morning.`),attrs:{physical:-3,appearance:-2},friendship:4,leave:!0,lesson:`peer`,tone:`bad`}:{text:_(`Security breaks it up before anything lands. Your heart pounds for an hour.`),friendship:4,leave:!0,lesson:`luck`,tone:`neutral`}},{label:_(`Walk away`),tone:`safe`,resolve:()=>({text:_(`You step outside. Two minutes later the police roll up. You are glad to be on the sidewalk.`),attrs:{eq:1},friendship:-3,lesson:`peer`,tone:`good`})},{label:_(`Pull your friend out with a joke`),tone:`safe`,gate:{eq:45},resolve:e=>e.check(`eq`,45)?{text:_(`"He's not worth the bail money." {actorName} laughs despite themself and you both walk out.`,{actorName:e.actorName}),attrs:{eq:3},friendship:8,leave:!0,lesson:`peer`,tone:`good`}:{text:_(`{actorName} shakes you off, but you grab a bouncer who ends it fast. No one gets hurt.`,{actorName:e.actorName}),attrs:{eq:2},friendship:2,lesson:`peer`,tone:`neutral`}}]}),vu({id:`school_cheat`,title:_(`Wandering eyes`),icon:`📝`,scenes:[`school`],trigger:`action:takeTest`,minAge:13,maxAge:19,actorVibe:[`studious`],text:e=>_(`Halfway through the test you blank. {actorName}'s paper is right there, answers in neat handwriting.`,{actorName:e.actorName}),choices:[{label:_(`Copy a few answers`),tone:`risky`,resolve:e=>e.bad(.3)?(e.s.gpa=kl(e.s.gpa-.3,0,4),{text:_(`The teacher was watching the whole time. Zero on the test, a call home, and a note in your file.`),addFlags:[`cheated`],attrs:{eq:-1},needs:{fun:-15},lesson:`cheating`,tone:`bad`}):(e.s.gpa=kl(e.s.gpa+.05,0,4),{text:_(`You get a B. You also still don't understand the material that's on the final.`),attrs:{intelligence:-1},lesson:`luck`,tone:`neutral`})},{label:_(`Do your best on your own`),tone:`safe`,resolve:e=>e.check(`intelligence`,45)?{text:_(`You work it out from what you do remember. It is enough.`),attrs:{intelligence:2},lesson:`cheating`,tone:`good`}:{text:_(`You leave two blank. A lower grade, but it is honestly yours, and now you know what to study.`),attrs:{intelligence:1},lesson:`education`,tone:`neutral`}}]}),vu({id:`school_test`,title:_(`Test day`),icon:`✏️`,scenes:[`school`],trigger:`action:takeTest`,weight:3,text:()=>_(`The test lands face down on your desk. Pencils start scratching.`),choices:[{label:_(`Work carefully, check every answer`),tone:`safe`,resolve:e=>{let t=e.check(`intelligence`,45);return e.s.gpa=kl(e.s.gpa+(t?.12:-.08),0,4),t?{text:_(`You finish with five minutes to spare. When it comes back: an A-minus.`),attrs:{intelligence:2,eq:1},lesson:`education`,tone:`good`}:{text:_(`Half of it might as well be in another language. A D. Time to change how you study.`),needs:{fun:-10},lesson:`sleep`,tone:`bad`}}},{label:_(`Rush through it to be done`),tone:`risky`,resolve:e=>{let t=e.check(`intelligence`,60);return e.s.gpa=kl(e.s.gpa+(t?.04:-.12),0,4),t?{text:_(`You fly through and somehow pull a B. Careless mistakes cost you the A.`),lesson:`luck`,tone:`neutral`}:{text:_(`Careless errors everywhere. A low C that you didn't need to get.`),needs:{fun:-6},lesson:`education`,tone:`bad`}}}]}),vu({id:`school_bullying`,title:_(`At the lockers`),icon:`🚪`,scenes:[`school`],trigger:`action:locker`,minAge:13,maxAge:19,actorVibe:[`studious`,`kind`,`troubled`],text:e=>_(`A group has {actorName} pinned against a locker, knocking their books down and filming it.`,{actorName:e.actorName}),choices:[{label:_(`Keep walking`),tone:`neutral`,resolve:e=>({text:_(`You keep walking. The video gets passed around later. {actorName} eats lunch alone for weeks.`,{actorName:e.actorName}),attrs:{eq:-2},friendship:-5,lesson:`bullying`,tone:`bad`})},{label:_(`Go get a teacher`),tone:`safe`,resolve:e=>({text:_(`A teacher arrives in under a minute and the group scatters. {actorName} mouths "thank you."`,{actorName:e.actorName}),attrs:{eq:2},friendship:6,lesson:`bullying`,tone:`good`})},{label:_(`Step in and help them up`),tone:`safe`,gate:{eq:45},resolve:e=>e.check(`eq`,45)?{text:_(`"Come on, we're late." You help {actorName} gather their books. The group loses interest without an audience.`,{actorName:e.actorName}),attrs:{eq:4},friendship:12,lesson:`bullying`,tone:`good`}:{text:_(`They mock you too, but they leave. {actorName} isn't alone anymore, and that matters.`,{actorName:e.actorName}),attrs:{eq:3},friendship:10,needs:{social:-5},lesson:`bullying`,tone:`good`}},{label:_(`Laugh along`),tone:`risky`,resolve:e=>e.bad(.3)?{text:_(`You are in the video too. The principal sees it. Three-day suspension.`),addFlags:[`suspended`],attrs:{eq:-3},friendship:-15,lesson:`bullying`,tone:`bad`}:{text:_(`The group nods at you. {actorName} sees you laughing and never forgets it.`,{actorName:e.actorName}),attrs:{eq:-3},friendship:-15,needs:{social:4},lesson:`peer`,tone:`bad`}}]}),vu({id:`school_dealer`,title:_(`Behind the gym`),icon:`🌿`,scenes:[`school`,`park`],trigger:`random`,minAge:14,maxAge:19,actorVibe:[`troubled`],text:e=>_(`{actorName} waves you over behind the gym. "Need something for finals? Focus pills, edibles, whatever. Friend price."`,{actorName:e.actorName}),choices:[{label:_(`Buy some "focus pills"`),tone:`risky`,resolve:e=>e.bad(.15)?{text:_(`Your heart races for hours and you can't sleep. Two weeks later you are buying more just to feel normal.`),addFlags:[`addicted`],money:-40,attrs:{physical:-3},needs:{energy:-20},lesson:`addiction`,tone:`bad`}:e.bad(.15)?{text:_(`A teacher sees the hand-off. Suspension, a search of your locker, a talk with the police.`),addFlags:[`suspended`,`record`],money:-40,lesson:`theft`,tone:`bad`}:{text:_(`You cram all night, jittery and wired, and crash hard the next day. Who knows what was in them.`),money:-40,needs:{energy:-20},lesson:`fentanyl`,tone:`neutral`}},{label:_(`Walk away`),tone:`safe`,resolve:()=>({text:_(`You keep walking. Finals will be hard either way, and at least this way your brain is your own.`),attrs:{eq:1},lesson:`peerPressure`,tone:`good`})}]}),vu({id:`school_friend_crisis`,title:_(`A heavy conversation`),icon:`🫂`,scenes:[`school`,`park`,`home`],trigger:`random`,minAge:13,once:!0,actorVibe:[`kind`,`troubled`,`studious`],text:e=>_(`{actorName} has been quiet for weeks. Today they say, barely audible: "Sometimes I don't see the point of anything anymore."`,{actorName:e.actorName}),choices:[{label:_(`"Cheer up, it's not that bad!"`),tone:`neutral`,resolve:e=>({text:_(`{actorName} forces a smile and changes the subject. They don't bring it up again.`,{actorName:e.actorName}),friendship:-3,lesson:`listening`,tone:`bad`})},{label:_(`Listen, and ask how long they've felt this way`),tone:`safe`,gate:{eq:40},resolve:e=>({text:_(`You just listen. {actorName} talks for a long time and then exhales like they've been holding it for months.`,{actorName:e.actorName}),attrs:{eq:4},friendship:12,lesson:`listening`,tone:`good`})},{label:_(`Offer to go with them to the counselor, and share 988`),tone:`safe`,gate:{eq:50},resolve:e=>e.check(`eq`,45)?{text:_(`You walk with {actorName} to the counselor's office. They save 988 in their phone. Getting help is not a weakness.`,{actorName:e.actorName}),attrs:{eq:5},friendship:18,lesson:`mentalHealth`,tone:`good`}:{text:_(`{actorName} isn't ready today, but they take the number. You tell a trusted adult you're worried, and check in again tomorrow.`,{actorName:e.actorName}),attrs:{eq:4},friendship:10,lesson:`mentalHealth`,tone:`good`}},{label:_(`Promise to keep it secret`),tone:`risky`,resolve:e=>({text:_(`{actorName} thanks you, but carrying this alone scares you. Some secrets are too heavy to keep. Telling a trusted adult is the right call.`,{actorName:e.actorName}),friendship:4,needs:{fun:-10},lesson:`mentalHealth`,tone:`neutral`})}]}),vu({id:`school_skip`,title:_(`Ditch with us?`),icon:`🏃`,scenes:[`school`],trigger:`action:goofOff`,minAge:13,maxAge:19,actorVibe:[`party`,`popular`,`troubled`],text:e=>_(`{actorName} jerks a thumb at the exit. "We're skipping fourth period. Mall. You in?"`,{actorName:e.actorName}),choices:[{label:_(`Skip`),tone:`risky`,resolve:e=>(e.s.gpa=kl(e.s.gpa-.05,0,4),e.bad(.3)?{text:_(`The attendance office calls home before you even reach the mall. Detention and a grounded weekend.`),needs:{fun:-10},friendship:4,leave:!0,lesson:`education`,tone:`bad`}:{text:_(`A fun afternoon of nothing. You miss a quiz you'll have to make up.`),needs:{fun:15,social:10},friendship:5,leave:!0,lesson:`luck`,tone:`neutral`})},{label:_(`"Can't, test next week."`),tone:`safe`,resolve:()=>({text:_(`They leave without you. Class is boring but you pick up exactly what's on the test.`),attrs:{intelligence:1},lesson:`education`,tone:`good`})},{label:_(`Suggest hanging out after school instead`),tone:`safe`,gate:{eq:40},resolve:e=>({text:_(`{actorName} shrugs: "Fine, nerd. After school." You get both.`,{actorName:e.actorName}),attrs:{eq:2},friendship:3,lesson:`peerPressure`,tone:`good`})}]}),vu({id:`home_sexting`,title:_(`Send a pic?`),icon:`📸`,scenes:[`home`],trigger:`action:scroll`,minAge:13,maxAge:19,actorVibe:[`popular`,`party`,`sporty`,`troubled`,`kind`,`studious`],text:e=>_(`A message from {actorName}: "send me something 😏 just for me, I promise I'll delete it"`,{actorName:e.actorName}),choices:[{label:_(`Send a photo`),tone:`risky`,resolve:e=>e.bad(.35)?{text:_(`Two weeks later the photo is in a group chat with half the school. It isn't yours anymore.`),addFlags:[`leakedPhoto`],attrs:{appearance:-2,eq:-1},needs:{social:-25,fun:-20},romance:-20,lesson:`digitalFootprint`,tone:`bad`}:{text:_(`Nothing happens, as far as you know. You have no way to check where it went.`),romance:4,lesson:`luck`,tone:`neutral`}},{label:_(`"Not happening." Block if they push.`),tone:`safe`,resolve:e=>({text:_(`{actorName} sends a sulky emoji, then nothing. Anyone who pressures you for a photo isn't safe to send one to.`,{actorName:e.actorName}),attrs:{eq:1},romance:-2,lesson:`digitalFootprint`,tone:`good`})},{label:_(`Send a meme of a potato instead`),tone:`safe`,gate:{eq:40},resolve:e=>({text:_(`{actorName} replies "lol ok fair." The moment passes without anyone getting hurt.`,{actorName:e.actorName}),attrs:{eq:2},romance:3,needs:{fun:4},lesson:`digitalFootprint`,tone:`good`})}]}),vu({id:`home_doomscroll`,title:_(`Everyone else's life`),icon:`📱`,scenes:[`home`],trigger:`action:scroll`,weight:2,text:()=>_(`Beach trips, new cars, perfect skin, perfect friends. It's 1 a.m. and you feel worse every swipe.`),choices:[{label:_(`Keep scrolling`),tone:`risky`,resolve:()=>({text:_(`Two more hours vanish. You go to bed tired and feeling like you're losing a race nobody told you about.`),needs:{energy:-15,fun:-8},attrs:{appearance:-1},addFlags:[`skippedSleep`],lesson:`socialMedia`,tone:`bad`})},{label:_(`Put the phone in another room`),tone:`safe`,resolve:()=>({text:_(`The urge to check lasts about four minutes. Then you sleep better than you have in weeks.`),needs:{energy:10},attrs:{eq:1},lesson:`sleep`,tone:`good`})},{label:_(`Mute the accounts that make you feel bad`),tone:`safe`,gate:{intelligence:40},resolve:()=>({text:_(`Thirty mutes later, your feed is friends, dogs and a guy who restores old furniture. Much better.`),needs:{fun:6},attrs:{eq:2},lesson:`socialMedia`,tone:`good`})}]}),vu({id:`home_crypto_ad`,title:_(`Get rich quick`),icon:`🎰`,scenes:[`home`],trigger:`action:scroll`,minAge:14,text:()=>_(`A slick ad: "Teens are making $500/day with this betting app! Free $20 bonus, deposit now!"`),choices:[{label:_(`Deposit $50`),tone:`risky`,resolve:e=>e.r()<.3?{text:_(`You win $80 on your first bet. It feels amazing. That feeling is exactly how they hook you.`),money:30,needs:{fun:10},lesson:`gambling`,tone:`neutral`}:{text:_(`The bonus has a catch and the $50 is gone by midnight. You almost deposit more to win it back.`),money:-50,needs:{fun:-8},lesson:`gambling`,tone:`bad`}},{label:_(`Scroll past`),tone:`safe`,resolve:()=>({text:_(`Another ad. Another skip. The house always wins.`),lesson:`gambling`,tone:`good`})},{label:_(`Look up the app's reviews first`),tone:`safe`,gate:{intelligence:40},resolve:()=>({text:_(`Hundreds of reviews from people who couldn't withdraw. You report the ad.`),attrs:{intelligence:1},lesson:`scam`,tone:`good`})}]}),vu({id:`home_scam_dm`,title:_(`You've been selected!`),icon:`🎣`,scenes:[`home`],trigger:`action:scroll`,text:()=>_(`A DM from a verified-looking account: "Congrats! You won a gaming PC. Just pay $30 shipping and confirm your login to claim."`),choices:[{label:_(`Pay and log in`),tone:`risky`,resolve:()=>({text:_(`No PC. Your account starts spamming the same scam to all your friends. The $30 is gone.`),money:-30,needs:{social:-10},lesson:`scam`,tone:`bad`})},{label:_(`Ignore it`),tone:`safe`,resolve:()=>({text:_(`You didn't enter any contest. Delete.`),lesson:`scam`,tone:`good`})},{label:_(`Report it and warn your friends`),tone:`safe`,gate:{eq:35},resolve:()=>({text:_(`Your warning saves two friends who got the same message.`),attrs:{eq:1},needs:{social:4},lesson:`scam`,tone:`good`})}]}),vu({id:`mall_shoplift`,title:_(`Dare you`),icon:`🚨`,scenes:[`mall`],trigger:`action:browse`,minAge:13,maxAge:19,actorVibe:[`party`,`troubled`,`popular`],text:e=>_(`{actorName} grins and nods at a rack of sunglasses. "Bet you won't just walk out with a pair."`,{actorName:e.actorName}),choices:[{label:_(`Pocket them`),tone:`risky`,resolve:e=>e.bad(.35)?{text:_(`Loss prevention stops you at the door. Police, a parent pick-up and a theft charge, for a $20 item.`),addFlags:[`record`],money:-100,needs:{fun:-15},leave:!0,lesson:`theft`,tone:`bad`}:{text:_(`You walk out, heart hammering. {actorName} cheers. The glasses look cheap in the car.`,{actorName:e.actorName}),friendship:4,needs:{fun:6},lesson:`luck`,tone:`neutral`}},{label:_(`Laugh it off and keep browsing`),tone:`safe`,resolve:e=>({text:_(`"Not worth it." {actorName} calls you lame, then forgets about it five minutes later.`,{actorName:e.actorName}),attrs:{eq:1},lesson:`peerPressure`,tone:`good`})}]}),vu({id:`mall_impulse`,title:_(`Limited drop`),icon:`🛍️`,scenes:[`mall`],trigger:`action:browse`,weight:2,text:()=>_(`Sneakers you've never heard of are "selling out today only" for $140. A line is forming.`),choices:[{label:_(`Buy them`),tone:`risky`,resolve:e=>e.s.money>=140?{text:_(`Fun for a day. By next week they're just shoes, and that money is gone.`),money:-140,attrs:{appearance:1},needs:{fun:10},lesson:`impulse`,tone:`neutral`}:{text:_(`Your card declines in front of the whole line. Mortifying, but it saved you $140.`),needs:{social:-6},lesson:`impulse`,tone:`neutral`}},{label:_(`Sleep on it`),tone:`safe`,resolve:()=>({text:_(`By tomorrow you don't even want them. $140 still in your pocket.`),attrs:{intelligence:1},lesson:`impulse`,tone:`good`})}]}),vu({id:`mall_credit_card`,title:_(`Free T-shirt with sign-up`),icon:`💳`,scenes:[`mall`],trigger:`random`,minAge:18,when:e=>!e.flags.includes(`creditCard`),text:()=>_(`A booth offers a free hoodie and a $1,500 credit card. "Takes thirty seconds, builds your credit!"`),choices:[{label:_(`Sign up and treat yourself`),tone:`risky`,resolve:e=>(e.s.holdings.debt+=600,{text:_(`New phone case, new jacket, dinner out. $600 on the card at 27% interest. The minimum payment looks so small.`),addFlags:[`creditCard`],attrs:{appearance:1},needs:{fun:12},lesson:`debt`,tone:`bad`})},{label:_(`Sign up, use it only for gas, pay in full monthly`),tone:`safe`,gate:{intelligence:45},resolve:()=>({text:_(`Autopay set to the full balance. Your credit score quietly climbs and you never pay a cent of interest.`),addFlags:[`creditCard`],attrs:{intelligence:2},lesson:`debt`,tone:`good`})},{label:_(`Take a pamphlet, decline the card`),tone:`safe`,resolve:()=>({text:_(`No hoodie, no debt. You read the fine print at home: 27% APR. Yikes.`),attrs:{intelligence:1},lesson:`debt`,tone:`good`})}]}),vu({id:`work_rude_customer`,title:_(`The customer is always...`),icon:`😤`,scenes:[`work`],trigger:`action:shift`,weight:2,text:()=>_(`A customer slams their coffee down. "This is WRONG. Are you stupid? Get me your manager."`),choices:[{label:_(`Snap back`),tone:`risky`,resolve:e=>e.bad(.4)?{text:_(`Your manager hears the whole thing. You're sent home without pay for the rest of the shift.`),money:-40,attrs:{eq:-2},leave:!0,lesson:`work`,tone:`bad`}:{text:_(`It feels great for a second. Your manager gives you a long look.`),attrs:{eq:-1},lesson:`work`,tone:`neutral`}},{label:_(`Apologize and remake it`),tone:`safe`,resolve:()=>({text:_(`You remake it with a calm smile. They leave grumbling but don't complain.`),attrs:{eq:2},lesson:`work`,tone:`good`})},{label:_(`Stay calm, acknowledge their frustration, fix it fast`),tone:`safe`,gate:{eq:45},resolve:e=>e.check(`eq`,50)?{text:_(`"That's frustrating, let me fix it right now." They soften and leave a $5 tip. Your manager noticed.`),money:5,attrs:{eq:3},lesson:`work`,tone:`good`}:{text:_(`They stay rude, but you stay steady. Your manager thanks you afterward.`),attrs:{eq:3},lesson:`work`,tone:`good`}}]}),vu({id:`work_stay_late`,title:_(`Can you stay late?`),icon:`⏰`,scenes:[`work`],trigger:`action:shift`,text:()=>_(`Your boss catches you clocking out. "Someone called in sick. Can you stay three more hours?" You have a test tomorrow.`),choices:[{label:_(`Stay`),tone:`neutral`,resolve:()=>({text:_(`Extra cash and your boss owes you one. You'll study on four hours of sleep.`),money:45,needs:{energy:-20},addFlags:[`skippedSleep`],lesson:`sleep`,tone:`neutral`})},{label:_(`Explain you have a test and offer to cover this weekend instead`),tone:`safe`,gate:{eq:35},resolve:()=>({text:_(`Your boss respects the counter-offer. Weekend shift it is.`),attrs:{eq:2},lesson:`negotiation`,tone:`good`})},{label:_(`Just say no`),tone:`safe`,resolve:e=>e.check(`eq`,35)?{text:_(`"No worries, I'll find someone." Your evening is yours.`),lesson:`burnout`,tone:`good`}:{text:_(`Your boss sighs loudly. You go home anyway. Boundaries feel awkward at first.`),attrs:{eq:1},lesson:`burnout`,tone:`neutral`}}]}),vu({id:`work_ask_raise`,title:_(`The raise talk`),icon:`💰`,scenes:[`work`],trigger:`action:askRaise`,weight:5,text:()=>_(`Your manager leans back. "So, you wanted to talk?"`),choices:[{label:_(`Lay out what you've done: on time, trained new hires, covered shifts`),tone:`safe`,resolve:e=>e.check(`eq`,45)?(au(e.s,.1),{text:_(`"Honestly, you're right." A 10% raise starting next paycheck, plus a little back pay.`),money:60,attrs:{eq:2},lesson:`negotiation`,tone:`good`}):{text:_(`"Not yet, but keep this up and we'll revisit in three months." Now you know exactly what to work on.`),attrs:{eq:2},lesson:`negotiation`,tone:`neutral`}},{label:_(`Say you'll quit if you don't get one`),tone:`risky`,resolve:e=>e.bad(.5)?{text:_(`"Then I guess this is your two weeks' notice." Oops.`),needs:{fun:-15},attrs:{eq:-1},leave:!0,lesson:`negotiation`,tone:`bad`}:(au(e.s,.05),{text:_(`They cave, grudgingly, with a small raise. You lost a lot of goodwill getting it.`),lesson:`luck`,tone:`neutral`})},{label:_(`Chicken out and ask about the schedule instead`),tone:`neutral`,resolve:()=>({text:_(`You leave with next week's schedule and the same pay. You don't get what you don't ask for.`),lesson:`negotiation`,tone:`neutral`})}]}),vu({id:`gym_steroids`,title:_(`Faster gains`),icon:`💉`,scenes:[`gym`],trigger:`random`,minAge:14,actorVibe:[`sporty`,`troubled`],text:e=>_(`{actorName} flexes in the mirror. "You want to get big fast? I've got stuff that's not exactly legal. Way better than protein."`,{actorName:e.actorName}),choices:[{label:_(`Try it`),tone:`risky`,resolve:e=>e.bad(.35)?{text:_(`Gains at first, then acne, mood swings and a racing heart. Your doctor is alarmed by your bloodwork.`),attrs:{physical:-4,appearance:-3,eq:-2},money:-80,lesson:`gymSafety`,tone:`bad`}:{text:_(`Your arms grow and your temper shortens. You have no idea what you're putting in your body.`),attrs:{physical:2,eq:-2},money:-80,lesson:`luck`,tone:`neutral`}},{label:_(`Stick with food, sleep and training`),tone:`safe`,resolve:()=>({text:_(`Slower gains, but they're yours and they last.`),attrs:{physical:1},lesson:`gymSafety`,tone:`good`})},{label:_(`Ask the trainer about it`),tone:`safe`,gate:{intelligence:40},resolve:()=>({text:_(`The trainer explains what steroids do to a growing body and builds you a real program.`),attrs:{physical:2,intelligence:1},lesson:`gymSafety`,tone:`good`})}]}),vu({id:`park_modeling`,title:_(`You could be a model`),icon:`📷`,scenes:[`park`,`mall`],trigger:`random`,minAge:13,maxAge:20,once:!0,text:()=>_(`An older stranger approaches with a business card. "You have the look. I'm scouting. Come to my studio tonight, just you, and bring $200 for headshots."`),choices:[{label:_(`Go to the "studio"`),tone:`risky`,resolve:e=>e.bad(.5)?{text:_(`The address is an empty apartment and he won't stop insisting you stay. You get out, shaking, and call home.`),money:-200,needs:{fun:-20,social:-10},leave:!0,lesson:`scam`,tone:`bad`}:{text:_(`He takes the $200 and some blurry photos. The "agency" stops answering by the next week.`),money:-200,lesson:`scam`,tone:`bad`}},{label:_(`Say no and walk to where people are`),tone:`safe`,resolve:()=>({text:_(`Real agencies don't charge you up front or ask you to come alone. You tell a parent about it.`),attrs:{eq:1},lesson:`scam`,tone:`good`})},{label:_(`Look up the "agency" on your phone right there`),tone:`safe`,gate:{intelligence:40},resolve:()=>({text:_(`No website, no reviews, a scam warning on a forum. When you look up, he's already walking away.`),attrs:{intelligence:1,eq:1},lesson:`scam`,tone:`good`})}]}),vu({id:`park_bench_talk`,title:_(`Advice from a stranger`),icon:`🪑`,scenes:[`park`],trigger:`action:sitBench`,actorVibe:[`mentor`],text:e=>_(`{actorName}, an older regular, sits next to you. "Want some advice I wish I'd heard at your age?"`,{actorName:e.actorName}),choices:[{label:_(`Sure, listen`),tone:`safe`,resolve:e=>({text:_(`"Start saving something, anything, now. And pick friends who make you better." {actorName} smiles and feeds the ducks.`,{actorName:e.actorName}),attrs:{intelligence:1,eq:1},friendship:5,lesson:`compound`,tone:`good`})},{label:_(`Put your earbuds in`),tone:`neutral`,resolve:()=>({text:_(`You zone out to music. A nice, empty twenty minutes.`),needs:{fun:4},lesson:`listening`,tone:`neutral`})}]}),..._u];Object.fromEntries(yu.map(e=>[e.id,e]));var bu=[{id:`graduation`,title:_(`Graduation day`),icon:`🎓`,scenes:[`home`,`school`,`library`,`gym`,`park`,`mall`,`work`,`party`,`pub`],trigger:`random`,weight:0,once:!0,text:({s:e})=>_(`You walk across the stage with a {toFixed} GPA. Caps fly. Now what? Your grades and record decide which doors are open.`,{toFixed:e.gpa.toFixed(1)}),choices:[{label:_(`Go to college (scholarship)`),tone:`safe`,gate:{intelligence:62},resolve:({s:e})=>(e.education=`college`,Jl(e,_(`Started college on a scholarship.`),`good`),{text:_(`Your hard work paid off: a scholarship covers most of tuition.`),tone:`good`,lesson:`education`,attrs:{intelligence:3}})},{label:_(`Go to college (student loans, $40k)`),tone:`neutral`,gate:{intelligence:45},resolve:({s:e})=>(e.education=`college`,e.holdings.debt+=4e4,Jl(e,_(`Started college with $40k in loans.`),`neutral`),{text:_(`You’re in! The loan paperwork is long. That debt will grow if you ignore it.`),tone:`neutral`,lesson:`education`,attrs:{intelligence:2}})},{label:_(`Trade school (electrician)`),tone:`safe`,resolve:({s:e})=>(e.education=`trade`,e.holdings.debt+=8e3,Jl(e,_(`Enrolled in trade school.`),`good`),{text:_(`Hands-on training, small loans, and a skill that’s always in demand.`),tone:`good`,lesson:`education`,attrs:{physical:1,intelligence:1}})},{label:_(`Start working full-time now`),tone:`neutral`,resolve:({s:e})=>{e.education=`highschool`;let t=Zl(e);return e.job=t.id,Jl(e,_(`Started working as a {title}.`,{title:t.title}),`neutral`),{text:_("You start as a {title} at ${toLocaleString} a year. Money now; fewer doors later.",{title:t.title,toLocaleString:e.salary.toLocaleString()}),tone:`neutral`,lesson:`work`,money:500}}}]}],xu=[...yu,...bu],Su=Object.fromEntries(xu.map(e=>[e.id,e]));function Cu(e,t){return{s:e,r:()=>Ul(e),check:(t,n)=>Ul(e)<Ll(e,t,n),bad:t=>Ul(e)<Rl(e,t),actor:t,actorName:t?.name??_(`Someone`)}}function wu(e,t,n,r){if(t.trigger!==r||!t.scenes.includes(n))return!1;let i=e.player.age;return!(t.minAge!==void 0&&i<t.minAge||t.maxAge!==void 0&&i>t.maxAge||t.once&&e.firedEventsEver[t.id]||e.sceneEventsFired.includes(t.id)||t.when&&!t.when(e))}function Tu(e,t,n){if(!t.actorVibe)return;let r=n.filter(e=>t.actorVibe.includes(e.vibe)),i=r.length?r:e.npcs.filter(e=>t.actorVibe.includes(e.vibe));return i.length?i[Math.floor(Ul(e)*i.length)]:void 0}function Eu(e,t,n){return e.sceneEventsFired.push(t.id),e.firedEventsEver[t.id]=(e.firedEventsEver[t.id]??0)+1,{event:t,ctx:Cu(e,Tu(e,t,n)),choices:t.choices.filter(t=>!t.gate||Object.entries(t.gate).every(([t,n])=>e.player.attrs[t]>=(n??0)))}}function Du(e,t,n,r){let i=xu.filter(r=>(r.weight??1)>0&&wu(e,r,t,n));if(!i.length)return null;let a=i.reduce((e,t)=>e+(t.weight??1),0),o=Ul(e)*a;for(let t of i)if(o-=t.weight??1,o<=0)return Eu(e,t,r);return Eu(e,i[i.length-1],r)}function Ou(e,t,n,r){let i=t===`party`||t===`pub`?2.6:t===`home`?.8:1.5;return e.sceneEventsFired.length>=3||Ul(e)>i/180*r?null:Du(e,t,`random`,n)}function ku(e,t,n,r){return Ul(e)>.7?null:Du(e,t,`action:${n}`,r)}function Au(e,t,n){let r=Su[t];return r?Eu(e,r,n):null}function ju(e,t,n){let r=[],i=e=>e>0?`+${Math.round(e*10)/10}`:`${Math.round(e*10)/10}`;if(n.attrs){let t={...e.player.attrs};Pl(e,n.attrs);for(let a of Object.keys(n.attrs)){let n=e.player.attrs[a]-t[a];Math.abs(n)>=.05&&r.push({text:`${Mu[a]??a} ${i(n)}`,bad:n<0})}}n.needs&&Il(e,n.needs),n.money&&(n.money<0&&e.money<-n.money?(e.holdings.debt+=-n.money-e.money,e.money=0):e.money+=n.money,r.push({text:`$${i(n.money)}`,bad:n.money<0})),n.impairment&&(e.impairment=kl(e.impairment+n.impairment),e.peakImpairment=Math.max(e.peakImpairment,e.impairment),r.push({text:`${_(`Impairment`)} ${i(n.impairment)}`,bad:n.impairment>0}));for(let t of n.addFlags??[])e.flags.includes(t)||e.flags.push(t);n.removeFlags&&(e.flags=e.flags.filter(e=>!n.removeFlags.includes(e)));let a=t.ctx.actor;a&&n.friendship&&(a.friendship=kl(a.friendship+n.friendship,-100,100),r.push({text:`${a.name} ${n.friendship>0?`♥`:`💔`} ${i(n.friendship)}`,bad:n.friendship<0})),a&&n.romance&&(a.romance=kl(a.romance+n.romance));let o=Yl(e,n.lesson)?n.lesson:void 0;return Jl(e,`${t.event.icon} ${t.event.title}: ${n.text}`,n.tone??`neutral`),n.next&&e.queuedEvents.unshift(n.next),n.death&&ou(e,n.death),{outcome:n,newLesson:o,deltas:r}}var Mu={physical:_(`Physical`),appearance:_(`Appearance`),intelligence:_(`Intelligence`),eq:_(`EQ`)},Nu=`lifesim.save.v1`;function Pu(e){try{localStorage.setItem(Nu,JSON.stringify(e))}catch{}}function Fu(){try{let e=localStorage.getItem(Nu);if(!e)return null;let t=JSON.parse(e);return t.version!==1||!t.alive?null:(t.dailyGoals??=[],t.lifeGoalsDone??=[],t.stars??=0,t.peakImpairment??=0,t.midScene??=!1,t)}catch{return null}}var Iu=e=>({home:_(`home`),school:_(`school`),library:_(`the library`),gym:_(`the gym`),park:_(`the park`),mall:_(`the mall`),work:_(`the café`),party:_(`the party`),pub:_(`the bar`)})[e],Lu=e=>({physical:_(`Physical`),appearance:_(`Appearance`),intelligence:_(`Intelligence`),eq:_(`EQ`)})[e],Ru=e=>({studious:_(`studious`),sporty:_(`sporty`),party:_(`party-lover`),kind:_(`kind`),popular:_(`popular`),troubled:_(`troubled`),mentor:_(`mentor`)})[e],zu=e=>({morning:_(`Morning`),afternoon:_(`Afternoon`),evening:_(`Evening`),night:_(`Night`)})[e],Bu=e=>({none:_(`High school`),highschool:_(`High school diploma`),trade:_(`Trade school`),college:_(`College`)})[e],Vu=e=>({short:_(`Short`),long:_(`Long`),bun:_(`Bun`),curly:_(`Curly`),buzz:_(`Buzz`)})[e],Hu=(e,t)=>e.player.age<18==t.age<18&&t.vibe!==`mentor`,Uu=[{id:`talk`,label:_(`Chat`),icon:`💬`,minutes:15},{id:`joke`,label:_(`Tell a joke`),icon:`😂`,minutes:10},{id:`compliment`,label:_(`Compliment`),icon:`🌟`,minutes:5},{id:`deepTalk`,label:_(`Ask how they’re really doing`),icon:`👂`,minutes:25,gateEq:45},{id:`invite`,label:_(`Invite to hang out`),icon:`📅`,minutes:5,ok:(e,t)=>t.friendship>=20&&t.vibe!==`mentor`},{id:`advice`,label:_(`Ask for advice`),icon:`🧭`,minutes:15,ok:(e,t)=>t.vibe===`mentor`},{id:`flirt`,label:_(`Flirt`),icon:`😉`,minutes:10,ok:(e,t)=>t.gender!==e.player.gender&&Hu(e,t)&&t.friendship>=15},{id:`askOut`,label:_(`Ask on a date`),icon:`💐`,minutes:10,ok:(e,t)=>t.gender!==e.player.gender&&Hu(e,t)&&t.romance>=40&&!t.dating},{id:`insult`,label:_(`Make fun of them`),icon:`😈`,minutes:5}];function Wu(e,t){return Uu.filter(n=>(n.gateEq===void 0||e.player.attrs.eq>=n.gateEq)&&(!n.ok||n.ok(e,t)))}function Gu(e,t,n){let r=(e.player.attrs.eq*.6+t.attrs.eq*.2+e.needs.social*.2-e.impairment*.4-n)/40+.55;return Ul(e)<kl(r,.08,.95)}function Ku(e,t,n){let r=t.friendship===0&&!t.metToday;t.metToday=!0;let i=n=>t.friendship=kl(t.friendship+n*(1+e.player.attrs.eq/100),-100,100);Il(e,{social:12,fun:3});let a=(t,n,r)=>(r&&Yl(e,r),{text:t,good:n,lesson:r});switch(n){case`talk`:return Gu(e,t,10)?(i(r?8:5),Pl(e,{eq:.4}),a(_(r?`You and {name} hit it off.`:`Nice chat with {name}.`,{name:t.name}),!0)):(i(1),a(_(`{name} seems distracted.`,{name:t.name}),!1));case`joke`:return Gu(e,t,25)?(i(7),Il(e,{fun:8}),a(_(`{name} cracks up!`,{name:t.name}),!0)):(i(-3),a(_(`The joke falls flat. Awkward.`),!1));case`compliment`:return Gu(e,t,15)?(i(5),t.romance=kl(t.romance+3),a(_(`{name} smiles. "Thanks, that made my day."`,{name:t.name}),!0,`kindness`)):(i(1),a(_(`{name} shrugs it off.`,{name:t.name}),!1));case`deepTalk`:return i(12),Pl(e,{eq:1.2}),t.vibe===`troubled`?a(_(`{name} opens up about things at home. Just listening means a lot.`,{name:t.name}),!0,`listening`):a(_(`{name} opens up. You understand each other better now.`,{name:t.name}),!0,`listening`);case`invite`:{let n=t.vibe===`sporty`?`gym`:t.vibe===`studious`?`library`:t.vibe===`party`||t.vibe===`troubled`?`party`:t.vibe===`popular`?`mall`:`park`;return e.invitations.push({npc:t.id,scene:n}),i(3),a(_(`{name} is in! Look for the invite in your plans — parties only happen on weekend nights.`,{name:t.name}),!0,t.vibe===`troubled`||t.vibe===`party`?`peer`:void 0)}case`advice`:return i(4),Pl(e,{eq:.5,intelligence:.3}),a(qu(e),!0);case`flirt`:{let n=(Vl(e.player)-Vl(t)*.6+e.player.attrs.eq*.3)/100+.35;return Ul(e)<kl(n,.1,.9)?(t.romance=kl(t.romance+12),i(3),a(_(`{name} blushes and flirts back.`,{name:t.name}),!0)):(t.romance=kl(t.romance-4),a(_(`{name} isn’t feeling it. That’s okay — respect it.`,{name:t.name}),!1,`consent`))}case`askOut`:return Ul(e)<t.romance/100+e.player.attrs.eq/300?(t.dating=!0,t.romance=kl(t.romance+15),Jl(e,_(`Started dating {name}.`,{name:t.name}),`good`),a(_(`{name} says yes! You’re officially dating.`,{name:t.name}),!0)):(t.romance=kl(t.romance-10),a(_(`{name} says they just want to be friends. Rejection stings, but you handled it well.`,{name:t.name}),!1,`consent`));case`insult`:return i(-20),Pl(e,{eq:-1.5}),a(_(`{name} looks hurt. A few people saw that.`,{name:t.name}),!1,`bullying`)}return a(`…`,!1)}function qu(e){let t=e.player.attrs,n=e.npcs.filter(e=>e.friendship>=30),r=n.filter(e=>e.vibe===`party`||e.vibe===`troubled`);return e.sleepDebt>=2?_(`“You look wiped. Sleep is when your brain files away what you learned. Protect it.”`):e.flags.includes(`vapes`)||e.flags.includes(`addicted`)?_(`“I’ve seen that habit eat people’s money and lungs. The school counselor can help you quit — no judgment.”`):r.length>=2&&r.length>=n.length/2?_(`“Look at who you spend time with. In five years you’ll be a lot like them. Is that who you want to be?”`):n.length===0?_(`“Nobody makes it alone. Say hi to someone new this week — ask about them, then listen.”`):e.money>300&&e.holdings.index===0&&e.holdings.savings===0?_(`“Cash sitting around doesn’t grow. Put some in savings or an index fund — your 60-year-old self will thank you.”`):t.physical<35?_(`“Move your body a little every day. It’s the cheapest life insurance there is.”`):t.intelligence<35?_(`“Grades open doors. Thirty focused minutes at the library beats three hours half-scrolling.”`):t.eq<35?_(`“Next time you talk to someone, ask two questions before you talk about yourself.”`):_(`“You’re doing well. Your weakest area is {v}. Balance beats being great at one thing.”`,{v:Lu(Object.entries(t).sort((e,t)=>e[1]-t[1])[0][0])})}var Ju={school:[{text:v(`Pay attention in 2 classes`),icon:`✏️`,actions:[`attendClass`],kind:`action`,target:2,reward:{intelligence:1}},{text:v(`Ask the teacher a question`),icon:`🙋`,actions:[`askQuestion`],kind:`action`,target:1,reward:{eq:.5,intelligence:.5}}],library:[{text:v(`Study at the library`),icon:`🤓`,actions:[`study`,`studyGroup`],kind:`action`,target:1,reward:{intelligence:1}},{text:v(`Read about investing`),icon:`📈`,actions:[`researchMoney`],kind:`action`,target:1,reward:{intelligence:.5}}],gym:[{text:v(`Do 2 workouts`),icon:`🏋️`,actions:[`workout`,`treadmill`,`basketball`,`yoga`],kind:`action`,target:2,reward:{physical:1}}],park:[{text:v(`Go for a jog`),icon:`👟`,actions:[`jog`,`basketball`],kind:`action`,target:1,reward:{physical:.8}},{text:v(`Volunteer at the clean-up`),icon:`🧹`,actions:[`volunteer`],kind:`action`,target:1,reward:{eq:1}}],mall:[{text:v(`Upgrade your look`),icon:`✂️`,actions:[`haircut`,`buyClothes`],kind:`action`,target:1,reward:{appearance:1},ok:e=>e.money>=35},{text:v(`Window shop without buying`),icon:`👀`,actions:[`browse`],kind:`action`,target:1,reward:{eq:.5}}],work:[{text:v(`Work a full shift`),icon:`💼`,actions:[`shift`],kind:`action`,target:1,reward:{eq:.5}},{text:v(`Help 2 customers`),icon:`🤝`,actions:[`helpCustomer`],kind:`action`,target:2,reward:{eq:1}}],party:[{text:v(`Have fun and stay in control`),icon:`🧠`,kind:`sober`,target:1,reward:{eq:1.5}}],pub:[{text:v(`Stay in control tonight`),icon:`🧠`,kind:`sober`,target:1,reward:{eq:1.5}}],home:[{text:v(`Do homework or read`),icon:`📚`,actions:[`homework`,`read`,`onlineCourse`],kind:`action`,target:1,reward:{intelligence:1}},{text:v(`Shower and get ready`),icon:`🚿`,actions:[`shower`,`groom`],kind:`action`,target:1,reward:{appearance:.8}}]},Yu={text:v(`Have 2 good chats with people`),icon:`💬`,kind:`social`,target:2,reward:{eq:1}};function Xu(e){let t=[];return e.plan.forEach((n,r)=>{let i=Ju[n.scene].filter(t=>!t.ok||t.ok(e)),a=i[(e.day+r)%i.length];a&&!t.some(e=>e.text===a.text)&&t.push(Zu(a,`${n.scene}${r}`,n.scene))}),t.length<4&&t.push(Zu(Yu,`social`,void 0)),t.slice(0,4)}function Zu(e,t,n){return{id:t,text:e.text,icon:e.icon,kind:e.kind,actions:e.actions??[],target:e.target,progress:0,done:!1,reward:e.reward,scene:n}}function Qu(e,t){return t.done=!0,t.progress=t.target,Pl(e,t.reward),e.stars+=1,t}function $u(e,t){let n=[];for(let r of e.dailyGoals)!r.done&&r.kind===`action`&&r.actions.includes(t)&&(r.progress+=1,r.progress>=r.target&&n.push(Qu(e,r)));return n}function ed(e,t){if(!t)return[];let n=[];for(let t of e.dailyGoals)t.done||t.kind!==`social`||(t.progress+=1,t.progress>=t.target&&n.push(Qu(e,t)));return n}function td(e,t){let n=[];for(let r of e.dailyGoals)r.done||r.kind!==`sober`||r.scene!==t||e.peakImpairment<30&&n.push(Qu(e,r));return n}var nd=e=>Math.min(...[`physical`,`appearance`,`intelligence`,`eq`].map(t=>e.player.attrs[t]),jl(e)),rd=(e,t)=>e.npcs.filter(e=>e.friendship>=t&&e.vibe!==`mentor`).length,id=e=>!e.flags.some(e=>e===`record`||e===`addicted`),ad=[{id:`friends3`,icon:`👥`,text:_(`Make 3 friends`),progress:e=>rd(e,30)/3},{id:`bestie`,icon:`💛`,text:_(`Have a best friend`),progress:e=>Math.max(0,...e.npcs.map(e=>e.friendship))/70},{id:`gpa`,icon:`🎓`,text:_(`Get your GPA to 3.5`),progress:e=>e.education!==`none`&&e.gpa<3.5?0:e.gpa/3.5},{id:`invest`,icon:`📈`,text:_(`Start investing in an index fund`),progress:e=>+(e.holdings.index>0)},{id:`save1k`,icon:`💰`,text:_(`Build a $1,000 net worth`),progress:e=>Al(e)/1e3},{id:`lessons10`,icon:`📓`,text:_(`Learn 10 life lessons`),progress:e=>e.lessons.length/10},{id:`balanced50`,icon:`⚖️`,text:_(`Get all 5 attributes to 50`),progress:e=>nd(e)/50},{id:`clean21`,icon:`🛡️`,text:_(`Reach 21 with no record or addiction`),progress:e=>id(e)?Math.min(1,(e.player.age-14)/7):0},{id:`college`,icon:`🏫`,text:_(`Go to college or trade school`),progress:e=>+(e.education===`college`||e.education===`trade`)},{id:`net100k`,icon:`🏦`,text:_(`Reach a $100k net worth`),progress:e=>Al(e)/1e5},{id:`balanced70`,icon:`🌟`,text:_(`Get all 5 attributes to 70`),progress:e=>nd(e)/70},{id:`live80`,icon:`🎂`,text:_(`Live to 80`),progress:e=>e.player.age/80}];function od(e){let t=ad.filter(t=>!e.lifeGoalsDone.includes(t.id)&&t.progress(e)>=1);for(let n of t)e.lifeGoalsDone.push(n.id),Jl(e,_(`🏆 Life goal: {text}`,{text:n.text}),`good`),n.id===`invest`&&Yl(e,`compound`);return t}var sd=[`#ffe0c7`,`#f5c9a6`,`#e0ac82`,`#c68a5e`,`#9c6644`,`#6b4430`],cd=[`#1f1a17`,`#4a3020`,`#8b5a2b`,`#d9b26f`,`#e6643c`,`#7b5cd6`],ld=[`#ef476f`,`#ffd166`,`#06d6a0`,`#118ab2`,`#9b5de5`,`#f15bb5`,`#ff8c42`,`#ffffff`],ud=[`#264653`,`#3d405b`,`#6d597a`,`#2b2d42`,`#8d99ae`,`#a68a64`],dd=[`#5b3a1e`,`#2e7dd1`,`#3a9d5d`,`#7b5cd6`,`#8a8a8a`,`#1b1b1b`],fd=[`short`,`long`,`bun`,`curly`,`buzz`],pd=(e,t,n,r,i,a=1)=>({skin:sd[e],hair:cd[t],hairStyle:n,shirt:ld[r],pants:ud[i],build:a}),md=(e,t,n,r)=>({physical:e,appearance:t,intelligence:n,eq:r}),hd=[{name:`Maya`,gender:`female`,vibe:`studious`,attrs:md(45,55,82,60),look:{...pd(2,0,`bun`,3,0),glasses:`round`}},{name:`Jake`,gender:`male`,vibe:`party`,attrs:md(62,70,38,42),look:pd(0,3,`short`,0,1,1.1)},{name:`Priya`,gender:`female`,vibe:`kind`,attrs:md(50,60,65,85),look:pd(3,0,`long`,6,2)},{name:`Marcus`,gender:`male`,vibe:`sporty`,attrs:md(85,65,50,55),look:pd(5,0,`buzz`,2,3,1.15)},{name:`Chloe`,gender:`female`,vibe:`popular`,attrs:md(60,85,55,50),look:pd(1,3,`long`,5,4)},{name:`Tyler`,gender:`male`,vibe:`troubled`,attrs:md(50,55,45,30),look:pd(1,1,`curly`,7,3)},{name:`Sofia`,gender:`female`,vibe:`sporty`,attrs:md(80,68,58,62),look:pd(2,1,`bun`,4,0)},{name:`Ethan`,gender:`male`,vibe:`studious`,attrs:md(40,48,85,45),look:{...pd(0,2,`short`,1,5),glasses:`square`}},{name:`Zoe`,gender:`female`,vibe:`party`,attrs:md(55,75,42,48),look:pd(0,4,`curly`,0,2)},{name:`Noah`,gender:`male`,vibe:`kind`,attrs:md(58,58,62,78),look:pd(4,0,`curly`,3,0)},{name:`Ava`,gender:`female`,vibe:`troubled`,attrs:md(45,62,52,35),look:pd(1,5,`short`,4,1)},{name:`Leo`,gender:`male`,vibe:`popular`,attrs:md(68,80,55,58),look:pd(3,1,`short`,6,4)},{name:`Coach Rivera`,gender:`male`,vibe:`mentor`,attrs:md(75,60,70,88),look:pd(3,0,`buzz`,2,0,1.1),ageOffset:30}];function gd(e){return hd.map((t,n)=>({id:`npc${n}`,name:t.name,gender:t.gender,age:e+(t.ageOffset??0),look:t.look,attrs:{...t.attrs},vibe:t.vibe,friendship:t.vibe===`mentor`?20:0,romance:0,dating:!1,metToday:!1}))}function _d(e,t=Date.now()|0){let n={version:1,seed:t,player:{...e,id:`player`,age:14,attrs:md(40,40,40,40)},npcs:gd(14),needs:{energy:85,hunger:70,fun:60,social:55,hygiene:75},impairment:0,money:150,holdings:{savings:0,index:0,crypto:0,house:0,car:0,debt:0},ownedItems:[],flags:[],lessons:[],log:[{age:14,text:_(`Started high school.`),tone:`neutral`}],day:1,clock:420,stage:`teen`,education:`none`,job:null,plan:[],pickIndex:0,sceneMinutesLeft:0,sceneEventsFired:[],firedEventsEver:{},report:{attrsBefore:md(40,40,40,40),moneyBefore:150,lines:[],lessons:[]},freeWill:!0,alive:!0,causeOfDeath:null,sleepDebt:0,gpa:2.8,queuedEvents:[],invitations:[],wage:14,salary:0,dailyGoals:[],lifeGoalsDone:[],stars:0,peakImpairment:0,midScene:!1};return n.report.moneyBefore=Al(n),n}function vd(e,t){return t?e.npcs.find(e=>e.id===t):void 0}var yd=[{scene:`library`,icon:`📚`,label:_(`Study at the library`),desc:_(`Quiet tables, study groups, books on money.`),gains:[_(`🧠 Int`)],risk:0,slots:[`morning`,`afternoon`,`evening`]},{scene:`gym`,icon:`🏋️`,label:_(`Hit the gym`),desc:_(`Weights, treadmills and pickup basketball.`),gains:[_(`💪 Phys`),_(`✨ App`)],risk:0,slots:[`morning`,`afternoon`,`evening`]},{scene:`park`,icon:`🌳`,label:_(`Go to the park`),desc:_(`Jog, volunteer, feed ducks, meet people.`),gains:[_(`💪 Phys`),_(`💛 EQ`)],risk:0,slots:[`morning`,`afternoon`]},{scene:`mall`,icon:`🛍️`,label:_(`Hang out at the mall`),desc:_(`New clothes, haircuts, food court.`),gains:[_(`✨ App`),`−$`],risk:1,slots:[`afternoon`,`evening`]},{scene:`work`,icon:`☕`,label:_(`Work a café shift`),desc:_(`Earn money and learn to deal with people.`),gains:[`💰 $`,_(`💛 EQ`)],risk:0,slots:[`morning`,`afternoon`,`evening`],ok:e=>e.player.age>=15&&e.stage!==`retired`},{scene:`home`,icon:`🏠`,label:_(`Stay home`),desc:_(`Rest, eat, shower, homework or games.`),gains:[_(`⚡ Energy`)],risk:0,slots:[`morning`,`afternoon`,`evening`,`night`]},{scene:`pub`,icon:`🍻`,label:_(`Night out at a bar`),desc:_(`Drinks, darts and strangers.`),gains:[_(`🎉 Fun`),_(`👥 Social`)],risk:3,slots:[`night`],ok:e=>e.player.age>=18}],bd={scene:`school`,slot:`morning`,icon:`🏫`,label:_(`School`),desc:_(`Classes, tests, lockers, drama.`),gains:[_(`🧠 Int`),_(`👥 Social`)],risk:1,required:!0};function xd(e){return ql(e)?[`morning`,`afternoon`,`evening`,`night`]:[`morning`,`afternoon`,`evening`]}function Sd(e,t){let n=e.stage===`teen`||e.stage===`young`&&e.education!==`highschool`;if(t===`morning`&&n&&!ql(e)){let n=e.stage===`young`?_(`Classes`):_(`School`);return[{...bd,label:n},{scene:`park`,slot:t,icon:`🙈`,label:_(`Skip and go to the park`),desc:_(`Freedom! …and an unexcused absence.`),gains:[_(`🎉 Fun`),`−🧠`],risk:2,skip:!0}]}if(t===`morning`&&e.stage===`adult`&&!ql(e))return[{scene:`work`,slot:t,icon:`💼`,label:_(`Go to work`),desc:_(`Your career. Show up, grow, ask for more.`),gains:[`💰 $`,_(`💛 EQ`)],risk:0,required:!0}];let r=yd.filter(n=>n.slots.includes(t)&&(!n.ok||n.ok(e))).map(e=>({...e,slot:t}));for(let n of e.invitations){let i=vd(e,n.npc);i&&(n.scene===`party`&&(t===`evening`||t===`night`)&&ql(e)?r.unshift({scene:`party`,slot:t,withNpc:i.id,icon:`🎉`,label:_(`{name}'s party`,{name:i.name}),desc:_(`{name} says "everyone" is coming. Parents are out of town.`,{name:i.name}),gains:[_(`🎉 Fun`),_(`👥 Social`)],risk:3}):n.scene!==`party`&&t!==`night`&&r.unshift({scene:n.scene,slot:t,withNpc:i.id,icon:`🤝`,label:_(`Hang out with {name}`,{name:i.name}),desc:_(`{name} invited you to the {scene}.`,{name:i.name,scene:Iu(n.scene)}),gains:[_(`👥 Social`),_(`💛 EQ`)],risk:0}))}if(t===`night`&&ql(e)&&e.player.age<18&&e.player.age>=16&&!r.some(e=>e.scene===`pub`)){let n=e.npcs.find(e=>e.vibe===`troubled`&&e.friendship>=15);n&&r.unshift({scene:`pub`,slot:t,withNpc:n.id,icon:`🪪`,label:_(`Bar with {name} (fake ID)`,{name:n.name}),desc:_(`{name} knows a bar that "never checks".`,{name:n.name}),gains:[_(`🎉 Fun`)],risk:3})}if((t===`evening`||t===`night`)&&ql(e)&&e.stage!==`retired`&&!r.some(e=>e.scene===`party`)&&e.day%6==0){let n=e.npcs.find(e=>e.vibe===`party`);r.unshift({scene:`party`,slot:t,withNpc:n.id,icon:`🎉`,label:_(`{name}'s party`,{name:n.name}),desc:_(`Big house party tonight. Everyone is talking about it.`),gains:[_(`🎉 Fun`),_(`👥 Social`)],risk:3})}return Cd(r)}function Cd(e){let t=new Set;return e.filter(e=>{let n=`${e.scene}|${e.withNpc??``}`;return!t.has(n)&&(t.add(n),!0)})}function wd(e,t){if(e.plan=t.map(({scene:e,slot:t,label:n,withNpc:r})=>({scene:e,slot:t,label:n,withNpc:r})),e.pickIndex=0,e.invitations=e.invitations.filter(e=>!t.some(t=>t.withNpc===e.npc)).slice(-4),e.dailyGoals=Xu(e),t.some(e=>e.skip)){let t=e.firedEventsEver.skipSchool=(e.firedEventsEver.skipSchool??0)+1;e.gpa=Math.max(0,e.gpa-.15),t>=3&&!e.flags.includes(`suspended`)&&e.flags.push(`suspended`)}}var Td={library:`intelligence`,gym:`physical`,park:`eq`,mall:`appearance`,work:`assets`};function Ed(e){return[[`physical`,e.player.attrs.physical],[`appearance`,e.player.attrs.appearance],[`intelligence`,e.player.attrs.intelligence],[`eq`,e.player.attrs.eq],[`assets`,jl(e)]].sort((e,t)=>e[1]-t[1]).map(([e])=>e)}function Dd(e,t){let n=new Map,r=Ed(e),i=new Set;for(let a of t){let t=Sd(e,a),o=t.find(e=>e.required)??(t.length===1?t[0]:void 0);if(o){n.set(a,o);let e=Td[o.scene];e&&i.add(e);continue}let s=t.filter(e=>e.risk<2&&!e.withNpc),c;for(let e of r)if(!i.has(e)&&(c=s.find(t=>Td[t.scene]===e),c)){i.add(e);break}c??=s.find(e=>e.scene===`home`)??s[0]??t[0],c&&n.set(a,{...c,suggestedFor:Td[c.scene]})}return n}var Od={energy:.07,hunger:.13,fun:.07,social:.05,hygiene:.05};function kd(e,t){let n={};for(let e of Object.keys(Od))n[e]=-Od[e]*t;Il(e,n),e.impairment=kl(e.impairment-.08*t),e.peakImpairment=Math.max(e.peakImpairment,e.impairment),e.clock+=t}function Ad(e,t,n){if(t.needs){let r={};for(let[e,i]of Object.entries(t.needs))r[e]=(i??0)*n;Il(e,r)}if(t.attrs){let r=Nl(e),i={};for(let[e,a]of Object.entries(t.attrs))i[e]=(a??0)*n*((a??0)>0?r:1);Pl(e,i)}t.impairment&&(e.impairment=kl(e.impairment+t.impairment*n),e.peakImpairment=Math.max(e.peakImpairment,e.impairment)),t.id===`shift`&&(e.stage===`teen`||e.stage===`young`)&&(e.money+=e.wage*(t.minutes/60)*n)}function jd(e,t){return!t.money||t.money>=0?!0:e.money<-t.money?!1:(e.money+=t.money,!0)}function Y(e,t=null,...n){let r=document.createElement(e);if(t)for(let[e,n]of Object.entries(t))n!=null&&n!==!1&&(e.startsWith(`on`)&&typeof n==`function`?r.addEventListener(e.slice(2).toLowerCase(),n):e===`class`?r.className=String(n):r.setAttribute(e,n===!0?``:String(n)));for(let e of n.flat())e!=null&&e!==!1&&r.append(e instanceof Node?e:String(e));return r}function Md(e){let t=document.querySelector(e);if(!t)throw Error(`missing ${e}`);return t}function Nd(e){let t=e<0?`-`:``,n=Math.abs(e);return n>=1e6?`${t}$${(n/1e6).toFixed(2)}M`:n>=1e4?`${t}$${(n/1e3).toFixed(1)}k`:`${t}$${Math.round(n).toLocaleString()}`}function Pd(e,t=`neutral`,n=3200){let r=Md(`#toasts`),i=Y(`div`,{class:`toast ${t}`},e);r.appendChild(i),requestAnimationFrame(()=>i.classList.add(`in`)),setTimeout(()=>{i.classList.remove(`in`),setTimeout(()=>i.remove(),400)},n)}var Fd=[{id:`compound`,icon:`📈`,title:_(`Compound interest is a superpower`),text:_(`Money invested early grows on its growth. $1,000 in an index fund at 15 can be worth over $20,000 at 65 without adding a cent. Cash under the mattress loses value to inflation.`)},{id:`speculation`,icon:`🎰`,title:_(`Hype is not a plan`),text:_(`Meme coins and hot tips swing wildly. Only risk what you can afford to lose. Boring, diversified investing wins over decades.`)},{id:`impulse`,icon:`🛍️`,title:_(`Delayed gratification`),text:_(`Waiting 24 hours before a purchase kills most impulse buys. Every dollar spent now is a dollar that cannot grow for you later.`)},{id:`debt`,icon:`💳`,title:_(`Credit card debt grows fast`),text:_(`At ~25% interest, a $1,000 balance paid at the minimum can take years and cost hundreds extra. Pay the full balance every month or don’t borrow.`)},{id:`scam`,icon:`🎣`,title:_(`If it sounds too good to be true…`),text:_(`Real opportunities don’t require you to send money first, share passwords, or act “right now.” Pressure and urgency are the scammer’s tools.`)},{id:`sleep`,icon:`🌙`,title:_(`Sleep is a performance drug`),text:_(`Teens need 8–10 hours. Missing sleep hurts memory, mood, reaction time and immune health — and the debt adds up night after night.`)},{id:`burnout`,icon:`🔥`,title:_(`Burnout is real`),text:_(`Running on empty makes every activity less effective. Rest, food and friends aren’t a luxury — they’re what makes progress possible.`)},{id:`health`,icon:`❤️`,title:_(`Health is wealth`),text:_(`Exercise and good food add years to your life and make you sharper. It’s the one asset you can’t buy back later.`)},{id:`peer`,icon:`👥`,title:_(`You become who you hang out with`),text:_(`Friends shape your habits. Kind, driven friends pull you up; reckless ones pull you into their risks. Choose your circle on purpose.`)},{id:`peerPressure`,icon:`🙅`,title:_(`Saying no is a skill`),text:_(`“No thanks, I’m good” is a complete sentence. Real friends respect it. Having an exit line ready makes it easier in the moment.`)},{id:`alcohol`,icon:`🍺`,title:_(`Alcohol changes your judgment first`),text:_(`Long before you feel drunk, alcohol lowers inhibition and slows reaction time. Decisions that seem fine while drinking often aren’t. For teens it also harms the developing brain.`)},{id:`spiking`,icon:`🍸`,title:_(`Watch your drink`),text:_(`Never leave a drink unattended or accept one you didn’t see poured. If you or a friend suddenly feel much drunker than you should, get to a trusted person and get help immediately.`)},{id:`drunkDriving`,icon:`🚗`,title:_(`Never ride with an impaired driver`),text:_(`Getting home safely beats any awkwardness. Call a parent, a cab, or stay over. Most parents would rather get a 2 a.m. call than a call from a hospital.`)},{id:`vaping`,icon:`💨`,title:_(`Vapes are built to hook you`),text:_(`One pod can hold as much nicotine as a pack of cigarettes. Teen brains get addicted faster, and the cravings then cost money, mood and lung health.`)},{id:`fentanyl`,icon:`💊`,title:_(`One pill can kill`),text:_(`Pills from friends or dealers are often counterfeit and can contain fentanyl — a few grains are lethal. There is no safe way to take a pill you didn’t get from a pharmacy.`)},{id:`addiction`,icon:`⛓️`,title:_(`Addiction is a trap, not a choice you keep making`),text:_(`Substances rewire reward circuits so you need more to feel normal. Getting help early — counseling, a doctor, a trusted adult — is strength, not weakness.`)},{id:`recovery`,icon:`🌱`,title:_(`It’s never too late to change course`),text:_(`Mistakes don’t have to define you. Asking for help, owning what happened and building new habits can turn a life around.`)},{id:`consent`,icon:`🤝`,title:_(`Consent is clear, ongoing and sober`),text:_(`Only a clear, freely given yes counts — and it can be taken back any time. Someone who is drunk or high can’t consent. Respecting a “no” is the bare minimum of respect.`)},{id:`safeSex`,icon:`🛡️`,title:_(`Choices have consequences you can’t undo`),text:_(`Unprotected sex risks pregnancy and STIs that can change your life plans. Waiting until you’re ready — and protection when you are — keeps your future open.`)},{id:`digitalFootprint`,icon:`📸`,title:_(`The internet never forgets`),text:_(`Once a photo is sent, you lose control of it. Sharing intimate images of minors is illegal — even of yourself. Colleges and employers look you up.`)},{id:`socialMedia`,icon:`📱`,title:_(`Feeds are designed to keep you scrolling`),text:_(`Everyone posts their highlight reel. Comparing your real life to it hurts your mood. Set limits and spend the time on things that build you.`)},{id:`cheating`,icon:`📝`,title:_(`Cheating robs you twice`),text:_(`You risk getting caught — and even if you don’t, you skip learning the thing the grade was supposed to prove.`)},{id:`bullying`,icon:`🛑`,title:_(`Bystanders have power`),text:_(`Most bullying stops within seconds when someone steps in or gets help. Silence tells the bully it’s okay.`)},{id:`theft`,icon:`🚨`,title:_(`A record follows you`),text:_(`A shoplifting charge for a $20 item can show up on background checks for jobs, college and apartments. The thrill lasts minutes.`)},{id:`kindness`,icon:`💛`,title:_(`Kindness compounds too`),text:_(`Small acts — listening, remembering birthdays, helping out — build trust over years. Strong relationships are one of the best predictors of a happy, long life.`)},{id:`listening`,icon:`👂`,title:_(`Listening is the core of EQ`),text:_(`People feel cared for when they are heard, not fixed. Ask questions, reflect what you hear, then help if they want it.`)},{id:`education`,icon:`🎓`,title:_(`Learning opens doors`),text:_(`Grades and skills widen your options: scholarships, better jobs, higher pay. The habit of learning matters even more than any one test.`)},{id:`work`,icon:`💼`,title:_(`Your first job teaches more than money`),text:_(`Showing up on time, handling difficult customers and being reliable build a reputation that leads to bigger opportunities.`)},{id:`negotiation`,icon:`🗣️`,title:_(`You don’t get what you don’t ask for`),text:_(`Asking for a raise with evidence of your value is normal. The worst answer is usually “not yet.”`)},{id:`mentalHealth`,icon:`🧠`,title:_(`Talk about it`),text:_(`Feeling low for weeks isn’t weakness. Talking to a friend, parent, counselor or a crisis line (like 988 in the US) helps more than holding it in.`)},{id:`gambling`,icon:`🎲`,title:_(`The house always wins`),text:_(`Betting apps are engineered so most users lose over time. Early wins are the hook.`)},{id:`appearance`,icon:`✨`,title:_(`Looking good is mostly habits`),text:_(`Sleep, hygiene, exercise and confidence do more for your appearance than expensive clothes — and they last longer.`)},{id:`gymSafety`,icon:`💪`,title:_(`There are no shortcuts to strength`),text:_(`Steroids and unregulated supplements can damage your heart, liver, hormones and mood, especially in a body that is still growing. Food, sleep and consistent training work.`)},{id:`lifestyleCreep`,icon:`🚘`,title:_(`Watch out for lifestyle creep`),text:_(`When every raise turns into a bigger car or apartment, you stay just as broke at a higher income. Save part of every raise before you get used to it.`)},{id:`emergencyFund`,icon:`🛟`,title:_(`Build an emergency fund`),text:_(`Three to six months of expenses in savings turns a crisis into an inconvenience — and keeps you off high-interest credit when life happens.`)},{id:`mlm`,icon:`🔺`,title:_(`Most MLM sellers lose money`),text:_(`Multi-level marketing pays mostly for recruiting, not selling. Studies find the vast majority of participants earn less than they spend.`)},{id:`mortgage`,icon:`🏡`,title:_(`Buy less house than you’re approved for`),text:_(`A lender’s maximum isn’t your budget. Keeping housing costs under about a third of income leaves room to save, invest and handle surprises.`)},{id:`retirement`,icon:`🏖️`,title:_(`Never skip the employer match`),text:_(`A 401(k) match is an instant 100% return. Starting at 25 instead of 35 can roughly double what you retire with.`)},{id:`luck`,icon:`🍀`,title:_(`Getting lucky isn’t the same as making a good choice`),text:_(`Nothing bad happened this time. That doesn’t make the choice safe — risky choices are a lottery you eventually lose.`)}],Id=Object.fromEntries(Fd.map(e=>[e.id,e])),Ld={physical:_(`Phys`),appearance:_(`App`),intelligence:_(`Int`),eq:_(`EQ`)};function Rd(e,t,n){let r=Md(`#overlay`),i=t/100,a=i>.25?(i-.25)*3.2:0,o=Y(`div`,{class:`card event ${i>.25?`impaired`:``}`,style:`--blur:${a.toFixed(2)}px;--imp:${i.toFixed(2)}`}),s=Y(`div`,{class:`choices`}),c=!1,l=e=>{c||(c=!0,clearInterval(d),clearInterval(f),n(e))},u=e.choices.map(e=>{let t=i>.25?e.tone===`risky`?1+i*.35:e.tone===`safe`?1-i*.3:1:1,n=e.gate?Object.entries(e.gate).map(([e,t])=>`${Ld[e]??e} ${t}`).join(` · `):``;return Y(`button`,{class:`choice ${e.tone}`,style:`--s:${t.toFixed(2)}`,onclick:()=>l(e)},e.label,n?Y(`span`,{class:`gate`},`✓ ${n}`):``)});s.append(...u);let d=0;i>.4&&(d=window.setInterval(()=>{let e=[...s.children],t=Math.floor(Math.random()*e.length),n=(t+1)%e.length;e.length>1&&s.insertBefore(e[n],e[t])},Math.max(700,2200-i*1500)));let f=0,p=Y(`div`,{class:`timer`});if(i>.3){let t=Math.max(4,12-i*8),n=t;p.append(Y(`div`,{class:`timer-fill`})),f=window.setInterval(()=>{if(n-=.1,p.firstChild.style.width=`${n/t*100}%`,n<=0){let t=e.choices.find(e=>e.tone===`risky`)??e.choices[0];l(t)}},100)}let m=e.event.text(e.ctx);o.append(Y(`div`,{class:`card-icon`},e.event.icon),Y(`h2`,null,e.event.title),Y(`p`,{class:`event-text`},m),i>.3?Y(`p`,{class:`warn`},_(`🌀 Everything is blurry. It’s hard to think straight…`)):``,p,s),r.replaceChildren(Y(`div`,{class:`scrim`},o))}function zd(e,t){let n=e.outcome,r=e.newLesson?Id[e.newLesson]:n.lesson?Id[n.lesson]:void 0,i=!!e.newLesson,a=Md(`#overlay`),o=Y(`div`,{class:`card outcome ${n.tone??`neutral`}`},Y(`p`,{class:`event-text`},n.text),e.deltas.length?Y(`div`,{class:`deltas`},...e.deltas.map(e=>Y(`span`,{class:`delta ${e.bad?`neg`:`pos`}`},e.text))):``,r?Y(`div`,{class:`lesson-pop ${i?`new`:``}`},Y(`div`,{class:`lp-head`},_(i?`📓 New lesson unlocked`:`📓 Remember`)),Y(`b`,null,`${r.icon} ${r.title}`),Y(`p`,null,r.text)):``,Y(`button`,{class:`btn primary big`,onclick:()=>t()},_(`Continue`)));a.replaceChildren(Y(`div`,{class:`scrim`},o))}function Bd(){Md(`#overlay`).replaceChildren()}var Vd={energy:{label:_(`Energy`),icon:`⚡`},hunger:{label:_(`Hunger`),icon:`🍎`},fun:{label:_(`Fun`),icon:`🎈`},social:{label:_(`Social`),icon:`💬`},hygiene:{label:_(`Hygiene`),icon:`🫧`}},Hd={physical:{label:_(`Physical`),icon:`💪`,color:`#ff7a7a`},appearance:{label:_(`Appearance`),icon:`✨`,color:`#ffb86b`},intelligence:{label:_(`Intelligence`),icon:`🧠`,color:`#7ab8ff`},eq:{label:_(`EQ`),icon:`💛`,color:`#ffd84d`},assets:{label:_(`Assets`),icon:`💰`,color:`#6ee7a8`}};function Ud(e,t=()=>{}){document.querySelector(`.life-modal`)?.remove();let n=`attrs`,r=Y(`div`,{class:`tabs`}),i=Y(`div`,{class:`tabbody`}),a={changed:t},o=()=>s.remove(),s=Y(`div`,{class:`life-modal scrim`,onclick:e=>{e.target===s&&o()}},Y(`div`,{class:`card life-card`},Y(`div`,{class:`life-head`},Y(`h2`,null,_(`📊 My life`)),Y(`button`,{class:`btn sm ghost`,onclick:o},`✕`)),r,i)),c=[[`attrs`,_(`📊 Stats`)],[`needs`,_(`❤️ Needs`)],[`people`,_(`👥 People`)],[`journal`,_(`📓 Journal`)],[`money`,_(`💰 Money`)]];function l(){r.replaceChildren(...c.map(([e,t])=>Y(`button`,{class:`tab ${n===e?`on`:``}`,onclick:()=>{n=e,l(),d()}},t)))}function u(e,t,n,r,i=``){let a=Math.max(0,Math.min(100,e)),o=t||(a>60?`#6ee7a8`:a>30?`#ffd84d`:`#ff7a7a`);return Y(`div`,{class:`bar`},Y(`span`,{class:`bar-label`},`${r} ${n}`),Y(`div`,{class:`bar-track`},Y(`div`,{class:`bar-fill`,style:`width:${a}%;background:${o}`})),Y(`span`,{class:`bar-val`},i||String(Math.round(a))))}function d(){switch(n){case`needs`:{let t=Ol.map(t=>u(e.needs[t],``,Vd[t].label,Vd[t].icon));e.impairment>1&&t.unshift(u(e.impairment,`#c77dff`,_(`Impairment`),`🌀`));let n=[];e.flags.includes(`hungover`)&&n.push(_(`🤕 Hungover`)),e.sleepDebt>1&&n.push(_(`😵 Sleep debt ×{n}`,{n:e.sleepDebt})),e.flags.includes(`vapes`)&&n.push(_(`💨 Nicotine habit`)),e.flags.includes(`addicted`)&&n.push(_(`⛓️ Addicted`)),i.replaceChildren(Y(`div`,{class:`grid2`},...t),n.length?Y(`div`,{class:`tags`},...n.map(e=>Y(`span`,{class:`tag bad`},e))):``);break}case`attrs`:{let t=e.player.attrs,n=[`physical`,`appearance`,`intelligence`,`eq`].map(e=>u(t[e],Hd[e].color,Hd[e].label,Hd[e].icon,t[e].toFixed(1)));n.push(u(jl(e),Hd.assets.color,_(`Assets`),`💰`,Nd(Al(e))));let r=e.job?Xl.find(t=>t.id===e.job)?.title:e.player.age>=15?_(`Part-time café`):`—`;i.replaceChildren(Y(`div`,{class:`grid2`},...n),Y(`div`,{class:`facts`},Y(`span`,null,_(`🎂 Age {floor}`,{floor:Math.floor(e.player.age)})),Y(`span`,null,_(`❤️ Health {round}`,{round:Math.round(zl(e))})),Y(`span`,null,_(`⏳ Life expectancy ~{round}`,{round:Math.round(Bl(e))})),e.stage===`teen`?Y(`span`,null,_(`🎒 GPA {toFixed}`,{toFixed:e.gpa.toFixed(2)})):Y(`span`,null,`🎓 ${Bu(e.education)}`),Y(`span`,null,`💼 ${r}`),...e.flags.filter(e=>[`record`,`teenParent`,`sti`,`leakedPhoto`,`cheated`,`suspended`,`injured`,`creditCard`].includes(e)).map(e=>Y(`span`,{class:`tag bad`},Wd[e]??e))));break}case`people`:{let t=e.npcs.filter(e=>e.friendship!==0||e.romance>0).sort((e,t)=>t.friendship-e.friendship);i.replaceChildren(t.length?Y(`div`,{class:`people`},...t.map(e=>Y(`div`,{class:`person`},Y(`div`,{class:`avatar-dot`,style:`background:${e.look.shirt};border-color:${e.look.hair}`},e.name[0]),Y(`div`,{class:`pinfo`},Y(`b`,null,e.name,e.dating?` 💕`:``),Y(`small`,null,`${Gd(e.friendship)} · ${Ru(e.vibe)}`),Y(`div`,{class:`mini`},`💪${Math.round(e.attrs.physical)} ✨${Math.round(e.attrs.appearance)} 🧠${Math.round(e.attrs.intelligence)} 💛${Math.round(e.attrs.eq)}`),Y(`div`,{class:`bar-track thin`},Y(`div`,{class:`bar-fill`,style:`width:${Math.max(0,e.friendship)}%;background:${e.friendship<0?`#ff7a7a`:`#ff8fd1`}`})))))):Y(`p`,{class:`muted`},_(`Tap on people in a scene to meet them. Friends influence who you become.`)));break}case`journal`:i.replaceChildren(Y(`h4`,null,_(`Life goals · {length}/{length2}`,{length:e.lifeGoalsDone.length,length2:ad.length})),Y(`div`,{class:`life-goals`},...ad.map(t=>{let n=e.lifeGoalsDone.includes(t.id),r=n?1:Math.max(0,Math.min(1,t.progress(e)));return Y(`div`,{class:`life-goal ${n?`done`:``}`},Y(`span`,null,n?`🏆`:t.icon),Y(`div`,null,Y(`b`,null,t.text),Y(`div`,{class:`bar-track thin`},Y(`div`,{class:`bar-fill`,style:`width:${r*100}%;background:${n?`#ffd84d`:`#7ab8ff`}`}))))})),Y(`h4`,null,_(`Lessons`)),Y(`p`,{class:`muted`},_(`Lessons learned: {length} / {length2}`,{length:e.lessons.length,length2:Fd.length})),Y(`div`,{class:`lessons`},...Fd.map(t=>e.lessons.includes(t.id)?Y(`details`,{class:`lesson`},Y(`summary`,null,`${t.icon} ${t.title}`),Y(`p`,null,t.text)):Y(`div`,{class:`lesson locked`},`🔒 ???`))),Y(`h4`,null,_(`Life story`)),Y(`ul`,{class:`log`},...e.log.slice(-14).reverse().map(e=>Y(`li`,{class:e.tone},Y(`b`,null,_(`Age {floor}`,{floor:Math.floor(e.age)})),` `,e.text))));break;case`money`:{let t=t=>Math.min(t,Math.floor(e.money)),n=(e,t)=>()=>{e()?(Pd(t,`good`),a.changed()):Pd(_(`Not enough money.`),`bad`),d()};i.replaceChildren(Y(`div`,{class:`facts`},Y(`span`,null,_(`💵 Cash {money}`,{money:Nd(e.money)})),Y(`span`,null,_(`📊 Net worth {money}`,{money:Nd(Al(e))})),e.holdings.debt>0?Y(`span`,{class:`tag bad`},_(`Debt {money}`,{money:Nd(e.holdings.debt)})):``),Y(`p`,{class:`muted`},_(`Cash never grows. Investments grow as time passes — especially in later life when years fly by.`)),...cu.map(r=>Y(`div`,{class:`acct`},Y(`div`,null,Y(`b`,null,`${r.icon} ${r.label}`),Y(`small`,null,r.blurb)),Y(`div`,{class:`acct-val`},Nd(e.holdings[r.id])),Y(`div`,{class:`row`},Y(`button`,{class:`btn sm`,onclick:n(()=>lu(e,r.id,t(50)),_(`Invested {amount}`,{amount:Nd(t(50))}))},`+$50`),Y(`button`,{class:`btn sm`,onclick:n(()=>lu(e,r.id,t(Math.max(50,e.money/2))),_(`Invested half your cash`))},`+½`),Y(`button`,{class:`btn sm ghost`,onclick:n(()=>uu(e,r.id,e.holdings[r.id]),_(`Withdrew all`))},_(`Sell`))))),...pu.map(t=>Y(`div`,{class:`acct`},Y(`div`,null,Y(`b`,null,`${t.icon} ${t.label}`),Y(`small`,null,`${Nd(t.price)} · ${t.blurb}${e.player.age<t.minAge?_(` (age {n}+)`,{n:t.minAge}):``}`)),Y(`div`,{class:`acct-val`},e.holdings[t.id]>0?Nd(e.holdings[t.id]):`—`),Y(`button`,{class:`btn sm`,disabled:e.holdings[t.id]>0||e.player.age<t.minAge||e.money<t.price,onclick:n(()=>mu(e,t.id),_(`Bought: {item}`,{item:t.label}))},_(`Buy`)))),e.holdings.debt>0&&e.money>0?Y(`button`,{class:`btn`,onclick:n(()=>fu(e),_(`Paid down debt`))},_(`Pay down debt ({money})`,{money:Nd(Math.min(e.money,e.holdings.debt))})):``,Y(`h4`,null,_(`🛋️ Buy for home`)),Y(`p`,{class:`muted`},_(`Furniture appears at home and unlocks new actions there.`)),Y(`div`,{class:`shop`},...El.map(t=>{let n=e.ownedItems.includes(t.id);return Y(`div`,{class:`item ${n?`owned`:``}`},Y(`div`,{class:`item-icon`},t.icon),Y(`b`,null,t.label),Y(`small`,null,t.blurb),Y(`button`,{class:`btn sm`,disabled:n||e.money<t.price,onclick:()=>{hu(e,t.id)&&(Pd(_(`{icon} {label} delivered home!`,{icon:t.icon,label:t.label}),`good`),a.changed()),d()}},n?_(`Owned`):Nd(t.price)))})));break}}}l(),d(),document.body.append(s)}var Wd={record:_(`🚨 Criminal record`),teenParent:_(`👶 Young parent`),sti:_(`🩺 STI`),leakedPhoto:_(`📸 Leaked photo`),cheated:_(`📝 Caught cheating`),suspended:_(`🚫 Suspended`),injured:_(`🩹 Injured`),creditCard:_(`💳 Credit card debt`)};function Gd(e){return _(e>=70?`Best friend`:e>=30?`Friend`:e>=10?`Acquaintance`:e<-20?`Enemy`:e<0?`Dislikes you`:`Stranger`)}function Kd(e){let t=Md(`#hud`);t.hidden=!1,t.replaceChildren();let n=Y(`b`,{class:`timer-text`}),r=Y(`div`,{class:`scene-timer-fill`}),i=Y(`div`,{class:`scene-timer`},n,Y(`div`,{class:`scene-timer-track`},r)),a=Y(`div`,{class:`goals-head`}),o=Y(`div`,{class:`goal-list big`}),s=Y(`div`,{class:`scene-panel panel`},i,a,o),c=Y(`div`,{class:`queue`}),l=Y(`button`,{class:`leave leave-bottom`,onclick:()=>e.leave()},_(`Leave ➜`)),u=Y(`button`,{class:`paused-banner`,hidden:!0,onclick:()=>e.resume()},_(`⏸ Paused, tap to continue`));t.append(Y(`div`,{class:`topleft-col`},s),c,l,u);let d=``,f=-1;return{root:t,update(t,l){u.hidden=!l.paused;let p=Math.max(0,Math.ceil(l.minutesLeft));n.textContent=`⏳ ${Math.floor(p/60)}:${String(p%60).padStart(2,`0`)}`,r.style.width=`${100*Math.max(0,l.minutesLeft)/l.minutesTotal}%`,i.classList.toggle(`low`,p<=30),c.replaceChildren(...l.queue.map((t,n)=>Y(`button`,{class:`qchip`,title:_(`{label} (tap to cancel)`,{label:t.label}),onclick:()=>e.cancel(n),style:`--p:${Math.round(t.progress*100)}%`},t.icon)));let m=`${l.sceneId}|${t.dailyGoals.map(e=>`${e.progress}${e.done}`).join(`|`)}`;if(m===d)return;d=m;let h=t.dailyGoals.filter(e=>e.done).length,g=t.dailyGoals.length,v=g-h;a.textContent=v?_(`🎯 {n} goals left`,{n:v}):_(`🎉 All goals done!`),s.classList.toggle(`all-done`,g>0&&v===0),f>=0&&h>f&&(s.classList.remove(`pulse`),s.offsetWidth,s.classList.add(`pulse`)),f=h;let y=t.dailyGoals.filter(e=>!e.done&&(!e.scene||e.scene===l.sceneId||e.kind===`social`));o.replaceChildren(...y.map(t=>qd(t,e.goal)))},hide(){t.hidden=!0},show(){t.hidden=!1}}}function qd(e,t){return Y(`button`,{class:`goal-big`,title:_(`Tap to do this now`),onclick:()=>t(e.id)},Y(`span`,{class:`gb-icon`},e.icon),Y(`span`,{class:`gb-text`},_(e.text)),e.target>1?Y(`span`,{class:`gb-count`},`${e.progress}/${e.target}`):``,Y(`span`,{class:`gb-go`},_(`Go ▶`)))}var Jd=null;function Yd(){Jd?.remove(),Jd=null}function Xd(e,t,n,r){Yd();let i=innerWidth<700?92:108,a=Y(`div`,{class:`radial`,style:`left:${Math.min(Math.max(e,i+70),innerWidth-i-70)}px;top:${Math.min(Math.max(t,i+60),innerHeight-i-60)}px`}),o=Y(`div`,{class:`radial-scrim`,onpointerdown:e=>{e.stopPropagation(),Yd()}});a.append(Y(`div`,{class:`radial-title`},n));let s=r.length;r.forEach((e,t)=>{let n=-Math.PI/2+t/s*Math.PI*2,r=Y(`button`,{class:`radial-opt ${e.disabled?`disabled`:``}`,style:`--x:${Math.cos(n)*i}px;--y:${Math.sin(n)*i}px;--d:${t*25}ms`,title:e.disabled??e.label,onclick:t=>{t.stopPropagation(),e.disabled||(Yd(),e.run())}},Y(`span`,{class:`ri`},e.icon),Y(`span`,{class:`rl`},e.label),e.badge?Y(`span`,{class:`rb`},e.badge):``,e.disabled?Y(`span`,{class:`rd`},e.disabled):``);a.append(r)});let c=Y(`div`,{class:`radial-host`},o,a);document.body.append(c),Jd=c}var Zd=`lifesim.tourDone`;function Qd(e){return[{target:`.you-tag`,beside:!0,title:_(`This is you`),text:_(`Look for the gold arrow and your name tag. Everyone else is a classmate or a stranger.`)},{title:_(`Moving around`),text:_(e?`Tap the floor to walk there. Tap people and objects to see what you can do.`:`Click the floor to walk there, or use WASD / arrow keys. Click people and objects to see what you can do.`)},{target:`.goal-list`,title:_(`Today's goals`),text:_(`Tap a goal and your character goes to do it. The count shows how many are left today. ⭐ marks the things that help.`)},{target:`.scene-timer`,title:_(`Every place has a timer`),text:_(`When it runs out you move on to the next part of the day, so finish this place’s goals first.`)},{target:`.leave`,title:_(`Done early?`),text:_(`Leave to go to the next part of your day. Your stats, money and journal are under 📊 My life when you plan each day. Have a great first day!`)}]}function $d(){try{return localStorage.getItem(Zd)===`1`}catch{return!1}}function ef(){try{localStorage.setItem(Zd,`1`)}catch{}}function tf(e,t={}){if(!t.force&&$d())return;document.querySelector(`.tour`)?.remove(),t.onStart?.();let n=Qd(e),r=0,i=Y(`div`,{class:`tour-ring`}),a=Y(`div`,{class:`tour-card panel`}),o=Y(`div`,{class:`tour`},i,a);document.body.append(o);let s=()=>{ef(),o.remove(),removeEventListener(`resize`,c),t.onEnd?.()};function c(){let e=n[r],t=(e.target?document.querySelector(e.target):null)?.getBoundingClientRect();if(t&&t.width){i.hidden=!1,Object.assign(i.style,{left:`${t.left-6}px`,top:`${t.top-6}px`,width:`${t.width+12}px`,height:`${t.height+12}px`});let n=Math.min(320,innerWidth-24);if(e.beside&&innerWidth>=700){let e=t.right+60+n<innerWidth;Object.assign(a.style,{left:`${e?t.right+60:t.left-60-n}px`,width:`${n}px`,top:`${t.top-10}px`,bottom:``,transform:``});return}let r=e.beside?150:14,o=t.bottom+r+170<innerHeight,s=Math.min(Math.max(12,t.left+t.width/2-n/2),innerWidth-n-12);Object.assign(a.style,{left:`${s}px`,width:`${n}px`,top:o?`${t.bottom+r}px`:``,bottom:o?``:`${innerHeight-t.top+14}px`,transform:``})}else{i.hidden=!0;let e=Math.min(340,innerWidth-24);Object.assign(a.style,{left:`${(innerWidth-e)/2}px`,width:`${e}px`,top:`38%`,bottom:``,transform:`translateY(-50%)`})}}function l(){let e=n[r],t=r===n.length-1;a.replaceChildren(Y(`div`,{class:`tour-step`},`${r+1} / ${n.length}`),Y(`b`,null,e.title),Y(`p`,null,e.text),Y(`div`,{class:`tour-btns`},Y(`button`,{class:`btn sm ghost`,onclick:s},_(`Skip`)),r>0?Y(`button`,{class:`btn sm`,onclick:()=>{r--,l()}},_(`Back`)):``,Y(`button`,{class:`btn sm primary`,onclick:()=>{t?s():(r++,l())}},_(t?`Let's go!`:`Next`)))),c()}addEventListener(`resize`,c),l()}var nf={en:`English`,"zh-Hant":`繁體中文`,"zh-Hans":`简体中文`};function rf(e,t){e!==h()&&(t?.(),g(e),location.reload())}function af(){return Y(`div`,{class:`seg lang-seg`,role:`group`,"aria-label":_(`Language`)},...c.map(e=>Y(`button`,{class:e===h()?`on`:``,title:nf[e],onclick:()=>rf(e)},`${e===`en`?`🌐 `:``}${l[e]}`)))}function of(e){return Y(`div`,{class:`seg lang-seg-sm`},...c.map(t=>Y(`button`,{class:t===h()?`on`:``,title:nf[t],onclick:()=>rf(t,e)},l[t])))}var sf=new H;function cf(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;sf.copy(t),sf[r]=0,sf.normalize();let l=.5*o/(o+s),u=1-sf.angleTo(e)/c;return Math.sign(sf[n])===1?u*l:s/(o+s)+l+l*(1-u)}var lf=class e extends Mi{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new H,c=new H,l=new H(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new H,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=cf(m,c,`z`,`y`,i,n),f[a+1]=1-cf(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-cf(m,c,`z`,`y`,i,n),f[a+1]=1-cf(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-cf(m,c,`x`,`z`,i,e),f[a+1]=cf(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-cf(m,c,`x`,`z`,i,e),f[a+1]=1-cf(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-cf(m,c,`x`,`y`,i,e),f[a+1]=1-cf(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=cf(m,c,`x`,`y`,i,e),f[a+1]=1-cf(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},uf=new Map;function df(e){for(let t of uf.values())if(t===e)return!0;return!1}function ff(e,t={}){let n=`${e}|${t.rough??.8}|${t.metal??0}|${t.emissive??``}|${t.ei??0}`,r=uf.get(n);return r||(r=new ea({color:e,roughness:t.rough??.8,metalness:t.metal??0,emissive:t.emissive??0,emissiveIntensity:t.ei??0}),uf.set(n,r)),r}function pf(e){return e.castShadow=!0,e.receiveShadow=!0,e}function X(e,t,n,r,i=0,a=0,o=0,s=.06){let c=pf(new G(new lf(e,t,n,2,Math.min(s,e/2,t/2,n/2)),ff(r)));return c.position.set(i,a+t/2,o),c}function Z(e,t,n,r,i=0,a=0,o=0,s=20){let c=pf(new G(new Fi(e,t,n,s),ff(r)));return c.position.set(i,a+n/2,o),c}function mf(e,t,n=0,r=0,i=0){let a=pf(new G(new Hi(e,20,14),ff(t)));return a.position.set(n,r,i),a}function hf(e,t,n,r=2){let i=new Kn,a=Math.round(e*2/r),o=new Mi(r,.1,r);for(let s=0;s<a;s++)for(let c=0;c<a;c++){let a=new G(o,ff((s+c)%2?t:n,{rough:.9}));a.position.set(-e+r/2+s*r,-.05,-e+r/2+c*r),a.receiveShadow=!0,i.add(a)}return i}function gf(e,t=`#7cc576`){let n=new G(new Fi(e*1.6,e*1.7,.4,48),ff(t,{rough:1}));return n.position.y=-.2,n.receiveShadow=!0,n}function _f(e,t,n=3.2,r=`#ffffff`){let i=new Kn,a=.3;return i.add(X(e*2+a,n,a,t,0,0,-e-a/2,.04)),i.add(X(a,n,e*2,t,-e-a/2,0,0,.04)),i.add(X(e*2+a,.25,.33999999999999997,r,0,0,-e-a/2,.03)),i.add(X(.33999999999999997,.25,e*2,r,-e-a/2,0,0,.03)),i}function vf(e,t,n,r=2.4,i=1.4,a=`#ffffff`){let o=new Kn,s=new G(new Bi(r,i),ff(`#bfe6ff`,{rough:.1,metal:.1,emissive:`#bfe6ff`,ei:.35}));o.add(s);for(let[e,t,n,s]of[[r+.2,.12,0,i/2],[r+.2,.12,0,-i/2],[.12,i,-r/2,0],[.12,i,r/2,0],[.08,i,0,0]]){let r=X(e,t,.08,a,n,s-t/2,.02,.02);o.add(r)}return e===`north`?o.position.set(n,1.8,-t+.01):(o.rotation.y=Math.PI/2,o.position.set(-t+.01,1.8,n)),o}function yf(e,t,n,r=0,i=0){let a=new G(new lf(e,.04,t,2,.02),ff(n,{rough:1}));return a.position.set(r,.02,i),a.receiveShadow=!0,a}function bf(e,t,n=1){let r=new Kn;r.add(Z(.28*n,.22*n,.45*n,`#c97b4a`));for(let e=0;e<5;e++){let t=mf(.28*n,e%2?`#4caf6a`:`#3d9a5c`,Math.cos(e*1.3)*.18*n,.7*n+e%3*.15*n,Math.sin(e*1.3)*.18*n);t.scale.y=1.3,r.add(t)}return r.position.set(e,0,t),r}function xf(e,t,n=1,r=`#59b36b`){let i=new Kn;return i.add(Z(.18*n,.25*n,1.4*n,`#8a5a3b`)),i.add(mf(+n,r,0,2*n,0)),i.add(mf(.75*n,r,.5*n,2.6*n,.2*n)),i.add(mf(.7*n,r,-.45*n,2.5*n,-.25*n)),i.position.set(e,0,t),i}function Sf(e,t,n=`#ffe2a8`,r=1.6){let i=new Kn;i.add(Z(.2,.25,.08,`#444`)),i.add(Z(.04,.04,r,`#444`));let a=Z(.22,.35,.4,n,0,r-.1,0);a.material=ff(n,{emissive:n,ei:.8}),i.add(a);let o=new Ra(n,3,7,1.6);return o.position.set(0,r,0),i.add(o),i.position.set(e,0,t),i}function Q(e,t,n,r,i,a,o,s,c){r.position.x=i,r.position.z=a,r.userData.objectId=e;let l=c??[i,a+s/2+.6];return{id:e,label:t,actions:n,mesh:r,footprint:{x:i,z:a,w:o,d:s},use:new H(l[0],0,l[1]),face:new H(i,0,a)}}function $(...e){let t=new Kn;for(let n of e)t.add(n);return t}var Cf=(e,t,n,r,i,a={})=>{let o=new G(new Hi(e,16,12),ff(t,a));return o.position.set(n,r,i),o},wf=(e,t,n,r,i,a,o)=>{let s=new G(new Mi(e,t,n),ff(r,{rough:.6}));return s.position.set(i,a,o),s};function Tf(e){let t=new W(e),n={h:0,s:0,l:0};return t.getHSL(n),`#${new W().setHSL((n.h+.5)%1,Math.max(.65,n.s),.6).getHexString()}`}function Ef(e,t){let n=new W(e),r={h:0,s:0,l:0};return n.getHSL(r),`#${new W().setHSL(r.h,r.s,Math.min(.85,r.l+t)).getHexString()}`}function Df(e,t,n){e.children.filter(e=>e.userData.basicEye).forEach(e=>e.removeFromParent());let r=t.eyes??`#5b3a1e`;for(let i of[-1,1]){let a=i*.095,o=Cf(.062,`#ffffff`,a,.025,.222,{rough:.3});o.scale.z=.55,e.add(o,Cf(.04,r,a,.02,.252,{rough:.25}),Cf(.021,`#111111`,a,.02,.27,{rough:.2})),e.add(Cf(.013,`#ffffff`,a+.016,.042,.279,{emissive:`#ffffff`,ei:1}));let s=wf(.09,.02,.025,t.hair,a,.115,.245);if(s.rotation.z=-i*.14,e.add(s),n===`female`){let t=wf(.085,.016,.02,`#1b1b1b`,a+i*.01,.07,.262);t.rotation.z=i*.22,e.add(t)}let c=Cf(.06,t.skin,i*.262,0,0);c.scale.set(.45,1,.8),e.add(c)}e.add(Cf(.03,t.skin,0,-.02,.27,{rough:.5}))}function Of(e,t,n,r){let i=new G(new Ui(.14,.035,8,20),ff(`#ffffff`,{rough:.6}));i.rotation.x=Math.PI/2,i.position.y=1.5;let a=new G(new Fi(.256*n.build,.256*n.build,.07,20),ff(r,{rough:.5}));a.scale.z=.76,a.position.y=1.25;let o=new G(new Fi(.255*n.build,.255*n.build,.05,20),ff(`#2a2a2a`,{rough:.4}));o.position.y=.98;let s=wf(.07,.05,.02,`#ffd84d`,0,.98,.255*n.build);s.material=ff(`#ffd84d`,{metal:.8,rough:.25}),e.add(i,a,o,s);for(let e of[t.legL,t.legR]){let t=wf(.22,.05,.34,`#ffffff`,0,-.9,.05),n=wf(.12,.03,.12,r,0,-.78,.13);e.add(t,n)}}function kf(e,t,n,r){let i=`#2b2d42`;switch(n.accessory??`backpack`){case`backpack`:{let t=new G(new Ni(.17,.2,4,12),ff(r,{rough:.6}));t.scale.set(1.1,1,.55),t.position.set(0,1.2,-.27);let n=wf(.22,.14,.06,Ef(r,.15),0,1.08,-.37);e.add(t,n);for(let t of[-.13,.13])e.add(wf(.05,.5,.04,i,t,1.25,.17));break}case`headphones`:{let e=new G(new Ui(.3,.025,8,24,Math.PI),ff(i,{rough:.4}));e.position.y=.02,e.rotation.y=Math.PI/2,t.add(e);for(let e of[-1,1]){let n=new G(new Fi(.085,.085,.07,16),ff(r,{rough:.4}));n.rotation.z=Math.PI/2,n.position.set(e*.29,0,0),t.add(n)}break}case`cap`:{let e=new G(new Hi(.295,20,12,0,Math.PI*2,0,Math.PI/2),ff(r,{rough:.6}));e.position.y=.06;let n=wf(.34,.03,.22,r,0,.08,.3);t.add(e,n,Cf(.03,`#ffffff`,0,.355,0));break}}}function Af(e){let t=new si({color:`#fff1b8`,side:1}),n=[];e.traverse(e=>{e instanceof G&&!e.userData.rim&&(e.geometry.computeBoundingSphere(),(e.geometry.boundingSphere?.radius??0)>.1&&n.push(e))});for(let e of n){let n=new G(e.geometry,t);n.scale.setScalar(1.08),n.userData.rim=!0,e.add(n)}}function jf(e,t,n,r){let i=Tf(n.shirt);Df(t.head,n,r),Of(e,t,n,i),kf(e,t.head,n,i),Af(e)}function Mf(){let e=new Kn,t=new zi(.085),n=new ea({color:`#ffe58a`,emissive:`#ffcf3d`,emissiveIntensity:2}),r=[0,1,2].map(()=>new G(t,n));return e.add(...r),{group:e,update(e){r.forEach((t,n)=>{let r=e*1.2+n*Math.PI*2/3;t.position.set(Math.cos(r)*.6,1.1+Math.sin(e*2+n)*.35,Math.sin(r)*.6),t.rotation.y=e*3,t.scale.setScalar(.7+Math.sin(e*4+n*2)*.3)})}}}function Nf(e,t){return`#${new W(e).multiplyScalar(t).getHexString()}`}function Pf(e,t,n){let r=new G(new Ni(e,t,6,12),ff(n,{rough:.7}));return r.castShadow=!0,r}function Ff(e,t,n,r,i){let a=new Kn,o=Pf(e,t,n);return o.position.y=-t/2-e*.4,a.add(o),a.position.set(r,i,0),a}function If(e,t,n=!1){let r=new Kn,i=new Kn;r.add(i);let a,o=new G(new Pi(.42,24),new si({color:0,transparent:!0,opacity:.18,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.y=.01,r.add(o);let s=n?Mf():null;s&&r.add(s.group);function c(e,t){i.clear();let r=e.build,o=Ff(.12*r,.5,e.pants,-.13*r,.82),s=Ff(.12*r,.5,e.pants,.13*r,.82),c=new Hi(.13,12,8);for(let e of[o,s]){let t=new G(c,ff(`#2b2b2b`));t.scale.set(1,.6,1.4),t.position.set(0,-.82,.05),e.add(t)}let d=t===`female`,f=Pf(.25*r,.42,e.shirt);f.position.y=1.18,f.scale.set(d?.84:1.1,1,d?.72:.78);let p=new G(new Fi((d?.235:.24)*r,(d?.31:.25)*r,.2,14),ff(e.pants));p.position.y=.88,p.castShadow=!0;let m=(d?.29:.36)*r,h=Ff((d?.068:.08)*r,.42,e.shirt,-m,1.4),g=Ff((d?.068:.08)*r,.42,e.shirt,m,1.4);for(let t of[h,g]){let n=new G(new Hi(.075,10,8),ff(e.skin));n.position.y=-.6,t.add(n)}let _=new Kn;_.position.y=1.78;let v=new G(new Hi(.27,24,18),ff(e.skin,{rough:.6}));v.castShadow=!0,v.scale.set(1,1.05,.95),_.add(v);let y=new Hi(.035,8,6);for(let e of[-.09,.09]){let t=new G(y,ff(`#1b1b1b`,{rough:.3}));t.userData.basicEye=!0,t.position.set(e,.03,.245),_.add(t)}let b=new G(new Ui(.06,d?.016:.012,6,12,Math.PI),ff(d?`#c4506e`:`#8a3b3b`));b.rotation.z=Math.PI,b.position.set(0,-.07,.25),_.add(b);for(let e of[-.14,.14]){let t=new G(new Pi(.035,10),new si({color:`#ff8fa3`,transparent:!0,opacity:.5}));t.position.set(e,-.04,.245),_.add(t)}_.add(l(e));let x=u(e);x&&_.add(x),i.add(o,s,p,f,h,g,_),a={legL:o,legR:s,armL:h,armR:g,torso:f,head:_},n&&jf(i,a,e,t)}function l(e){let t=new Kn,n=ff(e.hair,{rough:.85}),r=(e,t,r,i=n)=>{let a=new G(new Hi(e,22,14,0,Math.PI*2,0,Math.PI*t),i);return a.rotation.x=r,a.castShadow=!0,a},i=(e,t,r,i,a=1,o=1,s=1)=>{let c=new G(new Hi(e,12,10),n);return c.position.set(t,r,i),c.scale.set(a,o,s),c.castShadow=!0,c};switch(e.hairStyle){case`buzz`:t.add(r(.276,.42,-.35,ff(Nf(e.hair,.75),{rough:1})));break;case`short`:t.add(r(.292,.5,-.3));for(let e=0;e<5;e++){let r=new G(new Ii(.07,.17,8),n);r.position.set(-.14+e*.07,.25-Math.abs(e-2)*.02,.1-Math.abs(e-2)*.03),r.rotation.set(.5,0,(2-e)*.25),t.add(r)}break;case`long`:t.add(r(.293,.55,-.2)),t.add(i(.24,0,-.18,-.13,1.18,1.7,.55));for(let e of[-.235,.235])t.add(i(.09,e,-.2,.05,1,2.6,.9));t.add(i(.12,-.08,.17,.2,1.6,.5,.6));break;case`bun`:{t.add(r(.284,.55,-.15)),t.add(i(.15,0,.32,-.08));let e=new G(new Ui(.1,.022,8,18),ff(`#ff6fa8`,{rough:.5}));e.position.set(0,.22,-.05),e.rotation.x=Math.PI/2-.3,t.add(e);break}case`curly`:t.add(r(.28,.5,-.25));for(let e=0;e<16;e++){let n=e/16*Math.PI*2;t.add(i(.11,Math.cos(n)*.24,.08+Math.sin(e*2.1)*.06,Math.sin(n)*.22-.05))}for(let e=0;e<5;e++)t.add(i(.11,Math.cos(e*1.26)*.12,.27,Math.sin(e*1.26)*.12-.02))}return t}function u(e){let t=e.glasses??(e.accessory===`glasses`?`round`:`none`);if(t===`none`)return null;let n=new Kn,r=ff(t===`sun`?`#111111`:`#2b2d42`,{rough:.3,metal:.2});for(let e of[-.095,.095]){if(t===`square`)for(let[t,i,a,o]of[[.15,.022,0,.055],[.15,.022,0,-.055],[.022,.13,-.066,0],[.022,.13,.066,0]]){let s=new G(new Mi(t,i,.02),r);s.position.set(e+a,.025+o,.29),n.add(s)}else{let t=new G(new Ui(.068,.013,8,22),r);t.position.set(e,.025,.29),n.add(t)}if(t===`sun`){let t=new G(new Pi(.064,22),new ea({color:`#1a1a2a`,roughness:.1,metalness:.6}));t.position.set(e,.025,.291),n.add(t)}let i=new G(new Mi(.015,.015,.2),r);i.position.set(Math.sign(e)*.25,.04,.15),n.add(i)}let i=new G(new Mi(.06,.014,.014),r);return i.position.set(0,.04,.29),n.add(i),n}return c(e,t),{root:r,setLook:c,head:()=>a.head.getWorldPosition(new H).add(new H(0,.45,0)),update(e,t,n){s?.update(t);let r=a,o=0,c=0;switch(r.armL.rotation.set(0,0,.08),r.armR.rotation.set(0,0,-.08),i.rotation.set(0,0,0),i.position.y=0,r.head.rotation.set(0,0,0),n){case`walk`:o=Math.sin(t*9)*.6,c=Math.abs(Math.sin(t*9))*.05;break;case`busy`:r.armL.rotation.x=-.9+Math.sin(t*5)*.15,r.armR.rotation.x=-.9-Math.sin(t*5)*.15,r.head.rotation.x=.2;break;case`dance`:c=Math.abs(Math.sin(t*6))*.12,r.armL.rotation.z=2.4+Math.sin(t*6)*.4,r.armR.rotation.z=-2.4+Math.cos(t*6)*.4,i.rotation.y=Math.sin(t*3)*.5;break;case`sit`:i.position.y=-.35,r.legL.rotation.x=-1.4,r.legR.rotation.x=-1.4;break;case`idle`:c=Math.sin(t*2)*.01,r.head.rotation.y=Math.sin(t*.7)*.25}n!==`sit`&&(r.legL.rotation.x=o,r.legR.rotation.x=-o),n===`walk`&&(r.armL.rotation.x=-o*.8,r.armR.rotation.x=o*.8),i.position.y+=c}}}var Lf=()=>Md(`#overlay`);function Rf(e,t,n){Lf().replaceChildren(Y(`div`,{class:`scrim title-screen`},Y(`div`,{class:`title-card`},Y(`div`,{class:`logo`},Y(`span`,null,_(`Life`)),Y(`span`,{class:`accent`},_(`Sim`))),Y(`p`,{class:`tagline`},_(`Every day is a choice. Every choice shapes a life.`)),Y(`div`,{class:`title-btns`},e?Y(`button`,{class:`btn primary big`,onclick:n},_(`▶ Continue life`)):``,Y(`button`,{class:`btn ${e?``:`primary`} big`,onclick:t},_(`✨ Start a new life`))),af(),Y(`div`,{class:`how`},Y(`div`,null,_(`🗓️ Plan each day`)),Y(`div`,null,_(`👆 Tap people & things`)),Y(`div`,null,_(`📈 Grow 5 attributes`)),Y(`div`,null,_(`📓 Learn life lessons`))))))}var zf={morning:_(`🌅 Morning`),afternoon:_(`☀️ Afternoon`),evening:_(`🌇 Evening`),night:_(`🌙 Night`)};function Bf(e){let t=`female`,n={skin:sd[1],hair:cd[1],hairStyle:`long`,shirt:ld[4],pants:ud[0],build:1,accessory:`backpack`,eyes:dd[0]},r=Y(`div`,{class:`preview`}),i=new Cl({antialias:!0,alpha:!0});i.setPixelRatio(Math.min(devicePixelRatio,2)),i.toneMapping=4;let a=new tr,o=new Ia(32,1,.1,50);o.position.set(0,1.55,4.6),o.lookAt(0,1.1,0),a.add(new wa(`#ffffff`,`#6a5acd`,1.4));let s=new Va(`#fff1dc`,2.2);s.position.set(2,4,3),a.add(s);let c=new G(new Fi(.9,1,.15,40),new ea({color:`#3a4378`,roughness:.5}));c.position.y=-.075,a.add(c);let l=If(n,t,!0);a.add(l.root),r.append(i.domElement);let u=!0,d=performance.now(),f=()=>{if(!u)return;let e=(performance.now()-d)/1e3,t=r.clientWidth||300,n=r.clientHeight||300;i.setSize(t,n,!1),o.aspect=t/n,o.updateProjectionMatrix(),l.root.rotation.y=Math.sin(e*.5)*.35,l.update(.016,e,Math.floor(e/4)%3==2?`dance`:`idle`),i.render(a,o),requestAnimationFrame(f)};requestAnimationFrame(f);let p=()=>l.setLook(n,t),m=(e,t)=>Y(`div`,{class:`swatches`},...e.map(e=>{let r=Y(`button`,{class:`swatch ${n[t]===e?`on`:``}`,style:`background:${e}`,onclick:()=>{n[t]=e,p(),r.parentElement.querySelectorAll(`.swatch`).forEach(e=>e.classList.remove(`on`)),r.classList.add(`on`)}});return r})),h=Y(`input`,{class:`name`,value:`Alex`,maxlength:14,placeholder:_(`Your name`)}),g=(e,t,n,r)=>{let i=Y(`div`,{class:`seg`}),a=()=>i.replaceChildren(...e.map(e=>Y(`button`,{class:t()===e?`on`:``,onclick:()=>{n(e),p(),a()}},r(e))));return a(),Object.assign(i,{redraw:a})},v=!1,y=g(fd,()=>n.hairStyle,e=>{n.hairStyle=e,v=!0},Vu);Lf().replaceChildren(Y(`div`,{class:`scrim creator`},Y(`div`,{class:`creator-card card`},Y(`h2`,null,_(`Create your teen`)),Y(`p`,{class:`muted`},_(`You start at 14, in your first year of high school.`)),Y(`div`,{class:`creator-body`},r,Y(`div`,{class:`creator-form`},Y(`label`,{class:`field`},_(`Name`),h),Y(`div`,{class:`field`,role:`group`},_(`Gender`),g([`female`,`male`],()=>t,e=>{t=e,v||(n.hairStyle=e===`female`?`long`:`short`,y.redraw())},e=>_(e===`female`?`♀ Female`:`♂ Male`))),Y(`div`,{class:`field`,role:`group`},_(`Skin`),m(sd,`skin`)),Y(`div`,{class:`field`,role:`group`},_(`Hair`),m(cd,`hair`)),Y(`div`,{class:`field`,role:`group`},_(`Eyes`),m(dd,`eyes`)),Y(`div`,{class:`field`,role:`group`},_(`Style`),y),Y(`div`,{class:`field`,role:`group`},_(`Glasses`),g([`none`,`round`,`square`,`sun`],()=>n.glasses??`none`,e=>n.glasses=e,e=>({none:_(`None`),round:_(`👓 Round`),square:_(`🤓 Square`),sun:_(`🕶️ Shades`)})[e])),Y(`div`,{class:`field`,role:`group`},_(`Top`),m(ld,`shirt`)),Y(`div`,{class:`field`,role:`group`},_(`Bottoms`),m(ud,`pants`)),Y(`div`,{class:`field`,role:`group`},_(`Extra`),g([`backpack`,`headphones`,`cap`,`none`],()=>n.accessory??`none`,e=>n.accessory=e,e=>({backpack:_(`🎒 Backpack`),headphones:_(`🎧 Phones`),cap:_(`🧢 Cap`),glasses:_(`👓 Glasses`),none:_(`None`)})[e]??e)),Y(`div`,{class:`field`,role:`group`},_(`Build`),g([`0.9`,`1`,`1.12`],()=>String(n.build),e=>n.build=Number(e),e=>({"0.9":_(`Slim`),1:_(`Average`),"1.12":_(`Broad`)})[e]??e)))),Y(`button`,{class:`btn primary big`,onclick:()=>{u=!1,i.dispose(),e({name:(h.value||`Alex`).trim(),gender:t,look:{...n}})}},_(`Begin life →`)))))}function Vf(e,t,n){let r=xd(e),i=Dd(e,r),a=new Map(i),o=Y(`div`,{class:`plan-cols`}),s=Y(`button`,{class:`btn primary big`,disabled:!0,onclick:()=>{wd(e,r.map(e=>a.get(e))),t()}},_(`Start the day →`)),c=r.length===3,l=Y(`div`,{class:`plan-goals`}),u=null,d=()=>r.find(e=>!a.has(e))??null,f=()=>{o.replaceChildren(...r.map(t=>{let n=Sd(e,t);if(!a.has(t)){let e=n.find(e=>e.required);(e||n.length===1)&&a.set(t,e??n[0])}let r=a.get(t);return Y(`div`,{class:`plan-col ${u===t?`open`:``} ${r?`picked`:``}`},Y(`button`,{class:`plan-col-head`,"aria-expanded":String(u===t),onclick:()=>{u=u===t?null:t,f()}},Y(`h3`,null,zf[t]),Y(`span`,{class:`pc-pick`},r?`${r.icon} ${r.label}`:_(`Choose…`)),Y(`span`,{class:`chev`},`▾`)),...n.map(e=>{let n=r===e||r?.label===e.label&&r?.scene===e.scene,o=i.get(t),s=o?.suggestedFor&&o.scene===e.scene&&o.label===e.label;return Y(`button`,{class:`plan-card ${n?`on`:``} risk${e.risk}`,onclick:()=>{a.set(t,e),u=d(),f()}},Y(`div`,{class:`pc-top`},Y(`span`,{class:`pc-icon`},e.icon),Y(`b`,null,e.label)),s?Y(`span`,{class:`pc-suggest`},_(`✨ Suggested: boosts your {attr}`,{attr:Wf(o.suggestedFor)})):``,Y(`small`,null,e.desc),Y(`div`,{class:`pc-tags`},...e.gains.map(e=>Y(`span`,{class:`tag`},e)),e.risk>=2?Y(`span`,{class:`tag bad`},e.risk===3?_(`⚠️ High risk`):_(`⚠️ Risky`)):``))}))})),s.disabled=r.some(e=>!a.has(e)),p()},p=()=>{let t=r.filter(e=>a.has(e)).map(e=>a.get(e)),n=Xu({...e,plan:t.map(({scene:e,slot:t,label:n,withNpc:r})=>({scene:e,slot:t,label:n,withNpc:r}))}),i=r.length-t.length;l.replaceChildren(Y(`div`,{class:`plan-goals-head`},Y(`b`,null,_(`🎯 Today's goals`)),Y(`span`,{class:`muted`},_(`{n} goals`,{n:n.length}))),Y(`div`,{class:`plan-goals-list`},...n.map(e=>Y(`div`,{class:`plan-goal`},Y(`span`,{class:`pg-icon`},e.icon),Y(`span`,{class:`pg-text`},_(e.text)),Y(`span`,{class:`pg-where`},e.scene?_(`📍 {place}`,{place:Iu(e.scene)}):_(`📍 anywhere`))))),i?Y(`p`,{class:`plan-goals-note`},_(`Pick {n} more to see every goal.`,{n:i})):``)};f(),u=d(),f(),Lf().replaceChildren(Y(`div`,{class:`scrim planner`},Y(`div`,{class:`card plan-card-wrap`},Y(`div`,{class:`plan-tools`},Y(`button`,{class:`btn sm`,onclick:()=>Ud(e)},_(`📊 My life`)),of(n.save),Y(`button`,{class:`btn sm ghost`,onclick:n.quit},_(`💾 Save & quit`))),Y(`div`,{class:`plan-head`},Y(`h2`,null,_(`Day {day} · {v}`,{day:e.day,v:_(c?`School day`:`Weekend`)})),Y(`span`,{class:`muted`},_(`Age {floor} · {money} · Pick one plan for each part of the day`,{floor:Math.floor(e.player.age),money:Nd(e.money)})),Y(`p`,{class:`aim`},_(`🎯 Grow all five — 💪 Physical ✨ Appearance 🧠 Intelligence 💛 EQ 💰 Assets. Each place grows different ones, and each plan comes with goals for the day.`)),Y(`div`,{class:`aim-stats`},...Dl.map(t=>Y(`span`,{class:`tag`},`${Hd[t].icon} ${Math.round(e.player.attrs[t])}`)),Y(`span`,{class:`tag`},`💰 ${Nd(Al(e))}`))),l,o,s)))}function Hf(e,t){let n=e.report.attrsBefore,r=Dl.map(t=>{let r=e.player.attrs[t]-n[t];return Y(`div`,{class:`sum-row`},Y(`span`,null,`${Hd[t].icon} ${Hd[t].label}`),Y(`b`,null,e.player.attrs[t].toFixed(1)),Y(`span`,{class:r>=0?`pos`:`neg`},`${r>=0?`+`:``}${r.toFixed(1)}`))}),i=Al(e)-e.report.moneyBefore;r.push(Y(`div`,{class:`sum-row`},Y(`span`,null,_(`💰 Net worth`)),Y(`b`,null,Nd(Al(e))),Y(`span`,{class:i>=0?`pos`:`neg`},`${i>=0?`+`:``}${Nd(i)}`))),Lf().replaceChildren(Y(`div`,{class:`scrim`},Y(`div`,{class:`card summary`},Y(`div`,{class:`card-icon`},`🌙`),Y(`h2`,null,_(`End of day {v}`,{v:e.day-1})),Y(`div`,{class:`sum-grid`},...r),e.dailyGoals.length?Y(`div`,{class:`goal-list big`},...e.dailyGoals.map(e=>Y(`div`,{class:`goal ${e.done?`done`:``}`},Y(`span`,null,e.done?`✅`:`❌`),Y(`span`,{class:`goal-text`},_(e.text))))):``,Y(`p`,{class:`muted center`},_(`⭐ {length}/{length2} goals today · {stars} stars this life`,{length:e.dailyGoals.filter(e=>e.done).length,length2:e.dailyGoals.length,stars:e.stars})),e.report.lines.length?Y(`ul`,{class:`log`},...e.report.lines.slice(-6).map(e=>Y(`li`,null,e))):``,...e.report.lessons.map(e=>Id[e]).filter(Boolean).map(e=>Y(`div`,{class:`lesson-pop new`},Y(`div`,{class:`lp-head`},_(`📓 Lesson learned`)),Y(`b`,null,`${e.icon} ${e.title}`))),Y(`button`,{class:`btn primary big`,onclick:t},_(`Next day →`)))))}function Uf(e,t){let n=e.player.attrs,r=e.npcs.filter(e=>e.friendship>=30),i=Hl(e);Lf().replaceChildren(Y(`div`,{class:`scrim`},Y(`div`,{class:`card end`},Y(`div`,{class:`card-icon`},`🕊️`),Y(`h2`,null,`${e.player.name}, ${Math.floor(e.player.age)}`),Y(`p`,{class:`muted`},_(`Passed away from {v}.`,{v:e.causeOfDeath??_(`unknown causes`)})),Y(`div`,{class:`legacy`},Y(`small`,null,_(`Legacy score`)),Y(`b`,null,String(i))),Y(`div`,{class:`sum-grid`},...[`physical`,`appearance`,`intelligence`,`eq`].map(e=>Y(`div`,{class:`sum-row`},Y(`span`,null,`${Hd[e].icon} ${Hd[e].label}`),Y(`b`,null,n[e].toFixed(0)))),Y(`div`,{class:`sum-row`},Y(`span`,null,_(`💰 Net worth`)),Y(`b`,null,`${Nd(Al(e))} (${Math.round(jl(e))})`)),Y(`div`,{class:`sum-row`},Y(`span`,null,_(`👥 Friends`)),Y(`b`,null,String(r.length))),Y(`div`,{class:`sum-row`},Y(`span`,null,_(`📓 Lessons`)),Y(`b`,null,`${e.lessons.length}/${Fd.length}`))),Y(`h4`,null,_(`Your life`)),Y(`ul`,{class:`log tall`},...e.log.map(e=>Y(`li`,{class:e.tone},Y(`b`,null,_(`Age {floor}`,{floor:Math.floor(e.age)})),` `,e.text))),Y(`button`,{class:`btn primary big`,onclick:t},_(`Live another life`)))))}var Wf=e=>e===`assets`?_(`Assets`):Lu(e);function Gf(e){return $(X(.9,.22,2,`#2b2d42`),X(.7,.04,1.8,`#4a4e69`,0,.22,.05),X(.08,1.2,.08,`#8d99ae`,-.4,0,-.9),X(.08,1.2,.08,`#8d99ae`,.4,0,-.9),X(.9,.08,.08,`#8d99ae`,0,1,-.75),X(.9,.32,.25,e,0,1.2,-.9))}function Kf(e,t,n){let r=yf(.8,1.9,e,t,n);return r.position.y+=.01,r}var qf=()=>{let e=new Kn;e.add(hf(8,`#4b5563`,`#424a57`,2),_f(8,`#3fb6a8`,3.4,`#f4f1de`)),e.add(vf(`north`,8,-4.8,2.6,1.2),vf(`west`,8,-4.6,2.4,1.2));let t=[yf(5,8,`#d9a066`,5.5,-4),yf(2.4,3,`#e07a5f`,5.5,-5.9),yf(2.4,.06,`#ffffff`,5.5,-4.4)];for(let e of t.slice(1))e.position.y+=.01;e.add(...t),e.add(yf(5,3,`#a7c4a0`,-4,4.6),Kf(`#9b5de5`,-5.5,4.6),Kf(`#00bbf9`,-2.6,4.6)),e.add(X(3.2,.6,.05,`#f15bb5`,.4,2.4,-7.97),X(2.6,.12,.06,`#ffffff`,.4,2.6,-7.95,.02));let n=new G(new Mi(.04,1.6,3.2),new ea({color:`#dfefff`,metalness:.9,roughness:.05}));n.position.set(-7.96,1.4,4.6),e.add(n),e.add(X(.05,.9,.7,`#fee440`,-7.97,1.4,.2),X(.05,.9,.7,`#f15bb5`,-7.97,1.4,-.7)),e.add(bf(-7.2,-7.2),bf(7.3,7.2,.8));for(let[t,n]of[[-2.6,`#ef476f`],[-2.1,`#ffd166`],[-1.6,`#06d6a0`]])e.add(mf(.18,n,t,.18,-7.6),X(.2,.12,.05,`#222`,t,.32,-7.6,.02));let r=[],i=$(X(.4,.45,1.5,`#2b2d42`,0,0,.2),X(.45,.1,1.5,`#e63946`,0,.45,.2),X(.08,1.2,.08,`#8d99ae`,-.55,0,-.5),X(.08,1.2,.08,`#8d99ae`,.55,0,-.5),Z(.03,.03,1.6,`#c0c0c0`,0,.35,-.5,8),Z(.25,.25,.08,`#222`,-.7,1.11,-.5,16),Z(.25,.25,.08,`#222`,.7,1.11,-.5,16));for(let e of[4,5,6])i.children[e].rotation.z=Math.PI/2;r.push(Q(`benchPress`,_(`Bench Press`),[`workout`],i,-5,-5.6,1.6,2,[-3.7,-5.4]));let a=$(X(2.6,.15,.6,`#2b2d42`),X(2.6,.08,.5,`#555`,0,.55,0),X(2.6,.08,.5,`#555`,0,.95,0));for(let e of[-1.25,1.25])a.add(X(.08,1,.55,`#2b2d42`,e,0,0));[`#ef476f`,`#ffd166`,`#06d6a0`,`#118ab2`,`#073b4c`].forEach((e,t)=>{let n=-1+t*.5;for(let t of[.63,1.03])a.add(X(.12,.16,.16,e,n-.13,t,0,.04)),a.add(X(.12,.16,.16,e,n+.13,t,0,.04)),a.add(X(.16,.04,.04,`#bbb`,n,t+.06,0,.01))}),a.rotation.y=Math.PI/2,r.push(Q(`dumbbells`,_(`Dumbbell Rack`),[`workout`],a,-7.55,-1.4,.7,2.6,[-6.5,-1.4])),r.push(Q(`treadmillA`,_(`Treadmill`),[`treadmill`],Gf(`#e63946`),-1.4,-6.4,.9,2,[-1.4,-4.8])),r.push(Q(`treadmillB`,_(`Treadmill`),[`treadmill`],Gf(`#118ab2`),.8,-6.4,.9,2,[.8,-4.8]));let o=$(X(.6,.12,.6,`#2b2d42`),Z(.07,.09,3,`#8d99ae`,0,0,-.1,10),X(1.6,1,.08,`#ffffff`,0,2.7,0),X(.6,.45,.09,`#e63946`,0,2.8,0,.01),X(.5,.35,.1,`#ffffff`,0,2.85,0,.01)),s=new G(new Ui(.25,.025,6,16),new ea({color:`#ff6b35`}));s.rotation.x=Math.PI/2,s.position.set(0,2.85,.32),o.add(s),o.add(mf(.14,`#e76f2e`,.5,.14,.6)),r.push(Q(`hoop`,_(`Basketball Hoop`),[`basketball`],o,5.5,-7.4,1.6,.8,[5.5,-3.8]));let c=$(X(.7,.12,.25,`#7b2cbf`,0,0,0),Z(.09,.09,.7,`#ff99c8`,0,.21,0,10));c.children[1].rotation.z=Math.PI/2,c.add(Kf(`#ff99c8`,0,1.2)),r.push(Q(`yoga`,_(`Yoga Mat`),[`yoga`],c,-4,3.4,.8,.3,[-4,4.6]));let l=$(X(.5,.9,.45,`#cfd8dc`),X(.55,.12,.5,`#b0bec5`,0,.9,0),Z(.02,.02,.1,`#888`,.1,1.02,.1,6)),u=new G(new Hi(.05,8,6),new ea({color:`#8fd3ff`,emissive:`#5ab4ff`,emissiveIntensity:.4,transparent:!0,opacity:.8}));return u.position.set(.05,1.12,.12),l.add(u),l.rotation.y=Math.PI/2,r.push(Q(`fountain`,_(`Water Fountain`),[`water`],l,-7.7,1.6,.5,.6,[-6.9,1.6])),{id:`gym`,title:_(`Gym`),root:e,objects:r,half:8,spawn:new H(1,0,6),npcSpots:[new H(-3,0,1.2),new H(3,0,2),new H(5.2,0,4),new H(-3.4,0,-3),new H(4.2,0,-1.2),new H(0,0,3)],lighting:`indoor`,crowd:[`sporty`,`popular`,`mentor`],update(e){u.scale.setScalar(1+Math.sin(e*6)*.25)}}},Jf=({ownedItems:e})=>{let t=new Kn;t.add(hf(7,`#e9d6b9`,`#dcc5a3`,1.75),_f(7,`#f6c7a8`,3.2,`#fff4e6`)),t.add(vf(`north`,7,-2.5),vf(`north`,7,3),vf(`west`,7,1.5)),t.add(yf(4,3,`#7aa6d8`,1,1.5),bf(-6.3,-6.3),bf(6.2,-6.3,.8),Sf(-6.2,3.5));let n=[],r=e.includes(`comfyBed`),i=$(X(2.2,.45,3,r?`#6b4f9e`:`#8b6a4e`),X(2,.3,2.8,r?`#efe7ff`:`#f3efe6`,0,.45,.05),X(2,.22,1.9,r?`#9b7fd4`:`#6fa8dc`,0,.72,.5),X(1.6,.25,.55,`#ffffff`,0,.75,-1),X(2.2,1.2,.2,r?`#4b3570`:`#6e523b`,0,0,-1.5));n.push(Q(`bed`,_(r?`Comfy Bed`:`Bed`),[`nap`,`scroll`],i,-4.8,-4.8,2.2,3.2,[-3.3,-4.4]));let a=$(X(3.4,.95,.9,`#f4f1ea`),X(3.5,.08,1,`#5b6270`,0,.95,0),X(1,2.1,.9,`#dfe6ee`,2.2,0,0),Z(.18,.18,.05,`#bbb`,-.8,1.03,0),Z(.18,.18,.05,`#bbb`,-.3,1.03,0),X(.06,.5,.06,`#999`,2.65,1.1,.46));n.push(Q(`kitchen`,_(`Kitchen`),[`eat`,`junk`],a,1.5,-6.3,4.4,1));let o=$(X(1.5,.15,1.5,`#ffffff`),X(1.5,2.3,.08,`#cfe8ff`,0,.15,.71),Z(.03,.03,2.2,`#c0c0c0`,-.6,.15,-.6),mf(.14,`#c0c0c0`,-.45,2.25,-.55));o.children[1].material=new ea({color:`#cfe8ff`,transparent:!0,opacity:.35}),n.push(Q(`shower`,_(`Shower`),[`shower`],o,-6,4.8,1.5,1.5,[-4.8,4.8]));let s=$(X(2,.08,1,`#a9774f`,0,.75,0),X(.08,.75,.9,`#8a5f3e`,-.9,0,0),X(.08,.75,.9,`#8a5f3e`,.9,0,0),X(.5,.06,.35,`#f5f5f5`,-.4,.83,.1),X(.25,.3,.2,`#e85d75`,.6,.83,-.2),X(.6,.9,.6,`#3b4a6b`,0,0,.9));n.push(Q(`desk`,_(`Study Desk`),[`homework`,`callFamily`],s,5.4,-3,2,1.2,[5.4,-1.6]));let c=$(X(2.8,.5,1,`#5aa17f`),X(2.8,.7,.3,`#4c8c6d`,0,.3,-.4),X(.3,.75,1,`#4c8c6d`,-1.3,0,0),X(.3,.75,1,`#4c8c6d`,1.3,0,0),X(.6,.15,.6,`#ffd166`,-.6,.5,.05));if(n.push(Q(`couch`,_(`Couch`),[`videoGames`,`scroll`,`callFamily`],c,1,1,2.8,1,[1,2.2])),e.includes(`tv`)){let e=$(X(1.6,.5,.5,`#333`),X(2.4,1.3,.1,`#111`,0,.55,0)),t=new G(new Bi(2.2,1.15),new ea({color:`#5fd3ff`,emissive:`#3aa0ff`,emissiveIntensity:.7}));t.position.set(0,1.2,.06),e.add(t),n.push(Q(`tv`,_(`Big TV`),[`watchTv`,`videoGames`],e,1,4.6,2.4,.6,[1,2.9])),e.rotation.y=Math.PI}if(e.includes(`bookshelf`)){let e=$(X(1.8,2.2,.5,`#7a5236`)),t=[`#e76f51`,`#2a9d8f`,`#e9c46a`,`#264653`,`#f4a261`,`#8ab17d`];for(let n=0;n<3;n++)for(let r=0;r<6;r++)e.add(X(.2,.5,.35,t[(r+n)%6],-.6+r*.24,.2+n*.68,.1,.02));n.push(Q(`bookshelf`,_(`Bookshelf`),[`read`],e,-6.6,-.8,.5,1.8,[-5.6,-.8])),e.rotation.y=Math.PI/2}if(e.includes(`treadmill`)){let e=$(X(.9,.2,2,`#333`),X(.7,.04,1.8,`#555`,0,.2,0),X(.08,1.2,.08,`#777`,-.4,0,-.9),X(.08,1.2,.08,`#777`,.4,0,-.9),X(.9,.3,.25,`#e63946`,0,1.2,-.9));n.push(Q(`treadmill`,_(`Treadmill`),[`treadmill`],e,5.6,3.5,.9,2,[4.4,3.5]))}if(e.includes(`computer`)){let e=$(X(.9,.6,.08,`#222`,0,.83,-.3)),r=new G(new Bi(.8,.5),new ea({color:`#9be7ff`,emissive:`#59c3ff`,emissiveIntensity:.6}));r.position.set(0,1.13,-.25),e.add(r),e.position.set(5.4,0,-3),t.add(e),n.find(e=>e.id===`desk`).actions.push(`onlineCourse`,`videoGames`)}if(e.includes(`mirror`)){let e=$(X(1,1.9,.1,`#d4af37`)),t=new G(new Bi(.8,1.7),new ea({color:`#dfefff`,metalness:.9,roughness:.05}));t.position.set(0,.95,.06),e.add(t),n.push(Q(`mirror`,_(`Mirror`),[`groom`,`practiceSpeech`],e,-2,-6.8,1,.2,[-2,-5.9]))}else n.find(e=>e.id===`shower`).actions.push(`groom`);return{id:`home`,title:_(`Home`),root:t,objects:n,half:7,spawn:new H(3,0,4),npcSpots:[new H(-1,0,3)],lighting:`indoor`,crowd:[]}},Yf=[`#c0392b`,`#2e86ab`,`#e9c46a`,`#3c6e47`,`#f4a261`,`#7d5ba6`,`#264653`,`#e76f51`];function Xf(e,t){let n=$(X(e,2.4,.55,`#6d4a31`),X(e-.1,.06,.5,`#5a3c27`,0,2.36,0)),r=Math.floor((e-.3)/.2);for(let i=0;i<4;i++){n.add(X(e-.12,.05,.5,`#8a6142`,0,.12+i*.56,.02,.01));for(let a=0;a<r;a+=2){let r=.36+(a*7+i*3+t)%4*.035;n.add(X(.36,r,.36,Yf[(a+i*3+t)%Yf.length],-e/2+.3+a*.2,.17+i*.56,.06,.015))}}return n}function Zf(e,t,n,r){return $(X(.45,.06,.45,e,t,.45,n),X(.45,.5,.06,e,t,.5,n+r*.2),Z(.03,.03,.45,`#5a3c27`,t,0,n,8))}var Qf=()=>{let e=new Kn;e.add(hf(8,`#b98b5e`,`#a77a50`,2),_f(8,`#e8dcc0`,3.4,`#7a5236`)),e.add(vf(`west`,8,1.5,2.2,1.5,`#7a5236`),vf(`west`,8,5.2,2.2,1.5,`#7a5236`)),e.add(yf(6,4,`#7a3b3b`,.5,-2.5),yf(3.2,3,`#3f6e5a`,-5.2,5)),e.add(bf(7.2,-7.2),bf(-7.2,-7.2,.9),bf(7.2,7.2,.8),Sf(-6.9,3.2,`#ffd59a`,1.7)),e.add(X(1.8,.4,.05,`#2f4858`,5.3,2.6,-7.97),X(1.4,.08,.06,`#f4e9cd`,5.3,2.76,-7.95,.01)),e.add(X(.05,1,1.4,`#7a5236`,-7.97,1.4,-4.5),X(.06,.85,1.25,`#cfe3c1`,-7.95,1.47,-4.5,.01));let t=[],n=Xf(3,0);t.push(Q(`shelfFiction`,_(`Fiction Shelf`),[`read`],n,-4.6,-7.6,3,.6,[-4.6,-6.6]));let r=Xf(3,3);t.push(Q(`shelfScience`,_(`Science Shelf`),[`read`],r,-1.1,-7.6,3,.6,[-1.1,-6.6]));let i=Xf(3,5);i.add(X(1.2,.3,.05,`#2a9d8f`,0,2.5,.25),X(.9,.08,.06,`#f4e9cd`,0,2.6,.28,.01)),t.push(Q(`shelfMoney`,_(`Money & Careers`),[`researchMoney`,`read`],i,2.4,-7.6,3,.6,[2.4,-6.6]));let a=Xf(2.6,6);a.rotation.y=Math.PI/2,t.push(Q(`shelfHistory`,_(`History Shelf`),[`read`],a,-7.6,-1.6,.6,2.6,[-6.6,-1.6]));let o=$(X(2.4,.08,1.2,`#c49a6c`,0,.74,0),X(.1,.74,1,`#8a6142`,-1.05,0,0),X(.1,.74,1,`#8a6142`,1.05,0,0),X(.35,.05,.25,`#f5f1e6`,-.5,.82,.1,.01),X(.3,.12,.22,`#c0392b`,.4,.82,-.2,.01),Zf(`#3f6e5a`,-.55,.8,1),Zf(`#3f6e5a`,.55,.8,1)),s=$(Z(.12,.14,.04,`#2b5a3f`),Z(.02,.02,.35,`#c9a227`),X(.36,.1,.16,`#2b8a5a`,0,.35,0));s.position.set(0,.78,-.3),o.add(s),t.push(Q(`studyTable`,_(`Quiet Study Table`),[`study`],o,-2.2,-2.4,2.4,2,[-2.2,-.8]));let c=$(X(2.6,.08,1.5,`#b0855a`,0,.74,0),Z(.14,.2,.74,`#7a5236`,-.8,0,0,12),Z(.14,.2,.74,`#7a5236`,.8,0,0,12),X(.5,.05,.35,`#ffffff`,-.6,.82,.2,.01),X(.5,.05,.35,`#fff3b0`,.5,.82,-.25,.01),X(.35,.25,.25,`#2e86ab`,.1,.82,.1,.02),Zf(`#7d5ba6`,-.7,.95,1),Zf(`#7d5ba6`,.7,.95,1));t.push(Q(`groupTable`,_(`Group Study Table`),[`studyGroup`,`study`],c,3.2,-2.4,2.6,2.4,[3.2,-.6]));let l=$(X(1.6,.07,.8,`#ddd3c0`,0,.74,0),X(.08,.74,.7,`#999`,-.72,0,0),X(.08,.74,.7,`#999`,.72,0,0),X(.8,.55,.06,`#222`,0,.9,-.2),X(.1,.12,.1,`#333`,0,.78,-.2),X(.5,.03,.18,`#444`,0,.8,.12,.01)),u=new G(new Bi(.7,.44),new ea({color:`#9be7ff`,emissive:`#59c3ff`,emissiveIntensity:.7}));u.position.set(0,1.175,-.165),l.add(u),t.push(Q(`computer`,_(`Public Computer`),[`onlineCourse`,`researchMoney`],l,5.6,1.6,1.6,.8,[5.6,2.6]));let d=$(X(1.1,.45,1,`#c56b4a`),X(1.1,.65,.25,`#a8573a`,0,.35,-.38),X(.22,.6,1,`#a8573a`,-.45,0,0),X(.22,.6,1,`#a8573a`,.45,0,0),X(.5,.12,.45,`#f4e1c1`,0,.45,.05));t.push(Q(`readingNook`,_(`Reading Nook`),[`read`],d,-5.4,4.6,1.1,1,[-5.4,5.7]));let f=$(Z(.18,.24,.06,`#7a5236`),Z(.03,.03,.9,`#7a5236`),mf(.3,`#4f9dcc`,0,1.15,0),mf(.15,`#6dbb6a`,.16,1.22,.14));return f.position.set(-3.6,0,6.9),e.add(f),{id:`library`,title:_(`Library`),root:e,objects:t,half:8,spawn:new H(1,0,6),npcSpots:[new H(.4,0,2),new H(-4,0,.6),new H(4,0,4.5),new H(5.6,0,-5),new H(-3.4,0,-5.2),new H(1.2,0,-5.2)],lighting:`indoor`,crowd:[`studious`,`kind`]}};function $f(e){let t=$(X(2,.08,.5,`#9aa0a6`),Z(.03,.03,1.6,`#c0c4c8`,-.9,0,0,8),Z(.03,.03,1.6,`#c0c4c8`,.9,0,0,8),X(1.9,.04,.04,`#c0c4c8`,0,1.56,0,.01));return e.forEach((e,n)=>t.add(X(.26,.75,.42,e,-.75+n*.3,.78,0,.05))),t}function ep(e,t,n,r,i,a){let o=X(e,.5,.08,t,r,i,a),s=new G(new Mi(e*.75,.16,.04),ff(n,{emissive:n,ei:.9}));return s.position.set(r,i+.25,a+.06),$(o,s)}var tp=()=>{let e=new Kn;e.add(hf(8,`#f4eef8`,`#e6dcef`,2),_f(8,`#c3aed6`,3.6,`#ffffff`)),e.add(yf(5,5,`#ffd6e0`,-5.4,-4.6),yf(3.6,3.6,`#d0f4de`,5.6,-5.6),yf(6,5,`#fff1c1`,4.8,4.2)),e.add(ep(3.2,`#ff5d8f`,`#ffe3ec`,-4.6,2.6,-7.94),ep(2.4,`#3bb273`,`#e6fff0`,5.4,2.6,-7.94)),e.add(X(3.2,.12,.6,`#ff5d8f`,-4.6,2.4,-7.68),X(2.4,.12,.6,`#3bb273`,5.4,2.4,-7.68)),e.add(X(.05,1.8,3.4,`#bfe6ff`,-7.97,.4,2.4));for(let[t,n]of[[1.5,`#5e60ce`],[3.2,`#ff9f1c`]])e.add(Z(.18,.22,.9,n,-7.6,.3,t,12),mf(.17,`#f1e3d3`,-7.6,1.4,t),Z(.2,.2,.06,`#888`,-7.6,0,t,12),Z(.03,.03,.3,`#888`,-7.6,0,t,6));e.add(X(1,1.4,.05,`#00bbf9`,.4,1,-7.97),X(.7,.2,.06,`#fee440`,.4,1.9,-7.95)),e.add(bf(-1.6,-7.3,1.1),bf(2.4,-7.3,1.1),bf(-7.2,7.2),bf(7.3,-1.8,.9));let t=[];t.push(Q(`rackTops`,_(`Tops Rack`),[`browse`,`buyClothes`],$f([`#ff5d8f`,`#ffd166`,`#06d6a0`,`#118ab2`,`#9b5de5`,`#f15bb5`]),-5.6,-5.4,2,.6,[-5.6,-4.4])),t.push(Q(`rackJackets`,_(`Jackets Rack`),[`browse`,`buyClothes`],$f([`#264653`,`#2a9d8f`,`#e9c46a`,`#f4a261`,`#e76f51`,`#3d405b`]),-5.6,-2.8,2,.6,[-5.6,-1.8]));let n=$(Z(.35,.4,.1,`#444`,0,0,0,16),Z(.07,.07,.45,`#999`,0,.1,0,8),X(.7,.15,.7,`#1b998b`,0,.55,0),X(.7,.75,.15,`#1b998b`,0,.7,-.3),X(.12,.25,.6,`#147a6e`,-.36,.7,0),X(.12,.25,.6,`#147a6e`,.36,.7,0)),r=new G(new Bi(1.1,1.4),new ea({color:`#e6f4ff`,metalness:.9,roughness:.05}));r.position.set(5.6,1.6,-7.95),e.add(r,X(1.3,1.6,.04,`#f2c14e`,5.6,.8,-7.98)),t.push(Q(`salon`,_(`Salon Chair`),[`haircut`],n,5.6,-5.6,1,1,[5.6,-4.3]));let i=$(Z(1.3,1.4,.5,`#dfe7fd`,0,0,0,28),Z(.3,.4,1,`#cdd7f5`,0,.3,0,14),Z(.6,.5,.15,`#dfe7fd`,0,1.2,0,20)),a=new G(new Fi(1.15,1.15,.05,28),new ea({color:`#6fc3ff`,emissive:`#3aa0ff`,emissiveIntensity:.35,roughness:.1}));a.position.y=.46;let o=new G(new Ii(.18,.7,10),new ea({color:`#bfe6ff`,emissive:`#8fd3ff`,emissiveIntensity:.5,transparent:!0,opacity:.75}));o.position.y=1.7,i.add(a,o),t.push(Q(`fountain`,_(`Fountain`),[`sitBench`],i,0,-.6,2.8,2.8,[0,1.4]));let s=$(X(2.6,1,1,`#ef476f`),X(2.7,.08,1.1,`#fefae0`,0,1,0),Z(.03,.03,1.2,`#888`,-1.2,1,0,6),Z(.03,.03,1.2,`#888`,1.2,1,0,6),X(2.8,.12,1.2,`#ffd166`,0,2.2,0),X(1.6,.4,.08,`#ffffff`,0,2.35,.55),mf(.16,`#e9a23b`,-.6,1.2,.1),X(.35,.15,.25,`#8d5524`,.1,1.08,.1,.05),Z(.08,.06,.3,`#e63946`,.7,1.08,.1,10));t.push(Q(`foodStall`,_(`Burger & Boba`),[`foodCourt`,`junk`],s,5.6,2.2,2.6,1,[5.6,3.3]));let c=$(Z(.6,.6,.06,`#ffffff`,0,.72,0,20),Z(.06,.06,.72,`#888`,0,0,0,8),Z(.25,.25,.45,`#ff9f1c`,-.85,0,0,12),Z(.25,.25,.45,`#ff9f1c`,.85,0,0,12),X(.3,.06,.2,`#e9c46a`,.1,.78,0,.02));t.push(Q(`foodTable`,_(`Food Court Table`),[`foodCourt`],c,3.4,5.4,2.2,1.2,[3.4,6.6]));let l=$(X(2,.45,.6,`#5e60ce`),X(2,.08,.6,`#7b7fe0`,0,.45,0));return t.push(Q(`bench`,_(`Mall Bench`),[`sitBench`],l,-4.2,5.6,2,.6,[-4.2,6.5])),{id:`mall`,title:_(`Mall`),root:e,objects:t,half:8,spawn:new H(0,0,6),npcSpots:[new H(-2.6,0,2.6),new H(2.6,0,-3),new H(-3,0,-6.4),new H(1.6,0,3),new H(-5,0,3.8),new H(6.4,0,-2),new H(6.6,0,6.2)],lighting:`indoor`,crowd:[`popular`,`party`,`kind`],update(e){o.scale.y=1+Math.sin(e*3)*.15}}};function np(e,t,n,r){let i=new G(new Mi(e,.04,t),ff(`#e8d3a6`,{rough:1}));return i.position.set(n,.02,r),i.receiveShadow=!0,i}function rp(){return $(X(1.8,.08,.5,`#b0703f`,0,.42,0),X(1.8,.4,.08,`#b0703f`,0,.55,-.24),X(.1,.42,.45,`#3d3d3d`,-.75,0,0),X(.1,.42,.45,`#3d3d3d`,.75,0,0))}function ip(e){let t=$(mf(.22,e,0,.1,0),mf(.13,e===`#ffffff`?`#ffffff`:`#2e7d4f`,.2,.32,0),X(.14,.05,.08,`#ff9f1c`,.36,.3,0,.02));return t.children[0].scale.set(1.3,.8,1),t}var ap=()=>{let e=new Kn;e.add(gf(10,`#86c96b`)),e.add(np(1.6,20,1.2,0),np(20,1.4,0,1.6),np(1.4,6,6.5,-4.5));for(let[t,n,r,i]of[[-9.3,-9.3,1.1,`#4fa35f`],[-2.5,-9.6,.9,`#5fb86a`],[9.3,-9.3,1,`#6bbf59`],[-9.4,7.6,1,`#4fa35f`],[9.4,8.6,.9,`#5fb86a`],[-12,-2,1.3,`#4fa35f`],[12.5,2,1.2,`#6bbf59`],[-6,-12.5,1.3,`#5fb86a`],[5,-12.5,1.4,`#4fa35f`],[-12.5,9,1.1,`#6bbf59`],[12,-8,1.2,`#5fb86a`],[-9.4,-.5,.8,`#e4a3c8`]])e.add(xf(t,n,r,i));let t=[`#ff6f91`,`#ffc75f`,`#f9f871`,`#c34a36`,`#b39cd0`];for(let n=0;n<14;n++){let r=n*2.4,i=-6.5+Math.cos(r)*1+n%2*.3,a=7.6+Math.sin(r)*.6;e.add(Z(.02,.02,.25,`#3d8b4f`,i,0,a,5),mf(.11,t[n%t.length],i,.3,a))}for(let[t,n]of[[2.4,5.5],[-.2,-5.5],[8.6,.6]])e.add(Z(.06,.08,2.6,`#33415c`,t,0,n,8),mf(.2,`#fff4c2`,t,2.75,n));let n=[],r=2.3,i=$(Z(2.55,2.65,.14,`#a89f91`,0,0,0,28)),a=new G(new Fi(r,r,.06,28),ff(`#4aa3df`,{rough:.15,metal:.1,emissive:`#2d7fbf`,ei:.15}));a.position.y=.12,i.add(a);for(let[e,t]of[[.5,.35],[2.2,.28],[4.1,.3]]){let n=Z(t,t,.02,`#5cb85c`,Math.cos(e)*1.4,.15,Math.sin(e)*1.4,12);i.add(n)}for(let[e,t]of[[1.2,.3],[3.4,.25],[5.4,.35]])i.add(mf(t,`#9e9e9e`,Math.cos(e)*2.5999999999999996,.12,Math.sin(e)*2.5999999999999996));let o=[ip(`#ffffff`),ip(`#8d6e63`),ip(`#ffffff`),ip(`#a1887f`)];for(let e of o)i.add(e);n.push(Q(`pond`,_(`Duck Pond`),[`feedDucks`],i,-4.2,-4.2,5.4,5.4,[-4.2,-.9])),n.push(Q(`benchPond`,_(`Bench`),[`sitBench`],rp(),3.6,-2.6,1.8,.6,[3.6,-1.7]));let s=rp();n.push(Q(`benchGarden`,_(`Garden Bench`),[`sitBench`],s,-4.6,4.4,1.8,.6,[-4.6,5.3]));let c=$(Z(.05,.05,1.5,`#6d4c41`,0,0,0,8),X(.9,.5,.06,`#2e7d4f`,0,1.2,.05),X(.7,.1,.07,`#ffffff`,0,1.45,.06,.02),X(.3,.1,.07,`#ffd166`,.15,1.28,.06,.02));n.push(Q(`jogTrail`,_(`Jogging Trail`),[`jog`],c,7.6,4.4,.5,.4,[7.6,5.3]));let l=$(Z(.32,.28,.9,`#2e7d32`,-.5,0,0,14),Z(.32,.28,.9,`#1565c0`,.25,0,0,14),X(.5,.6,.4,`#f4a261`,.85,0,0),X(1.8,.5,.06,`#ffffff`,0,1.2,-.3),X(1.4,.14,.07,`#2e7d32`,0,1.38,-.28,.02),Z(.03,.03,1.7,`#555`,-.85,0,-.3,6),Z(.03,.03,1.7,`#555`,.85,0,-.3,6));n.push(Q(`cleanup`,_(`Volunteer Cleanup`),[`volunteer`],l,7,-7.6,2,.9,[7,-6.4]));let u=$(X(3.6,.03,3.6,`#d77a61`,0,0,2.2,.01),X(1.6,.04,1.4,`#e9c46a`,0,0,1,.01)),d=$(Z(.07,.09,3,`#33415c`,0,0,-.1,10),X(1.5,1,.08,`#ffffff`,0,2.6,0),X(.5,.4,.09,`#e63946`,0,2.7,0,.01)),f=new G(new Ui(.25,.025,6,16),ff(`#ff6b35`));f.rotation.x=Math.PI/2,f.position.set(0,2.75,.32),d.add(f,u),n.push(Q(`hoop`,_(`Basketball Hoop`),[`basketball`],d,4,-9.4,1.6,.6,[4,-7.2]));let p=o.map((e,t)=>t/o.length*Math.PI*2),m=e=>{o.forEach((t,n)=>{let r=1.1+n%2*.6,i=p[n]+e*(.25+n*.04)*(n%2?-1:1);t.position.set(Math.cos(i)*r,.12+Math.sin(e*2.2+n)*.03,Math.sin(i)*r),t.rotation.y=-i+(n%2?Math.PI/2:-Math.PI/2),t.rotation.z=Math.sin(e*2.2+n)*.08})};return m(0),{id:`park`,title:_(`Park`),root:e,objects:n,half:10,spawn:new H(1.2,0,8),npcSpots:[new H(3,0,4),new H(-2.6,0,6),new H(6,0,1),new H(-7.4,0,1.6),new H(0,0,-2.4),new H(5.2,0,-5),new H(-.6,0,-7.6)],lighting:`day`,crowd:[`sporty`,`kind`,`mentor`,`troubled`],update:m}},op=[`#ff2e88`,`#2ef2ff`,`#b14bff`,`#ffe03a`];function sp(e,t,n,r){return Z(.07,.05,.16,e,t,n,r,10)}var cp=()=>{let e=new Kn;e.add(hf(8,`#5a4a6e`,`#4e3f61`,2),_f(8,`#3b2f5c`,3.2,`#ff2e88`)),e.add(vf(`north`,8,-5.6,1.8,1.2,`#2a2140`),vf(`west`,8,-1,1.8,1.2,`#2a2140`)),e.add(yf(4.2,3,`#ff8fab`,-4.4,2.6),bf(-7.2,-7.2,.9),bf(7.3,3.2,.8));for(let t=0;t<10;t++)e.add(mf(.07,op[t%4],-7.2+t*1.6,2.9,-7.88)),e.add(mf(.07,op[(t+2)%4],-7.88,2.9,-7.2+t*1.6));e.add(X(1,1.3,.05,`#2ef2ff`,2.2,1.2,-7.97),X(.05,1.2,.9,`#ffe03a`,-7.97,1.2,2.6));let t=[],n=[],r=new Kn;for(let e=0;e<4;e++)for(let t=0;t<4;t++){let i=new ea({color:`#222`,emissive:op[(e+t)%4],emissiveIntensity:.6,roughness:.4});n.push(i);let a=new G(new Mi(.96,.05,.96),i);a.position.set(e-1.5,.025,t-1.5),a.receiveShadow=!0,r.add(a)}let i=new G(new Ri(.35,1),new ea({color:`#f0f0f0`,metalness:1,roughness:.15,flatShading:!0}));i.position.set(2.5,2.7,-1),e.add(i,Z(.01,.01,.5,`#888`,2.5,2.95,-1,4));let a=op.slice(0,3).map(t=>{let n=new Ra(t,6,7,1.6);return e.add(n),n}),o=$(X(1.6,.9,.6,`#1f1a2e`),X(.5,.05,.4,`#333`,-.4,.9,0),X(.5,.05,.4,`#333`,.4,.9,0),Z(.16,.16,.03,`#111`,-.4,.95,0,16),Z(.16,.16,.03,`#111`,.4,.95,0,16),X(.55,1.2,.5,`#111`,-1.2,0,0),X(.55,1.2,.5,`#111`,1.2,0,0),Z(.18,.18,.04,`#555`,-1.2,.6,.25,14),Z(.18,.18,.04,`#555`,1.2,.6,.25,14));for(let e of[7,8])o.children[e].rotation.x=Math.PI/2;r.position.z=3.1,o.add(r),t.push(Q(`danceFloor`,_(`Dance Floor`),[`dance`],o,2.5,-4.1,3,.6,[2.5,-1.5]));let s=$(X(2.8,.5,1,`#ff5d8f`),X(2.8,.7,.3,`#e0457a`,0,.3,-.4),X(.3,.75,1,`#e0457a`,-1.3,0,0),X(.3,.75,1,`#e0457a`,1.3,0,0),X(.55,.15,.5,`#2ef2ff`,-.6,.5,.05),X(.55,.15,.5,`#ffe03a`,.6,.5,.05));t.push(Q(`couch`,_(`Couch`),[`mingle`],s,-4.4,1.6,2.8,1,[-4.4,2.8]));let c=$(X(2.2,.08,.8,`#d8c3a5`,0,.75,0),X(2.1,.72,.06,`#9a8c98`,0,.03,.3),X(.06,.75,.7,`#9a8c98`,-1,0,0),X(.06,.75,.7,`#9a8c98`,1,0,0),Z(.12,.12,.4,`#2e7d32`,.75,.83,-.15,10),Z(.12,.12,.4,`#1565c0`,.45,.83,-.2,10),X(.45,.35,.35,`#4fc3f7`,-.75,.83,-.15));for(let e=0;e<6;e++)c.add(sp(`#e63946`,-.35+e%3*.22,.83,e<3?.1:-.12));t.push(Q(`drinks`,_(`Drinks Table`),[`drink`,`soda`,`leaveDrink`],c,-3.6,-7.2,2.2,.8,[-3.6,-6.2]));let l=$(X(2,.08,.8,`#ffe8d6`,0,.75,0),X(.06,.75,.7,`#a0816c`,-.9,0,0),X(.06,.75,.7,`#a0816c`,.9,0,0),Z(.25,.18,.12,`#ff9f1c`,-.5,.83,0,14),Z(.25,.18,.12,`#06d6a0`,.1,.83,0,14),X(.45,.06,.45,`#f4a261`,.6,.83,0,.02),mf(.14,`#ffd166`,-.5,.98,0),mf(.14,`#e63946`,.1,.98,0));l.rotation.y=Math.PI/2,t.push(Q(`snacks`,_(`Snack Table`),[`snacks`],l,-7.4,-3.4,.8,2,[-6.4,-3.4]));let u=$(X(2.6,.95,.9,`#f4f1ea`),X(2.7,.08,1,`#3a3a4a`,0,.95,0),X(.6,.06,.4,`#b0bec5`,-.5,.98,0),Z(.03,.03,.35,`#c0c0c0`,-.5,1,-.3,6),X(.9,2.1,.9,`#cfd8dc`,1.8,0,0),X(.06,.5,.06,`#888`,2.15,1.1,.46),Z(.07,.05,.16,`#e63946`,.4,1,.1,10));t.push(Q(`kitchen`,_(`Kitchen Sink`),[`water`],u,5.4,-7.4,3.6,1,[5,-6.3]));let d=$(X(1.2,2.3,.12,`#e0e1dd`),X(.5,.3,.05,`#2ef2ff`,0,1.8,.07),mf(.06,`#c0c0c0`,.45,1.05,.1));d.rotation.y=Math.PI/2,t.push(Q(`bathroom`,_(`Bathroom`),[`restroom`],d,-7.9,5.4,.2,1.2,[-7,5.4]));let f=$(X(1.3,2.4,.12,`#8d5524`),X(.7,.9,.05,`#ffd8a8`,0,1.3,.07),mf(.06,`#e9c46a`,.5,1.05,.1),X(.3,.45,.1,`#222`,1,1.2,.05),X(.22,.3,.02,`#59c3ff`,1,1.3,.11,.01));t.push(Q(`frontDoor`,_(`Front Door (Call a Ride)`),[`callRide`],f,-.6,-7.9,1.6,.2,[-.6,-7]));let p=op.map(e=>new W(e)),m=new W,h=e=>{n.forEach((t,n)=>{let r=Math.floor(e*2+n*.37)%4;t.emissive.copy(p[r]),t.emissiveIntensity=.45+.35*Math.max(0,Math.sin(e*6+n))}),a.forEach((t,n)=>{let r=e*1.3+n*Math.PI*2/a.length;t.position.set(2.5+Math.cos(r)*1.6,2.2,-1+Math.sin(r)*1.6),t.intensity=4+3*Math.sin(e*4+n*2),m.copy(p[n]).lerp(p[(n+1)%4],.5+.5*Math.sin(e*.7+n)),t.color.copy(m)}),i.rotation.y=e*.8};return h(0),{id:`party`,title:_(`House Party`),root:e,objects:t,half:8,spawn:new H(1,0,6),npcSpots:[new H(0,0,2),new H(4.8,0,1.8),new H(1.4,0,-2.4),new H(-1.6,0,-4.6),new H(6,0,-4.8),new H(-2,0,4.8),new H(3.6,0,4.6)],lighting:`club`,crowd:[`party`,`popular`,`troubled`,`sporty`],update:h}};function lp(e){return $(X(.55,.45,1.8,e,-.95,0,0),X(.2,1.1,1.8,e,-1.15,0,0),X(.55,.45,1.8,e,.95,0,0),X(.2,1.1,1.8,e,1.15,0,0),X(1.2,.07,.9,`#5c3a21`,0,.74,-.2),Z(.07,.1,.74,`#3b2414`,0,0,-.2,8),Z(.07,.05,.2,`#f2c14e`,.2,.81,-.1,10),Z(.12,.12,.04,`#ffffff`,-.25,.81,-.3,12))}function up(e,t,n){let r=new ea({color:n,emissive:n,emissiveIntensity:1.4});return{mesh:new G(new Mi(e,t,.05),r),m:r}}var dp=()=>{let e=new Kn;e.add(hf(8,`#5b3a29`,`#4e3122`,2),_f(8,`#2f3d36`,3.4,`#a47148`)),e.add(yf(3.4,5.4,`#7f1d1d`,-5.8,.8),yf(2.2,.08,`#e9c46a`,6.4,-4.6)),e.add(bf(7.3,7.3,.8),bf(-7.2,-7.2,.8));let t=$(X(6,.9,.5,`#3b2414`),X(6,.06,.45,`#a47148`,0,1.6,0),X(6,.06,.45,`#a47148`,0,2.2,0)),n=[`#2a9d8f`,`#e9c46a`,`#e76f51`,`#8ab17d`,`#c0c4c8`];for(let e=0;e<14;e++){let r=-2.7+e*.42,i=e%2?1.66:2.26;t.add(Z(.07,.08,.32,n[e%n.length],r,i,0,8))}t.position.set(-1,0,-7.6),e.add(t);let r=[],i=(t,n,i,a,o,s,c)=>{let l=up(t,n,i);l.mesh.position.set(a,o,s),e.add(l.mesh),r.push({m:l.m,base:1.4,seed:c})};i(2.4,.12,`#ff3c78`,-1,2.85,-7.92,1),i(1.6,.12,`#2ef2ff`,-1,2.6,-7.92,2),i(.08,1.2,`#b14bff`,-7.92,1.8,4.6,3),i(.08,.12,`#b14bff`,-7.92,2.4,3.8,4);let a=[-3,1].map(t=>{let n=new Ra(`#ffb35c`,3.5,6,1.6);return n.position.set(t,2.4,-4.2),e.add(n,mf(.12,`#ffcf8a`,t,2.5,-4.2),Z(.01,.01,.8,`#222`,t,2.6,-4.2,4)),n}),o=[],s=$(X(6,1.05,.9,`#6b3e26`),X(6.2,.08,1,`#a47148`,0,1.05,0),X(6,.08,.1,`#c9a227`,0,.2,.5),Z(.04,.04,.5,`#c9a227`,-1.8,1.13,-.2,6),Z(.04,.04,.5,`#c9a227`,-1.6,1.13,-.2,6),Z(.07,.05,.2,`#f2c14e`,.4,1.13,.2,10),Z(.07,.05,.2,`#e9f5db`,1.6,1.13,.15,10));for(let e=0;e<5;e++){let t=-2.4+e*1.2;s.add(Z(.05,.08,.72,`#222`,t,0,.9,8),Z(.22,.22,.08,`#b23a48`,t,.72,.9,14))}o.push(Q(`bar`,_(`Bar`),[`drink`,`soda`,`water`,`leaveDrink`],s,-1,-5,6,1,[-.6,-3.6]));let c=lp(`#9b2226`);c.rotation.y=Math.PI/2,o.push(Q(`booth1`,_(`Booth`),[`mingle`,`eat`],c,-7,-1.2,1.8,2.6,[-5.5,-1.2]));let l=lp(`#005f73`);l.rotation.y=Math.PI/2,o.push(Q(`booth2`,_(`Booth`),[`mingle`,`eat`],l,-7,2.4,1.8,2.6,[-5.5,2.4]));let u=$(Z(.38,.38,.06,`#1b1b1b`,0,0,0,24),Z(.28,.28,.07,`#e63946`,0,0,0,20),Z(.16,.16,.08,`#2a9d8f`,0,0,0,16),Z(.05,.05,.09,`#f2c14e`,0,0,0,10));u.rotation.x=Math.PI/2,u.position.y=1.7;let d=$(u,X(1.2,1.4,.06,`#3b2414`,0,1,-.05));o.push(Q(`darts`,_(`Dartboard`),[`gameDarts`],d,6.4,-7.8,1.2,.3,[6.4,-4.8]));let f=$(X(1.2,2.3,.12,`#a47148`),X(.4,.4,.05,`#e9f5db`,0,1.7,.07),mf(.06,`#c9a227`,.45,1.05,.1));o.push(Q(`restroom`,_(`Restroom`),[`restroom`],f,3.8,-7.9,1.2,.2,[3.8,-7]));let p=$(X(.5,.8,.3,`#1d3557`,0,1,0),X(.3,.3,.05,`#a8dadc`,0,1.35,.16,.01),X(.08,.35,.1,`#111`,-.18,1.1,.18,.02),X(.6,.25,.05,`#f2c14e`,0,1.95,.05));p.rotation.y=Math.PI/2,o.push(Q(`payphone`,_(`Payphone (Call a Taxi)`),[`callRide`],p,-7.8,6.2,.4,.6,[-7,6.2]));let m=$(X(3,.25,2,`#2b2d42`),X(3,.04,.08,`#c9a227`,0,.25,.96,.01),Z(.02,.03,1.4,`#888`,.4,.25,.2,6),mf(.07,`#333`,.4,1.7,.2),X(.6,.8,.5,`#111`,-1.1,.25,-.6),X(.6,.8,.5,`#111`,1.1,.25,-.6),X(.9,.18,.3,`#8d5524`,-.3,.25,-.2)),h=up(2.6,.1,`#ffe03a`);h.mesh.position.set(0,2.4,-.95),m.add(h.mesh),r.push({m:h.m,base:1.2,seed:5}),o.push(Q(`stage`,_(`Open Mic Stage`),[`mingle`],m,5.2,4.2,3,2,[5.2,5.8]));let g=new Ra(`#ff7ac6`,4,6,1.6);g.position.set(5.2,2.6,4.4),e.add(g);let v=e=>{for(let t of r){let n=Math.sin(e*23+t.seed*7)>.96?.25:1;t.m.emissiveIntensity=t.base*n*(.9+.1*Math.sin(e*3+t.seed))}a.forEach((t,n)=>t.intensity=3.3+.3*Math.sin(e*1.7+n)),g.intensity=3.5+Math.sin(e*2)*1};return v(0),{id:`pub`,title:_(`Pub`),root:e,objects:o,half:8,spawn:new H(0,0,6),npcSpots:[new H(-2.6,0,-3.2),new H(1.6,0,-3.2),new H(-3.6,0,1),new H(1,0,1.6),new H(4.6,0,-2.6),new H(-3,0,4.6),new H(2,0,4.6)],lighting:`night`,crowd:[`party`,`troubled`,`popular`],update:v}},fp=()=>{let e=new Kn;e.add(hf(8,`#f1e9d2`,`#e4d8b8`,2),_f(8,`#a9cfe0`,3.2,`#f7f3e8`)),e.add(vf(`north`,8,-5.4),vf(`north`,8,5.4),vf(`west`,8,-4.5)),e.add(yf(3,10,`#c9d4c2`,-6.5,3)),e.add(yf(.25,10,`#b5c2ad`,-4.875,3));let t=$(X(4.4,1.7,.1,`#6e4a2f`,0,0,0),X(4.1,1.45,.06,`#2f5d4a`,0,.12,.05),X(1.2,.04,.04,`#f6f6f0`,-.9,1,.1,.01),X(1.6,.04,.04,`#f6f6f0`,.4,.75,.1,.01),X(.9,.04,.04,`#f6f6f0`,-.4,.5,.1,.01),X(4.2,.06,.16,`#8a6342`,0,-.03,.1));t.position.set(0,.95,-7.92),e.add(t);let n=$(Z(.32,.32,.06,`#ffffff`),Z(.36,.36,.04,`#e15b4f`,0,-.01,0));n.rotation.x=Math.PI/2,n.position.set(2.75,2.55,-7.94),e.add(n);let r=X(.04,.24,.02,`#222`,0,0,0,.01);r.position.set(2.75,2.55,-7.88),e.add(r);for(let[t,n]of[[-3.6,`#f2a541`],[3.6,`#e85d75`]])e.add(X(.9,1.1,.04,n,t,1.4,-7.97),X(.6,.12,.05,`#ffffff`,t,2.2,-7.96));e.add(X(.05,1.1,1.8,`#c8935f`,-7.97,1.2,.2));for(let[t,n]of[[-.35,`#fff27a`],[.2,`#8fd3ff`],[.65,`#ff9fb2`]])e.add(X(.06,.4,.35,n,-7.95,1.5,t,.01));e.add(X(.05,.5,1.4,`#2f6fb0`,-7.96,2.4,6.4)),e.add(bf(7.2,-7.2),bf(-7.2,-7.2,.9),bf(7.2,7,.8));let i=[],a=$(X(2.2,.08,1,`#8c5a3c`,0,.78,0),X(2.1,.7,.9,`#a46d48`,0,.08,0),X(.5,.06,.35,`#f5f5f5`,-.5,.86,.1),mf(.12,`#e63946`,.6,.98,.1),X(.03,.05,.03,`#3a6b35`,.6,1.08,.1,.01),X(.3,.3,.22,`#3d5a80`,.15,.86,-.2),X(.55,.5,.55,`#3d405b`,0,0,-.95),X(.55,.6,.08,`#3d405b`,0,.5,-1.2));i.push(Q(`teacherDesk`,_(`Teacher's Desk`),[`askQuestion`],a,0,-5.4,2.2,1,[0,-4.2]));let o=[`#e9a23b`,`#5aa9e6`,`#7bc96f`,`#ef6f6c`,`#b48ee0`,`#f2c14e`],s=0;for(let e of[-2.4,.6])for(let t of[-3,0,3]){let n=o[s],r=new Kn;r.add($(X(1.2,.07,.7,`#d9b38c`,0,.72,0),X(.06,.72,.06,`#666`,-.52,0,-.28),X(.06,.72,.06,`#666`,.52,0,-.28),X(.06,.72,.06,`#666`,-.52,0,.28),X(.06,.72,.06,`#666`,.52,0,.28),X(.3,.04,.22,`#ffffff`,-.2,.79,.05,.01),X(.5,.06,.45,n,0,.45,.8),X(.5,.5,.06,n,0,.5,1.02),Z(.03,.03,.45,`#666`,0,0,.8,8))),r.children[0].position.z=-.35,s++,i.push(Q(`desk${s}`,_(`Student Desk`),[`attendClass`,`askQuestion`,`goofOff`,`takeTest`],r,t,e+.35,1.2,1.4,[t,e+1.65]))}let c=[`#3f7fbf`,`#e05a47`,`#3f7fbf`,`#f2b134`,`#3f7fbf`,`#4caf7a`],l=$(X(4.2,.12,.6,`#555`,0,0,0));c.forEach((e,t)=>{let n=-1.75+t*.7;l.add(X(.66,2.1,.55,e,n,.12,0,.03)),l.add(X(.4,.04,.02,`#1d2a3a`,n,1.85,.28,.01)),l.add(X(.4,.04,.02,`#1d2a3a`,n,1.75,.28,.01)),l.add(X(.05,.2,.04,`#cfd8dc`,n+.22,1,.29,.01))}),l.rotation.y=Math.PI/2,i.push(Q(`lockers`,_(`Lockers`),[`locker`],l,-7.6,3.4,.6,4.2,[-6.6,3.4]));let u=$(X(1.4,1.6,.4,`#7a5236`),X(1.25,1.1,.02,`#cfefff`,0,.35,.2,.01));for(let[e,t]of[[-.4,`#f4c542`],[0,`#c0c0c0`],[.4,`#cd7f32`]])u.add(Z(.06,.1,.3,t,e,.75,0,10));return u.rotation.y=Math.PI/2,u.position.set(-7.6,0,-2.3),e.add(u),{id:`school`,title:_(`School`),root:e,objects:i,half:8,spawn:new H(2,0,6),npcSpots:[new H(-5,0,6.5),new H(5.2,0,4),new H(-4.6,0,-4.6),new H(5,0,-2),new H(1.5,0,3.5),new H(-1.5,0,-4)],lighting:`indoor`,crowd:[`studious`,`popular`,`kind`,`sporty`,`troubled`,`mentor`]}};function pp(e,t){return $(Z(.55,.55,.06,e,0,.72,0,20),Z(.06,.08,.72,`#3d2b1f`,0,0,0,8),X(.45,.45,.45,t,-.75,0,0),X(.08,.5,.45,t,-.95,.45,0),X(.45,.45,.45,t,.75,0,0),X(.08,.5,.45,t,.95,.45,0),Z(.07,.06,.12,`#ffffff`,.15,.78,.1,10),Z(.12,.12,.02,`#ffffff`,-.15,.78,-.1,12))}function mp(e,t){let n=new G(new Ii(.3,.3,14,1,!0),ff(`#2f3e46`,{rough:.6}));n.position.set(e,2.6,t);let r=mf(.1,`#fff1c1`,e,2.48,t);return r.material=ff(`#fff1c1`,{emissive:`#ffd27a`,ei:1.2}),$(Z(.01,.01,.8,`#222`,e,2.75,t,4),n,r)}var hp={home:Jf,school:fp,library:Qf,gym:qf,park:ap,mall:tp,work:()=>{let e=new Kn;e.add(hf(7,`#c69c72`,`#b5895f`,1.75),_f(7,`#a8d5ba`,3.2,`#5c3d2e`)),e.add(vf(`west`,7,3.2,2.6,1.4,`#5c3d2e`)),e.add(yf(3.5,2.4,`#e07a5f`,3,1.2),yf(3,2.2,`#f2cc8f`,-2.6,3.4));let t=$(X(3.2,1.2,.08,`#3d2b1f`),X(2.95,1,.05,`#283618`,0,.1,.05));for(let e=0;e<4;e++)t.add(X(1+e%2*.5,.06,.04,`#fefae0`,-.5+e%2*.25,.28+e*.2,.08,.01));t.position.set(-1,1.85,-6.94),e.add(t,mp(-2.4,-5),mp(-1,-5),mp(.4,-5)),e.add(X(.9,1.1,.04,`#e9c46a`,5.4,1.4,-6.97),mf(.25,`#6f4518`,5.4,2,-6.92)),e.add(bf(-6.3,-6.3,.9),bf(6.3,-6.3),bf(6.3,6.3,.8),bf(-6.3,6.3,.8));let n=[],r=$(X(4,1,.9,`#7f5539`),X(4.1,.08,1,`#ddb892`,0,1,0),X(3.6,.5,.05,`#9c6644`,0,.3,.46),X(.55,.35,.45,`#333`,-1.2,1.08,0),X(.45,.2,.06,`#59c3ff`,-1.2,1.25,.2,.01),X(1.2,.5,.7,`#fefae0`,.9,1.08,0));[`#d4a373`,`#e76f51`,`#f4a261`,`#bc6c25`].forEach((e,t)=>r.add(mf(.1,e,.5+t*.26,1.28,.05))),r.children[5].material=new ea({color:`#e8f6ff`,transparent:!0,opacity:.45,roughness:.1}),n.push(Q(`register`,_(`Register`),[`shift`,`helpCustomer`],r,-1,-4.2,4,1,[-1,-5.6]));let i=$(X(1.8,.95,.6,`#5c3d2e`),X(1.9,.06,.65,`#ddb892`,0,.95,0),X(.9,.6,.45,`#c0c4c8`,-.3,1,-.05),X(.9,.1,.48,`#8d99ae`,-.3,1.6,-.05),Z(.05,.05,.12,`#222`,-.5,1.15,.24,8),Z(.05,.05,.12,`#222`,-.1,1.15,.24,8),Z(.07,.06,.14,`#ffffff`,-.5,1.01,.26,10),Z(.16,.16,.35,`#bc6c25`,.55,1,0,12));n.push(Q(`espresso`,_(`Espresso Machine`),[`shift`],i,2.4,-6.65,1.8,.7,[2.4,-5.7]));let a=$(X(1.2,2.3,.12,`#6b4f3a`),X(.9,.5,.05,`#fefae0`,0,1.6,.07),mf(.06,`#e9c46a`,.45,1.05,.1));return a.rotation.y=Math.PI/2,n.push(Q(`office`,_(`Manager's Office`),[`askRaise`],a,-6.9,-1.4,.2,1.2,[-6,-1.4])),n.push(Q(`table1`,_(`Café Table`),[`eat`],pp(`#ffffff`,`#e07a5f`),3,1.2,2.2,1,[3,2.3])),n.push(Q(`table2`,_(`Café Table`),[`eat`],pp(`#fefae0`,`#3d5a80`),-2.6,3.4,2.2,1,[-2.6,4.5])),n.push(Q(`table3`,_(`Window Table`),[`eat`],pp(`#ffffff`,`#81b29a`),4.4,-2.2,2.2,1,[4.4,-1.1])),{id:`work`,title:_(`Café Job`),root:e,objects:n,half:7,spawn:new H(.4,0,5.4),npcSpots:[new H(.6,0,-2.8),new H(-4.6,0,1.4),new H(6,0,0),new H(.4,0,.6),new H(-4.6,0,5.4),new H(4.6,0,5.2)],lighting:`indoor`,crowd:[`kind`,`popular`]}},party:cp,pub:dp},gp={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},_p=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},vp=new za(-1,1,1,-1,0,1),yp=new class extends Yr{constructor(){super(),this.setAttribute(`position`,new Lr([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new Lr([0,2,0,0,2,0],2))}},bp=class{constructor(e){this._mesh=new G(yp,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,vp)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},xp=class extends _p{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Qi?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Yi.clone(e.uniforms),this.material=new Qi({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new bp(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Sp=class extends _p{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Cp=class extends _p{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},wp=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new V);this._width=n.width,this._height=n.height,t=new hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ne}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xp(gp),this.copyPass.material.blending=0,this.timer=new qa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}Sp!==void 0&&(r instanceof Sp?n=!0:r instanceof Cp&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new V);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Tp=class extends _p{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new W}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Ep={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},Dp=class extends _p{constructor(){super(),this.isOutputPass=!0,this.uniforms=Yi.clone(Ep.uniforms),this.material=new $i({name:Ep.name,uniforms:this.uniforms,vertexShader:Ep.vertexShader,fragmentShader:Ep.fragmentShader}),this._fsQuad=new bp(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},tn.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Op={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new W(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},kp=class e extends _p{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new V(256,256):new V(e.x,e.y),this.clearColor=new W(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new hn(i,a,{type:ne,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new hn(i,a,{type:ne,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new hn(i,a,{type:ne,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=Op;this.highPassUniforms=Yi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Qi({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new V(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Yi.clone(gp.uniforms),this.blendMaterial=new Qi({uniforms:this.copyUniforms,vertexShader:gp.vertexShader,fragmentShader:gp.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new W,this._oldClearAlpha=1,this._basic=new si,this._fsQuad=new bp(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new V(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new Qi({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new V(.5,.5)},direction:{value:new V(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Qi({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};kp.BlurDirectionX=new V(1,0),kp.BlurDirectionY=new V(0,1);var Ap=class{el;onTap;onDoubleTap;cam;target=new H;yaw=Math.PI/4;pitch=.9;dist=15;bounds=8;goalYaw=this.yaw;goalDist=this.dist;follow=null;pointers=new Map;lastTwist=0;lastPinch=0;moved=!1;shake=0;constructor(e,t,n){this.el=e,this.onTap=t,this.onDoubleTap=n,this.cam=new Ia(40,1,.1,200),e.addEventListener(`pointerdown`,this.down),e.addEventListener(`pointermove`,this.move),e.addEventListener(`pointerup`,this.up),e.addEventListener(`pointercancel`,this.up),e.addEventListener(`wheel`,e=>{e.preventDefault(),this.goalDist=qt.clamp(this.goalDist*(1+Math.sign(e.deltaY)*.12),6,48)},{passive:!1}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`dblclick`,()=>this.onDoubleTap()),window.addEventListener(`keydown`,e=>{e.target?.tagName!==`INPUT`&&(e.key.toLowerCase()===`q`&&(this.goalYaw+=Math.PI/4),e.key.toLowerCase()===`e`&&(this.goalYaw-=Math.PI/4))})}lastTapAt=0;down=e=>{if(this.el.setPointerCapture(e.pointerId),this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,button:e.button}),this.moved=!1,this.pointers.size===2){let[e,t]=[...this.pointers.values()];this.lastTwist=Math.atan2(t.y-e.y,t.x-e.x),this.lastPinch=Math.hypot(t.x-e.x,t.y-e.y)}};move=e=>{let t=this.pointers.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,Math.hypot(t.x-t.sx,t.y-t.sy)>8&&(this.moved=!0),this.moved){if(this.pointers.size===2){let[e,t]=[...this.pointers.values()],n=Math.atan2(t.y-e.y,t.x-e.x),r=Math.hypot(t.x-e.x,t.y-e.y);this.goalYaw-=n-this.lastTwist,this.goalDist=qt.clamp(this.goalDist*(this.lastPinch/Math.max(1,r)),6,48),this.lastTwist=n,this.lastPinch=r}else t.button===2?this.goalYaw-=n*.008:(this.follow=null,this.pan(-n,-r,this.dist*.0018))}};up=e=>{let t=this.pointers.get(e.pointerId);if(this.pointers.delete(e.pointerId),t&&!this.moved&&this.pointers.size===0&&t.button===0){let t=performance.now();e.pointerType!==`mouse`&&t-this.lastTapAt<300&&this.onDoubleTap(),this.lastTapAt=t,this.onTap(e.clientX,e.clientY)}};pan(e,t,n){let r=new H(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),i=new H(Math.cos(this.yaw),0,-Math.sin(this.yaw));this.target.addScaledVector(i,e*n).addScaledVector(r,-t*n),this.target.x=qt.clamp(this.target.x,-this.bounds,this.bounds),this.target.z=qt.clamp(this.target.z,-this.bounds,this.bounds)}auto=!1;goalOrbit(){this.auto=!0,this.goalDist=26}resetView(){this.auto=!1,this.goalYaw=this.yaw=Math.PI/4,this.goalDist=this.dist=Math.max(16,this.bounds*2.6+3)*(this.cam.aspect<1?1.45:1),this.follow=null}focus(e){this.target.set(e.x,0,e.z)}resize(e,t){this.cam.aspect=e/t,this.cam.fov=e<t?55:40,this.cam.updateProjectionMatrix()}update(e,t){if(this.follow){let t=Math.min(1,e*2.5);this.target.x+=(this.follow.x-this.target.x)*t,this.target.z+=(this.follow.z-this.target.z)*t}this.auto&&(this.goalYaw+=e*.08),this.yaw+=(this.goalYaw-this.yaw)*Math.min(1,e*8),this.dist+=(this.goalDist-this.dist)*Math.min(1,e*8);let n=this.shake,r=this.yaw+Math.sin(t*.9)*.06*n,i=this.pitch+Math.sin(t*1.3)*.04*n,a=this.cam;a.position.set(this.target.x+Math.sin(r)*Math.cos(i)*this.dist,this.target.y+Math.sin(i)*this.dist,this.target.z+Math.cos(r)*Math.cos(i)*this.dist),a.up.set(Math.sin(t*.7)*.08*n,1,0).normalize(),a.lookAt(this.target)}};function jp(e,t,n=.5,r=.25){let i=Math.ceil(e*2/n),a=new Uint8Array(i*i);for(let o of t){let t=Mp(o.x-o.w/2-r,e,n,i),s=Mp(o.x+o.w/2+r,e,n,i),c=Mp(o.z-o.d/2-r,e,n,i),l=Mp(o.z+o.d/2+r,e,n,i);for(let e=t;e<=s;e++)for(let t=c;t<=l;t++)a[t*i+e]=1}return{half:e,cell:n,n:i,blocked:a}}function Mp(e,t,n,r){return Math.max(0,Math.min(r-1,Math.floor((e+t)/n)))}var Np=(e,t)=>-e.half+(t+.5)*e.cell;function Pp(e,t,n){if(!e.blocked[n*e.n+t])return[t,n];for(let r=1;r<e.n;r++)for(let i=-r;i<=r;i++)for(let a=-r;a<=r;a++){if(Math.max(Math.abs(i),Math.abs(a))!==r)continue;let o=t+i,s=n+a;if(o>=0&&s>=0&&o<e.n&&s<e.n&&!e.blocked[s*e.n+o])return[o,s]}return[t,n]}function Fp(e,t,n){let[r,i]=Pp(e,Mp(t[0],e.half,e.cell,e.n),Mp(t[1],e.half,e.cell,e.n)),[a,o]=Pp(e,Mp(n[0],e.half,e.cell,e.n),Mp(n[1],e.half,e.cell,e.n)),s=e.n,c=i*s+r,l=o*s+a,u=new Float32Array(s*s).fill(1/0),d=new Int32Array(s*s).fill(-1),f=[c],p=new Float32Array(s*s).fill(1/0);u[c]=0,p[c]=0;let m=new Uint8Array(s*s),h=c,g=Math.hypot(r-a,i-o);for(;f.length;){let t=0;for(let e=1;e<f.length;e++)p[f[e]]<p[f[t]]&&(t=e);let n=f.splice(t,1)[0];if(n===l)break;m[n]=1;let r=n%s,i=n/s|0,c=Math.hypot(r-a,i-o);c<g&&(g=c,h=n);for(let t=-1;t<=1;t++)for(let c=-1;c<=1;c++){if(!t&&!c)continue;let l=r+t,h=i+c;if(l<0||h<0||l>=s||h>=s)continue;let g=h*s+l;if(e.blocked[g]||m[g]||t&&c&&(e.blocked[i*s+l]||e.blocked[h*s+r]))continue;let _=u[n]+(t&&c?1.4142:1);_<u[g]&&(u[g]===1/0&&f.push(g),u[g]=_,d[g]=n,p[g]=_+Math.hypot(l-a,h-o))}}let _=l===c||d[l]!==-1,v=_?l:h,y=[];for(let e=v;e!==-1&&e!==c;e=d[e])y.push(e);y.reverse();let b=y.map(t=>[Np(e,t%s),Np(e,t/s|0)]),x=Mp(n[1],e.half,e.cell,e.n)*e.n+Mp(n[0],e.half,e.cell,e.n);return _&&!e.blocked[x]&&b.push(n),b.length?Lp(e,t,b):[]}function Ip(e,t,n){let r=Math.ceil(Math.hypot(n[0]-t[0],n[1]-t[1])/(e.cell*.5));for(let i=1;i<r;i++){let a=t[0]+(n[0]-t[0])*i/r,o=t[1]+(n[1]-t[1])*i/r;if(e.blocked[Mp(o,e.half,e.cell,e.n)*e.n+Mp(a,e.half,e.cell,e.n)])return!1}return!0}function Lp(e,t,n){let r=[],i=t,a=0;for(;a<n.length;){let t=a;for(let r=n.length-1;r>a;r--)if(Ip(e,i,n[r])){t=r;break}r.push(n[t]),i=n[t],a=t+1}return r}function Rp(e,t,n){return Math.abs(t)>e.half-.3||Math.abs(n)>e.half-.3||e.blocked[Mp(n,e.half,e.cell,e.n)*e.n+Mp(t,e.half,e.cell,e.n)]===1}function zp(e,t,n){let r=-Math.sin(e)*t+Math.cos(e)*n,i=-Math.cos(e)*t-Math.sin(e)*n,a=Math.hypot(r,i)||1;return[r/a,i/a]}var Bp={uniforms:{tDiffuse:{value:null},amount:{value:0},time:{value:0}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`
    uniform sampler2D tDiffuse; uniform float amount; uniform float time; varying vec2 vUv;
    void main(){
      vec2 uv = vUv;
      uv += vec2(sin(uv.y*6.0+time*1.3), cos(uv.x*5.0+time*1.1)) * 0.006 * amount;
      vec2 off = vec2(sin(time*0.8), cos(time*0.6)) * 0.025 * amount;
      vec4 c = vec4(0.0);
      float r = 0.004 * amount;
      for (int i=-2;i<=2;i++) for (int j=-2;j<=2;j++) c += texture2D(tDiffuse, uv + vec2(float(i),float(j))*r);
      c /= 25.0;
      vec4 ghost = texture2D(tDiffuse, uv + off);
      c = mix(c, ghost, 0.45*amount);
      c.r = mix(c.r, texture2D(tDiffuse, uv + off*0.5).r, 0.5*amount);
      c.rgb = mix(c.rgb, c.rgb * vec3(1.1, 0.9, 1.15), amount*0.6);
      float v = smoothstep(0.85, 0.2, distance(vUv, vec2(0.5)));
      c.rgb *= mix(1.0, v, amount*0.8);
      gl_FragColor = c;
    }`};function Vp(e){e.traverse(e=>{let t=e;if(t.isMesh){t.geometry?.dispose();for(let e of Array.isArray(t.material)?t.material:[t.material])e&&!df(e)&&e.dispose()}})}var Hp=class{host;bubbleLayer;renderer;scene=new tr;camera;composer;impairPass;bloom;lights=new Kn;current;grid;actors=new Map;raycaster=new co;ring;marker;bubbles=[];impairment=0;youTag;ripples=[];steering=!1;goalMarkers=[];npcBadges=new Map;mobile;onPick=()=>{};constructor(e,t){this.host=e,this.bubbleLayer=t,this.mobile=matchMedia(`(pointer: coarse)`).matches||innerWidth<700,this.renderer=new Cl({antialias:!this.mobile,powerPreference:`high-performance`}),this.renderer.setPixelRatio(Math.min(devicePixelRatio,this.mobile?1.5:2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.05,e.appendChild(this.renderer.domElement),this.camera=new Ap(this.renderer.domElement,(e,t)=>this.pick(e,t),()=>{let e=this.actors.get(`player`);e&&this.camera.focus(e.avatar.root.position)}),this.scene.add(this.lights),this.composer=new wp(this.renderer),this.composer.addPass(new Tp(this.scene,this.camera.cam)),this.mobile||(this.bloom=new kp(new V(256,256),.35,.6,.85),this.composer.addPass(this.bloom)),this.impairPass=new xp(Bp),this.composer.addPass(this.impairPass),this.composer.addPass(new Dp),this.ring=new G(new Vi(.5,.72,40),new si({color:`#ffd84d`,transparent:!0,opacity:.9,depthWrite:!1})),this.ring.rotation.x=-Math.PI/2,this.ring.position.y=.03,this.marker=new G(new Ii(.26,.5,4),new ea({color:`#ffd84d`,emissive:`#ffb800`,emissiveIntensity:1.2})),this.marker.rotation.x=Math.PI,this.youTag=document.createElement(`div`),this.youTag.className=`you-tag`,this.youTag.hidden=!0,t.appendChild(this.youTag),addEventListener(`resize`,()=>this.resize()),this.resize()}resize(){let e=this.host.clientWidth,t=this.host.clientHeight;this.renderer.setSize(e,t),this.composer.setSize(e,t),this.camera.resize(e,t)}load(e,t,n){this.current&&(this.scene.remove(this.current.root),this.ring.removeFromParent(),this.marker.removeFromParent(),Vp(this.current.root));for(let e of this.bubbles)e.el.remove();this.setGoalMarkers([]);for(let e of this.npcBadges.values())e.remove();this.npcBadges.clear(),this.bubbles=[],this.actors.clear(),this.current=e,this.scene.add(e.root);for(let t of e.objects)t.mesh.parent||e.root.add(t.mesh);this.grid=jp(e.half,e.objects.map(e=>e.footprint)),this.setLighting(e.lighting),this.camera.bounds=e.half,this.camera.focus(e.spawn);let r=this.addActor(t.id,t,e.spawn);this.youTag.textContent=_(`{name} · you`,{name:t.name}),this.youTag.hidden=!t.name,this.ripples=[],r.root.add(this.ring),r.root.add(this.marker),e.npcSpots.forEach((e,t)=>{let r=n[t];r&&this.addActor(r.id,r,e)})}addActor(e,t,n){let r=If(t.look,t.gender,e===`player`);return r.root.position.copy(n),r.root.userData.actorId=e,r.root.rotation.y=Math.random()*Math.PI*2,this.current.root.add(r.root),this.actors.set(e,{id:e,avatar:r,path:[],pose:`idle`,busyPose:`busy`,speed:e===`player`?3.4:1.3,wanderAt:2+Math.random()*6}),r}restyle(e){this.actors.get(e.id)?.avatar.setLook(e.look,e.gender)}npcIds(){return[...this.actors.keys()].filter(e=>e!==`player`)}setLighting(e){this.lights.clear();let t={day:{sky:`#9ad8ff`,fog:`#c8ecff`,hemi:[`#fdfbff`,`#7cc576`,1.1],sun:[`#fff3d6`,2.4],amb:.25},indoor:{sky:`#2a2f4a`,fog:`#2a2f4a`,hemi:[`#fff6ea`,`#8a7a6a`,1.2],sun:[`#ffe9c7`,1.7],amb:.35},evening:{sky:`#f7a072`,fog:`#f4b393`,hemi:[`#ffd0a8`,`#5a4a6a`,.9],sun:[`#ffb070`,1.6],amb:.25},night:{sky:`#121630`,fog:`#121630`,hemi:[`#6f6cc9`,`#2a1f3a`,.55],sun:[`#ffcf8a`,.7],amb:.2},club:{sky:`#0d0b1f`,fog:`#0d0b1f`,hemi:[`#7a5cff`,`#ff4fa3`,.6],sun:[`#c9b8ff`,.5],amb:.2}}[e];this.scene.background=new W(t.sky),this.scene.fog=new er(t.fog,28,60),this.lights.add(new wa(t.hemi[0],t.hemi[1],t.hemi[2])),this.lights.add(new Ha(`#ffffff`,t.amb));let n=new Va(t.sun[0],t.sun[1]);n.position.set(8,16,10),n.castShadow=!0,n.shadow.mapSize.set(this.mobile?1024:2048,this.mobile?1024:2048);let r=n.shadow.camera;r.left=r.bottom=-14,r.right=r.top=14,n.shadow.bias=-5e-4,n.shadow.normalBias=.02,this.lights.add(n),this.bloom&&(this.bloom.strength=e===`club`||e===`night`?.7:.25)}ndc(e,t){let n=this.renderer.domElement.getBoundingClientRect();return new V((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1)}pick(e,t){if(!this.current)return;this.raycaster.setFromCamera(this.ndc(e,t),this.camera.cam);let n=this.raycaster.intersectObject(this.current.root,!0);for(let r of n)for(let n=r.object;n;n=n.parent){if(n.userData.actorId){let r=n.userData.actorId;return this.onPick(r===`player`?{kind:`self`,x:e,y:t}:{kind:`npc`,id:r,x:e,y:t})}if(n.userData.objectId){let r=this.current.objects.find(e=>e.id===n.userData.objectId);if(r)return this.onPick({kind:`object`,obj:r,x:e,y:t})}}let r=new H;if(this.raycaster.ray.intersectPlane(new $r(new H(0,1,0),0),r)){let e=this.current.half-.4;r.x=qt.clamp(r.x,-e,e),r.z=qt.clamp(r.z,-e,e),this.ripple(r),this.onPick({kind:`ground`,point:r})}}setNpcBadges(e){for(let t of e){let e=this.npcBadges.get(t.id);e||(e=document.createElement(`div`),this.bubbleLayer.appendChild(e),this.npcBadges.set(t.id,e)),e.className=`npc-badge ${t.friend?`friend`:`stranger`}`,e.textContent=t.icon,e.title=t.title}}onMarker=()=>{};distanceTo(e,t){return this.actors.get(e)?.avatar.root.position.distanceTo(t)}setGoalMarkers(e){for(let e of this.goalMarkers)e.el.remove();if(this.goalMarkers=[],this.current)for(let t of e){let e=this.current.objects.find(e=>e.id===t.objectId);if(!e)continue;let n=new gr().setFromObject(e.mesh),r=new H((n.min.x+n.max.x)/2,n.max.y+.5,(n.min.z+n.max.z)/2),i=document.createElement(`div`);i.className=`goal-marker`,i.textContent=`⭐ ${t.icon}`,i.title=_(`Tap to do this goal`),i.addEventListener(`pointerdown`,e=>e.stopPropagation()),i.addEventListener(`click`,()=>this.onMarker(t.goalId,t.objectId)),this.bubbleLayer.appendChild(i),this.goalMarkers.push({el:i,at:r})}}ripple(e){if(!this.current)return;let t=new G(new Vi(.3,.42,32),new si({color:`#ffd84d`,transparent:!0,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.set(e.x,.04,e.z),this.current.root.add(t),this.ripples.push({mesh:t,age:0})}steer(e,t,n){let r=this.actors.get(`player`);if(!r||!this.grid||!e&&!t)return this.steering&&r&&(r.pose=`idle`),this.steering=!1,!1;r.path=[],r.onArrive=void 0;let[i,a]=zp(this.camera.yaw,e,t),o=r.avatar.root,s=r.speed*1.15*n*(1-this.impairment*.4),c=o.position.x+i*s,l=o.position.z+a*s;return Rp(this.grid,c,l)?Rp(this.grid,c,o.position.z)?Rp(this.grid,o.position.x,l)||(o.position.z=l):o.position.x=c:o.position.set(c,0,l),o.rotation.y=Math.atan2(i,a),r.pose=`walk`,this.steering=!0,this.camera.follow=o.position,!0}walk(e,t,n,r){let i=this.actors.get(e);if(!i||!this.grid)return;let a=i.avatar.root.position;i.path=Fp(this.grid,[a.x,a.z],[t.x,t.z]),i.face=n,i.onArrive=r,i.pose=`walk`,i.path.length?e===`player`&&(this.camera.follow=i.avatar.root.position):(i.pose=`idle`,i.onArrive=void 0,n&&this.faceTo(e,n),r?.())}approach(e,t,n){let r=this.actors.get(t),i=this.actors.get(e);if(!r||!i)return;let a=r.avatar.root.position,o=i.avatar.root.position,s=new H().subVectors(o,a).setY(0);s.lengthSq()<.01&&s.set(1,0,0),s.normalize().multiplyScalar(.9),this.walk(e,a.clone().add(s),a.clone(),()=>{this.faceTo(t,i.avatar.root.position),n?.()})}faceTo(e,t){let n=this.actors.get(e);if(!n)return;let r=n.avatar.root;r.rotation.y=Math.atan2(t.x-r.position.x,t.z-r.position.z)}setPose(e,t){let n=this.actors.get(e);n&&(n.pose=t)}stop(e){let t=this.actors.get(e);t&&(t.path=[],t.onArrive=void 0,t.pose=`idle`)}bubble(e,t,n=2600,r=``){for(let t of this.bubbles.filter(t=>t.actorId===e))t.until=0;let i=document.createElement(`div`);i.className=`bubble ${r}`,i.textContent=t,this.bubbleLayer.appendChild(i),this.bubbles.push({el:i,actorId:e,until:performance.now()+n})}screenOf(e){let t=this.actors.get(e);if(!t)return null;let n=t.avatar.head().project(this.camera.cam),r=this.renderer.domElement.getBoundingClientRect();return{x:r.left+(n.x+1)/2*r.width,y:r.top+(1-n.y)/2*r.height}}frame(e,t,n){for(let r of this.actors.values()){let i=r.avatar.root;if(r.path.length){let[a,o]=r.path[0],s=a-i.position.x,c=o-i.position.z,l=Math.hypot(s,c),u=r.speed*e*Math.max(1,n*.7)*(r.id===`player`?1-this.impairment*.4:1);if(l<=u){if(i.position.x=a,i.position.z=o,r.path.shift(),!r.path.length){r.pose=`idle`,r.face&&this.faceTo(r.id,r.face);let e=r.onArrive;r.onArrive=void 0,e?.()}}else{let n=r.id===`player`?Math.sin(t*3)*this.impairment*.6:0,a=Math.atan2(s,c)+n;i.position.x+=Math.sin(a)*u,i.position.z+=Math.cos(a)*u;let o=i.rotation.y,l=Math.atan2(s,c)-o;l=Math.atan2(Math.sin(l),Math.cos(l)),i.rotation.y=o+l*Math.min(1,e*12)}}else if(r.id!==`player`&&n>0&&r.pose===`idle`&&(r.wanderAt-=e*n,r.wanderAt<=0&&this.current)){r.wanderAt=4+Math.random()*8;let e=this.current.npcSpots[Math.floor(Math.random()*this.current.npcSpots.length)],t=new H((Math.random()-.5)*1.6,0,(Math.random()-.5)*1.6);this.walk(r.id,e.clone().add(t))}r.avatar.update(e,t,r.pose)}this.marker.position.y=2.75+Math.sin(t*3)*.12;for(let t of this.ripples)t.age+=e,t.mesh.scale.setScalar(1+t.age*3),t.mesh.material.opacity=Math.max(0,1-t.age/.7),t.age>.7&&(t.mesh.removeFromParent(),t.mesh.geometry.dispose(),t.mesh.material.dispose());this.ripples=this.ripples.filter(e=>e.age<=.7);let r=this.renderer.domElement.getBoundingClientRect();for(let e of this.goalMarkers){let n=e.at.clone().project(this.camera.cam),i=Math.sin(t*3)*4;e.el.style.transform=`translate(${r.left+(n.x+1)/2*r.width}px, ${r.top+(1-n.y)/2*r.height+i}px) translate(-50%, -100%)`}for(let[e,t]of this.npcBadges){let n=this.screenOf(e);n&&(t.style.transform=`translate(${n.x}px, ${n.y-6}px) translate(-50%, -100%)`)}let i=this.screenOf(`player`);i&&!this.youTag.hidden&&(this.youTag.style.transform=`translate(${i.x}px, ${i.y-34}px) translate(-50%, -100%)`),this.marker.rotation.y=t*1.5,this.ring.material.opacity=.55+Math.sin(t*4)*.25,this.current?.update?.(t);let a=performance.now();this.bubbles=this.bubbles.filter(e=>{if(a>e.until)return e.el.remove(),!1;let t=this.screenOf(e.actorId);return t&&(e.el.style.transform=`translate(${t.x}px, ${t.y}px) translate(-50%, -100%)`),!0}),this.camera.shake=this.impairment,this.camera.update(e,t),this.impairPass.uniforms.amount.value=this.impairment,this.impairPass.uniforms.time.value=t,this.impairPass.enabled=this.impairment>.01,this.composer.render(e)}playerPos(){return this.actors.get(`player`)?.avatar.root.position??new H}},Up=5,Wp=class{s;stage;hud;scene;present=[];speed=1;queue=[];running=null;event=null;idleMinutes=0;mode=`menu`;last=performance.now();t=0;keys=new Set;touring=!1;lastEventAt=-999;constructor(){this.stage=new Hp(Md(`#viewport`),Md(`#bubbles`)),this.stage.onPick=e=>this.onPick(e),this.stage.onMarker=(e,t)=>this.doGoal(e,t),this.stage.load(hp.park({ownedItems:[],age:14}),qp(),[]),this.stage.camera.goalOrbit(),addEventListener(`keyup`,e=>this.keys.delete(e.key.toLowerCase())),addEventListener(`blur`,()=>this.keys.clear()),addEventListener(`keydown`,e=>{if(this.mode!==`scene`)return;let t=e.key.toLowerCase();Gp.has(t)&&(e.preventDefault(),this.keys.size||this.dropWalking(),this.keys.add(t),Yd()),e.key===` `&&this.setSpeed(+!this.speed),(e.key===`1`||e.key===`2`||e.key===`3`)&&this.setSpeed(Number(e.key))}),requestAnimationFrame(this.loop),addEventListener(`pagehide`,()=>this.saveOnExit()),document.addEventListener(`visibilitychange`,()=>document.hidden&&this.saveOnExit()),this.title()}title(){this.mode=`menu`,this.hud?.hide();let e=Fu();Rf(!!e,()=>this.create(),()=>{e&&this.begin(e)})}create(){Bf(e=>this.begin(_d(e)))}begin(e){this.s=e,Bd(),this.hud=Kd({leave:()=>this.leaveScene(),cancel:e=>this.cancel(e),goal:e=>this.doGoal(e),resume:()=>this.setSpeed(1)}),this.hud.hide(),this.relabelPlan(),e.plan.length&&e.pickIndex<e.plan.length?this.enterScene(e.midScene):this.plan()}saveOnExit(){this.s&&this.mode!==`menu`&&this.s.alive&&(this.dropRunning(),this.queue=[],Pu(this.s))}tour(e){if(this.mode!==`scene`)return;let t=this.speed;tf(this.stage.mobile,{force:e,onStart:()=>{this.touring=!0,this.setSpeed(0)},onEnd:()=>{this.touring=!1,this.setSpeed(t||1)}})}relabelPlan(){for(let e of this.s.plan){let t=Sd(this.s,e.slot).find(t=>t.scene===e.scene&&t.withNpc===e.withNpc);t&&(e.label=t.label)}}plan(){this.mode=`modal`,this.hud?.hide(),su(this.s),Vf(this.s,()=>{Bd(),this.enterScene()},{save:()=>Pu(this.s),quit:()=>{Pu(this.s),Pd(_(`Game saved`),`good`),this.title()}})}enterScene(e=!1){let t=this.s,n=t.plan[t.pickIndex];e||(t.clock=Gl[n.slot],t.sceneMinutesLeft=180,t.sceneEventsFired=[],t.peakImpairment=t.impairment),t.midScene=!0,this.lastEventAt=t.clock-30,this.queue=[],this.dropRunning(),this.idleMinutes=0;let r=hp[n.scene]({ownedItems:t.ownedItems,age:t.player.age});if(this.scene=r,this.present=this.castFor(n.scene,r,n.withNpc),this.stage.load(r,t.player,this.present),this.stage.camera.resetView(),this.stage.camera.focus(r.spawn.clone().multiplyScalar(.75)),this.refreshGoalMarkers(),this.refreshBadges(),this.mode=`scene`,this.hud.show(),n.withNpc){let e=vd(t,n.withNpc);e&&setTimeout(()=>this.stage.bubble(e.id,_(`Hey {name}! 👋`,{name:t.player.name})),600)}t.queuedEvents.length?setTimeout(()=>this.fireQueued(),900):setTimeout(()=>this.tour(!1),700),t.flags.includes(`hungover`)&&t.pickIndex===0&&Pd(_(`🤕 Hungover: everything is harder today`),`bad`)}castFor(e,t,n){let r=this.s,i=Math.min(t.npcSpots.length,e===`party`||e===`school`?6:4),a=[],o=vd(r,n);o&&a.push(o);let s=r.npcs.filter(e=>e!==o&&(t.crowd.includes(e.vibe)||e.dating));for(;a.length<i&&s.length;){let t=Math.floor(Ul(r)*s.length),[n]=s.splice(t,1);(n.vibe!==`mentor`||e===`school`||e===`park`||e===`gym`)&&(Ul(r)<.75||n.dating||n.friendship>40)&&a.push(n)}return a}setSpeed(e){this.speed=e}onPick(e){if(this.mode!==`scene`||!this.scene)return;let t=this.s;if(e.kind===`ground`){Yd(),this.enqueue({kind:`walk`,point:e.point},!0);return}if(e.kind===`self`){Xd(e.x,e.y,t.player.name,[{icon:`🧭`,label:_(`Think it over`),run:()=>Pd(qu(t).replace(/[“”「」]/g,``),`neutral`,5200)},{icon:`💧`,label:_(`Drink water`),run:()=>this.enqueueAction(wl.water)},...t.impairment>20?[{icon:`🚕`,label:_(`Call a ride home`),run:()=>this.callRide()}]:[]]);return}if(e.kind===`object`){let n=e.obj,r=new Set(t.dailyGoals.filter(e=>!e.done).flatMap(e=>e.actions)),i=[...n.actions].sort((e,t)=>Number(r.has(t))-Number(r.has(e))).map(e=>wl[e]).filter(Boolean).map(e=>({icon:e.icon,label:e.label,badge:r.has(e.id)?_(`⭐ Goal`):e.gate?Object.entries(e.gate).map(([e,t])=>`${Lu(e)} ${t}`).join(` `):void 0,disabled:Tl(t,e)?void 0:Kp(t,e),run:()=>e.id===`callRide`?this.callRide():this.enqueue({kind:`object`,obj:n,action:e})}));Xd(e.x,e.y,n.label,i);return}let n=vd(t,e.id),r=t.dailyGoals.some(e=>!e.done&&e.kind===`social`);if(!n)return;let i=Wu(t,n).map(e=>({icon:e.icon,label:e.label,badge:r&&[`talk`,`joke`,`compliment`,`deepTalk`].includes(e.id)?_(`⭐ Goal`):e.gateEq?`EQ ${e.gateEq}`:void 0,run:()=>this.enqueue({kind:`social`,npc:n,social:e.id})})),a=Uu.filter(e=>e.gateEq&&t.player.attrs.eq<e.gateEq).map(e=>({icon:e.icon,label:e.label,disabled:_(`Needs EQ {n}`,{n:e.gateEq}),run:()=>{}}));Xd(e.x,e.y,`${n.name} · ${Ru(n.vibe)}`,[...i,...a])}callRide(){let e=this.s;e.money<15?(Pd(_(`Not enough money for a ride. Call family instead.`),`bad`),e.needs.social=Math.max(0,e.needs.social-5)):e.money-=15,Yl(e,`drunkDriving`),Pd(_(`🚕 You got home safe. Smart call.`),`good`),this.leaveScene()}enqueue(e,t=!1){if(t&&(this.queue=[],this.running&&(this.stage.stop(`player`),this.dropRunning())),this.queue.length>=5)return Pd(_(`Queue is full`),`neutral`,1200);this.queue.push(e),this.idleMinutes=0}enqueueAction(e){let t=this.scene?.objects.find(t=>t.actions.includes(e.id));t?this.enqueue({kind:`object`,obj:t,action:e}):this.enqueue({kind:`object`,obj:{id:`self`,label:_(`Self`),actions:[],mesh:new Kn,footprint:{x:0,z:0,w:0,d:0},use:this.stage.playerPos().clone(),face:this.stage.playerPos().clone().add(new H(0,0,1))},action:e})}dropRunning(){let e=this.running;if(this.running=null,e?.phase===`doing`&&e.job.kind===`object`&&(e.job.action.money??0)<0){let t=1-e.done/e.job.action.minutes;this.s.money+=-e.job.action.money*t}}dropWalking(){this.running?.phase===`walking`&&(this.running=null,this.queue[0]?.kind===`walk`&&this.queue.shift()),this.idleMinutes=0}cancel(e){e===0&&this.running?(this.stage.stop(`player`),this.dropRunning(),this.queue.shift()):this.queue.splice(e,1)}startNext(){let e=this.queue[0];if(!e)return;this.running={job:e,phase:`walking`,done:0};let t=()=>{if(this.running?.job!==e)return;if(e.kind===`walk`)return this.finish();if(e.kind===`object`&&!jd(this.s,e.action))return Pd(_(`Not enough money`),`bad`),this.finish(!0);this.running.phase=`doing`,this.running.before={...this.s.player.attrs};let t=e.kind===`object`&&[`dance`].includes(e.action.id)?`dance`:e.kind===`object`&&[`nap`,`sitBench`,`watchTv`,`videoGames`,`mingle`].includes(e.action.id)||e.kind===`social`?`idle`:`busy`;if(this.stage.setPose(`player`,t),e.kind===`social`){this.stage.faceTo(e.npc.id,this.stage.playerPos());let t=Uu.find(t=>t.id===e.social);this.stage.bubble(`player`,t.icon,1400)}};e.kind===`walk`?this.stage.walk(`player`,e.point,void 0,t):e.kind===`object`?this.stage.walk(`player`,e.obj.use,e.obj.face,t):this.stage.approach(`player`,e.npc.id,t)}finish(e=!1){let t=this.running;if(this.running=null,this.queue.shift(),this.stage.setPose(`player`,`idle`),!t||e)return;let n=this.s;if(t.job.kind===`object`){let e=t.job.action;t.before&&this.showGains(t.before),this.celebrate($u(n,e.id)),(e.id===`takeTest`||e.id===`attendClass`)&&(n.gpa=kl(n.gpa+(1.5+n.player.attrs.intelligence/40-n.gpa)*.04,0,4));let r=e.triggers?ku(n,this.scene.id,e.id,this.present):null;r&&this.openEvent(r)}else if(t.job.kind===`social`){let e=Ku(n,t.job.npc,t.job.social);this.stage.bubble(t.job.npc.id,e.good?`😊`:`😕`,1600),Pd(e.text,e.good?`good`:`bad`,2600),this.celebrate(ed(n,e.good)),this.refreshBadges(),e.lesson&&n.report.lessons.includes(e.lesson)&&Pd(_(`📓 Lesson unlocked`),`lesson`,2e3)}}fireQueued(){if(this.event||this.mode!==`scene`)return;let e=this.s.queuedEvents.shift();if(!e)return;let t=Au(this.s,e,this.present);t&&this.openEvent(t)}openEvent(e){this.event=e,this.lastEventAt=this.s.clock,Yd(),e.ctx.actor&&this.present.includes(e.ctx.actor)&&this.stage.approach(e.ctx.actor.id,`player`),e.choices.length?Rd(e,this.s.impairment,t=>this.resolve(e,t)):this.event=null}resolve(e,t){let n=t.resolve(e.ctx),r=ju(this.s,e,n);this.stage.restyle(this.s.player),this.refreshBadges(),zd(r,()=>{if(Bd(),this.event=null,!this.s.alive)return this.gameOver();if(n.leave)return this.leaveScene();this.s.queuedEvents.length&&this.fireQueued()})}leaveScene(){if(this.mode!==`scene`||this.event)return;Yd();let e=this.s;if(this.dropRunning(),this.scene&&this.celebrate(td(e,this.scene.id)),e.pickIndex+=1,e.midScene=!1,Pu(e),e.pickIndex<e.plan.length)return this.enterScene();this.mode=`modal`,this.hud.hide();let t=iu(e);if(Pu(e),!t)return this.gameOver();Hf(e,()=>this.plan())}showGains(e){let t={physical:`💪`,appearance:`✨`,intelligence:`🧠`,eq:`💛`},n=Dl.map(t=>[t,this.s.player.attrs[t]-e[t]]).filter(([,e])=>Math.abs(e)>=.05).map(([e,n])=>`${n>0?`+`:``}${n.toFixed(1)} ${t[e]}`);n.length&&this.stage.bubble(`player`,n.join(`  `),2200,n.some(e=>e.startsWith(`-`))&&!n.some(e=>e.startsWith(`+`))?`gain neg`:`gain`)}celebrate(e){for(let t of e){let e=Object.entries(t.reward).map(([e,t])=>`+${t} ${{physical:`💪`,appearance:`✨`,intelligence:`🧠`,eq:`💛`}[e]}`).join(` `);Pd(_(`✅ Goal complete: {text}  {reward} ⭐`,{text:_(t.text),reward:e}),`good`,3400)}for(let e of od(this.s))Pd(_(`🏆 Life goal achieved: {text}!`,{text:e.text}),`lesson`,4200);e.length&&this.refreshGoalMarkers()}doGoal(e,t){if(this.mode!==`scene`||!this.scene)return;let n=this.s,r=n.dailyGoals.find(t=>t.id===e);if(!r||r.done)return;if(r.kind===`social`){let e=this.stage.playerPos(),t=this.present.filter(e=>e.vibe!==`mentor`||this.present.length===1).sort((t,n)=>(this.stage.distanceTo(t.id,e)??99)-(this.stage.distanceTo(n.id,e)??99))[0];return t?this.enqueue({kind:`social`,npc:t,social:`talk`}):Pd(_(`Nobody to chat with here. Try a busier place.`),`neutral`)}if(r.kind===`sober`)return Pd(_(`🧠 Just enjoy the party without letting your Impairment climb past 30. It completes when you leave.`),`neutral`,4200);let i=t?this.scene.objects.find(e=>e.id===t):this.bestObjectFor(r),a=i&&r.actions.map(e=>wl[e]).find(e=>e&&i.actions.includes(e.id));if(i&&a)return Tl(n,a)?(Yd(),this.enqueue({kind:`object`,obj:i,action:a})):Pd(`${a.label}: ${Kp(n,a)}`,`bad`);let o=r.scene?Iu(r.scene):_(`another place`);Pd(_(`You can do “{text}” at {where} later today.`,{text:_(r.text),where:o}),`neutral`,3200)}refreshBadges(){this.stage.setNpcBadges(this.present.map(e=>{let t=e.friendship>=30;return{id:e.id,friend:t||e.dating,icon:e.dating?`💕`:t?`💛`:`❓`,title:e.dating?_(`Dating`):_(t?`Friend`:`Not a friend yet`)}}))}refreshGoalMarkers(){if(!this.scene)return;let e=this.s.dailyGoals.filter(e=>!e.done&&e.kind===`action`),t=[];for(let n of e){let e=this.bestObjectFor(n);e&&!t.some(t=>t.objectId===e.id)&&t.push({objectId:e.id,icon:n.icon,goalId:n.id})}this.stage.setGoalMarkers(t)}bestObjectFor(e){let t=this.scene?.objects.filter(t=>e.actions.some(e=>t.actions.includes(e)))??[],n=t.find(n=>e.actions.includes(n.actions[0])&&t.filter(e=>e.actions[0]===n.actions[0]).length===1);if(n)return n;let r=this.stage.playerPos();return t.sort((e,t)=>e.use.distanceTo(r)-t.use.distanceTo(r))[0]}gameOver(){this.mode=`modal`,this.hud?.hide(),Pu(this.s),Uf(this.s,()=>this.create())}autonomy(){let e=this.s;if(!e.freeWill||!this.scene||this.queue.length)return;let t=Ol.reduce((t,n)=>e.needs[n]<e.needs[t]?n:t,`energy`);if(e.needs[t]>30)return;let n=null;for(let r of this.scene.objects)for(let i of r.actions){let a=wl[i];if(!a||!Tl(e,a)||a.impairment||a.money)continue;let o=(a.needs?.[t]??0)/a.minutes;o>0&&(!n||o>n.v)&&(n={o:r,a,v:o})}n?(this.enqueue({kind:`object`,obj:n.o,action:n.a}),this.stage.bubble(`player`,`${n.a.icon}?`,1200,`think`)):t===`social`&&this.present.length&&this.enqueue({kind:`social`,npc:this.present[Math.floor(Ul(e)*this.present.length)],social:`talk`})}loop=e=>{let t=Math.min(.05,(e-this.last)/1e3);this.last=e,this.t+=t;let n=this.mode===`scene`&&!this.event,r=n?this.speed:0;if(n){let e=this.keys,n=(e.has(`w`)||e.has(`arrowup`)?1:0)-(e.has(`s`)||e.has(`arrowdown`)?1:0),r=(e.has(`d`)||e.has(`arrowright`)?1:0)-(e.has(`a`)||e.has(`arrowleft`)?1:0);this.stage.steer(n,r,t)&&(this.idleMinutes=0)}n&&this.speed>0&&!this.keys.size?this.simulate(t*Up*this.speed):n&&this.speed>0&&this.simulate(t*Up*this.speed,!0),this.stage.impairment+=((this.s?.impairment??0)/100-this.stage.impairment)*Math.min(1,t*2),this.stage.frame(t,this.t,this.mode===`menu`?1:r),this.mode===`scene`&&this.hud&&this.hud.update(this.s,this.hudInfo()),requestAnimationFrame(this.loop)};simulate(e,t=!1){let n=this.s,r=t||this.running?.phase===`walking`?0:e;kd(n,r);let i=n.sceneMinutesLeft;n.sceneMinutesLeft-=r,i>30&&n.sceneMinutesLeft<=30&&Pd(_(`⏰ 30 minutes left here`),`neutral`,2200),!t&&!this.running&&this.queue.length&&this.startNext();let a=this.running;if(a&&a.phase===`doing`){if(a.job.kind===`object`){let e=a.job.action,t=Math.min(r,e.minutes-a.done);Ad(n,e,t/e.minutes),a.done+=t,a.done>=e.minutes&&this.finish()}else if(a.job.kind===`social`){let e=Uu.find(e=>e.id===a.job.social)?.minutes??10;a.done+=r,a.done>=e&&this.finish()}}if(t||this.running||this.queue.length||(this.idleMinutes+=r,this.idleMinutes>12&&(this.idleMinutes=0,this.autonomy())),!this.event&&this.scene&&n.clock-this.lastEventAt>45){let e=Ou(n,this.scene.id,this.present,r);e&&this.openEvent(e)}let o=this.running?.phase===`doing`&&n.sceneMinutesLeft>-120;n.sceneMinutesLeft<=0&&!this.event&&!o&&(Pd(_(`⏰ Time to move on`),`neutral`,1500),this.leaveScene())}hudInfo(){let e=this.s,t=e.plan[e.pickIndex],n=this.queue.map((e,t)=>{let n=t===0&&this.running?.phase===`doing`?this.running.done/(e.kind===`object`?e.action.minutes:Uu.find(t=>e.kind===`social`&&t.id===e.social)?.minutes??10):0;return e.kind===`object`?{icon:e.action.icon,label:e.action.label,progress:n}:e.kind===`social`?{icon:Uu.find(t=>t.id===e.social)?.icon??`💬`,label:_(`{social} with {name}`,{social:Uu.find(t=>t.id===e.social)?.label??e.social,name:e.npc.name}),progress:n}:{icon:`👣`,label:_(`Walk`),progress:n}});return{scene:this.scene?.title??``,sceneId:this.scene?.id,slot:t?zu(t.slot):``,paused:this.speed===0&&!this.touring,speed:this.speed,minutesLeft:Math.max(0,e.sceneMinutesLeft),minutesTotal:180,part:e.pickIndex+1,parts:e.plan.length,queue:n}}},Gp=new Set([`w`,`a`,`s`,`d`,`arrowup`,`arrowdown`,`arrowleft`,`arrowright`]);function Kp(e,t){return t.minAge!==void 0&&e.player.age<t.minAge?_(`Age {minAge}+`,{minAge:t.minAge}):t.money&&e.money<-t.money?_(`Not enough money`):t.gate?_(`Needs {join}`,{join:Object.entries(t.gate).map(([e,t])=>`${Lu(e)} ${t}`).join(`, `)}):_(`Unavailable`)}function qp(){return{id:`player`,name:``,gender:`female`,age:14,attrs:{physical:0,appearance:0,intelligence:0,eq:0},look:{skin:`#e0ac82`,hair:`#4a3020`,hairStyle:`long`,shirt:`#9b5de5`,pants:`#264653`,build:1}}}var Jp=`modulepreload`,Yp=function(e,t){return new URL(e,t).href},Xp={},Zp={},Qp=function(e){return e.pathname.endsWith(`.css`)},$p=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},em=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Yp(t,n);let r=s(t),i=Qp(r);return $p(Xp,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?Zp[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:Jp,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete Zp[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(Zp[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};document.documentElement.lang=h(),document.title=_(`LifeSim: Choices`),new Wp,em(async()=>{let{registerSW:e}=await import(`./virtual_pwa-register-CdwShN1t.js`);return{registerSW:e}},[],import.meta.url).then(({registerSW:e})=>e({immediate:!0}));export{em as t};