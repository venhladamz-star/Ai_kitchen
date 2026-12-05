/* Thư viện Viết – Task 1 (13 đề) + Task 2 (dàn bài & bài mẫu).
   Đã bỏ các đề đã nằm trong 7 đề VNU bản mua để tránh trùng lặp. */
(function () {
  var VNU = (typeof window !== "undefined" ? window : globalThis).VNU;
  VNU.library = VNU.library || {};

  VNU.library.writingTask1 = [
  {
    "id": "t1-08",
    "title": "Test 8 · Telling a friend about a job posting",
    "prompt": "You saw a job posting on a billboard at your company. Use the prompts given to write a paragraph, informing your friend of this post so that she can apply.\n\nJOB POSTING\n• Position: Head of Marketing Department\n• Type of job: full-time\n• Responsibilities: craft strategies for all Marketing teams (Digital, Advertising, Communications); prepare and manage monthly, quarterly and annual budgets; design branding, positioning and pricing strategies; identify opportunities to reach new market segments\n• Requirements: at least 5 years of related experience; solid knowledge of web analytics and Google Adwords; experience with CRM software\n\nWrite at least 80 words.",
    "minWords": 80,
    "sample": "I hope you’re doing well! I wanted to let you know about this exciting job opportunity I spotted on the billboard at our company. They’re currently looking for a Head of Marketing Department, and I immediately thought of you. It’s a full-time position with a range of responsibilities including crafting strategies for all marketing teams, managing budgets, designing branding strategies, and identifying new market opportunities. The job requires at least 5 years of related work experience, solid knowledge of web analytics and Google Adwords, as well as experience with CRM software. I think your background and expertise would be a great fit for this role! Let me know if you’re interested, and I can send you more details."
  },
  {
    "id": "t1-09",
    "title": "Test 9 · Asking for permission",
    "prompt": "You’ve received an invitation from your friend, inviting you to join her birthday party. Use the prompts given to write a paragraph, asking for your mum’s permission to let you go.\n\nJOIN US FOR A CELEBRATION!\nPlease join us in celebrating Emily’s 19th Birthday!\n• Date: April 20th\n• Time: 7.30 PM\n• Venue: Central Palace\nThere will be delicious food, exciting games, and lots of fun surprises!\n\nWrite at least 80 words.",
    "minWords": 80,
    "sample": "Hey Mum,\n\nI hope you’re doing well! I just received an invitation from my friend Emily to join her birthday party. It’s on April 20th at 7:30 PM at the Central Palace. It sounds like it’s going to be a lot of fun, with delicious food, games, and surprises. Can I please go? It would mean a lot to me to be able to celebrate with my friend. The party will surely be joined by many of my high school friends so that we could have fun together. Let me know what you think.\n\nThanks,\nAnnie"
  },
  {
    "id": "t1-10",
    "title": "Test 10 · Opening ceremony review",
    "prompt": "You were invited to an opening ceremony of a clothing brand. Use the prompts given to write a paragraph expressing your feeling about this event.\n\n• Date: 7.30 PM, March 20th\n• Venue: Central Palace\n• Store’s name: CECI Clothing Store\n• Number of participants: 200 guests\n• Decoration: colourful flowers, dazzling lights\n• Performances: famous singers and dancers\n• Fashion show: new spring collection\n\nWrite at least 80 words.",
    "minWords": 80,
    "sample": "The opening ceremony of CECI Clothing Store was a spectacular affair that left me enchanted. Stepping into the Central Palace, I was greeted by a sea of colourful flowers and dazzling lights, setting the perfect ambience for the event. The performances by famous singers and dancers added an extra layer of excitement, filling the air with energy and rhythm. The highlight, of course, was the fashion show featuring the new spring collection, which was nothing short of breathtaking. Surrounded by 200 guests, I couldn’t help but feel thrilled to be part of such a glamorous and unforgettable evening."
  },
  {
    "id": "t1-11",
    "title": "Test 11 · A businessman you admire",
    "prompt": "You read an article about a famous businessman whom you have admired since you were 15. Use the prompts given to write a paragraph expressing your feeling about that person.\n\n• Name: Jack Ma\n• Title: Co-founder of Alibaba Group\n• Business: a multinational conglomerate specialising in e-commerce, retail, internet and technology\n• Achievements: revolutionised e-commerce in China; Alibaba’s IPO on the New York Stock Exchange in 2014 raised $25 billion; one of the 100 most influential people in the world\n\nWrite at least 80 words.",
    "minWords": 80,
    "sample": "Since I was 15, I’ve held immense admiration for Jack Ma, the co-founder of Alibaba Group. His groundbreaking contributions to e-commerce in China have been nothing short of revolutionary, reshaping the country’s business landscape. Alibaba’s monumental IPO on the New York Stock Exchange in 2014, raising a staggering $25 billion, solidified his status as a visionary leader. Being recognised as one of the 100 most influential people in the world further underscores his remarkable impact on global business and technology. Jack Ma’s journey continues to inspire me, fuelling my aspirations for entrepreneurial success."
  },
  {
    "id": "t1-12",
    "title": "Test 12 · Winner of a Math contest",
    "prompt": "A student of your class has won the first prize in a Math contest. Use the prompts given to write a paragraph about him on your school’s website.\n\nWINNER OF MATH CONTEST\n• Name: Jessica\n• Class: AP22\n• Total score: 100/100\n• Achievement: won the first prize of the annual Stanford Math Contest; solved the world’s hardest math equation in 2 minutes\n\nWrite at least 80 words.",
    "minWords": 80,
    "sample": "We are thrilled to announce that Jessica, a student of AP22 class, has achieved remarkable success in the annual Stanford Math Contest. With an outstanding total score of 100/100, Jessica has secured the first prize, showcasing her exceptional talent and dedication in mathematics. Her remarkable achievement includes solving the world’s hardest math equation in a remarkable time of just 2 minutes, highlighting her exceptional problem-solving skills and proficiency in mathematical concepts. Congratulations to Jessica for this incredible accomplishment, setting a shining example for her peers and inspiring others to pursue excellence in mathematics."
  },
  {
    "id": "t1-13",
    "title": "Test 13 · Charitable event",
    "prompt": "Your class joined a charitable event raising funds for underprivileged children in rural areas. Use the prompts given to write a paragraph telling about its great meanings to post on your school’s website.\n\nHELVELLYN CHARITABLE EVENT\n• Date: April 25th\n• Location: Helvellyn\n• Schedule:\n  9:00–10:00 Opening Ceremony\n  10:00–12:00 Interactive Workshops and Educational Activities\n  13:00–15:00 Recreational and Sports Activities\n  15:00–16:00 Cultural Exchange and Performances\n  16:00–17:00 Closing Ceremony and Awards\n\nWrite at least 80 words.",
    "minWords": 80,
    "sample": "Participating in the Helvellyn Charitable Event on April 25th holds profound significance for our class as it embodies our commitment to social responsibility and community engagement. By raising funds for underprivileged children in rural areas, we are advocating for equal opportunities and striving to make a tangible difference in their lives. Through a day filled with interactive workshops, educational activities, sports, cultural exchanges, and performances, we were not only raising awareness but also fostering empathy, compassion, and unity among our students. Together, we believe that our collective efforts can create positive changes and empower those in need."
  },
  {
    "id": "t1-14",
    "title": "Test 14 · A new film on your blog",
    "prompt": "You are a big fan of a famous Chinese actor. You read a new article about his new film. Use the prompts given to write a paragraph about your feeling and post it on your blog.\n\n• Actor: Chenxingxu\n• Nationality: Chinese\n• Name of the new film: The Starry Love\n• Genre: Romantic\n• Length: 40 episodes\n• Content: the series revolves around the male lead, Tien Hang, a handsome and highly skilled lawyer. The female lead is a recent law school graduate. Their relationship starts off as a clash between the sophisticated boss and the somewhat quirky new employee, but they gradually develop feelings for each other.\n\nWrite at least 80 words.",
    "minWords": 80,
    "sample": "As a big fan of Chinese cinema, I couldn’t contain my excitement when I stumbled upon news of Chenxingxu’s latest project, “The Starry Love.” This romantic drama promises to be a captivating journey, spanning 40 episodes filled with love, passion, and drama. I’m particularly intrigued by the dynamic between the male lead, Tien Hang, and the female lead, a fresh law school graduate. Their clash-to-romance storyline is bound to keep viewers on the edge of their seats, eagerly anticipating each new development. I can’t wait to see Chenxingxu’s stellar performance in this highly anticipated series! Stay tuned for updates and reviews on my blog."
  },
  {
    "id": "t1-15",
    "title": "Test 15 · Company picnic notice",
    "prompt": "A company picnic will be held next month. Use the prompts given to write a paragraph informing your team members.\n\nCOMPANY PICNIC\n• Date: May 20th\n• Destination: Brisbane Resort\n• Schedule:\n  9:00–10:00 Arrival and Welcome\n  10:00–11:00 Icebreaker Activities\n  11:00–13:00 Outdoor Games and Sports\n  13:00–14:00 Lunch and BBQ\n  14:00–15:00 Entertainment and Performances\n  15:00–16:00 Raffle Draws and Prizes\n  16:00–17:00 Free Time and Networking\n  17:00 Closing and Departure\n\nWrite at least 80 words.",
    "minWords": 80,
    "sample": "Dear Team,\n\nWe’re excited to announce that our company picnic will be held on May 20th at Brisbane Resort! It’s going to be a day filled with fun activities and bonding opportunities for all of us. From icebreaker activities to outdoor games and sports, followed by a delicious lunch and BBQ, there’s something for everyone to enjoy. We’ll also have entertainment, raffle draws with exciting prizes, and plenty of free time for networking and relaxation. Mark your calendars and get ready for a memorable day together!\n\nBest regards,\nAnnie"
  },
  {
    "id": "t1-16",
    "title": "Test 16 · Refusing a business trip",
    "prompt": "An HR representative has just sent you a notice of going on a business trip next week. Use the prompts given to write a paragraph to respond to her. You would refuse this schedule because your mother has been sick and you need to take care of her.\n\nBUSINESS SCHEDULE\n• From: Hanoi city → To: Ho Chi Minh city\n• Departure: 6.30 a.m. October 10th, 2023\n• Duration: 5 days\n• Responsibilities: giving extensive consultation to customers; providing comprehensive solutions to customers’ issues; joining an IT Conference on the final day\n\nWrite at least 80 words.",
    "minWords": 80,
    "sample": "Dear HR Department,\n\nThank you for informing me about the upcoming business trip to Ho Chi Minh City, which is scheduled to leave on 10 October for five days. However, I regret to inform you that I will not be able to participate due to unforeseen circumstances. My mother has fallen ill, and I need to be with her to provide care and support during this time. I apologise for any inconvenience this may cause and appreciate your understanding. I will complete any urgent tasks before I leave and hand over my work to a colleague.\n\nBest regards,\nAnnie"
  },
  {
    "id": "t1-17",
    "title": "Test 17 · Marathon prize winner",
    "prompt": "A staff of your company has won the second prize in a marathon contest. Use the prompts given to write a paragraph about him on your company’s website.\n\nBEVERLY MARATHON CONTEST\n• Name: Tran Thanh Nam\n• Division: Sales Department\n• Years of employment: 3 years\n• Achievement: won the second prize of the Beverly Marathon Contest with a silver medal; known as the best staff of the month\n\nWrite at least 80 words.",
    "minWords": 80,
    "sample": "We’re proud to congratulate Tran Thanh Nam from our Sales Department for his outstanding achievement! After three years of dedicated service, Nam has excelled not only in his role but also in athletic pursuits. He recently won the second prize at the Beverly Marathon Contest, earning a prestigious silver medal. Nam’s commitment to excellence extends beyond the workplace, as he’s also been recognised as the best staff of the month. Congratulations, Nam, on this remarkable accomplishment! His hard work and positive attitude are an inspiration to the whole team."
  },
  {
    "id": "t1-18",
    "title": "Test 18 · Approved sales campaign",
    "prompt": "A proposal given by the Sales Department has been approved by the president. Use the prompts given to write a paragraph to ask for the cooperation of both the Sales Department and the Marketing Department in implementing this proposal.\n\nAPPROVED SALES CAMPAIGN\n• Time of implementation: from May 25th to June 10th\n• Departments executing: Sales Department and Marketing Department\n• Details: create an advertising script suitable for targeted young customers aged 18 to 35; produce TVC Ads to show on five famous TV shows\n\nWrite at least 80 words.",
    "minWords": 80,
    "sample": "Dear Sales and Marketing Departments,\n\nWe are pleased to inform you that the proposal for the sales campaign has been approved by the president. As we embark on this exciting venture, we kindly request the cooperation and collaboration of both departments in implementing this campaign effectively. Together, you will be responsible for creating an advertising script tailored to our target audience of young customers aged 18 to 35, as well as producing TVC Ads to be aired during five popular TV shows. Let’s work together to ensure the success of this campaign from May 25th to June 10th.\n\nBest regards,\nAnnie\nDirector’s Assistant"
  },
  {
    "id": "t1-19",
    "title": "Test 19 · Film review",
    "prompt": "You’ve seen an action film at the cinema with your friends. Use the prompts given to write a review of that film and then post it on your blog.\n\n• Name of the film: Fast and Furious 9, Episode 9\n• Main roles: Vin Diesel as Dominic Toretto, Paul Walker as Brian O’Conner, The Rock as Luke Hobbs, Michelle Rodriguez as Letty Ortiz\n• Comments: top-notch special effects; exciting storyline, breathtaking action scenes; main characters confront various challenges from the criminal underworld, politics and the military while protecting their family and loved ones\n\nWrite at least 80 words.",
    "minWords": 80,
    "sample": "I recently had the pleasure of watching “Fast and Furious 9” with my friends at the cinema, and what a ride it was! With an all-star cast including Vin Diesel as Dominic Toretto, Paul Walker as Brian O’Conner, The Rock as Luke Hobbs, and Michelle Rodriguez as Letty Ortiz, the film delivered on all fronts. The special effects were top-notch, immersing us in the heart-pounding action sequences. The storyline was captivating, as the main characters faced challenges from the criminal underworld, politics, and the military, all while staying true to their family and loved ones. Overall, “Fast and Furious 9” is a must-watch for any action movie enthusiast! Check out my full review on my blog."
  },
  {
    "id": "t1-20",
    "title": "Test 20 · Field trip notice",
    "prompt": "The teacher has just sent you some details of the school’s field trip. Use the prompts given to write a notice to post on your class’s group chat.\n\nTHE SCHOOL’S FIELD TRIP\n• Date: May 20th\n• Destination: Brisbane Resort\n• Schedule:\n  7:30 Meet at the school gate\n  8:00 Departure\n  8:30 Arrival at the destination\n  8:30–12:00 Interactive activities or educational workshops\n  12:00–13:00 Lunch break\n  13:00–15:00 Additional educational activities\n  17:00 Arrive back at school\n\nWrite at least 80 words.",
    "minWords": 80,
    "sample": "Attention Classmates!\n\nGet ready for an exciting school field trip to Brisbane Resort on May 20th! Here are the details:\n\n• 7:30 AM: Meet at the school gate\n• 8:00 AM: Departure\n• 8:30 AM: Arrival at the destination\n• 8:30 AM – 12:00 PM: Interactive activities or educational workshops\n• 12:00 PM – 1:00 PM: Lunch break\n• 1:00 PM – 3:00 PM: Additional educational activities\n• 5:00 PM: Arrive back at school\n\nPrepare yourself for a day filled with fun and learning! Don’t forget to bring your enthusiasm and a packed lunch. See you all there!\n\nBest regards,\nAnnie\nClass Monitor"
  }
];

  VNU.library.writingTask2 = {
  "formats": [
    {
      "id": "f-adv",
      "title": "Dạng 1 · Advantage – Disadvantage (lợi ích – bất lợi)",
      "steps": [
        {
          "label": "Mở bài",
          "lines": [
            "Recently, more and more people believe that … (paraphrase đề).",
            "From my point of view, this trend has both advantages and disadvantages.",
            "Hoặc: … its benefits outweigh the drawbacks."
          ]
        },
        {
          "label": "Thân bài 1 – Lợi ích",
          "lines": [
            "On the one hand, the benefits of … are undeniable.",
            "To begin with, … (lợi ích 1). For example, …",
            "Besides, … (lợi ích 2). For instance, …"
          ]
        },
        {
          "label": "Thân bài 2 – Bất lợi",
          "lines": [
            "On the other hand, … brings several drawbacks.",
            "Firstly, … (bất lợi 1). To illustrate, …",
            "Secondly, … (bất lợi 2). To give an example, …"
          ]
        },
        {
          "label": "Kết bài",
          "lines": [
            "To conclude, … has both benefits and drawbacks, and individuals should carefully consider these factors."
          ]
        }
      ],
      "tips": [
        "Mỗi ý đủ 3 bước: nêu ý → giải thích (because/this is because) → ví dụ (for example).",
        "Dùng từ nối: On the one hand / On the other hand / Besides / Moreover / However.",
        "Không đưa ý mới ở kết bài."
      ]
    },
    {
      "id": "f-agree",
      "title": "Dạng 2 · Agree – Disagree (đồng ý – không đồng ý)",
      "steps": [
        {
          "label": "Mở bài",
          "lines": [
            "I strongly agree that … for some reason.",
            "I completely disagree that … for some reason.",
            "I partly agree that … for some reason."
          ]
        },
        {
          "label": "Thân bài",
          "lines": [
            "Firstly, it is undeniable that … (luận điểm 1). This is because … For example, …",
            "Secondly, … (luận điểm 2). This is because … For instance, …"
          ]
        },
        {
          "label": "Kết bài",
          "lines": [
            "To sum up, I agree with the statement that …"
          ]
        }
      ],
      "tips": [
        "Chọn 1 thái độ rõ: strongly agree / completely disagree / partly agree.",
        "“Partly agree” cần thêm 1 đoạn ngắn nêu mặt còn lại để cân bằng.",
        "Luận điểm phải trả lời đúng câu hỏi, không lạc sang chủ đề khác."
      ]
    }
  ],
  "samples": [
    {
      "id": "t2-01",
      "title": "Social networks and free time (Agree – Disagree)",
      "prompt": "Social networks dominate the free time of too many people. It can make people lazy and prevent them from socialising with others. To what extent do you agree or disagree with this statement? Write at least 100 words.",
      "minWords": 100,
      "sample": "I partly agree that social networks dominate the free time of too many people, for some reason. Firstly, it is undeniable that spending too much time on social media can make people lazy and waste their time. This is because when individuals stay online for long periods, they often sit for hours, avoid physical activity, and postpone study or work. For example, a student might spend 3–4 hours every day scrolling through TikTok, which leads to lost study time and deteriorating health. Secondly, social networks can reduce people’s ability to socialise face-to-face. This is because habitual online communication may make individuals shy about meeting others directly and weaken social skills. For instance, a group of friends might chat through Facebook instead of meeting in person, which can result in misunderstandings and weaker emotional connections. However, social media also has benefits when used reasonably. It helps people stay connected with friends and family, and it provides opportunities for learning and healthy entertainment. To sum up, I agree that social networks can take up too much free time and affect physical activity and social interaction, but their effects depend on how people use them."
    }
  ]
};
})();
