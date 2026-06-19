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

const MBTI_QUESTIONS = [
  {
    id: 1,
    pair: "EI",
    typeA: "E",
    typeB: "I",
    text: {
      ko: "여럿이 모여 대화하고 나면 활력이 나고 기분이 좋아집니다.",
      en: "I feel energized after spending time with a group of people."
    }
  },
  {
    id: 2,
    pair: "EI",
    typeA: "E",
    typeB: "I",
    text: {
      ko: "새로운 모임이나 파티에서 먼저 말을 건네며 나를 소개합니다.",
      en: "In social gatherings, I usually initiate conversations."
    }
  },
  {
    id: 3,
    pair: "EI",
    typeA: "E",
    typeB: "I",
    text: {
      ko: "생각을 정리할 때 소리 내어 말하거나 사람들과 의논하는 걸 선호합니다.",
      en: "I prefer to talk things out to organize my thoughts."
    }
  },
  {
    id: 4,
    pair: "EI",
    typeA: "E",
    typeB: "I",
    text: {
      ko: "모임이나 단체 활동에서 대화의 중심에 서는 것이 즐겁습니다.",
      en: "I enjoy being the center of attention in groups."
    }
  },
  {
    id: 5,
    pair: "EI",
    typeA: "E",
    typeB: "I",
    text: {
      ko: "새로운 사람들과 쉽게 친해지며 알고 지내는 친구가 많습니다.",
      en: "I make new friends easily and have a wide social circle."
    }
  },
  {
    id: 6,
    pair: "EI",
    typeA: "E",
    typeB: "I",
    text: {
      ko: "바쁘고 활기차며 에너지가 넘치는 환경에 있을 때 흥미롭습니다.",
      en: "I find it exciting to be in a busy, active environment."
    }
  },
  {
    id: 7,
    pair: "EI",
    typeA: "E",
    typeB: "I",
    text: {
      ko: "내 생각이나 감정을 다른 사람에게 비교적 솔직하고 쉽게 털어놓습니다.",
      en: "I share my thoughts and opinions openly with others."
    }
  },
  {
    id: 8,
    pair: "EI",
    typeA: "E",
    typeB: "I",
    text: {
      ko: "말하면서 내 생각을 다듬고 즉각적으로 반응하는 편입니다.",
      en: "I speak first and think about it later."
    }
  },
  {
    id: 9,
    pair: "SN",
    typeA: "S",
    typeB: "N",
    text: {
      ko: "구체적인 사실, 세부 수치, 실제 경험한 일을 더 중요하게 여깁니다.",
      en: "I focus on facts, details, and concrete reality."
    }
  },
  {
    id: 10,
    pair: "SN",
    typeA: "S",
    typeB: "N",
    text: {
      ko: "이미 검증된 익숙한 방법과 규칙을 따르는 것이 편안합니다.",
      en: "I prefer standard, proven ways of doing things."
    }
  },
  {
    id: 11,
    pair: "SN",
    typeA: "S",
    typeB: "N",
    text: {
      ko: "매우 현실적이며, 지금 당장 적용하고 실행할 수 있는 실무를 중시합니다.",
      en: "I am practical and focus on the present moment."
    }
  },
  {
    id: 12,
    pair: "SN",
    typeA: "S",
    typeB: "N",
    text: {
      ko: "상황을 묘사할 때 과장이나 비유 없이 있는 그대로 사실적으로 설명합니다.",
      en: "I describe things in a direct, literal way."
    }
  },
  {
    id: 13,
    pair: "SN",
    typeA: "S",
    typeB: "N",
    text: {
      ko: "이론적인 설명보다는 구체적인 예시와 실습을 통해 배우는 걸 선호합니다.",
      en: "I prefer to learn through concrete examples and practice."
    }
  },
  {
    id: 14,
    pair: "SN",
    typeA: "S",
    typeB: "N",
    text: {
      ko: "보편적인 상식과 즉시 적용 가능한 현실적인 해결책을 선호합니다.",
      en: "I value common sense and practical solutions."
    }
  },
  {
    id: 15,
    pair: "SN",
    typeA: "S",
    typeB: "N",
    text: {
      ko: "주변 사물의 외양, 소리, 냄새 등 오감으로 느껴지는 디테일을 잘 알아챕니다.",
      en: "I pay close attention to sensory details of my surroundings."
    }
  },
  {
    id: 16,
    pair: "SN",
    typeA: "S",
    typeB: "N",
    text: {
      ko: "급격한 변화보다는 현재의 시스템을 안정적으로 점진 개선하는 것이 좋습니다.",
      en: "I value stability and continuous improvement of what exists."
    }
  },
  {
    id: 17,
    pair: "TF",
    typeA: "T",
    typeB: "F",
    text: {
      ko: "의사결정을 할 때 감정을 배제하고 객관적인 이성과 논리에 근거합니다.",
      en: "I make decisions using logical analysis and objective truth."
    }
  },
  {
    id: 18,
    pair: "TF",
    typeA: "T",
    typeB: "F",
    text: {
      ko: "관계를 유지하는 것보다 사실을 정확하게 지적하고 바로잡는 것이 더 중요하다고 봅니다.",
      en: "I tell the truth even if it hurts someone's feelings."
    }
  },
  {
    id: 19,
    pair: "TF",
    typeA: "T",
    typeB: "F",
    text: {
      ko: "주변 사람이 고민을 털어놓으면, 실질적인 해결책과 조언을 즉시 제시합니다.",
      en: "When someone has a problem, I offer practical advice."
    }
  },
  {
    id: 20,
    pair: "TF",
    typeA: "T",
    typeB: "F",
    text: {
      ko: "공정함을 가장 중요하게 생각하며, 누구에게나 예외 없이 일관된 잣대를 적용합니다.",
      en: "I value justice and treat everyone strictly equally."
    }
  },
  {
    id: 21,
    pair: "TF",
    typeA: "T",
    typeB: "F",
    text: {
      ko: "잘 정돈된 논리와 객관적 데이터가 제시될 때 마음에 설득이 일어납니다.",
      en: "I am convinced by logical arguments and data."
    }
  },
  {
    id: 22,
    pair: "TF",
    typeA: "T",
    typeB: "F",
    text: {
      ko: "갈등이 생기면 이성적으로 옳고 그름을 따져 근본 원인을 규명하려 합니다.",
      en: "I analyze conflict to find the root cause."
    }
  },
  {
    id: 23,
    pair: "TF",
    typeA: "T",
    typeB: "F",
    text: {
      ko: "내 자신을 객관적이고 이성적이며 냉철한 사람이라고 생각하는 편입니다.",
      en: "I describe myself as objective, logical, and cool-headed."
    }
  },
  {
    id: 24,
    pair: "TF",
    typeA: "T",
    typeB: "F",
    text: {
      ko: "어떤 일을 성공시키기 위해서는 감정적 유대보다 명확한 목표와 효율성이 최선입니다.",
      en: "I believe efficiency and results are key to success."
    }
  },
  {
    id: 25,
    pair: "JP",
    typeA: "J",
    typeB: "P",
    text: {
      ko: "하루 일과나 여행 계획을 미리 구체적으로 세우고 따를 때 마음이 편합니다.",
      en: "I like to plan and organize my schedule in advance."
    }
  },
  {
    id: 26,
    pair: "JP",
    typeA: "J",
    typeB: "P",
    text: {
      ko: "해야 할 일의 기한을 지켜 마무리하고 결정이 완료되었을 때 개운함을 느낍니다.",
      en: "I feel satisfied when tasks are completed and decided."
    }
  },
  {
    id: 27,
    pair: "JP",
    typeA: "J",
    typeB: "P",
    text: {
      ko: "체계적인 일정표와 명확한 가이드라인이 있을 때 업무 효율이 극대화됩니다.",
      en: "I work best when I have a clear schedule and process."
    }
  },
  {
    id: 28,
    pair: "JP",
    typeA: "J",
    typeB: "P",
    text: {
      ko: "이미 약속되거나 계획된 사항이 갑작스럽게 변경되는 것을 매우 싫어합니다.",
      en: "I dislike last-minute changes to my plans."
    }
  },
  {
    id: 29,
    pair: "JP",
    typeA: "J",
    typeB: "P",
    text: {
      ko: "내가 일하거나 머무는 공간을 항상 정돈하고 정리 정돈하는 걸 좋아합니다.",
      en: "I prefer to clean and organize my space regularly."
    }
  },
  {
    id: 30,
    pair: "JP",
    typeA: "J",
    typeB: "P",
    text: {
      ko: "모호한 상태를 참지 못해 빠른 판단과 결정을 내려 상황을 확실히 매듭짓고자 합니다.",
      en: "I make decisions quickly to get things settled."
    }
  },
  {
    id: 31,
    pair: "JP",
    typeA: "J",
    typeB: "P",
    text: {
      ko: "과제나 프로젝트가 주어지면 여유 있게 미리 시작하여 막판의 스트레스를 피하려 합니다.",
      en: "I start working on projects early to avoid stress."
    }
  },
  {
    id: 32,
    pair: "JP",
    typeA: "J",
    typeB: "P",
    text: {
      ko: "규칙, 매뉴얼, 그리고 조직적인 체계가 있어야 비로소 일이 원활하게 굴러갑니다.",
      en: "Rules and structures help things run smoothly."
    }
  }
];

const ENNEAGRAM_QUESTIONS = [
  { id: 1, text: { ko: "남들이 미처 생각하지 못한 일도 미리 걱정하고 염려하는 편입니다.", en: "I tend to worry about things in advance that others might not even think about." } },
  { id: 2, text: { ko: "힘들고 위험해 보이는 일이라도 주저하지 않고 도전하여 마침내 해결해 냅니다.", en: "I boldly challenge myself to face difficult or risky tasks and eventually succeed." } },
  { id: 3, text: { ko: "늘 무언가 유익한 일을 해야만 할 것 같고, 가만히 쉬는 것은 시간 낭비처럼 느껴집니다.", en: "I feel compelled to be productive, and resting feels like a waste of time." } },
  { id: 4, text: { ko: "놀 때도 필요한 장비나 지식을 제대로 갖추고 계획적으로 즐기는 편입니다.", en: "Even when playing, I prefer to prepare proper gear and enjoy it systematically." } },
  { id: 5, text: { ko: "미스터리, 탐정 소설, 우주나 자연 다큐멘터리 같이 깊이 탐구하는 주제를 좋아합니다.", en: "I enjoy deep investigative topics like mysteries, detective stories, and documentaries." } },
  { id: 6, text: { ko: "감수성이 풍부하여 아름다운 풍경이나 슬픈 이야기를 접할 때 감정의 진폭이 큽니다.", en: "I have rich sensibility, feeling deep emotions when encountering art or stories." } },
  { id: 7, text: { ko: "매사에 정의롭고 올바른 원칙을 지키는 것을 중요하게 생각합니다.", en: "I place great importance on justice and holding onto correct principles." } },
  { id: 8, text: { ko: "다수의 모임보다 신뢰하는 단둘이 만나서 진솔한 속마음을 이야기할 때 편안합니다.", en: "I feel most comfortable sharing honest thoughts in one-on-one conversations rather than groups." } },
  { id: 9, text: { ko: "다른 사람들과 갈등을 빚기보다는 양보하더라도 평화롭고 조화롭게 지내고 싶습니다.", en: "I prefer to maintain harmony and peace, even if I have to make compromises." } },
  { id: 10, text: { ko: "타인의 기분이나 방 안의 공기 흐름, 미묘한 분위기 변화를 남들보다 빠르게 알아챕니다.", en: "I quickly sense other people's feelings and subtle changes in the room's atmosphere." } },
  { id: 11, text: { ko: "경쟁 상황에서 쉽게 물러서지 않으며, 반드시 이기기 위한 계획을 골몰하곤 합니다.", en: "I don't back down in competitive situations and think deeply about how to win." } },
  { id: 12, text: { ko: "자기계발에 끊임없이 에너지를 쏟으며, 명확한 목표를 세우고 달성하는 데 몰두합니다.", en: "I constantly invest in self-improvement and focus on achieving set goals." } },
  { id: 13, text: { ko: "짜릿하고 스릴 넘치는 레저 스포츠나 위험이 따르는 새로운 시도를 즐기는 편입니다.", en: "I enjoy thrilling leisure sports and taking on risky, novel challenges." } },
  { id: 14, text: { ko: "새로운 지식을 배우는 것이 즐거우며, 궁금한 점이 생기면 하루 종일이라도 찾아봅니다.", en: "I love acquiring new knowledge and will spend hours researching my interests." } },
  { id: 15, text: { ko: "같은 예술 작품이나 사건을 접하더라도 남들과는 다른 독창적인 감상을 느낍니다.", en: "I often perceive unique meanings in art or events that others miss." } },
  { id: 16, text: { ko: "평소에는 조용하지만 부당한 요구나 잘못된 행동에 대해서는 당당하게 시정을 요구합니다.", en: "I am usually quiet but speak up firmly against injustice or wrongdoing." } },
  { id: 17, text: { ko: "친밀한 관계의 단짝 친구와 함께 종일 수다를 떨며 시간을 보내는 것을 좋아합니다.", en: "I enjoy spending all day talking and hanging out with a close best friend." } },
  { id: 18, text: { ko: "혼자 외로이 시간을 보내기보다 늘 누군가와 연결되어 함께 시간을 보내고자 합니다.", en: "I prefer to be connected and spend time with others rather than being alone." } },
  { id: 19, text: { ko: "감수성이 예민하여 영화나 책을 보며 눈물을 흘리거나 깊이 공감하는 일이 많습니다.", en: "I easily empathize and shed tears while watching movies or reading books." } },
  { id: 20, text: { ko: "한 번 옳다고 결정한 주장은 중간에 포기하지 않고 끝까지 지켜내려 합니다.", en: "Once I believe in an idea, I stand by it firmly and do not easily give up." } },
  { id: 21, text: { ko: "목표를 달성할 수만 있다면 규칙이나 관행은 다소 유연하게 대처할 수 있다고 봅니다.", en: "I believe rules can be flexible as long as the ultimate goal is achieved." } },
  { id: 22, text: { ko: "축제나 활기찬 모임처럼 흥겨운 분위기가 되면 멈추지 않고 신나게 몰입합니다.", en: "I fully immerse myself in festive, energetic gatherings and hate to stop the fun." } },
  { id: 23, text: { ko: "익숙하고 반복적인 일보다 해보지 않은 새로운 경험에 호기심이 먼저 작동합니다.", en: "I am much more curious about novel experiences than routine, familiar tasks." } },
  { id: 24, text: { ko: "일상 속 소소한 생각들을 글이나 그림, 음악 등으로 남다르게 표현하고 싶어 합니다.", en: "I like to express my thoughts creatively through writing, drawing, or music." } },
  { id: 25, text: { ko: "세상에는 정의롭지 못한 것들이 많아 기회가 되면 모순된 제도를 개혁하고 싶습니다.", en: "There is much injustice in the world, and I wish to reform outdated systems." } },
  { id: 26, text: { ko: "친한 사람과 오랜 시간 지내면서 서로 닮아 가고 관계가 융합되는 것을 느낍니다.", en: "I feel myself blending and sharing traits with those I spend a lot of time with." } },
  { id: 27, text: { ko: "여러 사람이 모여서 왁자지껄하고 다채롭게 어울리는 큰 모임을 선호합니다.", en: "I love large, vibrant social events where many different people mingle." } },
  { id: 28, text: { ko: "소중한 추억이 담긴 물건이나 장난감은 낡고 망가져도 쉽게 버리지 못합니다.", en: "I struggle to discard old items or keepsakes that hold precious memories." } },
  { id: 29, text: { ko: "누군가에게 지배당하거나 끌려다니기보다는 내가 상황을 주도하는 리더가 되는 것이 좋습니다.", en: "I prefer taking charge and leading the situation rather than being controlled." } },
  { id: 30, text: { ko: "공적인 일이나 비즈니스 성과를 낼 때는 사적인 온정이나 친분에 흔들리지 않으려 합니다.", en: "I try to stay cool-headed and not let personal feelings interfere with work results." } },
  { id: 31, text: { ko: "삶은 모험과 같아서 두려워하기보다는 매 순간을 짜릿하고 신나게 만끽하고 싶습니다.", en: "Life is an adventure, and I want to enjoy every moment of it to the fullest." } },
  { id: 32, text: { ko: "내 삶에 당장 이익이 되지 않는 일이라도 신비로운 분야나 관심사에 몰두하기를 좋아합니다.", en: "I easily immerse myself in fascinating topics, even if they aren't practically useful." } },
  { id: 33, text: { ko: "감정이나 상황을 묘사할 때 상상력을 가미해 독창적이고 참신하게 전달합니다.", en: "I describe feelings and situations uniquely, adding creative twists." } },
  { id: 34, text: { ko: "눈앞의 편리를 위해 원칙을 어기거나 요령을 피우는 행동은 받아들이기 어렵습니다.", en: "I find it hard to tolerate cutting corners or violating rules for convenience." } },
  { id: 35, text: { ko: "타인의 슬픈 사연을 들으면 깊이 감정이입하여 위로와 실질적 도움을 주려 합니다.", en: "I deeply empathize with other people's struggles and want to help them." } },
  { id: 36, text: { ko: "내 주변 사람들을 다른 지인에게 소개해 주며 관계망을 연결하는 일을 잘합니다.", en: "I excel at connecting people in my network and introducing friends to one another." } },
  { id: 37, text: { ko: "관심 있는 수집품이나 흥미로운 자료들을 하나씩 모으고 감상하는 취미가 있습니다.", en: "I enjoy collecting items of interest and organizing them for my pleasure." } },
  { id: 38, text: { ko: "평범하고 다재다능한 것보다 한 영역을 깊게 파고들어 최고가 되는 편이 낫습니다.", en: "I prefer to focus deeply on one field and master it rather than being average at many." } },
  { id: 39, text: { ko: "계획한 첫 번째 안이 실패하더라도 당황하지 않고 빠르게 우회 해결책을 찾아냅니다.", en: "If my first plan fails, I quickly adapt and find an alternative route." } },
  { id: 40, text: { ko: "처음 만난 낯선 사람과도 공통 대화 주제를 찾으면 금방 화기애애하게 친해집니다.", en: "I can easily warm up to strangers and become friendly if we share common interests." } },
  { id: 41, text: { ko: "새로운 배움이나 프로젝트에 금방 빠져들지만, 원리를 깨우치면 쉽게 흥미를 잃곤 합니다.", en: "I get excited about new projects but lose interest once the novelty wears off." } },
  { id: 42, text: { ko: "예술 작품이나 문학을 볼 때 작가가 왜 이렇게 은유적으로 표현했는지 이해가 빠릅니다.", en: "I quickly grasp the metaphors and hidden intentions in art and literature." } },
  { id: 43, text: { ko: "규칙과 공중도덕을 철저히 지키며, 사회적으로 모범이 되는 삶을 추구합니다.", en: "I strictly adhere to rules and public ethics, aiming to lead an exemplary life." } },
  { id: 44, text: { ko: "타인 혹은 동물의 눈빛이나 몸짓만 보고도 그들이 무엇을 원하는지 직관적으로 느낍니다.", en: "I intuitively sense what others (or even animals) want through body language." } },
  { id: 45, text: { ko: "성격상 거절을 잘하지 못해 마음이 내키지 않는 부탁도 들어줄 때가 많습니다.", en: "I find it hard to say no, often agreeing to favors I'd rather decline." } },
  { id: 46, text: { ko: "생명력이 있는 화초를 기르거나 애완동물을 정성껏 보살피는 행동에서 보람을 느낍니다.", en: "I find joy and reward in raising plants or caring for animals." } },
  { id: 47, text: { ko: "약자가 부당하게 억압받는 상황에서 영웅처럼 나서서 도와주는 이야기에 크게 공감합니다.", en: "I deeply resonate with stories where someone steps up to defend the weak." } },
  { id: 48, text: { ko: "필요한 자원이나 정보를 가진 중요한 사람을 찾아 관계를 트고 도움을 받는 데 유능합니다.", en: "I am skilled at identifying and building relationships with key people who hold resources." } },
  { id: 49, text: { ko: "남들과 다른 독특한 취미를 가지고 있으며, 굳이 자랑하지 않고 혼자 조용히 즐깁니다.", en: "I have unique hobbies and enjoy them quietly without needing to show off." } },
  { id: 50, text: { ko: "정형화된 규칙이 비효율적이라고 생각되면 개의치 않고 내 방식으로 일 처리를 합니다.", en: "If a rule feels inefficient, I don't hesitate to do things my own way." } },
  { id: 51, text: { ko: "내면의 감정이 벅차오를 때 어떤 예술적 매개체나 표현을 통해서든 표출하고 싶어 합니다.", en: "When overwhelmed with emotion, I feel a strong urge to express it creatively." } },
  { id: 52, text: { ko: "작은 실수를 하더라도 끊임없이 되새기며 자책하고 후회하는 성향이 있습니다.", en: "I tend to dwell on minor mistakes, repeatedly blaming myself and feeling regret." } },
  { id: 53, text: { ko: "예술, 연극, 문학, 음악 등 다양한 창작 예술적 활동에 깊은 관심이 있습니다.", en: "I have a strong interest in creative activities like art, theater, literature, and music." } },
  { id: 54, text: { ko: "새로운 집단이나 낯선 환경에 놓여도 큰 어색함 없이 자연스럽게 융화되는 편입니다.", en: "I adapt smoothly and blend naturally into new groups or environments." } },
  { id: 55, text: { ko: "낯가림이 다소 있어 가깝지 않은 사람 앞에서는 나를 완전히 드러내지 않습니다.", en: "I am somewhat shy and do not fully reveal myself to people I don't know well." } },
  { id: 56, text: { ko: "남들에게 인정받는 성공한 사람이 되기 위해 높은 사회적 지위나 위치를 원합니다.", en: "I strive for high social status to be recognized as a successful individual." } },
  { id: 57, text: { ko: "타인들을 설득하고 한 방향으로 목표를 향해 나아가도록 이끄는 능력이 있습니다.", en: "I have a knack for persuading others and leading them toward a common goal." } },
  { id: 58, text: { ko: "어딘가 얽매이기보다 미지의 세계를 탐험하고 새로운 지평을 개척하고 싶습니다.", en: "I prefer exploring uncharted territories and pioneering new paths over being tied down." } },
  { id: 59, text: { ko: "현실 세계보다는 혼자 책이나 공상, 가상의 상상 속에 빠져 지내는 걸 즐깁니다.", en: "I enjoy escaping into books, daydreams, or virtual worlds more than staying in reality." } },
  { id: 60, text: { ko: "마음을 사로잡는 대상을 만나면 그 현상의 이면에 숨겨진 본질을 알기 위해 집중합니다.", en: "When fascinated by something, I concentrate deeply to understand its underlying essence." } },
  { id: 61, text: { ko: "나에게 맡겨진 일은 작은 부분도 소홀히 하지 않고 완벽하게 완수하려 노력합니다.", en: "I strive to complete my assigned tasks perfectly, paying attention to the smallest details." } },
  { id: 62, text: { ko: "상대방의 호감을 얻는 방법을 알며, 적극적으로 친근하게 다가가 금방 밀접해집니다.", en: "I know how to win people over and can quickly build rapport by approaching them warmly." } },
  { id: 63, text: { ko: "공통 관심사를 가진 사람들과 모임을 결성하거나 주도적으로 모임을 이어 나갑니다.", en: "I love forming groups with shared interests and taking the lead to keep them active." } },
  { id: 64, text: { ko: "변화나 낯선 자극을 조심스럽게 탐색하는 편이어서 적응에 충분한 시간이 필요합니다.", en: "I cautiously process change and need sufficient time to adjust to new situations." } },
  { id: 65, text: { ko: "풍족한 생활을 뛰어넘어 경제적으로 커다란 부와 성공을 이루고자 하는 야망이 있습니다.", en: "I have a strong ambition to achieve great financial wealth and success." } },
  { id: 66, text: { ko: "상황의 흐름을 빠르게 포착해 나에게 유리한 방향으로 판세를 전환하고 활용합니다.", en: "I quickly capture the flow of events and steer situations to my advantage." } },
  { id: 67, text: { ko: "매일 똑같이 반복되는 일상에 금방 지루함을 느껴 자주 변화를 도모하려 합니다.", en: "I easily get bored with daily routines and constantly seek change." } },
  { id: 68, text: { ko: "상황에 대한 충분한 분석과 이해가 끝나기 전에는 섣불리 행동을 결정하지 않습니다.", en: "I do not rush into action before fully analyzing and understanding the situation." } },
  { id: 69, text: { ko: "좋아하는 음악을 듣거나 창작물에 몰입하기 시작하면 외부의 자극을 전혀 잊어버립니다.", en: "Once immersed in music or creative work, I completely tune out the outside world." } },
  { id: 70, text: { ko: "주변을 변화시키기 전에 나 자신부터 끊임없이 성찰하고 수양해야 한다고 생각합니다.", en: "I believe I must continuously reflect and cultivate myself before trying to change others." } },
  { id: 71, text: { ko: "혈연, 동창 등 신뢰할 수 있는 끈끈한 인맥을 기반으로 동업하거나 일하기를 선호합니다.", en: "I prefer to work or partner with a trusted close circle of connections." } },
  { id: 72, text: { ko: "갈등을 피하기 위해 타인의 의견을 잘 경청하고 기꺼이 맞춰주는 조화로운 편입니다.", en: "I listen well and willingly adapt to others' opinions to avoid any confrontation." } },
  { id: 73, text: { ko: "안전하고 친숙한 기본 패턴이 깨지고 급변하는 세상 속에서 다소 피로감을 느낍니다.", en: "I feel somewhat tired in a rapidly changing world where safe, familiar routines are broken." } },
  { id: 74, text: { ko: "실용성만을 쫓기보다는 내 라이프스타일을 멋지고 화려하게 가꾸는 것을 선호합니다.", en: "I prefer styling my life beautifully and elegantly rather than just pursuing utility." } },
  { id: 75, text: { ko: "시련이 오더라도 목표를 끝까지 붙들고 나아가는 흔들리지 않는 끈기가 있습니다.", en: "I possess unshakable resilience, holding onto my goals even when facing setbacks." } },
  { id: 76, text: { ko: "인생의 거친 고난이나 역경을 돌파할 때 내적 성장을 이루고 살아있음을 느낍니다.", en: "I feel alive and grow internally when breaking through tough life challenges." } },
  { id: 77, text: { ko: "내가 깨달은 흥미로운 지식이나 사실들을 정리해서 사람들에게 공유하는 걸 즐깁니다.", en: "I enjoy compiling and sharing the interesting knowledge I've discovered with others." } },
  { id: 78, text: { ko: "혼자만의 공간에서 깊이 성찰하며 마음을 달래는 시간을 고대하곤 합니다.", en: "I look forward to quiet time in my own space for deep reflection and emotional healing." } },
  { id: 79, text: { ko: "긴장을 풀고 주변 사람들과 더 유쾌하고 가볍게 어울릴 수 있는 유연함이 필요합니다.", en: "I need more flexibility to relax and mingle with others in a lighthearted, playful way." } },
  { id: 80, text: { ko: "타인의 아픔이나 상처받은 마음을 들으면 기꺼이 돕고자 하는 온정이 솟아납니다.", en: "Warm compassion arises in me to help when I hear about someone's pain or suffering." } },
  { id: 81, text: { ko: "오늘은 일이 잘 안 풀렸더라도 내일은 또 잘 될 것이라는 긍정적인 낙관주의자입니다.", en: "Even if things didn't go well today, I remain an optimist, believing tomorrow will be better." } }
];

