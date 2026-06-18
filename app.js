/* -------------------------------------------------------------
   2026 Connect Retreat Bilingual Web App - app.js
   Responsive interactive questionnaire & scoring system
------------------------------------------------------------- */

// --- 1. QUIZ QUESTIONS DATASETS ---

const LOVE_LANGUAGES_QUESTIONS = [
  {
    id: 1,
    pair: "AB",
    optionA: {
      text: {
        en: "I like to receive notes of appreciation.",
        ko: "누군가 나에게 고맙다는 메모를 남겨주는 것이 좋습니다."
      },
      type: "A" // Words of Affirmation
    },
    optionB: {
      text: {
        en: "I like to spend uninterrupted quality time together.",
        ko: "소중한 사람과 온전히 단둘이 시간을 보내는 것이 좋습니다."
      },
      type: "B" // Quality Time
    }
  },
  {
    id: 2,
    pair: "AC",
    optionA: {
      text: {
        en: "Hearing words of praise makes me feel loved.",
        ko: "칭찬의 말을 들을 때 사랑받고 있음을 느낍니다."
      },
      type: "A" // Words of Affirmation
    },
    optionB: {
      text: {
        en: "I feel loved when I receive a thoughtful gift.",
        ko: "정성 어린 선물을 받을 때 사랑받는다고 느낍니다."
      },
      type: "C" // Receiving Gifts
    }
  },
  {
    id: 3,
    pair: "AD",
    optionA: {
      text: {
        en: "It feels great when someone says they appreciate me.",
        ko: "누군가 나를 정말 고맙게 생각한다고 말해줄 때 큰 힘이 됩니다."
      },
      type: "A" // Words of Affirmation
    },
    optionB: {
      text: {
        en: "I feel loved when someone helps me with a task or chore.",
        ko: "누군가 나를 도와 집안일이나 번거로운 일을 대신 해결해 줄 때 사랑을 느낍니다."
      },
      type: "D" // Acts of Service
    }
  },
  {
    id: 4,
    pair: "AE",
    optionA: {
      text: {
        en: "Friendly words of encouragement lift my spirits.",
        ko: "따뜻한 격려의 말을 들으면 기분이 밝아집니다."
      },
      type: "A" // Words of Affirmation
    },
    optionB: {
      text: {
        en: "A warm hug from someone close makes me feel secure.",
        ko: "소중한 사람이 나를 꼭 안아주면 마음이 놓이고 행복해집니다."
      },
      type: "E" // Physical Touch
    }
  },
  {
    id: 5,
    pair: "BC",
    optionA: {
      text: {
        en: "I enjoy taking long, quiet walks or having deep talks with someone.",
        ko: "단둘이 조용히 산책을 하거나 깊은 이야기를 나누는 시간이 정말 좋습니다."
      },
      type: "B" // Quality Time
    },
    optionB: {
      text: {
        en: "I value receiving gifts that show someone was thinking of me.",
        ko: "나를 생각하며 고른 선물을 받으면 깊은 감동을 받습니다."
      },
      type: "C" // Receiving Gifts
    }
  },
  {
    id: 6,
    pair: "BD",
    optionA: {
      text: {
        en: "I love when we do activities together, just the two of us.",
        ko: "우리 둘이서만 함께 어떤 활동을 같이 하는 것이 즐겁습니다."
      },
      type: "B" // Quality Time
    },
    optionB: {
      text: {
        en: "I appreciate it when someone does practical favors to ease my day.",
        ko: "내 하루를 덜어주기 위해 실질적인 심부름이나 배려를 해줄 때 고마움을 느낍니다."
      },
      type: "D" // Acts of Service
    }
  },
  {
    id: 7,
    pair: "BE",
    optionA: {
      text: {
        en: "Getting undivided attention from someone I care about is very important.",
        ko: "나를 향한 온전한 주의와 관심이 무척 중요합니다."
      },
      type: "B" // Quality Time
    },
    optionB: {
      text: {
        en: "I feel loved when we sit close and touch (like holding hands).",
        ko: "손을 잡거나 어깨를 기대는 등 신체적으로 가까이 접촉해 있을 때 사랑을 느낍니다."
      },
      type: "E" // Physical Touch
    }
  },
  {
    id: 8,
    pair: "CD",
    optionA: {
      text: {
        en: "Receiving unexpected gifts brings a smile to my face.",
        ko: "생각지도 못한 뜻밖의 선물을 받으면 얼굴에 미소가 지어집니다."
      },
      type: "C" // Receiving Gifts
    },
    optionB: {
      text: {
        en: "Doing things for me is the best way to show me you care.",
        ko: "나를 위해 필요한 일을 직접 실천해 주는 것이야말로 최고의 애정 표현입니다."
      },
      type: "D" // Acts of Service
    }
  },
  {
    id: 9,
    pair: "CE",
    optionA: {
      text: {
        en: "I keep gifts as precious reminders of someone's love.",
        ko: "사람들이 나에게 준 선물을 그들의 사랑을 떠올리게 하는 소중한 추억으로 간직합니다."
      },
      type: "C" // Receiving Gifts
    },
    optionB: {
      text: {
        en: "Holding hands or walking arm-in-arm feels highly comforting.",
        ko: "손을 잡거나 팔짱을 끼고 걷는 것은 나에게 큰 위로와 기쁨을 줍니다."
      },
      type: "E" // Physical Touch
    }
  },
  {
    id: 10,
    pair: "DE",
    optionA: {
      text: {
        en: "I feel loved when someone cooks a meal or does a chore to help me.",
        ko: "나를 돕기 위해 음식을 만들어주거나 청소를 해주는 행동에서 사랑을 느낍니다."
      },
      type: "D" // Acts of Service
    },
    optionB: {
      text: {
        en: "I love to receive physical affection like pats on the back or hugs.",
        ko: "등을 토닥여주거나 꼭 안아주는 신체적인 스킨십이 좋습니다."
      },
      type: "E" // Physical Touch
    }
  },
  {
    id: 11,
    pair: "AB",
    optionA: {
      text: {
        en: "Sincere compliments from people mean a lot to me.",
        ko: "진심이 담긴 칭찬의 말을 들을 때 큰 기쁨을 느낍니다."
      },
      type: "A"
    },
    optionB: {
      text: {
        en: "I feel closest to someone when we are talking and sharing together.",
        ko: "대화를 나누고 속마음을 털어놓을 때 상대방과 가장 가깝게 연결되어 있다고 느낍니다."
      },
      type: "B"
    }
  },
  {
    id: 12,
    pair: "AC",
    optionA: {
      text: {
        en: "Hearing that I did a good job makes me feel appreciated.",
        ko: "'참 잘했어'라는 인정의 말을 들으면 내 가치를 알아준 것 같아 뿌듯합니다."
      },
      type: "A"
    },
    optionB: {
      text: {
        en: "The effort and thought behind a gift are what make it special.",
        ko: "선물의 가격보다 그것을 고르고 준비한 정성과 시간에서 특별함을 느낍니다."
      },
      type: "C"
    }
  },
  {
    id: 13,
    pair: "AD",
    optionA: {
      text: {
        en: "Written cards or letters of encouragement touch my heart deeply.",
        ko: "손편지나 격려의 카드를 받으면 마음이 깊이 감동합니다."
      },
      type: "A"
    },
    optionB: {
      text: {
        en: "I feel loved when someone takes care of a task I was stressing about.",
        ko: "내가 스트레스받아 하던 일을 누군가 대신 척척 처리해 줄 때 사랑받고 있음을 느낍니다."
      },
      type: "D"
    }
  },
  {
    id: 14,
    pair: "AE",
    optionA: {
      text: {
        en: "I love it when someone tells me I look nice or appreciates my qualities.",
        ko: "내 외모나 성품에 대해 칭찬의 말을 해줄 때 기분이 참 좋습니다."
      },
      type: "A"
    },
    optionB: {
      text: {
        en: "Sitting close to someone I love on the couch feels highly satisfying.",
        ko: "소파에 나란히 앉아 어깨를 맞대고 대화를 나눌 때 깊은 유대감을 느낍니다."
      },
      type: "E"
    }
  },
  {
    id: 15,
    pair: "BC",
    optionA: {
      text: {
        en: "Just being in the same room and hanging out together makes me feel connected.",
        ko: "같은 공간에서 그냥 함께 편하게 있거나 시간을 보내는 것만으로도 가깝게 느껴집니다."
      },
      type: "B"
    },
    optionB: {
      text: {
        en: "I feel loved when someone brings me a souvenir from a trip they took.",
        ko: "여행지에서 내 생각이 나서 챙겨왔다며 기념품을 건넬 때 사랑받는다고 느낍니다."
      },
      type: "C"
    }
  },
  {
    id: 16,
    pair: "BD",
    optionA: {
      text: {
        en: "Going on a special date or outing makes me feel valued.",
        ko: "특별한 데이트나 나들이를 함께 계획하고 나설 때 내가 존중받고 있음을 느낍니다."
      },
      type: "B"
    },
    optionB: {
      text: {
        en: "I feel loved when someone fixes something that was broken for me.",
        ko: "고장 난 물건을 나를 위해 묵묵히 고쳐주는 뒷모습에서 사랑을 발견합니다."
      },
      type: "D"
    }
  },
  {
    id: 17,
    pair: "BE",
    optionA: {
      text: {
        en: "Sincere, eye-to-eye conversations with undivided attention are invaluable.",
        ko: "눈을 맞추며 딴짓하지 않고 진솔한 이야기를 나눌 수 있는 시간은 무엇과도 바꿀 수 없습니다."
      },
      type: "B"
    },
    optionB: {
      text: {
        en: "A simple touch on the shoulder or arm makes me feel loved.",
        ko: "대화 도중 가볍게 어깨나 팔을 만지는 스킨십에서 친밀함과 사랑을 느낍니다."
      },
      type: "E"
    }
  },
  {
    id: 18,
    pair: "CD",
    optionA: {
      text: {
        en: "I love receiving beautifully wrapped packages.",
        ko: "예쁘게 포장된 선물을 뜯어보는 설렘과 행복이 좋습니다."
      },
      type: "C"
    },
    optionB: {
      text: {
        en: "I feel loved when someone runs an errand for me when I am busy.",
        ko: "내가 너무 바쁠 때 대신 심부름을 다녀와 주는 배려에서 감동을 받습니다."
      },
      type: "D"
    }
  },
  {
    id: 19,
    pair: "CE",
    optionA: {
      text: {
        en: "Getting a small token of affection makes me feel remembered.",
        ko: "작고 소박한 것이라도 선물을 받으면 내가 잊혀지지 않고 기억되고 있음을 깨닫습니다."
      },
      type: "C"
    },
    optionB: {
      text: {
        en: "I appreciate public displays of affection, like holding hands in public.",
        ko: "밖에서 걸어갈 때 자연스럽게 손을 잡아주며 걷는 친밀한 터치가 좋습니다."
      },
      type: "E"
    }
  },
  {
    id: 20,
    pair: "DE",
    optionA: {
      text: {
        en: "Helping me carry heavy bags or wash dishes shows me real love.",
        ko: "무거운 짐을 같이 들어주거나 설거지를 돕는 실질적인 가사 분담에서 깊은 고마움을 느낍니다."
      },
      type: "D"
    },
    optionB: {
      text: {
        en: "Hugs, kisses, and physical closeness are vital to my relationship.",
        ko: "따뜻한 포용과 손잡기 같은 신체적 교감이 관계에서 절대적으로 필요합니다."
      },
      type: "E"
    }
  },
  {
    id: 21,
    pair: "AB",
    optionA: {
      text: {
        en: "Hearing 'Thank you for being there for me' makes me feel valued.",
        ko: "'내 곁에 있어 줘서 고마워'라는 말을 들을 때 가장 행복합니다."
      },
      type: "A"
    },
    optionB: {
      text: {
        en: "I love when we share a meal together without phone distractions.",
        ko: "휴대전화를 치워두고 온전히 서로의 대화에 집중하며 식사하는 시간이 정말 즐겁습니다."
      },
      type: "B"
    }
  },
  {
    id: 22,
    pair: "AC",
    optionA: {
      text: {
        en: "I feel loved when someone speaks to me with a kind, gentle tone.",
        ko: "친절하고 부드러운 말투로 조근조근 이야기해 줄 때 존중받고 사랑받는다고 느낍니다."
      },
      type: "A"
    },
    optionB: {
      text: {
        en: "Receiving a gift that I've wanted for a long time makes me feel seen.",
        ko: "내가 오랫동안 갖고 싶어 했던 것을 기억해 두었다가 선물해 줄 때 감동합니다."
      },
      type: "C"
    }
  },
  {
    id: 23,
    pair: "AD",
    optionA: {
      text: {
        en: "Validation of my achievements or character by others is encouraging.",
        ko: "내 성과나 노력에 대해 아낌없이 인정하고 칭찬해 줄 때 날아갈 듯 기쁩니다."
      },
      type: "A"
    },
    optionB: {
      text: {
        en: "I feel loved when someone takes care of planning a trip or event for us.",
        ko: "모임이나 여행의 귀찮은 계획 단계를 누군가 도맡아 꼼꼼히 정리해 줄 때 무척 고맙습니다."
      },
      type: "D"
    }
  },
  {
    id: 24,
    pair: "AE",
    optionA: {
      text: {
        en: "Receiving a text telling me someone is thinking of me brightens my day.",
        ko: "낮에 문득 '생각나서 문자 보낸다'는 다정한 연락을 받으면 큰 위로가 됩니다."
      },
      type: "A"
    },
    optionB: {
      text: {
        en: "Placing a hand on my knee or back during a stressful moment helps me calm down.",
        ko: "스트레스를 받는 순간 무릎이나 등을 가만히 쓸어내려 주는 따뜻한 손길에 안심이 됩니다."
      },
      type: "E"
    }
  },
  {
    id: 25,
    pair: "BC",
    optionA: {
      text: {
        en: "I cherish sharing a hobby or interest and doing it together.",
        ko: "공동의 취미나 관심사를 공유하며 함께 배우고 즐기는 시간이 소중합니다."
      },
      type: "B"
    },
    optionB: {
      text: {
        en: "Even a handmade card or small gift shows me how much you care.",
        ko: "직접 쓴 카드나 손으로 만든 투박한 선물도 나에게는 커다란 사랑으로 다가옵니다."
      },
      type: "C"
    }
  },
  {
    id: 26,
    pair: "BD",
    optionA: {
      text: {
        en: "Taking a weekend trip together makes me feel loved.",
        ko: "주말에 함께 훌쩍 여행을 떠나 온전히 함께하는 시간을 누릴 때 가슴이 설렙니다."
      },
      type: "B"
    },
    optionB: {
      text: {
        en: "I feel loved when someone makes a cup of coffee or tea for me.",
        ko: "나를 위해 따뜻한 차나 커피 한 잔을 내려 가져다주는 일상적인 배려가 좋습니다."
      },
      type: "D"
    }
  },
  {
    id: 27,
    pair: "BE",
    optionA: {
      text: {
        en: "Going out for a coffee together just to catch up is my favorite thing.",
        ko: "근황을 나누기 위해 둘이서 조용히 카페에 앉아 차를 마시는 시간이 참 즐겁습니다."
      },
      type: "B"
    },
    optionB: {
      text: {
        en: "Hugging for a long moment when saying hello or goodbye makes me feel loved.",
        ko: "만날 때와 헤어질 때 가볍게 안는 것보다 꼭 오랫동안 안아줄 때 사랑이 깊어짐을 느낍니다."
      },
      type: "E"
    }
  },
  {
    id: 28,
    pair: "CD",
    optionA: {
      text: {
        en: "I love the surprise element of receiving gifts.",
        ko: "어떤 선물일까 궁금해하며 열어보는 놀라움과 서프라이즈의 경험이 즐겁습니다."
      },
      type: "C"
    },
    optionB: {
      text: {
        en: "I feel loved when someone fills up my car's gas tank or cleans my desk.",
        ko: "차에 기름을 채워주거나 내 책상을 말끔히 정리해 주는 세심한 지원에서 사랑을 느낍니다."
      },
      type: "D"
    }
  },
  {
    id: 29,
    pair: "CE",
    optionA: {
      text: {
        en: "I feel loved when someone buys me something they saw that reminded them of me.",
        ko: "길을 걷다 내 생각이 나서 샀다며 작은 초콜릿이나 소품을 건넬 때 기쁩니다."
      },
      type: "C"
    },
    optionB: {
      text: {
        en: "Snuggling and being physically close makes me feel incredibly secure.",
        ko: "몸을 웅크리고 서로 꼭 껴안고 있을 때 세상에서 가장 아늑하고 안전하다고 느낍니다."
      },
      type: "E"
    }
  },
  {
    id: 30,
    pair: "DE",
    optionA: {
      text: {
        en: "I feel loved when someone takes on chores I dislike, like taking out the trash.",
        ko: "내가 싫어하는 집안일(쓰레기 버리기 등)을 말없이 조용히 대신 처리해 줄 때 정말 고맙고 사랑스럽습니다."
      },
      type: "D"
    },
    optionB: {
      text: {
        en: "Physical touch is the most direct way I feel emotional connection.",
        ko: "나에게는 말보다 스킨십이 감정적인 교감을 이룰 수 있는 가장 확실하고 직접적인 수단입니다."
      },
      type: "E"
    }
  }
];

