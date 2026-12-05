/* Đề luyện số 2 – Tiếng Anh Bậc 3 (B1)
   Tự biên soạn theo đúng form đề minh họa chính thức của ULIS – ĐHQGHN. */
(function () {
  var VNU = (typeof window !== "undefined" ? window : globalThis).VNU;

  VNU.define({
    id: "bac3-mock2",
    title: "Đề luyện số 2",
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
              { n: 1, sign: "NO PARKING\nAT ANY TIME", options: ["Cars may stop here for a short time.", "Parking is allowed at night only.", "Vehicles must not stop here."], key: 2, explain: "“NO PARKING AT ANY TIME” = cấm đỗ xe mọi lúc → xe không được dừng/đỗ ở đây." },
              { n: 2, sign: "BUY ONE GET ONE FREE\nValid until 30 June", options: ["Everything is half price.", "You get a second item without paying.", "The offer starts in June."], key: 1, explain: "Mua 1 tặng 1 = món thứ hai miễn phí, có hiệu lực đến 30/6." },
              { n: 3, sign: "QUIET ZONE\nPlease keep your phone on silent", options: ["Phones must not make noise.", "You cannot use phones here.", "Phone calls are allowed outside."], key: 0, explain: "“keep your phone on silent” = để chế độ im lặng, không gây tiếng ồn (vẫn dùng được máy)." },
              { n: 4, sign: "CLOSED FOR LUNCH\n12:00 – 13:30", options: ["The office closes at 12 every day.", "Lunch is served at 13.30.", "The office does not open at 12.30."], key: 2, explain: "Nghỉ trưa 12:00–13:30 → 12:30 vẫn đóng cửa." },
              { n: 5, sign: "TICKETS SOLD OUT\nToday’s performance only", options: ["Tickets for tomorrow are still available.", "No tickets are left for today’s show.", "The performance has been cancelled."], key: 1, explain: "“sold out … today’s performance only” = chỉ hết vé cho suất hôm nay." },
              { n: 6, sign: "FRAGILE – HANDLE WITH CARE", options: ["The box must be moved carefully.", "The box is too heavy to lift.", "The box contains glass."], key: 0, explain: "“fragile / handle with care” = dễ vỡ, phải di chuyển cẩn thận." },
              { n: 7, sign: "APPLICATIONS CLOSE\nFRIDAY 5 P.M.", options: ["Applications open on Friday.", "You can apply at any time.", "You must apply before Friday afternoon."], key: 2, explain: "Hạn nộp là 17:00 thứ Sáu → phải nộp trước chiều thứ Sáu." }
            ]
          },
          {
            id: "r2",
            title: "Part 2 · Questions 8 – 15",
            instruction: "Choose the best answer (A, B, or C) to fill in each blank.",
            kind: "cloze",
            passage:
              "Volunteering is a way of giving your time to help others, and it can also [[8]] your own life. People who volunteer often say they feel happier and more [[9]] to their community. There are many kinds of voluntary work, [[10]] helping at a local charity shop to teaching children in rural areas.\n\nSome people are [[11]] that they do not have enough time, but even two hours a week can make a [[12]]. Volunteering is also a good way to [[13]] new skills, such as teamwork and communication, which are useful at work. [[14]] you are interested, you can find opportunities on the town website or ask at your local community centre. Many organisations [[15]] new volunteers throughout the year.",
            items: [
              { n: 8, stem: "[[8]]", options: ["increase", "improve", "grow"], key: 1, explain: "“improve your own life” = cải thiện chính cuộc sống của bạn." },
              { n: 9, stem: "[[9]]", options: ["connected", "connecting", "connection"], key: 0, explain: "Sau “more” cần tính từ → connected (gắn kết với cộng đồng)." },
              { n: 10, stem: "[[10]]", options: ["between", "from", "among"], key: 1, explain: "Cấu trúc “from … to …” liệt kê các loại hình." },
              { n: 11, stem: "[[11]]", options: ["worried", "afraid", "nervous"], key: 0, explain: "“worried that they do not have enough time” = lo lắng không đủ thời gian." },
              { n: 12, stem: "[[12]]", options: ["change", "difference", "result"], key: 1, explain: "Thành ngữ “make a difference” = tạo ra sự khác biệt." },
              { n: 13, stem: "[[13]]", options: ["develop", "design", "deliver"], key: 0, explain: "“develop new skills” = phát triển kỹ năng mới." },
              { n: 14, stem: "[[14]]", options: ["Unless", "If", "Although"], key: 1, explain: "Câu điều kiện: “If you are interested…”." },
              { n: 15, stem: "[[15]]", options: ["welcome", "refuse", "avoid"], key: 0, explain: "“welcome new volunteers” = chào đón/tuyển tình nguyện viên mới." }
            ]
          },
          {
            id: "r3",
            title: "Part 3 · Questions 16 – 20",
            instruction: "Choose A (True) or B (False) for each statement.",
            kind: "text-tf",
            passage:
              "CityBike – hire a bike in the city\n\nCityBike has 40 stations across the city centre. You can take a bike from any station and leave it at another one.\n\nHow it works: download the app, create an account and pay 50,000 VND for a day pass. The first 30 minutes of every ride are free; after that you pay 10,000 VND for each extra 30 minutes.\n\nBikes must be returned to a station before 11 p.m. If a bike is not returned, your account will be charged 500,000 VND.\n\nCityBike is free for students on Sundays. Bring your student card to one of our offices to get a code.\n\nHelmets are not provided, but we strongly recommend wearing one.",
            items: [
              { n: 16, stem: "You can return a bike to a different station.", options: ["True", "False"], key: 0, explain: "“take a bike from any station and leave it at another one” → True." },
              { n: 17, stem: "A day pass costs 50,000 VND.", options: ["True", "False"], key: 0, explain: "“pay 50,000 VND for a day pass” → True." },
              { n: 18, stem: "Rides longer than 30 minutes are always free.", options: ["True", "False"], key: 1, explain: "Chỉ 30 phút đầu miễn phí, sau đó trả 10.000đ/30 phút → False." },
              { n: 19, stem: "Students pay nothing on Sundays.", options: ["True", "False"], key: 0, explain: "“free for students on Sundays” → True." },
              { n: 20, stem: "The company gives you a helmet.", options: ["True", "False"], key: 1, explain: "“Helmets are not provided” → False." }
            ]
          },
          {
            id: "r4",
            title: "Part 4 · Questions 21 – 25",
            instruction: "Choose the best answer (A, B, or C) to each question.",
            kind: "text-mcq",
            passage:
              "On the roof of a shopping centre in the city of Rotterdam, there is a farm. It produces vegetables, keeps bees and collects rainwater, and it employs young people who have difficulty finding work. Urban farms like this one are appearing in cities around the world, and they are changing the way people think about food.\n\nThe idea is simple: use empty space — roofs, car parks, unused land — to grow food close to the people who eat it. In Singapore, the government has set a target of producing 30 per cent of the country’s food locally by 2030, and vertical farms are part of that plan. In Detroit, residents have turned thousands of empty plots into gardens since the car industry declined.\n\nSupporters point to several benefits. Food grown in the city travels only a few kilometres, so it is fresher and produces less pollution. Gardens also cool the air: plants and soil absorb heat that would otherwise be stored in concrete. In some neighbourhoods, gardens have become meeting places where people from different backgrounds work together.\n\nCritics, however, say that urban farming cannot feed a city. A roof garden may produce enough vegetables for a restaurant, but not for a million people. They also point out that land in cities is expensive, and that many gardens depend on volunteers who may lose interest. In addition, some buildings are not strong enough to support the weight of soil and water.\n\nMost experts agree that urban farms will never replace the countryside. But they can make cities greener, teach children where food comes from, and give communities a shared project. As one gardener in Rotterdam said, ‘We are not trying to feed the whole city. We are trying to show that another way is possible.’",
            items: [
              { n: 21, stem: "What does the farm in Rotterdam do?", options: ["It sells vegetables to supermarkets.", "It produces food and employs young people.", "It teaches children about animals."], key: 1, explain: "Đoạn 1: “produces vegetables, keeps bees … employs young people”." },
              { n: 22, stem: "What is “declined” in paragraph 2 closest in meaning to?", options: ["became smaller", "moved abroad", "became modern"], key: 0, explain: "“since the car industry declined” = ngành ô tô suy giảm → became smaller." },
              { n: 23, stem: "According to paragraph 3, city gardens help the environment by", options: ["reducing the heat stored in buildings and roads.", "cleaning dirty water.", "producing electricity."], key: 0, explain: "“plants and soil absorb heat that would otherwise be stored in concrete”." },
              { n: 24, stem: "What do critics say about urban farming?", options: ["It cannot feed a whole city.", "It makes food more expensive.", "It uses too much water."], key: 0, explain: "“urban farming cannot feed a city … not for a million people”." },
              { n: 25, stem: "What is the writer’s attitude towards urban farms?", options: ["They are useful but limited.", "They will replace rural farms.", "They are a waste of money."], key: 0, explain: "“will never replace the countryside. But they can make cities greener…” → hữu ích nhưng có giới hạn." }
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
              { n: 1, stem: "What time does the last bus leave?", options: ["10.00", "10.30", "11.00"], key: 2, audio: "assets/audio/bac3-mock2-p1-q1.mp3", script: [{ s: "Narrator", t: "Question one." }, { s: "Man", t: "The last bus to the city centre leaves at eleven o’clock, not half past ten as shown on the old timetable. Buses run every twenty minutes until then." }], explain: "Chuyến cuối lúc 11:00." },
              { n: 2, stem: "What will the weather be like tomorrow?", options: ["Sunny", "Windy", "Snowy"], key: 0, audio: "assets/audio/bac3-mock2-p1-q2.mp3", script: [{ s: "Narrator", t: "Question two." }, { s: "Woman", t: "And now the weather. Tomorrow will be bright and sunny, with temperatures around twenty-five degrees. It will become windy in the evening, but there will be no rain until the weekend." }], explain: "“bright and sunny”." },
              { n: 3, stem: "How many people are coming to the dinner?", options: ["6", "8", "10"], key: 1, audio: "assets/audio/bac3-mock2-p1-q3.mp3", script: [{ s: "Narrator", t: "Question three." }, { s: "Man", t: "I’ve booked a table for eight people at the Italian restaurant. Six of us have already said yes, and two more are going to confirm tomorrow." }], explain: "Đặt bàn cho 8 người." },
              { n: 4, stem: "What does the speaker want listeners to bring?", options: ["A notebook", "A laptop", "A camera"], key: 0, audio: "assets/audio/bac3-mock2-p1-q4.mp3", script: [{ s: "Narrator", t: "Question four." }, { s: "Woman", t: "For tomorrow’s workshop, please bring a notebook and a pen. You don’t need a laptop, and photographs are not allowed in the laboratory." }], explain: "“bring a notebook and a pen”." },
              { n: 5, stem: "Which floor is the shoe department on?", options: ["The first floor", "The second floor", "The third floor"], key: 2, audio: "assets/audio/bac3-mock2-p1-q5.mp3", script: [{ s: "Narrator", t: "Question five." }, { s: "Man", t: "Welcome to Hartley’s. Clothes for women are on the first floor, children’s clothes on the second, and shoes on the third floor, next to the café." }], explain: "Giày ở tầng 3." },
              { n: 6, stem: "What is the woman’s problem?", options: ["She has lost her key.", "She has missed her train.", "She has forgotten her password."], key: 0, audio: "assets/audio/bac3-mock2-p1-q6.mp3", script: [{ s: "Narrator", t: "Question six." }, { s: "Woman", t: "I’ve looked everywhere — in my bag, in my coat, under the desk. I must have left my key in the door again. Now I can’t get into my flat." }], explain: "Cô ấy mất chìa khóa, không vào được nhà." },
              { n: 7, stem: "Why is the shop closing early today?", options: ["A public holiday", "Staff training", "A power cut"], key: 1, audio: "assets/audio/bac3-mock2-p1-q7.mp3", script: [{ s: "Narrator", t: "Question seven." }, { s: "Woman", t: "Attention, customers. The store will close at four o’clock today so that all staff can attend a training session. We will open as usual at nine tomorrow morning." }], explain: "Đóng sớm để nhân viên đi tập huấn." }
            ]
          },
          {
            id: "l2",
            title: "Part 2 · Questions 8 – 14",
            instruction: "You will hear SEVEN short conversations. Choose the right answer A, B, or C.",
            kind: "audio-mcq",
            items: [
              { n: 8, stem: "What does the woman want to drink?", options: ["Water", "Orange juice", "Tea"], key: 1, audio: "assets/audio/bac3-mock2-p2-q8.mp3", script: [{ s: "Narrator", t: "Question eight." }, { s: "Man", t: "Would you like some tea or water?" }, { s: "Woman", t: "No, thanks. Do you have any orange juice? I’d love a cold drink." }], explain: "Cô ấy hỏi “any orange juice”." },
              { n: 9, stem: "How much does the ticket cost?", options: ["5 pounds", "8 pounds", "10 pounds"], key: 0, audio: "assets/audio/bac3-mock2-p2-q9.mp3", script: [{ s: "Narrator", t: "Question nine." }, { s: "Woman", t: "Two tickets, please. How much is it?" }, { s: "Man", t: "That’s five pounds each, so ten pounds altogether." }], explain: "5 bảng/vé (tổng 10 cho 2 vé)." },
              { n: 10, stem: "Where did the man leave his umbrella?", options: ["On the bus", "In the office", "At the café"], key: 2, audio: "assets/audio/bac3-mock2-p2-q10.mp3", script: [{ s: "Narrator", t: "Question ten." }, { s: "Man", t: "I can’t find my umbrella anywhere." }, { s: "Woman", t: "You had it at the café this morning — you put it under the chair. I’m sure it’s still there." }], explain: "Để ô dưới ghế ở quán cà phê." },
              { n: 11, stem: "What will the woman do first?", options: ["Call her sister", "Book a flight", "Pack her bags"], key: 1, audio: "assets/audio/bac3-mock2-p2-q11.mp3", script: [{ s: "Narrator", t: "Question eleven." }, { s: "Woman", t: "I need to pack, call my sister and book a flight to Da Nang." }, { s: "Man", t: "The flight is the most important — the price goes up every day. Do that first." }, { s: "Woman", t: "You’re right. I’ll do it now." }], explain: "Ưu tiên đặt vé máy bay trước." },
              { n: 12, stem: "Why can’t they use the meeting room?", options: ["It is being cleaned.", "It is too small.", "It is already booked."], key: 2, audio: "assets/audio/bac3-mock2-p2-q12.mp3", script: [{ s: "Narrator", t: "Question twelve." }, { s: "Man", t: "Can we use the meeting room at three?" }, { s: "Woman", t: "I’m afraid the sales team has booked it for the whole afternoon. We could use the small room on the first floor." }], explain: "Phòng đã được nhóm sales đặt." },
              { n: 13, stem: "What does the man think of the book?", options: ["It is boring.", "It is useful.", "It is too long."], key: 1, audio: "assets/audio/bac3-mock2-p2-q13.mp3", script: [{ s: "Narrator", t: "Question thirteen." }, { s: "Woman", t: "Did you finish that book I lent you?" }, { s: "Man", t: "Yes, and I’m glad you did. It’s full of practical advice I can use in my job. A bit long, but definitely worth reading." }], explain: "“full of practical advice … worth reading” → hữu ích." },
              { n: 14, stem: "How will they contact the client?", options: ["By email", "By phone", "In person"], key: 0, audio: "assets/audio/bac3-mock2-p2-q14.mp3", script: [{ s: "Narrator", t: "Question fourteen." }, { s: "Woman", t: "Should I call the client or visit their office?" }, { s: "Man", t: "Send an email first so we have everything in writing. We can call later if they don’t reply." }], explain: "Gửi email trước." }
            ]
          },
          {
            id: "l3",
            title: "Part 3 · Questions 15 – 17",
            instruction: "Listen to a conversation about a course enrolment. Decide if each statement is A (correct) or B (incorrect).",
            kind: "audio-tf",
            audio: "assets/audio/bac3-mock2-p3a.mp3",
            script: [
              { s: "Narrator", t: "Questions fifteen to seventeen." },
              { s: "Man", t: "Good morning, Westside College. How can I help?" },
              { s: "Woman", t: "Hello. I’d like to join the evening photography course. When does it start?" },
              { s: "Man", t: "The next course begins next Monday and runs for ten weeks, on Tuesday and Thursday evenings from six to eight." },
              { s: "Woman", t: "And how much is it?" },
              { s: "Man", t: "The full fee is two million VND, but you only need to pay a deposit of twenty per cent today. The rest is due before the first lesson." }
            ],
            items: [
              { n: 15, stem: "The course starts next week.", options: ["True", "False"], key: 0, explain: "“begins next Monday” → tuần sau → đúng." },
              { n: 16, stem: "The woman has to pay the full fee today.", options: ["True", "False"], key: 1, explain: "Chỉ đóng 20% đặt cọc hôm nay → sai." },
              { n: 17, stem: "Classes are on Tuesday and Thursday evenings.", options: ["True", "False"], key: 0, explain: "“on Tuesday and Thursday evenings” → đúng." }
            ]
          },
          {
            id: "l4",
            title: "Part 3 · Questions 18 – 20",
            instruction: "Listen to a talk at a library. Decide if each statement is A (correct) or B (incorrect).",
            kind: "audio-tf",
            audio: "assets/audio/bac3-mock2-p3b.mp3",
            script: [
              { s: "Narrator", t: "Questions eighteen to twenty." },
              { s: "Woman", t: "Welcome to the North Lane Library. We are open from nine to seven, Monday to Saturday, and we are closed on Sundays. You can return books at any branch of the city library, not only here. Books are due after three weeks, and if you return them late, there is a fine of two thousand dong per day." }
            ],
            items: [
              { n: 18, stem: "The library is open seven days a week.", options: ["True", "False"], key: 1, explain: "“closed on Sundays” → sai." },
              { n: 19, stem: "You can return books at any branch.", options: ["True", "False"], key: 0, explain: "“return books at any branch” → đúng." },
              { n: 20, stem: "Borrowers pay a fine for late returns.", options: ["True", "False"], key: 0, explain: "“a fine of two thousand dong per day” → đúng." }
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
              "Your school is going to hold a Sports Day. Write a short announcement (at least 80 words) for the school website. In your announcement, you should:\n• say when and where the event takes place;\n• list two or three activities;\n• tell students how to register.",
            minWords: 80,
            checklist: ["Có tiêu đề", "Nêu thời gian, địa điểm", "Nêu 2–3 hoạt động", "Hướng dẫn đăng ký", "Đủ 80 từ"],
            sample:
              "Sports Day 2026\n\nOur annual Sports Day will take place on Saturday 18 April, from 8 a.m. to 4 p.m., at the city stadium. Students can take part in football, badminton and a 3-kilometre run, and there will also be a basketball match between teachers and students. To register, fill in the form on the school website before 10 April and choose your activity. You can register as an individual or as a team of five. We hope to see you there!"
          },
          {
            id: "w2",
            title: "Task 2 · 20 minutes (chọn 1 trong 2 đề)",
            prompt:
              "Choose ONE of the following tasks and write at least 100 words.\n\nTask 2.1: Write a paragraph about the benefits of learning a foreign language.\n\nOR\n\nTask 2.2: Write a paragraph about ways to reduce stress for students.",
            minWords: 100,
            checklist: ["Mở đoạn nêu chủ đề", "2–3 ý chính kèm ví dụ", "Dùng từ nối", "Câu kết", "Đủ 100 từ"],
            sample:
              "Task 2.1 – The benefits of learning a foreign language\n\nLearning a foreign language brings many benefits. Firstly, it opens the door to better jobs. Many companies need employees who can speak English or another language with customers and partners. Secondly, it helps us understand other cultures. When you learn a language, you also learn how people think and live, and this makes you more open-minded. Thirdly, learning a language trains the brain: studies show that bilingual people are better at remembering and concentrating. Finally, it makes travel easier and more enjoyable. In short, a foreign language is not only a school subject but a skill for life."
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
              "What is your favourite subject? Why?",
              "How do you usually spend your free time?",
              "Do you like shopping? Why (not)?",
              "What are you going to do after this course?"
            ],
            sample:
              "I’m a student, and my favourite subject is English because I enjoy learning about other cultures. In my free time I usually read or play badminton with my friends. I like shopping, but only for books and clothes — I don’t enjoy going to big supermarkets. After this course I hope to take the VNU Test and then look for a job in tourism."
          },
          {
            id: "s2",
            title: "Part 2 · Cue-based description (5 phút) – chọn 1 thẻ",
            cards: [
              {
                title: "Card 1",
                prompt: "Describe a place in your city that you like.",
                bullets: ["where it is", "what you can do there", "why you like it"],
                followups: ["Are there enough public places for young people in your city? Why (not)?", "How can cities make public spaces better?"],
                sample:
                  "I’d like to talk about the lake near my house. It is about ten minutes from the city centre, and there is a path around it where people walk, run and cycle. In the morning, many older people do exercise there, and in the evening students meet and sit on the grass. I like it because it is quiet and green, but it is still close to the city. It is also free, so everyone can enjoy it."
              },
              {
                title: "Card 2",
                prompt: "Describe a person you admire.",
                bullets: ["who the person is", "what he/she does", "why you admire him/her"],
                followups: ["What qualities make a good role model?", "Do young people today have good role models?"],
                sample:
                  "The person I admire most is my aunt. She is a nurse at a hospital in my city, and she has worked there for more than fifteen years. She often works at night and during holidays, but she never complains. I admire her because she is patient, calm and always ready to help other people. When I was ill last year, she looked after me and explained everything to my parents. She taught me that a job is not only about money; it is also about doing something useful for others."
              }
            ]
          }
        ]
      }
    }
  });
})();