const MBTI_DETAILS = {
  ISTJ: {
    title: { ko: "현실주의자 (Logistician)", en: "Logistician" },
    desc: {
      ko: "사실에 의존하며 신중하고 철저하게 책임을 완수합니다. 매우 신뢰할 수 있고 현실적인 성격입니다.",
      en: "Practical and fact-minded individuals, whose reliability cannot be doubted."
    },
    extended_desc: {
      ko: "ISTJ 유형은 매사에 신중하고 객관적인 사실에 입각하여 일을 처리하는 성실한 현실주의자입니다. 자신이 약속한 의무와 책임을 끝까지 신뢰성 있게 완수하려는 태도가 매우 강하며, 체계적이고 구조화된 규칙 아래에서 가장 높은 업무 효율을 보입니다.",
      en: "ISTJs are practical, meticulous, and highly dedicated individuals. Guided by logic and factual reality, they perform their duties with integrity and strive to maintain order, rules, and stability in their environments."
    },
    traits: { 
      strengths: { ko: "책임감, 정직성, 꼼꼼함", en: "Responsible, Honest, Detail-oriented" }, 
      weaknesses: { ko: "고집스러움, 직설적임, 융통성 부족", en: "Stubborn, Judgmental, Inflexible" },
      strengths_list: {
        ko: ["매우 강력한 책임감과 성실성", "사실과 데이터에 근거한 정밀한 일 처리", "질서와 안정적인 시스템 유지"],
        en: ["Exceptional sense of duty and reliability", "Accurate execution based on concrete facts", "Strong respect for structure and organization"]
      },
      weaknesses_list: {
        ko: ["새로운 규칙이나 변화를 기피하는 완고함", "감정 표현이나 공감 소통의 서투름", "타인의 사소한 실수를 쉽게 비판함"],
        en: ["Stubborn resistance to new rules or changes", "Difficulty expressing emotional empathy", "Prone to judge others' mistakes strictly"]
      }
    },
    relationship: {
      ko: "약속과 예의를 반드시 준수합니다. 이성적인 태도로 소통하며 감정적인 표현보다 실질적인 위로를 원합니다.",
      en: "Highly value duty and integrity. They communicate rationally and prefer practical solutions over emotional validation."
    },
    relationship_extended: {
      ko: "대인관계에서 성실하고 신뢰성 있는 조력자입니다. 말뿐인 애정 표현보다 상대방의 실질적인 부담을 덜어주는 행동을 통해 사랑을 증명합니다. 갈등이 생기면 이성적으로 옳고 그름을 가리려 하여 서운함을 부르기도 하나, 변함없이 든든한 동반자가 됩니다.",
      en: "They express commitment through practical support rather than romantic slogans. In arguments, they analyze logical facts, which may seem cold to sensitive partners, but their loyalty is unwavering."
    },
    facilitator_tip: {
      ko: "체계적이고 순차적인 계획을 준수해야 하는 운영 실무나 품질 검수 역할에 완벽하게 부합합니다. 모호한 상황을 싫어하므로 명확한 일정과 목표를 정해 주세요.",
      en: "Perfect for roles requiring detail checking and adherence to schedules. Provide them with clear specifications and avoid vague directives."
    }
  },
  ISFJ: {
    title: { ko: "수호자 (Defender)", en: "Defender" },
    desc: {
      ko: "타인을 보호하고 헌신하며 주변 사람들을 따뜻하고 세심하게 보살칩니다.",
      en: "Very dedicated and warm protectors, always ready to defend their loved ones."
    },
    extended_desc: {
      ko: "ISFJ 유형은 조용히 타인을 배려하고 헌신적으로 보살피는 마음 따뜻한 수호자입니다. 주변 사람들의 감정과 필요를 아주 세심하게 알아채며, 소중한 이들을 실질적으로 지원할 때 가장 큰 만족감과 인생의 가치를 느낍니다.",
      en: "ISFJs are empathetic, warm-hearted, and quietly protective. They have a strong sense of duty to support their friends and families, showing incredible attention to details regarding others' preferences."
    },
    traits: { 
      strengths: { ko: "세심함, 헌신적, 든든함", en: "Supportive, Reliable, Observant" }, 
      weaknesses: { ko: "자기희생, 감정 억제, 변화 기피", en: "Over-committed, Suppresses feelings, Avoids change" },
      strengths_list: {
        ko: ["타인의 욕구를 미리 알아채는 섬세함", "가까운 이들에 대한 무조건적인 헌신", "질서 있고 조화로운 환경 가꾸기"],
        en: ["Keen observation of others' small needs", "Unconditional loyalty to loved ones", "Creating practical harmony in spaces"]
      },
      weaknesses_list: {
        ko: ["자신의 서운함을 표현하지 않고 쌓아둠", "부탁에 대해 거절하지 못하고 과부하됨", "변화나 낯선 자극을 극도로 조심해함"],
        en: ["Bottling up grievances to avoid friction", "Taking on too much work due to inability to say no", "Struggling to adapt to rapid changes"]
      }
    },
    relationship: {
      ko: "주변 사람들을 뒤에서 조용하고 따뜻하게 챙깁니다. 부드러운 대화와 감정적 교감을 중시합니다.",
      en: "Warmly care for loved ones behind the scenes. They value gentle conversation and mutual emotional security."
    },
    relationship_extended: {
      ko: "사랑하는 사람의 일상이나 선호도를 기억하고 있다가 서프라이즈로 챙겨주는 것을 좋아합니다. 다툼을 극도로 지양하며 감정적인 서운함을 겉으로 드러내지 않다가 깊이 곪기도 하므로, 평소에 감정을 편안하게 털어놓도록 도와주어야 합니다.",
      en: "They remember birthdays, small preferences, and details to surprise partners. They avoid conflict by suppressing feelings, which can lead to sudden burnout. Encourage them to speak their mind safely."
    },
    facilitator_tip: {
      ko: "조원들의 필요를 조용히 서포트하고 갈등을 예방하는 훌륭한 촉진자입니다. 이들이 자신의 한계를 넘어서서 과도하게 짐을 지지 않도록 역할을 꼼꼼하게 배분해 주세요.",
      en: "Excellent helper and harmonizer who keeps the team together. Monitor their workload as they tend to accept extra tasks without complaining."
    }
  },
  INFJ: {
    title: { ko: "옹호자 (Advocate)", en: "Advocate" },
    desc: {
      ko: "차분하고 신비로우며 이상주의적 성향을 지닌 깊고 영감을 주는 조용한 강자입니다.",
      en: "Quiet and mystical, yet very inspiring and tireless idealists."
    },
    extended_desc: {
      ko: "INFJ 유형은 세상을 더 나은 곳으로 변화시키고자 하는 확고한 이상과 영적 통찰력을 지닌 신비로운 옹호자입니다. 겉보기에는 조용하지만 내면에는 사람과 세상을 정화하려는 깊은 신념을 품고 있으며, 타인의 숨겨진 심리와 아픔을 치유하는 능력이 탁월합니다.",
      en: "INFJs are insightful, idealistic, and deeply compassionate. Driven by strong inner principles, they seek to find meaning in everything and quiet but tireless ways to uplift society and inspire personal growth."
    },
    traits: { 
      strengths: { ko: "통찰력, 이상주의, 강한 신념", en: "Insightful, Creative, Principled" }, 
      weaknesses: { ko: "완벽주의, 예민함, 쉽게 소진됨", en: "Extremely private, Perfectionistic, Prone to burnout" },
      strengths_list: {
        ko: ["사람과 상황의 이면을 꿰뚫어 보는 통찰", "타인의 성장과 비전을 격려하는 이상주의", "자신의 가치를 실현하는 끈기"],
        en: ["Deep insight into human nature and patterns", "Altruistic drive to inspire others", "Unshakable dedication to their values"]
      },
      weaknesses_list: {
        ko: ["현실과 타협하지 못하는 지나친 이상주의", "마음의 장벽이 높고 사생활을 거의 감춤", "정서적 에너지가 과도하여 쉽게 소진됨"],
        en: ["Overly idealistic, leading to disappointment", "Guarding private thoughts and keeping distance", "High susceptibility to emotional burnout"]
      }
    },
    relationship: {
      ko: "영적인 교감과 깊이 있는 인생 대화를 갈망합니다. 서로의 내적 성장과 비전을 격려하는 관계를 지향합니다.",
      en: "Crave deep, spiritual connections and meaningful talks. They strive for mutual growth and shared visions."
    },
    relationship_extended: {
      ko: "가벼운 관계보다 영적이고 정서적인 깊은 울림이 있는 단 한 사람과의 소통을 갈망합니다. 서로의 진정성을 확인하고 내적 신념을 나눌 때 강한 유대감을 느끼며, 서로를 더 나은 인격체로 도약시키는 관계를 완성하고자 노력합니다.",
      en: "They despise shallow hookups or fake friendships. They seek emotional intimacy and value sharing deep reflections. They want a relationship that inspires both to walk higher paths in life."
    },
    facilitator_tip: {
      ko: "조원들의 고민을 듣고 내적인 의미를 발견하도록 돕는 정서적 등대 역할에 최적입니다. 다만, 단체 사교 상황보다는 1:1 대화나 의미 있는 주제 발표를 선호합니다.",
      en: "Superb as an emotional compass or mediator. They perform best in quiet reflection or structured 1-on-1 sharing rather than rowdy group brainstorms."
    }
  },
  INTJ: {
    title: { ko: "전략가 (Architect)", en: "Architect" },
    desc: {
      ko: "상상력이 풍부하며 계획적이고 분석적인 태도로 모든 것에 자신만의 전략을 구축합니다.",
      en: "Imaginative and strategic thinkers, with a plan for everything."
    },
    extended_desc: {
      ko: "INTJ 유형은 호기심이 많고 이성적이며 모든 현상을 계획적이고 분석적으로 설계하는 독자적인 전략가입니다. 관행에 의문을 던지며 끊임없이 시스템을 혁신하려 하고, 복잡한 난제를 주체적으로 분석하여 완벽한 장기 해결책을 도출해 냅니다.",
      en: "INTJs are logical, analytical, and highly independent strategists. They love structure and logic, constantly questioning old ways of doing things and using their foresight to design grand plans to achieve goals."
    },
    traits: { 
      strengths: { ko: "전략적, 독립성, 문제 해결력", en: "Rational, Informed, Independent" }, 
      weaknesses: { ko: "이성 만능주의, 비판적, 타인 감정 소홀", en: "Dismissive of emotions, Critical, Socially detached" },
      strengths_list: {
        ko: ["거시적 전략과 시스템 설계 능력", "어떤 비판에도 흔들리지 않는 독립성", "합리적이고 효율적인 문제 타파"],
        en: ["Outstanding macro-strategic and system planning", "High independence and self-direction", "Highly efficient problem-solving skills"]
      },
      weaknesses_list: {
        ko: ["상대방의 감정적 하소연을 비합리적으로 봄", "차갑고 단호한 직설적인 화법", "사교적 관계망 유지의 무관심"],
        en: ["Impatience with emotional validation", "Overly blunt and analytical communication style", "Neglect of casual social connections"]
      }
    },
    relationship: {
      ko: "이성적인 원칙과 지적 토론을 선호합니다. 감정 낭비를 혐오하며 명확하고 효율적인 소통을 추구합니다.",
      en: "Prefer rational principles and intellectual debates. They value logical clarity and dislike emotional clutter."
    },
    relationship_extended: {
      ko: "관계를 맺을 때 지적 매력과 공통의 흥미가 중요하게 작동합니다. 밀당이나 감정적 줄다리기를 낭비로 여기며, 솔직하고 명확하게 서로의 기준을 조율하길 원합니다. 서툴지만 한 번 신뢰한 연인에게는 전폭적인 지지를 보냅니다.",
      en: "They look for intellectual compatibility and respect. They dislike drama or passive-aggressive behavior, preferring clear and logical negotiation. They show loyalty through helpful problem-solving."
    },
    facilitator_tip: {
      ko: "조별 방향성을 검토하거나 장기적인 마스터 플랜을 구성하는 핵심 두뇌로 기능합니다. 주관적인 비판을 기분 나빠하지 않고 논리로 풀어내는 소그룹의 냉철한 뼈대입니다.",
      en: "Ideal for architecting plans and analyzing root causes. Give them autonomy to solve hard problems, and do not waste their time with shallow chatter."
    }
  },
  ISTP: {
    title: { ko: "장인 (Virtuoso)", en: "Virtuoso" },
    desc: {
      ko: "실용적이고 대담한 장인이며, 직접 만지고 배우며 문제를 해결하는 데 능숙합니다.",
      en: "Bold and practical experimenters, masters of all kinds of tools."
    },
    extended_desc: {
      ko: "ISTP 유형은 실용적인 이성과 즉각적인 순발력으로 현실을 탐구하는 대담한 장인입니다. 장황한 이론이나 매뉴얼보다는 직접 몸으로 부딪혀 배우는 것을 좋아하며, 위기 상황이 닥치면 누구보다 냉철하고 융통성 있게 문제 해결책을 내놓습니다.",
      en: "ISTPs are practical, rational, and highly adaptable problem-solvers. They enjoy learning by doing and using all kinds of tools, showing incredible coolness under pressure and quick reflexes to resolve crisis."
    },
    traits: { 
      strengths: { ko: "적응력, 실용성, 침착함", en: "Optimistic, Creative, Practical" }, 
      weaknesses: { ko: "냉담함, 쉽게 실증 냄, 사생활 차단", en: "Private, Easily bored, Dislike commitment" },
      strengths_list: {
        ko: ["돌발 상황을 수습하는 뛰어난 기동력", "사실에 근거한 실용적이고 유연한 대처", "위기 상황 속에서도 침착한 이성 유지"],
        en: ["Excellent crisis management and adaptability", "Flexible reasoning based on practical needs", "Unshakable calm under emergency situations"]
      },
      weaknesses_list: {
        ko: ["구속받는 규칙이나 긴 기한에 쉽게 지루해함", "자신의 사생활을 철저히 닫아둠", "상대방의 감정 변화에 대체로 무심함"],
        en: ["Dislike rigid schedules and routine chores", "Extremely guarded about private affairs", "Indifference to emotional subtleties of others"]
      }
    },
    relationship: {
      ko: "서로의 사생활과 자유 영역을 철저히 존중합니다. 말보다 취미나 행동을 같이하며 감정을 표현합니다.",
      en: "Strictly respect personal space and freedom. They prefer expressing bonding through actions and shared hobbies."
    },
    relationship_extended: {
      ko: "상대방과 지나치게 밀착되어 정서적 구속을 느끼는 것을 경계합니다. 각자의 자유와 사적인 시간표를 인정해 주길 강력히 원하며, 거창한 사랑 고백보다 오토바이를 타거나 게임을 하는 등 행동을 같이 할 때 유대감을 확인합니다.",
      en: "They need freedom and plenty of breathing room. They hate clinginess. They show affection through physical help or participating in dynamic hobbies together rather than verbose poetry."
    },
    facilitator_tip: {
      ko: "예측 불가능한 돌발 과제나 비상 대처 미션을 맡겼을 때 특유의 침착함으로 돌파구를 찾습니다. 장황하게 회의를 길게 끄는 것보다 핵심 결과 위주로 자유를 보장해 주세요.",
      en: "Excellent at rapid fixing. Empower them with independent assignments where they can design tactical solutions. Keep meetings short and concise."
    }
  },
  ISFP: {
    title: { ko: "예술가 (Adventurer)", en: "Adventurer" },
    desc: {
      ko: "융통성 있고 매력적인 탐험가형 예술가로 매 순간 새로운 경험을 찾아다닙니다.",
      en: "Flexible and charming artists, always ready to explore and experience something new."
    },
    extended_desc: {
      ko: "ISFP 유형은 다정하고 온화한 성품을 지닌 예술가적 영혼의 탐험가입니다. 매 순간 마주하는 세상의 미적인 아름다움과 정서를 깊이 음미하며, 타인의 의견과 성향을 틀에 가두지 않고 있는 그대로 부드럽게 존중하는 자유주의자입니다.",
      en: "ISFPs are gentle, warm, and creative explorers. They live in the present moment, experiencing the world visually and sensory-wise. They value internal harmony and allow everyone to be themselves without judgment."
    },
    traits: { 
      strengths: { ko: "친근함, 풍부한 예술감성, 온화함", en: "Artistic, Imaginative, Warm-hearted" }, 
      weaknesses: { ko: "지나친 예민함, 회피성향, 미래 계획 부족", en: "Easily stressed, Overly competitive, Unpredictable" },
      strengths_list: {
        ko: ["타인의 감정을 포용하는 열린 따뜻함", "감각적인 디자인과 풍부한 감수성", "다툼을 피하는 유연한 성품"],
        en: ["Warm acceptance of others' differences", "Strong aesthetic sense and visual creativity", "Highly flexible and cooperative nature"]
      },
      weaknesses_list: {
        ko: ["부정적인 의견 대립을 극도로 회피함", "스트레스에 취약해 쉽게 잠적하거나 회피함", "미래 지향적인 거시 계획 수립의 어려움"],
        en: ["Extreme avoidance of verbal confrontation", "Prone to withdraw under high emotional stress", "Difficulty creating structured future blueprints"]
      }
    },
    relationship: {
      ko: "조용히 상대의 편의를 봐주며 다툼을 피하려 노력합니다. 자유롭고 구속 없는 열린 관계를 원합니다.",
      en: "Gently support others and seek to avoid arguments. They value open relationships with plenty of freedom."
    },
    relationship_extended: {
      ko: "사랑을 할 때 상대방을 소유하거나 구속하려 들지 않고 온화하게 곁에 머뭅니다. 작은 말이나 비판에도 마음에 상처를 입어 서운함을 속으로 삭이기 일쑤이므로, 다정하고 친근한 어조로 이들의 마음을 살포시 열어 주어야 합니다.",
      en: "They seek soft, stress-free bonding. They easily get hurt by criticism and choose to isolate themselves rather than arguing. Approach them with gentle, encouraging gestures and avoid loud arguments."
    },
    facilitator_tip: {
      ko: "조원들의 나눔을 끝까지 따뜻하게 경청하며 조 내의 긴장감을 낮추는 윤활유가 됩니다. 너무 엄격하고 비판적인 분위기의 조에 배치되면 이들이 마음의 문을 닫으므로 유의하세요.",
      en: "Excellent listener and safety buffer. Keep them away from highly confrontational roles, and allow them to contribute through artistic formatting or presentation visuals."
    }
  },
  INFP: {
    title: { ko: "중재자 (Mediator)", en: "Mediator" },
    desc: {
      ko: "이타적이고 다정다감하며 선한 일에 앞장서는 마음이 따뜻하고 섬세한 중재자입니다.",
      en: "Poetic, kind and altruistic people, always eager to help a good cause."
    },
    extended_desc: {
      ko: "INFP 유형은 따뜻한 정서와 무한한 상상력, 이상적 가치를 마음에 품고 살아가는 섬세한 중재자입니다. 진정성을 그 무엇보다 중시하며, 타인의 정서적 상처에 깊이 공감하고 이를 치유하는 진솔한 소통을 통해 정서적 일치감을 이뤄냅니다.",
      en: "INFPs are quiet, creative, and deeply empathetic idealists. They value authenticity and are driven by high personal values. They seek to bring hope, kindness, and healing to the people around them."
    },
    traits: { 
      strengths: { ko: "공감 능력, 창의성, 이상주의", en: "Empathetic, Creative, Passionate" }, 
      weaknesses: { ko: "비현실성, 상처받기 쉬움, 과도한 자책", en: "Overly idealistic, Self-sacrificing, Vulnerable to criticism" },
      strengths_list: {
        ko: ["타인의 감정을 그대로 느끼는 극진한 공감력", "문학과 예술 이면의 은유적 창의성", "선한 동기와 이상을 추구하는 순수함"],
        en: ["Profound empathy and emotional sensitivity", "Poetic creativity and rich imagination", "Pure devotion to noble principles and ideas"]
      },
      weaknesses_list: {
        ko: ["지나치게 상처를 깊게 입고 자책하는 경향", "현실의 삭막함이나 세부 정리에 취약함", "타인을 지나치게 이상화하다 실망함"],
        en: ["Dwelling on criticism and feeling self-blame", "Struggling with cold reality or administrative chores", "Idealizing partners, leading to disappointment"]
      }
    },
    relationship: {
      ko: "감정적 깊이와 진정성 있는 내적 신념의 공유를 중요하게 여깁니다. 따뜻한 지지와 칭찬에 마음을 엽니다.",
      en: "Value deep emotional intimacy and authentic beliefs. They respond best to warm appreciation and praise."
    },
    relationship_extended: {
      ko: "관계에서 겉도는 가벼운 나눔보다 영혼을 흔드는 진실한 정서적 합일을 갈망합니다. 정성을 쏟아 상대의 감정적 버팀목이 되며, 오직 나를 알아주고 칭찬해 주는 상대의 진정성을 확인할 때 비로소 마음 깊은 안식을 느낍니다.",
      en: "They seek romantic and deep soul-mate connections. They want partners who listen to their complex inner world and appreciate their unique gifts. They flourish under tender encouragement and wilt under neglect."
    },
    facilitator_tip: {
      ko: "조별 나눔 시 가장 따뜻하고 정서적으로 깊이 있는 나눔 분위기를 형성합니다. 세부 기획서 정리나 기한 압박은 이들에게 큰 부담이 되므로, 부드럽게 시간 관리를 보완해 줄 동료를 붙여주세요.",
      en: "Ideal for setting a safe, caring sharing climate in groups. They are weak at administrative tasks under strict deadlines. Pair them with a structured scheduler."
    }
  },
  INTP: {
    title: { ko: "사색가 (Logician)", en: "Logician" },
    desc: {
      ko: "지적 호기심이 끊이지 않으며, 혁신적인 탐구 정신으로 진리를 찾아 나섭니다.",
      en: "Innovative inventors with an unquenchable thirst for knowledge."
    },
    extended_desc: {
      ko: "INTP 유형은 세상의 현상을 관찰하여 복잡한 논리 법칙을 규명해 내는 탐구자입니다. 끊임없이 지식을 추구하며, 창의적인 대안 기획이나 전략 구상에서 놀라운 재치를 발휘합니다. 때로 생각이 지나치게 깊어 사교적인 모임에서 고립되기도 합니다.",
      en: "INTPs are logical, intellectual, and original thinkers. They love decoding hidden systems, solving puzzles, and designing innovative solutions. Though quiet, they possess an unquenchable thirst for truths."
    },
    traits: { 
      strengths: { ko: "분석력, 독창성, 객관성", en: "Analytical, Original, Open-minded" }, 
      weaknesses: { ko: "비판적 성향, 딴생각 자주 함, 감정 둔감", en: "Condescending, Absent-minded, Insensitive to feelings" },
      strengths_list: {
        ko: ["복잡한 논리 구조를 짚어내는 탁월한 분석력", "독창적이고 혁신적인 대안 설계 능력", "편견 없는 수용성과 객관성"],
        en: ["Outstanding analytical power for systems", "Highly original and creative conceptualization", "Open-minded and rational objectivity"]
      },
      weaknesses_list: {
        ko: ["타인의 주관적 감정이나 아픔에 다소 둔감함", "머릿속 아이디어 대비 실무 실행력 결여", "사소한 사교 예절이나 예의에 서투름"],
        en: ["Difficulty validating subjective feelings", "Prone to plan endlessly but struggle to execute", "Negligent of minor social etiquette rules"]
      }
    },
    relationship: {
      ko: "지적인 아이디어와 탐구를 유쾌하게 나눕니다. 서투르지만 겉과 속이 같은 진솔하고 담백한 관계를 맺습니다.",
      en: "Enjoy sharing intellectual curiosity and ideas. While socially quiet, they are honest, direct, and straightforward."
    },
    relationship_extended: {
      ko: "의무적인 사교 모임이나 의례적인 대화보다는 서로의 호기심을 지적으로 나누며 성장하는 관계를 사랑합니다. 감정적 위로나 리액션은 서툴지만, 겉과 속이 완전히 같은 꾸밈없는 태도로 항상 담백하고 진솔하게 상대를 대합니다.",
      en: "They seek mates who value intellectual banter and logical honesty. They show love by offering helpful advice and solutions. They are extremely honest and lack any deceptive pretense."
    },
    facilitator_tip: {
      ko: "소그룹의 방향이 엇나갈 때 날카롭게 오류를 바로잡고 전략적 기획을 수립하는 데 발군입니다. 이들을 지배하려 하지 말고 독립적인 조사 기회와 결과 발표를 맡길 때 최고의 효율을 보입니다.",
      en: "Excellent for solving complex dilemmas. Give them space to research independently and report their findings. Do not micromanage them with rigid routines."
    }
  },
  ESTP: {
    title: { ko: "사업가 (Entrepreneur)", en: "Entrepreneur" },
    desc: {
      ko: "명석하고 에너지가 넘치며, 스릴과 위기 상황에서도 주도적으로 해결책을 실행합니다.",
      en: "Smart, energetic and very perceptive people, who truly enjoy living on the edge."
    },
    extended_desc: {
      ko: "ESTP 유형은 거침없는 열정과 빠른 상황 판단력으로 매 순간 기회를 포착하는 사업가형 인재입니다. 현실의 안전지대에 머물기보다 끊임없이 새로운 현장에서 몸소 부딪혀 기쁨을 얻으며, 행동이 매우 즉흥적이고 기동성이 뛰어납니다.",
      en: "ESTPs are dynamic, action-oriented, and highly observant. They thrive in active environments, seizing opportunities instantly and solving immediate problems through practical and bold tactics."
    },
    traits: { 
      strengths: { ko: "대담함, 뛰어난 기회 포착, 사교적", en: "Bold, Direct, Socially dynamic" }, 
      weaknesses: { ko: "충동적, 장기 비전 결여, 무딘 공감", en: "Insensitive, Impatient, Risk-prone" },
      strengths_list: {
        ko: ["어떤 난관도 뚫고 가는 거침없는 기동성", "현장을 즉시 매료시키는 유쾌한 화술", "상황 분석이 빠른 기회 포착"],
        en: ["Fearless drive to start and fix problems", "Vibrant, charming, and persuasive social style", "Quick detection of practical opportunities"]
      },
      weaknesses_list: {
        ko: ["결과를 섣불리 예단하여 추진하는 충동성", "장기적인 계획 수립이나 위험 대비 부족", "타인의 약한 감정 변화를 무시하고 넘어감"],
        en: ["Impatient rushing into physical actions", "Dislike of long-term predictions and structures", "Prone to ignore emotional sensitivities of others"]
      }
    },
    relationship: {
      ko: "만나서 역동적인 스포츠나 활동을 하는 걸 좋아합니다. 지금 당장의 스릴과 즐거운 경험을 공유합니다.",
      en: "Love sharing dynamic, physical activities. They communicate playfully and focus on present fun."
    },
    relationship_extended: {
      ko: "지루하고 똑같은 만남은 에너지를 낮춥니다. 다채로운 맛집 탐색이나 레저 스포츠, 유머러스한 티키타카를 공유할 때 사랑을 확인합니다. 뒤끝이 없이 쿨하게 의견을 소통하지만 가끔 타인의 슬픈 호소에 다소 둔감하게 대처해 마찰이 생깁니다.",
      en: "They show bonding through active adventures. They speak directly and value honesty, but struggle to respond to emotional weeping. Keep interactions lighthearted, transparent, and direct."
    },
    facilitator_tip: {
      ko: "소그룹 분위기를 순식간에 달궈놓는 유쾌한 마스코트가 됩니다. 구호 제창, 미니 게임 진행, 주도적인 현장 과제 등 역동적인 행동 미션을 할당해 주십시오.",
      en: "Perfect for high-energy icebreaking and field-based assignments. Keep them engaged with immediate, hands-on goals rather than theoretical discussions."
    }
  },
  ESFP: {
    title: { ko: "연예인 (Entertainer)", en: "Entertainer" },
    desc: {
      ko: "사교적이고 즉흥적이며 낙천적입니다. 언제나 주변에 쾌활한 분위기를 만들어 냅니다.",
      en: "Spontaneous, energetic and enthusiastic people – life is never boring around them."
    },
    extended_desc: {
      ko: "ESFP 유형은 낙천적이고 사교적인 에너지를 소유한 무대의 연예인입니다. 주변 사람들과 다채롭고 친근하게 어울리며 사람들의 단점을 들추지 않고 웃음을 전달하려 애씁니다. 일상에서 소박한 삶의 즐거움과 미적인 감성을 발견하는 재주가 있습니다.",
      en: "ESFPs are warm, friendly, and highly spontaneous entertainers. They love socializing and bring positive vibes wherever they go, prioritizing immediate joy, aesthetics, and mutual laughter in relationships."
    },
    traits: { 
      strengths: { ko: "낙천적, 유쾌함, 실용적 감각", en: "Outgoing, Spontaneous, Aesthetic sense" }, 
      weaknesses: { ko: "계획 부족, 진지함 결여, 비판 회피", en: "Easily bored, Avoids conflict, Lacks long-term focus" },
      strengths_list: {
        ko: ["사교계를 매료시키는 무한한 사교성", "모임을 유쾌하게 만드는 긍정 에너지", "의상이나 인테리어 등 뛰어난 감각"],
        en: ["Exceptional talent for building instant rapport", "Endless enthusiasm that lifts team spirit", "Sharp eye for aesthetics, style, and fun"]
      },
      weaknesses_list: {
        ko: ["인생의 무겁고 진지한 주제 회피", "세부 기한 준수와 조직적 계획 결여", "자신의 단점이나 비판을 들으면 급격히 위축"],
        en: ["Avoiding difficult or highly serious debates", "Difficulty staying organized under tight deadlines", "Highly sensitive to criticism, taking it personally"]
      }
    },
    relationship: {
      ko: "모임 분위기를 밝고 화기애애하게 만듭니다. 즐거운 소동을 같이 벌이거나 즐거움을 주고받길 원합니다.",
      en: "Lighten up any gathering with energy. They thrive on shared laughs, fun adventures, and constant encouragement."
    },
    relationship_extended: {
      ko: "함께 있을 때 유쾌하고 신나는 에피소드가 쏟아지는 활기찬 연인입니다. 상대방이 나를 위해 다정한 칭찬과 리액션을 아낌없이 부어주길 기대하며, 갈등 상황에서는 무거운 정적을 피하고자 분위기를 억지로 돌리거나 잠적하기도 합니다.",
      en: "They want relationships filled with laughter, sensory fun, and constant verbal affection. They react very poorly to cold silent treatments. Assure them of your love before trying to discuss serious problems."
    },
    facilitator_tip: {
      ko: "소그룹의 분위기가 정적에 휩싸였을 때 기분을 환기해 주는 탁월한 엔터테이너입니다. 팀의 행사를 준비하거나 환대하는 역할을 배정할 때 빛이 납니다.",
      en: "Ideal for welcoming newcomers and orchestrating group celebrations. Keep them focused by breaking long assignments into smaller, action-focused segments."
    }
  },
  ENFP: {
    title: { ko: "활동가 (Campaigner)", en: "Campaigner" },
    desc: {
      ko: "열정적이고 독창적이며 활기가 넘칩니다. 타인과 유대감을 맺으며 웃음을 잃지 않습니다.",
      en: "Enthusiastic, creative and sociable free spirits, who can always find a reason to smile."
    },
    extended_desc: {
      ko: "ENFP 유형은 사교적이고 상상력이 풍부하여 늘 새로운 아이디어와 희망을 찾아 나서는 활동가입니다. 타인의 잠재력과 재능에 진심 어린 격려를 아끼지 않으며, 사람과 사람을 유기적으로 엮어내는 활기찬 소통의 촉진자입니다.",
      en: "ENFPs are enthusiastic, creative, and warm-hearted free spirits. They love exploring possibilities and connecting with people on deep values, acting as inspiring campaign advocates for growth and creativity."
    },
    traits: { 
      strengths: { ko: "사교성, 번뜩이는 아이디어, 공감대", en: "Enthusiastic, Creative, Friendly" }, 
      weaknesses: { ko: "뒷무리 부족, 집중 분산, 과도한 예민함", en: "People-pleasing, Disorganized, Prone to overthinking" },
      strengths_list: {
        ko: ["타인을 끌어당기는 높은 에너지와 친근함", "풍부하고 다각적인 아이디어 도출력", "상대를 편안하게 위로해 주는 공감"],
        en: ["Captivating warmth and friendly communication", "Outstanding brainstorming of creative concepts", "Genuine support and encouragement for others"]
      },
      weaknesses_list: {
        ko: ["일을 벌여놓고 마무리하지 못하는 경향", "세부 기획안 정리 시 쉽게 집중 분산", "상대의 사소한 말도 나쁘게 확대 해석"],
        en: ["Prone to start projects but struggle to finish", "Easily distracted by new options, ignoring rules", "Prone to overthinking other people's motives"]
      }
    },
    relationship: {
      ko: "풍부한 아이디어와 따뜻한 리액션으로 상대방을 지지합니다. 서로의 개성을 칭찬해 주는 대화를 좋아합니다.",
      en: "Support partners with creative ideas and rich, enthusiastic reactions. They love positive feedback."
    },
    relationship_extended: {
      ko: "상대방에게 끊임없이 창의적인 자문과 사랑의 에너지를 쏟아붓습니다. 겉치레 칭찬이 아닌, 나의 개성을 인정하는 깊은 정서적 나눔을 고대하며, 파트너와 함께 꿈을 그리며 성장하는 비전을 가장 큰 행복으로 생각합니다.",
      en: "They pour creative warmth into relationships. They look for validation of their core values, not just shallow flattery. They thrive when dreaming of a shared future with their partners."
    },
    facilitator_tip: {
      ko: "조별 토의나 브레인스토밍 단계에서 번뜩이는 대안을 수집하는 기획 회의 주도에 완벽합니다. 다만 기한을 지키는 힘이 부족할 수 있어, 꼼꼼한 마감 마스터와 팀을 구성해 주어야 합니다.",
      en: "Perfect for kick-starting ideas and raising group energy. They need to be paired with structured individuals who can keep them anchored and ensure timelines are met."
    }
  },
  ENTP: {
    title: { ko: "변론가 (Debater)", en: "Debater" },
    desc: {
      ko: "지적인 자극을 사랑하며, 고정관념을 타파하고 새로운 아이디어를 논박하며 찾아냅니다.",
      en: "Smart and curious thinkers who cannot resist an intellectual challenge."
    },
    extended_desc: {
      ko: "ENTP 유형은 기존의 관습과 틀에 끊임없이 의문을 제기하며 지적 아이디어를 발전시키는 변론가입니다. 빠르고 명석한 두뇌와 기발한 언변을 바탕으로 논박을 즐기며, 거친 토론 속에서 획기적인 진리와 해결책을 수집해 내는 지적 모험가입니다.",
      en: "ENTPs are clever, curious, and witty innovators who thrive on intellectual challenges. They enjoy playing devil's advocate to test boundaries and strip away outdated rules to reveal fresh pathways."
    },
    traits: { 
      strengths: { ko: "혁신성, 지적 호기심, 유머러스함", en: "Innovative, Direct, Witty" }, 
      weaknesses: { ko: "논쟁 선호, 끈기 결여, 공감 무관심", en: "Argumentative, Insensitive, Prone to start but not finish" },
      strengths_list: {
        ko: ["고정관념을 파괴하는 파괴적 혁신 기획력", "유머와 재치가 넘치는 다각적 언변", "지칠 줄 모르는 강력한 학습 지식 축적"],
        en: ["Out-of-the-box system conceptualization", "Witty and highly engaging verbal banter", "Endless intellectual curiosity and learning drive"]
      },
      weaknesses_list: {
        ko: ["상대의 감정을 상하게 할 수 있는 논쟁 선호", "단조롭고 체계적인 반복 실무의 피로감", "시작은 거창하나 마무리가 모호함"],
        en: ["Prone to ignite arguments that hurt sensitivities", "Strong dislike of routine operations or schedules", "Excellent starter but weak finisher of projects"]
      }
    },
    relationship: {
      ko: "지적인 위트와 티키타카 토론을 매우 즐깁니다. 통제받는 것을 혐오하며 끊임없는 영적 자극을 요구합니다.",
      en: "Thrive on witty banter and debate. They dislike routine and seek intellectually stimulating dynamics."
    },
    relationship_extended: {
      ko: "대화할 때 유머러스한 티키타카와 재치 있는 토론을 핵심 애정 교환으로 봅니다. 속박당하거나 나의 생각을 규정하려는 시도를 혐오하며, 나를 지적으로 자극하고 한계에 도전하게 해주는 유연하고 활기찬 관계를 사랑합니다.",
      en: "They bond through debate and intellectual wit. They cannot tolerate a partner who controls or limits their freedom. They express love through brainstorming ways to improve your life."
    },
    facilitator_tip: {
      ko: "경직된 해결 구도에 갇혀 있을 때 완전히 판을 엎는 기발한 우회 대안을 설계해 옵니다. 다만, 사소한 의견 논쟁으로 조원들의 마음에 상처를 내지 않도록 사전에 안전선을 조율해 주세요.",
      en: "Great for unlocking creative standstills in brainstorming. Remind them gently to monitor their tone during discussions so they do not isolate sensitive team members."
    }
  },
  ESTJ: {
    title: { ko: "관리자 (Executive)", en: "Executive" },
    desc: {
      ko: "사물과 사람을 관리하는 데 타의 추종을 불허하는 뛰어난 실력을 가진 행정가입니다.",
      en: "Excellent administrators, unsurpassed at managing things or people."
    },
    extended_desc: {
      ko: "ESTJ 유형은 사회적 도덕과 법칙, 체계를 명확히 구축하고 이를 정교하게 통솔하는 강직한 관리자입니다. 혼란과 무질서를 기피하며, 든든한 실행력과 투명한 의사 결정으로 공동체를 규정하고 수호하는 데 큰 책임을 지닙니다.",
      en: "ESTJs are orderly, dedicated, and highly organized leaders. They believe in law, structure, and social duty, utilizing their strong executive skills to bring people together and manage practical outcomes."
    },
    traits: { 
      strengths: { ko: "체계적, 확실한 실행, 헌신적", en: "Dedicated, Organized, Direct" }, 
      weaknesses: { ko: "고집스러움, 유연성 부족, 냉철함", en: "Inflexible, Judgmental, Focuses too much on social status" },
      strengths_list: {
        ko: ["조직의 인력과 일정표를 구축하는 계획력", "의무를 반드시 이행하는 투철한 신뢰성", "현실적이고 신속하며 명확한 판단"],
        en: ["Superb project management and organization", "Absolute dedication to duties and promises", "Direct, fact-based, and speedy decisions"]
      },
      weaknesses_list: {
        ko: ["자신의 판단만이 절대적이라는 고집과 완고함", "타인의 감정적 호소에 귀를 닫는 냉철함", "상대방의 다른 소통 가치를 가볍게 평가함"],
        en: ["Stubborn belief that their way is the only right way", "Impatience with subjective or emotional logic", "Difficulty expressing soft vulnerability"]
      }
    },
    relationship: {
      ko: "질서와 상호 의무를 철저하게 준수합니다. 정확한 스케줄과 합리적인 규칙 아래 조율된 대화를 나눕니다.",
      en: "value structure, loyalty, and social duties. They prefer clear schedules and expect rules to be respected."
    },
    relationship_extended: {
      ko: "사랑을 약속하면 그 어떠한 풍파에도 흔들리지 않고 성실하게 파트너와의 책임을 수행합니다. 안정감과 예측 가능한 질서 있는 소통을 지향하며, 상대가 예의를 지키지 않거나 약속을 어길 때 강한 실망감을 표현합니다.",
      en: "They are rock-solid, reliable partners who express love by securing your physical and social stability. They expect plans to be followed. Be honest, punctual, and respectful when communicating with them."
    },
    facilitator_tip: {
      ko: "소그룹의 전체 일정을 챙기고, 과제를 배정하고, 규칙 준수를 통제하는 서기나 스케줄 매니저로 완벽한 기량을 냅니다. 책임을 부여하면 결코 배신하지 않는 든든한 조직의 대들보입니다.",
      en: "Perfect for coordination, time-keeping, and task tracking. Assign them clear responsibilities and let them create the organizational workflow for the group."
    }
  },
  ESFJ: {
    title: { ko: "외교관 (Consul)", en: "Consul" },
    desc: {
      ko: "타인을 돕고 헌신적이며 사회적인 유대 관계를 단단히 다지는 따뜻한 인기쟁이입니다.",
      en: "Extraordinarily caring, social and popular people, always eager to help."
    },
    extended_desc: {
      ko: "ESFJ 유형은 헌신적이고 사교적이며 주위의 화합을 소중하게 가꾸는 인기쟁이 외교관입니다. 타인에게 기쁜 마음으로 봉사하며, 전통적인 도덕 가치와 친근한 예의를 바탕으로 모임을 단단하고 따뜻하게 결속시키는 역할을 좋아합니다.",
      en: "ESFJs are warm, dutiful, and highly cooperative community builders. They are sensitive to others' needs, striving to maintain group harmony and organize practical events that connect people in deep friendship."
    },
    traits: { 
      strengths: { ko: "사교성, 강한 책임감, 따뜻한 온정", en: "Loyal, Warm, Connector" }, 
      weaknesses: { ko: "피드백 집착, 비판 취약, 변화 두려움", en: "Needy of appreciation, Rigid, Worries about social status" },
      strengths_list: {
        ko: ["조원들의 기분을 챙기는 세심한 배려심", "공동체 전통과 예의를 중요시하는 성품", "어려운 이들을 발 벗고 돕는 봉사"],
        en: ["Exceptional warmth and social sensitivity", "Strong respect for traditions and social harmony", "Active drive to volunteer and assist others"]
      },
      weaknesses_list: {
        ko: ["상대방의 비판적인 의견에 쉽게 감정적 자존심 상처", "내가 베푼 만큼 칭찬이나 보상을 원함", "고정관념에서 벗어나는 파격적인 변화 기피"],
        en: ["Vulnerability to constructive criticism or debates", "Neediness for constant verbal feedback and praise", "Reluctance to challenge conventional values"]
      }
    },
    relationship: {
      ko: "소속감을 중시하고 주변인을 적극적으로 보살핍니다. 정기적인 관계적 환류와 다정한 인정을 갈구합니다.",
      en: "Excel at creating harmony and nurturing. They crave relationship feedback and affectionate validation."
    },
    relationship_extended: {
      ko: "파트너의 시시콜콜한 일상을 경청하고 챙기는 다정한 연인입니다. 관계가 평온하고 안정되길 갈구하며, 나를 향한 변치 않는 애정과 진심 어린 칭찬을 정기적으로 확인할 때 강한 소속감과 삶의 활력을 채웁니다.",
      en: "They show love by actively planning dates and nurturing your daily life. They require constant reassurance that they are appreciated. Praise their efforts, and reassure them during conflicts."
    },
    facilitator_tip: {
      ko: "조원들의 출석을 부드럽게 챙기고, 간식을 도맡아 준비하며, 소외되는 사람이 없도록 어울림을 이끄는 분위기 메이커입니다. 조원들을 환대하는 모든 이벤트 준비에 강력한 능력을 보입니다.",
      en: "Natural welcoming host. Assign them tasks related to member welfare, gathering planning, or hospitality. Reassure them with positive remarks often."
    }
  },
  ENFJ: {
    title: { ko: "선도자 (Protagonist)", en: "Protagonist" },
    desc: {
      ko: "선한 영향력을 미치는 매력적이고 열정적인 지도자입니다. 타인의 성장을 고취시킵니다.",
      en: "Charismatic and inspiring leaders, able to mesmerize their listeners."
    },
    extended_desc: {
      ko: "ENFJ 유형은 타인의 성장을 헌신적으로 응원하고 격려하는 카리스마 있는 선도자입니다. 따뜻한 성품과 뛰어난 설득력으로 대중을 포용하며, 긍정적인 비전을 향해 많은 사람들을 한마음으로 결집시켜 이끄는 능력이 매우 뛰어납니다.",
      en: "ENFJs are charismatic, altruistic, and highly inspiring leaders. Driven by genuine love for humanity, they see the potential in others and work passionately to guide and uplift communities toward high values."
    },
    traits: { 
      strengths: { ko: "리더십, 이타주의, 사교성", en: "Charismatic, Altruistic, Empathetic" }, 
      weaknesses: { ko: "지나친 간섭, 감정 과부하, 과도한 자기 희생", en: "Overly idealistic, Self-sacrificing, Overly sensitive" },
      strengths_list: {
        ko: ["청중의 공감을 얻는 카리스마와 전달력", "사람의 잠재력을 믿고 지지하는 높은 인화력", "이타적이고 도덕적인 사회 운동 지향"],
        en: ["Charismatic communication and public appeal", "Deep trust and encouragement for human potential", "Altruistic drive to improve communities"]
      },
      weaknesses_list: {
        ko: ["남의 문제를 지나치게 나의 짐으로 가져와 방전됨", "관계의 이상에 집착하여 단점을 못 봄", "거절하지 못하고 자기를 희생함"],
        en: ["Prone to absorb others' stress and feel drained", "Idealizing relationships and ignoring red flags", "Struggling to say no and ignoring self-care"]
      }
    },
    relationship: {
      ko: "상대방의 내적 잠재력을 끌어올리려 지지하고 도우려 합니다. 진실하고 서로를 고양시키는 대화를 원합니다.",
      en: "Support partner's personal potential. They aim for meaningful, uplifting, and growth-oriented bonds."
    },
    relationship_extended: {
      ko: "연인의 모든 성향을 포용하고 응원하며, 감정적으로 가장 깊은 깊이에서 공명하고자 애씁니다. 서로를 성장시키는 건설적인 비전을 나누고 칭찬을 아끼지 않는 대화를 통해 더 아름다운 관계적 도약을 이루고자 힘씁니다.",
      en: "They are deeply supportive partners who seek a high degree of mutual growth. They communicate with warmth and expect emotional clarity. They thrive on positive, shared missions."
    },
    facilitator_tip: {
      ko: "소그룹의 전체 진행을 총괄하고, 소극적인 조원들의 의견을 이끌어내며, 조를 한마음으로 묶는 조장/인도자로 완벽하게 기능합니다. 지지적인 화법으로 조원들을 무조건 격려하는 최고의 리더십입니다.",
      en: "The ultimate facilitator or team leader. They excel at encouraging silent members to participate. Empower them with leadership tasks and praise their leadership."
    }
  },
  ENTJ: {
    title: { ko: "지도자 (Commander)", en: "Commander" },
    desc: {
      ko: "결단력이 뛰어나고 강력한 의지를 가지고 있어 목표한 방향으로 사람들을 이끕니다.",
      en: "Bold, imaginative and strong-willed leaders, always finding a way – or making one."
    },
    extended_desc: {
      ko: "ENTJ 유형은 확고한 비전과 흔들리지 않는 결단력으로 목표를 향해 달리는 대담한 지도자입니다. 합리적인 효율성과 엄격한 논리를 바탕으로 사람과 조직의 강점을 파악해 배치하며, 어려운 위기가 닥쳐도 전략적인 카리스마로 돌파해 냅니다.",
      en: "ENTJs are strategic, decisive, and highly assertive commanders. They love building efficient organizations, solving macro bottlenecks, and driving teams to achieve high targets with their strong willpower."
    },
    traits: { 
      strengths: { ko: "강한 결단력, 전략성, 효율성", en: "Efficient, Decisive, Strategic" }, 
      weaknesses: { ko: "독단적, 타인 감정 소홀, 비타협적", en: "Dominant, Impatient, Cold-headed" },
      strengths_list: {
        ko: ["한계를 극복하는 강인한 추진력과 결단성", "조직과 사업의 비전을 잡는 전략적 통찰", "업무 흐름의 효율 극대화 설계력"],
        en: ["Powerful drive to crush barriers and decide", "Superb macro-strategic foresight and analysis", "Excellent optimization of workflows and resources"]
      },
      weaknesses_list: {
        ko: ["자신의 효율적 방식만 고수하는 독단적 고집", "타인의 슬픔이나 인간적 약함에 냉정하게 대처함", "우유부단하거나 느린 결정을 못 참음"],
        en: ["Prone to be overbearing and refuse compromise", "Low tolerance for emotional arguments or weakness", "Extreme impatience with indecision or delays"]
      }
    },
    relationship: {
      ko: "서로 시너지 효과를 내며 목표를 향해 달리는 성장 지향형 관계를 선호합니다. 직설적이고 강렬하게 의견을 나눕니다.",
      en: "Seek growth-oriented partnerships. They communicate assertively and love intellectually challenging connections."
    },
    relationship_extended: {
      ko: "서로의 성장과 역량을 극대화시켜 주는 건설적인 파트너십을 열망합니다. 뒤끝이 없는 직설적이고 이성적인 소통을 갈망하며, 징징거림이나 감정적 투정을 가장 힘들어합니다. 서로의 목표를 존중하며 파트너를 기꺼이 돕는 신뢰 넘치는 지도자입니다.",
      en: "They want a powerful, growth-oriented relationship. They appreciate direct feedback and despise manipulation. Show them your intelligence and competence, and talk through logic."
    },
    facilitator_tip: {
      ko: "흐지부지되는 소그룹 프로젝트를 휘잡아서 확실한 목표 달성으로 귀결 짓는 추진력 대장입니다. 뚜렷한 권한과 책임을 부여하고 비효율을 걷어내는 권위를 인정해 줄 때 엄청난 성과를 냅니다.",
      en: "Excellent for taking charge of unstructured situations and driving projects to completion. Assign them clear decision-making authority and let them manage the goals."
    }
  }
};