const APOLOGY_LANGUAGES_QUESTIONS = [
  {
    id: 1,
    pair: "RA",
    scenario: {
      en: "When someone cancels plans with me at the last minute, I prefer that they...",
      ko: "누군가 마지막 순간에 약속을 취소할 때, 나는 그들이..."
    },
    optionA: {
      text: {
        en: "Express how sorry they are for the disappointment and stress they caused.",
        ko: "자신 때문에 내가 겪었을 실망감과 곤란함에 대해 미안해하며 후회를 표현하는 것"
      },
      type: "R" // Expressing Regret
    },
    optionB: {
      text: {
        en: "Acknowledge that they were irresponsible and made a mistake without excuses.",
        ko: "변명 없이 자신이 불성실했으며 실수를 저질렀음을 스스로 책임을 인정하는 것"
      },
      type: "A" // Accepting Responsibility
    }
  },
  {
    id: 2,
    pair: "RM",
    scenario: {
      en: "If a friend accidentally damages an item that belongs to me, I want to hear...",
      ko: "친구가 내 소중한 물건을 실수로 망가뜨렸을 때, 나는 그들이..."
    },
    optionA: {
      text: {
        en: "How badly they feel about damaging something I care about.",
        ko: "내가 아끼는 물건을 훼손하여 얼마나 속상해하고 가슴 아파하는지 이야기하는 것"
      },
      type: "R" // Expressing Regret
    },
    optionB: {
      text: {
        en: "An immediate offer to repair it or buy me a replacement.",
        ko: "그 자리에서 즉시 수리해 주거나 새것으로 보상해 주겠다고 구체적으로 제안하는 것"
      },
      type: "M" // Making Restitution
    }
  },
  {
    id: 3,
    pair: "RP",
    scenario: {
      en: "If a partner forgets an important milestone or event, I look for them to...",
      ko: "연인이나 배우자가 중요한 기념일이나 약속을 잊었을 때, 나는 그들이..."
    },
    optionA: {
      text: {
        en: "Apologize with deep regret and show sincere empathy for hurting me.",
        ko: "깊은 슬픔과 함께 진심으로 미안해하며 내 서운한 마음에 공감해 주는 것"
      },
      type: "R" // Expressing Regret
    },
    optionB: {
      text: {
        en: "Explain the concrete steps they will take so they never forget again.",
        ko: "다시는 이런 일이 없도록 알림을 설정하는 등 어떻게 행동을 고칠지 약속하는 것"
      },
      type: "P" // Genuinely Repenting
    }
  },
  {
    id: 4,
    pair: "RF",
    scenario: {
      en: "If someone speaks to me in a harsh or disrespectful tone during a discussion...",
      ko: "대화 중 상대방이 내게 거칠고 무례한 말투로 쏘아붙였을 때, 나는 그들이..."
    },
    optionA: {
      text: {
        en: "Express regret for letting their emotions get the best of them.",
        ko: "감정을 조절하지 못하고 나에게 화를 내어 깊이 후회하고 있다고 사과하는 것"
      },
      type: "R" // Expressing Regret
    },
    optionB: {
      text: {
        en: "Humbly ask, 'Will you please forgive me for speaking to you that way?'",
        ko: "겸손하게 '그런 식으로 무례하게 말해서 미안해. 혹시 나를 용서해 줄 수 있겠니?'라고 묻는 것"
      },
      type: "F" // Requesting Forgiveness
    }
  },
  {
    id: 5,
    pair: "AM",
    scenario: {
      en: "If a colleague makes a mistake that causes a delay in my project work...",
      ko: "동료의 실수로 인해 내 프로젝트 업무 처리가 늦어졌을 때, 나는 그들이..."
    },
    optionA: {
      text: {
        en: "Admit their error completely and say, 'I was wrong to let this slide.'",
        ko: "자신의 과실임을 분명히 인정하며 '내가 이 부분을 놓친 잘못이 큽니다'라고 말하는 것"
      },
      type: "A" // Accepting Responsibility
    },
    optionB: {
      text: {
        en: "Offer to work extra hours to help me reconstruct or catch up on the work.",
        ko: "피해를 메우기 위해 본인이 추가 근무를 해서라도 일을 복구해 주겠다고 나서는 것"
      },
      type: "M" // Making Restitution
    }
  },
  {
    id: 6,
    pair: "AP",
    scenario: {
      en: "If someone breaks a serious promise they made to me, I need them to...",
      ko: "누군가 나와 한 신중한 약속을 어겼을 때, 나는 그들이..."
    },
    optionA: {
      text: {
        en: "Take full responsibility and admit they broke my trust.",
        ko: "자신의 잘못을 온전히 짊어지고 신뢰를 깨뜨린 점을 확실히 자백하는 것"
      },
      type: "A" // Accepting Responsibility
    },
    optionB: {
      text: {
        en: "Reassure me they will change their schedule or habits to keep their word next time.",
        ko: "앞으로는 약속을 이행하기 위해 행동이나 계획을 어떻게 바꿀지 증명해 보이는 것"
      },
      type: "P" // Genuinely Repenting
    }
  },
  {
    id: 7,
    pair: "AF",
    scenario: {
      en: "If a family member makes an offensive comment in front of others...",
      ko: "가족이 다른 사람들 앞에서 내게 불쾌한 비하 발언을 했을 때, 나는 그들이..."
    },
    optionA: {
      text: {
        en: "Acknowledge the insensitivity and say, 'I shouldn't have said that.'",
        ko: "그 발언이 무척 사려 깊지 못했음을 인정하며 '내가 그런 말을 하지 말았어야 했다'고 말하는 것"
      },
      type: "A" // Accepting Responsibility
    },
    optionB: {
      text: {
        en: "Ask for my forgiveness directly and show they value our relationship.",
        ko: "'내 말이 너에게 큰 상처를 줬네. 제발 나를 용서해 줄 수 있겠니?'라며 용서를 청하는 것"
      },
      type: "F" // Requesting Forgiveness
    }
  },
  {
    id: 8,
    pair: "MP",
    scenario: {
      en: "If a friend borrows money and forgets to repay it by the agreed deadline...",
      ko: "친구가 돈을 빌려 가고 약속된 기한까지 갚는 것을 잊었을 때, 나는 그들이..."
    },
    optionA: {
      text: {
        en: "Repay it immediately with interest or bring a small gift to compensate.",
        ko: "바로 이자를 더해 변제하거나, 미안한 마음을 담은 작은 성의와 함께 갚는 것"
      },
      type: "M" // Making Restitution
    },
    optionB: {
      text: {
        en: "Set up automatic reminders and promise to manage their finances better.",
        ko: "앞으로는 재정 관리를 철저히 하겠다며 다음부터 밀리지 않기 위한 예방 방안을 말하는 것"
      },
      type: "P" // Genuinely Repenting
    }
  },
  {
    id: 9,
    pair: "MF",
    scenario: {
      en: "If a coworker accidentally deletes a shared digital file I worked on...",
      ko: "동료가 내가 열심히 작업해 둔 공유 파일을 실수로 지웠을 때, 나는 그들이..."
    },
    optionA: {
      text: {
        en: "Spend their own time to rewrite it or help me restore it completely.",
        ko: "자신의 시간을 들여서라도 문서를 대신 작성해 주거나 완전히 복원하려 애쓰는 것"
      },
      type: "M" // Making Restitution
    },
    optionB: {
      text: {
        en: "Humbly ask for my forgiveness for being so thoughtless with my hard work.",
        ko: "'내 부주의로 고생한 결과물을 날려 미안합니다. 부디 저를 용서해 주시겠습니까?'라고 사죄하는 것"
      },
      type: "F" // Requesting Forgiveness
    }
  },
  {
    id: 10,
    pair: "PF",
    scenario: {
      en: "If my partner keeps repeating a behavior that I have expressed hurts me...",
      ko: "내가 상처받는다고 거듭 말했는데도 파트너가 똑같은 부정적 행동을 반복할 때..."
    },
    optionA: {
      text: {
        en: "Lay out a plan to actively change that behavior and show consistent progress.",
        ko: "그 행동을 고치기 위해 적극적으로 노력하겠다며 계획을 세우고 실제 변화를 보여주는 것"
      },
      type: "P" // Genuinely Repenting
    },
    optionB: {
      text: {
        en: "Humbly ask for my forgiveness and acknowledge how difficult they have made things.",
        ko: "내가 얼마나 괴로웠을지 공감하며 고개 숙여 진심으로 용서를 청하는 것"
      },
      type: "F" // Requesting Forgiveness
    }
  },
  {
    id: 11,
    pair: "RA",
    scenario: {
      en: "If someone breaks my trust by sharing a secret I told them in confidence...",
      ko: "내가 비밀로 해달라며 털어놓은 이야기를 누군가 남에게 퍼뜨렸을 때, 나는 그들이..."
    },
    optionA: {
      text: {
        en: "Show genuine remorse and say they feel sick about violating my trust.",
        ko: "신뢰를 저버려 마음이 찢어질 듯 괴롭고 깊이 뉘우치고 있다는 속상함을 털어놓는 것"
      },
      type: "R"
    },
    optionB: {
      text: {
        en: "Admit they behaved wrongly and was completely in the wrong.",
        ko: "신중하지 못하게 말을 옮긴 행위는 전적으로 자기 잘못이었음을 확실하게 시인하는 것"
      },
      type: "A"
    }
  },
  {
    id: 12,
    pair: "RM",
    scenario: {
      en: "If someone spills a drink over my laptop or papers, I want them to...",
      ko: "누군가 내 노트북이나 서류 위에 음료를 쏟았을 때, 나는 그들이..."
    },
    optionA: {
      text: {
        en: "Express how incredibly sorry and bad they feel for the mess and trouble.",
        ko: "이 난장판과 곤란한 상황을 초래한 것에 대해 진심 어린 애통함과 미안함을 표시하는 것"
      },
      type: "R"
    },
    optionB: {
      text: {
        en: "Take the items to clean them or offer to pay for repairs/replacements.",
        ko: "곧바로 서류를 닦거나 수리 및 전자기기 세척 비용을 전액 지불하겠다고 나서는 것"
      },
      type: "M"
    }
  },
  {
    id: 13,
    pair: "RP",
    scenario: {
      en: "If my partner is late for a date and keeps me waiting for a long time, I need...",
      ko: "파트너가 약속 시간에 늦어 나를 오랫동안 밖에서 기다리게 했을 때..."
    },
    optionA: {
      text: {
        en: "A sincere apology showing they understand how frustrating waiting was.",
        ko: "추위나 더위 속에 무작정 서서 기다렸을 내 답답한 심정을 알아주고 미안해하는 것"
      },
      type: "R"
    },
    optionB: {
      text: {
        en: "Them to tell me they will adjust their prep routine to make sure they are early next time.",
        ko: "준비 루틴이나 출발 시각을 조절하여 다음에는 무조건 10분 일찍 도착하겠다고 다짐하는 것"
      },
      type: "P"
    }
  },
  {
    id: 14,
    pair: "RF",
    scenario: {
      en: "If a friend insults my interests or hobby in front of others, I want them to...",
      ko: "친구가 여러 사람들 앞에서 내 취미나 관심사를 대놓고 깎아내렸을 때..."
    },
    optionA: {
      text: {
        en: "Express deep regret for being insensitive and putting down my joy.",
        ko: "내가 좋아하는 것을 비하하여 상처를 입힌 언행을 진심으로 뉘우치는 기색을 보이는 것"
      },
      type: "R"
    },
    optionB: {
      text: {
        en: "Ask me: 'I was terribly rude. Will you forgive me for my arrogance?'",
        ko: "'내가 정말 못되게 굴었어. 내 경솔한 태도를 진심으로 사과하며, 혹시 용서해 줄 수 있겠어?'라고 묻는 것"
      },
      type: "F"
    }
  },
  {
    id: 15,
    pair: "AM",
    scenario: {
      en: "If someone borrows a personal tool and loses it, the best response is...",
      ko: "내 도구나 책을 빌려 갔던 사람이 그것을 분실했을 때, 가장 바라는 대답은..."
    },
    optionA: {
      text: {
        en: "Saying, 'I was careless with your belongings. I take full responsibility.'",
        ko: "'내가 빌려 간 물건을 꼼꼼하게 관리하지 못했습니다. 제 부주의고 잘못입니다'라며 인정하는 것"
      },
      type: "A"
    },
    optionB: {
      text: {
        en: "Saying, 'I have already ordered a replacement online to be delivered to you.'",
        ko: "'똑같은 제품으로 인터넷으로 즉시 주문해 놓았으니 내일 바로 받아보실 수 있습니다'라고 대책을 세우는 것"
      },
      type: "M"
    }
  },
  {
    id: 16,
    pair: "AP",
    scenario: {
      en: "If someone loses their temper and yells at me during an argument, I want them to...",
      ko: "말다툼을 하다가 상대방이 감정이 격해져서 내게 고함을 쳤을 때..."
    },
    optionA: {
      text: {
        en: "Admit they were wrong and that shouting is never acceptable.",
        ko: "목소리를 높인 것은 변명의 여지가 없는 무조건적인 자기 잘못임을 스스로 시인하는 것"
      },
      type: "A"
    },
    optionB: {
      text: {
        en: "Say that in the future, they will step away to cool down instead of yelling.",
        ko: "앞으로는 화가 치밀어 오를 때 소리를 지르기보다 5분간 자리를 피해 진정하고 오겠다고 다짐하는 것"
      },
      type: "P"
    }
  },
  {
    id: 17,
    pair: "AF",
    scenario: {
      en: "If a friend fails to show up to help me move as they promised, I need them to...",
      ko: "이사를 돕기로 철석같이 약속해 두고 당일에 연락도 없이 나타나지 않았을 때..."
    },
    optionA: {
      text: {
        en: "Acknowledge that they let me down and broke their commitment.",
        ko: "약속을 파기하여 나에게 큰 곤경과 실망을 안겨주었음을 자인하는 것"
      },
      type: "A"
    },
    optionB: {
      text: {
        en: "Humbly ask: 'I failed you when you needed me. Can you ever forgive me?'",
        ko: "'가장 힘든 날에 너를 실망시켰어. 정말 면목 없지만 한 번만 용서해 주겠니?'라고 부탁하는 것"
      },
      type: "F"
    }
  },
  {
    id: 18,
    pair: "MP",
    scenario: {
      en: "If someone breaks a piece of equipment I lent them, the best response is...",
      ko: "내가 빌려준 전자기기나 장비를 상대방이 파손했을 때, 바라는 모습은..."
    },
    optionA: {
      text: {
        en: "Taking the item to a service center immediately to repair it at their expense.",
        ko: "본인의 사비로 당장 수리 센터에 맡겨 새것처럼 고쳐다 주려고 동분서주하는 모습"
      },
      type: "M"
    },
    optionB: {
      text: {
        en: "Asking how they can handle it safely next time and learning the precautions.",
        ko: "다시는 망가뜨리지 않도록 올바른 기기 조작법이나 주의 사항을 진지하게 묻고 개선하려는 모습"
      },
      type: "P"
    }
  },
  {
    id: 19,
    pair: "MF",
    scenario: {
      en: "If a coworker takes credit for my idea in a meeting, I need them to...",
      ko: "회의 시간에 동료가 내 아이디어를 가로채 자신의 성과인 양 발표했을 때..."
    },
    optionA: {
      text: {
        en: "Send an email correcting the record to the manager and team.",
        ko: "상사와 팀원들에게 이 아이디어의 진짜 기획자가 나임을 메일로 명확히 정정해서 전파하는 것"
      },
      type: "M" // Making Restitution
    },
    optionB: {
      text: {
        en: "Come to me privately, apologize, and ask if I can forgive their selfishness.",
        ko: "개별적으로 찾아와 이기적인 태도로 상처를 입힌 것을 고백하며 너그럽게 용서해 달라고 부탁하는 것"
      },
      type: "F" // Requesting Forgiveness
    }
  },
  {
    id: 20,
    pair: "PF",
    scenario: {
      en: "If someone repeatedly arrives late to our appointments, I want them to...",
      ko: "상대방이 약속할 때마다 매번 지각을 일삼으며 피해를 줄 때, 나는 그들이..."
    },
    optionA: {
      text: {
        en: "Show a steady change in behavior over the next few weeks by arriving early.",
        ko: "지키지 못할 사과 대신, 앞으로 몇 주 동안 성실하게 약속 장소에 일찍 나와 변화를 증명하는 것"
      },
      type: "P" // Genuinely Repenting
    },
    optionB: {
      text: {
        en: "Acknowledge the pattern of delay and humbly ask for forgiveness.",
        ko: "자신이 지각하는 나쁜 습관을 뉘우치며 진지하게 내게 이해와 용서를 구하는 것"
      },
      type: "F" // Requesting Forgiveness
    }
  }
];

