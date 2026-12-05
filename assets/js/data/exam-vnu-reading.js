/* Đề VNU bản mua – Test 1, phần Reading (25 câu).
   Chuyển từ 7 đề (1).pdf sang dạng từng câu; key đã đối chiếu.
   Hình biển báo Q4/Q5 và bài đọc Q21-25 được cắt từ PDF gốc. */
(function () {
  var VNU = (typeof window !== "undefined" ? window : globalThis).VNU;

  VNU.define({
    id: "vnu-buy-1",
    title: "Đề VNU bản mua – Test 1",
    subtitle: "Reading 25 câu · 40 phút",
    level: 3,
    levelLabel: "Bậc 3 · B1",
    official: false,
    practice: true,
    source: "7 đề (1).pdf – Test 1 (tài liệu mua)",
    note: "Chỉ phần Reading; key đã đối chiếu. Hình Q4/Q5 và bài đọc Q21-25 lấy từ PDF gốc.",
    sections: {
      reading: {
        minutes: 40,
        instructions: "Read the texts and choose the best answer for each question.",
        parts: [
          {
            id: "r1",
            title: "Part 1 · Questions 1 – 7",
            instruction: "Choose the best meaning (A, B, or C) for each sign/notice.",
            kind: "sign",
            items: [
              { n: 1, sign: "Nothing of value\nis left in this van at night", options: ["Valuable objects are removed at night.", "Valuables should not be left in the van.", "This van is locked at night."], key: 1, explain: "“Nothing of value is left” = không để đồ giá trị lại → đừng để đồ giá trị trong xe." },
              { n: 2, sign: "CHARTON THEATER\nBook early for Swan Lake to avoid disappointment as this is a popular show.", options: ["There’s no tickets left for the early performance of Swan Lake.", "If you want to see Swan Lake, buy your tickets as soon as possible.", "Swan Lake is unfortunately cancelled due to disappointing ticket sales."], key: 1, explain: "“Book early … popular show” = mua vé sớm kẻo hết." },
              { n: 3, sign: "Louise,\nSuzie rang. The photo shop has lost all her photos of your trip to Korea and she’d like your copies.", stem: "What should Louise do?", options: ["take some new photos of Suzie.", "give Suzie some photos.", "help Suzie find her photos."], key: 1, explain: "Suzie muốn bản sao ảnh → Louise đưa ảnh cho Suzie." },
              { n: 4, image: "assets/images/papers/vnu1-q4.png", stem: "What should you do with a lost floppy disc?", options: ["Go to the office if you have lost a floppy disc.", "Make sure all schoolwork is given in on a floppy disc to the office.", "If you have found a floppy disc, please leave it at the office."], key: 2, explain: "Biển “LOST FLOPPY DISC … Hand in to office” = nhặt được thì nộp văn phòng." },
              { n: 5, image: "assets/images/papers/vnu1-q5.png", stem: "What does the notice say about the locker key deposit?", options: ["Lost locker key can be replaced for a charge of 6 €.", "You cannot collect your locker key until you have paid a 6 € deposit.", "We cannot return your 6 € deposit if you lose your locker key."], key: 2, explain: "“Your 6€ deposit for locker keys won’t be refunded if keys are lost” → mất chìa thì không hoàn cọc." },
              { n: 6, sign: "Jo,\nCan you get me a “Fast Boys” T-shirt from their concert tomorrow? I like the purple ones, but another color is OK if they haven’t got one in my size. Thanks. Hannah", options: ["Hannah has got a purple “Fast Boys” T-shirt and wants one in another color.", "Hannah would rather have a purple “Fast Boys” T-shirt if possible.", "Hannah only wants a “Fast Boys” T-shirt if it’s a purple one."], key: 1, explain: "Hannah thích màu tím nhất, màu khác vẫn được nếu hết size." },
              { n: 7, sign: "Class 5 Garden Party\n17 July   3.30 p.m.\nDue to bad weather, tomorrow’s party will now be in the School Hall. Please give party food and drink to Ms. Bloom by 10 a.m.", stem: "What has changed about Class 5’s party?", options: ["The time.", "The place.", "The refreshment."], key: 1, explain: "“will now be in the School Hall” → đổi địa điểm." }
            ]
          },
          {
            id: "r2",
            title: "Part 2 · Questions 8 – 15",
            instruction: "Choose the best answer (A, B, or C) to fill in each blank.",
            kind: "cloze",
            passage:
              "Last year, my dad got a new job. It was in a town [[8]] was 100 km from our home. Mum and dad [[9]] we would have to move, because it was a long way for Dad to [[10]] every day. When they told me about their plan I was upset [[11]] I loved my home and school.\n\nAnyway, six months after that, my family moved to the town of Helford. The house was much bigger than our old one, and [[12]] my bedroom window I [[13]] see the sea. I wasn’t looking forward to the first day at my new school. I felt really [[14]] about meeting a lot of new people. But when I got there, everyone was great. My class teacher was nice and I [[15]] friends with two girls in my class.",
            items: [
              { n: 8, stem: "[[8]]", options: ["which", "who", "when"], key: 0, explain: "Đại từ quan hệ cho vật “a town” → which." },
              { n: 9, stem: "[[9]]", options: ["chose", "decided", "selected"], key: 1, explain: "“decided (that) we would have to move” = quyết định." },
              { n: 10, stem: "[[10]]", options: ["transport", "carry", "travel"], key: 2, explain: "“travel every day” = đi lại hằng ngày." },
              { n: 11, stem: "[[11]]", options: ["because", "so", "and"], key: 0, explain: "Nêu lý do buồn → because." },
              { n: 12, stem: "[[12]]", options: ["down", "from", "∅ (không điền từ)"], key: 1, explain: "“from my bedroom window I could see the sea” = từ cửa sổ phòng ngủ." },
              { n: 13, stem: "[[13]]", options: ["can", "could", "must"], key: 1, explain: "Câu kể quá khứ → could." },
              { n: 14, stem: "[[14]]", options: ["nervous", "disappointed", "bored"], key: 0, explain: "“felt nervous about meeting a lot of new people” = lo lắng." },
              { n: 15, stem: "[[15]]", options: ["met", "knew", "made"], key: 2, explain: "“made friends with” = kết bạn." }
            ]
          },
          {
            id: "r3",
            title: "Part 3 · Questions 16 – 20",
            instruction: "Choose A (True) or B (False) for each statement.",
            kind: "text-tf",
            passage:
              "Dolphin trip\n\nMy family have always huge fans of New Zealand – my mum comes from the capital, so we saved up and went for a holiday there. We started with a week in the city she grew up in. After that, we toured around for a while before ending up by chance in Kaikoura, a small town on the coast. The first evening it seemed a rather dull place, but the next day I remembered what I’d read about it – that it was often possible to see dolphins and whales there!\n\nMy family and I set off on a dolphin trip on a cold, grey day with a number of other people on a small boat. However, the sky soon turned blue, and we raced across the waves in the sunshine until we finally reached the place where we were supposed to go swimming. To my surprise, this was more than 40 km from land. I was quite cold by this time, and really starting to wonder why my family had made me come all the way out there, when suddenly someone shouted “dolphins!”\n\nAnd I could see were fins everywhere. There were more than a hundred dolphins, all swimming toward our boat. Many of them were jumping around in the water as if they were asking us to come and play. I put on my snorkel and jumped into the sea. Everywhere I looked, all I could see was dolphins, swimming under me and around me. Then I remembered the guide had told us to make sounds to attract them. So I did and actually heard them making similar sounds, as if they were trying to answer me. I even made eye contact with one dolphin, and watched it carefully as I swam round in a circle. Amazingly, the dolphin almost followed me, but then changed its mind, although it kept eye contact with me all the time.",
            items: [
              { n: 16, stem: "Paul has family connections with the place he first visited in New Zealand.", options: ["True", "False"], key: 0, explain: "“my mum comes from the capital” → có liên hệ gia đình." },
              { n: 17, stem: "As soon as Paul arrived in Kaikoura, he knew he might see dolphins there.", options: ["True", "False"], key: 1, explain: "“The first evening it seemed a rather dull place, but the next day I remembered…” → không phải ngay khi đến." },
              { n: 18, stem: "The weather got worse during Paul’s boat trip.", options: ["True", "False"], key: 1, explain: "“the sky soon turned blue” → thời tiết tốt hơn, không xấu đi." },
              { n: 19, stem: "Paul felt unhappy about the trip until someone saw the dolphins.", options: ["True", "False"], key: 0, explain: "“I was quite cold … wondering why my family had made me come” → chưa vui cho đến khi thấy cá heo." },
              { n: 20, stem: "Paul was pleased when the guides finally called them back onto the boat.", options: ["True", "False"], key: 1, explain: "Bài đọc không nói việc hướng dẫn viên gọi họ về thuyền." }
            ]
          },
          {
            id: "r4",
            title: "Part 4 · Questions 21 – 25",
            instruction: "Read the essay and choose the best answer (A, B, or C).",
            kind: "text-mcq",
            image: "assets/images/papers/vnu1-part4.png",
            items: [
              { n: 21, stem: "What is Jessica trying to do in her essay?", options: ["explain what first attracted her to Bond films.", "tell readers about the Bond DVDs she owns.", "give a balanced view of a Bond film she has seen."], key: 2, explain: "Bài viết khen và chê cân bằng về Quantum of Solace." },
              { n: 22, stem: "What can a reader find out from Jessica’s essay?", options: ["whether she thinks Daniel Craig is the best James Bond.", "which other actors have played James Bond.", "what other films Daniel Craig has made."], key: 0, explain: "“Daniel Craig … plays the part better than any of them” → cô ấy nghĩ Craig là nhất." },
              { n: 23, stem: "What does Jessica tell us about Craig in the new Bond film?", options: ["He performs some of the action scenes.", "He wears some stylish clothes.", "He is given a lot of lines to say."], key: 0, explain: "“He even does a few of the more dangerous things in the film himself”." },
              { n: 24, stem: "What is one problem with the film, according to Jessica?", options: ["It seems a bit too long.", "It’s sometimes hard to understand what’s happening.", "It has too much silly technology in it."], key: 1, explain: "“I found the story difficult to follow in places”." },
              { n: 25, stem: "Which of these might appear in a magazine review of the new Bond film?", options: ["It’s full of excitement, with Bond jumping across the rooftop, so don’t be disappointed by the slow start.", "The director wanted to move away from the last Bond film, and include a bit less action.", "I’m not sure the title tells you much, but be prepared to watch a rather different kind of Bond movie."], key: 2, explain: "Bài viết nói phim nghiêm túc/hướng khác và không có nhiều trò cũ; C phù hợp nhất." }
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
            prompt: "A student of your school has won the title “Best student of the month”. Use the prompts given to write a paragraph about him on your school’s website.\n\nBEST STUDENT OF THE MONTH\n• Name: Nguyen Thanh Nam\n• Class: IF25\n• Average grade: 9\n• Achievement: won the first prize of Manila information technology contest; led two charity programs of the University\n\nWrite at least 80 words.",
            minWords: 80,
            checklist: ["Có câu mở đầu giới thiệu", "Nêu tên, lớp, điểm trung bình", "Nêu 2 thành tích", "Có câu chúc mừng/kết", "Đủ 80 từ"],
            sample: "We’re pleased to announce that Nguyen Thanh Nam from Class IF25 is our “Best Student of the Month”! Nam’s remarkable academic achievements, boasting an impressive average grade of 9, reflect his dedication and excellence in his studies. Moreover, his recent triumph in winning the first prize in the Manila Information Technology Contest underscores his exceptional talents and capabilities. Beyond academics, Nam’s compassionate spirit shines through his leadership in two impactful charity programs within the university community. Congratulations, Nam, on this well-deserved recognition! Your great achievements and contributions inspire us all."
          },
          {
            id: "w2",
            title: "Task 2 · 20 minutes (chọn 1 trong 2 đề)",
            prompt: "Choose ONE of the following tasks and write at least 100 words.\n\nTask 2.1: Write a paragraph about the influence of high technology on people’s lives.\n\nOR\n\nTask 2.2: Write a paragraph about the benefits of learning English as a second language.",
            minWords: 100,
            checklist: ["Mở đoạn nêu chủ đề", "2–3 ý chính kèm ví dụ", "Dùng từ nối", "Câu kết", "Đủ 100 từ"],
            sample: "Task 2.1 – The influence of high technology on people’s lives\n\nHigh technology has changed the way people live, work and communicate. Firstly, smartphones and the internet allow us to contact friends and family instantly, even when they are far away. Secondly, online services make daily life more convenient: we can shop, pay bills or study without leaving home. In the workplace, computers and software help employees finish tasks faster and more accurately. However, technology also has disadvantages. Some people spend too much time on their phones and forget to exercise or talk to people around them. In conclusion, high technology brings great benefits, but we should use it wisely and keep a balance with real life."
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
              "Do you work or are you a student?",
              "What do you like most about your school?",
              "What is your major?",
              "Do you have any plan after graduation?",
              "Do you think it is easy to learn English?"
            ],
            sample: "I’m a student at a university in Ha Noi. What I like most about my school is the library, because it is quiet and has many useful books. My major is business administration. After graduation, I would like to work in a company for two or three years and then study for a master’s degree. I think learning English is not easy, but it becomes easier if you practise every day."
          },
          {
            id: "s2",
            title: "Part 2 · Cue-based description (5 phút) – chọn 1 thẻ",
            cards: [
              {
                title: "Card 1",
                prompt: "Describe a time during your education that you really enjoyed.",
                bullets: ["when it was", "where you were", "what you were studying and why you felt happy"],
                followups: ["What qualities do you think a good teacher has?", "Do all children get equal opportunities in education?", "What are the advantages of studying on a distance learning course?"],
                sample: "I’d like to talk about a school trip I enjoyed when I was in grade 11. We visited the Ho Chi Minh Museum in Ha Noi. Instead of sitting in class, we walked around the museum with a guide and listened to stories about President Ho Chi Minh. I felt happy because the trip was both useful and fun: I learned history in a practical way and spent time with my classmates."
              },
              {
                title: "Card 2",
                prompt: "Describe an outdoor activity you did in a new place recently.",
                bullets: ["what the activity was", "who invited you to participate", "what change you had in the activity"],
                followups: ["What are the benefits of joining outdoor activities?", "Should school include more field trips for students?"],
                sample: "Last weekend, my close friend invited me to visit a new walking street in my city. We walked around, bought iced coffee and sat on a bench to talk. Before that, I usually stayed at home at the weekend, so this was a change for me. I felt more relaxed and energetic after the walk, and I think spending time outdoors is a good way to reduce stress."
              }
            ]
          }
        ]
      }
    }
  });

  VNU.define({
    id: "vnu-buy-2",
    title: "Đề VNU bản mua – Test 2",
    subtitle: "Reading 25 câu · 40 phút",
    level: 3,
    levelLabel: "Bậc 3 · B1",
    official: false,
    practice: true,
    source: "7 đề (1).pdf – Test 2 (tài liệu mua)",
    note: "Reading 25 câu + Writing/Speaking của Test 2; key Reading đã đối chiếu.",
    sections: {
      reading: {
        minutes: 40,
        instructions: "Read the texts and choose the best answer for each question.",
        parts: [
          {
            id: "r1",
            title: "Part 1 · Questions 1 – 7",
            instruction: "Choose the best meaning (A, B, or C) for each sign/notice.",
            kind: "sign",
            items: [
              { n: 1, sign: "Mr. John’s English lesson today will be in room 24D next to the language laboratory. He’s off sick, so use the lesson to revise for the test. Bring your workbooks!", options: ["The English class must take their workbooks to the language laboratory.", "The room for English lesson is changing because of the test.", "The usual English teacher cannot attend today’s lesson."], key: 2, explain: "“He’s off sick” → giáo viên quen thuộc không đến được." },
              { n: 2, sign: "Trips to New York\nApplication forms will be available from the school office from 1st November.", options: ["Application forms are available after 1st November.", "The earliest that students can pick up their application forms is 1st November.", "Students should give in their application forms on 1st November."], key: 1, explain: "“available from 1st November” = có từ 1/11, sớm nhất là 1/11." },
              { n: 3, sign: "Having a great holiday\nWent windsurfing today after playing beach volleyball. Stopped for a barbecue on the way to the funfair yesterday. See you soon. Louis", options: ["Louis went windsurfing after he went to the funfair yesterday.", "Louis played beach volleyball before he went windsurfing.", "Louis went to the funfair before he had lunch."], key: 1, explain: "“Went windsurfing today after playing beach volleyball” → bóng chuyền trước, lướt ván sau." },
              { n: 4, sign: "Jungle café\nSORRY\nTables at the front of the café are reserved for a birthday party.", options: ["Don’t sit at the front of the café unless you’re attending the party.", "Only people invited to the party can come in to the café.", "If you’re coming to the party, you shouldn’t use the tables at the front."], key: 0, explain: "Bàn phía trước dành cho tiệc → người không dự tiệc không ngồi đó." },
              { n: 5, sign: "From: Marie\nTo: Sylviane\nSubject: Science textbooks\nThanks for lending me that biology book. I’m glad you got it back. You can borrow my chemistry one and return next week if you want.", options: ["Marie is offering to lend Sylviane a book.", "Marie wants to return one of Sylviane’s books to her.", "Marie is asking Sylviane to give back a book she has borrowed."], key: 0, explain: "“You can borrow my chemistry one” → Marie cho Sylviane mượn sách." },
              { n: 6, sign: "From: Juan\nTo: Maria\nDo you still want to buy my guitar? Pedro wants it too, but you asked me first. Let me know tomorrow at school.", options: ["Juan will sell Maria his guitar if she wants it.", "Pedro has a guitar which Maria might want to buy.", "Juan would prefer to sell his guitar to Pedro."], key: 0, explain: "Maria hỏi trước nên Juan bán cho Maria nếu cô ấy muốn." },
              { n: 7, sign: "Math homework\nSome of you have told me the homework is a bit difficult. So if you haven’t finished it by Friday, you can hand in it on Monday.\nMr. Peter", options: ["The homework given out on Friday must be returned by Monday.", "Students who wish to hand in their homework on Monday should tell Peter.", "Anyone having problems with their homework may have extra time to complete it."], key: 2, explain: "Ai gặp khó khăn có thể nộp muộn vào thứ Hai → thêm thời gian." }
            ]
          },
          {
            id: "r2",
            title: "Part 2 · Questions 8 – 15",
            instruction: "Choose the best answer (A, B, or C) to fill in each blank.",
            kind: "cloze",
            passage:
              "Making honey\n\nDo you like honey? Honey is a [[8]] product, and it is made [[9]] honey bees. It has a special sweet flavor, [[10]] some people prefer to ordinary sugar. Sometimes, it is even possible to know from the flavor what kind of flowers the bees [[11]] before producing the honey.\n\nHave you ever [[12]] about how honey is produced? Beekeepers – people who look after bees – are very important in the making of honey. They [[13]] the bees in their care produce [[14]] honey than is needed. Then the honey can be removed [[15]] causing problems for the bees.\n\nHoney collection is an ancient activity, going back at least 10,000 years, and honey has become increasingly popular nowadays as a healthy food.",
            items: [
              { n: 8, stem: "[[8]]", options: ["natural", "true", "clean"], key: 0, explain: "“a natural product” = sản phẩm tự nhiên." },
              { n: 9, stem: "[[9]]", options: ["of", "by", "from"], key: 1, explain: "“made by honey bees” = được làm bởi ong." },
              { n: 10, stem: "[[10]]", options: ["who", "which", "whose"], key: 1, explain: "Đại từ quan hệ cho vật “flavor” → which." },
              { n: 11, stem: "[[11]]", options: ["went", "visited", "passed"], key: 1, explain: "Ong “visited flowers” = đến thăm/ghé hoa." },
              { n: 12, stem: "[[12]]", options: ["considered", "guessed", "wondered"], key: 2, explain: "“Have you ever wondered” = bạn đã bao giờ tự hỏi." },
              { n: 13, stem: "[[13]]", options: ["start", "cause", "let"], key: 2, explain: "“let the bees produce” = để ong sản xuất." },
              { n: 14, stem: "[[14]]", options: ["more", "many", "most"], key: 0, explain: "So sánh hơn với “than” → more honey." },
              { n: 15, stem: "[[15]]", options: ["although", "without", "instead"], key: 1, explain: "“without causing problems” = không gây vấn đề." }
            ]
          },
          {
            id: "r3",
            title: "Part 3 · Questions 16 – 20",
            instruction: "Choose A (True) or B (False) for each statement.",
            kind: "text-tf",
            passage:
              "Metal giraffe arrives at school!\n\nThe pupils of Grangetown High have been busy getting to know their newest and tallest classmate – a 7-metre-tall giraffe outside their school.\n\nThe giraffe is a huge metal sculpture made by a local artist. The school’s headmaster noticed the sculpture in the artist’s garden as he drove past one day, and thought it would be perfect for his school. ‘I knew everyone would love it,’ he said, ‘because our basketball team is known as the Grangetown Giraffes, and they wear giraffes on their shirts. So I asked them to write a letter to the artist, asking how much it would cost to buy the giraffe. He was very kind and got it ready to deliver in six weeks – all for nothing! He arranged for it to arrive one Sunday morning, so that the pupils would see it when they got to school on the Monday – at that stage they had no idea that we were getting it.’\n\nThe artist, Tom Bennett, was a university professor of chemistry before he retired in 2006 and took up metalwork a couple of years ago. But he had always been a keen artist. ‘I’ve always drawn pictures,’ he said. ‘I can even remember doing it on my first day at school – I drew a horse. I wanted it to be the best horse picture ever, but I don’t think I succeeded!’\n\nTom’s first project using metal was a bicycle for two that he and his wife could go cycling together. ‘It was the most uncomfortable bike ever created,’ admits Tom, ‘so I gave up making bicycles and went into sculpture instead.’",
            items: [
              { n: 16, stem: "The headmaster wrote to the artist to ask about buying the sculpture for the school.", options: ["True", "False"], key: 1, explain: "“I asked them to write a letter” → học sinh viết, không phải hiệu trưởng." },
              { n: 17, stem: "The school got the giraffe sculpture free of charge.", options: ["True", "False"], key: 0, explain: "“all for nothing” = miễn phí." },
              { n: 18, stem: "The schoolchildren were looking forward to the arrival of the giraffe.", options: ["True", "False"], key: 1, explain: "“they had no idea that we were getting it” → không biết, không mong đợi." },
              { n: 19, stem: "The artist, Tom Bennett, started making metal objects while he was working at a university.", options: ["True", "False"], key: 1, explain: "Ông nghỉ hưu 2006 rồi mới làm metalwork vài năm trước." },
              { n: 20, stem: "Tom thinks that he did an excellent drawing on his first day at school.", options: ["True", "False"], key: 1, explain: "“I don’t think I succeeded” → không cho là xuất sắc." }
            ]
          },
          {
            id: "r4",
            title: "Part 4 · Questions 21 – 25",
            instruction: "Read the text and choose the best answer (A, B, or C).",
            kind: "text-mcq",
            passage:
              "Cycling in the countryside\nBy Chris Jones, aged 14\n\nHave you ever been cycling? This spring my older brother and I left the busy city and spent a long weekend cycling in the countryside. Our average speed was only around 14 kph, but that didn’t matter. We hadn’t come to break any speed records, or to get fit and healthy. All we wanted was some fresh air and a break from schoolwork. My bike only once went more than 30 kph, and that was when I raced my brother down the only hill on our route.\n\nWe really enjoyed cycling along flat, traffic-free country paths. There was plenty of spring sunshine, but it was quite cold, especially in the mornings. We didn’t mind, though – and we soon warmed up as we rode along. Our only problem was when my brakes started making a terrible noise. But I didn’t mind as it gave us an excuse to visit a café while a helpful bike mechanic had a look at it.\n\nThat was one of the best things about our route: every few kilometres there was a village where we could find everything we needed. All the local people were really friendly, too. However, most places we stopped at served chips with all the meals, which soon got fairly boring.\n\nOne night we were woken at 4 a.m. by a group of rugby fans singing loudly in the hotel corridor. We were tired and bad-tempered when we set off the next morning and very nearly got lost, but soon felt more cheerful when the sun came out. That’s what I like about cycling – it’s simple and it’s fun. If you’re looking for a short break that’s active and cheap, then cycling is a great choice!",
            items: [
              { n: 21, stem: "What is Chris Johns doing in this text?", options: ["recommending cycling as a good type of holiday.", "describing the different places he saw while cycling.", "comparing cycling to other forms of exercise."], key: 0, explain: "Câu kết: “If you’re looking for a short break … cycling is a great choice!”." },
              { n: 22, stem: "What do we find out about Chris’s bike?", options: ["It wasn’t as good as his brother’s.", "It was too old to go fast.", "It needed attention at one point."], key: 2, explain: "Phanh kêu to, phải vào café để thợ xem → cần sửa." },
              { n: 23, stem: "Chris was pleased because", options: ["he and his brother had chosen a good route.", "he felt much healthier than before he began his trip.", "he met other people who were keen on cycling."], key: 0, explain: "“one of the best things about our route” → hài lòng vì lộ trình." },
              { n: 24, stem: "What did Chris dislike about his trip?", options: ["breaking down", "the food", "the weather"], key: 1, explain: "“most places … served chips … which soon got fairly boring” → đồ ăn." },
              { n: 25, stem: "Which postcard might Chris send to a friend?", options: ["Postcard A", "Postcard B", "Postcard C"], key: 2, image: "assets/images/papers/vnu2-q25.png", explain: "Postcard C: “pleased to be away from cars and lorries … despite some problems” khớp trải nghiệm của Chris." }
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
            prompt: "A staff of your company has been appointed the position of Marketing Director. Use the prompts given to write a paragraph about him on your company’s website.\n\nTHE APPOINTMENT OF MARKETING DIRECTOR\n• Name: Nguyen Thanh Nam\n• Position: Marketing manager\n• Years of work experience: 12\n• Achievement: Best executive of the year 2023; boosted the company’s sales highest in the last 3 years\n\nWrite at least 80 words.",
            minWords: 80,
            checklist: ["Nêu tên và chức vụ mới", "Nêu số năm kinh nghiệm", "Nêu 2 thành tích", "Có câu chúc mừng", "Đủ 80 từ"],
            sample: "We are delighted to announce the appointment of Nguyen Thanh Nam as our new Marketing Director. With over 12 years of invaluable experience in the field, Nam has consistently demonstrated exceptional leadership and strategic prowess. His remarkable achievements, including being awarded the Best Executive of the Year 2023 and significantly elevating our company’s sales to their highest levels in the last three years, speak volumes about his dedication and expertise. We are confident that Nam’s visionary leadership will continue to propel our marketing efforts to unprecedented success. Welcome to the team, Nam!"
          },
          {
            id: "w2",
            title: "Task 2 · 20 minutes (chọn 1 trong 2 đề)",
            prompt: "Choose ONE of the following tasks and write at least 100 words.\n\nTask 2.1: Write a paragraph about the advantages and disadvantages of fast food.\n\nOR\n\nTask 2.2: Write a paragraph about the reasons and solutions for youth crime, which is increasing rapidly in Vietnam.",
            minWords: 100,
            checklist: ["Mở đoạn nêu chủ đề", "2–3 ý chính kèm ví dụ", "Dùng từ nối", "Câu kết", "Đủ 100 từ"],
            sample: "Task 2.1 – The advantages and disadvantages of fast food\n\nFast food is popular because it is quick, cheap and easy to find. For busy students and workers, a burger or a sandwich can save time when they have no time to cook. However, fast food also has serious disadvantages. It often contains a lot of fat, salt and sugar, so eating it regularly can lead to obesity and heart problems. In addition, portions are sometimes large, which encourages people to eat too much. In my opinion, fast food is convenient occasionally, but we should not eat it every day. A balanced diet with home-cooked meals is healthier in the long run."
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
              "When is the best time to come to your hometown? Why?",
              "What do you like best in your hometown?",
              "Do you think your hometown is the best place to grow up? Why?",
              "Do you like playing sports?",
              "What sports are popular in your country?"
            ],
            sample: "The best time to visit my hometown is in autumn, because the weather is cool and there are many festivals. What I like best is the food and the friendly people. I think it is a good place to grow up because it is safe and everyone knows each other. I like playing badminton, and football is the most popular sport in my country."
          },
          {
            id: "s2",
            title: "Part 2 · Cue-based description (5 phút) – chọn 1 thẻ",
            cards: [
              {
                title: "Card 1",
                prompt: "Describe an electronic device you use often.",
                bullets: ["how long you have had it", "what you have used it for", "why you use it so often"],
                followups: ["Do you think it is important to use electronic devices in daily life?", "Are there any positive effects of using it?"],
                sample: "I’d like to talk about my smartphone. I have had it for about three years, and I use it every day for studying, messaging friends and taking photos. I use it so often because it is small and convenient: I can look up new words, check my timetable and contact my family wherever I am. Of course, I try not to spend too much time on social media."
              },
              {
                title: "Card 2",
                prompt: "Describe a journey you made in the past that you remember well.",
                bullets: ["what forms of transport you used and why", "who you travelled with", "why you remember the trip so well"],
                followups: ["How do you choose a destination?", "What do you need to prepare for an international trip?"],
                sample: "I remember a trip to Da Lat last year. My two best friends and I travelled by coach because it was cheaper than flying and we could enjoy the scenery. We visited a lake, a waterfall and a coffee farm. I remember it so well because it was our first trip together without our families, and we laughed a lot even when it rained."
              }
            ]
          }
        ]
      }
    }
  });

  VNU.define({
    id: "vnu-buy-3",
    title: "Đề VNU bản mua – Test 3",
    subtitle: "Reading 25 câu · 40 phút",
    level: 3,
    levelLabel: "Bậc 3 · B1",
    official: false,
    practice: true,
    source: "7 đề (1).pdf – Test 3 (tài liệu mua)",
    note: "Reading 25 câu + Writing/Speaking của Test 3; key Reading đã đối chiếu.",
    sections: {
      reading: {
        minutes: 40,
        instructions: "Read the texts and choose the best answer for each question.",
        parts: [
          {
            id: "r1",
            title: "Part 1 · Questions 1 – 7",
            instruction: "Choose the best meaning (A, B, or C) for each sign/notice.",
            kind: "sign",
            items: [
              { n: 1, sign: "Dan,\nDon’t forget to put your football shirt in the washing machine as soon as you get home from the match. Add soap powder and turn dial to number 3.\nMum", options: ["Remember to make sure his football shirt is clean in time for the match.", "Remember where he put the football shirt that he needs for the match.", "Remember to wash his football shirt after the match."], key: 2, explain: "“put … in the washing machine as soon as you get home from the match” → giặt sau trận." },
              { n: 2, sign: "From: Sarah    To: Janine\nJanine – my birthday meal’s booked for 6.30 Saturday at Luigi’s restaurant. I know there are things you can’t eat, so I’ve attached a menu. Tell me it’s ok.\nSarah", options: ["If Janine will be available to go to the restaurant.", "If the food at the restaurant will be alright for Janine.", "If Janine wants to see the restaurant menu before Saturday."], key: 1, explain: "Sarah gửi menu để hỏi món ăn có phù hợp với Janine không." },
              { n: 3, sign: "PARKSIDE POOL\nBEYOND THIS RED LINE\nTHE WATER IS VERY SHALLOW\nNO DIVING IN THIS AREA", options: ["Part of the pool is not deep enough for diving.", "Diving is forbidden in all areas of the pool.", "The far end of the pool is reserved for divers only."], key: 0, explain: "Nước nông ở khu vực này → không đủ sâu để lặn." },
              { n: 4, sign: "From: Miss Phelps    To: Class 9\nSorry. There are no theater tickets left. Anyone who ordered a ticket but not given me the money yet has until tomorrow to do so.", options: ["You can order your tickets for the trip tomorrow.", "Reserved tickets must be paid for by tomorrow.", "You should return unwanted tickets to Miss Phelps tomorrow."], key: 1, explain: "Ai đặt vé nhưng chưa trả tiền phải trả trước ngày mai." },
              { n: 5, sign: "Nick,\nYour swimming teacher called about this week’s lesson. It will be on Tuesday, not Thursday as it usually is. It’s still at 6 o’clock, but we have to leave earlier, by 5.30.\nDad", options: ["Nick’s lesson will be on Tuesdays from now on.", "The time of Nick’s lesson has changed.", "Nick’s lesson this week is at the same time on a different day."], key: 2, explain: "Vẫn 6 giờ, chỉ đổi sang thứ Ba tuần này." },
              { n: 6, sign: "HIGHLIFFE SCHOOL GALLERY\nTAKING PHOTOS OF THE ART DISPLAYED HERE IS NOT PERMITTED", options: ["You are not allowed to remove any of the pictures here.", "You are not allowed to display any of your photos here.", "You are not allowed to use your camera here."], key: 2, explain: "Không được chụp ảnh tác phẩm → không dùng máy ảnh." },
              { n: 7, sign: "After inserting CD, wait for computer to load it before clicking “start”", stem: "What should you do?", options: ["Insert CD, click on ‘start’ and then wait.", "Click on ‘start’, insert CD and then wait.", "Insert CD, wait and then click on ‘start’."], key: 2, explain: "Thứ tự: lắp CD → chờ máy tải → bấm start." }
            ]
          },
          {
            id: "r2",
            title: "Part 2 · Questions 8 – 15",
            instruction: "Choose the best answer (A, B, or C) to fill in each blank.",
            kind: "cloze",
            passage:
              "Birth of the Movies\n\nDid you know that cinema is more than 100 years old? Moving pictures were invented by the brothers Louis and Auguste Lumiere. The first showing of a moving picture or “movie” [[8]] place in a cinema in Paris on 28th December 1895. On that day, the Lumiere brothers showed movies [[9]] their newly-invented machine, called Cinematographe. The audience saw a funny film in [[10]] a gardener spilt a lot of water on [[11]] by accident. Everyone really loved it.\n\nCinema very [[12]] became popular all over the world. In 1907 the first film studios were built in a [[13]] of Los Angeles called Hollywood. By the 1920s, Hollywood had become the centre of the world film [[14]].\n\nTo begin with, the movies had no sounds. Words [[15]] on the screen from time to time to explain the story.",
            items: [
              { n: 8, stem: "[[8]]", options: ["found", "took", "went"], key: 1, explain: "“took place” = diễn ra." },
              { n: 9, stem: "[[9]]", options: ["using", "setting", "making"], key: 0, explain: "“using their newly-invented machine” = dùng máy mới phát minh." },
              { n: 10, stem: "[[10]]", options: ["where", "how", "which"], key: 2, explain: "Đại từ quan hệ cho “a funny film” → which." },
              { n: 11, stem: "[[11]]", options: ["yourself", "himself", "itself"], key: 1, explain: "Người làm vườn (gardener) → himself." },
              { n: 12, stem: "[[12]]", options: ["quickly", "early", "fast"], key: 0, explain: "“very quickly became popular” = nhanh chóng trở nên phổ biến." },
              { n: 13, stem: "[[13]]", options: ["location", "district", "site"], key: 1, explain: "“a district of Los Angeles called Hollywood” = một quận." },
              { n: 14, stem: "[[14]]", options: ["industry", "company", "trade"], key: 0, explain: "“the film industry” = ngành công nghiệp điện ảnh." },
              { n: 15, stem: "[[15]]", options: ["happened", "developed", "appeared"], key: 2, explain: "“Words appeared on the screen” = chữ hiện trên màn hình." }
            ]
          },
          {
            id: "r3",
            title: "Part 3 · Questions 16 – 20",
            instruction: "Choose A (True) or B (False) for each statement.",
            kind: "text-tf",
            passage:
              "CITISPORT IN NEWPORT\n\nWe at Citisport aim to improve sports training and facilities in Newport, giving you more opportunities to try both new and traditional sports. As well as running our own courses, Citisport can also provide sports advisers and qualified coaches for youth groups, schools and colleges in and around Newport.\n\nGolf\nWe are pleased to be able to offer lessons at Kingsway Golf Centre just outside Newport. These are run by experienced golf professionals, and are held on an all-weather practice area. The Centre also has Pay and Play golf facilities so you can continue to play and make progress after the lessons have finished. These facilities are available to all players, whether or not they are members of the Centre. The adult lessons are open to anyone aged 13 and over, and are suitable for all levels from beginners upwards. These take place on Wednesdays from 3.00 to 4.00 pm over a period of six weeks. Children’s lessons for 7–12 year olds are held from 2.00 to 3.00 pm on Saturdays during term time.\n\nTennis\nThe Citisport tennis courses provide an opportunity for local people to develop their skills on the brand new indoor tennis court at Newport Leisure Centre. All equipment can be provided, but please feel free to use your own racket if you prefer. Our Starter course is held on Mondays from 7.00 to 8.00 pm, and is for beginners of 12 years and over. Our Improver course, which takes place on Tuesdays from 8.00 to 9.00 pm, is for players with some experience.\n\nFootball for girls\nBy popular request, Citisport is holding another one-day, girls-only football course. This aims to give local girls, whether new or experienced players, the chance to learn essential skills and develop more advanced ones. One of Newport City Football Club’s players will come along to take part in a question and answer session during the day. The course fee of £30 includes morning and afternoon refreshments. Please bring a packed lunch. The course will take place on Saturday, 9th November from 9.00 to 5.00 pm, and is open to all girls aged 10–14 years living in the Newport area.",
            items: [
              { n: 16, stem: "Citisport can send their own instructors to schools in the area.", options: ["True", "False"], key: 0, explain: "“provide sports advisers and qualified coaches for … schools”." },
              { n: 17, stem: "The golf lessons can take place even in bad weather.", options: ["True", "False"], key: 0, explain: "“all-weather practice area”." },
              { n: 18, stem: "Teenagers can attend golf lessons on Wednesday afternoons.", options: ["True", "False"], key: 0, explain: "Lớp người lớn mở cho 13+ vào thứ Tư 3–4 giờ." },
              { n: 19, stem: "The football course is for girls of all level of abilities.", options: ["True", "False"], key: 0, explain: "“whether new or experienced players”." },
              { n: 20, stem: "A midday meal is included in the price of the girls’ football course.", options: ["True", "False"], key: 1, explain: "Chỉ có refreshments; phải mang packed lunch → bữa trưa không bao gồm." }
            ]
          },
          {
            id: "r4",
            title: "Part 4 · Questions 21 – 25",
            instruction: "Read the text and choose the best answer (A, B, or C).",
            kind: "text-mcq",
            passage:
              "Baking\nBy Sam Jervis, aged 12\n\nMy grandmother loves making bread and cakes, and is always surprised that the rest of my family never do any baking. So my parents decided they’d take me and my younger sister on a course, so that we could all find out how to make bread – and pizza, our favourite food! We booked our places, and set off for Oakton Farm in the countryside.\n\nIt was a very long drive, and when we arrived we went straight to bed. The next morning we got up early, fed the ducks on the lake, and looked at the bull in the next field. Then we met our teacher, Michael, who seemed quite strict, and the other parents and children, who were really friendly.\n\nThe cooking part was brilliant. Michael gave us long white coats to wear, which we all felt a bit silly in. Then we all made bread rolls, mixing flour and water with our hands. My sister kept complaining at first. Then even she started to enjoy it, and to concentrate on following the instructions. Dad made lots of mess, I got flour on the floor and in my hair, and Mum didn’t even get angry! I took ages to make my rolls, though.\n\nWe finally put our initials on the bottom of each roll, then made some pizzas and decorated them, which was fun. And we didn’t even have to do the washing-up! For something to do while the pizzas were cooking, we all went for a swim in the lake. It was fantastic. Then we went back inside and ate our pizzas. They were the best we’d ever tasted!",
            items: [
              { n: 21, stem: "What is Sam trying to do in the text?", options: ["explain how to bake cakes", "discuss the importance of knowing how to cook", "describe how he enjoyed a day with his family"], key: 2, explain: "Bài kể lại một ngày đi học làm bánh/pizza cùng gia đình." },
              { n: 22, stem: "Sam’s parents took the children to Oakton Farm because they wanted them to", options: ["learn a new skill.", "make something for their grandmother.", "spend time in the countryside."], key: 0, explain: "“so that we could all find out how to make bread – and pizza”." },
              { n: 23, stem: "What do we learn about Oakton Farm?", options: ["It had lots of animals living there.", "It was far from where they lived.", "It was just like Sam expected."], key: 1, explain: "“It was a very long drive” → xa." },
              { n: 24, stem: "What does Sam say about his cooking experience?", options: ["He was better at it than his sister.", "He liked wearing the clothes he was given.", "He could be untidy without getting into trouble."], key: 2, explain: "“Dad made lots of mess, I got flour on the floor and in my hair, and Mum didn’t even get angry!”." },
              { n: 25, stem: "Which postcard did Sam probably send?", options: ["Postcard A", "Postcard B", "Postcard C"], key: 1, image: "assets/images/papers/vnu3-q25.png", explain: "Postcard B: “We liked swimming in the lake – it helped to pass the time while we waited for our lovely pizzas to be ready” khớp bài đọc." }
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
            prompt: "Your friend has just booked the flight to your city to visit you. Use the prompts given to write a paragraph to her, expressing your pleasure to welcome her.\n\nFLIGHT INFORMATION\n• Name: Hoang Thanh Thanh\n• From: Da Nang → To: Hanoi\n• Departure: 9.30 a.m. June 6, 2023\n• Arrive: 10.40 a.m. June 6, 2023\n\nWrite at least 80 words.",
            minWords: 80,
            checklist: ["Có lời chào", "Nêu giờ đi/đến", "Bày tỏ vui mừng", "Hứa đón bạn", "Đủ 80 từ"],
            sample: "Dear Thanh,\n\nI am really happy to hear that you’ve booked your flight to Hanoi to visit me! Knowing that you’ll soon be here fills my heart with joy and excitement. I saw that your flight leaves Da Nang at 9:30 a.m. and arrives in Hanoi at 10:40 a.m. on June 6th, so I will be at the airport to meet you. I can’t wait to catch up, explore the city together, and create unforgettable memories during your stay. Safe travels, and I’ll be eagerly waiting to welcome you at the airport!\n\nWarm regards,\nLan"
          },
          {
            id: "w2",
            title: "Task 2 · 20 minutes (chọn 1 trong 2 đề)",
            prompt: "Choose ONE of the following tasks and write at least 100 words.\n\nTask 2.1: Write a paragraph about the advantages and disadvantages of living in big cities.\n\nOR\n\nTask 2.2: Some people like to travel with a companion. Others prefer to travel alone. Which do you prefer?",
            minWords: 100,
            checklist: ["Mở đoạn nêu chủ đề", "2–3 ý chính kèm ví dụ", "Dùng từ nối", "Câu kết", "Đủ 100 từ"],
            sample: "Task 2.1 – The advantages and disadvantages of living in big cities\n\nLiving in big cities has both advantages and disadvantages. On the one hand, cities offer more job opportunities, better schools and modern hospitals. People can also enjoy shopping, entertainment and public transport at any time. On the other hand, life in a big city is often expensive and noisy. Rents are high, traffic is heavy, and the air is polluted. In my opinion, big cities are good for work and study, but people should choose a quiet area and spend time outdoors to balance city life. With careful planning, the benefits can outweigh the drawbacks."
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
              "What does your best friend look like?",
              "How did you meet your best friend?",
              "What is the best quality of a good friend?",
              "Do you often eat healthy food?",
              "What do you usually eat at school or at work?"
            ],
            sample: "My best friend is tall and has short black hair. We met at primary school, when we sat next to each other. I think the best quality of a good friend is being honest and supportive. I try to eat healthy food every day, but I sometimes eat fast food at the weekend. At school I usually have rice, vegetables and some chicken for lunch."
          },
          {
            id: "s2",
            title: "Part 2 · Cue-based description (5 phút) – chọn 1 thẻ",
            cards: [
              {
                title: "Card 1",
                prompt: "Describe your first day at school.",
                bullets: ["where the school was", "how you went there", "what happened", "how you felt"],
                followups: ["Did you encounter any challenges on your first day?", "Did anything memorable happen that you still remember?"],
                sample: "I remember my first day at primary school. It was near my house, so my mother walked me there. I was very nervous and I cried when she left, but the teacher gave me a picture book and I calmed down. I met a boy called Minh, and we became friends. By the end of the day I felt happy and wanted to come back."
              },
              {
                title: "Card 2",
                prompt: "Describe a time when someone gave you something that you really wanted.",
                bullets: ["what it was", "when you received it", "who gave it to you", "why you wanted it"],
                followups: ["What is the meaning of giving gifts?", "How does giving a gift affect relationships?"],
                sample: "When I was ten, my parents gave me a bicycle for my birthday. I had wanted one for a long time because all my friends had bikes and I wanted to ride with them. It was a blue bike with a basket. I was so excited that I rode it around the park every day after school. I still remember that day because it made me feel trusted and independent."
              }
            ]
          }
        ]
      }
    }
  });

  VNU.define({
    id: "vnu-buy-4",
    title: "Đề VNU bản mua – Test 4",
    subtitle: "Reading 25 câu · 40 phút",
    level: 3,
    levelLabel: "Bậc 3 · B1",
    official: false,
    practice: true,
    source: "7 đề (1).pdf – Test 4 (tài liệu mua)",
    note: "Reading 25 câu + Writing/Speaking của Test 4; key Reading đã đối chiếu.",
    sections: {
      reading: {
        minutes: 40,
        instructions: "Read the texts and choose the best answer for each question.",
        parts: [
          {
            id: "r1",
            title: "Part 1 · Questions 1 – 7",
            instruction: "Choose the best meaning (A, B, or C) for each sign/notice.",
            kind: "sign",
            items: [
              { n: 1, sign: "NO BICYCLE\nAGAINST GLASS\nPLEASE", options: ["Do not leave your bicycle touching the window.", "Do not ride your bicycle in this area.", "Broken glass may damage your bicycle tires."], key: 0, explain: "“No bicycle against glass” → không để xe đạp tì vào cửa kính." },
              { n: 2, sign: "Francesco problem –\nMaria has borrowed my history textbook and she’s away. Could you lend me yours? Leave it with Ken when you see him. Thanks.\nNatalie", stem: "Whose textbook does Natalie want to borrow?", options: ["Ken’s", "Maria’s", "Francesco’s"], key: 2, explain: "Natalie nhắn cho Francesco để mượn sách của anh ấy (Ken chỉ là người nhận hộ)." },
              { n: 3, sign: "THIS CAR PARK IS LOCKED\nAFTER BUSINESS HOURS\nEACH DAY", options: ["Users must lock the car park after leaving.", "People can park here while they are at work.", "This car park is for employees only."], key: 1, explain: "Bãi đỗ khóa ngoài giờ làm việc → đỗ được trong giờ làm." },
              { n: 4, image: "assets/images/papers/vnu4-q4.png", options: ["The basketball team only wants to see experienced players.", "There aren’t enough team members available on Friday.", "The Barton college team will visit the gym later today."], key: 1, explain: "“PLAYERS WANTED … can YOU help the team?” → đội chưa đủ người cho trận thứ Sáu." },
              { n: 5, sign: "PARKING LOT\nFOR EMPLOYEES ONLY", options: ["The parking lot is for all people except employees.", "The parking lot is closed after business hours.", "The parking lot is for employees to use."], key: 2, explain: "“For employees only” → chỉ nhân viên được dùng." },
              { n: 6, sign: "JAZZ ON A SUMMER EVENING\nNO TICKETS LEFT FOR SUNDAY\nPERFORMANCE", options: ["All Sunday evening tickets are already sold.", "You must book tickets for Sunday in advance.", "A ticket is not necessary for Sunday evening."], key: 0, explain: "“No tickets left” → vé buổi tối Chủ nhật đã bán hết." },
              { n: 7, sign: "From: Giacomo    To: Charlotte\nWhat time does your flight arrive tomorrow? Can’t pick you up if it’s earlier than midday as I’m holding a meeting at our office. Sorry.", options: ["Giacomo will be able to see Charlotte early tomorrow morning.", "Charlotte needs to arrive in time for Giacomo’s meeting tomorrow.", "Giacomo can collect Charlotte from the airport tomorrow afternoon."], key: 2, explain: "Giacomo chỉ đón được nếu chuyến bay đến sau 12 giờ trưa → buổi chiều." }
            ]
          },
          {
            id: "r2",
            title: "Part 2 · Questions 8 – 15",
            instruction: "Choose the best answer (A, B, or C) to fill in each blank.",
            kind: "cloze",
            passage:
              "THE FIRST WOMAN SCIENTIST\n\nHypatia was born in Alexandria, in Egypt, in 370 A.D. For many centuries, she was [[8]] only woman scientist to have a place in the history books.\n\nHypatia’s father was director of Alexandria University, and he [[9]] sure his daughter had the best education available. This was unusual, as most women then had few [[10]] to study. After studying in Athens and Rome, Hypatia returned to Alexandria [[11]] she began teaching mathematics. She soon became famous [[12]] her knowledge of new ideas.\n\nWe have no copies of her books, but we know that she wrote several important mathematical works. Hypatia was also interested in technology and [[13]] several scientific tools to help with her work. At the time many rulers were afraid of science, and [[14]] connected with it was in danger. One day in March 415, Hypatia [[15]] attacked in the street and killed.",
            items: [
              { n: 8, stem: "[[8]]", options: ["one", "the", "a"], key: 1, explain: "“the only woman scientist” → mạo từ xác định với “only”." },
              { n: 9, stem: "[[9]]", options: ["could", "said", "made"], key: 2, explain: "“made sure” = đảm bảo." },
              { n: 10, stem: "[[10]]", options: ["customs", "opportunities", "teachers"], key: 1, explain: "“few opportunities to study” = ít cơ hội học." },
              { n: 11, stem: "[[11]]", options: ["where", "which", "how"], key: 0, explain: "“returned to Alexandria, where she began teaching” → where chỉ nơi chốn." },
              { n: 12, stem: "[[12]]", options: ["for", "by", "to"], key: 0, explain: "“famous for her knowledge” = nổi tiếng vì kiến thức." },
              { n: 13, stem: "[[13]]", options: ["did", "learnt", "invented"], key: 2, explain: "“invented several scientific tools” = phát minh dụng cụ." },
              { n: 14, stem: "[[14]]", options: ["nobody", "anyone", "something"], key: 1, explain: "“anyone connected with it was in danger” = bất kỳ ai liên quan." },
              { n: 15, stem: "[[15]]", options: ["was", "had", "is"], key: 0, explain: "Bị động quá khứ: “was attacked … and killed”." }
            ]
          },
          {
            id: "r3",
            title: "Part 3 · Questions 16 – 20",
            instruction: "Choose A (True) or B (False) for each statement.",
            kind: "text-tf",
            passage:
              "A visit to the Ocean Centre\nBy Rebecca Hardy, aged 13\n\nMy family and I went to the Ocean Centre in my home town recently. It was one of the most amazing places I’ve ever been. We don’t live near the sea, so I don’t get much chance to see living sea creatures for myself.\n\nInside the Centre you go on what they call an ocean journey. It takes you from the smallest stream, through rivers, and out into the deepest ocean. Along the way you meet fish and other creatures that live in these places. And there are thousands of them – some pretty and peaceful, and others frightening and deadly.\n\nOur guide told us that the Centre was originally set up to help look after the seas and protect the life within them. In fact, every entry ticket bought there helps the Centre to achieve this aim, so I felt my visit was in a good cause.\n\nBy chance, we arrived just at feeding time and watched staff give food to hundreds of fish. I wanted to do it too, but the staff wouldn’t let me. But I’d still really recommend being there at feeding time. You’ll see feeding times advertised at the ticket desk, or you can telephone in advance to find out when they are.\n\nThe most fascinating part of the visit for me was a new exhibition at the Centre that told the story of seahorses across the world. It has the biggest collection of these magical creatures in Europe, and almost as many as one in the USA. I found out about what they ate, and how a male seahorse managed to give birth to 1500 babies! And although our guide told us it was hard to see the young ones, we were lucky enough to catch sight of some in the tank!\n\nWe also went to one of the Centre’s talks about the underwater world. Ours was called ‘Sharks’, and the one on the following day was called ‘Creatures of the Deep’. There are talks on other topics given on different days, so it’s best to check which talk will take place on the day you go.",
            items: [
              { n: 16, stem: "Rebecca Hardy’s home is close to the coast.", options: ["True", "False"], key: 1, explain: "“We don’t live near the sea” → sai." },
              { n: 17, stem: "At the Ocean Centre you can see fish from both seas and rivers.", options: ["True", "False"], key: 0, explain: "Hành trình từ suối → sông → đại dương." },
              { n: 18, stem: "The admission fee for the Centre goes towards environmental projects.", options: ["True", "False"], key: 0, explain: "“every entry ticket … helps the Centre” bảo vệ biển." },
              { n: 19, stem: "Rebecca was allowed to feed the fish at the Centre.", options: ["True", "False"], key: 1, explain: "“the staff wouldn’t let me” → không được cho cá ăn." },
              { n: 20, stem: "Each day, the Centre holds lots of talks on different topics.", options: ["True", "False"], key: 1, explain: "Các buổi nói chuyện diễn ra vào những ngày khác nhau, không phải mỗi ngày đều nhiều chủ đề." }
            ]
          },
          {
            id: "r4",
            title: "Part 4 · Questions 21 – 25",
            instruction: "Read the text and choose the best answer (A, B, or C).",
            kind: "text-mcq",
            passage:
              "A month ago I had no idea that on a Saturday afternoon in November I’d be hanging 30 metres above the ground and enjoying it. Now I looked down at the river far below me, and realised why people love rock-climbing.\n\nMy friend Matt and I had arrived at the Activity Centre on Friday evening. The accommodation wasn’t wonderful, but we had everything we needed (beds, blankets, food), and we were pleased to be out of the city and in the fresh air.\n\nOn Saturday morning we met the other ten members of our group. Cameron had come along with two friends, Kevin and Simon, while sisters Carole and Lynn had come with Amanda. We had come from various places and none of us knew the area.\n\nWe knew we were going to spend the weekend outdoors, but none of us was sure exactly how. Half of us spent the morning caving while the others went rock-climbing and then we changed at lunchtime. Matt and I went to the caves first. Climbing out was harder than going in, but after a good deal of pushing, we were out at last – covered in mud but pleased and excited by what we’d done.",
            items: [
              { n: 21, stem: "What is the writer trying to do in the text?", options: ["advertise the Activity Centre", "say how she spent some free time", "describe some people she met"], key: 1, explain: "Bài kể lại trải nghiệm cuối tuần ở Activity Centre." },
              { n: 22, stem: "What can the reader learn from the text?", options: ["what sort of activities you can experience at the centre", "when to depend on other people at the centre", "how to apply for a position at the centre"], key: 0, explain: "Bài mô tả các hoạt động: caving, rock-climbing." },
              { n: 23, stem: "How do you think the writer might describe her weekend?", options: ["frightening", "interesting", "unpleasant"], key: 1, explain: "“pleased and excited by what we’d done” → thú vị." },
              { n: 24, stem: "What do we learn about the group?", options: ["Some of them had been there before", "They had already chosen their preferred activities", "Some of them already knew each other"], key: 2, explain: "Cameron đi cùng 2 bạn, chị em Carole và Lynn đi cùng Amanda → một số đã quen nhau." },
              { n: 25, stem: "Which advertisement below could describe the Activity Centre?", options: ["Advertisement A", "Advertisement B", "Advertisement C"], key: 1, image: "assets/images/papers/vnu4-q25.png", explain: "Quảng cáo B: “Work with a group – … outdoor activities that you didn’t realise you could do!” khớp trải nghiệm leo núi/thám hiểm bất ngờ của tác giả; A nói tự lên lịch, C nói phòng xa hoa — đều trái bài." }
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
            prompt: "You bought a dress yesterday from Kelly Fashion, but you were not satisfied with its colour. Use the prompts given to write a paragraph to the store manager, expressing your disappointment with the item and your wish to exchange it for another one.\n\nCOMMENT\n• Name: Hoang Thanh Thanh\n• Item: a blue long dress\n• Date of purchase: March 29th\n• Complaint: the colour of the dress is darker than it was shown in the catalogue\n• Desire: exchange the item for a black one\n\nWrite at least 80 words.",
            minWords: 80,
            checklist: ["Có lời chào", "Nêu món hàng và ngày mua", "Nêu lý do không hài lòng", "Đề nghị đổi màu đen", "Đủ 80 từ"],
            sample: "Dear Sir or Madam,\n\nI am writing to express my disappointment with a dress I bought from Kelly Fashion on March 29th. The item is a long blue dress, and I chose it from your catalogue because I liked the colour very much. However, when I received it, the colour was much darker than it appeared in the catalogue, so it does not match what I expected. I would therefore like to exchange it for a black one of the same size. I have kept the dress unworn and still have the receipt. I hope this can be arranged soon.\n\nYours faithfully,\nHoang Thanh Thanh"
          },
          {
            id: "w2",
            title: "Task 2 · 20 minutes (chọn 1 trong 2 đề)",
            prompt: "Choose ONE of the following tasks and write at least 100 words.\n\nTask 2.1: Smoking not only harms the smoker, but also those nearby. Therefore, smoking should be banned in public places. To what extent do you agree or disagree? Write a paragraph.\n\nOR\n\nTask 2.2: Nowadays, many people have access to computers on a wide basis and a large number of children play computer games. What are the negative and positive impacts of playing computer games, and what can be done to minimise the bad effects? Write a paragraph.",
            minWords: 100,
            checklist: ["Mở đoạn nêu quan điểm", "2–3 lý do kèm ví dụ", "Dùng từ nối", "Câu kết", "Đủ 100 từ"],
            sample: "Task 2.1 – Smoking should be banned in public places\n\nI strongly agree that smoking should be banned in public places. First, second-hand smoke is dangerous: people who do not smoke can still develop lung problems when they breathe it in cafés, buses or parks. Second, a ban protects children and elderly people, who are not able to avoid smoky areas easily. Third, smoke makes public spaces unpleasant and dirty because of the smell and cigarette ends. Some people argue that a ban limits personal freedom, but freedom should end when it harms others. In short, a public smoking ban is a fair and necessary measure to protect everyone’s health."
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
              "Do you like walking? When and where do you walk?",
              "Do you think walking is important?",
              "Do you think walking in the countryside is better than walking in the city?",
              "What kind of weather do you like?",
              "Does weather affect your mood or feeling?",
              "What do you usually do in hot or cold weather?"
            ],
            sample: "Yes, I like walking very much. I usually walk in the park near my house in the early morning, and sometimes I walk to work when the weather is nice. I think walking is important because it keeps us healthy and helps us relax. Walking in the countryside is better than in the city because the air is fresher and it is quieter. I like cool, sunny weather best, and rainy days make me feel a bit sleepy. In hot weather I stay indoors and drink a lot of water, while in cold weather I wear warm clothes and drink hot tea."
          },
          {
            id: "s2",
            title: "Part 2 · Cue-based description (5 phút) – chọn 1 thẻ",
            cards: [
              {
                title: "Card 1",
                prompt: "Describe a beautiful place you once visited.",
                bullets: ["when you went to this place", "where it was", "who you went with", "why you liked it so much"],
                followups: ["Do you think flying is an effective way of travelling?", "What do you need to prepare before a trip?"],
                sample: "I’d like to talk about a beautiful place I visited two years ago: Da Lat. It is a small city in the highlands of Vietnam, famous for its flowers, lakes and cool weather. I went there with my two best friends during our summer holiday. We travelled by coach because it was cheaper than flying. What I liked most was the peaceful atmosphere: we walked around Xuan Huong Lake, visited a coffee farm and took a lot of photos. The food was delicious and the people were very friendly. I still remember the fresh air and the quiet mornings, so I would love to go back one day."
              },
              {
                title: "Card 2",
                prompt: "Describe a person you are very close to.",
                bullets: ["who this person is", "when you met him/her", "where you met him/her", "what made you like him/her so much"],
                followups: ["Is it important to keep contact with our friends?", "Who is the first person you think of whenever you get into trouble?"],
                sample: "The person I am closest to is my best friend, Minh. We met at primary school when we were about eight years old, and we sat next to each other in class. What made me like him so much is that he is honest, kind and always ready to help. When I have a problem, he listens carefully and gives me useful advice. We share the same hobbies, such as playing football and watching films, so we never run out of things to talk about. I think keeping in contact with friends is very important, and Minh is the first person I think of when I am in trouble."
              }
            ]
          }
        ]
      }
    }
  });

  VNU.define({
    id: "vnu-buy-5",
    title: "Đề VNU bản mua – Test 5",
    subtitle: "Reading 25 câu · 40 phút",
    level: 3,
    levelLabel: "Bậc 3 · B1",
    official: false,
    practice: true,
    source: "7 đề (1).pdf – Test 5 (tài liệu mua)",
    note: "Reading 25 câu + Writing/Speaking của Test 5; key Reading đã đối chiếu.",
    sections: {
      reading: {
        minutes: 40,
        instructions: "Read the texts and choose the best answer for each question.",
        parts: [
          {
            id: "r1",
            title: "Part 1 · Questions 1 – 7",
            instruction: "Choose the best meaning (A, B, or C) for each sign/notice.",
            kind: "sign",
            items: [
              { n: 1, sign: "LUGGAGE CANNOT BE\nREMOVED WITHOUT A RECEIPT", options: ["You must show a receipt if you want to remove luggage.", "When you remove your luggage you are given a receipt.", "You can give your luggage here without change."], key: 0, explain: "“Without a receipt” → phải có biên lai mới lấy được hành lý." },
              { n: 2, sign: "Anna,\nJeff rang: suggests taking a blanket (cold there!). No need to bring program now. He’ll meet you at the festival entrance with your ticket.", stem: "For the festival, Anna should bring", options: ["her ticket", "a blanket", "the program"], key: 1, explain: "Jeff dặn mang chăn; vé Jeff sẽ đưa, chương trình không cần mang." },
              { n: 3, sign: "Will the last person to leave please\nswitch off the lights", options: ["Don’t turn the lights on until it’s necessary.", "Switch the lights on when you’re in the room.", "Don’t leave the lights on if the room is empty."], key: 2, explain: "Người cuối cùng rời đi tắt đèn → phòng trống thì không để đèn sáng." },
              { n: 4, sign: "Has anyone seen my gold chain?\nI took it off before athletics. It’s a present from my boyfriend – he mustn’t find out it’s lost.\nSally", options: ["Sally has given a chain to someone as a present.", "Sally’s boyfriend knows about the missing chain.", "Sally lost her chain when she got changed for sport."], key: 2, explain: "“took it off before athletics” → mất khi thay đồ để chơi thể thao." },
              { n: 5, sign: "Assistants needed\nBecause of new opening hours – apply\ninside", stem: "This shop", options: ["has just opened and jobs are available.", "is opening for longer and needs extra staff.", "will open late because of job interviews."], key: 1, explain: "“new opening hours” + “assistants needed” → mở lâu hơn và cần thêm nhân viên." },
              { n: 6, sign: "TAKING PICTURES\nARE NOT ALLOWED AT OXFORD\nCINEMA", options: ["You cannot take pictures at Oxford cinema.", "You could take pictures at Oxford cinema.", "You cannot bring your mobile phone with you."], key: 0, explain: "“Taking pictures are not allowed” → không được chụp ảnh." },
              { n: 7, sign: "ITEMS COULD BE EXCHANGED OR\nRETURNED WITHIN 10 DAYS SINCE\nTHE DATE OF PURCHASE", options: ["Customers can be refunded with the items they are not satisfied with.", "Customers can change or return their items within 10 days since the day they bought it.", "Customers cannot return any items in 10 days."], key: 1, explain: "“exchanged or returned within 10 days since the date of purchase” → đổi/trả trong 10 ngày." }
            ]
          },
          {
            id: "r2",
            title: "Part 2 · Questions 8 – 15",
            instruction: "Choose the best answer (A, B, or C) to fill in each blank.",
            kind: "cloze",
            passage:
              "Samuel Pepys\n\nThe most famous diary in English was written by Samuel Pepys. It gives a detailed and interesting [[8]] of everyday life in England [[9]] 1660 and 1669. Pepys writes about important news stories of the time, like disease, an enemy navy [[10]] up the River Thames and the Great Fire of London.\n\nHe also writes about himself, even about his faults. He often slept during church or [[11]] at the pretty girls. He describes his home life – a [[12]] with his wife and how they became friends again, his worry about her illness. As well as books, he liked music, the theatre, card [[13]] and parties with good food and plenty of fun. Pepys was a busy man who had many important [[14]] – he was a member of Parliament and President of the Royal Society. He is also [[15]] for his work for the British Navy.",
            items: [
              { n: 8, stem: "[[8]]", options: ["description", "notice", "story"], key: 0, explain: "“a detailed and interesting description of everyday life” = mô tả." },
              { n: 9, stem: "[[9]]", options: ["from", "to", "between"], key: 2, explain: "“between 1660 and 1669” = trong khoảng từ … đến." },
              { n: 10, stem: "[[10]]", options: ["running", "sailing", "flying"], key: 1, explain: "“a navy sailing up the River Thames” = hạm đội đi ngược sông Thames." },
              { n: 11, stem: "[[11]]", options: ["looked", "thought", "talked"], key: 0, explain: "“looked at the pretty girls” = nhìn các cô gái xinh." },
              { n: 12, stem: "[[12]]", options: ["conversation", "discussion", "quarrel"], key: 2, explain: "“a quarrel with his wife and how they became friends again” → cãi nhau rồi làm lành." },
              { n: 13, stem: "[[13]]", options: ["battles", "games", "matches"], key: 1, explain: "“card games” = trò chơi bài." },
              { n: 14, stem: "[[14]]", options: ["hobbies", "studies", "jobs"], key: 2, explain: "MP và President là công việc → “important jobs”." },
              { n: 15, stem: "[[15]]", options: ["reviewed", "remembered", "reminded"], key: 1, explain: "“remembered for his work” = được nhớ đến vì công lao." }
            ]
          },
          {
            id: "r3",
            title: "Part 3 · Questions 16 – 20",
            instruction: "Choose A (True) or B (False) for each statement.",
            kind: "text-tf",
            passage:
              "Norwich\n\nNorwich, the capital of the part of Britain known as East Anglia, has existed as a place to live for more than 2000 years. It began as a small village beside the River Wensum. At the time of the Norman invasion in 1066 it had grown to become one of the largest towns in England.\n\nWith two cathedrals and a mosque, Norwich has long been a popular centre for various religions. The first cathedral was built in 1095 and has recently celebrated its 900th anniversary, while Norwich itself had a year of celebration in 1994 to mark the 800th anniversary of the city receiving a Royal Charter. This allowed it to be called a city and to govern itself independently.\n\nToday, in comparison with places like London or Manchester, Norwich is quite small, with a population of around 150,000, but in the 16th century Norwich was the second city of England. It continued to grow for the next 300 years and got richer and richer, becoming famous for having as many churches as there are weeks in the year and as many pubs as there are days in the year.\n\nNowadays, there are far fewer churches and pubs, but in 1964 the University of East Anglia was built in Norwich. With its fast-growing student population and its success as a modern commercial centre (Norwich is the biggest centre for insurance services outside London), the city now has a wide choice of entertainment: theatres, cinemas, nightclubs, busy cafés, excellent restaurants and a number of arts and leisure centres. There is also a football team, whose colours are green and yellow. The team is known as ‘The Canaries’, though nobody can be sure why.",
            items: [
              { n: 16, stem: "People have lived by the River Wensum for at least 2000 years.", options: ["True", "False"], key: 0, explain: "“existed as a place to live for more than 2000 years … beside the River Wensum”." },
              { n: 17, stem: "Norwich has been a city since its first cathedral was built.", options: ["True", "False"], key: 1, explain: "Nhà thờ đầu tiên xây 1095, nhưng quyền “city” đến từ Royal Charter khoảng 1194." },
              { n: 18, stem: "Norwich has always been one of the smallest English cities.", options: ["True", "False"], key: 1, explain: "Thế kỷ 16 Norwich là thành phố thứ hai của Anh → không phải luôn nhỏ nhất." },
              { n: 19, stem: "The number of students in Norwich is increasing.", options: ["True", "False"], key: 0, explain: "“fast-growing student population” → số sinh viên tăng." },
              { n: 20, stem: "The Norwich City football team is called “The Canaries” because of the colors the players wear.", options: ["True", "False"], key: 1, explain: "“though nobody can be sure why” → không chắc vì màu áo." }
            ]
          },
          {
            id: "r4",
            title: "Part 4 · Questions 21 – 25",
            instruction: "Read the text and choose the best answer (A, B, or C).",
            kind: "text-mcq",
            passage:
              "Winter Driving\n\nWinter is dangerous because it’s so difficult to know what is going to happen and accidents take place so easily. Fog can be waiting to meet you over the top of a hill. Ice might be hiding beneath the melting snow, waiting to send you off the road. The car coming towards you may suddenly slide across the road.\n\nRule Number One for driving on icy roads is to drive smoothly. Uneven movements can make a car suddenly very difficult to control. So every time you either turn the wheel, touch the brakes or increase your speed, you must be as gentle and slow as possible. Imagine you are driving with a full cup of hot coffee on the seat next to you. Drive so that you wouldn’t spill it.\n\nRule Number Two is to pay attention to what might happen. The more ice there is, the further down the road you have to look. Test how long it takes to stop by gently braking. Remember that you may be driving more quickly than you think. In general, allow double your normal stopping distance when the road is wet, three times this distance on snow, and even more on ice. Try to stay in control of your car at all times and you will avoid trouble.",
            items: [
              { n: 21, stem: "What is the writer trying to do in the text?", options: ["complain about bad winter driving", "give information about winter weather", "advise people about safe driving in winter"], key: 2, explain: "Bài đưa ra hai “Rule” để lái xe an toàn mùa đông." },
              { n: 22, stem: "Why would somebody read the text?", options: ["to learn about better driving", "to find out about the weather", "to decide when to travel"], key: 0, explain: "Mục đích là học cách lái xe tốt/an toàn hơn." },
              { n: 23, stem: "What does the writer think?", options: ["People should avoid driving in the snow", "People may face some problems in winter", "People drive too fast in winter"], key: 1, explain: "Tác giả nói mùa đông nguy hiểm, có thể gặp sương mù/băng tuyết → có vấn đề." },
              { n: 24, stem: "Why does the writer talk about a cup of coffee?", options: ["to explain the importance of smooth movements", "to show how it can be spilled", "because he wants drivers to be more relaxed"], key: 0, explain: "Ví dụ ly cà phê để minh hoạ lái êm, không giật." },
              { n: 25, stem: "Which sign below is most relevant to the text?", options: ["Sign A", "Sign B", "Sign C"], key: 0, image: "assets/images/papers/vnu5-q25.png", explain: "Bài tập trung vào đường đóng băng (“icy roads”) → biển A “Drive carefully – ice on road ahead” sát nhất; B chỉ nói sương mù, C nói sửa đường (không có trong bài)." }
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
            prompt: "You bought a new television from a big electronics store, but its screen was defective. Use the prompts given to write a paragraph to the store, expressing your disappointment with the item and your wish to be refunded.\n\nCOMMENT\n• Name: Hoang Thanh Thanh\n• Item: a flat-screen TV, model S124\n• Date of purchase: May 26th\n• Complaint: the TV’s screen was darker at the right corner\n• Desire: refund the money\n\nWrite at least 80 words.",
            minWords: 80,
            checklist: ["Có lời chào", "Nêu mẫu TV và ngày mua", "Mô tả lỗi màn hình", "Đề nghị hoàn tiền", "Đủ 80 từ"],
            sample: "Dear Sir or Madam,\n\nI am writing to complain about a flat-screen television, model S124, which I bought from your store on May 26th. Unfortunately, when I set it up at home, I noticed that the screen was darker at the right corner. This problem is visible on every channel and makes the picture very difficult to watch. As the item is faulty, I would like to return it and receive a full refund of the money I paid. I still have the receipt and the original box. I would be grateful if you could deal with this matter as soon as possible.\n\nYours faithfully,\nHoang Thanh Thanh"
          },
          {
            id: "w2",
            title: "Task 2 · 20 minutes (chọn 1 trong 2 đề)",
            prompt: "Choose ONE of the following tasks and write at least 100 words.\n\nTask 2.1: Organised tours to remote communities and other countries are increasingly popular. Is it a positive or negative development for local people and the local environment? Write a paragraph.\n\nOR\n\nTask 2.2: What are the advantages and disadvantages of homeschooling? Write a paragraph.",
            minWords: 100,
            checklist: ["Mở đoạn nêu chủ đề", "2–3 ý chính kèm ví dụ", "Dùng từ nối", "Câu kết", "Đủ 100 từ"],
            sample: "Task 2.1 – Organised tours to remote communities\n\nOrganised tours to remote communities can bring both benefits and problems. On the positive side, they create income and jobs for local people, and they can encourage the protection of traditional crafts and landscapes. Visitors also learn about other cultures, which can build understanding between countries. However, mass tourism can damage the local environment through litter, noise and new roads, and it may push up prices for residents. In my opinion, this development is positive only if it is carefully managed: groups should be small, respect local customs, and pay money directly to the community. Without such rules, the harm may be greater than the benefit."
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
              "What games did you enjoy playing when you were a child?",
              "Who did you play with?",
              "Did you need any skills to play this game?",
              "Where do you like to shop for clothes?",
              "How would you describe your fashion style?",
              "If you had unlimited money, what fashion brand would you wear?"
            ],
            sample: "When I was a child, I loved playing hide-and-seek with my cousins in the neighbourhood. I usually played with my sister and the children next door. The game did not need much skill, but you had to be quick and quiet. For clothes, I like shopping at small local shops because the prices are reasonable. My style is simple and comfortable: jeans, T-shirts and trainers. If I had unlimited money, I would probably wear a well-known brand such as Nike, but I think comfort matters more than the label."
          },
          {
            id: "s2",
            title: "Part 2 · Cue-based description (5 phút) – chọn 1 thẻ",
            cards: [
              {
                title: "Card 1",
                prompt: "Describe your favorite sport.",
                bullets: ["what it is", "when you play it", "why you like it so much"],
                followups: ["What are the benefits of playing sports?", "Why do some people enjoy participating in sports more than others?"],
                sample: "My favourite sport is badminton. I usually play it with my friends at the weekend, either in the school gym or at a local sports centre. We play for about an hour, and it is a good way to relax after a busy week. I like badminton because it is fast and exciting, but it is not too expensive: you only need a racket and a shuttlecock. It also keeps me fit and helps me improve my reaction time. Playing with friends makes it more fun, and we always laugh a lot even when we lose."
              },
              {
                title: "Card 2",
                prompt: "Describe a time when you were ill.",
                bullets: ["when this was", "how long it lasted", "how it affected your life at that time"],
                followups: ["Do women pay more attention to their health than men?", "What do people need to do to keep fit?"],
                sample: "I remember a time two years ago when I had a bad cold and a high fever. It started on a Monday and lasted for about a week. I could not go to school, so I missed several lessons and had to study at home. I felt very tired and could not eat much, and my mother looked after me and made me hot soup. It affected my life a lot because I could not meet my friends or play sports. After that, I started to sleep more and eat more fruit to stay healthy."
              }
            ]
          }
        ]
      }
    }
  });

  VNU.define({
    id: "vnu-buy-6",
    title: "Đề VNU bản mua – Test 6",
    subtitle: "Reading 25 câu · 40 phút",
    level: 3,
    levelLabel: "Bậc 3 · B1",
    official: false,
    practice: true,
    source: "7 đề (1).pdf – Test 6 (tài liệu mua)",
    note: "Reading 25 câu + Writing/Speaking của Test 6; key Reading đã đối chiếu.",
    sections: {
      reading: {
        minutes: 40,
        instructions: "Read the texts and choose the best answer for each question.",
        parts: [
          {
            id: "r1",
            title: "Part 1 · Questions 1 – 7",
            instruction: "Choose the best meaning (A, B, or C) for each sign/notice.",
            kind: "sign",
            items: [
              { n: 1, sign: "From: College Secretary    To: All students\nMonday 6 May\nCan I remind you that all essays are due this Friday? No late work will be accepted unless accompanied by a doctor’s letter.", options: ["The college secretary will post students’ essays on Friday.", "Students may hand in their essays after Friday if they can prove their illness.", "Unless your essay is due by Friday, you do not need to reply."], key: 1, explain: "“No late work … unless accompanied by a doctor’s letter” → nộp muộn nếu có giấy chứng bệnh." },
              { n: 2, sign: "TAKE ONE TABLET THREE TIMES AFTER\nMEALS, FINISH THE PRESCRIPTION.", options: ["Take this tablet regularly until the bottle is empty.", "Take one tablet every day until they are finished.", "Take three tablets after meals until you feel better."], key: 0, explain: "“Finish the prescription” → uống hết thuốc; “one tablet three times after meals” → uống đều đặn." },
              { n: 3, sign: "Ben,\nWhy not bring your new game round tonight – we can use my brother’s PC. I’m playing football till 7.00, so any time after that.\nKim", stem: "Kim suggests", options: ["meeting at the football match.", "going to Ben’s house later.", "playing on his brother’s computer."], key: 2, explain: "“we can use my brother’s PC” → chơi game trên máy tính của anh Kim." },
              { n: 4, sign: "FREE SOFA!\n(Owner moving back to New Zealand)\nMust have transport – collect from John any evening this week. Phone 452611 to arrange a suitable time.", options: ["John can deliver the sofa if the time is convenient.", "Anyone wanting this sofa must pick it up this week.", "Call John this advice on how he can transport his sofa."], key: 1, explain: "“Must have transport – collect … this week” → người nhận phải tự đến lấy trong tuần." },
              { n: 5, sign: "BOAT HIRE\nINSURANCE INCLUDED\nFUEL EXTRA\nNO HIDDEN CHARGES", stem: "The hire charge covers all the costs", options: ["including fuel and insurance.", "except insurance.", "apart from fuel."], key: 2, explain: "Insurance included nhưng fuel extra → giá thuê bao gồm mọi thứ trừ xăng." },
              { n: 6, sign: "PARKING IN THIS SPACE FOR DOCTOR\nON DUTY ONLY", options: ["Tell the doctor if you need to park here.", "Only the doctor working today can park here.", "Park in this space only in an emergency."], key: 1, explain: "“doctor on duty only” → chỉ bác sĩ đang trực hôm nay." },
              { n: 7, image: "assets/images/papers/vnu6-q7.png", options: ["Heidi will start her new job in September.", "Ruth wants Heidi to help her find employment.", "Ruth has offered to talk to Heidi’s boss about her."], key: 1, explain: "“Do you think they’d take me as well? … Could you tell them about me?” → Ruth nhờ Heidi giúp xin việc." }
            ]
          },
          {
            id: "r2",
            title: "Part 2 · Questions 8 – 15",
            instruction: "Choose the best answer (A, B, or C) to fill in each blank.",
            kind: "cloze",
            passage:
              "THE ROCKIES\n\nThe Rocky Mountains run almost the length of North America. They start in the North-west, but lie only a [[8]] miles from the centre in more southern areas. Although the Rockies are smaller [[9]] the Alps, they are no less wonderful.\n\nThere are many roads across the Rockies, [[10]] the best way to see them is to travel by train. You start from Vancouver, [[11]] most attractive of Canada’s big cities. Standing with its feet in the water and its head in the mountains, this city [[12]] its residents to ski on slopes just 15 minutes by car from the city [[13]].\n\nThirty passenger trains a day used to set off from Vancouver on the cross-continent railway. Now there are just three a week, but the ride is still a great adventure. You sleep on board, [[14]] is fun, but travel through some of the best [[15]] at night.",
            items: [
              { n: 8, stem: "[[8]]", options: ["many", "lot", "few"], key: 2, explain: "“only a few miles” = chỉ vài dặm." },
              { n: 9, stem: "[[9]]", options: ["than", "from", "to"], key: 0, explain: "So sánh hơn “smaller than”." },
              { n: 10, stem: "[[10]]", options: ["but", "because", "unless"], key: 0, explain: "Tương phản: nhiều đường nhưng cách tốt nhất là tàu → but." },
              { n: 11, stem: "[[11]]", options: ["a", "one", "the"], key: 2, explain: "So sánh nhất “the most attractive” → the." },
              { n: 12, stem: "[[12]]", options: ["lets", "allows", "offers"], key: 1, explain: "“allows its residents to ski” = cho phép cư dân trượt tuyết." },
              { n: 13, stem: "[[13]]", options: ["centre", "circle", "middle"], key: 0, explain: "“the city centre” = trung tâm thành phố." },
              { n: 14, stem: "[[14]]", options: ["when", "which", "who"], key: 1, explain: "Đại từ quan hệ cho cả mệnh đề “You sleep on board” → which." },
              { n: 15, stem: "[[15]]", options: ["scenery", "view", "beauty"], key: 0, explain: "“the best scenery” = phong cảnh đẹp nhất." }
            ]
          },
          {
            id: "r3",
            title: "Part 3 · Questions 16 – 20",
            instruction: "Choose A (True) or B (False) for each statement.",
            kind: "text-tf",
            passage:
              "NENE VALLEY RAILWAY\n\nAbout the Railway\nThe twelve kilometre-long Nene Valley Railway passes through the lovely Nene Park, from an Eastern terminus at Peterborough to the Railway’s headquarters at Wansford (next to the A1 main road). A two-kilometre extension of the Railway takes passengers through Wansford Tunnel to the quiet beauty of Yarwell, the present Western end of the line.\n\nFares: adult £10.00, child £5.00, Family Fare (up to 2 adults and 3 children) £25.00. Special prices may apply on public holidays.\n\nNene Park\nWith golf courses and a large Caravan Club site, why not make it a complete day out for the family by visiting Nene Park? There are thousands of hectares of public parkland with boating lakes, picnic areas and a nature reserve, as well as a miniature railway.\n\nWansford\nWansford Station is the home of a unique collection of historic trains from many parts of Europe. This includes such famous types as the elegant De Glehn Compound locomotive from France, and the German Class 52 Kriegslok (the largest working steam engine in Britain) as well as ‘92 Squadron’ and ‘Mayflower’ which were built in Britain. You can see these engines all year round whether or not the Nene Valley Railway is running.\n\nThe buffet, bar and souvenir shop, however, are only open on days when the train is running. A site entrance fee of £2.00 for adults and £1.00 for children is charged at Wansford.\n\nA Famous Railway\nNene Valley Railway is a favourite with film makers, due in particular to its ability to take on the appearance of a railway in any part of Europe. Octopussy, in the series of James Bond movies, is a good example of what can be done. Come and see where it was filmed.\n\nServices for Schools\nThe Railway runs special timetable services from May to July to allow school groups to visit the railway and for teachers to set projects. The work can be done while pupils are here or in the classroom. A special educational pack is available, price £1.50 plus postage. At other times of the year, school parties can hire the train (‘Teddy Bear’) with up to 3 carriages to travel along the Railway on non-service days. One month’s prior booking is requested. There are special low fares for groups of 60 or more pupils. Telephone 01780 784444 for further information.",
            items: [
              { n: 16, stem: "Nene Valley Railway carries goods between distant cities.", options: ["True", "False"], key: 1, explain: "Đây là tuyến đường sắt di sản chở khách trong công viên, không chở hàng giữa các thành phố xa." },
              { n: 17, stem: "One adult and three children can buy a Family Fare.", options: ["True", "False"], key: 0, explain: "“Family Fare (up to 2 adults and 3 children)” → 1 người lớn + 3 trẻ em vẫn trong giới hạn." },
              { n: 18, stem: "The biggest steam engine at Wansford is French.", options: ["True", "False"], key: 1, explain: "Máy hơi lớn nhất là German Class 52 Kriegslok, không phải French De Glehn." },
              { n: 19, stem: "You can see the German engine only at certain times of the year.", options: ["True", "False"], key: 1, explain: "“You can see these engines all year round” → xem được cả năm." },
              { n: 20, stem: "The Railway has appeared in at least one film.", options: ["True", "False"], key: 0, explain: "“Octopussy, in the series of James Bond movies … see where it was filmed”." }
            ]
          },
          {
            id: "r4",
            title: "Part 4 · Questions 21 – 25",
            instruction: "Read the text and choose the best answer (A, B, or C).",
            kind: "text-mcq",
            passage:
              "Some people have complained about this year’s collection, New Writing 3, although I cannot understand why. Surely 500 pages of original writing of this quality, for £6.99, is pretty amazing?\n\nFiction – both parts of novels and complete short stories – makes up most of the book. There are some enjoyable pieces by famous writers, such as Candia McWilliam and Rose Tremain. It’s a strange fact that the less well-known people seem to have written mainly about food. Take my advice about Jane Harris’s Those Nails – this piece should definitely not be read just after meals. It contains some very unpleasant scenes which could turn your stomach!\n\nThere is fine work from nineteen poets, including R. S. Thomas and John Burnside. There are pieces from novels-in-progress by Jim Crace and Jane Rogers. Finally, there is a little non-fiction, which includes a very funny article by Alan Rusbridger on certain newspapers, and an extraordinary piece about herself from Ursula Owen. This is an exceptional collection and I for one can’t wait to see what next year’s choice will include.",
            items: [
              { n: 21, stem: "What is the writer trying to do in the text?", options: ["give her opinions about a new book.", "give some information about new writers.", "give some advice to writers."], key: 0, explain: "Bài là đánh giá/nêu ý kiến về tuyển tập New Writing 3." },
              { n: 22, stem: "Why would somebody read the text?", options: ["to find out more details about something.", "to learn what next year’s collection will contain.", "to find out about Alan Rusbridger’s new novel."], key: 0, explain: "Người đọc tìm hiểu chi tiết về cuốn sách qua bài review." },
              { n: 23, stem: "What does the writer think of New Writing 3?", options: ["It’s too long.", "It’s very amusing.", "It’s very good."], key: 2, explain: "“pretty amazing”, “an exceptional collection” → rất hay." },
              { n: 24, stem: "How might you feel after reading Jane Harris’s piece?", options: ["hungry", "sick", "unhappy"], key: 1, explain: "“unpleasant scenes which could turn your stomach” → buồn nôn." },
              { n: 25, stem: "Which of the following describes New Writing 3?", options: ["Advertisement A", "Advertisement B", "Advertisement C"], key: 1, image: "assets/images/papers/vnu6-q25.png", explain: "B: “the best of new writing for only £6.99” khớp mô tả chung; A nói “two novels” không đúng, C gán thơ cho Tremain/Harris (hai người viết truyện)." }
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
            prompt: "You read an article about your favorite music star. Use the prompts given to write a paragraph, posting on your blog.\n\nMUSIC STAR\n• Name: Jennie C\n• Occupation: singer\n• Type of music: pop music\n• Achievement:\n  + Best singer of the year in 5 years consecutively\n  + Her notable songs include: “Love Song”, “Smiling”, “Sunshine”\n  + The most favorite singer in Europe in 2023\n\nWrite at least 80 words.",
            minWords: 80,
            checklist: ["Giới thiệu ca sĩ", "Nêu nghề và thể loại nhạc", "Nêu 2–3 thành tích", "Nêu cảm nhận cá nhân", "Đủ 80 từ"],
            sample: "Hi everyone! Today I want to share my thoughts about my favourite music star, Jennie C. She is a pop singer, and I have been a fan of hers for many years. What impresses me most is her talent: she was named Best Singer of the Year five years in a row, and in 2023 she was named the most popular singer in Europe. Her notable songs include “Love Song”, “Smiling” and “Sunshine”, and I listen to them almost every day. Her music makes me feel happy and relaxed. I really hope she will release a new album soon and come to Vietnam for a concert. Who is your favourite singer? Let me know in the comments!"
          },
          {
            id: "w2",
            title: "Task 2 · 20 minutes (chọn 1 trong 2 đề)",
            prompt: "Choose ONE of the following tasks and write at least 100 words.\n\nTask 2.1: Write a paragraph about social media and its impact on society.\n\nOR\n\nTask 2.2: Write a paragraph about climate change and individual responsibility.",
            minWords: 100,
            checklist: ["Mở đoạn nêu chủ đề", "2–3 ý chính kèm ví dụ", "Dùng từ nối", "Câu kết", "Đủ 100 từ"],
            sample: "Task 2.1 – Social media and its impact on society\n\nSocial media has changed the way people communicate, and its impact is both positive and negative. On the positive side, it helps us stay in touch with friends and family, share news quickly and learn about the world. Many small businesses also use it to reach customers. However, social media can spread fake news and harmful content, and young people may spend too many hours online instead of studying or sleeping. It can also make people compare themselves with others and feel unhappy. In my opinion, social media is useful if we use it wisely: we should check information before sharing it and limit our screen time every day."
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
              "What was the most recent movie you watched?",
              "Do you prefer watching films in the theatre or at home? Why?",
              "What genres of movies and TV do you enjoy most?",
              "What do you enjoy doing in your free time?",
              "How do you spend time doing it?",
              "Who do you usually do it with?"
            ],
            sample: "The most recent movie I watched was a Vietnamese comedy at the cinema last weekend. I prefer watching films at the cinema because the big screen and sound make the story more exciting, although it is more expensive. I enjoy comedies and action movies, but I also watch nature documentaries on TV. In my free time, I like reading and playing badminton. I usually read for about an hour before bed, and I play badminton with my classmates at the weekend. Doing these things helps me relax after school."
          },
          {
            id: "s2",
            title: "Part 2 · Cue-based description (5 phút) – chọn 1 thẻ",
            cards: [
              {
                title: "Card 1",
                prompt: "Describe a restaurant that you like to use.",
                bullets: ["where it is", "what kind of food it serves", "how often you go there", "why you like it so much"],
                followups: ["Do you think home-cooked food is better than eating at the restaurant? Why?", "How can we encourage people to eat more healthily?"],
                sample: "I’d like to talk about a small restaurant near my house called Green Garden. It is on a quiet street about ten minutes from my home. It serves Vietnamese food, especially noodles, spring rolls and fresh vegetables, and the prices are reasonable. I go there about twice a month, usually with my family or friends. I like it so much because the food is fresh and tasty, the staff are friendly and the atmosphere is relaxing. It is also a good place to meet friends after work. I would recommend it to anyone who wants simple, healthy food."
              },
              {
                title: "Card 2",
                prompt: "Describe an item of technology you have that is important.",
                bullets: ["what it is", "when you got it", "how often you use it", "how different your life would be without it"],
                followups: ["What kind of technological developments have made a big influence on our lives?", "Do computers make it much easier to study?"],
                sample: "The item of technology that is most important to me is my laptop. I got it two years ago when I started my course, and my parents helped me buy it. I use it every day for studying, writing assignments and attending online classes. I also use it to watch videos and keep in touch with my friends. Without it, my life would be much more difficult: I would have to go to the library to use a computer, and I could not study at home in the evening. Of course, I try to take breaks so that I do not spend too long in front of the screen."
              }
            ]
          }
        ]
      }
    }
  });

  VNU.define({
    id: "vnu-buy-7",
    title: "Đề VNU bản mua – Test 7",
    subtitle: "Reading 25 câu · 40 phút",
    level: 3,
    levelLabel: "Bậc 3 · B1",
    official: false,
    practice: true,
    source: "7 đề (1).pdf – Test 7 (tài liệu mua)",
    note: "Reading 25 câu + Writing/Speaking của Test 7; key Reading đã đối chiếu.",
    sections: {
      reading: {
        minutes: 40,
        instructions: "Read the texts and choose the best answer for each question.",
        parts: [
          {
            id: "r1",
            title: "Part 1 · Questions 1 – 7",
            instruction: "Choose the best meaning (A, B, or C) for each sign/notice.",
            kind: "sign",
            items: [
              { n: 1, sign: "WARNING\nSECURITY CAMERAS IN USE AROUND THIS\nBUILDING", options: ["Cameras cannot be used near this building.", "You must look after your cameras here.", "This building is guarded by cameras."], key: 2, explain: "“Security cameras in use around this building” → tòa nhà được camera canh gác." },
              { n: 2, sign: "Helena\nRonan called from the theatre: the café opposite is closing so everyone’s going down to the club early. Join them there when you can.", stem: "Where should Helena meet the others?", options: ["at the café", "at the theatre", "at the club"], key: 2, explain: "“everyone’s going down to the club early. Join them there” → gặp ở club." },
              { n: 3, sign: "WE HAVE MANY FLATS\nAVAILABLE TO RENT IN THIS\nAREA", options: ["We offer a choice of flats to rent in this area.", "This is the best area to find a flat.", "Flats in this area do not cost a lot."], key: 0, explain: "“many flats available to rent” → có nhiều lựa chọn căn hộ cho thuê." },
              { n: 4, sign: "UNIVERSITY LIBRARY\nPlease wait here\nwhile we check your books", options: ["Do not go away until we have checked your books.", "Check you have all your books before you leave the library.", "Do not leave books here for checking without telling us."], key: 0, explain: "“Please wait here while we check your books” → chờ cho đến khi kiểm xong sách." },
              { n: 5, image: "assets/images/papers/vnu7-q5.png", stem: "Why has Kim emailed Sally?", options: ["to give her some details", "to let her know that he’s ill", "to remind her to do something"], key: 2, explain: "“remember to register for the film course” → nhắc Sally làm việc gì đó." },
              { n: 6, image: "assets/images/papers/vnu7-q6.png", options: ["We leave some toys at the back of this room for children.", "Please don’t leave any toys outside this room when you go.", "Remember to take your children’s toys with you when you leave"], key: 1, explain: "“put all children’s toys back in this room before you leave” → đừng để đồ chơi ra ngoài phòng." },
              { n: 7, sign: "Ed,\nDennis rang: DON’T take the main road to Madingley – there’s been an accident and you won’t get to the match on time. Go through Drayton instead.\nLynn", options: ["To arrive punctually, Ed should use a different route.", "Dennis suggests that it’s quicker to go on the main road.", "If there’s enough time, Lynn would like to see the match."], key: 0, explain: "“Go through Drayton instead” → đi đường khác để đến đúng giờ." }
            ]
          },
          {
            id: "r2",
            title: "Part 2 · Questions 8 – 15",
            instruction: "Choose the best answer (A, B, or C) to fill in each blank.",
            kind: "cloze",
            passage:
              "CARTOON FILMS\n\nCartoon films have very few limits. If you can draw something, you can [[8]] it move on the cinema screen. The use of new ideas and advanced computer programs means that cartoons are becoming exciting again for people of [[9]] ages. By the [[10]] of the 1970s, the cinema world had decided that cartoons were only for children.\n\nBut soon [[11]], one or two directors had some original new ideas. They proved that it was possible to make films in which both adults and children could [[12]] the fun.\n\nHowever, not [[13]] cartoon film was successful. The Black Cauldron, for example, failed, mainly because it was too [[14]] for children and too childish for adults. Directors learnt from this [[15]], and the film companies began to make large amounts of money again.",
            items: [
              { n: 8, stem: "[[8]]", options: ["make", "get", "wish"], key: 0, explain: "“make it move” = làm cho nó chuyển động (make + O + V)." },
              { n: 9, stem: "[[9]]", options: ["more", "other", "all"], key: 2, explain: "“people of all ages” = mọi lứa tuổi." },
              { n: 10, stem: "[[10]]", options: ["finish", "end", "back"], key: 1, explain: "“by the end of the 1970s” = vào cuối thập niên 1970." },
              { n: 11, stem: "[[11]]", options: ["afterwards", "later", "next"], key: 0, explain: "“soon afterwards” = ngay sau đó." },
              { n: 12, stem: "[[12]]", options: ["divide", "add", "share"], key: 2, explain: "“share the fun” = cùng chia sẻ niềm vui." },
              { n: 13, stem: "[[13]]", options: ["every", "both", "all"], key: 0, explain: "“not every cartoon film was successful” = không phải mọi phim đều thành công." },
              { n: 14, stem: "[[14]]", options: ["nervous", "frightening", "afraid"], key: 1, explain: "“too frightening for children” = quá đáng sợ với trẻ em." },
              { n: 15, stem: "[[15]]", options: ["fault", "mistake", "crime"], key: 1, explain: "“learnt from this mistake” = học từ sai lầm này." }
            ]
          },
          {
            id: "r3",
            title: "Part 3 · Questions 16 – 20",
            instruction: "Choose A (True) or B (False) for each statement.",
            kind: "text-tf",
            passage:
              "TAKE THIS GREAT OPPORTUNITY TO DISCOVER SOME WONDERFUL EUROPEAN CITIES\n\nHere is a wonderful flight offer from the Daily News, giving our readers the chance to get a return ticket to Europe for next to nothing.\n\nEuropean destinations\nOur basic offer price of £10 allows you to take an Express Airlines flight to Brussels in Belgium from Heathrow Airport in London. At Brussels Airport there are connections to Nice, Milan, Madrid or Copenhagen for only an extra £25 return.\n\nThis offer is available from November to February, apart from the period December 18 – January 6. There are up to five flights during the day between Heathrow and Brussels. If you plan to travel further than Brussels, you will need to get the early morning flight from Heathrow. A charge of £10 is added to the ticket price for travel between Friday and Sunday.\n\nSo much to see and do\nWhy not treat yourself and your partner or friend to a few days in Belgium? Discover wonderful Brussels, which is much more than the centre of the European Union. The Belgian capital is a mix of old and new, with a historic central square, a number of galleries and museums to explore, and more restaurants per person than any other city in Europe. The Daily News is also organising tours of the beautiful Belgian towns of Bruges and Antwerp. There is also the opportunity for our readers to stay at the Crown Inn Hotel in Brussels and enjoy luxury accommodation and friendly service for an amazing price starting from £15 per person per night. The Crown Inn Hotel is in a perfect position for you to see the sights and look round the city shops. Or you can simply relax in this friendly hotel, which offers leisure facilities and family rooms, making it a great place for people with children.\n\nHow to get your tickets\nWe will only consider bookings made on the special application form printed in our newspaper, and sent to us with a cheque for the fare. One week before departure, please contact our office by phone to check your booking.\n\nWe recommend that you get travel insurance for your trip. Please note that the prices do not include airport tax. Once bookings are made, no changes are allowed, and your money cannot be returned if you cancel. Any flight may be changed or cancelled by the airline company without notice.",
            items: [
              { n: 16, stem: "The Daily News is offering free flight to a number of European countries.", options: ["True", "False"], key: 1, explain: "“for next to nothing” + phụ phí £10/£25 → không miễn phí." },
              { n: 17, stem: "These tickets allow passengers to fly directly from Heathrow to Nice.", options: ["True", "False"], key: 1, explain: "Bay Heathrow → Brussels, rồi nối chuyến tới Nice, không bay thẳng." },
              { n: 18, stem: "To go to Copenhagen you must leave early in the morning.", options: ["True", "False"], key: 0, explain: "Đi xa hơn Brussels cần chuyến sáng sớm từ Heathrow." },
              { n: 19, stem: "The Crown Inn Hotel is convenient for shopping.", options: ["True", "False"], key: 0, explain: "“perfect position … look round the city shops”." },
              { n: 20, stem: "You must pay extra for airport tax.", options: ["True", "False"], key: 0, explain: "“the prices do not include airport tax” → phải trả thêm." }
            ]
          },
          {
            id: "r4",
            title: "Part 4 · Questions 21 – 25",
            instruction: "Read the text and choose the best answer (A, B, or C).",
            kind: "text-mcq",
            passage:
              "John Fisher, a builder, and his wife Elizabeth wanted more living space, so they left their small flat for an old 40-metre-high castle tower. They have spent five years turning it into a beautiful home with six floors, winning three architectural prizes.\n\n‘I love the space, and being private,’ Elizabeth says. ‘You feel separated from the world. If I’m in the kitchen, which is 25 metres above the ground floor, and the doorbell rings, I don’t have to answer it because visitors can’t see I’m in!’\n\n‘There are 142 steps to the top, so if I go up and down five or six times a day, it’s very good exercise! But having to carry heavy things to the top is terrible, so I never buy more than two bags of shopping from the supermarket at a time. Apart from that, it’s a brilliant place to live.’\n\n‘When we first saw the place, I asked my father’s advice about buying it, because we couldn’t decide. After paying for it, we were a bit worried because it looked awful. But we really loved it, and knew how we wanted it to look.’\n\n‘Living here can be difficult – yesterday I climbed a four-metre ladder to clean the windows. But when you stand on the roof you can see all the way out to sea on a clear day, and that’s a wonderful experience. I’m really glad we moved.’",
            items: [
              { n: 21, stem: "What is the writer trying to do in the text?", options: ["describe how to turn an old tower into a house", "recommend a particular builder", "describe what it is like to live in a tower"], key: 2, explain: "Bài miêu tả trải nghiệm sống trong tháp cổ." },
              { n: 22, stem: "From this text, a reader can find out", options: ["why visitors are not welcome at John and Elizabeth’s house", "why John and Elizabeth left their flat", "why Elizabeth exercises every day"], key: 1, explain: "“wanted more living space, so they left their small flat” → lý do rời căn hộ." },
              { n: 23, stem: "Which of the following best describes Elizabeth’s feelings about the tower?", options: ["She wanted it as soon as she saw it", "She likes most things about it", "She finds it unsuitable to live in"], key: 1, explain: "Bà thích không gian, sự riêng tư, “brilliant place to live”; ban đầu có lo nhưng vẫn yêu." },
              { n: 24, stem: "What problem does Elizabeth have with living in such a tall building?", options: ["Her visitors find it difficult to see if she is at home", "She feels separated from other people", "She cannot bring home lots of shopping at once"], key: 2, explain: "“never buy more than two bags of shopping … at a time” → không mang nhiều đồ một lúc." },
              { n: 25, stem: "How will John and Elizabeth advertise their tower if they sell it?", options: ["Advertisement A", "Advertisement B", "Advertisement C"], key: 1, image: "assets/images/papers/vnu7-q25.png", explain: "B: “castle tower, turned into a lovely home. Wonderful view” khớp bài; A nói cần sửa (họ đã tu sửa đẹp), C nói chia 6 căn hộ (sai)." }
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
            prompt: "The company’s partner has just sent a catalogue of their new line of mobile phone to your department. Use the prompts given to write a paragraph, reporting its notable features to your executives.\n\nNEW LINE OF MOBILE PHONE\n• Model: Galaxy S25\n• Size: 147mm in length, 70.6mm in width, 7.6mm in thickness, total weight of 168 grams.\n• Features:\n  + AI Chat Assistant\n  + translation function\n  + ProVisual Engine Technology with new 5x optical zoom lens and Night Vision technology, combined with a 50MP sensor, producing high-quality photos with zoom levels ranging from 2x, 3x, 5x to 10x\n  + capturing photos and recording videos at night\n  + Durable battery, 5000 mAh.\n\nWrite at least 80 words.",
            minWords: 80,
            checklist: ["Nêu model", "Nêu kích thước/cân nặng", "Nêu 3–4 tính năng", "Giọng văn báo cáo", "Đủ 80 từ"],
            sample: "Our department has received the latest catalogue from our partner showcasing the new Galaxy S25 model. It measures 147mm in length, 70.6mm in width and 7.6mm in thickness, and weighs 168 grams. Notable features include an AI Chat Assistant and a translation function, enhancing user experience. The device boasts ProVisual Engine Technology, incorporating a new 5x optical zoom lens and Night Vision technology, paired with a 50MP sensor, enabling high-quality photo capture at zoom levels from 2x to 10x. Additionally, it excels in low-light conditions, capable of capturing photos and recording videos at night. Moreover, users can rely on its durable 5000 mAh battery. These features signify a promising addition to our product offerings."
          },
          {
            id: "w2",
            title: "Task 2 · 20 minutes (chọn 1 trong 2 đề)",
            prompt: "Choose ONE of the following tasks and write at least 100 words.\n\nTask 2.1: Children learn best by observing the behaviour of adults and copying it. Do you agree or disagree? Write a paragraph.\n\nOR\n\nTask 2.2: In many countries the level of crime is increasing and crimes are becoming more violent. Why do you think this is and what can be done about it? Write a paragraph.",
            minWords: 100,
            checklist: ["Mở đoạn nêu quan điểm", "2–3 lý do kèm ví dụ", "Dùng từ nối", "Câu kết", "Đủ 100 từ"],
            sample: "Task 2.1 – Children learn by observing adults\n\nI partly agree that children learn a lot by watching and copying adults. From a very young age, children imitate what they see: they copy the way their parents speak, eat and treat other people. This is why adults should set a good example, because children often learn habits such as politeness, healthy eating and hard work by observation rather than by instruction. However, observation is not the only way children learn. They also learn through school lessons, reading, playing with friends and making their own mistakes. In my opinion, observing adults is very important, but it should be combined with clear explanations and opportunities for children to practise what they have seen."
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
              "Can you cook?",
              "What kind of food do you like?",
              "How often do you eat out?",
              "What is your favourite photograph?",
              "When was it taken?",
              "What makes the photograph special to you?"
            ],
            sample: "Yes, I can cook a few simple dishes, such as fried rice, noodles and omelettes. I like Vietnamese food because it is fresh and not too oily, and I especially enjoy fish and vegetables. I eat out about once a week, usually with my friends at the weekend. My favourite photograph is a picture of my family taken at my grandparents’ house. It was taken two years ago during Tet. It is special to me because everyone was together and happy, and it reminds me of a very warm holiday."
          },
          {
            id: "s2",
            title: "Part 2 · Cue-based description (5 phút) – chọn 1 thẻ",
            cards: [
              {
                title: "Card 1",
                prompt: "Describe your ideal job.",
                bullets: ["what this job is", "whether you need any qualifications", "whether it would be easy to find work", "why you like it"],
                followups: ["What are important things that a person should find out before accepting a job?", "What are the advantages of having your own business rather than being an employee?"],
                sample: "My ideal job is to be an English teacher. I would need a degree in English or education, and probably a teaching certificate as well. I think it is not too difficult to find work because many schools and language centres need teachers, although the competition can be strong in big cities. I like this job because I enjoy working with young people and explaining things clearly. It is also rewarding to see students improve and become more confident. In addition, teaching gives me the chance to keep learning and to use my English every day."
              },
              {
                title: "Card 2",
                prompt: "Describe a book you have read.",
                bullets: ["what this book was", "when you read it", "why you decided to read that book", "why you liked it"],
                followups: ["Is it more interesting to read books in digital format?", "Do you think bookshops will soon disappear in the future?"],
                sample: "I would like to talk about a book called The Little Prince by Antoine de Saint-Exupéry. I read it two years ago, during my summer holiday. I decided to read it because a friend recommended it and said it was short but very meaningful. I liked it because, although it looks like a children’s story, it teaches important lessons about friendship, love and what really matters in life. The language is simple and beautiful, and some sentences stayed in my mind for a long time. I think I will read it again in the future."
              }
            ]
          }
        ]
      }
    }
  });
})();