const ENNEAGRAM_DETAILS = {
  1: {
    title: { ko: "올곧음 (1번 개혁가)", en: "Reformer (Type 1)" },
    desc: {
      ko: "공정하고 원칙을 지키며 완벽을 추구합니다. 매사에 정직하고 올바른 태도를 중시하며, 자신과 주변을 긍정적인 방향으로 개선하려는 성향이 강합니다.",
      en: "Principled, purposeful, and self-controlled. They strive for integrity and correctness, seeking to improve themselves and the world around them."
    },
    extended_desc: {
      ko: "1번 유형은 완벽과 올곧음을 추구하는 개혁가입니다. 가슴 깊은 곳에 도덕적 나침반이 작동하여 매사에 정직하고 예의 바르게 행동하려 노력하며, 사회나 가정을 더 나은 질서 상태로 개혁해야 한다는 사명감을 지니고 있습니다.",
      en: "Type 1s are principled, responsible, and strive for high moral standards. They value justice and details, constantly working to refine systems and behavior to achieve a balanced, virtuous ideal."
    },
    strengths_list: {
      ko: ["정직하고 투명한 윤리적 행동", "약속과 기한을 확실히 지키는 신뢰감", "세부 사항을 꼼꼼하게 검수하는 정밀성"],
      en: ["High integrity and transparent ethics", "Strong respect for schedules and duties", "Excellent precision and quality checking"]
    },
    weaknesses_list: {
      ko: ["자신과 타인의 작은 실수에도 높은 비판", "상황 변화에 즉흥적으로 적응하지 못함", "완벽주의 집착으로 일정이 지연됨"],
      en: ["Prone to be highly critical of mistakes", "Difficulty adapting to instant changes", "Anxiety over imperfection, slowing down work"]
    },
    relationship_extended: {
      ko: "관계에서 예의와 신의를 가장 신성시합니다. 정직한 대화를 좋아하며 갈등이 있을 때는 핑계나 회피 대신 이성적으로 솔직히 털어놓고 개선 대안을 도출하길 희망합니다.",
      en: "They expect honesty and respect in relationships. They prefer direct, structured problem-solving and value partners who take duties seriously."
    },
    facilitator_tip: {
      ko: "결과물의 품질 검수, 규칙 설계, 세부 기록 작성에 발군입니다. 이들을 이끌 때는 명확한 가이드라인과 기준을 미리 공유해 주세요.",
      en: "Excellent for quality assurance, formatting, and structuring processes. Provide them with explicit requirements to make them feel safe."
    }
  },
  2: {
    title: { ko: "보호형 (2번 조력가)", en: "Helper (Type 2)" },
    desc: {
      ko: "타인을 따뜻하게 배려하고 보호합니다. 사람들에게 기쁨을 주고 도움을 주려 노력하며, 다른 사람의 욕구를 잘 파악하고 공감하는 다정다감한 성향입니다.",
      en: "Generous, demonstrative, and people-pleasing. They are deeply empathetic, warm, and driven by a sincere desire to support and care for others."
    },
    extended_desc: {
      ko: "2번 유형은 주변을 따뜻하게 안아주고 챙기는 배려 깊은 조력가입니다. 타인의 외로움이나 피로를 놀라울 정도로 잘 알아채며, 자신의 힘을 쏟아 상대방이 행복해질 때 비로소 깊은 기쁨과 자신의 가치를 획득합니다.",
      en: "Type 2s are empathetic, caring, and highly supportive. They show deep emotional compassion and value helping others, finding their worth in being appreciated for their acts of warmth and service."
    },
    strengths_list: {
      ko: ["타인의 감정을 포용하는 공감과 경청", "친근하고 다정하게 먼저 말을 건네는 사교성", "아낌없이 베풀고 실질적으로 돕는 이타심"],
      en: ["Deep empathy and listening skills", "Warm social charm and friendliness", "Altruistic drive to support and lift others"]
    },
    weaknesses_list: {
      ko: ["자신의 신체적/정서적 욕구를 뒤로 밀어둠", "타인의 인정이나 고맙다는 리액션에 집착", "거절하지 못하고 관계 피로를 혼자 짐"],
      en: ["Ignoring their own needs and exhaustion", "Overly seeking verbal gratitude and appreciation", "Difficulty setting boundaries and saying no"]
    },
    relationship_extended: {
      ko: "상대방의 모든 편의를 자상하게 살핍니다. 대화할 때 부드러운 눈빛과 따뜻한 리액션을 원하며, 나의 수고를 알아채고 고맙다고 전하는 감사의 표현에 큰 사랑을 느낍니다.",
      en: "They show love by nurturing and serving. They crave emotional validation and feel ignored if their services are taken for granted. Reassure them of their worth often."
    },
    facilitator_tip: {
      ko: "조 내의 소통이 원활하도록 분위기를 조율하고 동료들의 참여를 독려하는 관계 촉진자입니다. 이들이 조원들 몫까지 다 도맡아 지치지 않도록 조율해 주세요.",
      en: "Natural harmonizer and connector. Make sure to delegate work fairly so they don't exhaust themselves carrying the entire team's burdens."
    }
  },
  3: {
    title: { ko: "성과형 (3번 성취자)", en: "Achiever (Type 3)" },
    desc: {
      ko: "목표 지향적이며 효율적이고 실질적인 성과를 창출합니다. 성공과 발전을 중시하며, 자신의 능력과 가치를 입증하려는 에너지 넘치는 성향입니다.",
      en: "Adaptable, excelling, and image-conscious. They are goal-oriented, highly efficient, and motivated by progress, success, and recognition."
    },
    extended_desc: {
      ko: "3번 유형은 목표를 향해 무섭게 돌진하는 유능한 성취자입니다. 명확한 이정표를 향해 추진력을 발휘하며, 성과와 비전을 구체적으로 입증해 내는 일에서 강한 쾌감을 얻습니다. 효율성을 극대화하는 실행가입니다.",
      en: "Type 3s are practical, efficient, and highly goal-driven. They focus on results and self-improvement, using their competence and adaptability to complete tasks successfully and gain social respect."
    },
    strengths_list: {
      ko: ["뛰어난 추진력과 시간 관리 능력", "성과를 도출해 내는 탁월한 비즈니스 감각", "유연하고 당당한 매력적인 화법"],
      en: ["Strong drive and efficient time management", "Excellent focus on output and benchmarks", "Polished and persuasive communication style"]
    },
    weaknesses_list: {
      ko: ["목표 달성을 위해 과정이나 감정을 무시함", "실패나 부정적인 피드백에 대한 극심한 두려움", "일을 하지 않으면 가치를 느끼지 못함"],
      en: ["Ignoring human feelings to chase outcomes", "Fear of failure or losing status", "Workaholic habits, neglecting self-reflection"]
    },
    relationship_extended: {
      ko: "서로의 목표를 응원하고 시너지를 내는 발전적인 짝을 선호합니다. 지지부진하게 하소연하는 대화보다 실속 있고 생산적인 소통을 원하며, 자신의 유능함을 존경해 줄 때 매료됩니다.",
      en: "They want relationships that make both partners look successful. They dislike emotional whining and prefer active, outcome-focused talks. Validate their competence and smart decisions."
    },
    facilitator_tip: {
      ko: "소그룹의 발표자, 프로젝트 기획 리더, 또는 기한 내 성과를 내야 하는 타이트한 미션에 적임자입니다. 이들에게 확실한 보상과 성과 기여를 칭찬해 주십시오.",
      en: "Ideal for leading presentations, tracking milestones, or driving tight tasks. Praise their success publicly to fuel their motivation."
    }
  },
  4: {
    title: { ko: "표현형 (4번 개인주의자)", en: "Individualist (Type 4)" },
    desc: {
      ko: "감수성이 매우 풍부하고 독창적인 개성을 표현합니다. 자신만의 독특한 내면의 감성과 깊이를 추구하며, 진정성 있는 자아 표현을 중시합니다.",
      en: "Expressive, dramatic, and temperamental. They possess rich sensitivity and seek authentic self-expression, valuing unique identity and emotional depth."
    },
    extended_desc: {
      ko: "4번 유형은 자신만의 독창적인 색채로 내면을 표현하는 개인주의자입니다. 남들과 똑같은 보편적인 것보다, 진정성 있고 깊은 정서적 깊이를 지향하며, 아름다운 문학이나 창조 활동을 통해 자아를 드러내고자 합니다.",
      en: "Type 4s are creative, expressive, and emotionally sensitive. They value authenticity and unique self-expression, searching for deep meaning and seeking to avoid shallow, mundane stereotypes."
    },
    strengths_list: {
      ko: ["참신하고 파격적인 미적 창의성", "타인의 숨겨진 아픔을 치유하는 깊은 공감", "평범함을 거부하는 개성과 독창성"],
      en: ["Brilliant aesthetic and artistic creativity", "Deep appreciation for hidden emotional layers", "Authentic individuality and unique style"]
    },
    weaknesses_list: {
      ko: ["기분의 진폭이 크고 쉽게 감정에 휩쓸림", "스스로 소외되거나 오해받는다고 고립됨", "평범한 규칙 준수에 금방 우울해함"],
      en: ["Highly volatile moods and sensitivity", "Feeling misunderstood and isolating themselves", "Struggling with standard, tedious procedures"]
    },
    relationship_extended: {
      ko: "진정성 없는 가벼운 관계에 피로감을 느낍니다. 마음속 밑바닥까지 가닿는 진솔하고 은유적인 대화를 원하며, 나만이 가진 개성과 섬세함을 상대방이 있는 그대로 소중히 여겨주길 바랍니다.",
      en: "They seek deep, romantic soul-mate interactions. They dislike generic statements and love when partners recognize their unique identity and listen to their complex feelings."
    },
    facilitator_tip: {
      ko: "참신한 아이디어 회의나 조의 디자인, 카피라이팅 등 차별화가 필요한 영역에서 뛰어난 능력을 보입니다. 이들의 감정 기복을 이성적으로 지적하지 말고 부드럽게 감성을 존중해 주세요.",
      en: "Great for copy writing, design, and styling. Respect their feelings and allow them to execute tasks with their personal touch. Avoid mechanical micro-management."
    }
  },
  5: {
    title: { ko: "탐색형 (5번 탐구자)", en: "Investigator (Type 5)" },
    desc: {
      ko: "지적 호기심이 많고 분석적이며 관찰력이 뛰어납니다. 지식을 축적하고 현상을 깊이 이해하려 하며, 복잡한 문제를 객관적으로 규명하는 것을 즐깁니다.",
      en: "Perceptive, innovative, and secretive. They are driven by curiosity and analysis, focusing on gathering knowledge and understanding how the world works."
    },
    extended_desc: {
      ko: "5번 유형은 세상의 구동 원리를 규명하기 위해 관찰하고 탐구하는 지적 독립가입니다. 혼자만의 시간을 보장받으며 유용한 정보와 기술을 정밀하게 축적할 때 큰 안전감을 얻으며, 대화 시 언제나 객관적 데이터와 엄격한 이성을 지킵니다.",
      en: "Type 5s are quiet, analytical, and highly independent observers. They value privacy and information, seeking to explore complex systems and master skills before taking actions, protecting their energy."
    },
    strengths_list: {
      ko: ["핵심을 꿰뚫는 예리한 분석과 지식", "어려운 상황에서도 지켜내는 냉철한 객관성", "의존하지 않고 혼자 처리하는 높은 독립성"],
      en: ["Sharp analytical insight and extensive research", "Calm and objective processing under stress", "Strong self-reliance and independence"]
    },
    weaknesses_list: {
      ko: ["사교 모임을 기피하고 혼자만의 세계에 닫힘", "자신의 진짜 감정을 털어놓지 않고 삭임", "타인의 감정적 교류 호소를 번거롭게 여김"],
      en: ["Extreme withdrawal from busy social circles", "Guarding emotional thoughts behind logic", "Viewing raw emotional drama as inefficient"]
    },
    relationship_extended: {
      ko: "사적인 시간표와 공간을 침범당하지 않길 바라는 욕구가 강합니다. 징징거리지 않는 담백하고 지적인 동반자를 선호하며, 정서적 유대를 형성하는 데 다소 시간이 걸리나 진지한 관계를 구축합니다.",
      en: "They need plenty of quiet time. Clingy demands for immediate emotional reactions will push them away. Discuss topics using logic and clear reasoning, and respect their privacy."
    },
    facilitator_tip: {
      ko: "난제에 대한 풍부한 자료 수집 및 정보 분석, 논리적 흐름 검토에 있어 독보적인 실력자입니다. 이들에게 사교적 조장을 시키지 말고, 전문적인 기획 참모 역할을 배정해 주십시오.",
      en: "Superb for back-end research, database analysis, or strategic planning. Give them autonomous sub-tasks and do not force them into constant small talk."
    }
  },
  6: {
    title: { ko: "어울림 (6번 충실가)", en: "Loyalist (Type 6)" },
    desc: {
      ko: "협동적이고 신중하며 신뢰와 안전을 중시합니다. 공동체에 헌신적이고 책임감이 강하며, 다가올 위험이나 변수에 미리 대비하려는 성향을 지닙니다.",
      en: "Committed, security-oriented, and trustworthy. They value stability, support systems, and safety, proving highly dedicated and responsible team members."
    },
    extended_desc: {
      ko: "6번 유형은 공동체 내에서 안전과 협력을 수호하는 책임감 넘치는 충실가입니다. 혹시 모를 오차나 위험 변수를 미리 시뮬레이션하여 대비하는 능력이 우수하며, 믿을 수 있는 사람들과 끈끈한 결속력을 가꾸는 헌신적인 동료입니다.",
      en: "Type 6s are loyal, diligent, and security-minded. They anticipate problems in advance to protect the group, showing incredible reliability, duty, and commitment to building trust with friends and systems."
    },
    strengths_list: {
      ko: ["누구보다 뛰어난 리스크 예측과 사전 예방", "조직과 약속을 절대 배신하지 않는 헌신", "팀워크를 촉진하는 협동력과 모범성"],
      en: ["Outstanding risk mitigation and safety planning", "Absolute loyalty to team and promises", "Excellent cooperative teamwork and work ethic"]
    },
    weaknesses_list: {
      ko: ["작은 일에도 최악의 시나리오를 걱정하는 불안", "새로운 시스템이나 낯선 사람에 대한 의심", "독자적 결정 시 극심한 우유부단"],
      en: ["Endless anxiety and worrying over bad scenarios", "Skepticism and fear of new, unproven setups", "Indecisiveness when making choices alone"]
    },
    relationship_extended: {
      ko: "관계에서 신뢰도가 생기기까지 끊임없이 상대방의 일관성을 관찰합니다. 한 번 신뢰하면 어떤 어려움도 함께 견디는 평생의 파트너가 되며, 투명하고 솔직한 약속 이행으로 자신을 안심시켜 주길 기대합니다.",
      en: "They take time to test loyalty before opening up. Once committed, they are highly supportive. Reassure them with consistent schedules, clear updates, and honest feedback."
    },
    facilitator_tip: {
      ko: "일정의 누수나 재정적 리스크, 진행상의 맹점을 잡아내는 세부 관리자 역할에 탁월합니다. 다만 걱정이 지나쳐 회의 진척이 늦어질 수 있으니, 대안을 명확히 제시하여 불안을 낮춰주어야 합니다.",
      en: "Superb for risk inspection and checking project loopholes. Address their concerns by showing a logical contingency plan, which will calm their anxiety."
    }
  },
  7: {
    title: { ko: "신명형 (7번 열정가)", en: "Enthusiast (Type 7)" },
    desc: {
      ko: "낙천적이고 열정적이며 새로운 즐거움을 찾아 다닙니다. 다채로운 아이디어와 긍정적인 활력으로 가득 차 있으며, 모험과 다채로운 경험을 갈망합니다.",
      en: "Spontaneous, versatile, and distractible. They are optimistic, high-spirited free spirits who seek new, exciting experiences and keep group morale high."
    },
    extended_desc: {
      ko: "7번 유형은 삶의 모든 영역에서 흥미와 즐거움을 뽑아내는 긍정적인 낙천가입니다. 지루하고 고통스러운 현실에 매몰되기보다, 새로운 희망과 기발한 기획을 쫓으며 호기심 천국을 누립니다. 활력이 아주 풍부합니다.",
      en: "Type 7s are high-spirited, versatile, and spontaneous. They seek to experience everything exciting life has to offer, generating vibrant ideas, inspiring optimism, and avoiding routine boring limits."
    },
    strengths_list: {
      ko: ["기분을 단숨에 밝게 정화하는 초긍정 에너지", "막힘없이 터져 나오는 참신한 아이디어", "다양한 활동을 시도하는 뛰어난 다재다능"],
      en: ["Vibrant optimism that cures negative atmosphere", "Abundant stream of innovative brainstorming", "High versatility and curiosity for everything"]
    },
    weaknesses_list: {
      ko: ["세부 마감이나 복잡한 사후 정리를 팽개침", "쉽게 흥미를 잃고 다른 자극으로 갈아탐", "갈등이나 감정적 슬픔을 피하려는 회피 본능"],
      en: ["Dislike of detail execution or routine tasks", "Easily distracted by new opportunities", "Denial and avoidance of painful, serious topics"]
    },
    relationship_extended: {
      ko: "만나면 언제나 유쾌하고 새로운 자극을 줄 수 있는 재치 있는 소통을 좋아합니다. 인생의 고민을 나눌 때 너무 무겁게 가라앉지 않고, 기발하고 가볍게 대안을 보며 웃음으로 극복하길 희망합니다.",
      en: "They want fun-filled partnerships with zero pressure. They prefer talking about future adventures and jokes. Do not force them into long, gloomy emotional post-mortems without giving them hope."
    },
    facilitator_tip: {
      ko: "초기 조별 브레인스토밍 단계, 야외 레크레이션, 소그룹 홍보 기획 등 에너지를 돋우고 홍보를 주도하는 마케터 역할에 최적입니다. 다만, 마감 일정을 꼼꼼히 확인해 주는 조원을 꼭 옆에 매칭해 주세요.",
      en: "Excellent for marketing, ideation, and raising group energy. They need a solid counterpart (like Type 1 or Type 6) to keep them anchored and ensure tasks are finished."
    }
  },
  8: {
    title: { ko: "도전형 (8번 지도자)", en: "Challenger (Type 8)" },
    desc: {
      ko: "대담하고 주도적이며 정의를 추구합니다. 강한 결단력과 당당한 태도로 약자를 보호하고 통제력을 행사하며, 솔직하고 선 굵은 리더십을 보입니다.",
      en: "Self-confident, strong, and assertive. They protect the vulnerable, value strength and justice, and lead decisively without backing down."
    },
    extended_desc: {
      ko: "8번 유형은 결단력 있는 추진력으로 위기를 정면 돌파하는 강인한 지도자입니다. 우회적으로 돌려 말하기보다 투명하고 솔직한 직설 화법을 신뢰하며, 소중한 동료와 약자를 지켜내기 위해 적극적으로 총대를 매는 당당한 전사입니다.",
      en: "Type 8s are powerful, self-confident, and assertive. They seek truth and justice, protecting their loved ones and resisting control. They take direct charge under crisis and speak with raw, transparent honesty."
    },
    strengths_list: {
      ko: ["위기에서 흔들리지 않는 막강한 돌파력", "의견을 거침없이 개진하는 선 굵은 리더십", "소중한 사람들을 확실하게 구원하는 보호력"],
      en: ["Fearless power to resolve massive bottlenecks", "Clear, assertive leadership that inspires followers", "Uncompromising protection for their team members"]
    },
    weaknesses_list: {
      ko: ["의도치 않게 거칠고 위협적으로 비치는 화법", "타인의 의견에 타협하지 않는 독단적 태도", "자신의 약점이나 상처를 절대로 보이지 않음"],
      en: ["Prone to speak in an overbearing, aggressive tone", "Reluctance to compromise or yield control", "Absolute suppression of their own vulnerability"]
    },
    relationship_extended: {
      ko: "비굴하거나 아첨하지 않는 당당하고 투명한 상대를 존중합니다. 겉과 속이 다른 소통을 경멸하며, 거칠고 격렬하게 싸우더라도 뒤끝 없이 솔직담백하게 감정을 터놓는 관계를 원합니다.",
      en: "They demand absolute honesty. They respect partners who stand their ground. They show love by protecting you and hate manipulation. Communicate directly without beating around the bush."
    },
    facilitator_tip: {
      ko: "조장, 분과 팀장, 또는 외부와의 이견을 조율해야 하는 전략적 교섭 역량에 제격입니다. 이들에게 자잘한 허드렛일을 주기보다는, 주체적으로 팀을 이끌 수 있는 자율적 권한과 책임을 선사하세요.",
      en: "Natural leader who thrives in high-stakes situations. Empower them with real authority and let them drive the program. Keep feedback direct and respect-oriented."
    }
  },
  9: {
    title: { ko: "친교형 (9번 평화주의자)", en: "Peacemaker (Type 9)" },
    desc: {
      ko: "평화롭고 온화하며 타인과의 조화를 중시합니다. 다툼과 긴장 갈등을 지양하고 포용적인 태도로 평정심을 유지하며, 관계의 편안한 화합을 돕습니다.",
      en: "Easygoing, self-effacing, and agreeable. They seek peace, avoid conflict, and offer a reassuring, harmonious presence that brings groups together."
    },
    extended_desc: {
      ko: "9번 유형은 갈등과 논쟁을 녹여버리는 온화하고 평화로운 조율자입니다. 주변 사람들의 의견을 다각적으로 경청하며 편견 없이 수용하고, 편안하고 흘러가듯 잔잔한 조화 속에서 팀원들이 긴장감 없이 융합되도록 돕습니다.",
      en: "Type 9s are easygoing, accepting, and reassuring. They strive for internal and external peace, mediating differences gently and creating a warm, comfortable space free of stress and arguments."
    },
    strengths_list: {
      ko: ["갈등을 원만하게 가라앉히는 중재 능력", "어떤 의견도 열린 마음으로 듣는 수용력", "자연스러운 평온함을 선물하는 포용성"],
      en: ["Natural mediation and conflict resolution", "Excellent listening skills and open acceptance", "Reassuring, stress-free presence for the team"]
    },
    weaknesses_list: {
      ko: ["자신의 진실한 주장이나 감정을 숨기고 방치", "대답을 미루고 상황을 회피하는 우유부단", "갈등을 모면하기 위한 수동적 저항"],
      en: ["Neglecting their own desires to maintain peace", "Indecisiveness and putting off difficult choices", "Passive-aggressive resistance under pressure"]
    },
    relationship_extended: {
      ko: "격렬한 논쟁이나 다툼은 이들을 뒤로 숨게 만듭니다. 물 흐르듯 잔잔하고 편안한 분위기를 사랑하며, 내 대답을 재촉하지 않고 끝까지 부드럽게 마음을 물어와 줄 때 마음에 안정감을 느낍니다.",
      en: "They seek peaceful, cozy dynamics. Loud arguments trigger them to shut down. Patiently invite them to share their opinions and assure them that their thoughts won't create friction."
    },
    facilitator_tip: {
      ko: "의견 차이로 갈등을 빚는 소그룹 내의 성난 분위기를 평온하게 어루만지는 훌륭한 안전판입니다. 이들에게 갑작스러운 기습 질문을 하여 결정을 강요하지 말고, 생각할 시간을 미리 주세요.",
      en: "Superb for mediating between clashing team members. Do not force them into instant, high-pressure decisions; ask for their input gently and give them time."
    }
  }
};