const ANGER_QUESTIONS = [
  {
    id: 1,
    scenario: {
      en: "Choose the statement that most closely describes you.",
      ko: "나를 가장 잘 설명하는 문장을 선택하세요."
    },
    options: [
      {
        text: {
          en: "I have serious arguments with my loved one, sometimes for no reason.",
          ko: "때로는 아무 이유 없이 사랑하는 사람과 심각한 다툼을 벌이곤 합니다."
        },
        type: "A"
      },
      {
        text: {
          en: "I think most people would think I handle my anger well.",
          ko: "대부분의 사람들은 내가 분노를 잘 조절한다고 생각할 것입니다."
        },
        type: "B"
      },
      {
        text: {
          en: "When I am angry with someone, I am quickly and respectfully able to tell him or her why.",
          ko: "누군가에게 화가 났을 때, 나는 그 이유를 상대방에게 정중하고 신속하게 말할 수 있습니다."
        },
        type: "C"
      }
    ]
  },
  {
    id: 2,
    scenario: {
      en: "Choose the statement that most closely describes you.",
      ko: "나를 가장 잘 설명하는 문장을 선택하세요."
    },
    options: [
      {
        text: {
          en: "I’m very good at being quick to talk to someone who offends me so we can work out the issue.",
          ko: "나를 화나게 한 사람에게 빠르게 대화하여 문제를 해결하는 것을 매우 잘합니다."
        },
        type: "C"
      },
      {
        text: {
          en: "I fly off the handle quickly.",
          ko: "나는 화를 쉽게 컥 내며 버럭 하는 편입니다."
        },
        type: "A"
      },
      {
        text: {
          en: "Sometimes it takes me longer than I’d like to get over being angry.",
          ko: "때로는 화가 난 상태에서 벗어나는 데 생각보다 오랜 시간이 걸리기도 합니다."
        },
        type: "B"
      }
    ]
  },
  {
    id: 3,
    scenario: {
      en: "Choose the statement that most closely describes you.",
      ko: "나를 가장 잘 설명하는 문장을 선택하세요."
    },
    options: [
      {
        text: {
          en: "I occasionally feel regret about how I express my anger.",
          ko: "가끔 분노를 표현한 방식에 대해 후회하곤 합니다."
        },
        type: "A"
      },
      {
        text: {
          en: "I simply let bygones be bygones.",
          ko: "나는 그냥 지나간 일은 지나간 일로 털어버립니다."
        },
        type: "C"
      },
      {
        text: {
          en: "I find it very hard to forgive someone who has done me wrong.",
          ko: "나에게 잘못한 사람을 용서하는 것이 매우 어렵게 느껴집니다."
        },
        type: "B"
      }
    ]
  },
  {
    id: 4,
    scenario: {
      en: "Choose the statement that most closely describes you.",
      ko: "나를 가장 잘 설명하는 문장을 선택하세요."
    },
    options: [
      {
        text: {
          en: "Little things don’t bother me very much.",
          ko: "사소한 일에는 크게 신경 쓰지 않거나 화나지 않는 편입니다."
        },
        type: "C"
      },
      {
        text: {
          en: "I wish I had some better strategies or ideas for taking care of the anger I feel.",
          ko: "내가 느끼는 분노를 다스리기 위한 더 나은 전략이나 방법이 있다면 좋겠습니다."
        },
        type: "B"
      },
      {
        text: {
          en: "I take frustration so badly that I can’t put it out of my mind.",
          ko: "좌절감을 너무 크게 느껴서 그 일에 대한 생각을 지우기 어렵습니다."
        },
        type: "A"
      }
    ]
  },
  {
    id: 5,
    scenario: {
      en: "Choose the statement that most closely describes you.",
      ko: "나를 가장 잘 설명하는 문장을 선택하세요."
    },
    options: [
      {
        text: {
          en: "I’ve been so angry at times I couldn’t even remember some of the things I said or did.",
          ko: "가끔 너무 화가 나서 내가 무슨 말을 하거나 행동했는지 기억나지 않을 때가 있습니다."
        },
        type: "A"
      },
      {
        text: {
          en: "I consistently find appropriate outlets for my anger.",
          ko: "나는 분노를 해소할 적절한 통로를 일관되게 찾아냅니다."
        },
        type: "C"
      },
      {
        text: {
          en: "I’m usually able to figure out what it is that makes me angry.",
          ko: "나는 보통 무엇이 나를 화나게 만드는지 스스로 파악할 수 있습니다."
        },
        type: "B"
      }
    ]
  },
  {
    id: 6,
    scenario: {
      en: "Choose the statement that most closely describes you.",
      ko: "나를 가장 잘 설명하는 문장을 선택하세요."
    },
    options: [
      {
        text: {
          en: "I don’t generally like being angry with others.",
          ko: "나는 일반적으로 다른 사람에게 화를 내는 것을 좋아하지 않습니다."
        },
        type: "B"
      },
      {
        text: {
          en: "I have said malicious things about others to get back at them when I am angry.",
          ko: "화가 났을 때 상대방에게 복수하기 위해 심술궂은 말을 한 적이 있습니다."
        },
        type: "A"
      },
      {
        text: {
          en: "I rarely if ever raise my voice in anger.",
          ko: "화가 나도 소리를 높이는 일은 거의 없습니다."
        },
        type: "C"
      }
    ]
  },
  {
    id: 7,
    scenario: {
      en: "Choose the statement that most closely describes you.",
      ko: "나를 가장 잘 설명하는 문장을 선택하세요."
    },
    options: [
      {
        text: {
          en: "I’ve had trouble on the job because of my temper.",
          ko: "내 욱하는 성격 때문에 직장에서 곤란을 겪은 적이 있습니다."
        },
        type: "A"
      },
      {
        text: {
          en: "My temper has caused problems with loved ones, but we usually seem to work it all out.",
          ko: "내 다혈질적인 면이 사랑하는 사람들과 문제를 일으키기도 하지만, 대개는 어떻게든 잘 해결합니다."
        },
        type: "B"
      },
      {
        text: {
          en: "If I have anything to do with it, I don’t let unresolved issues hang in the air with those I care about.",
          ko: "가능하다면 사랑하는 사람들과 미해결된 문제를 앙금으로 남겨두지 않으려 노력합니다."
        },
        type: "C"
      }
    ]
  },
  {
    id: 8,
    scenario: {
      en: "Choose the statement that most closely describes you.",
      ko: "나를 가장 잘 설명하는 문장을 선택하세요."
    },
    options: [
      {
        text: {
          en: "I don’t tend to get in many arguments.",
          ko: "나는 말다툼을 많이 하는 편이 아닙니다."
        },
        type: "C"
      },
      {
        text: {
          en: "Some people are afraid of my bad temper.",
          ko: "몇몇 사람들은 내 나쁜 성질이나 화를 두려워합니다."
        },
        type: "A"
      },
      {
        text: {
          en: "I’ve blurted things out in anger that I knew I needed to apologize for right away.",
          ko: "화가 나서 말을 홧김에 내뱉고는 곧바로 사과해야겠다고 느낀 적이 있습니다."
        },
        type: "B"
      }
    ]
  },
  {
    id: 9,
    scenario: {
      en: "Choose the statement that most closely describes you.",
      ko: "나를 가장 잘 설명하는 문장을 선택하세요."
    },
    options: [
      {
        text: {
          en: "Though it doesn’t always happen, I usually recognize when I’m angry.",
          ko: "늘 그렇지는 않지만, 내가 화가 났을 때 보통 스스로 알아차립니다."
        },
        type: "B"
      },
      {
        text: {
          en: "I have control over how I express my anger in the vast majority of situations.",
          ko: "대부분의 상황에서 분노를 어떻게 표현할지 통제할 수 있습니다."
        },
        type: "C"
      },
      {
        text: {
          en: "I often break things when I’m angry.",
          ko: "화가 나면 물건을 부수곤 합니다."
        },
        type: "A"
      }
    ]
  },
  {
    id: 10,
    scenario: {
      en: "Choose the statement that most closely describes you.",
      ko: "나를 가장 잘 설명하는 문장을 선택하세요."
    },
    options: [
      {
        text: {
          en: "After getting angry, I’m still able to act lovingly toward those around me.",
          ko: "화가 난 후에도 내 주변 사람들에게 여전히 사랑스럽게 대할 수 있습니다."
        },
        type: "C"
      },
      {
        text: {
          en: "I sometimes feel like arguments with my loved ones just lead to more arguments and difficulties.",
          ko: "때로는 사랑하는 이와의 다툼이 더 큰 다툼과 갈등으로 이어지는 것처럼 느껴집니다."
        },
        type: "B"
      },
      {
        text: {
          en: "My anger tends to come out suddenly in strong bursts that often appear uncontrollable to others around me.",
          ko: "내 분노는 갑자기 폭발하듯 튀어나와 다른 사람들이 보기에 조절할 수 없는 것처럼 보입니다."
        },
        type: "A"
      }
    ]
  },
  {
    id: 11,
    scenario: {
      en: "Choose the statement that most closely describes you.",
      ko: "나를 가장 잘 설명하는 문장을 선택하세요."
    },
    options: [
      {
        text: {
          en: "I just keep it to myself when I’m angry.",
          ko: "화가 나면 그냥 마음속에 꾹 눌러 담아 둡니다."
        },
        type: "B"
      },
      {
        text: {
          en: "I am quick to forgive others who have offended me.",
          ko: "나를 서운하게 한 사람을 빠르게 용서하는 편입니다."
        },
        type: "C"
      },
      {
        text: {
          en: "I’m usually able to resolve arguments with other people.",
          ko: "나는 대개 다른 사람들과 갈등을 잘 해결합니다."
        },
        type: "C"
      }
    ]
  },
  {
    id: 12,
    scenario: {
      en: "Choose the statement that most closely describes you.",
      ko: "나를 가장 잘 설명하는 문장을 선택하세요."
    },
    options: [
      {
        text: {
          en: "After an argument, I often find myself wishing I had thought of a better way to respond.",
          ko: "다투고 난 뒤, 더 나은 방법으로 대처했더라면 좋았을 텐데 하고 아쉬워하는 경우가 자주 있습니다."
        },
        type: "B"
      },
      {
        text: {
          en: "People tend to think I overreact when I’m angry.",
          ko: "사람들은 내가 화가 났을 때 과잉 반응한다고 생각하는 경향이 있습니다."
        },
        type: "A"
      },
      {
        text: {
          en: "I work hard to have all the facts before acting on my anger.",
          ko: "나는 분노에 따라 행동하기 전에 사실 관계를 명확히 파악하기 위해 열심히 노력합니다."
        },
        type: "C"
      }
    ]
  }
];

