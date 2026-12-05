/* Đề luyện số 5 – Tiếng Anh Bậc 3 (B1)
   Tự biên soạn theo đúng form đề minh họa chính thức của ULIS – ĐHQGHN
   (25 câu Đọc / 20 câu Nghe / 2 bài Viết / 2 phần Nói).
   Chủ đề: sức khỏe – môi trường – cộng đồng. */
(function () {
  var VNU = (typeof window !== "undefined" ? window : globalThis).VNU;

  VNU.define({
    id: "bac3-mock5",
    title: "Đề luyện số 5 · Sức khỏe & môi trường",
    subtitle: "Tiếng Anh Bậc 3 (B1) – theo form chính thức",
    level: 3,
    levelLabel: "Bậc 3 · B1",
    source: "Tự biên soạn theo cấu trúc đề minh họa VNU Test Bậc 3; chủ đề tham khảo từ các bộ luyện thi B1/VSTEP và khung đề ULIS",
    official: false,
    note: "Đề do app biên soạn theo đúng số câu – thời lượng – dạng bài của đề minh họa, không phải đề thi thật.",
    sections: {
      reading: {
        minutes: 40,
        instructions: "In this section, you are going to read several texts and choose the best answer to each question.",
        parts: [
          {
            id: "r1",
            title: "Part 1 · Questions 1 – 7",
            instruction: "Choose the best meaning (A, B, or C) for each sign/notice.",
            kind: "sign",
            items: [
              { n: 1, sign: "GYM CLOSED\nReopens Monday 6 a.m.", options: ["The gym is closed until Monday morning.", "The gym opens at 6 every day.", "The gym closes on Monday."], key: 0, explain: "Đóng đến sáng thứ Hai, mở lại 6h." },
              { n: 2, sign: "TAKE ONE TABLET\nTWICE A DAY AFTER MEALS", options: ["Take two tablets at once.", "Take one tablet two times a day.", "Take tablets before eating."], key: 1, explain: "Mỗi lần 1 viên, ngày 2 lần, sau bữa ăn." },
              { n: 3, sign: "RECYCLING\nPlastic bottles only", options: ["All plastic can go here.", "Only plastic bottles are accepted.", "Bottles must be glass."], key: 1, explain: "“Plastic bottles only” = chỉ nhận chai nhựa." },
              { n: 4, sign: "QUIET PLEASE\nPatients resting", options: ["Patients are resting, so keep quiet.", "The hospital is closed.", "Visitors must leave."], key: 0, explain: "Bệnh nhân đang nghỉ → giữ yên tĩnh." },
              { n: 5, sign: "ORGANIC VEGETABLES\nGrown without chemicals", options: ["The vegetables contain no chemicals.", "The vegetables are imported.", "The vegetables are cheaper."], key: 0, explain: "“without chemicals” = không dùng hóa chất." },
              { n: 6, sign: "WATER SAFETY\nNo lifeguard after 6 p.m.", options: ["Swimming is forbidden after 6.", "There is no lifeguard in the evening.", "The pool closes at 6."], key: 1, explain: "Sau 6h không có nhân viên cứu hộ, không phải cấm bơi." },
              { n: 7, sign: "FOOD BANK\nDonations welcome before 4 p.m.", options: ["You can donate food before 4 p.m.", "Food is sold until 4 p.m.", "The bank closes at 4 every day."], key: 0, explain: "Có thể quyên góp thực phẩm trước 4h chiều." }
            ]
          },
          {
            id: "r2",
            title: "Part 2 · Questions 8 – 15",
            instruction: "Choose the best answer (A, B, or C) to fill in each blank.",
            kind: "cloze",
            passage:
              "Many people believe that getting healthy requires a lot of time and money. In fact, small daily habits can make a big [[8]] to your health. Walking for thirty minutes a day, for example, is one of the [[9]] ways to protect your heart. It is free, and you can do it almost anywhere.\n\nWhat you eat also [[10]]. Try to include vegetables in every meal and choose water [[11]] of sugary drinks. You do not need to give up your favourite food completely; it is better to eat it [[12]] often.\n\nSleep is another important factor. Adults who sleep less than six hours a night are more [[13]] to get ill. Going to bed at the same time every day helps your body relax.\n\nFinally, do not forget your mental health. Spending time with friends and family, or simply [[14]] a few minutes in nature, can reduce stress. If you feel worried for a long time, talk to a doctor. [[15]] small changes may seem unimportant, together they can improve your life.",
            items: [
              { n: 8, stem: "[[8]]", options: ["mistake", "difference", "decision"], key: 1, explain: "“make a big difference to” = tạo thay đổi lớn cho sức khỏe." },
              { n: 9, stem: "[[9]]", options: ["hardest", "easiest", "most expensive"], key: 1, explain: "Đi bộ là một trong những cách “easiest” = dễ nhất." },
              { n: 10, stem: "[[10]]", options: ["matters", "costs", "works"], key: 0, explain: "“What you eat also matters” = điều bạn ăn cũng quan trọng." },
              { n: 11, stem: "[[11]]", options: ["because", "instead", "although"], key: 1, explain: "“instead of” = thay vì đồ uống có đường." },
              { n: 12, stem: "[[12]]", options: ["more", "less", "fewer"], key: 1, explain: "Ăn món yêu thích “less often” = ít thường xuyên hơn." },
              { n: 13, stem: "[[13]]", options: ["possible", "probable", "likely"], key: 2, explain: "“be more likely to get ill” = có nhiều khả năng bị ốm." },
              { n: 14, stem: "[[14]]", options: ["to spend", "spend", "spending"], key: 2, explain: "Sau “or simply” dùng V-ing song song với “Spending time…” → spending." },
              { n: 15, stem: "[[15]]", options: ["Although", "Because", "If"], key: 0, explain: "“Although small changes may seem unimportant…” = mặc dù… nhưng…" }
            ]
          },
          {
            id: "r3",
            title: "Part 3 · Questions 16 – 20",
            instruction: "Choose A (True) or B (False) for each statement.",
            kind: "text-tf",
            passage:
              "Green Lane Community Garden\n\nThe garden was opened in 2018 on a piece of land that had been empty for ten years. Local residents grow vegetables, fruit and flowers, and there is a small playground for children. The garden is open every day from sunrise to sunset, and entry is free.\n\nAnyone who lives in the area can apply for a small plot. There is a waiting list, and new members must pay £10 a year to cover the cost of water and tools. Members are expected to help with community work days once a month.\n\nThe garden also runs free workshops on Saturdays, where volunteers teach children how to grow plants. In 2023, the garden produced more than 800 kilograms of food, and half of it was given to a local food bank. The garden does not use chemical pesticides.",
            items: [
              { n: 16, stem: "The garden is on land that was unused for ten years.", options: ["True", "False"], key: 0, explain: "“a piece of land that had been empty for ten years” → đúng." },
              { n: 17, stem: "Entry to the garden costs £10.", options: ["True", "False"], key: 1, explain: "Vào cửa miễn phí; £10 là phí thành viên hằng năm → sai." },
              { n: 18, stem: "Members must help once a month.", options: ["True", "False"], key: 0, explain: "“help with community work days once a month” → đúng." },
              { n: 19, stem: "Children can learn to grow plants at free workshops.", options: ["True", "False"], key: 0, explain: "“free workshops on Saturdays … teach children how to grow plants” → đúng." },
              { n: 20, stem: "The garden sells all its food.", options: ["True", "False"], key: 1, explain: "Một nửa số thực phẩm được tặng cho food bank, không bán hết → sai." }
            ]
          },
          {
            id: "r4",
            title: "Part 4 · Questions 21 – 25",
            instruction: "Choose the best answer (A, B, or C) to each question.",
            kind: "text-mcq",
            passage:
              "Every year, about one third of the food produced in the world is wasted. In rich countries, most of this waste happens in shops and homes, not on farms. Supermarkets often throw away fruit and vegetables that look unusual, even though they are perfectly safe to eat. Families buy more food than they need, forget what is in the fridge, and cook too much.\n\nThe environmental cost is huge. Growing, transporting and packaging food uses water, energy and land. When food rots in landfill, it produces methane, a gas that is much more powerful than carbon dioxide. If food waste were a country, it would be the third largest producer of greenhouse gases in the world.\n\nSome governments are taking action. France has made it illegal for large supermarkets to throw away unsold food; instead, they must donate it to charities or turn it into animal feed. In South Korea, households pay for the food they throw away, which has reduced waste by 30%. Schools in many countries now teach children how to plan meals and store food properly.\n\nConsumers can also help. Writing a shopping list, checking the fridge before going to the shops, and understanding the difference between ‘best before’ and ‘use by’ dates can make a big difference. ‘Best before’ is about quality, not safety, so food may still be good after that date.\n\nReducing food waste is not only good for the planet. It also saves families money and helps ensure that more food reaches the people who need it.",
            items: [
              { n: 21, stem: "Where does most food waste happen in rich countries?", options: ["On farms", "In shops and homes", "During transport"], key: 1, explain: "“most of this waste happens in shops and homes, not on farms”." },
              { n: 22, stem: "Why is food waste bad for the environment?", options: ["It uses land and produces methane.", "It makes food cheaper.", "It reduces water."], key: 0, explain: "Trồng/đóng gói dùng đất, nước, năng lượng; rác thực phẩm tạo methane." },
              { n: 23, stem: "What did France do?", options: ["It banned supermarkets from throwing away food.", "It raised food prices.", "It closed landfill sites."], key: 0, explain: "“made it illegal for large supermarkets to throw away unsold food”." },
              { n: 24, stem: "What does “best before” mean?", options: ["The food is unsafe after that date.", "The food may still be good after that date.", "The food must be eaten before that date."], key: 1, explain: "“Best before is about quality, not safety” → có thể vẫn tốt sau ngày đó." },
              { n: 25, stem: "What is the main idea?", options: ["Food waste is a serious problem that can be reduced.", "Supermarkets are the only cause of waste.", "Food waste is impossible to solve."], key: 0, explain: "Bài nêu quy mô vấn đề và các cách giảm lãng phí." }
            ]
          }
        ]
      },

      listening: {
        minutes: 25,
        plays: 2,
        instructions: "There are 3 parts in the test. You will hear each part TWICE.",
        parts: [
          {
            id: "l1",
            title: "Part 1 · Questions 1 – 7",
            instruction: "For each question, you will hear one monologue TWICE. Choose the right answer A, B, or C.",
            kind: "audio-mcq",
            items: [
              { n: 1, stem: "When should the woman take the medicine?", options: ["Before breakfast", "After lunch", "At bedtime"], key: 1, audio: "assets/audio/bac3-mock5-p1-q1.mp3", script: [{ s: "Narrator", t: "Question one." }, { s: "Man", t: "Take one tablet after lunch every day for five days. Do not take it on an empty stomach, and avoid alcohol while you are taking it." }], explain: "Uống sau bữa trưa, không uống lúc đói." },
              { n: 2, stem: "What is the man’s problem?", options: ["A headache", "A backache", "A cold"], key: 0, audio: "assets/audio/bac3-mock5-p1-q2.mp3", script: [{ s: "Narrator", t: "Question two." }, { s: "Man", t: "I’ve had a terrible pain in my head since this morning. I’ve taken some medicine, but it hasn’t helped. I think I need to lie down." }], explain: "“pain in my head” = đau đầu." },
              { n: 3, stem: "Where is the pharmacy?", options: ["Next to the hospital", "Opposite the supermarket", "Inside the shopping centre"], key: 2, audio: "assets/audio/bac3-mock5-p1-q3.mp3", script: [{ s: "Narrator", t: "Question three." }, { s: "Woman", t: "The pharmacy is inside the shopping centre, on the ground floor near the main entrance. It’s not the one next to the hospital; that one closed last year." }], explain: "Hiệu thuốc nằm trong trung tâm thương mại." },
              { n: 4, stem: "What does the speaker ask visitors to do?", options: ["Wash their hands", "Wear a mask", "Leave bags at the door"], key: 0, audio: "assets/audio/bac3-mock5-p1-q4.mp3", script: [{ s: "Narrator", t: "Question four." }, { s: "Woman", t: "Before entering the ward, please wash your hands with the gel by the door. Masks are not required, but visitors with a cold should not enter. Thank you for helping us protect our patients." }], explain: "“wash your hands with the gel”." },
              { n: 5, stem: "How often should you water the plant?", options: ["Every day", "Twice a week", "Once a week"], key: 2, audio: "assets/audio/bac3-mock5-p1-q5.mp3", script: [{ s: "Narrator", t: "Question five." }, { s: "Man", t: "This plant doesn’t need much water. Give it a small amount once a week, and keep it near a window but out of direct sunlight. Too much water is worse than too little." }], explain: "Tưới mỗi tuần một lần." },
              { n: 6, stem: "What time does the health centre open?", options: ["7 a.m.", "8 a.m.", "9 a.m."], key: 1, audio: "assets/audio/bac3-mock5-p1-q6.mp3", script: [{ s: "Narrator", t: "Question six." }, { s: "Woman", t: "The health centre is open from eight in the morning until six in the evening, Monday to Friday. On Saturday we open at nine and close at midday." }], explain: "Ngày thường mở 8h." },
              { n: 7, stem: "Why is the park closed?", options: ["Bad weather", "Tree cutting", "A concert"], key: 1, audio: "assets/audio/bac3-mock5-p1-q7.mp3", script: [{ s: "Narrator", t: "Question seven." }, { s: "Man", t: "The park will be closed all day on Thursday while workers cut down several dangerous trees. The playground will reopen on Friday morning." }], explain: "Đóng cửa để chặt cây nguy hiểm." }
            ]
          },
          {
            id: "l2",
            title: "Part 2 · Questions 8 – 14",
            instruction: "You will hear SEVEN short conversations. Choose the right answer A, B, or C.",
            kind: "audio-mcq",
            items: [
              { n: 8, stem: "What does the woman order?", options: ["A vegetarian dish", "A chicken dish", "A fish dish"], key: 0, audio: "assets/audio/bac3-mock5-p2-q8.mp3", script: [{ s: "Narrator", t: "Question eight." }, { s: "Man", t: "Are you ready to order?" }, { s: "Woman", t: "Yes, please. I’ll have the vegetable pasta. I don’t eat meat." }], explain: "Cô ấy gọi món chay (vegetable pasta)." },
              { n: 9, stem: "How much is the gym membership per month?", options: ["£25", "£30", "£40"], key: 1, audio: "assets/audio/bac3-mock5-p2-q9.mp3", script: [{ s: "Narrator", t: "Question nine." }, { s: "Woman", t: "How much does the gym cost?" }, { s: "Man", t: "It’s thirty pounds a month, or twenty-five if you pay for a whole year." }], explain: "Trả theo tháng là 30 bảng." },
              { n: 10, stem: "What does the man suggest?", options: ["Taking a taxi", "Walking", "Taking the bus"], key: 1, audio: "assets/audio/bac3-mock5-p2-q10.mp3", script: [{ s: "Narrator", t: "Question ten." }, { s: "Woman", t: "The station is too far to walk, isn’t it?" }, { s: "Man", t: "Actually, it’s only fifteen minutes on foot. Let’s walk; the weather is nice." }], explain: "Anh ấy đề nghị đi bộ." },
              { n: 11, stem: "Why did the woman go to the doctor?", options: ["She felt tired.", "She hurt her leg.", "She had a fever."], key: 0, audio: "assets/audio/bac3-mock5-p2-q11.mp3", script: [{ s: "Narrator", t: "Question eleven." }, { s: "Man", t: "I heard you went to the doctor. Are you ill?" }, { s: "Woman", t: "Not really. I’ve been feeling very tired for weeks, so I wanted to check that everything is normal." }], explain: "Cô ấy đi khám vì cảm thấy mệt." },
              { n: 12, stem: "What will they buy tomorrow?", options: ["Fruit", "Bread", "Milk"], key: 0, audio: "assets/audio/bac3-mock5-p2-q12.mp3", script: [{ s: "Narrator", t: "Question twelve." }, { s: "Woman", t: "We need bread and milk, but the shop is closing in five minutes." }, { s: "Man", t: "We still have bread and milk at home. Let’s get some fruit from the market tomorrow instead." }], explain: "Họ đã có bánh mì và sữa ở nhà; mai sẽ mua trái cây." },
              { n: 13, stem: "What day is the recycling collection?", options: ["Monday", "Tuesday", "Thursday"], key: 2, audio: "assets/audio/bac3-mock5-p2-q13.mp3", script: [{ s: "Narrator", t: "Question thirteen." }, { s: "Man", t: "When do they collect the recycling?" }, { s: "Woman", t: "Every Thursday morning. Put the bins out on Wednesday evening." }], explain: "Thu gom vào thứ Năm." },
              { n: 14, stem: "What does the woman think of the new café?", options: ["It is expensive.", "It is noisy.", "It is healthy."], key: 0, audio: "assets/audio/bac3-mock5-p2-q14.mp3", script: [{ s: "Narrator", t: "Question fourteen." }, { s: "Man", t: "Have you tried the new café on the corner?" }, { s: "Woman", t: "Yes, the food is good, but a sandwich and a coffee cost me twelve pounds. That’s too much for lunch." }], explain: "Cô ấy thấy đắt (12 bảng cho bữa trưa)." }
            ]
          },
          {
            id: "l3",
            title: "Part 3 · Questions 15 – 17",
            instruction: "Listen to a phone conversation about a doctor’s appointment. Decide if each statement is A (correct) or B (incorrect).",
            kind: "audio-tf",
            audio: "assets/audio/bac3-mock5-p3a.mp3",
            script: [
              { s: "Narrator", t: "Questions fifteen to seventeen." },
              { s: "Woman", t: "Good morning, City Health Centre." },
              { s: "Man", t: "Hello. I’d like an appointment with Dr Lee, please." },
              { s: "Woman", t: "Are you free on Thursday at ten?" },
              { s: "Man", t: "I’m working then. Is there anything after five?" },
              { s: "Woman", t: "Yes, five thirty on Friday." },
              { s: "Man", t: "That’s fine." },
              { s: "Woman", t: "Please arrive ten minutes early and bring your insurance card." }
            ],
            items: [
              { n: 15, stem: "The appointment is on Friday at 5.30.", options: ["True", "False"], key: 0, explain: "“five thirty on Friday” → đúng." },
              { n: 16, stem: "The patient must arrive early.", options: ["True", "False"], key: 0, explain: "“arrive ten minutes early” → đúng." },
              { n: 17, stem: "The patient does not need to bring anything.", options: ["True", "False"], key: 1, explain: "Phải mang thẻ bảo hiểm → sai." }
            ]
          },
          {
            id: "l4",
            title: "Part 3 · Questions 18 – 20",
            instruction: "Listen to a talk about recycling at home. Decide if each statement is A (correct) or B (incorrect).",
            kind: "audio-tf",
            audio: "assets/audio/bac3-mock5-p3b.mp3",
            script: [
              { s: "Narrator", t: "Questions eighteen to twenty." },
              { s: "Woman", t: "Welcome to the recycling workshop. In this city, we collect paper, glass and metal every Tuesday, and plastic every second Friday. Please rinse containers before putting them in the bin. Batteries and old medicines should not go in the recycling bin; take them to the pharmacy. If you are not sure whether something can be recycled, check the symbol on the packet or ask at the library. Our website has a short video that explains the system." }
            ],
            items: [
              { n: 18, stem: "Paper is collected every Tuesday.", options: ["True", "False"], key: 0, explain: "“collect paper, glass and metal every Tuesday” → đúng." },
              { n: 19, stem: "Plastic is collected every week.", options: ["True", "False"], key: 1, explain: "Nhựa thu mỗi hai tuần (“every second Friday”) → sai." },
              { n: 20, stem: "Batteries can be left in the recycling bin.", options: ["True", "False"], key: 1, explain: "Pin không được để trong thùng tái chế, phải mang ra hiệu thuốc → sai." }
            ]
          }
        ]
      },

      writing: {
        minutes: 40,
        instructions: "There are 2 tasks. Write your answers in the boxes below.",
        tasks: [
          {
            id: "w1",
            title: "Task 1 · 20 minutes",
            prompt:
              "A friend has been feeling stressed because of work. Write an email (at least 80 words) to give some advice. In your email, you should:\n• say why you are writing;\n• suggest two healthy habits;\n• invite your friend to do something with you at the weekend.",
            minWords: 80,
            checklist: ["Có lời chào và lời kết", "Nêu lý do viết", "Gợi ý 2 thói quen tốt", "Mời bạn làm gì đó cuối tuần", "Đủ 80 từ"],
            sample:
              "Hi Mai,\n\nI heard that work has been very stressful recently, and I wanted to send you a quick message. Two things really helped me when I felt the same. First, try to go for a short walk after dinner; even twenty minutes makes a difference. Second, turn off your phone an hour before bed so that you can sleep better.\n\nWould you like to go for a walk in the park this Saturday morning? We can have coffee afterwards and talk.\n\nTake care,\nLinh"
          },
          {
            id: "w2",
            title: "Task 2 · 20 minutes (chọn 1 trong 2 đề)",
            prompt:
              "Choose ONE of the following tasks and write at least 100 words.\n\nTask 2.1: Write a paragraph about ways to reduce plastic waste in your community.\n\nOR\n\nTask 2.2: Write a paragraph about why sleep is important for students.",
            minWords: 100,
            checklist: ["Mở đoạn nêu chủ đề", "2–3 ý chính kèm ví dụ", "Dùng từ nối", "Câu kết", "Đủ 100 từ"],
            sample:
              "Task 2.1 – Ways to reduce plastic waste in my community\n\nThere are several simple ways to reduce plastic waste in our community. Firstly, shops can stop giving free plastic bags and offer paper bags or boxes instead. Customers should bring their own bags when they go shopping. Secondly, schools and offices can provide water fountains so that people refill their bottles instead of buying new ones. Thirdly, the local government can organise recycling points and explain clearly what can be recycled. Finally, restaurants could use paper straws and reusable containers. If everyone makes a small effort, the amount of plastic in our streets and rivers will fall quickly."
          }
        ]
      },

      speaking: {
        minutes: 8,
        criteria: ["Fluency & coherence", "Grammar", "Vocabulary", "Pronunciation"],
        instructions: "2 phần, 8 phút. Ghi âm lại để tự nghe và tự chấm.",
        parts: [
          {
            id: "s1",
            title: "Part 1 · Social interaction (3 phút)",
            questions: [
              "What do you do to stay healthy?",
              "Do you prefer cooking at home or eating out? Why?",
              "How much sleep do you usually get?",
              "Are there any parks or green spaces near your home?",
              "What can people do to keep their city clean?"
            ],
            sample:
              "I try to stay healthy by walking every day and eating vegetables with most meals. I prefer cooking at home because it is cheaper and I know what is in the food, although I sometimes eat out with friends at the weekend. I usually get about seven hours of sleep, which is enough for me. There is a small park near my house, and I often go there for a run. To keep the city clean, people should use bins, recycle more and avoid plastic bags."
          },
          {
            id: "s2",
            title: "Part 2 · Cue-based description (5 phút) – chọn 1 thẻ",
            cards: [
              {
                title: "Card 1",
                prompt: "Describe a healthy habit you have.",
                bullets: ["what the habit is", "when you started it", "how it helps you"],
                followups: ["Why do some people find it hard to keep healthy habits?", "Should schools teach children about healthy living?"],
                sample:
                  "A healthy habit I have is walking for about thirty minutes every evening. I started it two years ago, when my doctor told me that I sat too much at work. At first it was difficult because I was tired after work, but after a few weeks it became part of my routine. It helps me in several ways: I sleep better, I feel less stressed, and I have more energy during the day. I usually listen to music while I walk, so it is also a relaxing time for me."
              },
              {
                title: "Card 2",
                prompt: "Describe a place where you go to relax.",
                bullets: ["where it is", "what you do there", "why it helps you relax"],
                followups: ["Do people in your country have enough time to relax?", "Is it better to relax alone or with other people?"],
                sample:
                  "The place I go to relax is a small café near my house. It is on a quiet street, with a few tables outside and a view of some trees. I usually go there on Sunday morning, order a coffee and read a book for an hour. I like it because it is not crowded and the staff never hurry you. For me, being alone in a calm place helps me forget about work and start the new week with more energy."
              }
            ]
          }
        ]
      }
    }
  });
})();