// --- 2. MULTILINGUAL DICTIONARY ---

const TRANSLATIONS = {
  ko: {
    appTitle: "SoulSync",
    viewDetailedGuide: "🔍 상세 성향 특징 및 소통 가이드 보기",
    detailsTitle: "성격 유형 상세 분석",
    appSubtitle: "관계 소통 성향 분석기 (Relationship Profiler)",
    loveQuizTitle: "사랑의 5가지 언어",
    loveQuizDesc: "나와 상대방이 사랑을 느끼는 방식을 확인해 보세요. (총 30문항)",
    apologyQuizTitle: "사과의 5가지 언어",
    apologyQuizDesc: "어떤 사과를 받을 때 상처가 치유되고 관계가 회복되는지 알아봅니다. (총 20문항)",
    mbtiQuizTitle: "16가지 MBTI 성격 유형",
    mbtiQuizDesc: "나의 4가지 선호 지표를 기반으로 16가지 성격 유형을 파악합니다. (총 32문항)",
    mbtiLearn: "MBTI 유형 알아보기",
    mbtiExplanationTitle: "16가지 MBTI 성격 유형 소개",
    enneagramQuizTitle: "9가지 에니어그램 성향",
    enneagramQuizDesc: "내면적 욕구와 동기를 분석하여 9가지 유형 중 나의 성향을 파악합니다. (총 81문항)",
    enneagramLearn: "에니어그램 유형 알아보기",
    enneagramExplanationTitle: "9가지 에니어그램 성향 소개",
    likert_A: "전혀 그렇지 않다",
    likert_B: "그렇지 않다",
    likert_C: "보통이다",
    likert_D: "그렇다",
    likert_E: "매우 그렇다",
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
        <h4>🔄 About SoulSync</h4>
        <p>SoulSync is a standalone PWA Relationship Profiler featuring 5 diagnostic tests (Love Languages, Apology Styles, Anger Management, MBTI, and Enneagram) to bridge the gap between people and deepen connections.</p>
      </div>
      <div class="manual-section">
        <h4>📱 Install Mobile App (PWA)</h4>
        <p>You can install this app on your device to make it run fully offline in areas with poor internet connection.</p>
        <ul>
          <li><strong>iPhone (iOS / Safari):</strong> Tap the <strong>Share</strong> button and select <strong>'Add to Home Screen'</strong>.</li>
          <li><strong>Android (Chrome):</strong> Tap the menu (three dots) and select <strong>'Add to home screen'</strong> or <strong>'Install app'</strong>.</li>
        </ul>
      </div>
      <div class="manual-section">
        <h4>✏️ Assessment Flow</h4>
        <p>1. Choose any of the 5 tests and enter a nickname (anonymous is recommended).</p>
        <p>2. Respond to the statements. Detailed stats and charts are generated instantly.</p>
        <p>3. Tap <strong>'Copy Results'</strong> to copy your profile summary and share it easily.</p>
      </div>
      <div class="manual-section">
        <h4>🛡️ Complete Privacy & Security</h4>
        <p>This application does not transmit any of your personal details, answers, or nicknames to external servers. All information remains strictly on your local device for maximum privacy.</p>
      </div>
      <div class="manual-section">
        <h4>👥 Facilitator Tips</h4>
        <p>Collect result messages from members and paste them into the Facilitator Tools tab to analyze and group them. You can sort members either to create diverse teams or group similar types together instantly.</p>
      </div>
    `,
    introText: "사랑의 언어, 사과의 언어, 분노 조절, MBTI, 에니어그램 등 5가지 성향 분석을 통해 나 자신을 성찰하고 타인과의 깊고 조화로운 소통을 실현해 보세요.",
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
    memberMbtiCol: "MBTI 유형",
    memberEnneagramCol: "에니어그램",
    matchTargetLabel: "조 편성 기준 지표:",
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
    appTitle: "SoulSync",
    viewDetailedGuide: "🔍 View Detailed Profile & Communication Guide",
    detailsTitle: "Detailed Personality Analysis",
    appSubtitle: "Relationship Profiler",
    loveQuizTitle: "5 Love Languages Test",
    loveQuizDesc: "Discover how you and your loved ones receive and express love. (30 questions)",
    apologyQuizTitle: "5 Apology Languages Test",
    apologyQuizDesc: "Find out what type of apology helps heal your relationship. (20 questions)",
    mbtiQuizTitle: "16 MBTI Personality Types",
    mbtiQuizDesc: "Discover your 16 personality types based on 4 preference indicators. (32 questions)",
    mbtiLearn: "Learn About MBTI Types",
    mbtiExplanationTitle: "The 16 MBTI Personality Types Explained",
    enneagramQuizTitle: "9 Enneagram Personality Styles",
    enneagramQuizDesc: "Discover your dominant motivations and core values out of 9 types. (81 questions)",
    enneagramLearn: "Learn About Enneagram",
    enneagramExplanationTitle: "The 9 Enneagram Personality Styles Explained",
    likert_A: "Strongly Disagree",
    likert_B: "Disagree",
    likert_C: "Neutral",
    likert_D: "Agree",
    likert_E: "Strongly Agree",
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
        <h4>🔄 About SoulSync</h4>
        <p>SoulSync is a standalone PWA Relationship Profiler featuring 5 diagnostic tests (Love Languages, Apology Styles, Anger Management, MBTI, and Enneagram) to bridge the gap between people and deepen connections.</p>
      </div>
      <div class="manual-section">
        <h4>📱 Install Mobile App (PWA)</h4>
        <p>You can install this app on your device to make it run fully offline in areas with poor internet connection.</p>
        <ul>
          <li><strong>iPhone (iOS / Safari):</strong> Tap the <strong>Share</strong> button and select <strong>'Add to Home Screen'</strong>.</li>
          <li><strong>Android (Chrome):</strong> Tap the menu (three dots) and select <strong>'Add to home screen'</strong> or <strong>'Install app'</strong>.</li>
        </ul>
      </div>
      <div class="manual-section">
        <h4>✏️ Assessment Flow</h4>
        <p>1. Choose any of the 5 tests and enter a nickname (anonymous is recommended).</p>
        <p>2. Respond to the statements. Detailed stats and charts are generated instantly.</p>
        <p>3. Tap <strong>'Copy Results'</strong> to copy your profile summary and share it easily.</p>
      </div>
      <div class="manual-section">
        <h4>🛡️ Complete Privacy & Security</h4>
        <p>This application does not transmit any of your personal details, answers, or nicknames to external servers. All information remains strictly on your local device for maximum privacy.</p>
      </div>
      <div class="manual-section">
        <h4>👥 Facilitator Tips</h4>
        <p>Collect result messages from members and paste them into the Facilitator Tools tab to analyze and group them. You can sort members either to create diverse teams or group similar types together instantly.</p>
      </div>
    `,
    introText: "Explore your personality profiles across 5 tests: Love Languages, Apology Styles, Anger Management, MBTI, and Enneagram. Discover yourself and cultivate deeper, more meaningful connections.",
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
    memberMbtiCol: "MBTI Type",
    memberEnneagramCol: "Enneagram",
    matchTargetLabel: "Matching Criteria Target:",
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

let currentLanguage = localStorage.getItem("soulsync_lang") || "ko";
let currentScreen = "home"; // home, quiz, results, info
let activeQuizType = ""; // love, apology, anger, mbti, enneagram
let currentInfoFilter = "all"; // all, love, apology, anger, mbti, enneagram
let currentQuestionIndex = 0;
let quizQuestions = [];
let userAnswers = []; // Array of selected option objects (A or B)

// Facilitator & Nickname State Variables
let userNickname = "";
let pendingQuizStartType = "";
let parsedMembers = []; // parsed participant data list
let lastMatchedTeamsText = ""; // text for clipboard copy
let lastActiveResultKey = ""; // Stores dominant key for details lookup
let participantHistory = {
  nickname: "",
  love: "N/A",
  apology: "N/A",
  angerScore: "N/A",
  angerLevel: "N/A",
  mbti: "N/A",
  enneagram: "N/A"
};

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
  mbtiStartBtn: document.getElementById("mbti-start-btn"),
  mbtiLearnBtn: document.getElementById("mbti-learn-btn"),
  enneagramStartBtn: document.getElementById("enneagram-start-btn"),
  enneagramLearnBtn: document.getElementById("enneagram-learn-btn"),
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
  enneagramChartContainer: document.getElementById("enneagram-chart-container"),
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
  angerInfoHeading: document.getElementById("anger-info-heading"),
  angerInfoList: document.getElementById("anger-info-list"),
  mbtiInfoHeading: document.getElementById("mbti-info-heading"),
  mbtiInfoList: document.getElementById("mbti-info-list"),
  enneagramInfoHeading: document.getElementById("enneagram-info-heading"),
  enneagramInfoList: document.getElementById("enneagram-info-list"),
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
  matchTargetSelect: document.getElementById("match-target-select"),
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
  
  const mbtiTitle = document.getElementById("mbti-title");
  const mbtiDesc = document.getElementById("mbti-desc");
  const mbtiStartBtn = document.getElementById("mbti-start-btn");
  if (mbtiTitle) mbtiTitle.textContent = dictionary.mbtiQuizTitle;
  if (mbtiDesc) mbtiDesc.textContent = dictionary.mbtiQuizDesc;
  if (mbtiStartBtn) mbtiStartBtn.textContent = dictionary.startTest;
  if (DOM.mbtiLearnBtn) DOM.mbtiLearnBtn.innerHTML = `📘 ${dictionary.mbtiLearn}`;

  const enneagramTitle = document.getElementById("enneagram-title");
  const enneagramDesc = document.getElementById("enneagram-desc");
  const enneagramStartBtn = document.getElementById("enneagram-start-btn");
  if (enneagramTitle) enneagramTitle.textContent = dictionary.enneagramQuizTitle;
  if (enneagramDesc) enneagramDesc.textContent = dictionary.enneagramQuizDesc;
  if (enneagramStartBtn) enneagramStartBtn.textContent = dictionary.startTest;
  if (DOM.enneagramLearnBtn) DOM.enneagramLearnBtn.innerHTML = `📘 ${dictionary.enneagramLearn}`;
  
  const manualOpenBtn = document.getElementById("manual-open-btn");
  const manualModalTitle = document.getElementById("manual-modal-title");
  const manualModalBody = document.getElementById("manual-modal-body");
  if (manualOpenBtn) manualOpenBtn.textContent = dictionary.manualLinkText;
  if (manualModalTitle) manualModalTitle.textContent = dictionary.manualModalTitle;
  if (manualModalBody) manualModalBody.innerHTML = dictionary.manualContent;
  
  // Quiz Page
  if (activeQuizType) {
    const qTitle = activeQuizType === "love" ? dictionary.loveQuizTitle 
      : (activeQuizType === "apology" ? dictionary.apologyQuizTitle 
      : (activeQuizType === "anger" ? dictionary.angerQuizTitle 
      : (activeQuizType === "mbti" ? dictionary.mbtiQuizTitle : dictionary.enneagramQuizTitle)));
    DOM.quizTitle.textContent = qTitle;
  }
  DOM.prevBtn.innerHTML = `← ${dictionary.prev}`;
  DOM.nextBtn.innerHTML = `${currentQuestionIndex === quizQuestions.length - 1 ? dictionary.submit : dictionary.next} →`;
  
  // Results Screen
  if (activeQuizType) {
    const qTitle = activeQuizType === "love" ? dictionary.loveQuizTitle 
      : (activeQuizType === "apology" ? dictionary.apologyQuizTitle 
      : (activeQuizType === "anger" ? dictionary.angerQuizTitle 
      : (activeQuizType === "mbti" ? dictionary.mbtiQuizTitle : dictionary.enneagramQuizTitle)));
    DOM.resultsHeading.textContent = `${qTitle} ${dictionary.submit}`;
    DOM.learnMoreBtn.innerHTML = `📘 ${activeQuizType === "love" ? dictionary.loveLearn : (activeQuizType === "apology" ? dictionary.apologyLearn : (activeQuizType === "anger" ? dictionary.angerLearn : (activeQuizType === "mbti" ? dictionary.mbtiLearn : dictionary.enneagramLearn)))}`;
  }
  DOM.dominantBadge.textContent = dictionary.primaryLanguage;
  DOM.scoreBreakdownHeading.textContent = dictionary.scoreBreakdown;
  DOM.retakeBtn.innerHTML = `🔄 ${dictionary.retake}`;
  DOM.shareBtn.innerHTML = `🔗 ${dictionary.share}`;
  
  // Info Screen
  DOM.infoHeading.textContent = dictionary.languagesExplanations;
  DOM.loveInfoHeading.textContent = dictionary.loveExplanationTitle;
  DOM.apologyInfoHeading.textContent = dictionary.apologyExplanationTitle;
  
  const clickDetailsNotice = document.getElementById("click-details-notice");
  if (clickDetailsNotice) clickDetailsNotice.textContent = dictionary.viewDetailedGuide;
  const detailsModalTitle = document.getElementById("details-modal-title");
  if (detailsModalTitle) detailsModalTitle.textContent = dictionary.detailsTitle;
  DOM.infoHomeBtn.textContent = dictionary.backToHome;
  
  // Facilitator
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
  const thMbti = document.getElementById("th-mbti");
  const thEnneagram = document.getElementById("th-enneagram");
  if (thMbti) thMbti.textContent = dictionary.memberMbtiCol;
  if (thEnneagram) thEnneagram.textContent = dictionary.memberEnneagramCol;

  const matchTargetLabel = document.getElementById("match-target-label");
  if (matchTargetLabel) matchTargetLabel.textContent = dictionary.matchTargetLabel;
  const matchTargetSelect = document.getElementById("match-target-select");
  if (matchTargetSelect) {
    matchTargetSelect.options[0].text = `❤️ ${dictionary.loveQuizTitle}`;
    matchTargetSelect.options[1].text = `🙏 ${dictionary.apologyQuizTitle}`;
    matchTargetSelect.options[2].text = `⚡ ${dictionary.memberAngerCol}`;
    matchTargetSelect.options[3].text = `🧠 ${dictionary.memberMbtiCol}`;
    matchTargetSelect.options[4].text = `🔮 ${dictionary.memberEnneagramCol}`;
  }

  if (groupCountLabel) groupCountLabel.textContent = dictionary.groupCountLabel;
  if (matchCriteriaLabel) matchCriteriaLabel.textContent = dictionary.matchCriteriaLabel;
  if (criteriaDiverseLabel) criteriaDiverseLabel.textContent = dictionary.criteriaDiverse;
  if (criteriaSimilarLabel) criteriaSimilarLabel.textContent = dictionary.criteriaSimilar;
  if (generateGroupsBtn) generateGroupsBtn.textContent = dictionary.generateGroupsBtn;
  if (groupsResultTitle) groupsResultTitle.textContent = dictionary.groupsResultTitle;
  if (copyGroupsBtn) copyGroupsBtn.textContent = dictionary.copyGroupsBtn;
  if (facilitatorBackBtn) facilitatorBackBtn.textContent = dictionary.backBtn;
}

function toggleLanguage() {
  currentLanguage = currentLanguage === "ko" ? "en" : "ko";
  localStorage.setItem("soulsync_lang", currentLanguage);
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
  } else if (type === "anger") {
    quizQuestions = ANGER_QUESTIONS;
  } else if (type === "mbti") {
    quizQuestions = MBTI_QUESTIONS;
  } else if (type === "enneagram") {
    quizQuestions = ENNEAGRAM_QUESTIONS;
  }
  userAnswers = new Array(quizQuestions.length).fill(null);
  
  const dictionary = TRANSLATIONS[currentLanguage];
  const qTitle = type === "love" ? dictionary.loveQuizTitle 
    : (type === "apology" ? dictionary.apologyQuizTitle 
    : (type === "anger" ? dictionary.angerQuizTitle 
    : (type === "mbti" ? dictionary.mbtiQuizTitle : dictionary.enneagramQuizTitle)));
  DOM.quizTitle.textContent = qTitle;
  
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
  } else if (activeQuizType === "mbti" || activeQuizType === "enneagram") {
    options = [
      { key: "A", text: { ko: dictionary.likert_A, en: dictionary.likert_A } },
      { key: "B", text: { ko: dictionary.likert_B, en: dictionary.likert_B } },
      { key: "C", text: { ko: dictionary.likert_C, en: dictionary.likert_C } },
      { key: "D", text: { ko: dictionary.likert_D, en: dictionary.likert_D } },
      { key: "E", text: { ko: dictionary.likert_E, en: dictionary.likert_E } }
    ];
  } else {
    options = [
      { key: "A", ...question.optionA },
      { key: "B", ...question.optionB }
    ];
  }
  
  // Show question text (mbti/enneagram questions are just a single text string)
  if (activeQuizType === "mbti" || activeQuizType === "enneagram") {
    const questionTextElement = document.createElement("div");
    questionTextElement.className = "quiz-question-text";
    questionTextElement.style.fontSize = "1.1rem";
    questionTextElement.style.fontWeight = "700";
    questionTextElement.style.marginBottom = "25px";
    questionTextElement.style.lineHeight = "1.5";
    questionTextElement.style.color = "var(--text-bright)";
    questionTextElement.textContent = `${currentQuestionIndex + 1}. ${question.text[currentLanguage]}`;
    container.appendChild(questionTextElement);
  }
  
  // Render options dynamically
  options.forEach((opt, idx) => {
    const button = document.createElement("button");
    button.className = "option-btn";
    if (activeQuizType === "mbti" || activeQuizType === "enneagram") {
      button.style.padding = "14px 20px";
      button.style.fontSize = "0.95rem";
    }
    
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
    const letterEl = btn.querySelector(".option-letter");
    if (letterEl) {
      const letter = letterEl.textContent;
      if (letter === selectedOption) {
        btn.classList.add("selected");
      } else {
        btn.classList.remove("selected");
      }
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
  
  // Reset result views
  DOM.chartContainer.style.display = "block";
  if (DOM.enneagramChartContainer) DOM.enneagramChartContainer.style.display = "none";
  
  // Ensure results header has the correct quiz title
  const quizTitleText = activeQuizType === "love" ? dictionary.loveQuizTitle 
    : (activeQuizType === "apology" ? dictionary.apologyQuizTitle 
    : (activeQuizType === "anger" ? dictionary.angerQuizTitle 
    : (activeQuizType === "mbti" ? dictionary.mbtiQuizTitle : dictionary.enneagramQuizTitle)));
    
  DOM.resultsHeading.textContent = `${quizTitleText} ${dictionary.submit}`;
  DOM.learnMoreBtn.innerHTML = `📘 ${activeQuizType === "love" ? dictionary.loveLearn : (activeQuizType === "apology" ? dictionary.apologyLearn : (activeQuizType === "anger" ? dictionary.angerLearn : (activeQuizType === "mbti" ? dictionary.mbtiLearn : dictionary.enneagramLearn)))}`;
  
  if (activeQuizType === "anger") {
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
    lastActiveResultKey = totalScore >= 19 ? "C" : (totalScore >= 7 ? "B" : "A");
    
    participantHistory.nickname = userNickname;
    participantHistory.angerScore = totalScore;
    participantHistory.angerLevel = displayName;
    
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
    
  } else if (activeQuizType === "mbti") {
    const rawScores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    const maps = { A: { a: 5, b: 1 }, B: { a: 4, b: 2 }, C: { a: 3, b: 3 }, D: { a: 2, b: 4 }, E: { a: 1, b: 5 } };
    
    quizQuestions.forEach((q, index) => {
      const ans = userAnswers[index];
      const pts = maps[ans];
      rawScores[q.typeA] += pts.a;
      rawScores[q.typeB] += pts.b;
    });
    
    const percentE = Math.round((rawScores.E / 48) * 100);
    const percentI = 100 - percentE;
    const percentS = Math.round((rawScores.S / 48) * 100);
    const percentN = 100 - percentS;
    const percentT = Math.round((rawScores.T / 48) * 100);
    const percentF = 100 - percentT;
    const percentJ = Math.round((rawScores.J / 48) * 100);
    const percentP = 100 - percentJ;
    
    const type = `${rawScores.E >= rawScores.I ? "E" : "I"}${rawScores.S >= rawScores.N ? "S" : "N"}${rawScores.T >= rawScores.F ? "T" : "F"}${rawScores.J >= rawScores.P ? "J" : "P"}`;
    
    const details = MBTI_DETAILS[type];
    const displayName = `${type} - ${details.title[currentLanguage]}`;
    DOM.dominantName.textContent = displayName;
    DOM.dominantDescription.textContent = details.desc[currentLanguage];
    lastActiveResultKey = type;
    
    participantHistory.nickname = userNickname;
    participantHistory.mbti = type;
    
    DOM.chartContainer.innerHTML = "";
    
    const items = [
      { label: `E (외향) ${percentE}% vs I (내향) ${percentI}%`, percent: percentE },
      { label: `S (감각) ${percentS}% vs N (직관) ${percentN}%`, percent: percentS },
      { label: `T (사고) ${percentT}% vs F (감정) ${percentF}%`, percent: percentT },
      { label: `J (판단) ${percentJ}% vs P (인식) ${percentP}%`, percent: percentJ }
    ];
    
    items.forEach(item => {
      const row = document.createElement("div");
      row.className = "chart-row";
      row.innerHTML = `
        <div class="chart-label-group">
          <span class="chart-label-name">${item.label}</span>
        </div>
        <div class="chart-bar-track">
          <div class="chart-bar-fill" style="width: 0%; background: linear-gradient(90deg, var(--color-primary), var(--color-accent));"></div>
        </div>
      `;
      DOM.chartContainer.appendChild(row);
      setTimeout(() => {
        row.querySelector(".chart-bar-fill").style.width = `${item.percent}%`;
      }, 50);
    });
    
  } else if (activeQuizType === "enneagram") {
    const enneagramScores = new Array(9).fill(0);
    const maps = { A: 1, B: 2, C: 3, D: 4, E: 5 };
    
    quizQuestions.forEach((q, index) => {
      const ans = userAnswers[index];
      const pts = maps[ans];
      const category = index % 9;
      enneagramScores[category] += pts;
    });
    
    let dominantIdx = 0;
    let maxVal = -1;
    for (let c = 0; c < 9; c++) {
      if (enneagramScores[c] > maxVal) {
        maxVal = enneagramScores[c];
        dominantIdx = c;
      }
    }
    
    const typeMapping = [2, 8, 3, 7, 5, 4, 1, 9, 6];
    const dominantType = typeMapping[dominantIdx];
    
    const details = ENNEAGRAM_DETAILS[dominantType];
    const displayName = `${details.title[currentLanguage]} (${enneagramScores[dominantIdx]} ${currentLanguage === 'ko' ? '점' : 'pts'})`;
    DOM.dominantName.textContent = displayName;
    DOM.dominantDescription.textContent = details.desc[currentLanguage];
    lastActiveResultKey = dominantType;
    
    participantHistory.nickname = userNickname;
    participantHistory.enneagram = details.title.ko.split(" ")[0];
    
    DOM.chartContainer.style.display = "none";
    if (DOM.enneagramChartContainer) {
      DOM.enneagramChartContainer.style.display = "flex";
      drawEnneagramRadarChart(enneagramScores);
    }
    
  } else {
    const scores = {};
    if (activeQuizType === "love") {
      ["A", "B", "C", "D", "E"].forEach(cat => scores[cat] = 0);
    } else {
      ["R", "A", "M", "P", "F"].forEach(cat => scores[cat] = 0);
    }
    
    quizQuestions.forEach((q, index) => {
      const selectedLetter = userAnswers[index];
      if (selectedLetter === "A") {
        scores[q.optionA.type]++;
      } else if (selectedLetter === "B") {
        scores[q.optionB.type]++;
      }
    });
    
    let dominantType = "";
    let maxScore = -1;
    Object.keys(scores).forEach(type => {
      if (scores[type] > maxScore) {
        maxScore = scores[type];
        dominantType = type;
      }
    });
    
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
    
    DOM.dominantName.textContent = displayName;
    DOM.dominantDescription.textContent = displayDescription;
    lastActiveResultKey = dominantType;
    
    DOM.chartContainer.innerHTML = "";
    const maxAllowedPoints = activeQuizType === "love" ? 12 : 8;
    
    Object.keys(scores)
      .sort((x, y) => scores[y] - scores[x])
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
        setTimeout(() => {
          row.querySelector(".chart-bar-fill").style.width = `${percent}%`;
        }, 50);
      });
  }
}