// --- 2. MULTILINGUAL DICTIONARY ---

const TRANSLATIONS = {
  ko: {
    appTitle: "2026 Connect Retreat",
    appSubtitle: "사랑 & 사과의 언어 테스트",
    loveQuizTitle: "사랑의 5가지 언어",
    loveQuizDesc: "나와 상대방이 사랑을 느끼는 방식을 확인해 보세요. (총 30문항)",
    apologyQuizTitle: "사과의 5가지 언어",
    apologyQuizDesc: "어떤 사과를 받을 때 상처가 치유되고 관계가 회복되는지 알아봅니다. (총 20문항)",
    startTest: "테스트 시작하기",
    next: "다음",
    prev: "이전",
    backToHome: "홈으로",
    submit: "결과 보기",
    question: "질문",
    primaryLanguage: "나의 대표 언어",
    scoreBreakdown: "세부 점수 분포",
    retake: "테스트 다시하기",
    share: "결과 복사하기",
    copied: "결과가 클립보드에 복사되었습니다!",
    learnMore: "각 언어에 대해 알아보기",
    languagesExplanations: "언어 가이드북",
    loveExplanationTitle: "사랑의 5가지 언어 소개",
    apologyExplanationTitle: "사과의 5가지 언어 소개",
    infoWords: "인정하는 말 (Words of Affirmation)",
    infoTime: "함께하는 시간 (Quality Time)",
    infoGifts: "선물 (Receiving Gifts)",
    infoService: "봉사 (Acts of Service)",
    infoTouch: "신체 접촉 (Physical Touch)",
    infoRegret: "감정적 후회 표현 (Expressing Regret)",
    infoResponsibility: "책임 인정 (Accepting Responsibility)",
    infoRestitution: "보상/해결책 제시 (Making Restitution)",
    infoRepentance: "계획적인 변화 노력 (Genuinely Repenting)",
    infoForgiveness: "용서 구하기 (Requesting Forgiveness)",
    love_A: "인정하는 말",
    love_B: "함께하는 시간",
    love_C: "선물",
    love_D: "봉사",
    love_E: "신체 접촉",
    apology_R: "감정적 후회 표현",
    apology_A: "책임 인정",
    apology_M: "보상/해결책 제시",
    apology_P: "계획적인 변화 노력",
    apology_F: "용서 구하기",
    angerQuizTitle: "분노 다스리기 평가",
    angerQuizDesc: "내가 분노를 조절하는 성향과 다스리는 상태를 진단해 보세요. (총 12문항)",
    angerLevelConstructive: "건설적인 관리",
    angerLevelImprovement: "보완 필요",
    angerLevelControlsYou: "분노에 지배됨",
    angerScoreBreakdown: "분노 다스리기 점수 분포",
    anger_C: "건설적 관리 (Type C)",
    anger_B: "품음/억제형 (Type B)",
    anger_A: "폭발형 (Type A)",
    manualLinkText: "📖 앱 사용 및 설치 설명서",
    manualModalTitle: "📖 앱 사용 설명서",
    manualContent: `
      <div class="manual-section">
        <h4>📱 모바일 앱 설치 방법 (PWA)</h4>
        <p>리트릿 장소에서 인터넷이 차단되거나 끊겨도 사용할 수 있도록 기기에 앱을 설치할 수 있습니다.</p>
        <ul>
          <li><strong>아이폰 (iOS / Safari):</strong> 하단의 <strong>공유</strong> 아이콘(사각형에 위 화살표)을 누르고 <strong>'홈 화면에 추가'</strong>를 선택합니다.</li>
          <li><strong>안드로이드 (Samsung / Chrome):</strong> 우측 상단의 점 3개 메뉴를 누르고 <strong>'홈 화면에 추가'</strong> 또는 <strong>'앱 설치'</strong>를 선택합니다.</li>
        </ul>
      </div>
      <div class="manual-section">
        <h4>✏️ 테스트 방법 및 활용</h4>
        <p>1. 메인 화면에서 원하는 평가(사랑의 언어, 사과의 언어, 분노 다스리기)의 <strong>'테스트 시작하기'</strong> 버튼을 클릭합니다.</p>
        <p>2. 질문의 선택지 중 자신을 가장 잘 설명하는 문항을 탭하면 자동으로 다음 질문으로 넘어갑니다.</p>
      </div>
      <div class="manual-section">
        <h4>🔗 결과 공유 및 소그룹 나눔</h4>
        <p>테스트 완료 후 결과 대시보드가 표시되면 하단의 <strong>'결과 복사하기'</strong> 버튼을 누르세요. 상세 결과 텍스트가 클립보드에 복사되며, 소그룹 단톡방에 간편하게 붙여넣어 나눌 수 있습니다.</p>
      </div>
      <div class="manual-section">
        <h4>⚡ 오프라인(비행기 모드) 작동 지원</h4>
        <p>본 앱은 한 번 접속하여 로딩을 완료한 후에는 데이터나 와이파이 연결 없이도 모든 질문을 풀고 결과를 산출할 수 있습니다.</p>
      </div>
    `,
    introText: "사랑의 5가지 언어와 사과의 5가지 언어는 관계를 단단하고 건강하게 가꾸는 최고의 지도입니다. 이번 2026 커넥트 리트릿을 통해 서로의 내면을 발견해 보세요.",
    loveLearn: "사랑의 언어 알아보기",
    apologyLearn: "사과의 언어 알아보기",
    angerLearn: "분노 다스리기 알아보기",
    nicknameModalTitle: "닉네임 입력 (익명 권장)",
    nicknameNotice: "이 닉네임은 소그룹 조 편성을 위해 사용됩니다. 실명 외에 본인만 식별 가능한 닉네임이나 난수(예: 생일, 휴대폰 뒷자리) 입력을 적극 권장합니다. 귀하의 입력 데이터는 어떠한 외부 서버로도 전송되지 않으며, 오직 본인 기기 내에만 안전하게 보관됩니다.",
    nicknamePlaceholder: "예: 1004, 초록나무, 길동이",
    startQuizBtn: "테스트 시작",
    nicknameRequired: "닉네임을 입력해 주세요!",
    shareAngerOption: "분노 다스리기 평가 결과 포함",
    shareDetailsOption: "세부 점수 수치 포함",
    facilitatorTitle: "⚙️ 인도자용 도구",
    facilitatorDesc: "조원들의 결과 텍스트들을 모아서 분석하고 자동으로 소그룹 조를 편성합니다.",
    inputResultsPlaceholder: "조원들이 공유한 결과 메시지들을 여기에 모두 붙여넣으세요. (여러 명의 메시지를 연달아 복사/붙여넣기 해도 됩니다)",
    parseResultsBtn: "결과 가져오기 및 분석",
    memberTableTitle: "참가자 성향 목록",
    memberNameCol: "이름/닉네임",
    memberLoveCol: "사랑의 언어",
    memberApologyCol: "사과의 언어",
    memberAngerCol: "분노 등급",
    totalMembers: "총 참가자",
    groupCountLabel: "편성할 조 개수:",
    matchCriteriaLabel: "조 편성 기준:",
    criteriaDiverse: "사랑의 언어가 서로 골고루 섞이게 (추천)",
    criteriaSimilar: "사랑의 언어가 비슷한 사람끼리",
    generateGroupsBtn: "소그룹 조 편성 실행",
    groupsResultTitle: "소그룹 편성 결과",
    copyGroupsBtn: "조 편성 결과 복사",
    groupsCopied: "조 편성 결과가 클립보드에 복사되었습니다!",
    noDataFound: "유효한 결과 텍스트를 찾지 못했습니다. 올바른 복사본인지 확인해 주세요.",
    backBtn: "뒤로 가기"
  },
  en: {
    appTitle: "2026 Connect Retreat",
    appSubtitle: "Love & Apology Languages Quiz",
    loveQuizTitle: "5 Love Languages Test",
    loveQuizDesc: "Discover how you and your loved ones receive and express love. (30 questions)",
    apologyQuizTitle: "5 Apology Languages Test",
    apologyQuizDesc: "Find out what type of apology helps heal your relationship. (20 questions)",
    startTest: "Start Assessment",
    next: "Next",
    prev: "Previous",
    backToHome: "Home",
    submit: "View Results",
    question: "Question",
    primaryLanguage: "Your Primary Language",
    scoreBreakdown: "Score Breakdown",
    retake: "Retake Test",
    share: "Copy Results",
    copied: "Results copied to clipboard!",
    learnMore: "Learn About Languages",
    languagesExplanations: "Language Guidebook",
    loveExplanationTitle: "The 5 Love Languages Explained",
    apologyExplanationTitle: "The 5 Apology Languages Explained",
    infoWords: "Words of Affirmation",
    infoTime: "Quality Time",
    infoGifts: "Receiving Gifts",
    infoService: "Acts of Service",
    infoTouch: "Physical Touch",
    infoRegret: "Expressing Regret",
    infoResponsibility: "Accepting Responsibility",
    infoRestitution: "Making Restitution",
    infoRepentance: "Genuinely Repenting",
    infoForgiveness: "Requesting Forgiveness",
    love_A: "Words of Affirmation",
    love_B: "Quality Time",
    love_C: "Receiving Gifts",
    love_D: "Acts of Service",
    love_E: "Physical Touch",
    apology_R: "Expressing Regret",
    apology_A: "Accepting Responsibility",
    apology_M: "Making Restitution",
    apology_P: "Genuinely Repenting",
    apology_F: "Requesting Forgiveness",
    angerQuizTitle: "Personal Anger Assessment",
    angerQuizDesc: "Evaluate how you manage anger and identify areas for improvement. (12 questions)",
    angerLevelConstructive: "Constructive Management",
    angerLevelImprovement: "Needs Improvement",
    angerLevelControlsYou: "Anger Controls You",
    angerScoreBreakdown: "Anger Assessment Score",
    anger_C: "Constructive (Type C)",
    anger_B: "Implode (Type B)",
    anger_A: "Explode (Type A)",
    manualLinkText: "📖 App Guide & Installation",
    manualModalTitle: "📖 App User Guide",
    manualContent: `
      <div class="manual-section">
        <h4>📱 Install Mobile App (PWA)</h4>
        <p>You can install this app on your phone so it works fully offline at the retreat venue.</p>
        <ul>
          <li><strong>iPhone (iOS / Safari):</strong> Tap the <strong>Share</strong> button and select <strong>'Add to Home Screen'</strong>.</li>
          <li><strong>Android (Chrome):</strong> Tap the menu (three dots) and select <strong>'Add to home screen'</strong> or <strong>'Install app'</strong>.</li>
        </ul>
      </div>
      <div class="manual-section">
        <h4>✏️ Assessment Flow</h4>
        <p>1. Tap <strong>'Start Assessment'</strong> for Love Languages, Apology Languages, or Anger Assessment.</p>
        <p>2. Tap the statement that best describes you to automatically advance to the next question.</p>
      </div>
      <div class="manual-section">
        <h4>🔗 Copy & Share Results</h4>
        <p>On the results screen, tap <strong>'Copy Results'</strong>. This copies a clean summary of your profile to the clipboard, allowing you to easily paste it into your small group chat.</p>
      </div>
      <div class="manual-section">
        <h4>⚡ Full Offline Support</h4>
        <p>Once loaded, this app works fully offline without cellular data or Wi-Fi connections.</p>
      </div>
    `,
    introText: "The 5 Love Languages and the 5 Apology Languages are key roadmaps for cultivating stronger, healthier relationships. Explore your heart and connect with others at the 2026 Connect Retreat.",
    loveLearn: "Learn About Love Languages",
    apologyLearn: "Learn About Apology Languages",
    angerLearn: "Learn About Anger Assessment",
    nicknameModalTitle: "Enter Nickname (Anonymous)",
    nicknameNotice: "This nickname is used for group matching. To protect your privacy, we highly recommend using a nickname or code (e.g., birthday, last 4 digits of phone) instead of your real name. Your data is processed entirely locally and never sent to any server.",
    nicknamePlaceholder: "e.g., 1004, GreenTree, Robin",
    startQuizBtn: "Start Quiz",
    nicknameRequired: "Please enter a nickname!",
    shareAngerOption: "Include Anger Assessment in shared text",
    shareDetailsOption: "Include detailed score values",
    facilitatorTitle: "⚙️ Facilitator Tools",
    facilitatorDesc: "Paste members' quiz results to analyze and auto-match them into groups.",
    inputResultsPlaceholder: "Paste all shared result text messages here. (You can paste multiple messages one after another)",
    parseResultsBtn: "Import & Analyze Results",
    memberTableTitle: "Participant Profiles",
    memberNameCol: "Name/Nickname",
    memberLoveCol: "Love Language",
    memberApologyCol: "Apology Language",
    memberAngerCol: "Anger Level",
    totalMembers: "Total Members",
    groupCountLabel: "Number of Groups:",
    matchCriteriaLabel: "Matching Criteria:",
    criteriaDiverse: "Mix different Love Languages (Recommended)",
    criteriaSimilar: "Group similar Love Languages",
    generateGroupsBtn: "Auto-Match Groups",
    groupsResultTitle: "Group Matching Results",
    copyGroupsBtn: "Copy Group Results",
    groupsCopied: "Group matching results copied to clipboard!",
    noDataFound: "No valid quiz result texts found. Please verify the pasted content.",
    backBtn: "Back"
  }
};

