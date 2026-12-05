/* Thư viện Nói – chủ đề + thẻ gợi ý kèm bài mẫu.
   Đã bỏ các thẻ trùng với đề đang học (person you admire, healthy habit). */
(function () {
  var VNU = (typeof window !== "undefined" ? window : globalThis).VNU;
  VNU.library = VNU.library || {};

  VNU.library.speaking = {
  "topics": [
    {
      "id": "sp-online",
      "title": "Topic 1 · Online videos",
      "part1": [
        {
          "q": "What kinds of videos are most popular in your country?",
          "a": "In my country, the most viewed videos are typically related to entertainment, such as music clips, humorous content, and trending challenges. Additionally, educational videos and gaming live streams also have a large audience."
        },
        {
          "q": "Do you think people spend too much time watching short videos? Why?",
          "a": "Absolutely. Because they are easily accessible and addictive. These videos often provide quick entertainment, making it hard to stop watching and leading to excessive screen time."
        }
      ],
      "part2": [
        {
          "title": "Card · An online video you learned from",
          "prompt": "Describe an online video in which you learned something new.",
          "bullets": [
            "when and where you watched it",
            "what it was",
            "why you watched it",
            "what you have learned from it"
          ],
          "sample": "I’m going to talk about an online video in which I learned something new. A few weeks ago, I watched a video on YouTube that focused on improving public speaking skills. I was at home, looking for ways to become more confident when speaking in front of others. The video was a detailed tutorial that covered important tips like controlling your breath, maintaining eye contact, and organising your thoughts before speaking. I decided to watch it because I often felt nervous during presentations and wanted to improve my speaking abilities. After following the advice in the video, I noticed a significant improvement in my confidence and presentation skills. The tips really helped me deliver speeches more effectively, and I plan to keep using them in the future."
        }
      ],
      "part3": [
        {
          "q": "Do you think online learning will replace face-to-face learning?",
          "a": "I don’t think so. Although online learning offers flexibility, face-to-face classes offer important interactions and experiences that are crucial for successful learning."
        },
        {
          "q": "What are the advantages of online learning?",
          "a": "Well, I think online learning offers flexibility, allowing students to study at their own pace and from any location. It provides access to various resources and courses, often at a lower cost, and can be tailored to individual learning styles and needs."
        },
        {
          "q": "Why are so many young people obsessed with short videos?",
          "a": "I think the younger generation love short videos because they’re quick and fun to watch. The videos are easy to consume, and the platforms keep showing content that matches their interests, making it hard to stop watching."
        }
      ]
    },
    {
      "id": "sp-city",
      "title": "Topic 2 · City life / Modern life",
      "part1": [
        {
          "q": "What city do you live in?",
          "a": "Well, I live in Hanoi, Vietnam’s capital. It’s famous for its rich history, beautiful lakes, bustling streets, and delicious food like pho and egg coffee. Its mix of modernity and tradition makes it a unique place to live."
        },
        {
          "q": "Do you like this city? Why?",
          "a": "Sure. I like Hanoi a lot. It’s a city full of history, culture, and beautiful places. I enjoy the food, especially street food like pho and banh mi. The weather can be hot in summer, but the atmosphere is very lively, and there are many parks and lakes to relax in."
        },
        {
          "q": "Are there big changes in this city?",
          "a": "Yes, Hanoi has changed a lot recently, becoming more modern with new buildings, malls, and the metro. However, it still preserves its old charm with traditional markets and historic sites like the Old Quarter."
        }
      ],
      "part2": [
        {
          "title": "Card 2.1 · A skill essential for work or study",
          "prompt": "Describe a skill which is essential for work or study.",
          "bullets": [
            "what the skill is",
            "why it is important",
            "how you can improve it"
          ],
          "sample": "Today, I’m going to talk about English language skills, which are very important for both work and study. In today’s world, knowing English helps you in many ways, like getting better jobs and accessing useful information. English is used a lot in business, science, and education, so it’s a key skill for communication. To explain further, knowing English helps people work with others from different countries, read important books, and use the internet more easily. For example, many online courses and research materials are in English, so understanding the language helps with learning. Also, good English skills can help students do well on exams and assignments, and workers can have better job opportunities. In summary, learning English is a very useful skill in today’s world. It helps you communicate, learn more, and improve your career, so it’s something everyone should work on."
        },
        {
          "title": "Card 2.2 · A famous singer",
          "prompt": "Describe a famous singer.",
          "bullets": [
            "who the singer is",
            "what kind of music they sing",
            "why you like them"
          ],
          "sample": "If you ask me about a well-known person that I’m extremely obsessed with, my answer would be Son Tung MTP. His real name is Nguyen Thanh Tung and he was born in 1994. With a gifted voice and amazing singing talent, he has attracted thousands of viewers throughout Vietnam and lots of countries in the world. He is a handsome man with an average height, and his style is also a point that attracts me. I have known about Son Tung since I was in primary school. At that time, most children of my age were charmed by comics and toys, but his music brought a new life into my soul. He is the one who has motivated me a lot since I was young. Besides, Son Tung is not only good at singing but also a talented composer and dancer. With a vivid style and good performing, he is one of the best performers in Vietnam. I really love him because he has taught me a lot about life, which became my inspiration of bravery and persistence and made me try harder in life."
        }
      ],
      "part3": [
        {
          "q": "Modern life negatively affects our lives. Do you agree or disagree?",
          "a": "I disagree with this idea. While modern life brings challenges like work stress and fast-paced living, it also offers many benefits. Technology improves communication and healthcare cures diseases and extends life. Modern conveniences, like online shopping and smart devices, make tasks easier and more efficient. Therefore, the benefits outweigh the drawbacks."
        },
        {
          "q": "Famous people have positive influences on young people. Do you agree or disagree?",
          "a": "I partly agree with this view. In Vietnam, Hoang Nam Tien, a successful businessman, inspires youth with his hard work and dedication. On the other hand, some influencers who often promote a flashy lifestyle may give unrealistic expectations to young people. So, young people should look for role models who are both successful and real."
        }
      ]
    }
  ],
  "cards": [
    {
      "id": "card-destination",
      "title": "Card 1 · A tourist destination",
      "prompt": "Describe one of the best tourist attractions in Vietnam.",
      "bullets": [
        "where it is",
        "what visitors can do there",
        "why it is worth visiting"
      ],
      "sample": "Today, I’m going to talk about one of the best tourist attractions that you should visit in Vietnam: Ha Noi Old Quarter. It is a famous location in Vietnam, situated in the city centre. It is a unique mix of traditional culture and ancient architecture. The main reason why Ha Noi Old Quarter is considered one of the best tourist attractions is its combination of historical charm, vibrant street life, and rich cultural heritage. There are many places that tourists can visit, such as Ngoc Son Temple, Hoan Kiem Lake, traditional shops, and local markets, where they can also experience the daily life of Hanoians. Especially, travellers can enjoy delicious street food. Hanoi is famous for Bun Cha, Banh Mi, and Pho, which will leave visitors with a memorable experience. In my opinion, Ha Noi Old Quarter is a wonderful place to discover Vietnamese culture and cuisine, and it is a must-visit destination."
    },
    {
      "id": "card-skill",
      "title": "Card 2 · A new skill",
      "prompt": "Describe a skill you have learned recently.",
      "bullets": [
        "what the skill is",
        "how you learned it",
        "how it helps you"
      ],
      "sample": "Today, I’m going to talk about a skill I learned recently: public speaking. A few weeks ago, I learned it by watching a YouTube video that focused on improving speaking skills. At that time, I was at home looking for ways to become more confident when speaking in front of others. The video covered important tips such as controlling your breathing, maintaining eye contact, and organising your thoughts before speaking. I decided to watch it because I often felt nervous during presentations and wanted to improve my speaking abilities. After following the advice in the video, I noticed a significant improvement in my confidence and presentation skills. The tips were really helpful, and I plan to keep using them in the future."
    },
    {
      "id": "card-service",
      "title": "Card 3 · A memorable service",
      "prompt": "Describe a memorable service you received.",
      "bullets": [
        "where it happened",
        "what the service was like",
        "why it was memorable"
      ],
      "sample": "Today, I’m going to talk about a memorable service I received at a Chinese restaurant. As I remember, I went there with my family. I was amazed at first sight because of its unique design style. When I stepped in, the staff approached, asked about my booked table, and guided me to it. There was a mistake when there were not enough chairs for us. The staff were there and dealt with this problem very quickly. What impressed me most is that they were willing to help without being pushy. It made me feel valued as a customer. I think it was good service because it not only helped me feel more comfortable but also saved my time and made the meal more enjoyable. Overall, this experience made me more likely to come back to this restaurant again."
    },
    {
      "id": "card-object",
      "title": "Card 4 · A favourite object",
      "prompt": "Describe an object that is special to you.",
      "bullets": [
        "what it is",
        "where it came from",
        "why it is special"
      ],
      "sample": "Today, I’m going to talk about my favourite book, Truyen Kieu by Nguyen Du. The book tells the story of Thuy Kieu, a beautiful girl who has to face many challenges. Kim Trong, her lover, always accompanies her, shares her burden, and empathises with her. The plot helps me understand more about women’s lives in the past and the author’s viewpoint. The book is very special to me because it was a gift from my mum on my sixth birthday. It taught me how to empathise with others, which is one of the most important characteristics. Overall, this book is really meaningful to me."
    },
    {
      "id": "card-event",
      "title": "Card 5 · A traditional festival",
      "prompt": "Describe an important festival in your country.",
      "bullets": [
        "when it takes place",
        "what people do",
        "why it matters"
      ],
      "sample": "Today, I would like to talk about the Lunar New Year, one of the most important traditional festivals in Vietnam. As its name suggests, it takes place on the first day of the lunar year. This is a special occasion to return to hometowns and have family reunions. Children are very excited because they can receive lucky money, wear new colourful clothes, and enjoy many delicious traditional foods such as Chung cake, Gio, and frozen pork. During this festival, people always send the best wishes for the Lunar New Year to others. According to Vietnamese tradition, we should not sweep the floor because it can bring bad luck. In short, the Lunar New Year is a special occasion not only for children but also a chance for everyone to remember family values and traditions."
    }
  ]
};
})();