function drawEnneagramRadarChart(scores) {
  const container = DOM.enneagramChartContainer;
  if (!container) return;
  container.innerHTML = "";
  
  const width = 320;
  const height = 320;
  const cx = 160;
  const cy = 160;
  const r = 95;
  
  const labelsKo = ["보호(2)", "도전(8)", "성과(3)", "신명(7)", "탐색(5)", "표현(4)", "올곧음(1)", "친교(9)", "어울림(6)"];
  const labelsEn = ["Helper(2)", "Challenger(8)", "Achiever(3)", "Enthusiast(7)", "Investigator(5)", "Individualist(4)", "Reformer(1)", "Peacemaker(9)", "Loyalist(6)"];
  const labels = currentLanguage === "ko" ? labelsKo : labelsEn;
  
  let svgContent = `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" style="overflow: visible;">`;
  
  // 1. Grid Background (Concentric 9-sided polygons for 20%, 40%, 60%, 80%, 100%)
  const gridLevels = [0.2, 0.4, 0.6, 0.8, 1.0];
  gridLevels.forEach(level => {
    let points = [];
    for (let k = 0; k < 9; k++) {
      const angle = k * (2 * Math.PI / 9) - Math.PI / 2;
      const x = cx + r * level * Math.cos(angle);
      const y = cy + r * level * Math.sin(angle);
      points.push(`${x},${y}`);
    }
    svgContent += `<polygon points="${points.join(" ")}" fill="none" stroke="rgba(255, 255, 255, 0.08)" stroke-width="1" />`;
  });
  
  // 2. Axes
  for (let k = 0; k < 9; k++) {
    const angle = k * (2 * Math.PI / 9) - Math.PI / 2;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    svgContent += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="rgba(255, 255, 255, 0.12)" stroke-width="1" />`;
  }
  
  // 3. Draw score polygon
  let dataPoints = [];
  for (let k = 0; k < 9; k++) {
    const angle = k * (2 * Math.PI / 9) - Math.PI / 2;
    const scoreVal = scores[k];
    const ratio = Math.max(0, (scoreVal - 9) / 36);
    const radiusMultiplier = 0.1 + 0.9 * ratio;
    const x = cx + r * radiusMultiplier * Math.cos(angle);
    const y = cy + r * radiusMultiplier * Math.sin(angle);
    dataPoints.push(`${x},${y}`);
  }
  svgContent += `<polygon points="${dataPoints.join(" ")}" fill="rgba(167, 139, 250, 0.25)" stroke="var(--color-primary)" stroke-width="2.5" />`;
  
  // 4. Data dots & Labels
  for (let k = 0; k < 9; k++) {
    const angle = k * (2 * Math.PI / 9) - Math.PI / 2;
    const scoreVal = scores[k];
    const ratio = Math.max(0, (scoreVal - 9) / 36);
    const radiusMultiplier = 0.1 + 0.9 * ratio;
    const x = cx + r * radiusMultiplier * Math.cos(angle);
    const y = cy + r * radiusMultiplier * Math.sin(angle);
    
    // Dot
    svgContent += `<circle cx="${x}" cy="${y}" r="4" fill="var(--color-secondary)" stroke="#fff" stroke-width="1.5" />`;
    
    // Outer Label
    const lx = cx + (r + 18) * Math.cos(angle);
    const ly = cy + (r + 18) * Math.sin(angle);
    
    let textAnchor = "middle";
    if (Math.cos(angle) > 0.1) textAnchor = "start";
    else if (Math.cos(angle) < -0.1) textAnchor = "end";
    
    svgContent += `<text x="${lx}" y="${ly}" fill="var(--text-muted)" font-size="10" font-weight="700" text-anchor="${textAnchor}" dominant-baseline="middle" style="font-family: inherit;">${labels[k]}</text>`;
  }
  
  svgContent += `</svg>`;
  container.innerHTML = svgContent;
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
  
  let text = `[SoulSync - Quiz Result]\n`;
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
  
  // 4. MBTI Result
  if (participantHistory.mbti !== "N/A") {
    text += `🧠 ${dictionary.mbtiQuizTitle}: ${participantHistory.mbti}\n`;
  }
  
  // 5. Enneagram Result
  if (participantHistory.enneagram !== "N/A") {
    text += `🔮 ${dictionary.enneagramQuizTitle}: ${participantHistory.enneagram}\n`;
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
    } else if (activeQuizType === "mbti") {
      const rawScores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
      const maps = { A: { a: 5, b: 1 }, B: { a: 4, b: 2 }, C: { a: 3, b: 3 }, D: { a: 2, b: 4 }, E: { a: 1, b: 5 } };
      
      quizQuestions.forEach((q, index) => {
        const ans = userAnswers[index];
        const pts = maps[ans];
        rawScores[q.typeA] += pts.a;
        rawScores[q.typeB] += pts.b;
      });
      text += `- Extraversion (E) vs Introversion (I): ${rawScores.E} vs ${rawScores.I}\n`;
      text += `- Sensing (S) vs Intuition (N): ${rawScores.S} vs ${rawScores.N}\n`;
      text += `- Thinking (T) vs Feeling (F): ${rawScores.T} vs ${rawScores.F}\n`;
      text += `- Judging (J) vs Perceiving (P): ${rawScores.J} vs ${rawScores.P}\n`;
    } else if (activeQuizType === "enneagram") {
      const enneagramScores = new Array(9).fill(0);
      const maps = { A: 1, B: 2, C: 3, D: 4, E: 5 };
      const labels = currentLanguage === "ko" 
        ? ["보호형(2)", "도전형(8)", "성과형(3)", "신명형(7)", "탐색형(5)", "표현형(4)", "올곧음(1)", "친교형(9)", "어울림(6)"]
        : ["Helper(2)", "Challenger(8)", "Achiever(3)", "Enthusiast(7)", "Investigator(5)", "Individualist(4)", "Reformer(1)", "Peacemaker(9)", "Loyalist(6)"];
      
      quizQuestions.forEach((q, index) => {
        const ans = userAnswers[index];
        const pts = maps[ans];
        const category = index % 9;
        enneagramScores[category] += pts;
      });
      
      for (let c = 0; c < 9; c++) {
        text += `- ${labels[c]}: ${enneagramScores[c]} / 45\n`;
      }
    }
  }
  
  text += `\nTest powered by SoulSync`;
  
  // Hidden Metadata 주석 포함 (7개 필드: 닉네임|사랑|사과|분노점수|분노등급|MBTI|에니어그램)
  const metaAngerScore = includeAnger ? participantHistory.angerScore : "N/A";
  const metaAngerLevel = includeAnger ? participantHistory.angerLevel : "N/A";
  const metaMbti = participantHistory.mbti || "N/A";
  const metaEnneagram = participantHistory.enneagram || "N/A";
  
  text += `\n<!-- SOULSYNC_DATA:${userNickname || "Anonymous"}|${participantHistory.love}|${participantHistory.apology}|${metaAngerScore}|${metaAngerLevel}|${metaMbti}|${metaEnneagram} -->`;
  
  return text;
}

function parseSharedResultsText() {
  const inputText = DOM.resultsInput.value;
  parsedMembers = [];
  
  // 1. SoulSync 신형 데이터 매칭 (7개 필드)
  const newMetaRegex = /<!-- SOULSYNC_DATA:([^|]*?)\|([^|]*?)\|([^|]*?)\|([^|]*?)\|([^|]*?)\|([^|]*?)\|([^|]*?) -->/g;
  let match;
  while ((match = newMetaRegex.exec(inputText)) !== null) {
    const [_, nickname, love, apology, angerScore, angerLevel, mbti, enneagram] = match;
    parsedMembers.push({
      nickname: nickname.trim(),
      love: love.trim(),
      apology: apology.trim(),
      angerScore: angerScore.trim(),
      angerLevel: angerLevel.trim(),
      mbti: mbti.trim(),
      enneagram: enneagram.trim()
    });
  }
  
  // 2. 구형 데이터 매칭 (5개 필드)
  const oldMetaRegex = /<!-- RETREAT_DATA:([^|]*?)\|([^|]*?)\|([^|]*?)\|([^|]*?)\|([^|]*?) -->/g;
  while ((match = oldMetaRegex.exec(inputText)) !== null) {
    const [_, nickname, love, apology, angerScore, angerLevel] = match;
    parsedMembers.push({
      nickname: nickname.trim(),
      love: love.trim(),
      apology: apology.trim(),
      angerScore: angerScore.trim(),
      angerLevel: angerLevel.trim(),
      mbti: "N/A",
      enneagram: "N/A"
    });
  }
  
  // 3. 일반 텍스트 정규식 파싱 시도 (Fallback)
  if (parsedMembers.length === 0) {
    const blocks = inputText.split(/\[(?:SoulSync|2026 Connect Retreat)\s*-\s*Quiz Result\]/gi);
    blocks.forEach(block => {
      if (!block || block.trim() === "") return;
      
      const nameMatch = block.match(/(?:이름\/닉네임|Name\/Nickname):\s*([^\n]+)/i);
      const loveMatch = block.match(/(?:5 Love Languages Test|사랑의 5가지 언어 소개|사랑의 5가지 언어):\s*([^\n]+)/i);
      const apologyMatch = block.match(/(?:5 Apology Languages Test|사과의 5가지 언어 소개|사과의 5가지 언어):\s*([^\n]+)/i);
      const angerMatch = block.match(/(?:Personal Anger Assessment|분노 다스리기 평가):\s*([^\n(]+)/i);
      const mbtiMatch = block.match(/(?:16가지 MBTI 성격 유형|16 MBTI Personality Types):\s*([^\n]+)/i);
      const enneagramMatch = block.match(/(?:9가지 에니어그램 성향|9 Enneagram Personality Styles):\s*([^\n]+)/i);
      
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
          angerLevel: angerLevel,
          mbti: mbtiMatch ? mbtiMatch[1].trim() : "N/A",
          enneagram: enneagramMatch ? enneagramMatch[1].trim() : "N/A"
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
      <td style="padding: 10px; color: var(--color-accent);">${m.mbti}</td>
      <td style="padding: 10px; color: var(--color-secondary);">${m.enneagram}</td>
    `;
    DOM.membersTableBody.appendChild(tr);
  });
  
  DOM.membersListCard.scrollIntoView({ behavior: "smooth" });
}