const LANGUAGE_DETAILS = {
  love: {
    A: {
      en: "You feel most loved when you receive verbal compliments, words of appreciation, and encouragement. Sincere words build you up and make you feel secure.",
      ko: "상대방의 칭찬, 격려, 인정의 말을 들을 때 가장 사랑받는다고 느낍니다. 진심 어린 긍정의 한마디가 마음에 깊은 위로와 안도감을 줍니다."
    },
    B: {
      en: "You value undivided attention and spending meaningful, uninterrupted time together. Shared activities and deep conversations are key to your heart.",
      ko: "상대방이 나에게 온전히 집중해 주고, 방해받지 않는 귀중한 시간을 함께 보낼 때 깊은 사랑을 느낍니다. 함께 나누는 깊은 대화와 동반 활동이 매우 중요합니다."
    },
    C: {
      en: "For you, gifts are visual symbols of love and thoughtfulness. It's not about the monetary value, but the effort, time, and care put into choosing something for you.",
      ko: "선물은 나를 향한 관심과 정성의 시각적인 표상입니다. 선물의 가격이나 크기보다, 나를 생각하며 고르고 준비한 그 정성과 노력에 깊은 감동을 받습니다."
    },
    D: {
      en: "Actions speak louder than words. You feel loved when someone does things to ease your burden of responsibilities, like helping with chores or errands.",
      ko: "말보다 행동을 더 소중히 여깁니다. 집안일을 도와주거나 실질적인 도움을 주는 등, 상대방이 나를 위해 수고하고 배려하는 실천을 통해 깊은 애정을 깨닫습니다."
    },
    E: {
      en: "You feel connected and secure through physical closeness, such as holding hands, hugging, and other forms of physical affection.",
      ko: "손을 잡고, 안아주고, 어깨를 토닥이는 등 신체적 접촉과 가까움에서 가장 따뜻한 사랑을 느낍니다. 스킨십은 정서적인 긴밀함과 안도감을 전달합니다."
    }
  },
  apology: {
    R: {
      en: "For you, an apology must show empathy and a clear emotional understanding of the pain caused. Hearing a sincere 'I am sorry' and knowing they feel your hurt is vital.",
      ko: "상대방이 자신의 행동으로 인해 내가 입은 감정적 상처에 진심으로 공감하고 미안해하는지 확인하고 싶어 합니다. '미안해'라는 말에 담긴 감정적 후회와 진정성이 핵심입니다."
    },
    A: {
      en: "You need the person to own up to their actions without excuses. A clear admission of 'I was wrong' is necessary to begin healing.",
      ko: "변명이나 핑계를 대지 않고 자신의 잘못을 솔직하게 인정하는 태도를 중시합니다. '내가 잘못했어', '내가 판단을 잘못했어'와 같이 명확히 책임을 지는 말을 원합니다."
    },
    M: {
      en: "An apology feels empty to you unless there is an effort to correct the damage. You need them to ask 'How can I make this right?' and make tangible amends.",
      ko: "말뿐인 사과보다 훼손된 관계나 피해를 복구하기 위해 노력하는 행동을 원합니다. '어떻게 하면 보상해 줄 수 있을까?', '어떻게 복구할까?'라는 실천적 보상을 중요하게 생각합니다."
    },
    P: {
      en: "You look for a commitment to change. You need to see that they recognize the negative pattern and have a plan to prevent the mistake from happening again.",
      ko: "행동의 실질적인 변화와 재발 방지 약속을 가장 중요하게 생각합니다. 행동 양식을 고치기 위한 구체적인 계획을 제시하고, 다시는 같은 실수를 반복하지 않겠다는 결단력을 보여주기를 바랍니다."
    },
    F: {
      en: "You value when the person humbles themselves and asks for your forgiveness directly. This shows they want to restore the relationship and respect your timing.",
      ko: "상대방이 겸손하게 몸을 낮추어 '나를 용서해 주겠니?'라고 직접 용서를 구하는 것을 기대합니다. 이는 관계 복원의 주도권을 나에게 넘겨주고 내 대답을 기다리겠다는 존중의 표시입니다."
    }
  }
};


// --- 3. STATE MANAGEMENT ---

let currentLanguage = localStorage.getItem("connect_retreat_lang") || "ko";
let currentScreen = "home"; // home, quiz, results, info
let activeQuizType = ""; // love, apology, anger
let currentInfoFilter = "all"; // all, love, apology, anger
let currentQuestionIndex = 0;
let quizQuestions = [];
let userAnswers = []; // Array of selected option objects (A or B)

// Facilitator & Nickname State Variables
let userNickname = "";
let pendingQuizStartType = "";
let parsedMembers = []; // parsed participant data list
let lastMatchedTeamsText = ""; // text for clipboard copy

// Dom Cache
const DOM = {
  appTitle: document.getElementById("app-title"),
  appSubtitle: document.getElementById("app-subtitle"),
  langToggleBtn: document.getElementById("lang-toggle-btn"),
  homeIconBtn: document.getElementById("home-icon-btn"),
  logoContainer: document.getElementById("logo-container"),
  
  // Screens
  homeScreen: document.getElementById("home-screen"),
  quizScreen: document.getElementById("quiz-screen"),
  resultsScreen: document.getElementById("results-screen"),
  infoScreen: document.getElementById("info-screen"),
  facilitatorScreen: document.getElementById("facilitator-screen"),
  
  // Home Screen Elements
  introText: document.getElementById("intro-text"),
  loveTitle: document.getElementById("love-title"),
  loveDesc: document.getElementById("love-desc"),
  loveStartBtn: document.getElementById("love-start-btn"),
  loveLearnBtn: document.getElementById("love-learn-btn"),
  apologyTitle: document.getElementById("apology-title"),
  apologyDesc: document.getElementById("apology-desc"),
  apologyStartBtn: document.getElementById("apology-start-btn"),
  apologyLearnBtn: document.getElementById("apology-learn-btn"),
  angerLearnBtn: document.getElementById("anger-learn-btn"),
  facilitatorOpenBtn: document.getElementById("facilitator-open-btn"),
  
  // Quiz Screen Elements
  quizTitle: document.getElementById("quiz-type-title"),
  questionProgress: document.getElementById("question-progress"),
  progressBar: document.getElementById("progress-bar"),
  scenarioPrompt: document.getElementById("scenario-prompt"),
  optionsContainer: document.getElementById("options-container"),
  prevBtn: document.getElementById("prev-btn"),
  nextBtn: document.getElementById("next-btn"),
  
  // Results Screen Elements
  resultsHeading: document.getElementById("results-heading"),
  dominantBadge: document.getElementById("dominant-badge"),
  dominantName: document.getElementById("dominant-name"),
  dominantDescription: document.getElementById("dominant-description"),
  scoreBreakdownHeading: document.getElementById("score-breakdown-heading"),
  chartContainer: document.getElementById("chart-container"),
  retakeBtn: document.getElementById("retake-btn"),
  shareBtn: document.getElementById("share-btn"),
  saveImageBtn: document.getElementById("save-image-btn"),
  shareImageBtn: document.getElementById("share-image-btn"),
  learnMoreBtn: document.getElementById("learn-more-btn"),
  toggleShareAnger: document.getElementById("toggle-share-anger"),
  toggleShareDetails: document.getElementById("toggle-share-details"),
  
  // Info Screen Elements
  infoHeading: document.getElementById("info-heading"),
  loveInfoHeading: document.getElementById("love-info-heading"),
  loveInfoList: document.getElementById("love-info-list"),
  apologyInfoHeading: document.getElementById("apology-info-heading"),
  apologyInfoList: document.getElementById("apology-info-list"),
  infoHomeBtn: document.getElementById("info-home-btn"),
  
  // Nickname Modal Elements
  nicknameModal: document.getElementById("nickname-modal"),
  nicknameInput: document.getElementById("nickname-input"),
  nicknameSubmitBtn: document.getElementById("nickname-submit-btn"),
  nicknameCloseBtn: document.getElementById("nickname-close-btn"),
  
  // Facilitator Screen Elements
  resultsInput: document.getElementById("results-input"),
  parseResultsBtn: document.getElementById("parse-results-btn"),
  membersListCard: document.getElementById("members-list-card"),
  membersTableBody: document.getElementById("members-table-body"),
  memberCountBadge: document.getElementById("member-count-badge"),
  groupCount: document.getElementById("group-count"),
  generateGroupsBtn: document.getElementById("generate-groups-btn"),
  groupsResultCard: document.getElementById("groups-result-card"),
  groupsContainer: document.getElementById("groups-container"),
  copyGroupsBtn: document.getElementById("copy-groups-btn"),
  facilitatorBackBtn: document.getElementById("facilitator-back-btn"),
  
  // Toast
  toast: document.getElementById("toast-notification")
};


// --- 4. LANGUAGE SYSTEM & TRANSLATIONS ---

function updateLanguageUI() {
  const dictionary = TRANSLATIONS[currentLanguage];
  
  // Header
  DOM.appTitle.textContent = dictionary.appTitle;
  DOM.appSubtitle.textContent = dictionary.appSubtitle;
  DOM.langToggleBtn.innerHTML = `🌐 ${currentLanguage === "ko" ? "English" : "한글"}`;
  
  // Home Screen
  DOM.introText.textContent = dictionary.introText;
  DOM.loveTitle.textContent = dictionary.loveQuizTitle;
  DOM.loveDesc.textContent = dictionary.loveQuizDesc;
  DOM.loveStartBtn.textContent = dictionary.startTest;
  if (DOM.loveLearnBtn) DOM.loveLearnBtn.innerHTML = `📘 ${dictionary.loveLearn}`;
  DOM.apologyTitle.textContent = dictionary.apologyQuizTitle;
  DOM.apologyDesc.textContent = dictionary.apologyQuizDesc;
  DOM.apologyStartBtn.textContent = dictionary.startTest;
  if (DOM.apologyLearnBtn) DOM.apologyLearnBtn.innerHTML = `📘 ${dictionary.apologyLearn}`;
  const angerTitle = document.getElementById("anger-title");
  const angerDesc = document.getElementById("anger-desc");
  const angerStartBtn = document.getElementById("anger-start-btn");
  if (angerTitle) angerTitle.textContent = dictionary.angerQuizTitle;
  if (angerDesc) angerDesc.textContent = dictionary.angerQuizDesc;
  if (angerStartBtn) angerStartBtn.textContent = dictionary.startTest;
  if (DOM.angerLearnBtn) DOM.angerLearnBtn.innerHTML = `📘 ${dictionary.angerLearn}`;
  
  const manualOpenBtn = document.getElementById("manual-open-btn");
  const manualModalTitle = document.getElementById("manual-modal-title");
  const manualModalBody = document.getElementById("manual-modal-body");
  if (manualOpenBtn) manualOpenBtn.textContent = dictionary.manualLinkText;
  if (manualModalTitle) manualModalTitle.textContent = dictionary.manualModalTitle;
  if (manualModalBody) manualModalBody.innerHTML = dictionary.manualContent;
  
  // Quiz Page (Dynamic Text is loaded in renderQuestion, but UI elements updated here)
  if (activeQuizType) {
    DOM.quizTitle.textContent = activeQuizType === "love" ? dictionary.loveQuizTitle : (activeQuizType === "apology" ? dictionary.apologyQuizTitle : dictionary.angerQuizTitle);
  }
  DOM.prevBtn.innerHTML = `← ${dictionary.prev}`;
  DOM.nextBtn.innerHTML = `${currentQuestionIndex === quizQuestions.length - 1 ? dictionary.submit : dictionary.next} →`;
  
  // Results Screen
  if (activeQuizType) {
    DOM.resultsHeading.textContent = `${activeQuizType === "love" ? dictionary.loveQuizTitle : (activeQuizType === "apology" ? dictionary.apologyQuizTitle : dictionary.angerQuizTitle)} ${dictionary.submit}`;
  }
  DOM.dominantBadge.textContent = dictionary.primaryLanguage;
  DOM.scoreBreakdownHeading.textContent = dictionary.scoreBreakdown;
  DOM.retakeBtn.innerHTML = `🔄 ${dictionary.retake}`;
  DOM.shareBtn.innerHTML = `🔗 ${dictionary.share}`;
  if (activeQuizType) {
    DOM.learnMoreBtn.innerHTML = `📘 ${activeQuizType === "love" ? dictionary.loveLearn : (activeQuizType === "apology" ? dictionary.apologyLearn : dictionary.angerLearn)}`;
  } else {
    DOM.learnMoreBtn.innerHTML = `📘 ${dictionary.learnMore}`;
  }
  
  // Info Screen
  DOM.infoHeading.textContent = dictionary.languagesExplanations;
  DOM.loveInfoHeading.textContent = dictionary.loveExplanationTitle;
  DOM.apologyInfoHeading.textContent = dictionary.apologyExplanationTitle;
  DOM.infoHomeBtn.textContent = dictionary.backToHome;
  
  // Facilitator & Nickname & Sharing Toggles Translation
  if (DOM.facilitatorOpenBtn) DOM.facilitatorOpenBtn.textContent = dictionary.facilitatorTitle;
  
  const shareAngerLabel = document.getElementById("share-anger-label");
  const shareDetailsLabel = document.getElementById("share-details-label");
  if (shareAngerLabel) shareAngerLabel.textContent = dictionary.shareAngerOption;
  if (shareDetailsLabel) shareDetailsLabel.textContent = dictionary.shareDetailsOption;
  
  const nicknameModalTitle = document.getElementById("nickname-modal-title");
  const nicknameNotice = document.getElementById("nickname-notice");
  const nicknameInput = document.getElementById("nickname-input");
  const nicknameSubmitBtn = document.getElementById("nickname-submit-btn");
  if (nicknameModalTitle) nicknameModalTitle.textContent = dictionary.nicknameModalTitle;
  if (nicknameNotice) nicknameNotice.textContent = dictionary.nicknameNotice;
  if (nicknameInput) nicknameInput.placeholder = dictionary.nicknamePlaceholder;
  if (nicknameSubmitBtn) nicknameSubmitBtn.textContent = dictionary.startQuizBtn;
  
  const facilitatorHeading = document.getElementById("facilitator-heading");
  const facilitatorDesc = document.getElementById("facilitator-desc");
  const resultsInput = document.getElementById("results-input");
  const parseResultsBtn = document.getElementById("parse-results-btn");
  const thName = document.getElementById("th-name");
  const thLove = document.getElementById("th-love");
  const thApology = document.getElementById("th-apology");
  const thAnger = document.getElementById("th-anger");
  const groupCountLabel = document.getElementById("group-count-label");
  const matchCriteriaLabel = document.getElementById("match-criteria-label");
  const criteriaDiverseLabel = document.getElementById("criteria-diverse-label");
  const criteriaSimilarLabel = document.getElementById("criteria-similar-label");
  const generateGroupsBtn = document.getElementById("generate-groups-btn");
  const groupsResultTitle = document.getElementById("groups-result-title");
  const copyGroupsBtn = document.getElementById("copy-groups-btn");
  const facilitatorBackBtn = document.getElementById("facilitator-back-btn");
  const memberTableTitle = document.getElementById("member-table-title");
  if (facilitatorHeading) facilitatorHeading.textContent = dictionary.facilitatorTitle;
  if (facilitatorDesc) facilitatorDesc.textContent = dictionary.facilitatorDesc;
  if (resultsInput) resultsInput.placeholder = dictionary.inputResultsPlaceholder;
  if (parseResultsBtn) parseResultsBtn.textContent = dictionary.parseResultsBtn;
  if (thName) thName.textContent = dictionary.memberNameCol;
  if (thLove) thLove.textContent = dictionary.memberLoveCol;
  if (thApology) thApology.textContent = dictionary.memberApologyCol;
  if (thAnger) thAnger.textContent = dictionary.memberAngerCol;
  if (groupCountLabel) groupCountLabel.textContent = dictionary.groupCountLabel;
  if (matchCriteriaLabel) matchCriteriaLabel.textContent = dictionary.matchCriteriaLabel;
  if (criteriaDiverseLabel) criteriaDiverseLabel.textContent = dictionary.criteriaDiverse;
  if (criteriaSimilarLabel) criteriaSimilarLabel.textContent = dictionary.criteriaSimilar;
  if (generateGroupsBtn) generateGroupsBtn.textContent = dictionary.generateGroupsBtn;
  if (groupsResultTitle) groupsResultTitle.textContent = dictionary.groupsResultTitle;
  if (copyGroupsBtn) copyGroupsBtn.textContent = dictionary.copyGroupsBtn;
  if (facilitatorBackBtn) facilitatorBackBtn.textContent = dictionary.backBtn;
  if (memberTableTitle) memberTableTitle.textContent = dictionary.memberTableTitle;
  if (DOM.membersListCard && DOM.membersListCard.style.display !== "none") {
    if (DOM.memberCountBadge) DOM.memberCountBadge.textContent = `${dictionary.totalMembers} ${parsedMembers.length}${currentLanguage === "ko" ? "명" : ""}`;
  }
  
  // Load dynamic contents if active
  if (currentScreen === "quiz") {
    renderQuestion();
  } else if (currentScreen === "results") {
    calculateAndDisplayResults();
  } else if (currentScreen === "info") {
    renderInfoDetails(currentInfoFilter);
  }
}

