/* Đề luyện số 1 – Tiếng Anh Bậc 3 (B1)
   Tự biên soạn theo đúng form đề minh họa chính thức của ULIS – ĐHQGHN
   (25 câu Đọc / 20 câu Nghe / 2 bài Viết / 2 phần Nói). */
(function () {
  var VNU = (typeof window !== "undefined" ? window : globalThis).VNU;

  VNU.define({
    id: "bac3-mock1",
    title: "Đề luyện số 1",
    subtitle: "Tiếng Anh Bậc 3 (B1) – theo form chính thức",
    level: 3,
    levelLabel: "Bậc 3 · B1",
    source: "Tự biên soạn theo cấu trúc đề minh họa VNU Test Bậc 3",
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
              { n: 1, sign: "STAFF ONLY\nAuthorised personnel beyond this point", options: ["Only employees may go past this point.", "Customers should ask staff for help.", "Staff must stay in this area all day."], key: 0, explain: "“STAFF ONLY” = chỉ nhân viên; “authorised personnel” = người được phép → chỉ nhân viên được đi qua." },
              { n: 2, sign: "SALE ENDS SUNDAY\nUp to 50% off selected items", options: ["Everything in the shop is half price.", "Some products are half price until Sunday.", "You can return items until Sunday."], key: 1, explain: "“selected items” = một số mặt hàng nhất định, “up to 50%” = giảm tối đa 50% → không phải tất cả." },
              { n: 3, sign: "PLEASE QUEUE HERE\nWait for your number to be called", options: ["Take a number before you pay.", "The queue moves every ten minutes.", "Wait until your number is called."], key: 2, explain: "Biển yêu cầu xếp hàng và chờ đến lượt số của mình được gọi." },
              { n: 4, sign: "NO FOOD OR DRINK\nIN THE LIBRARY", options: ["You must not eat or drink here.", "Food is sold only outside.", "Drinks are allowed at the desk."], key: 0, explain: "“NO FOOD OR DRINK” = cấm ăn uống trong thư viện." },
              { n: 5, sign: "FREE DELIVERY\nOn orders over $50", options: ["Delivery is free for every order.", "Delivery costs nothing if you spend more than $50.", "Orders over $50 arrive the next day."], key: 1, explain: "Miễn phí giao hàng chỉ với đơn trên 50 đô." },
              { n: 6, sign: "SWIMMING POOL CLOSED\nFor maintenance until 15 May", options: ["The pool closes on 15 May.", "The pool is open only in May.", "The pool will reopen after 15 May."], key: 2, explain: "“closed … until 15 May” = đóng đến 15/5 → mở lại sau ngày đó." },
              { n: 7, sign: "LIFT OUT OF ORDER\nPlease use the stairs", options: ["You cannot use the lift at the moment.", "The stairs are being repaired.", "Staff will help you carry things."], key: 0, explain: "“out of order” = hỏng → hiện không dùng được thang máy." }
            ]
          },
          {
            id: "r2",
            title: "Part 2 · Questions 8 – 15",
            instruction: "Choose the best answer (A, B, or C) to fill in each blank.",
            kind: "cloze",
            passage:
              "Most people know that sleep is important, but few [[8]] how much it affects their daily life. During sleep, the brain [[9]] information collected during the day and stores what matters. Adults need between seven and nine hours a night, [[10]] teenagers may need even more. People who sleep less than six hours are more [[11]] to catch colds and to feel stressed.\n\nTo sleep better, experts suggest [[12]] screens at least an hour before bed and keeping the bedroom dark and cool. Caffeine after lunch can also [[13]] falling asleep, so it is better to avoid coffee in the afternoon. [[14]] these simple habits, you can improve both your mood and your [[15]] at work.",
            items: [
              { n: 8, stem: "[[8]]", options: ["realise", "remind", "imagine"], key: 0, explain: "“few realise how much…” = ít người nhận ra mức độ ảnh hưởng." },
              { n: 9, stem: "[[9]]", options: ["processes", "produces", "prevents"], key: 0, explain: "Não “xử lý” thông tin → processes." },
              { n: 10, stem: "[[10]]", options: ["although", "whereas", "because"], key: 1, explain: "So sánh đối lập hai nhóm (người lớn / thanh thiếu niên) → whereas." },
              { n: 11, stem: "[[11]]", options: ["likely", "possible", "probable"], key: 0, explain: "Cấu trúc “be more likely to do sth” = có nhiều khả năng làm gì." },
              { n: 12, stem: "[[12]]", options: ["to avoid", "avoiding", "avoid"], key: 1, explain: "“suggest + V-ing” → avoiding." },
              { n: 13, stem: "[[13]]", options: ["delay", "deny", "damage"], key: 0, explain: "Caffeine làm “trì hoãn” việc ngủ → delay." },
              { n: 14, stem: "[[14]]", options: ["By", "With", "For"], key: 1, explain: "“With these simple habits, you can…” = với những thói quen này." },
              { n: 15, stem: "[[15]]", options: ["performance", "performer", "performing"], key: 0, explain: "Cần danh từ chỉ “hiệu suất làm việc” → performance." }
            ]
          },
          {
            id: "r3",
            title: "Part 3 · Questions 16 – 20",
            instruction: "Choose A (True) or B (False) for each statement.",
            kind: "text-tf",
            passage:
              "Riverside Language Centre – Summer 2026\n\nOur summer courses run for six weeks, from 1 June to 12 July. Classes are available in the morning (8.30–10.00) or in the evening (18.00–19.30), so you can choose the time that suits your job or study.\n\nBefore you join, you take a short placement test online. The test is free and takes about 25 minutes; it helps us put you in the right class.\n\nAll our teachers are qualified and have at least five years of experience. Classes have a maximum of twelve students, and every course includes two one-to-one tutorials.\n\nStudents and teachers receive a 10% discount. The full fee is 3,200,000 VND, and the first lesson is free, so you can try before you pay.\n\nTo register, visit riverside.edu.vn or call 024 5555 1234.",
            items: [
              { n: 16, stem: "The centre offers lessons at two different times of day.", options: ["True", "False"], key: 0, explain: "Có lớp buổi sáng (8.30–10.00) và buổi tối (18.00–19.30) → True." },
              { n: 17, stem: "New students must pay for the placement test.", options: ["True", "False"], key: 1, explain: "“The test is free” → không phải trả tiền → False." },
              { n: 18, stem: "The summer course lasts less than two months.", options: ["True", "False"], key: 0, explain: "6 tuần (1/6 – 12/7) < 2 tháng → True." },
              { n: 19, stem: "Only university students can receive a discount.", options: ["True", "False"], key: 1, explain: "Giảm giá cho “students and teachers”, không chỉ sinh viên đại học → False." },
              { n: 20, stem: "You can try a lesson before you register.", options: ["True", "False"], key: 0, explain: "“the first lesson is free, so you can try before you pay” → True." }
            ]
          },
          {
            id: "r4",
            title: "Part 4 · Questions 21 – 25",
            instruction: "Choose the best answer (A, B, or C) to each question.",
            kind: "text-mcq",
            passage:
              "Every Saturday morning, in a small hall in the north of the city, a group of volunteers opens the doors of a ‘repair café’. People arrive carrying broken lamps, torn jackets, old radios and bicycles with flat tyres. Instead of throwing these things away, they sit down with a volunteer and try to fix them.\n\nThe idea began in the Netherlands in 2009 and has spread to more than thirty countries. The rules are simple: you bring a broken item, you stay while it is repaired, and you pay nothing except the cost of any spare parts. Volunteers are not paid; most of them are retired engineers, tailors or electricians who want to share their skills.\n\nSupporters say repair cafés are about more than saving money. Every repaired object is one less item in landfill, and making things last is one of the cheapest ways to fight climate change. A recent study found that the average European throws away about 11 kilograms of electronics every year, and much of it could be repaired.\n\nThe cafés also have a social purpose. Many visitors are older people who live alone, and the weekly meeting has become a chance to talk, drink tea and feel part of a community. ‘I come for the company as much as for the repairs,’ one visitor said.\n\nHowever, repair cafés face difficulties. New products are often designed so that they cannot be opened easily, and some companies refuse to sell spare parts. Volunteers also need insurance and training, which costs money. For these reasons, some cafés have closed after only a year.\n\nStill, the movement is growing. Local governments in several cities now provide free rooms, and schools invite volunteers to teach students how to repair things. As one organiser put it, ‘We are not just fixing objects. We are changing the way people think about what they own.’",
            items: [
              { n: 21, stem: "What do people do at a repair café?", options: ["They buy second-hand objects.", "They repair broken items with volunteers.", "They learn how to sell spare parts."], key: 1, explain: "Đoạn 1: “they sit down with a volunteer and try to fix them”." },
              { n: 22, stem: "What is “spread” in paragraph 2 closest in meaning to?", options: ["expanded", "disappeared", "returned"], key: 0, explain: "“has spread to more than thirty countries” = lan rộng/mở rộng ra 30 nước → expanded." },
              { n: 23, stem: "According to paragraph 3, repairing objects helps the environment because", options: ["it reduces the amount of waste.", "it makes new products cheaper.", "it saves energy in factories."], key: 0, explain: "“Every repaired object is one less item in landfill” → giảm rác thải." },
              { n: 24, stem: "What difficulty is mentioned in paragraph 5?", options: ["Volunteers are not well trained.", "Some products are hard to open.", "Visitors have to pay for insurance."], key: 1, explain: "“New products are often designed so that they cannot be opened easily”." },
              { n: 25, stem: "What is the main idea of the passage?", options: ["Repair cafés bring environmental and social benefits.", "Repair cafés are replacing traditional shops.", "Governments should pay for all repairs."], key: 0, explain: "Bài nêu lợi ích môi trường (đoạn 3) và xã hội (đoạn 4) của repair café." }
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
              { n: 1, stem: "When does the museum open on Sundays?", options: ["9 a.m.", "10 a.m.", "11 a.m."], key: 1, audio: "assets/audio/bac3-mock1-p1-q1.mp3", script: [{ s: "Narrator", t: "Question one." }, { s: "Woman", t: "Thank you for calling the City Museum. On weekdays we open at nine o’clock, but on Sundays we open one hour later, at ten. We close at six every day except Monday, when the museum is closed." }], explain: "Mở 9h các ngày thường, Chủ nhật mở muộn hơn 1 tiếng → 10h." },
              { n: 2, stem: "What is the man’s job?", options: ["A chef", "A driver", "A teacher"], key: 0, audio: "assets/audio/bac3-mock1-p1-q2.mp3", script: [{ s: "Narrator", t: "Question two." }, { s: "Man", t: "I start work at five in the morning, when the kitchen is still quiet. By seven, the bread and cakes are ready for the first customers. I love the smell of fresh bread, but I’m always tired by the afternoon." }], explain: "Nướng bánh từ 5h sáng → đầu bếp/baker." },
              { n: 3, stem: "Which platform does the train to Bristol leave from?", options: ["Platform 3", "Platform 5", "Platform 8"], key: 2, audio: "assets/audio/bac3-mock1-p1-q3.mp3", script: [{ s: "Narrator", t: "Question three." }, { s: "Man", t: "The train to Bristol, which was due to leave from platform three, will now depart from platform eight. Passengers should move to platform eight immediately. We apologise for the change." }], explain: "Đổi sang platform 8." },
              { n: 4, stem: "What does the speaker ask listeners to do?", options: ["Turn off their phones", "Leave the building", "Check their tickets"], key: 0, audio: "assets/audio/bac3-mock1-p1-q4.mp3", script: [{ s: "Narrator", t: "Question four." }, { s: "Woman", t: "Ladies and gentlemen, the performance will begin in two minutes. Please switch off your mobile phones and take your seats. Photography is not allowed during the show." }], explain: "“switch off your mobile phones”." },
              { n: 5, stem: "How much is the family ticket?", options: ["£20", "£30", "£40"], key: 1, audio: "assets/audio/bac3-mock1-p1-q5.mp3", script: [{ s: "Narrator", t: "Question five." }, { s: "Man", t: "Tickets are twelve pounds for adults and eight pounds for children. A family ticket, for two adults and two children, costs thirty pounds — that’s ten pounds less than buying four single tickets." }], explain: "Vé gia đình 30 bảng." },
              { n: 6, stem: "Where is the lost property office?", options: ["Next to the café", "On the first floor", "Near the main entrance"], key: 1, audio: "assets/audio/bac3-mock1-p1-q6.mp3", script: [{ s: "Narrator", t: "Question six." }, { s: "Woman", t: "If you have lost something, please go to the lost property office. It is on the first floor, at the end of the corridor, opposite the toilets. The office is open from nine to five." }], explain: "“on the first floor”." },
              { n: 7, stem: "Why is the road closed?", options: ["An accident", "Roadworks", "A parade"], key: 2, audio: "assets/audio/bac3-mock1-p1-q7.mp3", script: [{ s: "Narrator", t: "Question seven." }, { s: "Man", t: "Good afternoon. Main Street will be closed to traffic from two until six today because of the town parade. Buses will use Park Road instead, and there will be no parking on the square." }], explain: "Đóng đường vì “town parade”." }
            ]
          },
          {
            id: "l2",
            title: "Part 2 · Questions 8 – 14",
            instruction: "You will hear SEVEN short conversations. Choose the right answer A, B, or C.",
            kind: "audio-mcq",
            items: [
              { n: 8, stem: "What time will they meet?", options: ["6.30", "7.00", "7.30"], key: 0, audio: "assets/audio/bac3-mock1-p2-q8.mp3", script: [{ s: "Narrator", t: "Question eight." }, { s: "Woman", t: "The film starts at seven thirty. Shall we meet at seven?" }, { s: "Man", t: "Seven is a bit late for me. Let’s meet at half past six outside the cinema, so we have time for a coffee." }, { s: "Woman", t: "OK, six thirty." }], explain: "Thống nhất “half past six” = 6.30." },
              { n: 9, stem: "What does the man order?", options: ["Tea", "Coffee", "Juice"], key: 1, audio: "assets/audio/bac3-mock1-p2-q9.mp3", script: [{ s: "Narrator", t: "Question nine." }, { s: "Woman", t: "Would you like tea or juice with your breakfast?" }, { s: "Man", t: "Actually, could I have a coffee? Black, no sugar, please." }], explain: "Anh ấy gọi “a coffee”." },
              { n: 10, stem: "How will the woman travel to the airport?", options: ["By taxi", "By bus", "By train"], key: 2, audio: "assets/audio/bac3-mock1-p2-q10.mp3", script: [{ s: "Narrator", t: "Question ten." }, { s: "Man", t: "A taxi to the airport will cost you about forty pounds. The bus is cheaper, but it takes over an hour." }, { s: "Woman", t: "Then I’ll take the train. It’s fast and I can leave my bags at the station." }], explain: "Cô ấy chọn tàu: “I’ll take the train”." },
              { n: 11, stem: "Why was the man late?", options: ["There was heavy traffic.", "He missed the bus.", "His car broke down."], key: 0, audio: "assets/audio/bac3-mock1-p2-q11.mp3", script: [{ s: "Narrator", t: "Question eleven." }, { s: "Woman", t: "You’re twenty minutes late. What happened?" }, { s: "Man", t: "Sorry. There was an accident on the bridge, and the traffic didn’t move for ages. I should have taken the bus." }], explain: "Kẹt xe do tai nạn → heavy traffic." },
              { n: 12, stem: "What is the woman going to buy?", options: ["A laptop", "A phone", "A printer"], key: 1, audio: "assets/audio/bac3-mock1-p2-q12.mp3", script: [{ s: "Narrator", t: "Question twelve." }, { s: "Man", t: "Do you need a new laptop for your course?" }, { s: "Woman", t: "No, my laptop is fine. But my phone is four years old and the battery dies by lunchtime. I’m going to get a new one this weekend." }], explain: "Mua điện thoại mới." },
              { n: 13, stem: "What day is the meeting?", options: ["Tuesday", "Wednesday", "Thursday"], key: 1, audio: "assets/audio/bac3-mock1-p2-q13.mp3", script: [{ s: "Narrator", t: "Question thirteen." }, { s: "Woman", t: "Is the meeting on Tuesday or Thursday?" }, { s: "Man", t: "Neither. It was moved to Wednesday at ten, in the small room on the second floor." }], explain: "“moved to Wednesday”." },
              { n: 14, stem: "What does the man suggest?", options: ["Booking a table", "Cooking at home", "Eating later"], key: 0, audio: "assets/audio/bac3-mock1-p2-q14.mp3", script: [{ s: "Narrator", t: "Question fourteen." }, { s: "Woman", t: "That restaurant is always full at the weekend. We’ll never get a table." }, { s: "Man", t: "Why don’t we book one now? I can call them and reserve a table for eight o’clock." }], explain: "“Why don’t we book one now?” → đặt bàn." }
            ]
          },
          {
            id: "l3",
            title: "Part 3 · Questions 15 – 17",
            instruction: "Listen to a phone conversation about a hotel booking. Decide if each statement is A (correct) or B (incorrect).",
            kind: "audio-tf",
            audio: "assets/audio/bac3-mock1-p3a.mp3",
            script: [
              { s: "Narrator", t: "Questions fifteen to seventeen." },
              { s: "Man", t: "Good evening, Harbour Hotel. How can I help you?" },
              { s: "Woman", t: "Hello. I’d like to book a double room for two nights, the twelfth and thirteenth of August." },
              { s: "Man", t: "Let me check. Yes, we have a room with a sea view. Breakfast is included in the price, and you can use the gym for free." },
              { s: "Woman", t: "That sounds good. Is there somewhere to park?" },
              { s: "Man", t: "I’m afraid we don’t have a car park, but there is a public one just opposite the hotel." }
            ],
            items: [
              { n: 15, stem: "The woman wants a room for three nights.", options: ["True", "False"], key: 1, explain: "Cô ấy đặt “for two nights” (12 và 13/8) → sai." },
              { n: 16, stem: "Breakfast is included in the price.", options: ["True", "False"], key: 0, explain: "“Breakfast is included in the price” → đúng." },
              { n: 17, stem: "The hotel has a car park.", options: ["True", "False"], key: 1, explain: "“we don’t have a car park” → sai." }
            ]
          },
          {
            id: "l4",
            title: "Part 3 · Questions 18 – 20",
            instruction: "Listen to a talk at a gym. Decide if each statement is A (correct) or B (incorrect).",
            kind: "audio-tf",
            audio: "assets/audio/bac3-mock1-p3b.mp3",
            script: [
              { s: "Narrator", t: "Questions eighteen to twenty." },
              { s: "Man", t: "Welcome to FitLife. Before you start training, you need a short induction with one of our instructors. It happens on your first visit and takes about twenty minutes. Members can bring a guest for free once a month — just sign the guest book at reception. The swimming pool is open from six in the morning until nine in the evening on weekdays, and until seven at weekends." }
            ],
            items: [
              { n: 18, stem: "The induction takes place on the first visit.", options: ["True", "False"], key: 0, explain: "“It happens on your first visit” → đúng." },
              { n: 19, stem: "Members can bring a guest for free every week.", options: ["True", "False"], key: 1, explain: "“once a month”, không phải mỗi tuần → sai." },
              { n: 20, stem: "The pool closes at nine on weekdays.", options: ["True", "False"], key: 0, explain: "“until nine in the evening on weekdays” → đúng." }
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
              "You are going on a short trip to Da Lat next month. Write an email (at least 80 words) to your friend, Lan, to invite her. In your email, you should:\n• say when and where you are going;\n• explain why you chose this place;\n• suggest what you can do together.",
            minWords: 80,
            checklist: ["Có lời chào và lời kết", "Nêu thời gian và địa điểm", "Nêu lý do chọn nơi đó", "Gợi ý 2 hoạt động", "Đủ 80 từ"],
            sample:
              "Hi Lan,\n\nHow are you? I hope your exams went well. I’m writing to invite you to join me on a short trip to Da Lat next month. We would leave on Friday 12th and come back on Sunday 14th. I chose Da Lat because the weather is cool at this time of year and the flowers are beautiful. We could rent bicycles and ride around the lake, and in the evening we can visit the night market and try local food. Please let me know if you are free. I really hope you can come!\n\nBest wishes,\nMinh"
          },
          {
            id: "w2",
            title: "Task 2 · 20 minutes (chọn 1 trong 2 đề)",
            prompt:
              "Choose ONE of the following tasks and write at least 100 words.\n\nTask 2.1: Write a paragraph about the advantages of studying online.\n\nOR\n\nTask 2.2: Write a paragraph about how to keep your city clean.",
            minWords: 100,
            checklist: ["Mở đoạn nêu chủ đề", "2–3 ý chính kèm ví dụ", "Dùng từ nối", "Câu kết", "Đủ 100 từ"],
            sample:
              "Task 2.1 – The advantages of studying online\n\nStudying online has several clear advantages. Firstly, it is flexible. Students can watch lessons at any time, so people who work or look after their families can still study. Secondly, online courses are often cheaper than traditional classes because schools do not need to pay for buildings. Thirdly, learners can choose courses from other cities or even other countries without moving. For example, a student in a small town can attend a course taught by a university in Ha Noi. In short, online learning gives more people access to education at a lower cost, although it requires discipline and a good internet connection."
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
              "Do you study or work?",
              "What do you usually do at the weekend?",
              "Do you prefer living in a city or in the countryside? Why?",
              "How do you go to school or work?",
              "What kind of music do you like?"
            ],
            sample:
              "I’m a student at a university in Ha Noi. At the weekend I usually meet my friends for coffee, and sometimes we go to the cinema. I prefer the city because everything is close and there are more things to do, but I also like visiting my grandparents in the countryside. I go to school by motorbike, and it takes about twenty minutes. In my free time I listen to pop music, especially Vietnamese songs."
          },
          {
            id: "s2",
            title: "Part 2 · Cue-based description (5 phút) – chọn 1 thẻ",
            cards: [
              {
                title: "Card 1",
                prompt: "Describe a meal you enjoyed with your family.",
                bullets: ["what the meal was", "where and when it happened", "why you enjoyed it"],
                followups: ["Do people in your country often eat together as a family? Why (not)?", "Is it important to have meals with family?"],
                sample:
                  "I’d like to talk about a dinner I had with my family last Tet holiday. We cooked together at my grandparents’ house in the countryside. There were spring rolls, boiled chicken, and a big bowl of fish soup. What made it special was that all my cousins came home, so there were fifteen people around one long table. We talked and laughed for hours. I enjoyed it because the food was delicious and because it reminded me how close our family is, even though we live in different cities."
              },
              {
                title: "Card 2",
                prompt: "Describe a skill you would like to learn.",
                bullets: ["what the skill is", "why you want to learn it", "how you plan to learn it"],
                followups: ["Is it easier to learn new skills when you are young? Why (not)?", "What skills are most useful for young people today?"],
                sample:
                  "The skill I would most like to learn is public speaking. I often feel nervous when I have to present in class, and I speak too quickly. I want to improve because good speaking skills will help me in my future job, especially in meetings and interviews. I plan to join a club at my university where students practise short talks every week. I also watch videos of good speakers and record myself so that I can see what I need to change. I think I can improve if I practise regularly."
              }
            ]
          }
        ]
      }
    }
  });
})();
