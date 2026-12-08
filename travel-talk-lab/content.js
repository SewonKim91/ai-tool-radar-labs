window.travelTalkLocales = {
  "kr": {
    "name": "South Korea",
    "lang": "ko-KR",
    "characters": {
      "flight": {
        "name": "서윤",
        "role": "승무원"
      },
      "hotel": {
        "name": "지훈",
        "role": "호텔 프런트 직원"
      },
      "restaurant": {
        "name": "하린",
        "role": "식당 직원"
      }
    },
    "pre": [
      {
        "id": "kr-pre-01",
        "scene": "flight",
        "goal": "Ask for water.",
        "prompt": "음료는 뭐로 드릴까요?",
        "tip": "주세요 is a polite way to ask someone to give you something.",
        "correct": 0,
        "options": [
          {
            "text": "물 주세요.",
            "meaning": "Water, please.",
            "feedback": "The attendant can bring you water."
          },
          {
            "text": "커피 주세요.",
            "meaning": "Coffee, please.",
            "feedback": "This orders coffee instead."
          },
          {
            "text": "괜찮습니다.",
            "meaning": "No, thank you.",
            "feedback": "In this exchange, this politely declines the drink."
          }
        ]
      },
      {
        "id": "kr-pre-02",
        "scene": "hotel",
        "goal": "Say that the reservation is under the name Minji Park.",
        "prompt": "예약자 성함이 어떻게 되세요?",
        "tip": "이름으로 means under that name when you talk about a booking.",
        "correct": 1,
        "options": [
          {
            "text": "오늘 예약했습니다.",
            "meaning": "I booked today.",
            "feedback": "The desk hears when you booked, with the booking name still missing."
          },
          {
            "text": "박민지 이름으로 예약했습니다.",
            "meaning": "I booked under Minji Park.",
            "feedback": "The desk has the name it needs to find your reservation."
          },
          {
            "text": "예약 확인서 보여 드릴까요?",
            "meaning": "Would you like to see my confirmation?",
            "feedback": "This offers the document, while the desk still needs your name."
          }
        ]
      },
      {
        "id": "kr-pre-03",
        "scene": "restaurant",
        "goal": "Order one bibimbap.",
        "prompt": "주문하시겠어요?",
        "tip": "For many dishes, 한 그릇 means one bowl. 하나 is also common when ordering.",
        "correct": 2,
        "options": [
          {
            "text": "비빔밥 두 그릇 주세요.",
            "meaning": "Two bowls of bibimbap, please.",
            "feedback": "The server would put in an order for two."
          },
          {
            "text": "김밥 하나 주세요.",
            "meaning": "One gimbap, please.",
            "feedback": "The quantity is right, but this orders gimbap."
          },
          {
            "text": "비빔밥 한 그릇 주세요.",
            "meaning": "One bowl of bibimbap, please.",
            "feedback": "The server hears exactly one bibimbap."
          }
        ]
      }
    ],
    "practice": [
      {
        "id": "kr-practice-01",
        "scene": "flight",
        "goal": "Choose green tea when offered coffee or green tea.",
        "prompt": "커피랑 녹차 중에 뭐로 드릴까요?",
        "tip": "중에 means among the options the attendant just mentioned.",
        "correct": 1,
        "options": [
          {
            "text": "커피로 주세요.",
            "meaning": "Coffee, please.",
            "feedback": "This picks the other drink."
          },
          {
            "text": "녹차로 주세요.",
            "meaning": "Green tea, please.",
            "feedback": "The attendant hears your choice of green tea."
          },
          {
            "text": "둘 다 괜찮아요.",
            "meaning": "Either is fine.",
            "feedback": "This leaves the choice to the attendant."
          }
        ]
      },
      {
        "id": "kr-practice-02",
        "scene": "flight",
        "goal": "Ask for one blanket.",
        "prompt": "더 필요한 거 있으세요?",
        "tip": "담요 is a blanket. 한 장 can count a blanket in this context.",
        "correct": 2,
        "options": [
          {
            "text": "베개 하나 주세요.",
            "meaning": "A pillow, please.",
            "feedback": "The attendant hears a request for a pillow."
          },
          {
            "text": "물 한 잔 더 주세요.",
            "meaning": "One more glass of water, please.",
            "feedback": "The attendant would bring more water."
          },
          {
            "text": "담요 한 장 주실 수 있을까요?",
            "meaning": "Could I have a blanket?",
            "feedback": "The attendant hears the item and quantity you need."
          }
        ]
      },
      {
        "id": "kr-practice-03",
        "scene": "flight",
        "goal": "Politely decline the snack.",
        "prompt": "간식 드릴까요?",
        "tip": "괜찮습니다 can politely decline an offer when said after a question like this.",
        "correct": 0,
        "options": [
          {
            "text": "아니요, 괜찮습니다.",
            "meaning": "No, thank you.",
            "feedback": "The attendant can move on without serving a snack."
          },
          {
            "text": "네, 하나 주세요.",
            "meaning": "Yes, one please.",
            "feedback": "This accepts the snack."
          },
          {
            "text": "뭐가 있나요?",
            "meaning": "What do you have?",
            "feedback": "This asks what snacks are available."
          }
        ]
      },
      {
        "id": "kr-practice-04",
        "scene": "hotel",
        "goal": "Say that you will stay two nights.",
        "prompt": "몇 박 묵으실 예정이세요?",
        "tip": "박 counts nights for a hotel stay. 2박 (이 박) means two nights.",
        "correct": 1,
        "options": [
          {
            "text": "하룻밤 묵을 예정이에요.",
            "meaning": "I plan to stay one night.",
            "feedback": "The desk hears one night."
          },
          {
            "text": "2박 할 예정이에요.",
            "meaning": "I plan to stay two nights.",
            "feedback": "The desk hears two nights."
          },
          {
            "text": "오늘 체크아웃할 거예요.",
            "meaning": "I will check out today.",
            "feedback": "The desk hears your departure is today."
          }
        ]
      },
      {
        "id": "kr-practice-05",
        "scene": "hotel",
        "goal": "Ask for a quiet room if one is available.",
        "prompt": "객실에 원하시는 조건이 있으세요?",
        "tip": "가능하면 means if possible and makes the preference flexible.",
        "correct": 2,
        "options": [
          {
            "text": "가능하면 전망 좋은 방으로 부탁드려요.",
            "meaning": "A room with a good view if possible.",
            "feedback": "This asks for a view, which may not mean a quiet room."
          },
          {
            "text": "가능하면 침대가 두 개인 방으로 부탁드려요.",
            "meaning": "A room with two beds if possible.",
            "feedback": "This asks about bed configuration."
          },
          {
            "text": "가능하면 조용한 방으로 부탁드려요.",
            "meaning": "A quiet room if possible, please.",
            "feedback": "The desk hears that quiet is your preference."
          }
        ]
      },
      {
        "id": "kr-practice-06",
        "scene": "hotel",
        "goal": "Say the reservation is under Seohyun Lee.",
        "prompt": "성함으로 예약을 찾아볼게요. 예약하신 분 성함이 어떻게 되세요?",
        "tip": "You can give the booking name with 이름 + (으)로 예약했어요.",
        "correct": 0,
        "options": [
          {
            "text": "이서현으로 예약했어요.",
            "meaning": "I booked under Seohyun Lee.",
            "feedback": "The desk can look up the reservation under that full name."
          },
          {
            "text": "김서현으로 예약했어요.",
            "meaning": "I booked under Seohyun Kim.",
            "feedback": "The given name is right, but the desk would look under the wrong surname."
          },
          {
            "text": "어제 저녁에 예약했어요.",
            "meaning": "I booked yesterday evening.",
            "feedback": "That tells the desk when you booked. It still needs the reservation name."
          }
        ]
      },
      {
        "id": "kr-practice-07",
        "scene": "restaurant",
        "goal": "Ask for the spicy sauce on the side.",
        "prompt": "매운 소스는 어떻게 드릴까요?",
        "tip": "따로 means separately. It asks the server to keep the sauce off the dish.",
        "correct": 1,
        "options": [
          {
            "text": "매운 소스는 빼 주세요.",
            "meaning": "Please leave out the spicy sauce.",
            "feedback": "This requests no sauce at all."
          },
          {
            "text": "매운 소스는 따로 주세요.",
            "meaning": "Spicy sauce on the side, please.",
            "feedback": "The server can bring the sauce in a separate dish."
          },
          {
            "text": "매운 소스는 넉넉히 넣어 주세요.",
            "meaning": "Please add plenty of spicy sauce.",
            "feedback": "This asks the server to add more sauce directly."
          }
        ]
      },
      {
        "id": "kr-practice-08",
        "scene": "restaurant",
        "goal": "Ask whether you can get the food to go.",
        "prompt": "드실 곳을 정하셨어요?",
        "tip": "포장 means takeaway in a restaurant. 될까요 asks whether it is possible.",
        "correct": 2,
        "options": [
          {
            "text": "여기서 먹을게요.",
            "meaning": "I'll eat here.",
            "feedback": "The server hears that you will dine in."
          },
          {
            "text": "자리 있나요?",
            "meaning": "Do you have a table?",
            "feedback": "This asks about seating."
          },
          {
            "text": "포장도 될까요?",
            "meaning": "Is takeaway possible?",
            "feedback": "The server can tell you whether the food can be packed to go."
          }
        ]
      },
      {
        "id": "kr-practice-09",
        "scene": "restaurant",
        "goal": "Order one serving of bulgogi.",
        "prompt": "어떤 메뉴로 드릴까요?",
        "tip": "1인분 (일 인분) is one serving, a common way to order meat dishes.",
        "correct": 0,
        "options": [
          {
            "text": "불고기 1인분 주세요.",
            "meaning": "One serving of bulgogi, please.",
            "feedback": "The server hears the right dish and quantity."
          },
          {
            "text": "불고기 2인분 주세요.",
            "meaning": "Two servings of bulgogi, please.",
            "feedback": "The dish is right, but the server will bring two servings."
          },
          {
            "text": "잡채 1인분 주세요.",
            "meaning": "One serving of japchae, please.",
            "feedback": "This orders a different dish."
          }
        ]
      }
    ],
    "post": [
      {
        "id": "kr-post-01",
        "scene": "flight",
        "goal": "Ask for orange juice.",
        "prompt": "음료 준비해 드릴게요. 어떤 걸로 하시겠어요?",
        "tip": "부탁드려요 makes a polite request. State the drink before it.",
        "correct": 1,
        "options": [
          {
            "text": "탄산수 부탁드려요.",
            "meaning": "Sparkling water, please.",
            "feedback": "The attendant would bring sparkling water."
          },
          {
            "text": "오렌지 주스 부탁드려요.",
            "meaning": "Orange juice, please.",
            "feedback": "The attendant hears your requested drink."
          },
          {
            "text": "음료는 안 마실게요.",
            "meaning": "I won't have a drink.",
            "feedback": "This declines all drinks."
          }
        ]
      },
      {
        "id": "kr-post-02",
        "scene": "hotel",
        "goal": "Say that the booking is under the name Jisoo Choi.",
        "prompt": "예약 확인 도와드릴게요. 어느 분 성함으로 되어 있나요?",
        "tip": "예약자 is the person listed on the reservation. The desk needs that person's name.",
        "correct": 2,
        "options": [
          {
            "text": "저녁에 체크인하려고요.",
            "meaning": "I am planning to check in this evening.",
            "feedback": "That gives a time but does not identify the booking."
          },
          {
            "text": "김지수로 예약했어요.",
            "meaning": "I booked under Jisoo Kim.",
            "feedback": "This gives the wrong surname for the requested booking."
          },
          {
            "text": "예약자는 최지수입니다.",
            "meaning": "The reservation is under Jisoo Choi.",
            "feedback": "The desk can look up that full name."
          }
        ]
      },
      {
        "id": "kr-post-03",
        "scene": "restaurant",
        "goal": "Order one soybean paste stew.",
        "prompt": "메뉴 정하셨으면 주문 도와드릴게요.",
        "tip": "하나 is a common counter when ordering one item from a menu.",
        "correct": 0,
        "options": [
          {
            "text": "된장찌개 하나 부탁드려요.",
            "meaning": "One soybean paste stew, please.",
            "feedback": "The server hears the right dish and quantity."
          },
          {
            "text": "된장찌개 두 개 부탁드려요.",
            "meaning": "Two soybean paste stews, please.",
            "feedback": "The server hears two orders."
          },
          {
            "text": "순두부찌개 하나 부탁드려요.",
            "meaning": "One soft tofu stew, please.",
            "feedback": "This orders a different stew."
          }
        ]
      }
    ]
  },
  "jp": {
    "name": "Japan",
    "lang": "ja-JP",
    "characters": {
      "flight": {
        "name": "あかり",
        "role": "客室乗務員"
      },
      "hotel": {
        "name": "けんた",
        "role": "ホテルのフロントスタッフ"
      },
      "restaurant": {
        "name": "みお",
        "role": "店員"
      }
    },
    "pre": [
      {
        "id": "jp-pre-01",
        "scene": "flight",
        "goal": "Ask for water.",
        "prompt": "お飲み物は何になさいますか？",
        "tip": "ください is a polite way to ask for something. お水 is the common polite word for water.",
        "correct": 2,
        "options": [
          {
            "text": "コーヒーをください。",
            "meaning": "Coffee, please.",
            "feedback": "The attendant hears a request for coffee."
          },
          {
            "text": "今はいりません。",
            "meaning": "I don't need anything right now.",
            "feedback": "This declines the offer."
          },
          {
            "text": "お水をください。",
            "meaning": "Water, please.",
            "feedback": "The attendant hears a direct, polite request for water."
          }
        ]
      },
      {
        "id": "jp-pre-02",
        "scene": "hotel",
        "goal": "Say that the reservation is under the name Yuki Aoki.",
        "prompt": "ご予約のお名前をお伺いしてもよろしいですか？",
        "tip": "〜の名前で予約しています means the booking is under that name.",
        "correct": 0,
        "options": [
          {
            "text": "青木ゆきの名前で予約しています。",
            "meaning": "The reservation is under Yuki Aoki.",
            "feedback": "The desk has the exact name to look up."
          },
          {
            "text": "昨日予約しました。",
            "meaning": "I booked yesterday.",
            "feedback": "The desk hears when you booked, but still needs the name."
          },
          {
            "text": "予約の確認メールをお見せしましょうか？",
            "meaning": "Would you like to see my confirmation email?",
            "feedback": "This offers the email, leaving the name unstated."
          }
        ]
      },
      {
        "id": "jp-pre-03",
        "scene": "restaurant",
        "goal": "Order one bowl of ramen.",
        "prompt": "ご注文はお決まりですか？",
        "tip": "ひとつ can mean one order of a dish.",
        "correct": 1,
        "options": [
          {
            "text": "ラーメンを二つお願いします。",
            "meaning": "Two bowls of ramen, please.",
            "feedback": "The server hears two orders."
          },
          {
            "text": "ラーメンを一つお願いします。",
            "meaning": "One bowl of ramen, please.",
            "feedback": "The server hears the dish and the right quantity."
          },
          {
            "text": "うどんを一つお願いします。",
            "meaning": "One bowl of udon, please.",
            "feedback": "This orders a different noodle dish."
          }
        ]
      }
    ],
    "practice": [
      {
        "id": "jp-practice-01",
        "scene": "flight",
        "goal": "Choose apple juice when offered apple juice or green tea.",
        "prompt": "りんごジュースと緑茶がございますが、どちらになさいますか？",
        "tip": "〜にします states a choice. どちら asks which of two options you prefer.",
        "correct": 0,
        "options": [
          {
            "text": "りんごジュースにします。",
            "meaning": "I'll have apple juice.",
            "feedback": "The attendant hears your choice of juice."
          },
          {
            "text": "緑茶にします。",
            "meaning": "I'll have green tea.",
            "feedback": "This picks the other drink."
          },
          {
            "text": "どちらでも大丈夫です。",
            "meaning": "Either is fine.",
            "feedback": "This leaves the choice open."
          }
        ]
      },
      {
        "id": "jp-practice-02",
        "scene": "flight",
        "goal": "Ask for a blanket.",
        "prompt": "ほかに何か必要なものはございますか？",
        "tip": "毛布 (もうふ) means blanket. 一枚 (いちまい) counts a blanket as a flat item.",
        "correct": 1,
        "options": [
          {
            "text": "枕を一ついただけますか？",
            "meaning": "Could I have a pillow?",
            "feedback": "The attendant hears a request for a pillow."
          },
          {
            "text": "毛布を一枚いただけますか？",
            "meaning": "Could I have a blanket?",
            "feedback": "The attendant hears the item and quantity."
          },
          {
            "text": "お水をもう一杯いただけますか？",
            "meaning": "Could I have another glass of water?",
            "feedback": "This asks for another drink."
          }
        ]
      },
      {
        "id": "jp-practice-03",
        "scene": "flight",
        "goal": "Politely decline the snack.",
        "prompt": "おやつはいかがですか？",
        "tip": "結構です can decline an offer politely. Adding ありがとうございます softens it.",
        "correct": 2,
        "options": [
          {
            "text": "はい、一つお願いします。",
            "meaning": "Yes, one please.",
            "feedback": "The attendant will hand you a snack."
          },
          {
            "text": "どんなものがありますか？",
            "meaning": "What kinds do you have?",
            "feedback": "This asks what is offered."
          },
          {
            "text": "結構です。ありがとうございます。",
            "meaning": "No, thank you.",
            "feedback": "In this exchange, the attendant hears a polite refusal."
          }
        ]
      },
      {
        "id": "jp-practice-04",
        "scene": "hotel",
        "goal": "Say that you will stay two nights.",
        "prompt": "何泊のご予定ですか？",
        "tip": "Count hotel nights with 泊. 二泊 (にはく) means two nights.",
        "correct": 0,
        "options": [
          {
            "text": "二泊の予定です。",
            "meaning": "I plan to stay two nights.",
            "feedback": "The desk hears the requested length of stay."
          },
          {
            "text": "一泊の予定です。",
            "meaning": "I plan to stay one night.",
            "feedback": "The desk hears one night."
          },
          {
            "text": "明日の朝に着く予定です。",
            "meaning": "I plan to arrive tomorrow morning.",
            "feedback": "This gives an arrival time and leaves the length of stay open."
          }
        ]
      },
      {
        "id": "jp-practice-05",
        "scene": "hotel",
        "goal": "Ask for a room away from the elevator if possible.",
        "prompt": "お部屋について何かご希望はありますか？",
        "tip": "できれば means if possible. から離れた means away from.",
        "correct": 1,
        "options": [
          {
            "text": "できればエレベーターの近くの部屋をお願いします。",
            "meaning": "A room near the elevator if possible, please.",
            "feedback": "This requests a room close to the elevator."
          },
          {
            "text": "できればエレベーターから離れた部屋をお願いします。",
            "meaning": "A room away from the elevator if possible, please.",
            "feedback": "The desk hears the location you want."
          },
          {
            "text": "できれば景色のいい部屋をお願いします。",
            "meaning": "A room with a good view if possible, please.",
            "feedback": "This asks for a view and says nothing about the elevator."
          }
        ]
      },
      {
        "id": "jp-practice-06",
        "scene": "hotel",
        "goal": "Say the reservation is under Hana Suzuki.",
        "prompt": "ご予約を確認します。お名前をお願いします。",
        "tip": "Say the booking name, then で予約しています to tell the desk which name to look up.",
        "correct": 2,
        "options": [
          {
            "text": "昨日の夜に予約しました。",
            "meaning": "I booked last night.",
            "feedback": "This gives the booking time but leaves out the name."
          },
          {
            "text": "青木はなで予約しています。",
            "meaning": "I booked under Hana Aoki.",
            "feedback": "The given name is right, but the surname is different."
          },
          {
            "text": "鈴木はなで予約しています。",
            "meaning": "I booked under Hana Suzuki.",
            "feedback": "The desk can look up the reservation under that full name."
          }
        ]
      },
      {
        "id": "jp-practice-07",
        "scene": "restaurant",
        "goal": "Ask for the sauce on the side.",
        "prompt": "ソースはどうなさいますか？",
        "tip": "別添え (べつぞえ) means served separately.",
        "correct": 0,
        "options": [
          {
            "text": "ソースは別添えでお願いします。",
            "meaning": "Sauce on the side, please.",
            "feedback": "The server can bring the sauce separately."
          },
          {
            "text": "ソースは抜きでお願いします。",
            "meaning": "No sauce, please.",
            "feedback": "This asks the server to omit the sauce."
          },
          {
            "text": "ソースは多めでお願いします。",
            "meaning": "Extra sauce, please.",
            "feedback": "This asks for more sauce rather than asking for it separately."
          }
        ]
      },
      {
        "id": "jp-practice-08",
        "scene": "restaurant",
        "goal": "Ask whether you can get the food to go.",
        "prompt": "店内でお召し上がりですか？",
        "tip": "持ち帰り (もちかえり) means takeaway. できますか asks whether it is possible.",
        "correct": 1,
        "options": [
          {
            "text": "店内でお願いします。",
            "meaning": "I'll eat here, please.",
            "feedback": "The server hears that you want to dine in."
          },
          {
            "text": "持ち帰りはできますか？",
            "meaning": "Can I get it to go?",
            "feedback": "The server can confirm whether takeaway is available."
          },
          {
            "text": "席は空いていますか？",
            "meaning": "Is there a seat available?",
            "feedback": "This asks about seating."
          }
        ]
      },
      {
        "id": "jp-practice-09",
        "scene": "restaurant",
        "goal": "Order one bowl of udon.",
        "prompt": "お決まりでしたら、ご注文をどうぞ。",
        "tip": "一つ (ひとつ) is one order. 二つ (ふたつ) is two.",
        "correct": 2,
        "options": [
          {
            "text": "うどんを二つください。",
            "meaning": "Two bowls of udon, please.",
            "feedback": "The server hears the right dish and two orders."
          },
          {
            "text": "そばを一つください。",
            "meaning": "One bowl of soba, please.",
            "feedback": "The server hears one order of a different noodle dish."
          },
          {
            "text": "うどんを一つください。",
            "meaning": "One bowl of udon, please.",
            "feedback": "The server hears one order of udon."
          }
        ]
      }
    ],
    "post": [
      {
        "id": "jp-post-01",
        "scene": "flight",
        "goal": "Ask for green tea.",
        "prompt": "お飲み物をお持ちします。何にしましょうか？",
        "tip": "いただけますか is a polite way to ask whether you could have something.",
        "correct": 0,
        "options": [
          {
            "text": "緑茶をいただけますか？",
            "meaning": "Could I have green tea?",
            "feedback": "The attendant hears a request for green tea."
          },
          {
            "text": "オレンジジュースをいただけますか？",
            "meaning": "Could I have orange juice?",
            "feedback": "This requests a different drink."
          },
          {
            "text": "飲み物は結構です。",
            "meaning": "No drink, thank you.",
            "feedback": "The attendant hears that you are declining the offer."
          }
        ]
      },
      {
        "id": "jp-post-02",
        "scene": "hotel",
        "goal": "Say that the booking is under the name Rina Tanaka.",
        "prompt": "どなたのお名前でご予約ですか？",
        "tip": "名前 + で can identify the name used for a reservation. 田中りなです would also work in this context.",
        "correct": 1,
        "options": [
          {
            "text": "朝食付きで予約しました。",
            "meaning": "I booked with breakfast included.",
            "feedback": "That tells the desk what the booking includes while leaving the name unstated."
          },
          {
            "text": "田中りなで予約を入れています。",
            "meaning": "The reservation is under Rina Tanaka.",
            "feedback": "The desk hears the exact name to look up."
          },
          {
            "text": "佐藤りなの名前で予約しています。",
            "meaning": "The reservation is under Rina Sato.",
            "feedback": "This gives the wrong surname for the requested booking."
          }
        ]
      },
      {
        "id": "jp-post-03",
        "scene": "restaurant",
        "goal": "Order one curry rice.",
        "prompt": "では、ご注文をお伺いします。",
        "tip": "一人前 (いちにんまえ) means one serving.",
        "correct": 2,
        "options": [
          {
            "text": "カレーライスを二人前ください。",
            "meaning": "Two servings of curry rice, please.",
            "feedback": "The server hears two servings."
          },
          {
            "text": "オムライスを一人前ください。",
            "meaning": "One serving of omelette rice, please.",
            "feedback": "This orders a different rice dish."
          },
          {
            "text": "カレーライスを一人前ください。",
            "meaning": "One serving of curry rice, please.",
            "feedback": "The server hears the right dish and quantity."
          }
        ]
      }
    ]
  },
  "cn": {
    "name": "China",
    "lang": "zh-CN",
    "characters": {
      "flight": {
        "name": "小雅",
        "role": "乘务员"
      },
      "hotel": {
        "name": "明宇",
        "role": "酒店前台"
      },
      "restaurant": {
        "name": "晓丹",
        "role": "餐厅服务员"
      }
    },
    "pre": [
      {
        "id": "cn-pre-01",
        "scene": "flight",
        "goal": "Ask for a cup of water.",
        "prompt": "您好，请问您想喝点什么？",
        "tip": "请给我 (qǐng gěi wǒ) makes a polite request. 一杯 (yì bēi) means one cup or glass.",
        "correct": 0,
        "options": [
          {
            "text": "请给我一杯水。",
            "meaning": "A cup of water, please.",
            "feedback": "The attendant hears that you want water."
          },
          {
            "text": "请给我一杯咖啡。",
            "meaning": "A cup of coffee, please.",
            "feedback": "This orders coffee."
          },
          {
            "text": "不用了，谢谢。",
            "meaning": "No, thank you.",
            "feedback": "The attendant hears that you are declining the drink."
          }
        ]
      },
      {
        "id": "cn-pre-02",
        "scene": "hotel",
        "goal": "Say that the room was booked under Yutong Li.",
        "prompt": "您好，请问您是用哪个名字订的房间？",
        "tip": "用……的名字订 (yòng … de míngzi dìng) means to book under a name.",
        "correct": 1,
        "options": [
          {
            "text": "我是昨天订的。",
            "meaning": "I booked yesterday.",
            "feedback": "That tells the desk when you booked. It still needs the name."
          },
          {
            "text": "我是用李雨桐的名字订的。",
            "meaning": "I booked under Yutong Li.",
            "feedback": "The desk can look up the booking under the right full name."
          },
          {
            "text": "我是用李雨晴的名字订的。",
            "meaning": "I booked under Yuqing Li.",
            "feedback": "The surname matches, but the given name is different."
          }
        ]
      },
      {
        "id": "cn-pre-03",
        "scene": "restaurant",
        "goal": "Order one bowl of beef noodles.",
        "prompt": "您好，您想吃点什么？",
        "tip": "一碗 (yì wǎn) means one bowl. 牛肉面 (niúròumiàn) is beef noodles.",
        "correct": 2,
        "options": [
          {
            "text": "麻烦给我两碗牛肉面。",
            "meaning": "Two bowls of beef noodles, please.",
            "feedback": "This orders the right dish, but the server will bring two bowls."
          },
          {
            "text": "麻烦给我一碗鸡汤面。",
            "meaning": "One bowl of chicken noodle soup, please.",
            "feedback": "The quantity is right. The server hears a different dish."
          },
          {
            "text": "麻烦给我一碗牛肉面。",
            "meaning": "One bowl of beef noodles, please.",
            "feedback": "The server hears the dish and quantity you want."
          }
        ]
      }
    ],
    "practice": [
      {
        "id": "cn-practice-01",
        "scene": "flight",
        "goal": "Choose warm water when offered room-temperature or warm water.",
        "prompt": "您想喝常温水还是温水？",
        "tip": "温水 (wēnshuǐ) is warm water. 常温水 (chángwēnshuǐ) is room-temperature water.",
        "correct": 1,
        "options": [
          {
            "text": "常温水就好，谢谢。",
            "meaning": "Room-temperature water is fine, thanks.",
            "feedback": "The attendant hears the other temperature."
          },
          {
            "text": "温水就好，谢谢。",
            "meaning": "Warm water is fine, thanks.",
            "feedback": "The attendant hears which water you want."
          },
          {
            "text": "都可以，谢谢。",
            "meaning": "Either is fine, thanks.",
            "feedback": "The attendant may bring either option."
          }
        ]
      },
      {
        "id": "cn-practice-02",
        "scene": "flight",
        "goal": "Ask for one blanket.",
        "prompt": "请问您还需要什么吗？",
        "tip": "毯子 (tǎnzi) is a blanket. 一条 (yì tiáo) counts one blanket here.",
        "correct": 2,
        "options": [
          {
            "text": "可以给我一个枕头吗？",
            "meaning": "Could I have a pillow?",
            "feedback": "The attendant hears a request for a pillow."
          },
          {
            "text": "可以再给我一杯水吗？",
            "meaning": "Could I have another cup of water?",
            "feedback": "This asks for another drink."
          },
          {
            "text": "可以给我一条毯子吗？",
            "meaning": "Could I have a blanket?",
            "feedback": "The attendant hears the item and the quantity."
          }
        ]
      },
      {
        "id": "cn-practice-03",
        "scene": "flight",
        "goal": "Politely decline the snack.",
        "prompt": "您要来点小点心吗？",
        "tip": "不用了，谢谢 (bú yòng le, xièxie) is a common way to decline an offer.",
        "correct": 0,
        "options": [
          {
            "text": "不用了，谢谢。",
            "meaning": "No, thank you.",
            "feedback": "The attendant hears that you want to skip the snack."
          },
          {
            "text": "好的，来一份吧。",
            "meaning": "Yes, I'll have one serving.",
            "feedback": "This accepts a snack."
          },
          {
            "text": "请问都有什么？",
            "meaning": "What kinds do you have?",
            "feedback": "This asks about the selection."
          }
        ]
      },
      {
        "id": "cn-practice-04",
        "scene": "hotel",
        "goal": "Ask for a quiet room if possible.",
        "prompt": "您对房间有什么要求吗？",
        "tip": "如果可以的话 (rúguǒ kěyǐ de huà) means if possible. 安静 (ānjìng) means quiet.",
        "correct": 1,
        "options": [
          {
            "text": "如果可以的话，我想要一间能看见江景的房间。",
            "meaning": "A room with a river view, if possible.",
            "feedback": "The desk hears a preference for a view."
          },
          {
            "text": "如果可以的话，我想要一间安静一点的房间。",
            "meaning": "A quieter room, if possible.",
            "feedback": "The desk hears that quiet is your preference."
          },
          {
            "text": "如果可以的话，我想要一间离电梯近一点的房间。",
            "meaning": "A room nearer the elevator, if possible.",
            "feedback": "The desk hears a preference for a convenient location."
          }
        ]
      },
      {
        "id": "cn-practice-05",
        "scene": "hotel",
        "goal": "Say you will stay two nights.",
        "prompt": "请问您打算住几晚？",
        "tip": "晚 (wǎn) counts nights in a hotel. 两晚 (liǎng wǎn) means two nights.",
        "correct": 2,
        "options": [
          {
            "text": "我打算住一晚。",
            "meaning": "I plan to stay one night.",
            "feedback": "The desk hears one night."
          },
          {
            "text": "我今晚才到。",
            "meaning": "I'll arrive this evening.",
            "feedback": "This gives your arrival time. The desk still needs the length of the stay."
          },
          {
            "text": "我打算住两晚。",
            "meaning": "I plan to stay two nights.",
            "feedback": "The desk hears two nights."
          }
        ]
      },
      {
        "id": "cn-practice-06",
        "scene": "hotel",
        "goal": "Say that the reservation is under Zihan Zhang.",
        "prompt": "我帮您查一下预订。请问预订人叫什么名字？",
        "tip": "预订人 (yùdìngrén) is the person whose name is on the reservation.",
        "correct": 0,
        "options": [
          {
            "text": "预订人是张子涵。",
            "meaning": "The reservation is under Zihan Zhang.",
            "feedback": "The desk has the right full name."
          },
          {
            "text": "预订人是陈子涵。",
            "meaning": "The reservation is under Zihan Chen.",
            "feedback": "The given name matches. The surname would lead to a different booking."
          },
          {
            "text": "我订的是双床房。",
            "meaning": "I booked a twin room.",
            "feedback": "This describes the room, leaving the name unstated."
          }
        ]
      },
      {
        "id": "cn-practice-07",
        "scene": "restaurant",
        "goal": "Ask to take your food to go.",
        "prompt": "请问您在这儿吃还是打包带走？",
        "tip": "打包带走 (dǎbāo dàizǒu) means to have the food packed to take away.",
        "correct": 1,
        "options": [
          {
            "text": "我在这儿吃，谢谢。",
            "meaning": "I'll eat here, thanks.",
            "feedback": "The server hears you will dine in."
          },
          {
            "text": "麻烦打包带走，谢谢。",
            "meaning": "To go, please. Thanks.",
            "feedback": "The server hears that the food should be packed for takeaway."
          },
          {
            "text": "请问还有空位吗？",
            "meaning": "Do you have a free table?",
            "feedback": "This asks about seating."
          }
        ]
      },
      {
        "id": "cn-practice-08",
        "scene": "restaurant",
        "goal": "Ask for the sauce on the side.",
        "prompt": "酱汁可以直接浇上去，您看行吗？",
        "tip": "单独放 (dāndú fàng) asks the server to put something separately. 小碟子 (xiǎo diézi) is a small dish.",
        "correct": 2,
        "options": [
          {
            "text": "不要酱汁，谢谢。",
            "meaning": "No sauce, thanks.",
            "feedback": "This asks the server to leave the sauce out completely."
          },
          {
            "text": "可以，多放一点儿。",
            "meaning": "Yes. Add a little extra, please.",
            "feedback": "This asks the server to add more sauce directly."
          },
          {
            "text": "麻烦把酱汁单独放在小碟子里。",
            "meaning": "Please put the sauce on the side.",
            "feedback": "The server hears that the sauce should come separately."
          }
        ]
      },
      {
        "id": "cn-practice-09",
        "scene": "restaurant",
        "goal": "Order one bowl of chicken noodle soup with no chili.",
        "prompt": "您想点哪种面？要辣的吗？",
        "tip": "不要放辣椒 (bú yào fàng làjiāo) asks the kitchen to leave out chili. 一碗 is one bowl.",
        "correct": 0,
        "options": [
          {
            "text": "一碗鸡汤面，不要放辣椒，谢谢。",
            "meaning": "One bowl of chicken noodle soup, no chili, please.",
            "feedback": "The server hears one bowl and the request to leave out chili."
          },
          {
            "text": "两碗鸡汤面，都不要放辣椒。",
            "meaning": "Two bowls of chicken noodle soup, both without chili.",
            "feedback": "This keeps the chili out, but it asks for two bowls."
          },
          {
            "text": "一碗鸡汤面，微辣就好。",
            "meaning": "One bowl of chicken noodle soup, mildly spicy is fine.",
            "feedback": "The dish and amount match. The kitchen would still make it mildly spicy."
          }
        ]
      }
    ],
    "post": [
      {
        "id": "cn-post-01",
        "scene": "flight",
        "goal": "Ask for a cup of orange juice.",
        "prompt": "饮料有茶、咖啡和橙汁，您想喝哪一种？",
        "tip": "我想要 (wǒ xiǎng yào) means I would like. 橙汁 (chéngzhī) is orange juice.",
        "correct": 1,
        "options": [
          {
            "text": "我想要一杯茶，谢谢。",
            "meaning": "I would like a cup of tea, thanks.",
            "feedback": "The attendant hears tea."
          },
          {
            "text": "我想要一杯橙汁，谢谢。",
            "meaning": "I would like a cup of orange juice, thanks.",
            "feedback": "The attendant hears the drink you want."
          },
          {
            "text": "我暂时不喝，谢谢。",
            "meaning": "Nothing to drink for now, thanks.",
            "feedback": "This declines the current offer."
          }
        ]
      },
      {
        "id": "cn-post-02",
        "scene": "hotel",
        "goal": "Say that the reservation is under Yuening Chen.",
        "prompt": "我来帮您办理入住。预订的时候留的是谁的名字？",
        "tip": "留的名字 (liú de míngzi) is the name that was provided.",
        "correct": 2,
        "options": [
          {
            "text": "我住两晚。",
            "meaning": "I am staying two nights.",
            "feedback": "This gives the length of your stay, not the booking name."
          },
          {
            "text": "留的是周悦宁的名字。",
            "meaning": "The name I gave was Yuening Zhou.",
            "feedback": "The given name matches. The surname is different."
          },
          {
            "text": "留的是陈悦宁的名字。",
            "meaning": "The name I gave was Yuening Chen.",
            "feedback": "The desk hears the correct full name."
          }
        ]
      },
      {
        "id": "cn-post-03",
        "scene": "restaurant",
        "goal": "Order one plate of egg fried rice.",
        "prompt": "您选好了吗？可以点菜了。",
        "tip": "一份 (yí fèn) means one serving. 蛋炒饭 (dànchǎofàn) is egg fried rice.",
        "correct": 0,
        "options": [
          {
            "text": "我点一份蛋炒饭，谢谢。",
            "meaning": "One serving of egg fried rice, please.",
            "feedback": "The server hears one serving of the right dish."
          },
          {
            "text": "我点两份蛋炒饭，谢谢。",
            "meaning": "Two servings of egg fried rice, please.",
            "feedback": "The dish is right, but the server would bring two servings."
          },
          {
            "text": "我点一份白米饭，谢谢。",
            "meaning": "One serving of plain rice, please.",
            "feedback": "This orders plain rice rather than fried rice."
          }
        ]
      }
    ]
  }
};