function toggleLanguage() {
  currentLanguage = currentLanguage === "ko" ? "en" : "ko";
  localStorage.setItem("connect_retreat_lang", currentLanguage);
  updateLanguageUI();
}


// --- 5. SCREEN TRANSITIONS ---

function showScreen(screenId) {
  currentScreen = screenId;
  
  // Hide all screens
  DOM.homeScreen.classList.remove("active");
  DOM.quizScreen.classList.remove("active");
  DOM.resultsScreen.classList.remove("active");
  DOM.infoScreen.classList.remove("active");
  if (DOM.facilitatorScreen) DOM.facilitatorScreen.classList.remove("active");
  
  // Show active screen
  if (screenId === "home") {
    DOM.homeScreen.classList.add("active");
    DOM.homeIconBtn.style.display = "none";
  } else if (screenId === "quiz") {
    DOM.quizScreen.classList.add("active");
    DOM.homeIconBtn.style.display = "block";
  } else if (screenId === "results") {
    DOM.resultsScreen.classList.add("active");
    DOM.homeIconBtn.style.display = "block";
  } else if (screenId === "info") {
    DOM.infoScreen.classList.add("active");
    DOM.homeIconBtn.style.display = "block";
  } else if (screenId === "facilitator") {
    if (DOM.facilitatorScreen) DOM.facilitatorScreen.classList.add("active");
    DOM.homeIconBtn.style.display = "block";
  }
  
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}


// --- 6. QUIZ FLOW IMPLEMENTATION ---

function startQuiz(type) {
  activeQuizType = type;
  currentQuestionIndex = 0;
  if (type === "love") {
    quizQuestions = LOVE_LANGUAGES_QUESTIONS;
  } else if (type === "apology") {
    quizQuestions = APOLOGY_LANGUAGES_QUESTIONS;
  } else {
    quizQuestions = ANGER_QUESTIONS;
  }
  userAnswers = new Array(quizQuestions.length).fill(null);
  
  const dictionary = TRANSLATIONS[currentLanguage];
  DOM.quizTitle.textContent = type === "love" ? dictionary.loveQuizTitle : (type === "apology" ? dictionary.apologyQuizTitle : dictionary.angerQuizTitle);
  
  showScreen("quiz");
  renderQuestion();
}

function renderQuestion() {
  const dictionary = TRANSLATIONS[currentLanguage];
  const question = quizQuestions[currentQuestionIndex];
  
  // Progress indicators
  DOM.questionProgress.textContent = `${dictionary.question} ${currentQuestionIndex + 1} / ${quizQuestions.length}`;
  const percentage = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
  DOM.progressBar.style.width = `${percentage}%`;
  
  // Scenario / Question prompt
  if (question.scenario) {
    DOM.scenarioPrompt.textContent = question.scenario[currentLanguage];
    DOM.scenarioPrompt.style.display = "block";
  } else {
    DOM.scenarioPrompt.style.display = "none";
  }
  
  const container = DOM.optionsContainer || document.getElementById("options-container");
  container.innerHTML = "";
  
  // Determine options array
  let options = [];
  if (activeQuizType === "anger") {
    options = question.options;
  } else {
    options = [
      { key: "A", ...question.optionA },
      { key: "B", ...question.optionB }
    ];
  }
  
  // Render options dynamically
  options.forEach((opt, idx) => {
    const button = document.createElement("button");
    button.className = "option-btn";
    
    const letter = activeQuizType === "anger" ? ["A", "B", "C"][idx] : opt.key;
    
    // Check if selected
    if (userAnswers[currentQuestionIndex] === letter) {
      button.classList.add("selected");
    }
    
    button.innerHTML = `
      <span class="option-letter">${letter}</span>
      <span>${opt.text[currentLanguage]}</span>
    `;
    
    button.addEventListener("click", () => handleOptionSelect(letter));
    container.appendChild(button);
  });
  
  // Nav buttons
  DOM.prevBtn.disabled = currentQuestionIndex === 0;
  DOM.nextBtn.innerHTML = currentQuestionIndex === quizQuestions.length - 1 
    ? `${dictionary.submit}` 
    : `${dictionary.next} →`;
}

function handleOptionSelect(selectedOption) {
  userAnswers[currentQuestionIndex] = selectedOption;
  
  // Highlight UI
  const buttons = document.querySelectorAll("#options-container .option-btn");
  buttons.forEach(btn => {
    const letter = btn.querySelector(".option-letter").textContent;
    if (letter === selectedOption) {
      btn.classList.add("selected");
    } else {
      btn.classList.remove("selected");
    }
  });
  
  // Auto-advance with a micro delay for premium feel
  setTimeout(() => {
    goToNextQuestion();
  }, 300);
}

function goToPrevQuestion() {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    renderQuestion();
  }
}

function goToNextQuestion() {
  // Check if answer selected
  if (userAnswers[currentQuestionIndex] === null) {
    showToast(currentLanguage === "ko" ? "문항을 선택해 주세요!" : "Please select an option!");
    return;
  }
  
  if (currentQuestionIndex < quizQuestions.length - 1) {
    currentQuestionIndex++;
    renderQuestion();
  } else {
    // Finish Quiz
    showScreen("results");
    calculateAndDisplayResults();
  }
}


// --- 7. SCORING & RESULTS DISPLAY ---

let lastResultTextForCopy = "";

function calculateAndDisplayResults() {
  const dictionary = TRANSLATIONS[currentLanguage];
  
  // Ensure results header has the correct quiz title
  DOM.resultsHeading.textContent = `${activeQuizType === "love" ? dictionary.loveQuizTitle : (activeQuizType === "apology" ? dictionary.apologyQuizTitle : dictionary.angerQuizTitle)} ${dictionary.submit}`;
  DOM.learnMoreBtn.innerHTML = `📘 ${activeQuizType === "love" ? dictionary.loveLearn : (activeQuizType === "apology" ? dictionary.apologyLearn : dictionary.angerLearn)}`;
  
  if (activeQuizType === "anger") {
    // 1. Calculate counts and total score
    let countA = 0; // Explode
    let countB = 0; // Implode
    let countC = 0; // Constructive
    
    quizQuestions.forEach((q, index) => {
      const selectedLetter = userAnswers[index];
      const optIndex = selectedLetter === "A" ? 0 : (selectedLetter === "B" ? 1 : 2);
      const chosenType = q.options[optIndex].type;
      if (chosenType === "A") countA++;
      else if (chosenType === "B") countB++;
      else if (chosenType === "C") countC++;
    });
    
    const totalScore = (countC * 2) + countB;
    
    // Determine level
    let displayName = "";
    let displayDescription = "";
    
    if (totalScore >= 19) {
      displayName = dictionary.angerLevelConstructive;
      displayDescription = currentLanguage === "ko" 
        ? "화를 다스리는 능력이 뛰어납니다. 분노의 원인을 파악하고 이를 건설적이고 존중하는 방식으로 표현할 수 있습니다. 갈등 상황에서도 평정심을 유지하며 건강하게 소통하는 편입니다."
        : "You generally have a good handle on your emotions. You are aware of your anger triggers and tend to be intentional and respectful in processing and expressing your feelings.";
    } else if (totalScore >= 7) {
      displayName = dictionary.angerLevelImprovement;
      displayDescription = currentLanguage === "ko" 
        ? "대체로 분노를 잘 조절하지만, 가끔 감정에 휩쓸리거나 화를 속으로 삭이는 경향이 있습니다. 갈등 상황에서 보다 평화롭고 건설적으로 의사를 표현하는 방법을 보완하면 좋습니다."
        : "You likely handle anger well in many situations, but there are times when your anger is 'handling you'. You could benefit from addressing hidden/implosive anger or developing healthier communication strategies.";
    } else {
      displayName = dictionary.angerLevelControlsYou;
      displayDescription = currentLanguage === "ko" 
        ? "현재 분노가 본인을 지배하는 경향이 있어 감정 표현 및 관계 유지에 큰 어려움을 겪고 있을 수 있습니다. 분노를 억제하거나 갑자기 터뜨리기보다, 이를 진정시키고 생산적으로 다스리는 훈련과 전문적인 조언이 시급합니다."
        : "Your anger may be handling you. This indicates that your current way of managing and expressing anger causes difficulties in your relationships. Developing immediate control and de-escalation strategies is highly recommended.";
    }
    
    DOM.dominantName.textContent = `${displayName} (${totalScore} / 24)`;
    DOM.dominantDescription.textContent = displayDescription;
    
    // Update participant history
    participantHistory.nickname = userNickname;
    participantHistory.angerScore = totalScore;
    participantHistory.angerLevel = displayName;
    
    // Clear and render score breakdown
    DOM.chartContainer.innerHTML = "";
    
    const items = [
      { label: currentLanguage === "ko" ? "총점 (Total Score)" : "Total Score", value: totalScore, max: 24, percent: (totalScore / 24) * 100 },
      { label: dictionary.anger_C, value: countC, max: 12, percent: (countC / 12) * 100 },
      { label: dictionary.anger_B, value: countB, max: 12, percent: (countB / 12) * 100 },
      { label: dictionary.anger_A, value: countA, max: 12, percent: (countA / 12) * 100 }
    ];
    
    items.forEach(item => {
      const row = document.createElement("div");
      row.className = "chart-row";
      row.innerHTML = `
        <div class="chart-label-group">
          <span class="chart-label-name">${item.label}</span>
          <span class="chart-label-score">${item.value} / ${item.max}</span>
        </div>
        <div class="chart-bar-track">
          <div class="chart-bar-fill" style="width: 0%"></div>
        </div>
      `;
      DOM.chartContainer.appendChild(row);
      
      setTimeout(() => {
        row.querySelector(".chart-bar-fill").style.width = `${item.percent}%`;
      }, 50);
    });
    
    // Prepare Clipboard text
    let resultStr = `[2026 Connect Retreat - Quiz Result]\n`;
    resultStr += `Assessment: ${dictionary.angerQuizTitle}\n`;
    resultStr += `My Result: ${displayName} (${totalScore} / 24)\n\n`;
    resultStr += `${dictionary.scoreBreakdown}:\n`;
    resultStr += `- ${dictionary.anger_C}: ${countC} / 12\n`;
    resultStr += `- ${dictionary.anger_B}: ${countB} / 12\n`;
    resultStr += `- ${dictionary.anger_A}: ${countA} / 12\n`;
    resultStr += `\nTest powered by connect-retreat.com`;
    lastResultTextForCopy = resultStr;
    
  } else {
    const scores = {};
    
    // Initialize scores based on quiz type
    if (activeQuizType === "love") {
      // Categories: A, B, C, D, E
      ["A", "B", "C", "D", "E"].forEach(cat => scores[cat] = 0);
    } else {
      // Categories: R, A, M, P, F
      ["R", "A", "M", "P", "F"].forEach(cat => scores[cat] = 0);
    }
    
    // Tally answers
    quizQuestions.forEach((q, index) => {
      const selectedLetter = userAnswers[index];
      if (selectedLetter === "A") {
        scores[q.optionA.type]++;
      } else if (selectedLetter === "B") {
        scores[q.optionB.type]++;
      }
    });
    
    // Find Dominant Language
    let dominantType = "";
    let maxScore = -1;
    
    Object.keys(scores).forEach(type => {
      if (scores[type] > maxScore) {
        maxScore = scores[type];
        dominantType = type;
      }
    });
    
    // Retrieve display name and description
    let displayName = "";
    let displayDescription = "";
    
    if (activeQuizType === "love") {
      displayName = dictionary[`love_${dominantType}`];
      displayDescription = LANGUAGE_DETAILS.love[dominantType][currentLanguage];
      participantHistory.love = displayName;
    } else {
      displayName = dictionary[`apology_${dominantType}`];
      displayDescription = LANGUAGE_DETAILS.apology[dominantType][currentLanguage];
      participantHistory.apology = displayName;
    }
    participantHistory.nickname = userNickname;
    
    // Update dominant display
    DOM.dominantName.textContent = displayName;
    DOM.dominantDescription.textContent = displayDescription;
    
    // Render chart progress bars
    DOM.chartContainer.innerHTML = "";
    const maxAllowedPoints = activeQuizType === "love" ? 12 : 8;
    
    Object.keys(scores)
      .sort((x, y) => scores[y] - scores[x]) // Sort by score descending
      .forEach(type => {
        const score = scores[type];
        const percent = (score / maxAllowedPoints) * 100;
        const label = activeQuizType === "love" ? dictionary[`love_${type}`] : dictionary[`apology_${type}`];
        
        const row = document.createElement("div");
        row.className = "chart-row";
        row.innerHTML = `
          <div class="chart-label-group">
            <span class="chart-label-name">${label}</span>
            <span class="chart-label-score">${score} / ${maxAllowedPoints}</span>
          </div>
          <div class="chart-bar-track">
            <div class="chart-bar-fill" style="width: 0%"></div>
          </div>
        `;
        DOM.chartContainer.appendChild(row);
        
        // Animate progress bar rendering
        setTimeout(() => {
          row.querySelector(".chart-bar-fill").style.width = `${percent}%`;
        }, 50);
      });
      
  }
}