function generateGroups() {
  const groupNum = parseInt(DOM.groupCount.value) || 3;
  const targetField = DOM.matchTargetSelect ? DOM.matchTargetSelect.value : "love";
  const criteria = document.querySelector('input[name="criteria"]:checked').value;
  
  if (parsedMembers.length === 0) return;
  
  const teams = Array.from({ length: groupNum }, (_, i) => ({
    name: currentLanguage === "ko" ? `${i + 1}조` : `Group ${i + 1}`,
    members: []
  }));
  
  const shuffled = [...parsedMembers].sort(() => Math.random() - 0.5);
  
  const dataField = targetField === "anger" ? "angerLevel" : targetField;
  
  if (criteria === "diverse") {
    // 1. Diverse Mix: Interleave members based on selected targetField
    const buckets = {};
    shuffled.forEach(m => {
      const key = m[dataField] || "N/A";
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
    // 2. Similar Grouping: Group same/similar types into contiguous blocks
    const sortedList = [...shuffled].sort((x, y) => {
      const valX = x[dataField] || "";
      const valY = y[dataField] || "";
      return valX.localeCompare(valY);
    });
    
    const membersPerTeam = Math.ceil(sortedList.length / groupNum);
    sortedList.forEach((member, i) => {
      const teamIdx = Math.min(Math.floor(i / membersPerTeam), groupNum - 1);
      teams[teamIdx].members.push(member);
    });
  }
  
  renderTeams(teams, dataField);
}

function renderTeams(teams, targetField = "love") {
  DOM.groupsContainer.innerHTML = "";
  let resultText = `[SoulSync - 소그룹 조 편성 결과]\n\n`;
  
  teams.forEach(team => {
    const card = document.createElement("div");
    card.className = "group-card";
    
    let membersHtml = "";
    resultText += `■ ${team.name}\n`;
    
    team.members.forEach(m => {
      const displayVal = m[targetField] || "N/A";
      const shortVal = displayVal !== "N/A" ? displayVal.split(" ")[0] : "N/A";
      membersHtml += `
        <div class="group-member-item">
          <span>${m.nickname}</span>
          <span class="group-member-tag" style="background: rgba(167, 139, 250, 0.15); color: var(--color-primary);">${shortVal}</span>
        </div>
      `;
      resultText += `- ${m.nickname} (${displayVal})\n`;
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
      showToast(TRANSLATIONS[currentLanguage].copied);
    })
    .catch(err => {
      console.error("Failed to copy teams result: ", err);
      // Fallback
      const textarea = document.createElement("textarea");
      textarea.value = lastMatchedTeamsText;
      textarea.style.position = "fixed";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        showToast(TRANSLATIONS[currentLanguage].copied);
      } catch (e) {
        showToast("Copy failed!");
      }
      document.body.removeChild(textarea);
    });
}

function copyResultsToClipboard() {
  const formattedText = buildResultTextForCopy();
  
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

function renderInfoDetails(filterType = "all") {
  const dictionary = TRANSLATIONS[currentLanguage];
  
  const loveHeading = DOM.loveInfoHeading;
  const loveList = DOM.loveInfoList;
  const apologyHeading = DOM.apologyInfoHeading;
  const apologyList = DOM.apologyInfoList;
  const angerHeading = DOM.angerInfoHeading;
  const angerList = DOM.angerInfoList;
  const mbtiHeading = DOM.mbtiInfoHeading;
  const mbtiList = DOM.mbtiInfoList;
  const enneagramHeading = DOM.enneagramInfoHeading;
  const enneagramList = DOM.enneagramInfoList;
  
  const showLove = (filterType === "all" || filterType === "love");
  const showApology = (filterType === "all" || filterType === "apology");
  const showAnger = (filterType === "all" || filterType === "anger");
  const showMbti = (filterType === "all" || filterType === "mbti");
  const showEnneagram = (filterType === "all" || filterType === "enneagram");
  
  // 1. Render Love
  if (showLove && loveHeading && loveList) {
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
        <div style="font-size: 0.8rem; color: var(--color-accent); margin-top: 5px; font-weight: bold; text-decoration: underline;">${currentLanguage === 'ko' ? '🔍 상세 실천가이드 보기 →' : '🔍 View Detailed Action Guide →'}</div>
      `;
      card.addEventListener("click", () => showDetailedExplanation("love", type));
      loveList.appendChild(card);
    });
  } else {
    if (loveHeading) loveHeading.style.display = "none";
    if (loveList) loveList.style.display = "none";
  }
  
  // 2. Render Apology
  if (showApology && apologyHeading && apologyList) {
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
        <div style="font-size: 0.8rem; color: var(--color-accent); margin-top: 5px; font-weight: bold; text-decoration: underline;">${currentLanguage === 'ko' ? '🔍 상세 대화법 보기 →' : '🔍 View Detailed Guide →'}</div>
      `;
      card.addEventListener("click", () => showDetailedExplanation("apology", type));
      apologyList.appendChild(card);
    });
  } else {
    if (apologyHeading) apologyHeading.style.display = "none";
    if (apologyList) apologyList.style.display = "none";
  }
  
  // 3. Render Anger
  if (showAnger && angerHeading && angerList) {
    angerHeading.style.display = "block";
    angerHeading.textContent = activeQuizType === "anger" ? `${dictionary.angerQuizTitle} ${dictionary.learnMore}` : dictionary.angerQuizTitle;
    angerList.style.display = "block";
    angerList.innerHTML = "";
    const angerDetails = [
      { type: "C", name: dictionary.anger_C, desc: currentLanguage === "ko" ? "화를 건설적으로 해결하는 상태입니다. 자신의 분노를 올바르게 인지하고, 타인에게 상처를 주거나 나를 학대하지 않으면서 차분하고 존중 어린 방식으로 문제를 대화로 해결해 냅니다." : "Constructive Management. You recognize your anger triggers and address them in a healthy, assertive, and respectful manner without lashing out or suppressing your feelings." },
      { type: "B", name: dictionary.anger_B, desc: currentLanguage === "ko" ? "화를 안으로 꾹꾹 억누르는 성향입니다. 겉으로는 차분해 보이려 하지만 속으로는 서운함과 원망을 쌓아가며, 장기적으로는 자신을 학대하거나 우울감을 유발하는 감정의 앙금을 남깁니다." : "Implode / Passive-Destructive. You keep anger inside and suppress your feelings, which creates internal stress, resentment, and a lingering emotional burden." },
      { type: "A", name: dictionary.anger_A, desc: currentLanguage === "ko" ? "화를 밖으로 급격히 발산하는 성향입니다. 욱하는 순간 이성적인 통제력을 잃고 언성을 높이거나 거친 말, 신체적인 폭력을 행사하여 주변 사람들에게 상처를 주고 관계를 깨트립니다." : "Explode / Active-Destructive. You react to anger instantly and volatilely, lashing out with words or actions that hurt others and damage trust in relationships." }
    ];
    angerDetails.forEach(item => {
      const card = document.createElement("div");
      card.className = "info-item anger";
      card.style.borderLeft = "4px solid var(--color-warn)";
      card.innerHTML = `
        <div class="info-name" style="color: var(--color-warn);">${item.name}</div>
        <div class="info-desc">${item.desc}</div>
        <div style="font-size: 0.8rem; color: var(--color-accent); margin-top: 5px; font-weight: bold; text-decoration: underline;">${currentLanguage === 'ko' ? '🔍 관리 훈련 가이드 보기 →' : '🔍 View Training Guide →'}</div>
      `;
      card.addEventListener("click", () => showDetailedExplanation("anger", item.type));
      angerList.appendChild(card);
    });
  } else {
    if (angerHeading) angerHeading.style.display = "none";
    if (angerList) angerList.style.display = "none";
  }
  
  // 4. Render MBTI
  if (showMbti && mbtiHeading && mbtiList) {
    mbtiHeading.style.display = "block";
    mbtiHeading.textContent = activeQuizType === "mbti" ? `${dictionary.mbtiQuizTitle} ${dictionary.learnMore}` : dictionary.mbtiQuizTitle;
    mbtiList.style.display = "block";
    mbtiList.innerHTML = "";
    Object.keys(MBTI_DETAILS).forEach(type => {
      const details = MBTI_DETAILS[type];
      const card = document.createElement("div");
      card.className = "info-item mbti";
      card.style.borderLeft = "4px solid var(--color-accent)";
      card.innerHTML = `
        <div class="info-name" style="color: var(--color-accent); font-weight: 700;">${type} - ${details.title[currentLanguage]}</div>
        <div class="info-desc" style="font-size: 0.9rem; line-height: 1.5; color: var(--text-main); margin-bottom: 8px;">${details.desc[currentLanguage]}</div>
        <div style="font-size: 0.8rem; color: var(--color-accent); font-weight: bold; text-decoration: underline;">${currentLanguage === 'ko' ? '🔍 성격 상세분석 & 소룹 매칭팁 보기 →' : '🔍 View Personality Analysis & Facilitator Tips →'}</div>
      `;
      card.addEventListener("click", () => showDetailedExplanation("mbti", type));
      mbtiList.appendChild(card);
    });
  } else {
    if (mbtiHeading) mbtiHeading.style.display = "none";
    if (mbtiList) mbtiList.style.display = "none";
  }
  
  // 5. Render Enneagram
  if (showEnneagram && enneagramHeading && enneagramList) {
    enneagramHeading.style.display = "block";
    enneagramHeading.textContent = activeQuizType === "enneagram" ? `${dictionary.enneagramQuizTitle} ${dictionary.learnMore}` : dictionary.enneagramQuizTitle;
    enneagramList.style.display = "block";
    enneagramList.innerHTML = "";
    Object.keys(ENNEAGRAM_DETAILS).forEach(type => {
      const details = ENNEAGRAM_DETAILS[type];
      const card = document.createElement("div");
      card.className = "info-item enneagram";
      card.style.borderLeft = "4px solid var(--color-primary)";
      card.innerHTML = `
        <div class="info-name" style="color: var(--color-primary); font-weight: 700;">${details.title[currentLanguage]}</div>
        <div class="info-desc" style="font-size: 0.9rem; line-height: 1.5; color: var(--text-main); margin-bottom: 8px;">${details.desc[currentLanguage]}</div>
        <div style="font-size: 0.8rem; color: var(--color-accent); font-weight: bold; text-decoration: underline;">${currentLanguage === 'ko' ? '🔍 내면동기 & 소그룹 매칭팁 보기 →' : '🔍 View Core Motivations & Facilitator Tips →'}</div>
      `;
      card.addEventListener("click", () => showDetailedExplanation("enneagram", type));
      enneagramList.appendChild(card);
    });
  } else {
    if (enneagramHeading) enneagramHeading.style.display = "none";
    if (enneagramList) enneagramList.style.display = "none";
  }
}

function showDetailedExplanation(quizType, key) {
  const dictionary = TRANSLATIONS[currentLanguage];
  const modal = document.getElementById("details-modal");
  const modalTitle = document.getElementById("details-modal-title");
  const modalBody = document.getElementById("details-modal-body");
  
  if (!modal || !modalTitle || !modalBody) return;
  
  let titleText = "";
  let bodyHtml = "";
  
  if (quizType === "love") {
    const name = TRANSLATIONS[currentLanguage][`love_${key}`];
    const desc = LANGUAGE_DETAILS.love[key][currentLanguage];
    titleText = `${dictionary.loveQuizTitle} - ${name}`;
    
    const detailedGuides = {
      A: {
        ko: "<h4>💬 인정하는 말 (Words of Affirmation) 상세 가이드</h4><p>이 언어를 가진 사람들은 격려와 감사의 말을 들을 때 정서적으로 충만해집니다. 이들에게는 지나가는 빈말이나 의무적인 칭찬보다는 구체적인 사실에 기반한 진심 어린 피드백이 가장 강력하게 작용합니다.</p><h5>실천 팁:</h5><ul><li>상대방이 한 작은 일(예: 청소, 요리, 운전)을 구체적으로 언급하며 고마움을 표현해 보세요.</li><li>부정적인 비판이나 가혹한 언행은 이들의 정서적 신뢰를 빠르게 무너뜨립니다. 갈등 상황에서도 존중어린 어조를 유지하십시오.</li></ul>",
        en: "<h4>💬 Words of Affirmation Guide</h4><p>People with this primary language thrive on verbal compliments, appreciation, and encouragement. Specific and sincere words of affirmation carry immense emotional weight for them.</p><h5>Action Tips:</h5><ul><li>Acknowledge their effort in specific tasks (e.g., 'Thank you for preparing dinner today, it was delicious!').</li><li>Harsh words or sharp criticisms are not easily forgotten by them. Maintain a respectful tone during disagreements.</p>"
      },
      B: {
        ko: "<h4>⏳ 함께하는 시간 (Quality Time) 상세 가이드</h4><p>이들에게 사랑을 표현하는 가장 좋은 방법은 '온전한 집중'입니다. 텔레비전을 켜둔 채 대화하거나 스마트폰을 보며 대답하는 것은 이들에게 큰 상처를 줄 수 있습니다.</p><h5>실천 팁:</h5><ul><li>눈을 맞추고 방해 요소를 차단한 채 진솔한 깊은 대화를 나누어 보세요.</li><li>함께 산책을 하거나 취미 활동을 즐기는 등, 오롯이 서로에게 집중된 경험을 늘리십시오.</li></ul>",
        en: "<h4>⏳ Quality Time Guide</h4><p>For those with this language, nothing speaks more deeply than undivided attention. Conversing while distracted by TV or smartphones can make them feel neglected.</p><h5>Action Tips:</h5><ul><li>Maintain eye contact and shut down distractions for deep conversations.</li><li>Engage in shared experiences, like taking a walk or doing a hobby together.</p>"
      },
      C: {
        ko: "<h4>🎁 선물 (Receiving Gifts) 상세 가이드</h4><p>선물은 나를 소중히 생각하며 고민했던 상대방의 시간과 정성이 시각적인 매개체로 드러나는 것입니다. 선물 자체의 가격보다는 준비 과정 전체를 깊이 음미합니다.</p><h5>실천 팁:</h5><ul><li>생일이나 기념일이 아니더라도 평소에 생각나서 준비한 소박한 선물(예: 좋아하는 간식, 꽃 한 송이)에 큰 감동을 받습니다.</li><li>기념일을 잊거나 성의 없이 아무 물건이나 급히 사는 것은 무관심으로 느껴질 수 있습니다.</li></ul>",
        en: "<h4>🎁 Receiving Gifts Guide</h4><p>Gifts serve as visual symbols of love and thoughtfulness. The monetary value is secondary; they cherish the time, care, and planning that went into selecting the item.</p><h5>Action Tips:</h5><ul><li>Surprise them with small tokens (like a favorite snack or a single flower) on ordinary days.</li><li>Forgetting milestones or picking items thoughtlessly signals negligence to them.</p>"
      },
      D: {
        ko: "<h4>🛠️ 봉사 (Acts of Service) 상세 가이드</h4><p>이들은 '행동이 말보다 중요하다'고 믿습니다. 이들이 지는 삶의 짐(가사 노동, 업무 대행 등)을 덜어주기 위해 구체적인 실천을 보일 때 깊은 위로와 보호를 느낍니다.</p><h5>실천 팁:</h5><ul><li>'내가 무엇을 도와줄까?'라고 물어보고 청소, 설거지, 차량 관리 등을 대신 해줘 보세요.</li><li>귀찮아하는 내색이나 투덜거림 없이 기쁜 마음으로 돕는 것이 핵심입니다.</li></ul>",
        en: "<h4>🛠️ Acts of Service Guide</h4><p>For these individuals, actions speak louder than words. Performing helpful chores or errands to ease their daily burden makes them feel cared for and respected.</p><h5>Action Tips:</h5><ul><li>Ask 'How can I help you?' and take over tasks like dishwashing, errands, or vehicle cleanup.</li><li>Help willingly and cheerfully; begrudging help is seen as a chore, not love.</p>"
      },
      E: {
        ko: "<h4>🤝 신체 접촉 (Physical Touch) 상세 가이드</h4><p>이들은 신체 접촉을 통해 즉각적이고 직접적으로 애정을 충전합니다. 악수, 포옹, 손잡기, 등 다독이기 등 사소하지만 정서가 담긴 접촉이 강력한 관계적 유대를 강화합니다.</p><h5>실천 팁:</h5><ul><li>귀가 시 따뜻하게 안아주거나 대화할 때 가벼운 터치로 격려해 주세요.</li><li>신체적 학대나 의도적인 정서적 거리감(스킨십 거부)은 관계를 극도로 냉각시킵니다.</li></ul>",
        en: "<h4>🤝 Physical Touch Guide</h4><p>They feel emotionally connected and secure through physical closeness. Gentle touch, hugs, holding hands, or a pat on the back are primary emotional conduits.</p><h5>Action Tips:</h5><ul><li>Greet them with a warm hug when arriving home or place a comforting hand on their shoulder.</li><li>Ignoring physical closeness or maintaining physical distance during conflicts feels like severe rejection.</p>"
      }
    };
    bodyHtml = `<div class="details-text">${detailedGuides[key][currentLanguage]}</div>`;
    
  } else if (quizType === "apology") {
    const name = TRANSLATIONS[currentLanguage][`apology_${key}`];
    const desc = LANGUAGE_DETAILS.apology[key][currentLanguage];
    titleText = `${dictionary.apologyQuizTitle} - ${name}`;
    
    const detailedGuides = {
      R: {
        ko: "<h4>🙏 감정적 후회 표현 (Expressing Regret) 가이드</h4><p>이 유형에게 사과가 닿으려면 내 잘못된 행동이 상대에게 입힌 구체적인 감정적 고통을 인지하고 있다는 점을 진솔하게 토로해야 합니다.</p><h5>핵심 메시지:</h5><ul><li>단순히 '미안해'라는 말로 끝내지 마세요.</li><li>'내 어리석은 태도 때문에 너를 지치고 두렵게 만들어서 정말 후회스럽고 마음이 아파'처럼 구체적인 아픔에 공감해야 문이 열립니다.</li></ul>",
        en: "<h4>🙏 Expressing Regret Guide</h4><p>This style requires a sincere focus on the emotional impact. You must describe how you understand the pain you caused them.</p><h5>Core Approach:</h5><ul><li>Avoid simple 'Sorry' remarks. Use empathetic phrases like: 'I feel deeply remorseful for hurting you and making you feel lonely.'</p>"
      },
      A: {
        ko: "<h4>🤝 책임 인정 (Accepting Responsibility) 가이드</h4><p>사과할 때 '상대방의 오해 때문에 생긴 일'이라거나, '상황이 어쩔 수 없었다'는 핑계를 대면 극렬한 분노를 유발합니다. 내 행동의 잘못을 단도직입적으로 스스로 책임져야 합니다.</p><h5>핵심 메시지:</h5><ul><li>'상황이 이랬어'라는 핑계는 전면 차단하십시오.</li><li>'내가 이기적이었고 전적으로 내 불찰로 잘못 판단했어. 변명의 여지가 없어'라고 명확히 인정해야 신뢰가 복구됩니다.</li></ul>",
        en: "<h4>🤝 Accepting Responsibility Guide</h4><p>They look for full accountability. Adding excuses like 'I was busy' or 'You misunderstood' will invalidate the apology.</p><h5>Core Approach:</h5><ul><li>Speak directly: 'I was wrong, and I take full responsibility for my mistake. No excuses.'</p>"
      },
      M: {
        ko: "<h4>🛠️ 보상/해결책 제시 (Making Restitution) 가이드</h4><p>말에 실린 약속보다는 '어떻게 보상하고 회복할 것인가'를 눈앞에 보여주는 실천이 필요한 유형입니다. 훼손된 감정이나 자원, 시간을 상쇄할 대안을 가져와야 사과를 받습니다.</p><h5>핵심 메시지:</h5><ul><li>'내가 기분 풀어줄 수 있게 뭐든 다 할게. 어떻게 하면 내가 속죄하고 망친 걸 고쳐놓을 수 있을까?'라고 구체적인 보상 의사를 밝히십시오.</li></ul>",
        en: "<h4>🛠️ Making Restitution Guide</h4><p>To them, an apology must come with an effort to repair the damage or restore balance. Words alone won't suffice.</p><h5>Core Approach:</h5><ul><li>Ask directly: 'What can I do to fix this and rebuild your trust? I am willing to make amends.'</p>"
      },
      P: {
        ko: "<h4>🔄 계획적인 변화 노력 (Genuinely Repenting) 가이드</h4><p>이번 한 번의 소동을 모면하기 위해 임시방편으로 사과하는 것을 가장 경계합니다. 다시는 같은 상처를 반복하지 않겠다는 재발 방지 약속과 실질적인 행동 교정이 필요합니다.</p><h5>핵심 메시지:</h5><ul><li>'다시는 이런 상황이 반복되지 않도록 이렇게 나의 환경과 습관을 개선할 계획이고 꼭 실천해 보일게'라고 구체적인 변화 약속을 전달하십시오.</li></ul>",
        en: "<h4>🔄 Genuinely Repenting Guide</h4><p>They value long-term behavioral changes. Temporary apologies to quiet a conflict feel fake to them.</p><h5>Core Approach:</h5><ul><li>Present a plan: 'To prevent this from happening again, I will change my habits and take these steps...'</p>"
      },
      F: {
        ko: "<h4>🕊️ 용서 구하기 (Requesting Forgiveness) 가이드</h4><p>스스로를 비우고 겸손해져서 용서의 권한을 온전히 상대방에게 위임하고, 상대가 준비될 때까지 기다리겠다는 배려심 있는 사과 방식을 원합니다.</p><h5>핵심 메시지:</h5><ul><li>사과를 하고 나서 바로 '이제 풀렸지?'라고 독촉하는 것은 금물입니다.</li><li>'너에게 정말 씻지 못할 큰 실수를 했어. 염치없지만 혹시 내 사과를 받아주고 나를 용서해 줄 수 있겠니? 편히 생각해 줘'라고 묻고 조용히 대답을 기다려 주십시오.</li></ul>",
        en: "<h4>🕊️ Requesting Forgiveness Guide</h4><p>They prefer when you lower your ego and ask for permission to be forgiven, giving them time and space to process.</p><h5>Core Approach:</h5><ul><li>Ask humbly: 'I made a serious mistake. When you are ready, could you find it in your heart to forgive me?'</p>"
      }
    };
    bodyHtml = `<div class="details-text">${detailedGuides[key][currentLanguage]}</div>`;
    
  } else if (quizType === "anger") {
    titleText = `${dictionary.angerQuizTitle} - ${key === "C" ? dictionary.anger_C : (key === "B" ? dictionary.anger_B : dictionary.anger_A)}`;
    const detailedGuides = {
      C: {
        ko: "<h4>⚡ 건설적인 관리 (Type C) 상세 분석</h4><p>자신의 분노를 억누르거나 폭발시키지 않고, 감정의 파도를 평정심으로 다스린 뒤 문제를 대화로 차분하게 풀어내는 훌륭한 상태입니다.</p><h5>특징:</h5><ul><li>화를 인지하고 한 호흡 쉰 뒤, 이성적인 대화로 상대의 선을 침범하지 않으면서 내 감정을 당당하게 전합니다.</li><li>갈등 상황에서도 관계를 손상시키지 않고 합리적인 대안을 찾아냅니다.</li></ul>",
        en: "<h4>⚡ Constructive Management (Type C) Analysis</h4><p>You handle anger healthily, neither suppressing nor exploding, but recognizing it and using calm communication to address issues.</p><h5>Traits:</h5><ul><li>You assert yourself calmly and clarify boundaries without attacking others.</li><li>You preserve relationships while finding mutual compromises under stress.</li></ul>"
      },
      B: {
        ko: "<h4>⚡ 품음/억제형 (Type B) 상세 분석</h4><p>화를 밖으로 표출하지 못하고 안으로 꾹꾹 삼켜 억누르는 성향입니다. 겉으로는 조용하고 평화로워 보이지만, 속으로는 원망과 분노의 불길이 내연하고 있습니다.</p><h5>주의점:</h5><ul><li>감정을 안으로 삭이다 보면 가랑비에 옷 젖듯 정서가 황폐화되어 우울감, 만성 피로, 신체화 증상(두통, 소화불량)이 생길 수 있습니다.</li><li>상대에게 실망한 마음을 쌓아두다 관계를 완전히 단절해 버리기도 하므로, 마음속 깊은 서운함을 온화한 대화로 꺼내는 용기가 절실합니다.</li></ul>",
        en: "<h4>⚡ Implode / Passive-Destructive (Type B) Analysis</h4><p>You suppress anger and keep it bottled up inside. While looking quiet externally, resentment accumulates within your mind.</p><h5>Warnings:</h5><ul><li>Suppressed emotions cause stress, burnout, and physical symptoms (headaches, stomach pain).</li><li>You risk shutting down relationships suddenly. You need courage to express grievances early in a calm manner.</li></ul>"
      },
      A: {
        ko: "<h4>⚡ 폭발형 (Type A) 상세 분석</h4><p>화가 나면 이성을 잃고 격렬하게 분노를 발산하는 성향입니다. 감정 제어가 즉각 풀리면서 언성을 높이거나 거친 말, 과도한 제스처로 상대를 위협합니다.</p><h5>개선 가이드:</h5><ul><li>순간적인 욱함을 조절하지 못해 주변 사람들에게 지울 수 없는 정서적 상처를 입히고 나중에 깊은 후회를 반복합니다.</li><li>화가 끓어오를 때는 즉시 그 자리를 피하는 '타임아웃(Time-out)' 10초 룰을 강력히 훈련해야 관계의 파국을 막을 수 있습니다.</li></ul>",
        en: "<h4>⚡ Explode / Active-Destructive (Type A) Analysis</h4><p>You react to anger instantly and volatilely, lashing out with words or actions that hurt others and damage trust in relationships.</p><h5>Improvements:</h5><ul><li>Instant blowups leave deep scars on loved ones and destroy relationship trust.</li><li>Practice the 'Time-out' 10-second rule: immediately step away from the trigger space to calm down your heart rate.</li></ul>"
      }
    };
    bodyHtml = `<div class="details-text">${detailedGuides[key][currentLanguage]}</div>`;
    
  } else if (quizType === "mbti") {
    const details = MBTI_DETAILS[key];
    titleText = `${key} - ${details.title[currentLanguage]}`;
    
    bodyHtml = `
      <div class="details-text">
        <p style="font-size: 1.05rem; line-height: 1.6; color: var(--text-bright); margin-bottom: 20px; font-weight: 500;">
          ${details.desc[currentLanguage]}
        </p>
        
        <div class="detail-section-card" style="background: rgba(255,255,255,0.03); border: 1px solid var(--border-light); padding: 16px; border-radius: var(--radius-md); margin-bottom: 20px;">
          <h4 style="margin: 0 0 12px 0; color: var(--color-accent); font-size: 1.05rem; display: flex; align-items: center; gap: 8px;">
            💎 ${currentLanguage === 'ko' ? '주요 성격 특징' : 'Key Personality Traits'}
          </h4>
          <p style="line-height: 1.6; font-size: 0.92rem; margin: 0; white-space: pre-line;">
            ${details.extended_desc[currentLanguage]}
          </p>
        </div>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 20px;">
          <div class="detail-section-card" style="background: rgba(16,185,129,0.05); border: 1px solid rgba(16,185,129,0.2); padding: 15px; border-radius: var(--radius-md);">
            <h5 style="margin: 0 0 8px 0; color: #10b981; font-size: 0.95rem;">💪 ${currentLanguage === 'ko' ? '대표적인 강점' : 'Key Strengths'}</h5>
            <ul style="margin: 0; padding-left: 18px; font-size: 0.88rem; line-height: 1.5;">
              ${details.traits.strengths_list[currentLanguage].map(s => `<li>${s}</li>`).join("")}
            </ul>
          </div>
          <div class="detail-section-card" style="background: rgba(239,68,68,0.05); border: 1px solid rgba(239,68,68,0.2); padding: 15px; border-radius: var(--radius-md);">
            <h5 style="margin: 0 0 8px 0; color: #ef4444; font-size: 0.95rem;">⚠️ ${currentLanguage === 'ko' ? '보완점 및 취약점' : 'Weaknesses to Monitor'}</h5>
            <ul style="margin: 0; padding-left: 18px; font-size: 0.88rem; line-height: 1.5;">
              ${details.traits.weaknesses_list[currentLanguage].map(w => `<li>${w}</li>`).join("")}
            </ul>
          </div>
        </div>

        <div class="detail-section-card" style="background: rgba(255,255,255,0.03); border: 1px solid var(--border-light); padding: 16px; border-radius: var(--radius-md); margin-bottom: 20px;">
          <h4 style="margin: 0 0 12px 0; color: var(--color-secondary); font-size: 1.05rem;">
            ❤️ ${currentLanguage === 'ko' ? '대인관계 및 소통 스타일' : 'Relationships & Communication Style'}
          </h4>
          <p style="line-height: 1.6; font-size: 0.92rem; margin: 0; white-space: pre-line;">
            ${details.relationship_extended[currentLanguage]}
          </p>
        </div>

        <div class="detail-section-card" style="background: rgba(167,139,250,0.05); border: 1px solid rgba(167,139,250,0.2); padding: 16px; border-radius: var(--radius-md);">
          <h4 style="margin: 0 0 12px 0; color: var(--color-primary); font-size: 1.05rem;">
            👥 ${currentLanguage === 'ko' ? '인도자 소그룹 구성 매칭 팁' : 'Facilitator Group-Matching Tips'}
          </h4>
          <p style="line-height: 1.6; font-size: 0.92rem; margin: 0; white-space: pre-line;">
            ${details.facilitator_tip[currentLanguage]}
          </p>
        </div>
      </div>
    `;
    
  } else if (quizType === "enneagram") {
    const details = ENNEAGRAM_DETAILS[key];
    titleText = `${details.title[currentLanguage]}`;
    
    bodyHtml = `
      <div class="details-text">
        <p style="font-size: 1.05rem; line-height: 1.6; color: var(--text-bright); margin-bottom: 20px; font-weight: 500;">
          ${details.desc[currentLanguage]}
        </p>
        
        <div class="detail-section-card" style="background: rgba(255,255,255,0.03); border: 1px solid var(--border-light); padding: 16px; border-radius: var(--radius-md); margin-bottom: 20px;">
          <h4 style="margin: 0 0 12px 0; color: var(--color-primary); font-size: 1.05rem;">
            🔮 ${currentLanguage === 'ko' ? '핵심 내면 동기 및 성향 특징' : 'Core Motivations & Characteristics'}
          </h4>
          <p style="line-height: 1.6; font-size: 0.92rem; margin: 0; white-space: pre-line;">
            ${details.extended_desc[currentLanguage]}
          </p>
        </div>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 20px;">
          <div class="detail-section-card" style="background: rgba(16,185,129,0.05); border: 1px solid rgba(16,185,129,0.2); padding: 15px; border-radius: var(--radius-md);">
            <h5 style="margin: 0 0 8px 0; color: #10b981; font-size: 0.95rem;">💪 ${currentLanguage === 'ko' ? '유형별 강점' : 'Key Strengths'}</h5>
            <ul style="margin: 0; padding-left: 18px; font-size: 0.88rem; line-height: 1.5;">
              ${details.strengths_list[currentLanguage].map(s => `<li>${s}</li>`).join("")}
            </ul>
          </div>
          <div class="detail-section-card" style="background: rgba(239,68,68,0.05); border: 1px solid rgba(239,68,68,0.2); padding: 15px; border-radius: var(--radius-md);">
            <h5 style="margin: 0 0 8px 0; color: #ef4444; font-size: 0.95rem;">⚠️ ${currentLanguage === 'ko' ? '성장을 위한 보완점' : 'Points for Growth'}</h5>
            <ul style="margin: 0; padding-left: 18px; font-size: 0.88rem; line-height: 1.5;">
              ${details.weaknesses_list[currentLanguage].map(w => `<li>${w}</li>`).join("")}
            </ul>
          </div>
        </div>

        <div class="detail-section-card" style="background: rgba(255,255,255,0.03); border: 1px solid var(--border-light); padding: 16px; border-radius: var(--radius-md); margin-bottom: 20px;">
          <h4 style="margin: 0 0 12px 0; color: var(--color-secondary); font-size: 1.05rem;">
            🤝 ${currentLanguage === 'ko' ? '갈등 관리 및 대인관계 가이드' : 'Conflict Management & Relationship Guide'}
          </h4>
          <p style="line-height: 1.6; font-size: 0.92rem; margin: 0; white-space: pre-line;">
            ${details.relationship_extended[currentLanguage]}
          </p>
        </div>

        <div class="detail-section-card" style="background: rgba(167,139,250,0.05); border: 1px solid rgba(167,139,250,0.2); padding: 16px; border-radius: var(--radius-md);">
          <h4 style="margin: 0 0 12px 0; color: var(--color-accent); font-size: 1.05rem;">
            👥 ${currentLanguage === 'ko' ? '인도자 소그룹 구성 매칭 팁' : 'Facilitator Group-Matching Tips'}
          </h4>
          <p style="line-height: 1.6; font-size: 0.92rem; margin: 0; white-space: pre-line;">
            ${details.facilitator_tip[currentLanguage]}
          </p>
        </div>
      </div>
    `;
  }
  
  modalTitle.textContent = titleText;
  modalBody.innerHTML = bodyHtml;
  modal.classList.add("active");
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
  if (DOM.mbtiStartBtn) {
    DOM.mbtiStartBtn.addEventListener("click", () => promptNicknameAndStart("mbti"));
  }
  if (DOM.mbtiLearnBtn) {
    DOM.mbtiLearnBtn.addEventListener("click", () => {
      currentInfoFilter = "mbti";
      showScreen("info");
      renderInfoDetails(currentInfoFilter);
    });
  }
  if (DOM.enneagramStartBtn) {
    DOM.enneagramStartBtn.addEventListener("click", () => promptNicknameAndStart("enneagram"));
  }
  if (DOM.enneagramLearnBtn) {
    DOM.enneagramLearnBtn.addEventListener("click", () => {
      currentInfoFilter = "enneagram";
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
  
  // Details Modal listeners
  const detailsModal = document.getElementById("details-modal");
  const detailsCloseBtn = document.getElementById("details-close-btn");
  const dominantCard = document.getElementById("dominant-card");
  
  if (dominantCard) {
    dominantCard.addEventListener("click", () => {
      if (activeQuizType && lastActiveResultKey) {
        showDetailedExplanation(activeQuizType, lastActiveResultKey);
      }
    });
  }
  
  if (detailsCloseBtn && detailsModal) {
    detailsCloseBtn.addEventListener("click", () => {
      detailsModal.classList.remove("active");
    });
  }
  
  if (detailsModal) {
    detailsModal.addEventListener("click", (e) => {
      if (e.target === detailsModal) {
        detailsModal.classList.remove("active");
      }
    });
  }
  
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
  
  if (manualModal) {
    manualModal.addEventListener("click", (e) => {
      if (e.target === manualModal) {
        manualModal.classList.remove("active");
      }
    });
  }
}


function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js')
        .then(reg => console.log('Service Worker registered successfully.', reg.scope))
        .catch(err => console.log('Service Worker registration failed.', err));
    });
  }
}

// --- 결과 이미지 저장 및 카톡 공유 기능 ---

async function captureResultsCard() {
  const resultsSection = document.getElementById("results-screen");
  const cards = resultsSection.querySelectorAll(".glass-card");
  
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
    // Remove the click detailed explain notice on captured card clone
    const notice = cardClone.querySelector("#click-details-notice") || cardClone.querySelector("span[id='click-details-notice']");
    if (notice) notice.style.display = "none";
    wrapper.appendChild(cardClone);
  });
  
  document.body.appendChild(wrapper);
  
  await new Promise(resolve => setTimeout(resolve, 150));
  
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
  if (!btn) return;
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
  if (!btn) return;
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
          ? `✨ ${userNickname}의 테스트 결과\nhttps://jesuslovei.github.io/connect-retreat-2026/`
          : `✨ ${userNickname}'s quiz result\nhttps://jesuslovei.github.io/connect-retreat-2026/`
      });
    } else {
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

// Initializer
document.addEventListener("DOMContentLoaded", () => {
  setupEventListeners();
  updateLanguageUI();
  showScreen("home");
  registerServiceWorker();
});
