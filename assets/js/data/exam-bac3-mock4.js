/* Đề luyện số 4 – Tiếng Anh Bậc 3 (B1)
   Tự biên soạn theo đúng form đề minh họa chính thức của ULIS – ĐHQGHN
   (25 câu Đọc / 20 câu Nghe / 2 bài Viết / 2 phần Nói).
   Chủ đề: du lịch – dịch vụ – giao thông. */
(function () {
  var VNU = (typeof window !== "undefined" ? window : globalThis).VNU;

  VNU.define({
    id: "bac3-mock4",
    title: "Đề luyện số 4 · Du lịch & dịch vụ",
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
              { n: 1, sign: "CHECK-OUT 11 A.M.\nLate check-out on request", options: ["You must leave by 11 unless you ask for later.", "Breakfast ends at 11.", "Rooms are cleaned at 11."], key: 0, explain: "Trả phòng trước 11h; muốn muộn phải yêu cầu." },
              { n: 2, sign: "PLATFORM CHANGE\nTrain to Hue now leaves from 4", options: ["The train is cancelled.", "The train leaves from a different platform.", "The train is late."], key: 1, explain: "“Platform change” = đổi sân ga, tàu đi Huế giờ ở ga 4." },
              { n: 3, sign: "CITY TOUR\nDeparts every 30 minutes", options: ["Tours leave twice an hour.", "The tour lasts 30 minutes.", "You must book 30 minutes early."], key: 0, explain: "Cứ 30 phút có một chuyến → 2 chuyến/giờ." },
              { n: 4, sign: "PASSPORT REQUIRED\nFor all boat trips", options: ["You need a passport for the trip.", "Passports are sold here.", "The trip is for foreigners only."], key: 0, explain: "“Passport required” = bắt buộc mang hộ chiếu." },
              { n: 5, sign: "BAGGAGE DROP\nOpens 3 hours before departure", options: ["You can leave bags three hours before your flight.", "Baggage is collected after departure.", "The desk closes three hours before."], key: 0, explain: "Quầy gửi hành lý mở trước giờ khởi hành 3 tiếng." },
              { n: 6, sign: "NO SWIMMING\nStrong currents", options: ["Swimming is allowed near the rocks.", "It is dangerous to swim here.", "Only strong swimmers may swim."], key: 1, explain: "“Strong currents” = dòng nước mạnh → nguy hiểm, cấm bơi." },
              { n: 7, sign: "TOURIST INFORMATION\nClosed for lunch 12–1", options: ["The office is closed all afternoon.", "The office does not open at 12.30.", "Lunch is provided at 1."], key: 1, explain: "12:00–13:00 đóng cửa nghỉ trưa → 12:30 vẫn đóng." }
            ]
          },
          {
            id: "r2",
            title: "Part 2 · Questions 8 – 15",
            instruction: "Choose the best answer (A, B, or C) to fill in each blank.",
            kind: "cloze",
            passage:
              "Tourism is one of the world’s largest industries. Every year, millions of people travel to new places to [[8]] new cultures, try local food and relax on the beach. For many countries, tourism brings money and creates jobs in hotels, restaurants and transport.\n\nHowever, tourism can also cause problems. Popular destinations may become [[9]] in summer, with too many visitors and not enough space. This can damage the environment and make local people feel [[10]] in their own towns. In some cities, rents rise because owners prefer to rent flats to tourists [[11]] to residents.\n\nTo make tourism more sustainable, governments can [[12]] the number of visitors to sensitive areas and invest in public transport. Tourists can help by travelling outside the peak season, staying longer and spending money in local shops [[13]] international chains. They should also respect local customs and avoid [[14]] waste in natural areas.\n\nTourism will not disappear, and it should not. With careful planning, it can continue to [[15]] benefits to both visitors and host communities.",
            items: [
              { n: 8, stem: "[[8]]", options: ["experience", "experiment", "explain"], key: 0, explain: "“experience new cultures” = trải nghiệm văn hóa mới." },
              { n: 9, stem: "[[9]]", options: ["empty", "crowded", "quiet"], key: 1, explain: "Mùa hè điểm du lịch thường “crowded” = đông đúc." },
              { n: 10, stem: "[[10]]", options: ["welcome", "comfortable", "unwelcome"], key: 2, explain: "Người dân cảm thấy “unwelcome” = không được chào đón." },
              { n: 11, stem: "[[11]]", options: ["instead", "because", "although"], key: 0, explain: "“instead of” + danh từ: chủ nhà thích cho khách thuê hơn là người dân." },
              { n: 12, stem: "[[12]]", options: ["increase", "limit", "ignore"], key: 1, explain: "“limit the number of visitors” = giới hạn số khách." },
              { n: 13, stem: "[[13]]", options: ["rather than", "as well as", "because of"], key: 0, explain: "“rather than” = thay vì các chuỗi quốc tế." },
              { n: 14, stem: "[[14]]", options: ["to leave", "leaving", "leave"], key: 1, explain: "“avoid + V-ing” → avoid leaving waste." },
              { n: 15, stem: "[[15]]", options: ["take", "make", "bring"], key: 2, explain: "“bring benefits to” = mang lại lợi ích cho." }
            ]
          },
          {
            id: "r3",
            title: "Part 3 · Questions 16 – 20",
            instruction: "Choose A (True) or B (False) for each statement.",
            kind: "text-tf",
            passage:
              "Seaview Hotel – Guest Information\n\nCheck-in is from 2 p.m., and check-out is before 11 a.m. If you arrive early, you can leave your luggage at reception at no cost. Breakfast is served from 7 to 10 in the restaurant on the ground floor; it is included in the room price.\n\nThe swimming pool is open from 7 a.m. to 9 p.m. and is free for guests, but children under 12 must be with an adult. Wi-Fi is available in all rooms and public areas.\n\nThe hotel does not have a car park, but there is a public car park 200 metres away; guests receive a 20% discount. For room service, dial 0. Please note that the hotel is a non-smoking building.",
            items: [
              { n: 16, stem: "Guests can leave luggage before check-in.", options: ["True", "False"], key: 0, explain: "“If you arrive early, you can leave your luggage at reception” → đúng." },
              { n: 17, stem: "Breakfast costs extra.", options: ["True", "False"], key: 1, explain: "“it is included in the room price” → không tính thêm → sai." },
              { n: 18, stem: "Children can use the pool alone.", options: ["True", "False"], key: 1, explain: "Trẻ dưới 12 tuổi phải có người lớn → sai." },
              { n: 19, stem: "The hotel has its own car park.", options: ["True", "False"], key: 1, explain: "“The hotel does not have a car park” → sai." },
              { n: 20, stem: "Guests get a discount at a nearby car park.", options: ["True", "False"], key: 0, explain: "Bãi xe công cộng cách 200m, khách được giảm 20% → đúng." }
            ]
          },
          {
            id: "r4",
            title: "Part 4 · Questions 21 – 25",
            instruction: "Choose the best answer (A, B, or C) to each question.",
            kind: "text-mcq",
            passage:
              "In 2019, the city of Pontevedra in Spain made a simple decision: cars were no longer allowed in the historic centre. The area, home to about 7,000 people, became a place for walking, cycling and children playing. At first, shop owners were worried. They believed that customers would stop coming if they could not park outside. Six years later, however, the opposite has happened. Sales in the centre have risen, and the number of small shops has increased.\n\nThe change did not happen overnight. The city first reduced speed limits, then closed streets one by one, and finally built car parks on the edge of the centre. Buses and delivery vehicles are still allowed at certain times, and people with disabilities can apply for a special permit.\n\nSupporters say the benefits are clear: air pollution has fallen, traffic accidents have almost disappeared, and children walk to school alone again. The city has also saved money because it no longer needs to repair roads damaged by heavy traffic.\n\nCritics argue that the idea only works in small cities with narrow streets, and that older people may find it hard to walk long distances. The city has responded by providing free electric buses and benches every 100 metres.\n\nPontevedra is now visited by planners from all over the world. Its experience suggests that removing cars is not just an environmental policy; it is also a way to bring life back to city centres.",
            items: [
              { n: 21, stem: "What did Pontevedra do in 2019?", options: ["It banned cars from the historic centre.", "It built a new shopping centre.", "It increased parking fees."], key: 0, explain: "“cars were no longer allowed in the historic centre”." },
              { n: 22, stem: "What happened to shops after the change?", options: ["Many closed.", "Sales increased.", "They moved outside the centre."], key: 1, explain: "“Sales in the centre have risen, and the number of small shops has increased.”" },
              { n: 23, stem: "How did the city help people with reduced mobility?", options: ["By offering free buses and benches.", "By allowing them to drive anywhere.", "By building more car parks."], key: 0, explain: "“providing free electric buses and benches every 100 metres”." },
              { n: 24, stem: "What do critics say?", options: ["The policy is too expensive.", "It may not suit large cities.", "It has increased pollution."], key: 1, explain: "“the idea only works in small cities with narrow streets”." },
              { n: 25, stem: "What is the main idea?", options: ["City centres can be improved by reducing cars.", "Every city should ban all vehicles.", "Car parks are the best solution for traffic."], key: 0, explain: "Bài nêu lợi ích của việc giảm xe trong trung tâm." }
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
              { n: 1, stem: "What time does the museum tour start?", options: ["9.30", "10.00", "10.30"], key: 1, audio: "assets/audio/bac3-mock4-p1-q1.mp3", script: [{ s: "Narrator", t: "Question one." }, { s: "Woman", t: "Welcome to the City Museum. Guided tours leave at ten and two every day. Please arrive fifteen minutes early, because the group leaves on time." }], explain: "Tour bắt đầu lúc 10:00 (và 14:00)." },
              { n: 2, stem: "Where is the bus station?", options: ["Opposite the market", "Next to the bank", "Behind the hotel"], key: 0, audio: "assets/audio/bac3-mock4-p1-q2.mp3", script: [{ s: "Narrator", t: "Question two." }, { s: "Man", t: "The bus station is just opposite the market, on the other side of the road. It’s about five minutes from here. Don’t go to the stop next to the bank; that one is only for local buses." }], explain: "“opposite the market”." },
              { n: 3, stem: "What is the man’s job?", options: ["A taxi driver", "A hotel manager", "A travel agent"], key: 2, audio: "assets/audio/bac3-mock4-p1-q3.mp3", script: [{ s: "Narrator", t: "Question three." }, { s: "Man", t: "In my job I book flights and hotels for customers, and I help them plan their holidays. I also explain visa rules and travel insurance. Most of my customers come back every year." }], explain: "Đặt vé máy bay, khách sạn, tư vấn visa → nhân viên du lịch." },
              { n: 4, stem: "What does the speaker ask passengers to do?", options: ["Fasten their seat belts", "Show their tickets", "Move to another gate"], key: 0, audio: "assets/audio/bac3-mock4-p1-q4.mp3", script: [{ s: "Narrator", t: "Question four." }, { s: "Woman", t: "Ladies and gentlemen, we are about to take off. Please fasten your seat belts and put your bags under the seat in front of you. The use of mobile phones is not allowed during take-off." }], explain: "“fasten your seat belts”." },
              { n: 5, stem: "How much does a student pay for the city pass?", options: ["€15", "€20", "€25"], key: 1, audio: "assets/audio/bac3-mock4-p1-q5.mp3", script: [{ s: "Narrator", t: "Question five." }, { s: "Man", t: "The city pass costs twenty-five euros for adults. With a student card you pay twenty, and children under twelve pay fifteen." }], explain: "Sinh viên trả 20 euro." },
              { n: 6, stem: "Where is the meeting point?", options: ["In front of the cathedral", "At the train station", "Beside the fountain"], key: 2, audio: "assets/audio/bac3-mock4-p1-q6.mp3", script: [{ s: "Narrator", t: "Question six." }, { s: "Woman", t: "For this afternoon’s walking tour, please meet beside the fountain in the main square, not in front of the cathedral as the leaflet says. Look for the guide with a blue flag." }], explain: "Điểm hẹn: cạnh đài phun nước." },
              { n: 7, stem: "Why is the ferry delayed?", options: ["Bad weather", "A technical problem", "Too many passengers"], key: 0, audio: "assets/audio/bac3-mock4-p1-q7.mp3", script: [{ s: "Narrator", t: "Question seven." }, { s: "Man", t: "We are sorry to announce that the ferry to the island will leave forty minutes late because of strong winds. The safety of passengers is our first priority." }], explain: "“strong winds” = thời tiết xấu." }
            ]
          },
          {
            id: "l2",
            title: "Part 2 · Questions 8 – 14",
            instruction: "You will hear SEVEN short conversations. Choose the right answer A, B, or C.",
            kind: "audio-mcq",
            items: [
              { n: 8, stem: "What does the woman want to change?", options: ["Her flight date", "Her seat", "Her hotel"], key: 0, audio: "assets/audio/bac3-mock4-p2-q8.mp3", script: [{ s: "Narrator", t: "Question eight." }, { s: "Woman", t: "I booked a flight to Da Nang for Friday, but I need to leave on Saturday instead. Can I change the date?" }, { s: "Man", t: "Yes, there is a small fee. Let me check the seats for Saturday." }], explain: "Cô ấy muốn đổi ngày bay sang thứ Bảy." },
              { n: 9, stem: "How long does the journey take?", options: ["Two hours", "Three hours", "Four hours"], key: 1, audio: "assets/audio/bac3-mock4-p2-q9.mp3", script: [{ s: "Narrator", t: "Question nine." }, { s: "Man", t: "How long does the train to Hue take?" }, { s: "Woman", t: "About three hours. The bus is cheaper, but it takes five." }], explain: "Tàu mất khoảng 3 giờ." },
              { n: 10, stem: "What does the man recommend?", options: ["The fish", "The soup", "The salad"], key: 0, audio: "assets/audio/bac3-mock4-p2-q10.mp3", script: [{ s: "Narrator", t: "Question ten." }, { s: "Woman", t: "What’s good here?" }, { s: "Man", t: "The fish is excellent – it comes from the market this morning. The soup is also nice, but the fish is the best thing on the menu." }], explain: "Anh ấy khen cá nhất → recommend the fish." },
              { n: 11, stem: "Where did the woman leave her bag?", options: ["On the train", "In the taxi", "At the café"], key: 1, audio: "assets/audio/bac3-mock4-p2-q11.mp3", script: [{ s: "Narrator", t: "Question eleven." }, { s: "Woman", t: "I can’t find my bag. I had it on the train, and I’m sure I brought it into the café." }, { s: "Man", t: "Did you take a taxi from the station? You may have left it on the back seat." }], explain: "Có thể để quên trên taxi." },
              { n: 12, stem: "What will they do first?", options: ["Visit the museum", "Have lunch", "Buy tickets"], key: 2, audio: "assets/audio/bac3-mock4-p2-q12.mp3", script: [{ s: "Narrator", t: "Question twelve." }, { s: "Man", t: "Let’s have lunch first, then visit the museum." }, { s: "Woman", t: "The museum closes at four, so we should buy tickets before lunch. There’s always a long queue." }, { s: "Man", t: "You’re right. Let’s get the tickets now." }], explain: "Người nam đồng ý mua vé trước bữa trưa → buy tickets first." },
              { n: 13, stem: "Why can’t they go to the beach?", options: ["It is raining.", "The road is closed.", "The beach is full."], key: 1, audio: "assets/audio/bac3-mock4-p2-q13.mp3", script: [{ s: "Narrator", t: "Question thirteen." }, { s: "Woman", t: "Shall we drive to the beach this afternoon?" }, { s: "Man", t: "We can’t. The coast road is closed because of the storm last night. We could go tomorrow instead." }], explain: "Đường ven biển đóng do bão." },
              { n: 14, stem: "What does the woman suggest?", options: ["Taking a later train", "Walking to the station", "Calling a taxi"], key: 0, audio: "assets/audio/bac3-mock4-p2-q14.mp3", script: [{ s: "Narrator", t: "Question fourteen." }, { s: "Man", t: "We’re going to miss the eight o’clock train." }, { s: "Woman", t: "There’s another one at nine fifteen. Let’s just wait and have a coffee." }], explain: "Đề xuất chờ chuyến sau (9:15)." }
            ]
          },
          {
            id: "l3",
            title: "Part 3 · Questions 15 – 17",
            instruction: "Listen to a phone conversation about a hotel booking. Decide if each statement is A (correct) or B (incorrect).",
            kind: "audio-tf",
            audio: "assets/audio/bac3-mock4-p3a.mp3",
            script: [
              { s: "Narrator", t: "Questions fifteen to seventeen." },
              { s: "Woman", t: "Good afternoon, Riverside Hotel. How can I help?" },
              { s: "Man", t: "Hello. I’d like to book a room for three nights, from the fifth to the eighth of June." },
              { s: "Woman", t: "A single or a double room?" },
              { s: "Man", t: "A double, please. Is breakfast included?" },
              { s: "Woman", t: "Yes, breakfast and Wi-Fi are included. The room is ninety dollars a night." },
              { s: "Man", t: "Is there a lift? My wife has difficulty with stairs." },
              { s: "Woman", t: "I’m afraid there isn’t, but our staff can help you with your luggage." }
            ],
            items: [
              { n: 15, stem: "The man wants a room for three nights.", options: ["True", "False"], key: 0, explain: "Từ 5 đến 8/6 = 3 đêm → đúng." },
              { n: 16, stem: "Breakfast is not included.", options: ["True", "False"], key: 1, explain: "“breakfast and Wi-Fi are included” → bữa sáng có bao gồm → sai." },
              { n: 17, stem: "The hotel has a lift.", options: ["True", "False"], key: 1, explain: "“I’m afraid there isn’t” → không có thang máy → sai." }
            ]
          },
          {
            id: "l4",
            title: "Part 3 · Questions 18 – 20",
            instruction: "Listen to a guided tour introduction. Decide if each statement is A (correct) or B (incorrect).",
            kind: "audio-tf",
            audio: "assets/audio/bac3-mock4-p3b.mp3",
            script: [
              { s: "Narrator", t: "Questions eighteen to twenty." },
              { s: "Man", t: "Welcome to the old town walk. The tour lasts two hours and covers about two kilometres. We will stop at the cathedral, the market and the castle. Please stay with the group and do not touch the exhibits. Photography is allowed, but please do not use flash. The tour ends at the river, where you can find cafés and a boat station. If you get lost, call the number on your ticket." }
            ],
            items: [
              { n: 18, stem: "The tour lasts two hours.", options: ["True", "False"], key: 0, explain: "“The tour lasts two hours” → đúng." },
              { n: 19, stem: "Visitors can use flash in the museum.", options: ["True", "False"], key: 1, explain: "“please do not use flash” → không được dùng đèn flash → sai." },
              { n: 20, stem: "The tour ends at the river.", options: ["True", "False"], key: 0, explain: "“The tour ends at the river” → đúng." }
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
              "You are planning a weekend trip to Hoi An. Write an email (at least 80 words) to a hotel to ask for information. In your email, you should:\n• say when you want to stay and for how many nights;\n• ask about the room price and breakfast;\n• ask how to get to the hotel from the airport.",
            minWords: 80,
            checklist: ["Có lời chào và lời kết", "Nêu ngày và số đêm", "Hỏi giá phòng và bữa sáng", "Hỏi đường từ sân bay", "Đủ 80 từ"],
            sample:
              "Dear Sir or Madam,\n\nI am writing to ask about a room at your hotel. My wife and I would like to stay for two nights, on 12 and 13 August. We would prefer a double room with a view of the river.\n\nCould you please tell me the price per night and whether breakfast is included? We would also like to know the best way to get to the hotel from Da Nang airport. Is there a shuttle bus, or should we take a taxi?\n\nThank you for your help. I look forward to hearing from you.\n\nYours faithfully,\nNam"
          },
          {
            id: "w2",
            title: "Task 2 · 20 minutes (chọn 1 trong 2 đề)",
            prompt:
              "Choose ONE of the following tasks and write at least 100 words.\n\nTask 2.1: Write a paragraph about the benefits of tourism for local communities.\n\nOR\n\nTask 2.2: Write a paragraph about what tourists can do to travel responsibly.",
            minWords: 100,
            checklist: ["Mở đoạn nêu chủ đề", "2–3 ý chính kèm ví dụ", "Dùng từ nối", "Câu kết", "Đủ 100 từ"],
            sample:
              "Task 2.2 – What tourists can do to travel responsibly\n\nTourists can do several simple things to travel responsibly. Firstly, they can choose local hotels, restaurants and guides instead of international chains, so that more money stays in the community. Secondly, they should respect local customs, for example by dressing appropriately when visiting temples. Thirdly, they can avoid single-use plastic and use public transport or bicycles when possible. Finally, travelling outside the peak season helps to reduce pressure on popular places and gives local people work all year. If every visitor makes small changes, tourism can bring benefits without damaging the places we love."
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
              "Do you enjoy travelling? Why?",
              "What is your favourite way to travel?",
              "Do you prefer the beach or the mountains? Why?",
              "Who do you usually travel with?",
              "What do you always take with you when you travel?"
            ],
            sample:
              "Yes, I really enjoy travelling because I like seeing new places and trying different food. My favourite way to travel is by train, because I can look at the countryside and I don’t have to worry about traffic. I prefer the beach, especially in summer, because I can swim and relax. I usually travel with my best friend, and we always take a small bag with our passports, tickets and a phone charger."
          },
          {
            id: "s2",
            title: "Part 2 · Cue-based description (5 phút) – chọn 1 thẻ",
            cards: [
              {
                title: "Card 1",
                prompt: "Describe a trip you enjoyed.",
                bullets: ["where you went", "who you went with", "why you enjoyed it"],
                followups: ["Do people in your country prefer short trips or long holidays?", "What are the disadvantages of travelling during peak season?"],
                sample:
                  "I’d like to talk about a trip to Da Lat I took last year with two friends. We went for four days in December, when the weather was cool and the flowers were beautiful. We rented motorbikes and visited a lake, a waterfall and a coffee farm. I enjoyed it because the scenery was amazing and the food was cheap and delicious. We also met some local people who told us about the history of the town. It was a short trip, but it helped me relax after a busy semester."
              },
              {
                title: "Card 2",
                prompt: "Describe a place you would like to visit.",
                bullets: ["where it is", "what you know about it", "why you want to go there"],
                followups: ["Is it better to visit famous places or less known ones?", "How can tourism change a place?"],
                sample:
                  "I would like to visit Japan, especially Kyoto. I know that it has many old temples, beautiful gardens and traditional streets. I have seen photos of the cherry blossoms in spring, and I would love to see them in person. I also want to try Japanese food, such as fresh sushi and ramen. I want to go there because I am interested in history and culture, and I think travelling there would help me understand a very different way of life."
              }
            ]
          }
        ]
      }
    }
  });
})();