function copyResultsToClipboard() {
  const formattedText = buildResultTextForCopy();
  if (!formattedText) return;
  
  navigator.clipboard.writeText(formattedText)
    .then(() => {
      showToast(TRANSLATIONS[currentLanguage].copied);
    })
    .catch(err => {
      console.error("Clipboard copy failed: ", err);
      // Fallback
      const textarea = document.createElement("textarea");
      textarea.value = formattedText;
      textarea.style.position = "fixed";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        showToast(TRANSLATIONS[currentLanguage].copied);
      } catch (e) {
        showToast("Copy failed, please take a screenshot!");
      }
      document.body.removeChild(textarea);
    });
}

// --- NICKNAME & PRIVATE SHARING LOGIC ---

function promptNicknameAndStart(type) {
  if (userNickname && userNickname.trim() !== "") {
    startQuiz(type);
  } else {
    pendingQuizStartType = type;
    DOM.nicknameInput.value = "";
    DOM.nicknameModal.classList.add("active");
  }
}

function buildResultTextForCopy() {
  const dictionary = TRANSLATIONS[currentLanguage];
  const includeAnger = DOM.toggleShareAnger ? DOM.toggleShareAnger.checked : true;
  const includeDetails = DOM.toggleShareDetails ? DOM.toggleShareDetails.checked : true;
  
  let text = `[2026 Connect Retreat - Quiz Result]\n`;
  text += `${currentLanguage === "ko" ? "이름/닉네임" : "Name/Nickname"}: ${userNickname || "Anonymous"}\n\n`;
  
  // 1. Love Languages Result
  if (participantHistory.love !== "N/A") {
    text += `❤️ ${dictionary.loveQuizTitle}: ${participantHistory.love}\n`;
  }
  
  // 2. Apology Languages Result
  if (participantHistory.apology !== "N/A") {
    text += `🙏 ${dictionary.apologyQuizTitle}: ${participantHistory.apology}\n`;
  }
  
  // 3. Anger Assessment Result
  if (includeAnger && participantHistory.angerLevel !== "N/A") {
    text += `⚡ ${dictionary.angerQuizTitle}: ${participantHistory.angerLevel}`;
    if (includeDetails) {
      text += ` (${participantHistory.angerScore} / 24)`;
    }
    text += `\n`;
  }
  
  // Details Breakdown (If checked)
  if (includeDetails) {
    text += `\n[${dictionary.scoreBreakdown}]\n`;
    if (activeQuizType === "anger" && includeAnger) {
      let countA = 0, countB = 0, countC = 0;
      quizQuestions.forEach((q, index) => {
        const selectedLetter = userAnswers[index];
        const optIndex = selectedLetter === "A" ? 0 : (selectedLetter === "B" ? 1 : 2);
        const chosenType = q.options[optIndex].type;
        if (chosenType === "A") countA++;
        else if (chosenType === "B") countB++;
        else if (chosenType === "C") countC++;
      });
      text += `- ${dictionary.anger_C}: ${countC} / 12\n`;
      text += `- ${dictionary.anger_B}: ${countB} / 12\n`;
      text += `- ${dictionary.anger_A}: ${countA} / 12\n`;
    } else if (activeQuizType === "love" || activeQuizType === "apology") {
      const scores = {};
      const cats = activeQuizType === "love" ? ["A", "B", "C", "D", "E"] : ["R", "A", "M", "P", "F"];
      cats.forEach(cat => scores[cat] = 0);
      
      quizQuestions.forEach((q, index) => {
        const selectedLetter = userAnswers[index];
        if (selectedLetter === "A") {
          scores[q.optionA.type]++;
        } else if (selectedLetter === "B") {
          scores[q.optionB.type]++;
        }
      });
      
      const maxVal = activeQuizType === "love" ? 12 : 8;
      Object.keys(scores)
        .sort((x, y) => scores[y] - scores[x])
        .forEach(type => {
          const label = activeQuizType === "love" ? dictionary[`love_${type}`] : dictionary[`apology_${type}`];
          text += `- ${label}: ${scores[type]} / ${maxVal}\n`;
        });
    }
  }
  
  text += `\nTest powered by connect-retreat.com`;
  
  // Hidden Metadata 주석 포함
  const metaAngerScore = includeAnger ? participantHistory.angerScore : "N/A";
  const metaAngerLevel = includeAnger ? participantHistory.angerLevel : "N/A";
  
  text += `\n<!-- RETREAT_DATA:${userNickname || "Anonymous"}|${participantHistory.love}|${participantHistory.apology}|${metaAngerScore}|${metaAngerLevel} -->`;
  
  return text;
}

// --- FACILITATOR FUNCTIONS & PARSING ---

function parseSharedResultsText() {
  const inputText = DOM.resultsInput.value;
  parsedMembers = [];
  
  // 1. 주석 메타데이터 매칭 (우선 적용)
  const metaRegex = /<!-- RETREAT_DATA:([^|]*?)\|([^|]*?)\|([^|]*?)\|([^|]*?)\|([^|]*?) -->/g;
  let match;
  while ((match = metaRegex.exec(inputText)) !== null) {
    const [_, nickname, love, apology, angerScore, angerLevel] = match;
    parsedMembers.push({
      nickname: nickname.trim(),
      love: love.trim(),
      apology: apology.trim(),
      angerScore: angerScore.trim(),
      angerLevel: angerLevel.trim()
    });
  }
  
  // 2. 만약 주석 매칭에 아무것도 안걸렸다면 일반 텍스트 정규식 파싱 시도 (Fallback)
  if (parsedMembers.length === 0) {
    const blocks = inputText.split(/\[2026 Connect Retreat - Quiz Result\]/i);
    blocks.forEach(block => {
      if (!block || block.trim() === "") return;
      
      const nameMatch = block.match(/(?:이름\/닉네임|Name\/Nickname):\s*([^\n]+)/i);
      const loveMatch = block.match(/(?:5 Love Languages Test|사랑의 5가지 언어 소개|사랑의 5가지 언어):\s*([^\n]+)/i);
      const apologyMatch = block.match(/(?:5 Apology Languages Test|사과의 5가지 언어 소개|사과의 5가지 언어):\s*([^\n]+)/i);
      const angerMatch = block.match(/(?:Personal Anger Assessment|분노 다스리기 평가):\s*([^\n(]+)/i);
      
      let angerScore = "N/A";
      let angerLevel = "N/A";
      if (angerMatch) {
        angerLevel = angerMatch[1].trim();
        const scoreMatch = block.match(/(\d+)\s*\/\s*24/);
        if (scoreMatch) {
          angerScore = scoreMatch[1];
        }
      }
      
      if (nameMatch) {
        parsedMembers.push({
          nickname: nameMatch[1].trim(),
          love: loveMatch ? loveMatch[1].trim() : "N/A",
          apology: apologyMatch ? apologyMatch[1].trim() : "N/A",
          angerScore: angerScore,
          angerLevel: angerLevel
        });
      }
    });
  }
  
  renderMembersTable();
}

function renderMembersTable() {
  const dictionary = TRANSLATIONS[currentLanguage];
  DOM.membersTableBody.innerHTML = "";
  
  if (parsedMembers.length === 0) {
    showToast(dictionary.noDataFound);
    DOM.membersListCard.style.display = "none";
    return;
  }
  
  DOM.membersListCard.style.display = "block";
  DOM.memberCountBadge.textContent = `${dictionary.totalMembers} ${parsedMembers.length}${currentLanguage === "ko" ? "명" : ""}`;
  
  parsedMembers.forEach(m => {
    const tr = document.createElement("tr");
    tr.style.borderBottom = "1px solid var(--border-light)";
    tr.innerHTML = `
      <td style="padding: 10px; font-weight: 700;">${m.nickname}</td>
      <td style="padding: 10px; color: var(--color-primary);">${m.love}</td>
      <td style="padding: 10px; color: var(--color-secondary);">${m.apology}</td>
      <td style="padding: 10px; color: var(--color-warn);">${m.angerLevel === "N/A" ? "N/A" : `${m.angerLevel} (${m.angerScore})`}</td>
    `;
    DOM.membersTableBody.appendChild(tr);
  });
  
  DOM.membersListCard.scrollIntoView({ behavior: "smooth" });
}

function generateGroups() {
  const groupNum = parseInt(DOM.groupCount.value) || 3;
  const criteria = document.querySelector('input[name="criteria"]:checked').value;
  
  if (parsedMembers.length === 0) return;
  
  const teams = Array.from({ length: groupNum }, (_, i) => ({
    name: currentLanguage === "ko" ? `${i + 1}조` : `Group ${i + 1}`,
    members: []
  }));
  
  const shuffled = [...parsedMembers].sort(() => Math.random() - 0.5);
  
  if (criteria === "diverse") {
    const buckets = {};
    shuffled.forEach(m => {
      const key = m.love || "Unknown";
      if (!buckets[key]) buckets[key] = [];
      buckets[key].push(m);
    });
    
    const sortedList = [];
    const keys = Object.keys(buckets);
    let hasMore = true;
    let index = 0;
    while (hasMore) {
      hasMore = false;
      keys.forEach(k => {
        if (buckets[k][index]) {
          sortedList.push(buckets[k][index]);
          hasMore = true;
        }
      });
      index++;
    }
    
    sortedList.forEach((member, i) => {
      teams[i % groupNum].members.push(member);
    });
  } else {
    const sortedList = [...shuffled].sort((x, y) => (x.love || "").localeCompare(y.love || ""));
    sortedList.forEach((member, i) => {
      teams[i % groupNum].members.push(member);
    });
  }
  
  renderTeams(teams);
}

function renderTeams(teams) {
  DOM.groupsContainer.innerHTML = "";
  let resultText = `[2026 Connect Retreat - 소그룹 조 편성 결과]\n\n`;
  
  teams.forEach(team => {
    const card = document.createElement("div");
    card.className = "group-card";
    
    let membersHtml = "";
    resultText += `■ ${team.name}\n`;
    
    team.members.forEach(m => {
      membersHtml += `
        <div class="group-member-item">
          <span>${m.nickname}</span>
          <span class="group-member-tag">${m.love !== "N/A" ? m.love.split(" ")[0] : "N/A"}</span>
        </div>
      `;
      resultText += `- ${m.nickname} (${m.love !== "N/A" ? m.love : "N/A"})\n`;
    });
    
    card.innerHTML = `
      <h4 style="margin: 0 0 10px 0; font-size: 1.05rem; color: var(--color-secondary); border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 6px;">${team.name} (${team.members.length}명)</h4>
      <div style="margin-top: 10px;">
        ${membersHtml || `<span style="font-size: 0.85rem; color: var(--text-muted);">배정 인원 없음</span>`}
      </div>
    `;
    DOM.groupsContainer.appendChild(card);
    resultText += `\n`;
  });
  
  lastMatchedTeamsText = resultText;
  DOM.groupsResultCard.style.display = "block";
  DOM.groupsResultCard.scrollIntoView({ behavior: "smooth" });
}

function copyGroupsResult() {
  if (!lastMatchedTeamsText) return;
  navigator.clipboard.writeText(lastMatchedTeamsText)
    .then(() => {
      showToast(TRANSLATIONS[currentLanguage].groupsCopied);
    });
}


// --- 8. INFO SCREEN RENDERING ---

function renderInfoDetails(filterType = "all") {
  const dictionary = TRANSLATIONS[currentLanguage];
  
  // Get elements
  const loveHeading = document.getElementById("love-info-heading");
  const loveList = document.getElementById("love-info-list");
  const apologyHeading = document.getElementById("apology-info-heading");
  const apologyList = document.getElementById("apology-info-list");
  const angerHeading = document.getElementById("anger-info-heading");
  const angerList = document.getElementById("anger-info-list");
  
  // Determine visibility
  const showLove = (filterType === "all" || filterType === "love");
  const showApology = (filterType === "all" || filterType === "apology");
  const showAnger = (filterType === "all" || filterType === "anger");
  
  // Render Love section
  if (showLove) {
    loveHeading.style.display = "block";
    loveList.style.display = "block";
    loveList.innerHTML = "";
    ["A", "B", "C", "D", "E"].forEach(type => {
      const name = TRANSLATIONS[currentLanguage][`love_${type}`];
      const desc = LANGUAGE_DETAILS.love[type][currentLanguage];
      
      const card = document.createElement("div");
      card.className = "info-item";
      card.innerHTML = `
        <div class="info-name">${name}</div>
        <div class="info-desc">${desc}</div>
      `;
      loveList.appendChild(card);
    });
  } else {
    loveHeading.style.display = "none";
    loveList.style.display = "none";
  }
  
  // Render Apology section
  if (showApology) {
    apologyHeading.style.display = "block";
    apologyList.style.display = "block";
    apologyList.innerHTML = "";
    ["R", "A", "M", "P", "F"].forEach(type => {
      const name = TRANSLATIONS[currentLanguage][`apology_${type}`];
      const desc = LANGUAGE_DETAILS.apology[type][currentLanguage];
      
      const card = document.createElement("div");
      card.className = "info-item apology";
      card.innerHTML = `
        <div class="info-name">${name}</div>
        <div class="info-desc">${desc}</div>
      `;
      apologyList.appendChild(card);
    });
  } else {
    apologyHeading.style.display = "none";
    apologyList.style.display = "none";
  }
  
  // Render Anger section
  if (showAnger) {
    if (angerHeading) {
      angerHeading.style.display = "block";
      angerHeading.textContent = activeQuizType === "anger" ? `${dictionary.angerQuizTitle} ${dictionary.learnMore}` : dictionary.angerQuizTitle;
    }
    if (angerList) {
      angerList.style.display = "block";
      angerList.innerHTML = "";
      
      const angerDetails = [
        {
          type: "C",
          name: dictionary.anger_C,
          desc: currentLanguage === "ko" 
            ? "화를 건설적으로 해결하는 상태입니다. 자신의 분노를 올바르게 인지하고, 타인에게 상처를 주거나 나를 학대하지 않으면서 차분하고 존중 어린 방식으로 문제를 대화로 해결해 냅니다."
            : "Constructive Management. You recognize your anger triggers and address them in a healthy, assertive, and respectful manner without lashing out or suppressing your feelings."
        },
        {
          type: "B",
          name: dictionary.anger_B,
          desc: currentLanguage === "ko" 
            ? "화를 안으로 꾹꾹 억누르는 성향입니다. 겉으로는 차분해 보이려 하지만 속으로는 서운함과 원망을 쌓아가며, 장기적으로는 자신을 학대하거나 우울감을 유발하는 감정의 앙금을 남깁니다."
            : "Implode / Passive-Destructive. You keep anger inside and suppress your feelings, which creates internal stress, resentment, and a lingering emotional burden."
        },
        {
          type: "A",
          name: dictionary.anger_A,
          desc: currentLanguage === "ko" 
            ? "화를 밖으로 급격히 발산하는 성향입니다. 욱하는 순간 이성적인 통제력을 잃고 언성을 높이거나 거친 말, 신체적인 폭력을 행사하여 주변 사람들에게 상처를 주고 관계를 깨트립니다."
            : "Explode / Active-Destructive. You react to anger instantly and volatilely, lashing out with words or actions that hurt others and damage trust in relationships."
        }
      ];
      
      angerDetails.forEach(item => {
        const card = document.createElement("div");
        card.className = "info-item anger";
        card.style.borderLeft = "4px solid var(--color-warn)";
        card.innerHTML = `
          <div class="info-name" style="color: var(--color-warn);">${item.name}</div>
          <div class="info-desc">${item.desc}</div>
        `;
        angerList.appendChild(card);
      });
    }
  } else {
    if (angerHeading) angerHeading.style.display = "none";
    if (angerList) angerList.style.display = "none";
  }
}


// --- 9. UTILITY TOAST NOTIFICATIONS ---

let toastTimer = null;
function showToast(message) {
  DOM.toast.textContent = message;
  DOM.toast.classList.add("show");
  
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    DOM.toast.classList.remove("show");
  }, 2500);
}


