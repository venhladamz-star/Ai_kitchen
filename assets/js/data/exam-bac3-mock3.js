/* Đề luyện số 3 – Tiếng Anh Bậc 3 (B1)
   Tự biên soạn theo đúng form đề minh họa chính thức của ULIS – ĐHQGHN
   (25 câu Đọc / 20 câu Nghe / 2 bài Viết / 2 phần Nói).
   Chủ đề: việc làm – học tập – kỹ năng nghề nghiệp. */
(function () {
  var VNU = (typeof window !== "undefined" ? window : globalThis).VNU;

  VNU.define({
    id: "bac3-mock3",
    title: "Đề luyện số 3 · Việc làm & học tập",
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
              { n: 1, sign: "STAFF TRAINING\nTuesday 9.00–11.00\nOffice closed to visitors", options: ["Visitors cannot enter during the training.", "Staff must train every Tuesday.", "The office opens at 11 every day."], key: 0, explain: "“Office closed to visitors” = văn phòng đóng cửa với khách trong buổi tập huấn." },
              { n: 2, sign: "QUIET ZONE\nPlease keep phone calls outside", options: ["You can talk on the phone here.", "Phone calls should be made outside.", "The area is closed to the public."], key: 1, explain: "“keep phone calls outside” = gọi điện ở bên ngoài khu vực yên tĩnh." },
              { n: 3, sign: "APPLICATIONS CLOSE\nFriday 5 p.m.", options: ["You can apply after Friday.", "The deadline is Friday afternoon.", "Applications open on Friday."], key: 1, explain: "Hạn nộp là 17:00 thứ Sáu → chiều thứ Sáu." },
              { n: 4, sign: "FREE Wi-Fi\nAsk reception for the password", options: ["The password is on the door.", "You need to ask staff for the password.", "Wi-Fi costs a small fee."], key: 1, explain: "Phải hỏi lễ tân để lấy mật khẩu." },
              { n: 5, sign: "MEETING ROOM 2\nBooked 14.00–16.00", options: ["The room is free all afternoon.", "The room is in use for two hours.", "The meeting starts at 4 p.m."], key: 1, explain: "Phòng được đặt từ 14:00 đến 16:00 = 2 tiếng." },
              { n: 6, sign: "NO PARKING\nDeliveries only", options: ["Cars may park for a short time.", "Only delivery vehicles may stop here.", "Staff can park here."], key: 1, explain: "“Deliveries only” = chỉ xe giao hàng được dừng." },
              { n: 7, sign: "SHIFT CHANGE\nHand over keys before you leave", options: ["Return the keys at the end of your shift.", "Keys are kept at the front desk.", "You must change the locks."], key: 0, explain: "“Hand over keys” = giao lại chìa khóa trước khi tan ca." }
            ]
          },
          {
            id: "r2",
            title: "Part 2 · Questions 8 – 15",
            instruction: "Choose the best answer (A, B, or C) to fill in each blank.",
            kind: "cloze",
            passage:
              "More and more companies now allow their staff to work from home. For employees, the main benefit is flexibility: they can [[8]] their working hours around family life and avoid a long daily journey. This can [[9]] stress and save money on transport.\n\nHowever, remote work is not without problems. Some people find it difficult to [[10]] work and free time when their office is also their living room. Others feel isolated because they [[11]] their colleagues less often.\n\nTo make remote work successful, managers should set clear [[12]] and trust their teams. Regular online meetings help everyone stay [[13]] touch, but too many meetings can waste time. It is also important to have a comfortable desk and a quiet place to work. [[14]] these conditions are met, employees can be just as productive at home [[15]] they are in the office.",
            items: [
              { n: 8, stem: "[[8]]", options: ["fit", "suit", "match"], key: 0, explain: "“fit your working hours around family life” = sắp xếp giờ làm quanh cuộc sống gia đình." },
              { n: 9, stem: "[[9]]", options: ["increase", "reduce", "produce"], key: 1, explain: "Làm việc tại nhà giúp “reduce stress” = giảm căng thẳng." },
              { n: 10, stem: "[[10]]", options: ["connect", "separate", "compare"], key: 1, explain: "“separate work and free time” = tách công việc khỏi thời gian riêng." },
              { n: 11, stem: "[[11]]", options: ["see", "meet", "visit"], key: 0, explain: "“see their colleagues less often” = ít gặp đồng nghiệp hơn." },
              { n: 12, stem: "[[12]]", options: ["rules", "goals", "tasks"], key: 1, explain: "“set clear goals” = đặt mục tiêu rõ ràng." },
              { n: 13, stem: "[[13]]", options: ["in", "on", "at"], key: 0, explain: "Cụm cố định “stay in touch” = giữ liên lạc." },
              { n: 14, stem: "[[14]]", options: ["If", "Unless", "Although"], key: 0, explain: "Câu điều kiện: “If these conditions are met…” = nếu các điều kiện được đáp ứng." },
              { n: 15, stem: "[[15]]", options: ["as", "than", "like"], key: 0, explain: "Cấu trúc so sánh bằng “as productive … as”." }
            ]
          },
          {
            id: "r3",
            title: "Part 3 · Questions 16 – 20",
            instruction: "Choose A (True) or B (False) for each statement.",
            kind: "text-tf",
            passage:
              "Northgate Business School – Work Experience Programme\n\nOur work experience programme gives students the chance to spend four weeks in a real company. Placements are available in marketing, finance, human resources and IT. Students work four days a week, from 9 a.m. to 5 p.m., and spend Friday at school writing a report about what they have learned.\n\nTo apply, students must be in their second year and have a teacher’s recommendation. The programme is unpaid, but the company pays for travel and lunch. Students are not expected to know everything: the aim is to learn, and each student has a mentor who explains tasks and gives feedback.\n\nAt the end of the placement, students give a short presentation to their class. The best presentations receive a certificate, and some companies offer a paid summer job to students who perform well.\n\nLast year, 85% of participants said the programme helped them choose a career. However, places are limited: we can accept only 30 students each term.",
            items: [
              { n: 16, stem: "Students work in the company five days a week.", options: ["True", "False"], key: 1, explain: "Họ làm 4 ngày; thứ Sáu ở trường viết báo cáo → False." },
              { n: 17, stem: "Applicants need a teacher’s recommendation.", options: ["True", "False"], key: 0, explain: "“have a teacher’s recommendation” → True." },
              { n: 18, stem: "Students receive a salary from the company.", options: ["True", "False"], key: 1, explain: "“The programme is unpaid” → không có lương, chỉ được trả tiền đi lại và ăn trưa → False." },
              { n: 19, stem: "Each student is supported by a mentor.", options: ["True", "False"], key: 0, explain: "“each student has a mentor” → True." },
              { n: 20, stem: "The programme accepts all students who apply.", options: ["True", "False"], key: 1, explain: "Chỉ nhận 30 sinh viên mỗi kỳ → không phải tất cả → False." }
            ]
          },
          {
            id: "r4",
            title: "Part 4 · Questions 21 – 25",
            instruction: "Choose the best answer (A, B, or C) to each question.",
            kind: "text-mcq",
            passage:
              "The four-day week: a better way to work?\n\nIn 2022, more than 60 companies in the UK took part in a six-month experiment. Employees worked four days a week but received the same pay as before. The results surprised many people. Most companies decided to keep the new schedule, and staff reported less stress, better sleep and more time with their families.\n\nSupporters argue that a shorter week makes people work more efficiently. When employees have less time, they waste less time in unnecessary meetings and focus on the most important tasks. Some companies also found that they saved money on electricity and office supplies because the building was closed one day a week.\n\nNot everyone is convinced. Critics point out that the experiment involved mostly office workers, whose jobs can be organised flexibly. In hospitals, shops and factories, someone must be present every day, so a four-day week may mean hiring more staff or asking people to work longer shifts. Small businesses may not be able to afford this.\n\nThere is also a question of fairness. If only some jobs offer a four-day week, workers in other sectors may feel ignored. Governments in several countries are now studying the idea, but no country has changed its laws for all workers.\n\nFor now, the four-day week remains an experiment. It seems to work well in some workplaces, but it is not a simple solution for every industry. The real lesson may be that working fewer hours can be good for both people and companies – if the job and the pay are organised carefully.",
            items: [
              { n: 21, stem: "What happened in the 2022 experiment?", options: ["Staff worked four days for the same pay.", "Companies cut salaries by 20%.", "Staff worked longer hours."], key: 0, explain: "“Employees worked four days a week but received the same pay as before.”" },
              { n: 22, stem: "What is “efficiently” closest in meaning to?", options: ["with less waste", "more slowly", "with more effort"], key: 0, explain: "Làm việc hiệu quả = ít lãng phí thời gian/công sức hơn." },
              { n: 23, stem: "Why did some companies save money?", options: ["They paid lower salaries.", "They used the office less.", "They hired fewer staff."], key: 1, explain: "“the building was closed one day a week” → dùng văn phòng ít hơn." },
              { n: 24, stem: "What is the critics’ main point?", options: ["The idea cannot work in all types of jobs.", "Employees dislike shorter weeks.", "The experiment was too short."], key: 0, explain: "Bệnh viện, cửa hàng, nhà máy cần người trực mỗi ngày → không áp dụng chung được." },
              { n: 25, stem: "What is the writer’s conclusion?", options: ["The four-day week is suitable for every company.", "It can work if jobs and pay are planned well.", "Governments should ban longer weeks."], key: 1, explain: "“good for both people and companies – if the job and the pay are organised carefully.”" }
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
              { n: 1, stem: "When does the library close on Friday?", options: ["6 p.m.", "8 p.m.", "10 p.m."], key: 1, audio: "assets/audio/bac3-mock3-p1-q1.mp3", script: [{ s: "Narrator", t: "Question one." }, { s: "Woman", t: "The city library is open from eight in the morning until six in the evening, Monday to Thursday. On Friday we stay open until eight, and at the weekend we open at ten and close at four." }], explain: "Thứ Sáu mở đến 8 giờ tối." },
              { n: 2, stem: "What is the man’s job?", options: ["A tour guide", "A receptionist", "A teacher"], key: 1, audio: "assets/audio/bac3-mock3-p1-q2.mp3", script: [{ s: "Narrator", t: "Question two." }, { s: "Man", t: "I welcome guests when they arrive, check them in, answer the phone and help with any problems during their stay. I also book taxis and recommend restaurants in the area." }], explain: "Đón khách, check-in, nghe điện thoại → lễ tân khách sạn." },
              { n: 3, stem: "Which room is the workshop in?", options: ["Room 12", "Room 20", "Room 22"], key: 1, audio: "assets/audio/bac3-mock3-p1-q3.mp3", script: [{ s: "Narrator", t: "Question three." }, { s: "Woman", t: "The health and safety workshop this afternoon has been moved from Room 12 to Room 20. Room 22 is being used for interviews, so please do not go there." }], explain: "Chuyển từ phòng 12 sang phòng 20." },
              { n: 4, stem: "What does the speaker ask visitors to do?", options: ["Wear a uniform", "Sign in at reception", "Park behind the building"], key: 1, audio: "assets/audio/bac3-mock3-p1-q4.mp3", script: [{ s: "Narrator", t: "Question four." }, { s: "Man", t: "Good morning, everyone. A reminder that all visitors must sign in at reception and wear a visitor badge at all times. The car park behind the building is for staff only." }], explain: "“all visitors must sign in at reception”." },
              { n: 5, stem: "How much does the course cost if you book early?", options: ["£150", "£180", "£200"], key: 1, audio: "assets/audio/bac3-mock3-p1-q5.mp3", script: [{ s: "Narrator", t: "Question five." }, { s: "Woman", t: "The full fee for the evening course is two hundred pounds, but if you book before the end of the month you pay one hundred and eighty. Students pay one hundred and fifty." }], explain: "Đặt sớm: 180 bảng (giá đủ 200, sinh viên 150)." },
              { n: 6, stem: "Where is the staff meeting?", options: ["In the canteen", "In the main hall", "Online"], key: 2, audio: "assets/audio/bac3-mock3-p1-q6.mp3", script: [{ s: "Narrator", t: "Question six." }, { s: "Man", t: "The monthly staff meeting will not be in the main hall this time. We will meet online at nine thirty. The link is in the email I sent yesterday." }], explain: "“We will meet online”." },
              { n: 7, stem: "Why is the office closed on Monday?", options: ["A public holiday", "Building repairs", "Staff training"], key: 1, audio: "assets/audio/bac3-mock3-p1-q7.mp3", script: [{ s: "Narrator", t: "Question seven." }, { s: "Woman", t: "Please note that the office will be closed on Monday while workers repair the roof. We will reopen at the usual time on Tuesday. You can still contact us by email." }], explain: "Đóng cửa để sửa mái nhà → building repairs." }
            ]
          },
          {
            id: "l2",
            title: "Part 2 · Questions 8 – 14",
            instruction: "You will hear SEVEN short conversations. Choose the right answer A, B, or C.",
            kind: "audio-mcq",
            items: [
              { n: 8, stem: "What does the woman need help with?", options: ["Her report", "Her computer", "Her timetable"], key: 1, audio: "assets/audio/bac3-mock3-p2-q8.mp3", script: [{ s: "Narrator", t: "Question eight." }, { s: "Woman", t: "Could you help me? My computer won’t start, and I have to finish the report by five." }, { s: "Man", t: "Let me have a look. It might just be the power cable." }], explain: "Máy tính không khởi động → cần giúp về computer." },
              { n: 9, stem: "When will they meet?", options: ["10.30", "11.00", "11.30"], key: 2, audio: "assets/audio/bac3-mock3-p2-q9.mp3", script: [{ s: "Narrator", t: "Question nine." }, { s: "Man", t: "Shall we meet at eleven to discuss the plan?" }, { s: "Woman", t: "I have a client call at eleven. Can we make it half past eleven?" }, { s: "Man", t: "Half past eleven works for me." }], explain: "Thống nhất 11.30." },
              { n: 10, stem: "Why can’t the man attend the meeting?", options: ["He is on holiday.", "He has a doctor’s appointment.", "He is working from home."], key: 1, audio: "assets/audio/bac3-mock3-p2-q10.mp3", script: [{ s: "Narrator", t: "Question ten." }, { s: "Woman", t: "Are you coming to the meeting at two?" }, { s: "Man", t: "I’m afraid not. I have a doctor’s appointment at half past one, and I don’t think I’ll be back in time." }], explain: "Có hẹn bác sĩ lúc 1.30." },
              { n: 11, stem: "What does the woman order?", options: ["A sandwich", "A salad", "A coffee"], key: 1, audio: "assets/audio/bac3-mock3-p2-q11.mp3", script: [{ s: "Narrator", t: "Question eleven." }, { s: "Man", t: "What would you like for lunch?" }, { s: "Woman", t: "Just a salad, please. I had a big breakfast, so I’m not very hungry." }], explain: "Cô ấy gọi salad." },
              { n: 12, stem: "How will they send the documents?", options: ["By email", "By post", "By fax"], key: 0, audio: "assets/audio/bac3-mock3-p2-q12.mp3", script: [{ s: "Narrator", t: "Question twelve." }, { s: "Woman", t: "Should I post the documents to the client?" }, { s: "Man", t: "No, just email them. It’s faster, and they need them today." }], explain: "Gửi qua email cho nhanh." },
              { n: 13, stem: "What is the man’s problem?", options: ["He lost his badge.", "He forgot his password.", "He missed the bus."], key: 0, audio: "assets/audio/bac3-mock3-p2-q13.mp3", script: [{ s: "Narrator", t: "Question thirteen." }, { s: "Man", t: "I can’t get into the building. I think I left my badge in the café at lunchtime." }, { s: "Woman", t: "Go to reception and they’ll give you a temporary one." }], explain: "Mất thẻ ra vào → lost his badge." },
              { n: 14, stem: "What does the woman suggest?", options: ["Calling the IT desk", "Restarting the computer", "Buying a new laptop"], key: 1, audio: "assets/audio/bac3-mock3-p2-q14.mp3", script: [{ s: "Narrator", t: "Question fourteen." }, { s: "Man", t: "The screen is frozen again. I’ve already called IT twice." }, { s: "Woman", t: "Try switching it off and on again. That worked for me last week." }], explain: "“switching it off and on again” = khởi động lại máy." }
            ]
          },
          {
            id: "l3",
            title: "Part 3 · Questions 15 – 17",
            instruction: "Listen to a phone conversation about a course. Decide if each statement is A (correct) or B (incorrect).",
            kind: "audio-tf",
            audio: "assets/audio/bac3-mock3-p3a.mp3",
            script: [
              { s: "Narrator", t: "Questions fifteen to seventeen." },
              { s: "Man", t: "Good morning, City Business College. How can I help?" },
              { s: "Woman", t: "Hello. I’d like to join the evening marketing course. When does it run?" },
              { s: "Man", t: "The next course starts on the fourth of September and runs for ten weeks, on Tuesday and Thursday evenings from six to eight." },
              { s: "Woman", t: "And how much is it?" },
              { s: "Man", t: "The full fee is two million four hundred thousand dong. You only need to pay a deposit of twenty per cent today; the rest is due before the first lesson." },
              { s: "Woman", t: "Do I get a certificate at the end?" },
              { s: "Man", t: "Yes, if you attend at least eighty per cent of the classes." }
            ],
            items: [
              { n: 15, stem: "The course is on Tuesday and Thursday evenings.", options: ["True", "False"], key: 0, explain: "“Tuesday and Thursday evenings from six to eight” → đúng." },
              { n: 16, stem: "Students must pay the full fee on the first day.", options: ["True", "False"], key: 1, explain: "Chỉ cần đặt cọc 20% hôm nay, phần còn lại trước buổi học đầu → sai." },
              { n: 17, stem: "A certificate requires at least 80% attendance.", options: ["True", "False"], key: 0, explain: "“if you attend at least eighty per cent of the classes” → đúng." }
            ]
          },
          {
            id: "l4",
            title: "Part 3 · Questions 18 – 20",
            instruction: "Listen to a talk about a workshop. Decide if each statement is A (correct) or B (incorrect).",
            kind: "audio-tf",
            audio: "assets/audio/bac3-mock3-p3b.mp3",
            script: [
              { s: "Narrator", t: "Questions eighteen to twenty." },
              { s: "Woman", t: "Welcome to the interview skills workshop. The session starts at nine thirty, not nine as it says in the email, so you have time for a coffee. Please bring a copy of your CV. We will practise answering common questions, and a careers adviser will give you feedback. Lunch is not provided, but there is a café on the ground floor. At the end of the day, you can book a one-to-one mock interview. These are free and will take place next week." }
            ],
            items: [
              { n: 18, stem: "The workshop starts at 9 a.m.", options: ["True", "False"], key: 1, explain: "Bắt đầu 9.30, không phải 9.00 → sai." },
              { n: 19, stem: "Participants should bring their CV.", options: ["True", "False"], key: 0, explain: "“Please bring a copy of your CV” → đúng." },
              { n: 20, stem: "The mock interviews cost extra.", options: ["True", "False"], key: 1, explain: "“These are free” → miễn phí, không tốn thêm → sai." }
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
              "Your manager has asked you to attend a two-day training course next month. Write an email (at least 80 words) to your manager. In your email, you should:\n• say which course you want to attend and when it is;\n• explain why the course will help your work;\n• suggest how your tasks will be covered while you are away.",
            minWords: 80,
            checklist: ["Có lời chào và lời kết", "Nêu tên và thời gian khóa học", "Nêu lý do hữu ích cho công việc", "Đề xuất cách xử lý công việc", "Đủ 80 từ"],
            sample:
              "Dear Ms Lan,\n\nI am writing to ask for permission to attend the two-day customer service training course on 14 and 15 November. The course teaches practical ways to handle complaints and to communicate more clearly with clients.\n\nI believe it will help me in my current role because I speak to customers every day, and I would like to reduce the number of complaints that are passed to the manager. I am happy to share what I learn with the rest of the team.\n\nWhile I am away, Minh has agreed to answer urgent emails, and I will finish my weekly report before I leave. Please let me know if you need any more information.\n\nBest regards,\nHoa"
          },
          {
            id: "w2",
            title: "Task 2 · 20 minutes (chọn 1 trong 2 đề)",
            prompt:
              "Choose ONE of the following tasks and write at least 100 words.\n\nTask 2.1: Write a paragraph about the advantages of doing a part-time job while studying.\n\nOR\n\nTask 2.2: Write a paragraph about how students can manage their time when they study and work at the same time.",
            minWords: 100,
            checklist: ["Mở đoạn nêu chủ đề", "2–3 ý chính kèm ví dụ", "Dùng từ nối", "Câu kết", "Đủ 100 từ"],
            sample:
              "Task 2.1 – The advantages of doing a part-time job while studying\n\nA part-time job can bring several benefits to students. Firstly, it gives them real work experience, which is useful when they apply for a full-time job later. For example, a student who works in a shop learns how to communicate with customers and solve problems. Secondly, the money they earn can help pay for books, transport or food, so they depend less on their parents. Finally, working while studying teaches students to manage their time and become more responsible. Of course, students must not let work affect their studies, but if the job is only a few hours a week, the advantages are greater than the disadvantages."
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
              "What do you like most about your job or your studies?",
              "How do you usually travel to work or school?",
              "What do you do to relax after a busy day?",
              "Would you like to change anything about your daily routine? Why?"
            ],
            sample:
              "I’m a student at a college in Ha Noi, and I also work part-time in a bookshop at the weekend. I like my studies because I learn about business, and I like the shop because I meet many people. I usually go to school by bus, which takes about thirty minutes. After a busy day I listen to music or go for a walk in the park. If I could change one thing, I would start my day earlier so that I have more time in the evening."
          },
          {
            id: "s2",
            title: "Part 2 · Cue-based description (5 phút) – chọn 1 thẻ",
            cards: [
              {
                title: "Card 1",
                prompt: "Describe a job you would like to do in the future.",
                bullets: ["what the job is", "what skills it requires", "why you are interested in it"],
                followups: ["Do young people in your country want the same jobs as their parents?", "What can schools do to help students choose a career?"],
                sample:
                  "I would like to work as a marketing assistant in a small company. The job involves writing posts for social media, planning simple campaigns and looking at numbers to see what works. It requires good communication, creativity and basic computer skills. I am interested in it because I enjoy writing and I like seeing how a good idea can attract customers. I also think it is a job where I can learn something new every week, and that is important to me."
              },
              {
                title: "Card 2",
                prompt: "Describe a skill you learned at work or at school.",
                bullets: ["what the skill was", "how you learned it", "how it has helped you"],
                followups: ["Is it better to learn skills at school or at work?", "What skill would you like to learn next?"],
                sample:
                  "The skill I learned was how to give a short presentation. I learned it during a course at college. Our teacher asked us to speak for five minutes about a topic we liked, and then the class gave us feedback. At first I was very nervous, but after three or four presentations I felt much more confident. This skill has helped me at work because I now have to explain my ideas to my team every month, and I can do it clearly without reading from a paper."
              }
            ]
          }
        ]
      }
    }
  });
})();