// --- 이미지 저장 / 카톡 공유 ---

async function captureResultsCard() {
  // Capture both glass-cards in the results screen
  const resultsSection = document.getElementById("results-screen");
  const cards = resultsSection.querySelectorAll(".glass-card");
  
  // Create a wrapper to capture just the data cards (not buttons)
  const wrapper = document.createElement("div");
  wrapper.style.cssText = "position:fixed;left:-9999px;top:0;background:#090915;padding:20px;border-radius:20px;width:420px;display:flex;flex-direction:column;gap:20px;box-sizing:border-box;";
  
  // Prepend the Connect Retreat logo at the top
  const logo = document.querySelector(".retreat-logo-img");
  if (logo) {
    const logoClone = logo.cloneNode(true);
    logoClone.style.display = "block";
    logoClone.style.width = "100%";
    logoClone.style.height = "auto";
    logoClone.style.marginBottom = "10px";
    logoClone.style.borderRadius = "12px";
    logoClone.style.border = "1px solid rgba(255, 255, 255, 0.1)";
    wrapper.appendChild(logoClone);
  }
  
  cards.forEach(card => {
    const cardClone = card.cloneNode(true);
    wrapper.appendChild(cardClone);
  });
  
  document.body.appendChild(wrapper);
  
  // Brief delay to ensure cloned image resources are ready for capture
  await new Promise(resolve => setTimeout(resolve, 100));
  
  const canvas = await html2canvas(wrapper, {
    backgroundColor: "#090915",
    scale: 2,
    useCORS: true,
    logging: false
  });
  
  document.body.removeChild(wrapper);
  return canvas;
}

async function saveResultsAsImage() {
  const btn = DOM.saveImageBtn;
  const orig = btn.textContent;
  btn.textContent = currentLanguage === "ko" ? "⏳ 생성 중..." : "⏳ Generating...";
  btn.disabled = true;
  try {
    const canvas = await captureResultsCard();
    const link = document.createElement("a");
    const name = (userNickname || "result").replace(/\s+/g, "_");
    link.download = `${name}_결과.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    showToast(currentLanguage === "ko" ? "📸 이미지 저장 완료!" : "📸 Image saved!");
  } catch (e) {
    console.error(e);
    showToast(currentLanguage === "ko" ? "❌ 저장 실패" : "❌ Save failed");
  } finally {
    btn.textContent = orig;
    btn.disabled = false;
  }
}

async function shareResultsImage() {
  const btn = DOM.shareImageBtn;
  const orig = btn.textContent;
  btn.textContent = currentLanguage === "ko" ? "⏳ 공유 준비 중..." : "⏳ Preparing...";
  btn.disabled = true;
  try {
    const canvas = await captureResultsCard();
    const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
    const name = (userNickname || "result").replace(/\s+/g, "_");
    const file = new File([blob], `${name}_결과.png`, { type: "image/png" });
    
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({
        files: [file],
        title: currentLanguage === "ko" ? `${userNickname}의 테스트 결과` : `${userNickname}'s Quiz Result`,
        text: currentLanguage === "ko"
          ? `✨ 2026 Connect Retreat 테스트 결과 — ${userNickname}`
          : `✨ 2026 Connect Retreat Quiz Result — ${userNickname}`
      });
    } else if (navigator.share) {
      await navigator.share({
        title: currentLanguage === "ko" ? "2026 Connect Retreat 결과" : "2026 Connect Retreat Result",
        text: currentLanguage === "ko"
          ? `✨ ${userNickname}의 테스트 결과\nhttps://jesuslovei.github.io/connect-retreat-test/`
          : `✨ ${userNickname}'s quiz result\nhttps://jesuslovei.github.io/connect-retreat-test/`
      });
    } else {
      // PC fallback: just download
      const link = document.createElement("a");
      link.download = `${name}_결과.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      showToast(currentLanguage === "ko"
        ? "💾 PC에서는 이미지로 저장됩니다!"
        : "💾 Image downloaded — share it manually!");
    }
  } catch (e) {
    if (e.name !== "AbortError") {
      console.error(e);
      showToast(currentLanguage === "ko" ? "❌ 공유 실패" : "❌ Share failed");
    }
  } finally {
    btn.textContent = orig;
    btn.disabled = false;
  }
}


function setupEventListeners() {
  // Header elements
  DOM.langToggleBtn.addEventListener("click", toggleLanguage);
  DOM.homeIconBtn.addEventListener("click", () => showScreen("home"));
  DOM.logoContainer.addEventListener("click", () => showScreen("home"));
  
  // Home Screen
  DOM.loveStartBtn.addEventListener("click", () => promptNicknameAndStart("love"));
  if (DOM.loveLearnBtn) {
    DOM.loveLearnBtn.addEventListener("click", () => {
      currentInfoFilter = "love";
      showScreen("info");
      renderInfoDetails(currentInfoFilter);
    });
  }
  DOM.apologyStartBtn.addEventListener("click", () => promptNicknameAndStart("apology"));
  if (DOM.apologyLearnBtn) {
    DOM.apologyLearnBtn.addEventListener("click", () => {
      currentInfoFilter = "apology";
      showScreen("info");
      renderInfoDetails(currentInfoFilter);
    });
  }
  const angerStartBtn = document.getElementById("anger-start-btn");
  if (angerStartBtn) {
    angerStartBtn.addEventListener("click", () => promptNicknameAndStart("anger"));
  }
  if (DOM.angerLearnBtn) {
    DOM.angerLearnBtn.addEventListener("click", () => {
      currentInfoFilter = "anger";
      showScreen("info");
      renderInfoDetails(currentInfoFilter);
    });
  }
  
  // Quiz Screen
  DOM.prevBtn.addEventListener("click", goToPrevQuestion);
  DOM.nextBtn.addEventListener("click", goToNextQuestion);
  
  // Results Screen
  DOM.retakeBtn.addEventListener("click", () => startQuiz(activeQuizType));
  DOM.shareBtn.addEventListener("click", copyResultsToClipboard);
  if (DOM.saveImageBtn) DOM.saveImageBtn.addEventListener("click", saveResultsAsImage);
  if (DOM.shareImageBtn) DOM.shareImageBtn.addEventListener("click", shareResultsImage);
  DOM.learnMoreBtn.addEventListener("click", () => {
    currentInfoFilter = activeQuizType;
    showScreen("info");
    renderInfoDetails(currentInfoFilter);
  });
  
  // Info Screen
  DOM.infoHomeBtn.addEventListener("click", () => showScreen("home"));
  
  // Nickname Modal listeners
  if (DOM.nicknameSubmitBtn) {
    DOM.nicknameSubmitBtn.addEventListener("click", () => {
      const val = DOM.nicknameInput.value.trim();
      if (!val) {
        showToast(TRANSLATIONS[currentLanguage].nicknameRequired);
        return;
      }
      userNickname = val;
      DOM.nicknameModal.classList.remove("active");
      startQuiz(pendingQuizStartType);
    });
  }
  
  if (DOM.nicknameCloseBtn) {
    DOM.nicknameCloseBtn.addEventListener("click", () => {
      DOM.nicknameModal.classList.remove("active");
      pendingQuizStartType = "";
    });
  }
  
  if (DOM.nicknameModal) {
    DOM.nicknameModal.addEventListener("click", (e) => {
      if (e.target === DOM.nicknameModal) {
        DOM.nicknameModal.classList.remove("active");
        pendingQuizStartType = "";
      }
    });
  }

  // Facilitator Screen listeners
  if (DOM.facilitatorOpenBtn) {
    DOM.facilitatorOpenBtn.addEventListener("click", () => {
      DOM.resultsInput.value = "";
      DOM.membersListCard.style.display = "none";
      DOM.groupsResultCard.style.display = "none";
      showScreen("facilitator");
    });
  }
  
  if (DOM.parseResultsBtn) {
    DOM.parseResultsBtn.addEventListener("click", parseSharedResultsText);
  }
  
  if (DOM.generateGroupsBtn) {
    DOM.generateGroupsBtn.addEventListener("click", generateGroups);
  }
  
  if (DOM.copyGroupsBtn) {
    DOM.copyGroupsBtn.addEventListener("click", copyGroupsResult);
  }
  
  if (DOM.facilitatorBackBtn) {
    DOM.facilitatorBackBtn.addEventListener("click", () => showScreen("home"));
  }
  
  // App Manual Modal listeners
  const manualModal = document.getElementById("manual-modal");
  const manualOpenBtn = document.getElementById("manual-open-btn");
  const manualCloseBtn = document.getElementById("manual-close-btn");
  
  if (manualOpenBtn && manualModal) {
    manualOpenBtn.addEventListener("click", () => {
      manualModal.classList.add("active");
    });
  }
  
  if (manualCloseBtn && manualModal) {
    manualCloseBtn.addEventListener("click", () => {
      manualModal.classList.remove("active");
    });
  }
  
  // Close modal when clicking outside content
  if (manualModal) {
    manualModal.addEventListener("click", (e) => {
      if (e.target === manualModal) {
        manualModal.classList.remove("active");
      }
    });
  }
}

// Service Worker Registration for PWA support
function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js')
        .then(reg => console.log('Service Worker registered successfully.', reg.scope))
        .catch(err => console.log('Service Worker registration failed.', err));
    });
  }
}

// Initializer
document.addEventListener("DOMContentLoaded", () => {
  setupEventListeners();
  updateLanguageUI();
  showScreen("home");
  registerServiceWorker();
});
