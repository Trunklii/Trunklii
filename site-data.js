window.SITE_DATA = {
  "global": {
    "brandName": "Trunklii",
    "copyright": "© 2026 Trunklii. All rights reserved."
  },
  "studios": {
    "et": {
      "key": "et",
      "simulator": {
        "enabled": false,
        "intro": "753の撮影について、いくつかお伺いします。概算のお見積りをご案内します。",
        "questions": [
          {
            "id": "q1",
            "label": "カット数をお選びください",
            "type": "single",
            "options": [
              {
                "id": "c50",
                "label": "Family plan（50カット）"
              },
              {
                "id": "c20",
                "label": "One plan（20カット）"
              }
            ],
            "showIf": []
          },
          {
            "id": "q2",
            "label": "着物レンタルを利用しますか",
            "note": "スタジオの一点物の着物からお選びいただけます。\n持ち込みも可能です（**追加料金なし**）。",
            "type": "single",
            "options": [
              {
                "id": "y",
                "label": "はい"
              },
              {
                "id": "n",
                "label": "いいえ（お持ち込み）"
              }
            ],
            "showIf": []
          },
          {
            "id": "q3",
            "label": "着付けの追加人数（ご本人以外）",
            "type": "number",
            "unit": "人",
            "min": 0,
            "max": 6,
            "showIf": [
              {
                "q": "q2",
                "op": "eq",
                "val": "y"
              }
            ]
          },
          {
            "id": "q4",
            "label": "出張撮影（神社）をご希望ですか",
            "type": "single",
            "options": [
              {
                "id": "y",
                "label": "はい"
              },
              {
                "id": "n",
                "label": "いいえ"
              }
            ],
            "showIf": []
          },
          {
            "id": "q5",
            "label": "兄弟同時撮影の人数",
            "type": "number",
            "unit": "人",
            "min": 0,
            "max": 5,
            "showIf": []
          },
          {
            "id": "q6",
            "label": "アルバムを付けますか",
            "type": "single",
            "options": [
              {
                "id": "y",
                "label": "はい"
              },
              {
                "id": "n",
                "label": "いいえ"
              }
            ],
            "showIf": []
          },
          {
            "id": "q7",
            "label": "撮影時期",
            "type": "single",
            "options": [
              {
                "id": "weekday",
                "label": "平日"
              },
              {
                "id": "weekend",
                "label": "土日祝"
              },
              {
                "id": "peak",
                "label": "753ピーク（9〜11月）"
              }
            ],
            "showIf": []
          },
          {
            "id": "q8",
            "label": "データ追加の枚数",
            "type": "number",
            "unit": "枚",
            "min": 0,
            "max": 30,
            "showIf": []
          }
        ],
        "rules": [
          {
            "id": "r1",
            "label": "基本料金（50カット）",
            "effect": "base",
            "amount": 77000,
            "from": false,
            "when": [
              {
                "q": "q1",
                "op": "eq",
                "val": "c50"
              }
            ]
          },
          {
            "id": "r2",
            "label": "基本料金（20カット）",
            "effect": "base",
            "amount": 55000,
            "from": false,
            "when": [
              {
                "q": "q1",
                "op": "eq",
                "val": "c20"
              }
            ]
          },
          {
            "id": "r3",
            "label": "着付け追加",
            "effect": "perUnit",
            "amount": 5500,
            "per": "q3",
            "from": true,
            "when": []
          },
          {
            "id": "r4",
            "label": "出張撮影（神社）",
            "effect": "add",
            "amount": 22000,
            "from": true,
            "when": [
              {
                "q": "q4",
                "op": "eq",
                "val": "y"
              }
            ]
          },
          {
            "id": "r5",
            "label": "兄弟同時撮影",
            "effect": "perUnit",
            "amount": 11000,
            "per": "q5",
            "from": true,
            "when": []
          },
          {
            "id": "r6",
            "label": "アルバム",
            "effect": "add",
            "amount": 22000,
            "from": true,
            "when": [
              {
                "q": "q6",
                "op": "eq",
                "val": "y"
              }
            ]
          },
          {
            "id": "r7",
            "label": "データ追加",
            "effect": "perUnit",
            "amount": 1100,
            "per": "q8",
            "from": false,
            "when": []
          },
          {
            "id": "r8",
            "label": "セット割（出張＋アルバム）",
            "effect": "discount",
            "amount": 5000,
            "from": false,
            "when": [
              {
                "q": "q4",
                "op": "eq",
                "val": "y"
              },
              {
                "q": "q6",
                "op": "eq",
                "val": "y"
              }
            ]
          },
          {
            "id": "r9",
            "label": "土日祝",
            "effect": "add",
            "amount": 5000,
            "from": false,
            "when": [
              {
                "q": "q7",
                "op": "eq",
                "val": "weekend"
              }
            ]
          },
          {
            "id": "r10",
            "label": "753ピーク",
            "effect": "add",
            "amount": 10000,
            "from": false,
            "when": [
              {
                "q": "q7",
                "op": "eq",
                "val": "peak"
              }
            ]
          }
        ]
      },
      "name": "Studio et.",
      "shortName": "et.",
      "tagline": "I wish you have a healthy life filled with happiness",
      "description": "子どもたちの輝く瞬間を、花とともに。\nスタジオエトでは、753・お宮参り・バースデーなど\n大切な記念日を美しい写真に残します。",
      "accentColor": "#b8935a",
      "address": "〒501-6253 岐阜県羽島市小熊町島新道76-9 2階",
      "tel": "050-1751-2601",
      "hours": "受付 9:00–17:00 ／ 撮影 9:00–18:00（水・木曜定休）",
      "instagram": "https://www.instagram.com/studio_et._/",
      "instagramHandle": "@studio_et._",
      "mapUrl": "https://goo.gl/maps/ZVSCkidKRbLqAvU19",
      "bookingUrl": "https://studio-et.stores.jp/reserve/hashima/733693",
      "bookingLabel": "予約する",
      "comingSoon": false,
      "heroImages": [
        {
          "file": "studio-et-hashima-hero-pc-01.jpg",
          "alt": "Studio et. hero（PC） 2",
          "logoPos": "tl"
        },
        {
          "file": "studio-et-hashima-hero-pc-02.jpg",
          "alt": "Studio et. hero（PC） 3",
          "logoPos": "cl"
        },
        {
          "file": "studio-et-hashima-hero-pc-03.jpg",
          "alt": "Studio et. hero（PC） 4",
          "logoPos": "cl"
        },
        {
          "file": "studio-et-hashima-hero-pc-04.jpg",
          "alt": "Studio et. hero（PC） 5",
          "logoPos": "tl"
        },
        {
          "file": "studio-et-hashima-hero-pc-05.jpg",
          "alt": "Studio et. hero（PC） 6",
          "logoPos": "cr"
        },
        {
          "file": "studio-et-hashima-hero-pc-06.jpg",
          "alt": "Studio et. hero（PC） 7",
          "logoPos": "bl"
        },
        {
          "file": "studio-et-hashima-hero-pc-07.jpg",
          "alt": "Studio et. hero（PC） 1",
          "logoPos": "tc"
        }
      ],
      "heroImagesSp": [
        {
          "file": "studio-et-hashima-hero-sp-01.jpg",
          "alt": "Studio et. hero（スマホ） 2",
          "logoPos": "tc"
        },
        {
          "file": "studio-et-hashima-hero-sp-02.jpg",
          "alt": "Studio et. hero（スマホ） 3",
          "logoPos": "tc"
        },
        {
          "file": "studio-et-hashima-hero-sp-03.jpg",
          "alt": "Studio et. hero（スマホ） 4",
          "logoPos": "c"
        },
        {
          "file": "studio-et-hashima-hero-sp-04.jpg",
          "alt": "Studio et. hero（スマホ） 5",
          "logoPos": "tc"
        },
        {
          "file": "studio-et-hashima-hero-sp-05.jpg",
          "alt": "Studio et. hero（スマホ） 6",
          "logoPos": "tc"
        },
        {
          "file": "studio-et-hashima-hero-sp-06.jpg",
          "alt": "Studio et. hero（スマホ） 7",
          "logoPos": "c"
        },
        {
          "file": "studio-et-hashima-hero-sp-07.jpg",
          "alt": "Studio et. hero（スマホ） 8",
          "logoPos": "tc"
        },
        {
          "file": "studio-et-hashima-hero-sp-08.jpg",
          "alt": "Studio et. hero（スマホ） 9",
          "logoPos": "c"
        },
        {
          "file": "studio-et-hashima-hero-sp-09.jpg",
          "alt": "Studio et. hero（スマホ） 10",
          "logoPos": "tc"
        },
        {
          "file": "studio-et-hashima-hero-sp-10.jpg",
          "alt": "Studio et. hero（スマホ） 11",
          "logoPos": "c"
        },
        {
          "file": "studio-et-hashima-hero-sp-11.jpg",
          "alt": "Studio et. hero（スマホ） 1",
          "logoPos": "tc"
        }
      ],
      "about": {
        "image": "about-studio-et-hashima.jpg",
        "heading": "About Studio et.",
        "body": "子どもたちの輝く瞬間を、花とともに。\nスタジオエトでは、753・お宮参り・バースデーなど\n大切な記念日を美しい写真に残します。\n\n衣装・ヘアメイクから撮影まで、すべてスタジオでご用意しております。\n生花を使用したヘアアレンジや空間装飾で、トータルコーディネートをご提供します。"
      },
      "gallery": [
        {
          "no": "0828",
          "file": "g/birthday-studio-et-hashima-37.jpg",
          "caption": "バースデー",
          "date": "2026.11.18",
          "ar": 0.6667,
          "tags": [
            "birthday"
          ]
        },
        {
          "no": "0826",
          "file": "g/shichigosan-boy-studio-et-hashima-43.jpg",
          "caption": "753",
          "date": "2026.11.01",
          "ar": 1.2523,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0827",
          "file": "g/shichigosan-boy-studio-et-hashima-44.jpg",
          "caption": "753",
          "date": "2026.11.01",
          "ar": 1.2523,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0825",
          "file": "g/shichigosan-girl-studio-et-hashima-96.jpg",
          "caption": "753",
          "date": "2026.10.25",
          "ar": 1.25,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0823",
          "file": "g/shichigosan-girl-studio-et-hashima-94.jpg",
          "caption": "753",
          "date": "2026.10.06",
          "ar": 1.25,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0824",
          "file": "g/shichigosan-girl-studio-et-hashima-95.jpg",
          "caption": "753",
          "date": "2026.10.06",
          "ar": 1.25,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0821",
          "file": "g/shichigosan-boy-studio-et-hashima-41.jpg",
          "caption": "753",
          "date": "2026.09.27",
          "ar": 1.25,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0822",
          "file": "g/shichigosan-boy-studio-et-hashima-42.jpg",
          "caption": "753",
          "date": "2026.09.27",
          "ar": 1.2491,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0818",
          "file": "g/shichigosan-girl-studio-et-hashima-91.jpg",
          "caption": "753",
          "date": "2026.09.24",
          "ar": 1.25,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0819",
          "file": "g/shichigosan-girl-studio-et-hashima-92.jpg",
          "caption": "753",
          "date": "2026.09.24",
          "ar": 1.2491,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0820",
          "file": "g/shichigosan-girl-studio-et-hashima-93.jpg",
          "caption": "753",
          "date": "2026.09.24",
          "ar": 1.2491,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0815",
          "file": "g/shichigosan-boy-studio-et-hashima-38.jpg",
          "caption": "753",
          "date": "2026.09.22",
          "ar": 1.25,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0816",
          "file": "g/shichigosan-boy-studio-et-hashima-39.jpg",
          "caption": "753",
          "date": "2026.09.22",
          "ar": 1.2491,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0817",
          "file": "g/shichigosan-boy-studio-et-hashima-40.jpg",
          "caption": "753",
          "date": "2026.09.22",
          "ar": 1.2491,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0812",
          "file": "g/shichigosan-girl-family-studio-et-hashima-01.jpg",
          "caption": "753",
          "date": "2026.07.27",
          "ar": 0.6667,
          "tags": [
            "family",
            "753",
            "753girl"
          ]
        },
        {
          "no": "0807",
          "file": "g/shichigosan-girl-studio-et-hashima-01.jpg",
          "caption": "753",
          "date": "2026.07.22",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0805",
          "file": "g/half-birthday-studio-et-hashima-01.jpg",
          "caption": "1/2バースデー",
          "date": "2026.07.21",
          "ar": 1.2491,
          "tags": [
            "halfbd",
            "birthday"
          ]
        },
        {
          "no": "0806",
          "file": "g/half-birthday-studio-et-hashima-02.jpg",
          "caption": "1/2バースデー",
          "date": "2026.07.21",
          "ar": 1.2491,
          "tags": [
            "halfbd",
            "birthday"
          ]
        },
        {
          "no": "0801",
          "file": "g/shichigosan-girl-studio-et-hashima-02.jpg",
          "caption": "753",
          "date": "2026.07.07",
          "ar": 1.25,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0798",
          "file": "g/shichigosan-girl-family-studio-et-hashima-02.jpg",
          "caption": "753",
          "date": "2026.07.05",
          "ar": 0.6667,
          "tags": [
            "753",
            "family",
            "753girl"
          ]
        },
        {
          "no": "0799",
          "file": "g/shichigosan-girl-family-studio-et-hashima-03.jpg",
          "caption": "753",
          "date": "2026.07.05",
          "ar": 0.6667,
          "tags": [
            "753",
            "family",
            "753girl"
          ]
        },
        {
          "no": "0794",
          "file": "g/shichigosan-girl-boy-family-studio-et-hashima-01.jpg",
          "caption": "753",
          "date": "2026.06.29",
          "ar": 1.25,
          "tags": [
            "753",
            "family",
            "753boy",
            "753girl"
          ]
        },
        {
          "no": "0795",
          "file": "g/shichigosan-girl-boy-family-studio-et-hashima-02.jpg",
          "caption": "753",
          "date": "2026.06.29",
          "ar": 1.2491,
          "tags": [
            "753",
            "family",
            "753boy",
            "753girl"
          ]
        },
        {
          "no": "0796",
          "file": "g/shichigosan-girl-boy-family-studio-et-hashima-03.jpg",
          "caption": "753",
          "date": "2026.06.29",
          "ar": 1.2491,
          "tags": [
            "753",
            "family",
            "753boy",
            "753girl"
          ]
        },
        {
          "no": "0790",
          "file": "g/shichigosan-girl-studio-et-hashima-03.jpg",
          "caption": "753",
          "date": "2026.06.27",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0792",
          "file": "g/shichigosan-girl-studio-et-hashima-04.jpg",
          "caption": "753",
          "date": "2026.06.27",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0787",
          "file": "g/shichigosan-girl-studio-et-hashima-05.jpg",
          "caption": "753",
          "date": "2026.06.21",
          "ar": 1.25,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0784",
          "file": "g/shichigosan-girl-studio-et-hashima-06.jpg",
          "caption": "753",
          "date": "2026.06.20",
          "ar": 1.25,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0781",
          "file": "g/shichigosan-boy-studio-et-hashima-01.jpg",
          "caption": "753",
          "date": "2026.06.13",
          "ar": 1.25,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0782",
          "file": "g/shichigosan-boy-studio-et-hashima-02.jpg",
          "caption": "753",
          "date": "2026.06.13",
          "ar": 1.2491,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0779",
          "file": "g/maternity-family-studio-et-hashima-01.jpg",
          "caption": "マタニティ",
          "date": "2026.06.10",
          "ar": 0.6667,
          "tags": [
            "maternity",
            "family"
          ]
        },
        {
          "no": "0778",
          "file": "g/shichigosan-girl-boy-family-studio-et-hashima-04.jpg",
          "caption": "753",
          "date": "2026.06.07",
          "ar": 1.2504,
          "tags": [
            "753",
            "family",
            "753boy",
            "753girl"
          ]
        },
        {
          "no": "0776",
          "file": "g/school-entrance-family-studio-et-hashima-01.jpg",
          "caption": "バースデー",
          "date": "2026.06.01",
          "ar": 1.25,
          "tags": [
            "family",
            "birthday",
            "school"
          ]
        },
        {
          "no": "0772",
          "file": "g/half-birthday-studio-et-hashima-03.jpg",
          "caption": "1/2バースデー",
          "date": "2026.05.27",
          "ar": 1.25,
          "tags": [
            "halfbd",
            "birthday"
          ]
        },
        {
          "no": "0767",
          "file": "g/shichigosan-girl-studio-et-hashima-07.jpg",
          "caption": "753",
          "date": "2026.05.22",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0769",
          "file": "g/shichigosan-girl-studio-et-hashima-08.jpg",
          "caption": "753",
          "date": "2026.05.22",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0761",
          "file": "g/birthday-studio-et-hashima-01.jpg",
          "caption": "バースデー",
          "date": "2026.05.19",
          "ar": 1.25,
          "tags": [
            "birthday",
            "event"
          ]
        },
        {
          "no": "0762",
          "file": "g/birthday-studio-et-hashima-02.jpg",
          "caption": "バースデー",
          "date": "2026.05.19",
          "ar": 1.2491,
          "tags": [
            "birthday",
            "event"
          ]
        },
        {
          "no": "0758",
          "file": "g/shichigosan-boy-studio-et-hashima-03.jpg",
          "caption": "753",
          "date": "2026.05.18",
          "ar": 0.6667,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0760",
          "file": "g/shichigosan-boy-studio-et-hashima-04.jpg",
          "caption": "753",
          "date": "2026.05.18",
          "ar": 0.6667,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0755",
          "file": "g/half-birthday-studio-et-hashima-04.jpg",
          "caption": "1/2バースデー",
          "date": "2026.05.08",
          "ar": 0.6667,
          "tags": [
            "halfbd",
            "birthday"
          ]
        },
        {
          "no": "0756",
          "file": "g/half-birthday-studio-et-hashima-05.jpg",
          "caption": "1/2バースデー",
          "date": "2026.05.08",
          "ar": 0.6667,
          "tags": [
            "halfbd",
            "birthday"
          ]
        },
        {
          "no": "0752",
          "file": "g/shichigosan-girl-studio-et-hashima-09.jpg",
          "caption": "753",
          "date": "2026.05.04",
          "ar": 1.25,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0753",
          "file": "g/shichigosan-girl-studio-et-hashima-10.jpg",
          "caption": "753",
          "date": "2026.05.04",
          "ar": 1.2491,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0749",
          "file": "g/birthday-studio-et-hashima-03.jpg",
          "caption": "バースデー",
          "date": "2026.04.30",
          "ar": 0.6667,
          "tags": [
            "birthday",
            "event"
          ]
        },
        {
          "no": "0750",
          "file": "g/birthday-studio-et-hashima-04.jpg",
          "caption": "バースデー",
          "date": "2026.04.30",
          "ar": 0.6667,
          "tags": [
            "birthday",
            "event"
          ]
        },
        {
          "no": "0743",
          "file": "g/shichigosan-girl-studio-et-hashima-11.jpg",
          "caption": "753",
          "date": "2026.04.23",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0744",
          "file": "g/shichigosan-girl-studio-et-hashima-12.jpg",
          "caption": "753",
          "date": "2026.04.23",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0738",
          "file": "g/shichigosan-girl-studio-et-hashima-13.jpg",
          "caption": "753",
          "date": "2026.04.14",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0733",
          "file": "g/shichigosan-girl-studio-et-hashima-14.jpg",
          "caption": "753",
          "date": "2026.04.09",
          "ar": 1.25,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0729",
          "file": "g/photo-studio-et-hashima-01.jpg",
          "caption": "Photo",
          "date": "2026.04.07",
          "ar": 1.25,
          "tags": [
            "other"
          ]
        },
        {
          "no": "0731",
          "file": "g/birthday-studio-et-hashima-05.jpg",
          "caption": "バースデー",
          "date": "2026.04.07",
          "ar": 1.2491,
          "tags": [
            "birthday"
          ]
        },
        {
          "no": "0727",
          "file": "g/shichigosan-girl-studio-et-hashima-15.jpg",
          "caption": "753",
          "date": "2026.04.02",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0722",
          "file": "g/shichigosan-girl-studio-et-hashima-16.jpg",
          "caption": "753",
          "date": "2026.03.30",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0723",
          "file": "g/shichigosan-girl-studio-et-hashima-17.jpg",
          "caption": "753",
          "date": "2026.03.30",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0717",
          "file": "g/half-birthday-studio-et-hashima-06.jpg",
          "caption": "1/2バースデー",
          "date": "2026.03.21",
          "ar": 0.6667,
          "tags": [
            "birthday",
            "halfbd"
          ]
        },
        {
          "no": "0718",
          "file": "g/half-birthday-studio-et-hashima-07.jpg",
          "caption": "1/2バースデー",
          "date": "2026.03.21",
          "ar": 0.6667,
          "tags": [
            "birthday",
            "halfbd"
          ]
        },
        {
          "no": "0719",
          "file": "g/half-birthday-studio-et-hashima-08.jpg",
          "caption": "1/2バースデー",
          "date": "2026.03.21",
          "ar": 0.6667,
          "tags": [
            "birthday",
            "halfbd"
          ]
        },
        {
          "no": "0714",
          "file": "g/birthday-family-studio-et-hashima-01.jpg",
          "caption": "バースデー",
          "date": "2026.03.19",
          "ar": 1.25,
          "tags": [
            "birthday",
            "family"
          ]
        },
        {
          "no": "0715",
          "file": "g/birthday-family-studio-et-hashima-02.jpg",
          "caption": "バースデー",
          "date": "2026.03.19",
          "ar": 1.25,
          "tags": [
            "birthday",
            "family"
          ]
        },
        {
          "no": "0711",
          "file": "g/shichigosan-boy-studio-et-hashima-05.jpg",
          "caption": "753",
          "date": "2026.03.17",
          "ar": 1.2491,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0712",
          "file": "g/shichigosan-girl-boy-family-studio-et-hashima-05.jpg",
          "caption": "753",
          "date": "2026.03.17",
          "ar": 1.25,
          "tags": [
            "753",
            "753boy",
            "753girl",
            "family"
          ]
        },
        {
          "no": "0708",
          "file": "g/school-entrance-studio-et-hashima-01.jpg",
          "caption": "入園・入学",
          "date": "2026.03.15",
          "ar": 0.6681,
          "tags": [
            "school"
          ]
        },
        {
          "no": "0709",
          "file": "g/school-entrance-studio-et-hashima-02.jpg",
          "caption": "入園・入学",
          "date": "2026.03.15",
          "ar": 0.6681,
          "tags": [
            "school"
          ]
        },
        {
          "no": "0706",
          "file": "g/shichigosan-girl-studio-et-hashima-18.jpg",
          "caption": "753",
          "date": "2026.03.13",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0700",
          "file": "g/half-coming-of-age-studio-et-hashima-01.jpg",
          "caption": "1/2成人式",
          "date": "2026.03.12",
          "ar": 1.2491,
          "tags": [
            "halfseijin"
          ]
        },
        {
          "no": "0701",
          "file": "g/half-coming-of-age-studio-et-hashima-02.jpg",
          "caption": "1/2成人式",
          "date": "2026.03.12",
          "ar": 1.2491,
          "tags": [
            "halfseijin"
          ]
        },
        {
          "no": "0702",
          "file": "g/half-coming-of-age-studio-et-hashima-03.jpg",
          "caption": "1/2成人式",
          "date": "2026.03.12",
          "ar": 1.25,
          "tags": [
            "halfseijin"
          ]
        },
        {
          "no": "0697",
          "file": "g/half-birthday-studio-et-hashima-09.jpg",
          "caption": "1/2バースデー",
          "date": "2026.03.10",
          "ar": 1.2491,
          "tags": [
            "halfbd",
            "birthday"
          ]
        },
        {
          "no": "0698",
          "file": "g/half-birthday-studio-et-hashima-10.jpg",
          "caption": "1/2バースデー",
          "date": "2026.03.10",
          "ar": 1.25,
          "tags": [
            "halfbd",
            "birthday"
          ]
        },
        {
          "no": "0693",
          "file": "g/maternity-family-studio-et-hashima-02.jpg",
          "caption": "マタニティ",
          "date": "2026.03.03",
          "ar": 1.2491,
          "tags": [
            "maternity",
            "family"
          ]
        },
        {
          "no": "0694",
          "file": "g/maternity-family-studio-et-hashima-03.jpg",
          "caption": "マタニティ",
          "date": "2026.03.03",
          "ar": 1.25,
          "tags": [
            "maternity",
            "family"
          ]
        },
        {
          "no": "0690",
          "file": "g/shichigosan-girl-studio-et-hashima-19.jpg",
          "caption": "753",
          "date": "2026.03.02",
          "ar": 1.2491,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0685",
          "file": "g/shichigosan-girl-studio-et-hashima-20.jpg",
          "caption": "753",
          "date": "2026.03.01",
          "ar": 1.2491,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0686",
          "file": "g/shichigosan-girl-studio-et-hashima-21.jpg",
          "caption": "753",
          "date": "2026.03.01",
          "ar": 1.2491,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0680",
          "file": "g/half-birthday-studio-et-hashima-11.jpg",
          "caption": "1/2バースデー",
          "date": "2026.02.24",
          "ar": 0.6667,
          "tags": [
            "halfbd",
            "birthday"
          ]
        },
        {
          "no": "0681",
          "file": "g/half-birthday-studio-et-hashima-12.jpg",
          "caption": "1/2バースデー",
          "date": "2026.02.24",
          "ar": 0.6667,
          "tags": [
            "halfbd",
            "birthday"
          ]
        },
        {
          "no": "0677",
          "file": "g/maternity-family-studio-et-hashima-04.jpg",
          "caption": "マタニティ",
          "date": "2026.02.12",
          "ar": 1.2491,
          "tags": [
            "maternity",
            "family"
          ]
        },
        {
          "no": "0678",
          "file": "g/maternity-family-studio-et-hashima-05.jpg",
          "caption": "マタニティ",
          "date": "2026.02.12",
          "ar": 1.25,
          "tags": [
            "maternity",
            "family"
          ]
        },
        {
          "no": "0673",
          "file": "g/birthday-family-studio-et-hashima-03.jpg",
          "caption": "バースデー",
          "date": "2026.02.05",
          "ar": 1.25,
          "tags": [
            "birthday",
            "family"
          ]
        },
        {
          "no": "0674",
          "file": "g/birthday-family-studio-et-hashima-04.jpg",
          "caption": "バースデー",
          "date": "2026.02.05",
          "ar": 1.2491,
          "tags": [
            "birthday",
            "family"
          ]
        },
        {
          "no": "0671",
          "file": "g/birthday-studio-et-hashima-06.jpg",
          "caption": "バースデー",
          "date": "2026.02.01",
          "ar": 0.6667,
          "tags": [
            "birthday"
          ]
        },
        {
          "no": "0668",
          "file": "g/shichigosan-girl-family-studio-et-hashima-04.jpg",
          "caption": "753",
          "date": "2026.01.31",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl",
            "family",
            "753girl"
          ]
        },
        {
          "no": "0665",
          "file": "g/shichigosan-girl-family-studio-et-hashima-05.jpg",
          "caption": "753",
          "date": "2026.01.30",
          "ar": 0.6681,
          "tags": [
            "753",
            "753girl",
            "family",
            "753girl"
          ]
        },
        {
          "no": "0666",
          "file": "g/shichigosan-girl-family-studio-et-hashima-06.jpg",
          "caption": "753",
          "date": "2026.01.30",
          "ar": 0.6681,
          "tags": [
            "753",
            "753girl",
            "family",
            "753girl"
          ]
        },
        {
          "no": "0662",
          "file": "g/maternity-studio-et-hashima-01.jpg",
          "caption": "マタニティ",
          "date": "2026.01.29",
          "ar": 1.25,
          "tags": [
            "maternity"
          ]
        },
        {
          "no": "0663",
          "file": "g/maternity-family-studio-et-hashima-06.jpg",
          "caption": "マタニティ",
          "date": "2026.01.29",
          "ar": 1.2491,
          "tags": [
            "maternity",
            "family"
          ]
        },
        {
          "no": "0659",
          "file": "g/shichigosan-girl-studio-et-hashima-22.jpg",
          "caption": "753",
          "date": "2026.01.28",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0657",
          "file": "g/shichigosan-girl-studio-et-hashima-23.jpg",
          "caption": "753",
          "date": "2026.01.26",
          "ar": 1.2491,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0658",
          "file": "g/shichigosan-girl-studio-et-hashima-24.jpg",
          "caption": "753",
          "date": "2026.01.26",
          "ar": 1.25,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0649",
          "file": "g/shichigosan-girl-studio-et-hashima-25.jpg",
          "caption": "753",
          "date": "2026.01.05",
          "ar": 1.25,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0650",
          "file": "g/shichigosan-girl-studio-et-hashima-26.jpg",
          "caption": "753",
          "date": "2026.01.05",
          "ar": 1.2491,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0645",
          "file": "g/shichigosan-girl-studio-et-hashima-27.jpg",
          "caption": "753",
          "date": "2026.01.02",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0646",
          "file": "g/shichigosan-girl-studio-et-hashima-28.jpg",
          "caption": "753",
          "date": "2026.01.02",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0642",
          "file": "g/half-birthday-studio-et-hashima-13.jpg",
          "caption": "1/2バースデー",
          "date": "2025.12.23",
          "ar": 1.2491,
          "tags": [
            "birthday",
            "halfbd"
          ]
        },
        {
          "no": "0643",
          "file": "g/half-birthday-studio-et-hashima-14.jpg",
          "caption": "1/2バースデー",
          "date": "2025.12.23",
          "ar": 1.2491,
          "tags": [
            "birthday",
            "halfbd"
          ]
        },
        {
          "no": "0638",
          "file": "g/shichigosan-girl-studio-et-hashima-29.jpg",
          "caption": "753",
          "date": "2025.12.13",
          "ar": 1.2491,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0639",
          "file": "g/shichigosan-girl-studio-et-hashima-30.jpg",
          "caption": "753",
          "date": "2025.12.13",
          "ar": 1.25,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0634",
          "file": "g/birthday-family-studio-et-hashima-05.jpg",
          "caption": "バースデー",
          "date": "2025.12.05",
          "ar": 0.6667,
          "tags": [
            "birthday",
            "family"
          ]
        },
        {
          "no": "0635",
          "file": "g/birthday-family-studio-et-hashima-06.jpg",
          "caption": "バースデー",
          "date": "2025.12.05",
          "ar": 0.6667,
          "tags": [
            "birthday",
            "family"
          ]
        },
        {
          "no": "0632",
          "file": "g/shichigosan-girl-studio-et-hashima-31.jpg",
          "caption": "753",
          "date": "2025.12.01",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0628",
          "file": "g/shichigosan-girl-studio-et-hashima-32.jpg",
          "caption": "753",
          "date": "2025.11.29",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0629",
          "file": "g/shichigosan-girl-studio-et-hashima-33.jpg",
          "caption": "753",
          "date": "2025.11.29",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0625",
          "file": "g/maternity-studio-et-hashima-02.jpg",
          "caption": "マタニティ",
          "date": "2025.11.28",
          "ar": 1.25,
          "tags": [
            "maternity"
          ]
        },
        {
          "no": "0626",
          "file": "g/maternity-family-studio-et-hashima-07.jpg",
          "caption": "マタニティ",
          "date": "2025.11.28",
          "ar": 1.2491,
          "tags": [
            "maternity",
            "family"
          ]
        },
        {
          "no": "0624",
          "file": "g/maternity-family-studio-et-hashima-08.jpg",
          "caption": "マタニティ",
          "date": "2025.11.24",
          "ar": 1.2491,
          "tags": [
            "maternity",
            "family"
          ]
        },
        {
          "no": "0623",
          "file": "g/half-birthday-family-studio-et-hashima-01.jpg",
          "caption": "1/2バースデー",
          "date": "2025.11.23",
          "ar": 1.2491,
          "tags": [
            "birthday",
            "halfbd",
            "family"
          ]
        },
        {
          "no": "0622",
          "file": "g/half-birthday-studio-et-hashima-15.jpg",
          "caption": "1/2バースデー",
          "date": "2025.11.21",
          "ar": 1.2491,
          "tags": [
            "birthday",
            "halfbd"
          ]
        },
        {
          "no": "0618",
          "file": "g/omiyamairi-newborn-studio-et-hashima-01.jpg",
          "caption": "お宮参り",
          "date": "2025.11.15",
          "ar": 0.6667,
          "tags": [
            "100days",
            "omiyamairi"
          ]
        },
        {
          "no": "0619",
          "file": "g/omiyamairi-newborn-studio-et-hashima-02.jpg",
          "caption": "お宮参り",
          "date": "2025.11.15",
          "ar": 0.6667,
          "tags": [
            "100days",
            "omiyamairi"
          ]
        },
        {
          "no": "0620",
          "file": "g/omiyamairi-newborn-studio-et-hashima-03.jpg",
          "caption": "お宮参り",
          "date": "2025.11.15",
          "ar": 0.6667,
          "tags": [
            "100days",
            "omiyamairi"
          ]
        },
        {
          "no": "0614",
          "file": "g/half-birthday-family-studio-et-hashima-02.jpg",
          "caption": "1/2バースデー",
          "date": "2025.11.14",
          "ar": 0.6667,
          "tags": [
            "family",
            "birthday",
            "halfbd"
          ]
        },
        {
          "no": "0615",
          "file": "g/half-birthday-family-studio-et-hashima-03.jpg",
          "caption": "1/2バースデー",
          "date": "2025.11.14",
          "ar": 0.6667,
          "tags": [
            "family",
            "birthday",
            "halfbd"
          ]
        },
        {
          "no": "0616",
          "file": "g/half-birthday-family-studio-et-hashima-04.jpg",
          "caption": "1/2バースデー",
          "date": "2025.11.14",
          "ar": 0.6667,
          "tags": [
            "family",
            "birthday",
            "halfbd"
          ]
        },
        {
          "no": "0611",
          "file": "g/shichigosan-girl-studio-et-hashima-34.jpg",
          "caption": "753",
          "date": "2025.11.10",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0608",
          "file": "g/shichigosan-girl-family-studio-et-hashima-07.jpg",
          "caption": "753",
          "date": "2025.11.02",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl",
            "family"
          ]
        },
        {
          "no": "0609",
          "file": "g/shichigosan-girl-family-studio-et-hashima-08.jpg",
          "caption": "753",
          "date": "2025.11.02",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl",
            "family"
          ]
        },
        {
          "no": "0604",
          "file": "g/shichigosan-girl-studio-et-hashima-35.jpg",
          "caption": "753",
          "date": "2025.11.01",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0601",
          "file": "g/birthday-studio-et-hashima-07.jpg",
          "caption": "バースデー",
          "date": "2025.10.31",
          "ar": 0.6667,
          "tags": [
            "birthday"
          ]
        },
        {
          "no": "0602",
          "file": "g/birthday-studio-et-hashima-08.jpg",
          "caption": "バースデー",
          "date": "2025.10.31",
          "ar": 0.6667,
          "tags": [
            "birthday"
          ]
        },
        {
          "no": "0598",
          "file": "g/shichigosan-girl-studio-et-hashima-36.jpg",
          "caption": "753",
          "date": "2025.10.28",
          "ar": 1.25,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0594",
          "file": "g/shichigosan-boy-studio-et-hashima-06.jpg",
          "caption": "753",
          "date": "2025.10.23",
          "ar": 1.25,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0595",
          "file": "g/shichigosan-boy-studio-et-hashima-07.jpg",
          "caption": "753",
          "date": "2025.10.23",
          "ar": 1.2491,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0593",
          "file": "g/half-birthday-studio-et-hashima-16.jpg",
          "caption": "1/2バースデー",
          "date": "2025.10.19",
          "ar": 0.6667,
          "tags": [
            "birthday",
            "halfbd"
          ]
        },
        {
          "no": "0591",
          "file": "g/birthday-studio-et-hashima-09.jpg",
          "caption": "バースデー",
          "date": "2025.10.18",
          "ar": 0.6667,
          "tags": [
            "birthday"
          ]
        },
        {
          "no": "0587",
          "file": "g/shichigosan-girl-studio-et-hashima-37.jpg",
          "caption": "753",
          "date": "2025.10.01",
          "ar": 1.2491,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0584",
          "file": "g/shichigosan-girl-studio-et-hashima-38.jpg",
          "caption": "753",
          "date": "2025.09.25",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0579",
          "file": "g/shichigosan-girl-studio-et-hashima-39.jpg",
          "caption": "753",
          "date": "2025.09.24",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0578",
          "file": "g/half-coming-of-age-girl-family-studio-et-hashima-01.jpg",
          "caption": "1/2成人式",
          "date": "2025.09.21",
          "ar": 0.6667,
          "tags": [
            "753",
            "halfseijin",
            "753girl",
            "family"
          ]
        },
        {
          "no": "0574",
          "file": "g/shichigosan-girl-studio-et-hashima-40.jpg",
          "caption": "753",
          "date": "2025.09.18",
          "ar": 1.25,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0575",
          "file": "g/shichigosan-girl-studio-et-hashima-41.jpg",
          "caption": "753",
          "date": "2025.09.18",
          "ar": 1.2491,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0571",
          "file": "g/shichigosan-girl-studio-et-hashima-42.jpg",
          "caption": "753",
          "date": "2025.09.10",
          "ar": 1.2491,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0572",
          "file": "g/shichigosan-girl-studio-et-hashima-43.jpg",
          "caption": "753",
          "date": "2025.09.10",
          "ar": 1.2491,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0564",
          "file": "g/school-entrance-studio-et-hashima-03.jpg",
          "caption": "バースデー",
          "date": "2025.09.06",
          "ar": 1.2491,
          "tags": [
            "birthday",
            "school"
          ]
        },
        {
          "no": "0565",
          "file": "g/school-entrance-studio-et-hashima-04.jpg",
          "caption": "バースデー",
          "date": "2025.09.06",
          "ar": 1.25,
          "tags": [
            "school",
            "birthday"
          ]
        },
        {
          "no": "0560",
          "file": "g/birthday-studio-et-hashima-10.jpg",
          "caption": "バースデー",
          "date": "2025.08.30",
          "ar": 1.2491,
          "tags": [
            "birthday"
          ]
        },
        {
          "no": "0557",
          "file": "g/shichigosan-boy-studio-et-hashima-08.jpg",
          "caption": "753",
          "date": "2025.08.28",
          "ar": 1.2491,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0558",
          "file": "g/shichigosan-boy-studio-et-hashima-09.jpg",
          "caption": "753",
          "date": "2025.08.28",
          "ar": 1.25,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0553",
          "file": "g/shichigosan-boy-studio-et-hashima-10.jpg",
          "caption": "753",
          "date": "2025.08.18",
          "ar": 0.6667,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0549",
          "file": "g/omiyamairi-newborn-studio-et-hashima-04.jpg",
          "caption": "お宮参り",
          "date": "2025.08.17",
          "ar": 0.6667,
          "tags": [
            "omiyamairi",
            "100days"
          ]
        },
        {
          "no": "0550",
          "file": "g/omiyamairi-newborn-studio-et-hashima-05.jpg",
          "caption": "お宮参り",
          "date": "2025.08.17",
          "ar": 0.6667,
          "tags": [
            "omiyamairi",
            "100days"
          ]
        },
        {
          "no": "0544",
          "file": "g/shichigosan-girl-studio-et-hashima-44.jpg",
          "caption": "753",
          "date": "2025.08.13",
          "ar": 1.2491,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0545",
          "file": "g/shichigosan-girl-studio-et-hashima-45.jpg",
          "caption": "753",
          "date": "2025.08.13",
          "ar": 1.2491,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0541",
          "file": "g/shichigosan-girl-studio-et-hashima-46.jpg",
          "caption": "753",
          "date": "2025.08.06",
          "ar": 1.2491,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0542",
          "file": "g/shichigosan-girl-studio-et-hashima-47.jpg",
          "caption": "753",
          "date": "2025.08.06",
          "ar": 1.25,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0537",
          "file": "g/shichigosan-girl-studio-et-hashima-48.jpg",
          "caption": "753",
          "date": "2025.08.04",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0533",
          "file": "g/shichigosan-girl-studio-et-hashima-49.jpg",
          "caption": "753",
          "date": "2025.07.22",
          "ar": 1.2491,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0535",
          "file": "g/shichigosan-girl-studio-et-hashima-50.jpg",
          "caption": "753",
          "date": "2025.07.22",
          "ar": 1.2491,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0521",
          "file": "g/shichigosan-girl-studio-et-hashima-51.jpg",
          "caption": "753",
          "date": "2025.07.10",
          "ar": 1.2491,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0522",
          "file": "g/shichigosan-girl-studio-et-hashima-52.jpg",
          "caption": "753",
          "date": "2025.07.10",
          "ar": 1.2491,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0519",
          "file": "g/shichigosan-girl-studio-et-hashima-53.jpg",
          "caption": "753",
          "date": "2025.07.09",
          "ar": 0.6681,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0514",
          "file": "g/shichigosan-boy-studio-et-hashima-11.jpg",
          "caption": "753",
          "date": "2025.07.08",
          "ar": 0.6667,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0515",
          "file": "g/shichigosan-boy-studio-et-hashima-12.jpg",
          "caption": "753",
          "date": "2025.07.08",
          "ar": 0.6667,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0516",
          "file": "g/shichigosan-boy-studio-et-hashima-13.jpg",
          "caption": "753",
          "date": "2025.07.08",
          "ar": 0.6667,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0513",
          "file": "g/shichigosan-girl-studio-et-hashima-54.jpg",
          "caption": "753",
          "date": "2025.06.29",
          "ar": 1.2491,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0510",
          "file": "g/shichigosan-girl-boy-family-studio-et-hashima-06.jpg",
          "caption": "753",
          "date": "2025.06.27",
          "ar": 1.25,
          "tags": [
            "753",
            "family",
            "753boy",
            "753girl"
          ]
        },
        {
          "no": "0511",
          "file": "g/shichigosan-girl-boy-family-studio-et-hashima-07.jpg",
          "caption": "753",
          "date": "2025.06.27",
          "ar": 1.2491,
          "tags": [
            "753",
            "753boy",
            "753girl",
            "family"
          ]
        },
        {
          "no": "0507",
          "file": "g/half-coming-of-age-girl-studio-et-hashima-01.jpg",
          "caption": "1/2成人式",
          "date": "2025.06.14",
          "ar": 1.2491,
          "tags": [
            "753",
            "halfseijin",
            "753girl"
          ]
        },
        {
          "no": "0508",
          "file": "g/half-coming-of-age-girl-studio-et-hashima-02.jpg",
          "caption": "1/2成人式",
          "date": "2025.06.14",
          "ar": 1.25,
          "tags": [
            "753",
            "halfseijin",
            "753girl"
          ]
        },
        {
          "no": "0506",
          "file": "g/maternity-studio-et-hashima-03.jpg",
          "caption": "マタニティ",
          "date": "2025.06.10",
          "ar": 1.2491,
          "tags": [
            "maternity"
          ]
        },
        {
          "no": "0503",
          "file": "g/half-coming-of-age-girl-family-studio-et-hashima-02.jpg",
          "caption": "1/2成人式",
          "date": "2025.06.08",
          "ar": 0.6667,
          "tags": [
            "753",
            "halfseijin",
            "753girl",
            "family"
          ]
        },
        {
          "no": "0504",
          "file": "g/half-coming-of-age-girl-family-studio-et-hashima-03.jpg",
          "caption": "1/2成人式",
          "date": "2025.06.08",
          "ar": 0.6667,
          "tags": [
            "753",
            "halfseijin",
            "753girl",
            "family"
          ]
        },
        {
          "no": "0499",
          "file": "g/shichigosan-girl-studio-et-hashima-55.jpg",
          "caption": "753",
          "date": "2025.06.04",
          "ar": 1.25,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0501",
          "file": "g/shichigosan-girl-studio-et-hashima-56.jpg",
          "caption": "753",
          "date": "2025.06.04",
          "ar": 1.2491,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0495",
          "file": "g/school-entrance-studio-et-hashima-05.jpg",
          "caption": "入園・入学",
          "date": "2025.06.01",
          "ar": 1.2491,
          "tags": [
            "school"
          ]
        },
        {
          "no": "0496",
          "file": "g/school-entrance-studio-et-hashima-06.jpg",
          "caption": "入園・入学",
          "date": "2025.06.01",
          "ar": 1.25,
          "tags": [
            "school"
          ]
        },
        {
          "no": "0492",
          "file": "g/shichigosan-boy-studio-et-hashima-14.jpg",
          "caption": "753",
          "date": "2025.05.29",
          "ar": 1.2491,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0493",
          "file": "g/shichigosan-boy-studio-et-hashima-15.jpg",
          "caption": "753",
          "date": "2025.05.29",
          "ar": 1.25,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0488",
          "file": "g/half-birthday-studio-et-hashima-17.jpg",
          "caption": "1/2バースデー",
          "date": "2025.05.27",
          "ar": 0.6667,
          "tags": [
            "birthday",
            "halfbd"
          ]
        },
        {
          "no": "0490",
          "file": "g/birthday-studio-et-hashima-11.jpg",
          "caption": "バースデー",
          "date": "2025.05.27",
          "ar": 0.6667,
          "tags": [
            "birthday"
          ]
        },
        {
          "no": "0487",
          "file": "g/birthday-family-studio-et-hashima-07.jpg",
          "caption": "バースデー",
          "date": "2025.05.26",
          "ar": 0.6667,
          "tags": [
            "family",
            "birthday"
          ]
        },
        {
          "no": "0483",
          "file": "g/shichigosan-boy-studio-et-hashima-16.jpg",
          "caption": "753",
          "date": "2025.05.24",
          "ar": 0.6667,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0484",
          "file": "g/shichigosan-boy-studio-et-hashima-17.jpg",
          "caption": "753",
          "date": "2025.05.24",
          "ar": 0.6667,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0485",
          "file": "g/shichigosan-boy-studio-et-hashima-18.jpg",
          "caption": "753",
          "date": "2025.05.24",
          "ar": 0.6667,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0480",
          "file": "g/omiyamairi-newborn-girl-family-studio-et-hashima-01.jpg",
          "caption": "お宮参り",
          "date": "2025.05.18",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl",
            "family",
            "omiyamairi",
            "100days"
          ]
        },
        {
          "no": "0481",
          "file": "g/omiyamairi-newborn-girl-family-studio-et-hashima-02.jpg",
          "caption": "お宮参り",
          "date": "2025.05.18",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl",
            "omiyamairi",
            "100days",
            "family"
          ]
        },
        {
          "no": "0478",
          "file": "g/shichigosan-girl-studio-et-hashima-57.jpg",
          "caption": "753",
          "date": "2025.05.10",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0473",
          "file": "g/half-coming-of-age-studio-et-hashima-04.jpg",
          "caption": "1/2成人式",
          "date": "2025.05.08",
          "ar": 1.25,
          "tags": [
            "halfseijin"
          ]
        },
        {
          "no": "0475",
          "file": "g/half-coming-of-age-studio-et-hashima-05.jpg",
          "caption": "1/2成人式",
          "date": "2025.05.08",
          "ar": 1.2491,
          "tags": [
            "halfseijin"
          ]
        },
        {
          "no": "0472",
          "file": "g/maternity-studio-et-hashima-04.jpg",
          "caption": "マタニティ",
          "date": "2025.05.05",
          "ar": 0.6667,
          "tags": [
            "maternity"
          ]
        },
        {
          "no": "0468",
          "file": "g/shichigosan-girl-studio-et-hashima-58.jpg",
          "caption": "753",
          "date": "2025.04.24",
          "ar": 1.25,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0469",
          "file": "g/shichigosan-girl-studio-et-hashima-59.jpg",
          "caption": "753",
          "date": "2025.04.24",
          "ar": 1.2491,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0471",
          "file": "g/shichigosan-girl-studio-et-hashima-60.jpg",
          "caption": "753",
          "date": "2025.04.24",
          "ar": 1.2491,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0465",
          "file": "g/half-birthday-studio-et-hashima-18.jpg",
          "caption": "1/2バースデー",
          "date": "2025.04.21",
          "ar": 1.2491,
          "tags": [
            "birthday",
            "halfbd"
          ]
        },
        {
          "no": "0467",
          "file": "g/half-birthday-studio-et-hashima-19.jpg",
          "caption": "1/2バースデー",
          "date": "2025.04.21",
          "ar": 1.25,
          "tags": [
            "birthday",
            "halfbd"
          ]
        },
        {
          "no": "0460",
          "file": "g/shichigosan-girl-studio-et-hashima-61.jpg",
          "caption": "753",
          "date": "2025.04.13",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0462",
          "file": "g/shichigosan-girl-studio-et-hashima-62.jpg",
          "caption": "753",
          "date": "2025.04.13",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0454",
          "file": "g/shichigosan-girl-studio-et-hashima-63.jpg",
          "caption": "753",
          "date": "2025.04.08",
          "ar": 1.2491,
          "tags": [
            "753",
            "753girl",
            "753girl"
          ]
        },
        {
          "no": "0455",
          "file": "g/shichigosan-girl-studio-et-hashima-64.jpg",
          "caption": "753",
          "date": "2025.04.08",
          "ar": 1.2491,
          "tags": [
            "753",
            "753girl",
            "753girl"
          ]
        },
        {
          "no": "0446",
          "file": "g/shichigosan-girl-studio-et-hashima-65.jpg",
          "caption": "753",
          "date": "2025.03.27",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0448",
          "file": "g/shichigosan-girl-studio-et-hashima-66.jpg",
          "caption": "753",
          "date": "2025.03.27",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0440",
          "file": "g/shichigosan-girl-family-studio-et-hashima-09.jpg",
          "caption": "753",
          "date": "2025.03.22",
          "ar": 1.2491,
          "tags": [
            "753",
            "753girl",
            "family"
          ]
        },
        {
          "no": "0441",
          "file": "g/shichigosan-girl-family-studio-et-hashima-10.jpg",
          "caption": "753",
          "date": "2025.03.22",
          "ar": 1.25,
          "tags": [
            "753",
            "753girl",
            "family"
          ]
        },
        {
          "no": "0433",
          "file": "g/half-coming-of-age-studio-et-hashima-06.jpg",
          "caption": "1/2成人式",
          "date": "2025.03.13",
          "ar": 1.2491,
          "tags": [
            "halfseijin",
            "other"
          ]
        },
        {
          "no": "0434",
          "file": "g/half-coming-of-age-studio-et-hashima-07.jpg",
          "caption": "1/2成人式",
          "date": "2025.03.13",
          "ar": 1.2491,
          "tags": [
            "halfseijin",
            "other"
          ]
        },
        {
          "no": "0435",
          "file": "g/half-coming-of-age-studio-et-hashima-08.jpg",
          "caption": "1/2成人式",
          "date": "2025.03.13",
          "ar": 1.25,
          "tags": [
            "halfseijin",
            "other"
          ]
        },
        {
          "no": "0428",
          "file": "g/shichigosan-girl-studio-et-hashima-67.jpg",
          "caption": "753",
          "date": "2025.03.09",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0424",
          "file": "g/shichigosan-boy-studio-et-hashima-19.jpg",
          "caption": "753",
          "date": "2025.03.08",
          "ar": 0.6667,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0426",
          "file": "g/shichigosan-boy-studio-et-hashima-20.jpg",
          "caption": "753",
          "date": "2025.03.08",
          "ar": 0.6667,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0420",
          "file": "g/shichigosan-boy-studio-et-hashima-21.jpg",
          "caption": "753",
          "date": "2025.03.05",
          "ar": 1.25,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0417",
          "file": "g/school-entrance-studio-et-hashima-07.jpg",
          "caption": "入園・入学",
          "date": "2025.03.04",
          "ar": 1.25,
          "tags": [
            "school"
          ]
        },
        {
          "no": "0418",
          "file": "g/school-entrance-studio-et-hashima-08.jpg",
          "caption": "入園・入学",
          "date": "2025.03.04",
          "ar": 1.2491,
          "tags": [
            "school"
          ]
        },
        {
          "no": "0414",
          "file": "g/half-coming-of-age-studio-et-hashima-09.jpg",
          "caption": "1/2成人式",
          "date": "2025.03.02",
          "ar": 1.25,
          "tags": [
            "halfseijin"
          ]
        },
        {
          "no": "0415",
          "file": "g/half-coming-of-age-studio-et-hashima-10.jpg",
          "caption": "1/2成人式",
          "date": "2025.03.02",
          "ar": 1.2491,
          "tags": [
            "halfseijin"
          ]
        },
        {
          "no": "0410",
          "file": "g/half-coming-of-age-studio-et-hashima-11.jpg",
          "caption": "1/2成人式",
          "date": "2025.03.01",
          "ar": 1.25,
          "tags": [
            "halfseijin"
          ]
        },
        {
          "no": "0412",
          "file": "g/half-coming-of-age-studio-et-hashima-12.jpg",
          "caption": "1/2成人式",
          "date": "2025.03.01",
          "ar": 1.2491,
          "tags": [
            "halfseijin"
          ]
        },
        {
          "no": "0404",
          "file": "g/school-entrance-studio-et-hashima-09.jpg",
          "caption": "入園・入学",
          "date": "2025.02.27",
          "ar": 0.6667,
          "tags": [
            "school"
          ]
        },
        {
          "no": "0405",
          "file": "g/school-entrance-studio-et-hashima-10.jpg",
          "caption": "入園・入学",
          "date": "2025.02.27",
          "ar": 0.6667,
          "tags": [
            "school"
          ]
        },
        {
          "no": "0406",
          "file": "g/school-entrance-studio-et-hashima-11.jpg",
          "caption": "入園・入学",
          "date": "2025.02.27",
          "ar": 0.6667,
          "tags": [
            "school"
          ]
        },
        {
          "no": "0402",
          "file": "g/school-entrance-studio-et-hashima-12.jpg",
          "caption": "入園・入学",
          "date": "2025.02.24",
          "ar": 1.2491,
          "tags": [
            "school"
          ]
        },
        {
          "no": "0399",
          "file": "g/shichigosan-girl-studio-et-hashima-68.jpg",
          "caption": "753",
          "date": "2025.02.23",
          "ar": 0.6681,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0392",
          "file": "g/shichigosan-girl-studio-et-hashima-69.jpg",
          "caption": "753",
          "date": "2025.02.21",
          "ar": 1.2491,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0394",
          "file": "g/shichigosan-girl-studio-et-hashima-70.jpg",
          "caption": "753",
          "date": "2025.02.21",
          "ar": 1.2491,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0389",
          "file": "g/birthday-studio-et-hashima-12.jpg",
          "caption": "バースデー",
          "date": "2025.02.17",
          "ar": 1.2491,
          "tags": [
            "birthday"
          ]
        },
        {
          "no": "0391",
          "file": "g/birthday-studio-et-hashima-13.jpg",
          "caption": "バースデー",
          "date": "2025.02.17",
          "ar": 1.25,
          "tags": [
            "birthday"
          ]
        },
        {
          "no": "0386",
          "file": "g/shichigosan-boy-studio-et-hashima-22.jpg",
          "caption": "753",
          "date": "2025.02.09",
          "ar": 1.2491,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0387",
          "file": "g/shichigosan-boy-studio-et-hashima-23.jpg",
          "caption": "753",
          "date": "2025.02.09",
          "ar": 1.25,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0375",
          "file": "g/shichigosan-girl-studio-et-hashima-71.jpg",
          "caption": "753",
          "date": "2025.02.05",
          "ar": 1.25,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0376",
          "file": "g/shichigosan-girl-studio-et-hashima-72.jpg",
          "caption": "753",
          "date": "2025.02.05",
          "ar": 1.25,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0372",
          "file": "g/shichigosan-boy-studio-et-hashima-24.jpg",
          "caption": "753",
          "date": "2025.01.31",
          "ar": 1.25,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0373",
          "file": "g/shichigosan-boy-studio-et-hashima-25.jpg",
          "caption": "753",
          "date": "2025.01.31",
          "ar": 1.2491,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0368",
          "file": "g/omiyamairi-newborn-studio-et-hashima-06.jpg",
          "caption": "お宮参り",
          "date": "2025.01.29",
          "ar": 1.2491,
          "tags": [
            "omiyamairi",
            "100days"
          ]
        },
        {
          "no": "0369",
          "file": "g/omiyamairi-newborn-studio-et-hashima-07.jpg",
          "caption": "お宮参り",
          "date": "2025.01.29",
          "ar": 1.25,
          "tags": [
            "omiyamairi",
            "100days"
          ]
        },
        {
          "no": "0367",
          "file": "g/shichigosan-girl-family-studio-et-hashima-11.jpg",
          "caption": "753",
          "date": "2025.01.24",
          "ar": 1.2491,
          "tags": [
            "753",
            "753girl",
            "family"
          ]
        },
        {
          "no": "0365",
          "file": "g/shichigosan-girl-studio-et-hashima-73.jpg",
          "caption": "753",
          "date": "2025.01.18",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0355",
          "file": "g/half-birthday-studio-et-hashima-20.jpg",
          "caption": "1/2バースデー",
          "date": "2025.01.12",
          "ar": 1.25,
          "tags": [
            "halfbd",
            "other"
          ]
        },
        {
          "no": "0356",
          "file": "g/half-birthday-studio-et-hashima-21.jpg",
          "caption": "1/2バースデー",
          "date": "2025.01.12",
          "ar": 1.2491,
          "tags": [
            "halfbd",
            "other"
          ]
        },
        {
          "no": "0350",
          "file": "g/half-birthday-studio-et-hashima-22.jpg",
          "caption": "1/2バースデー",
          "date": "2025.01.10",
          "ar": 0.6667,
          "tags": [
            "birthday",
            "halfbd"
          ]
        },
        {
          "no": "0353",
          "file": "g/half-birthday-studio-et-hashima-23.jpg",
          "caption": "1/2バースデー",
          "date": "2025.01.10",
          "ar": 0.6667,
          "tags": [
            "halfbd",
            "birthday"
          ]
        },
        {
          "no": "0345",
          "file": "g/half-coming-of-age-studio-et-hashima-13.jpg",
          "caption": "1/2成人式",
          "date": "2025.01.07",
          "ar": 0.6667,
          "tags": [
            "halfseijin"
          ]
        },
        {
          "no": "0346",
          "file": "g/half-coming-of-age-studio-et-hashima-14.jpg",
          "caption": "1/2成人式",
          "date": "2025.01.07",
          "ar": 0.6667,
          "tags": [
            "halfseijin"
          ]
        },
        {
          "no": "0348",
          "file": "g/half-coming-of-age-studio-et-hashima-15.jpg",
          "caption": "1/2成人式",
          "date": "2025.01.07",
          "ar": 0.6667,
          "tags": [
            "halfseijin"
          ]
        },
        {
          "no": "0340",
          "file": "g/shichigosan-girl-family-studio-et-hashima-12.jpg",
          "caption": "753",
          "date": "2025.01.04",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl",
            "family"
          ]
        },
        {
          "no": "0341",
          "file": "g/shichigosan-girl-family-studio-et-hashima-13.jpg",
          "caption": "753",
          "date": "2025.01.04",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl",
            "family"
          ]
        },
        {
          "no": "0342",
          "file": "g/shichigosan-girl-family-studio-et-hashima-14.jpg",
          "caption": "753",
          "date": "2025.01.04",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl",
            "family"
          ]
        },
        {
          "no": "0336",
          "file": "g/omiyamairi-newborn-studio-et-hashima-08.jpg",
          "caption": "お宮参り",
          "date": "2024.12.30",
          "ar": 1.25,
          "tags": [
            "omiyamairi",
            "100days"
          ]
        },
        {
          "no": "0338",
          "file": "g/omiyamairi-newborn-studio-et-hashima-09.jpg",
          "caption": "お宮参り",
          "date": "2024.12.30",
          "ar": 1.2491,
          "tags": [
            "omiyamairi",
            "100days"
          ]
        },
        {
          "no": "0332",
          "file": "g/photo-family-studio-et-hashima-01.jpg",
          "caption": "家族",
          "date": "2024.12.26",
          "ar": 0.6667,
          "tags": [
            "family"
          ]
        },
        {
          "no": "0333",
          "file": "g/photo-family-studio-et-hashima-02.jpg",
          "caption": "家族",
          "date": "2024.12.26",
          "ar": 0.6667,
          "tags": [
            "family"
          ]
        },
        {
          "no": "0334",
          "file": "g/photo-family-studio-et-hashima-03.jpg",
          "caption": "家族",
          "date": "2024.12.26",
          "ar": 0.6667,
          "tags": [
            "family"
          ]
        },
        {
          "no": "0326",
          "file": "g/shichigosan-girl-studio-et-hashima-74.jpg",
          "caption": "753",
          "date": "2024.12.13",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0322",
          "file": "g/half-birthday-studio-et-hashima-24.jpg",
          "caption": "1/2バースデー",
          "date": "2024.12.11",
          "ar": 0.6667,
          "tags": [
            "halfbd",
            "birthday"
          ]
        },
        {
          "no": "0311",
          "file": "g/shichigosan-girl-studio-et-hashima-75.jpg",
          "caption": "753",
          "date": "2024.11.28",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0312",
          "file": "g/shichigosan-girl-boy-family-studio-et-hashima-08.jpg",
          "caption": "753",
          "date": "2024.11.28",
          "ar": 0.6667,
          "tags": [
            "753",
            "family",
            "753boy",
            "753girl"
          ]
        },
        {
          "no": "0313",
          "file": "g/shichigosan-girl-boy-family-studio-et-hashima-09.jpg",
          "caption": "753",
          "date": "2024.11.28",
          "ar": 0.6667,
          "tags": [
            "753",
            "family",
            "753boy",
            "753girl"
          ]
        },
        {
          "no": "0307",
          "file": "g/shichigosan-girl-studio-et-hashima-76.jpg",
          "caption": "753",
          "date": "2024.11.24",
          "ar": 1.2491,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0309",
          "file": "g/shichigosan-girl-studio-et-hashima-77.jpg",
          "caption": "753",
          "date": "2024.11.24",
          "ar": 1.25,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0305",
          "file": "g/shichigosan-girl-studio-et-hashima-78.jpg",
          "caption": "753",
          "date": "2024.11.21",
          "ar": 1.2491,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0299",
          "file": "g/birthday-studio-et-hashima-14.jpg",
          "caption": "バースデー",
          "date": "2024.11.14",
          "ar": 1.2491,
          "tags": [
            "birthday"
          ]
        },
        {
          "no": "0300",
          "file": "g/birthday-studio-et-hashima-15.jpg",
          "caption": "バースデー",
          "date": "2024.11.14",
          "ar": 1.25,
          "tags": [
            "birthday"
          ]
        },
        {
          "no": "0292",
          "file": "g/shichigosan-boy-studio-et-hashima-26.jpg",
          "caption": "753",
          "date": "2024.10.30",
          "ar": 0.6667,
          "tags": [
            "753",
            "753boy",
            "753boy"
          ]
        },
        {
          "no": "0293",
          "file": "g/shichigosan-boy-studio-et-hashima-27.jpg",
          "caption": "753",
          "date": "2024.10.30",
          "ar": 0.6652,
          "tags": [
            "753",
            "753boy",
            "753boy"
          ]
        },
        {
          "no": "0277",
          "file": "g/birthday-studio-et-hashima-16.jpg",
          "caption": "バースデー",
          "date": "2024.10.23",
          "ar": 1.2486,
          "tags": [
            "birthday"
          ]
        },
        {
          "no": "0274",
          "file": "g/shichigosan-girl-studio-et-hashima-79.jpg",
          "caption": "753",
          "date": "2024.10.22",
          "ar": 1.2486,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0270",
          "file": "g/birthday-studio-et-hashima-17.jpg",
          "caption": "バースデー",
          "date": "2024.10.20",
          "ar": 0.6667,
          "tags": [
            "birthday"
          ]
        },
        {
          "no": "0271",
          "file": "g/birthday-studio-et-hashima-18.jpg",
          "caption": "バースデー",
          "date": "2024.10.20",
          "ar": 0.6648,
          "tags": [
            "birthday"
          ]
        },
        {
          "no": "0267",
          "file": "g/shichigosan-girl-family-studio-et-hashima-15.jpg",
          "caption": "753",
          "date": "2024.10.14",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl",
            "family"
          ]
        },
        {
          "no": "0268",
          "file": "g/shichigosan-girl-family-studio-et-hashima-16.jpg",
          "caption": "753",
          "date": "2024.10.14",
          "ar": 0.6667,
          "tags": [
            "753",
            "family",
            "753girl"
          ]
        },
        {
          "no": "0261",
          "file": "g/school-entrance-studio-et-hashima-13.jpg",
          "caption": "入園・入学",
          "date": "2024.10.05",
          "ar": 1.2486,
          "tags": [
            "school"
          ]
        },
        {
          "no": "0262",
          "file": "g/school-entrance-studio-et-hashima-14.jpg",
          "caption": "入園・入学",
          "date": "2024.10.05",
          "ar": 1.2486,
          "tags": [
            "school"
          ]
        },
        {
          "no": "0249",
          "file": "g/photo-family-studio-et-hashima-04.jpg",
          "caption": "家族",
          "date": "2024.09.25",
          "ar": 0.6652,
          "tags": [
            "family"
          ]
        },
        {
          "no": "0251",
          "file": "g/photo-family-studio-et-hashima-05.jpg",
          "caption": "家族",
          "date": "2024.09.25",
          "ar": 0.6652,
          "tags": [
            "family"
          ]
        },
        {
          "no": "0247",
          "file": "g/school-entrance-studio-et-hashima-15.jpg",
          "caption": "入園・入学",
          "date": "2024.09.24",
          "ar": 1.25,
          "tags": [
            "school"
          ]
        },
        {
          "no": "0244",
          "file": "g/shichigosan-girl-studio-et-hashima-80.jpg",
          "caption": "753",
          "date": "2024.09.19",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0243",
          "file": "g/birthday-studio-et-hashima-19.jpg",
          "caption": "バースデー",
          "date": "2024.09.17",
          "ar": 0.6644,
          "tags": [
            "birthday",
            "other"
          ]
        },
        {
          "no": "0240",
          "file": "g/birthday-studio-et-hashima-20.jpg",
          "caption": "バースデー",
          "date": "2024.09.15",
          "ar": 0.6648,
          "tags": [
            "other",
            "birthday"
          ]
        },
        {
          "no": "0241",
          "file": "g/birthday-studio-et-hashima-21.jpg",
          "caption": "バースデー",
          "date": "2024.09.15",
          "ar": 0.6648,
          "tags": [
            "birthday",
            "other"
          ]
        },
        {
          "no": "0237",
          "file": "g/shichigosan-girl-studio-et-hashima-81.jpg",
          "caption": "753",
          "date": "2024.09.13",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl",
            "753girl"
          ]
        },
        {
          "no": "0234",
          "file": "g/shichigosan-girl-studio-et-hashima-82.jpg",
          "caption": "753",
          "date": "2024.09.02",
          "ar": 1.25,
          "tags": [
            "753",
            "753girl",
            "753girl"
          ]
        },
        {
          "no": "0229",
          "file": "g/shichigosan-boy-studio-et-hashima-28.jpg",
          "caption": "753",
          "date": "2024.08.28",
          "ar": 0.6667,
          "tags": [
            "753",
            "753boy",
            "753boy"
          ]
        },
        {
          "no": "0230",
          "file": "g/shichigosan-boy-studio-et-hashima-29.jpg",
          "caption": "753",
          "date": "2024.08.28",
          "ar": 0.6629,
          "tags": [
            "753",
            "753boy",
            "753boy"
          ]
        },
        {
          "no": "0225",
          "file": "g/shichigosan-boy-studio-et-hashima-30.jpg",
          "caption": "753",
          "date": "2024.08.27",
          "ar": 0.6667,
          "tags": [
            "753",
            "753boy",
            "753boy"
          ]
        },
        {
          "no": "0226",
          "file": "g/shichigosan-boy-studio-et-hashima-31.jpg",
          "caption": "753",
          "date": "2024.08.27",
          "ar": 0.6667,
          "tags": [
            "753",
            "753boy",
            "753boy"
          ]
        },
        {
          "no": "0227",
          "file": "g/shichigosan-boy-studio-et-hashima-32.jpg",
          "caption": "753",
          "date": "2024.08.27",
          "ar": 0.6652,
          "tags": [
            "753",
            "753boy",
            "753boy"
          ]
        },
        {
          "no": "0222",
          "file": "g/half-birthday-studio-et-hashima-25.jpg",
          "caption": "1/2バースデー",
          "date": "2024.08.24",
          "ar": 0.6652,
          "tags": [
            "birthday",
            "halfbd"
          ]
        },
        {
          "no": "0224",
          "file": "g/half-birthday-studio-et-hashima-26.jpg",
          "caption": "1/2バースデー",
          "date": "2024.08.24",
          "ar": 0.6652,
          "tags": [
            "birthday",
            "halfbd"
          ]
        },
        {
          "no": "0219",
          "file": "g/event-studio-et-hashima-01.jpg",
          "caption": "イベント",
          "date": "2024.08.23",
          "ar": 1.2437,
          "tags": [
            "event"
          ]
        },
        {
          "no": "0214",
          "file": "g/shichigosan-girl-studio-et-hashima-83.jpg",
          "caption": "753",
          "date": "2024.08.18",
          "ar": 1.2493,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0215",
          "file": "g/shichigosan-girl-studio-et-hashima-84.jpg",
          "caption": "753",
          "date": "2024.08.18",
          "ar": 1.25,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0210",
          "file": "g/photo-studio-et-hashima-02.jpg",
          "caption": "Photo",
          "date": "2024.08.13",
          "ar": 1.25,
          "tags": [
            "other"
          ]
        },
        {
          "no": "0211",
          "file": "g/shichigosan-girl-studio-et-hashima-85.jpg",
          "caption": "753",
          "date": "2024.08.13",
          "ar": 1.25,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0209",
          "file": "g/birthday-studio-et-hashima-22.jpg",
          "caption": "バースデー",
          "date": "2024.08.12",
          "ar": 0.6652,
          "tags": [
            "birthday"
          ]
        },
        {
          "no": "0203",
          "file": "g/birthday-studio-et-hashima-23.jpg",
          "caption": "バースデー",
          "date": "2024.08.02",
          "ar": 0.6667,
          "tags": [
            "other",
            "birthday"
          ]
        },
        {
          "no": "0204",
          "file": "g/birthday-studio-et-hashima-24.jpg",
          "caption": "バースデー",
          "date": "2024.08.02",
          "ar": 0.6652,
          "tags": [
            "birthday",
            "other"
          ]
        },
        {
          "no": "0205",
          "file": "g/birthday-studio-et-hashima-25.jpg",
          "caption": "バースデー",
          "date": "2024.08.02",
          "ar": 0.6652,
          "tags": [
            "birthday",
            "other"
          ]
        },
        {
          "no": "0200",
          "file": "g/half-coming-of-age-girl-studio-et-hashima-03.jpg",
          "caption": "1/2成人式",
          "date": "2024.07.28",
          "ar": 0.6637,
          "tags": [
            "753",
            "halfseijin",
            "753girl"
          ]
        },
        {
          "no": "0201",
          "file": "g/half-coming-of-age-girl-studio-et-hashima-04.jpg",
          "caption": "1/2成人式",
          "date": "2024.07.28",
          "ar": 0.6599,
          "tags": [
            "753",
            "halfseijin",
            "753girl"
          ]
        },
        {
          "no": "0196",
          "file": "g/shichigosan-girl-studio-et-hashima-86.jpg",
          "caption": "753",
          "date": "2024.07.26",
          "ar": 1.2493,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0197",
          "file": "g/shichigosan-girl-studio-et-hashima-87.jpg",
          "caption": "753",
          "date": "2024.07.26",
          "ar": 1.25,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0189",
          "file": "g/school-entrance-studio-et-hashima-16.jpg",
          "caption": "バースデー",
          "date": "2024.07.11",
          "ar": 0.6644,
          "tags": [
            "school",
            "birthday"
          ]
        },
        {
          "no": "0191",
          "file": "g/school-entrance-studio-et-hashima-17.jpg",
          "caption": "バースデー",
          "date": "2024.07.11",
          "ar": 0.6648,
          "tags": [
            "school",
            "birthday"
          ]
        },
        {
          "no": "0185",
          "file": "g/half-birthday-studio-et-hashima-27.jpg",
          "caption": "1/2バースデー",
          "date": "2024.07.09",
          "ar": 1.25,
          "tags": [
            "birthday",
            "halfbd"
          ]
        },
        {
          "no": "0187",
          "file": "g/half-birthday-studio-et-hashima-28.jpg",
          "caption": "1/2バースデー",
          "date": "2024.07.09",
          "ar": 1.2493,
          "tags": [
            "birthday",
            "halfbd"
          ]
        },
        {
          "no": "0182",
          "file": "g/maternity-family-studio-et-hashima-09.jpg",
          "caption": "マタニティ",
          "date": "2024.06.29",
          "ar": 1.2493,
          "tags": [
            "maternity",
            "family"
          ]
        },
        {
          "no": "0183",
          "file": "g/maternity-studio-et-hashima-05.jpg",
          "caption": "マタニティ",
          "date": "2024.06.29",
          "ar": 1.25,
          "tags": [
            "maternity"
          ]
        },
        {
          "no": "0177",
          "file": "g/maternity-studio-et-hashima-06.jpg",
          "caption": "マタニティ",
          "date": "2024.06.26",
          "ar": 1.25,
          "tags": [
            "maternity"
          ]
        },
        {
          "no": "0178",
          "file": "g/maternity-family-studio-et-hashima-10.jpg",
          "caption": "マタニティ",
          "date": "2024.06.26",
          "ar": 1.25,
          "tags": [
            "maternity",
            "family"
          ]
        },
        {
          "no": "0179",
          "file": "g/maternity-family-studio-et-hashima-11.jpg",
          "caption": "マタニティ",
          "date": "2024.06.26",
          "ar": 1.2493,
          "tags": [
            "maternity",
            "family"
          ]
        },
        {
          "no": "0176",
          "file": "g/omiyamairi-newborn-studio-et-hashima-10.jpg",
          "caption": "お宮参り",
          "date": "2024.06.24",
          "ar": 0.6652,
          "tags": [
            "omiyamairi",
            "100days"
          ]
        },
        {
          "no": "0172",
          "file": "g/birthday-studio-et-hashima-26.jpg",
          "caption": "バースデー",
          "date": "2024.06.20",
          "ar": 0.6644,
          "tags": [
            "birthday"
          ]
        },
        {
          "no": "0173",
          "file": "g/birthday-studio-et-hashima-27.jpg",
          "caption": "バースデー",
          "date": "2024.06.20",
          "ar": 0.6648,
          "tags": [
            "birthday"
          ]
        },
        {
          "no": "0174",
          "file": "g/photo-studio-et-hashima-03.jpg",
          "caption": "Photo",
          "date": "2024.06.20",
          "ar": 0.6652,
          "tags": [
            "other"
          ]
        },
        {
          "no": "0167",
          "file": "g/school-entrance-studio-et-hashima-18.jpg",
          "caption": "入園・入学",
          "date": "2024.06.15",
          "ar": 0.6667,
          "tags": [
            "school"
          ]
        },
        {
          "no": "0169",
          "file": "g/school-entrance-studio-et-hashima-19.jpg",
          "caption": "入園・入学",
          "date": "2024.06.15",
          "ar": 0.6667,
          "tags": [
            "school"
          ]
        },
        {
          "no": "0170",
          "file": "g/school-entrance-studio-et-hashima-20.jpg",
          "caption": "入園・入学",
          "date": "2024.06.15",
          "ar": 0.6667,
          "tags": [
            "school"
          ]
        },
        {
          "no": "0162",
          "file": "g/birthday-studio-et-hashima-28.jpg",
          "caption": "バースデー",
          "date": "2024.06.11",
          "ar": 0.6652,
          "tags": [
            "birthday"
          ]
        },
        {
          "no": "0164",
          "file": "g/birthday-studio-et-hashima-29.jpg",
          "caption": "バースデー",
          "date": "2024.06.11",
          "ar": 0.6652,
          "tags": [
            "birthday"
          ]
        },
        {
          "no": "0158",
          "file": "g/maternity-studio-et-hashima-07.jpg",
          "caption": "マタニティ",
          "date": "2024.06.08",
          "ar": 1.25,
          "tags": [
            "maternity"
          ]
        },
        {
          "no": "0159",
          "file": "g/maternity-studio-et-hashima-08.jpg",
          "caption": "マタニティ",
          "date": "2024.06.08",
          "ar": 1.25,
          "tags": [
            "maternity"
          ]
        },
        {
          "no": "0160",
          "file": "g/maternity-studio-et-hashima-09.jpg",
          "caption": "マタニティ",
          "date": "2024.06.08",
          "ar": 1.25,
          "tags": [
            "maternity"
          ]
        },
        {
          "no": "0155",
          "file": "g/maternity-family-studio-et-hashima-12.jpg",
          "caption": "マタニティ",
          "date": "2024.06.03",
          "ar": 1.25,
          "tags": [
            "maternity",
            "family"
          ]
        },
        {
          "no": "0156",
          "file": "g/maternity-family-studio-et-hashima-13.jpg",
          "caption": "マタニティ",
          "date": "2024.06.03",
          "ar": 1.25,
          "tags": [
            "maternity",
            "family"
          ]
        },
        {
          "no": "0149",
          "file": "g/event-studio-et-hashima-02.jpg",
          "caption": "イベント",
          "date": "2024.05.31",
          "ar": 0.6659,
          "tags": [
            "event"
          ]
        },
        {
          "no": "0150",
          "file": "g/event-studio-et-hashima-03.jpg",
          "caption": "イベント",
          "date": "2024.05.31",
          "ar": 0.6652,
          "tags": [
            "event"
          ]
        },
        {
          "no": "0151",
          "file": "g/event-studio-et-hashima-04.jpg",
          "caption": "イベント",
          "date": "2024.05.31",
          "ar": 0.6652,
          "tags": [
            "event"
          ]
        },
        {
          "no": "0152",
          "file": "g/event-studio-et-hashima-05.jpg",
          "caption": "イベント",
          "date": "2024.05.31",
          "ar": 0.6652,
          "tags": [
            "event"
          ]
        },
        {
          "no": "0147",
          "file": "g/shichigosan-girl-studio-et-hashima-88.jpg",
          "caption": "753",
          "date": "2024.05.19",
          "ar": 0.6663,
          "tags": [
            "753",
            "753girl",
            "753girl"
          ]
        },
        {
          "no": "0139",
          "file": "g/photo-studio-et-hashima-04.jpg",
          "caption": "Photo",
          "date": "2024.04.27",
          "ar": 0.6667,
          "tags": [
            "other"
          ]
        },
        {
          "no": "0140",
          "file": "g/birthday-studio-et-hashima-30.jpg",
          "caption": "バースデー",
          "date": "2024.04.27",
          "ar": 0.6667,
          "tags": [
            "birthday"
          ]
        },
        {
          "no": "0131",
          "file": "g/maternity-studio-et-hashima-10.jpg",
          "caption": "マタニティ",
          "date": "2024.04.17",
          "ar": 0.6659,
          "tags": [
            "maternity"
          ]
        },
        {
          "no": "0133",
          "file": "g/maternity-studio-et-hashima-11.jpg",
          "caption": "マタニティ",
          "date": "2024.04.17",
          "ar": 0.6652,
          "tags": [
            "maternity"
          ]
        },
        {
          "no": "0126",
          "file": "g/maternity-studio-et-hashima-12.jpg",
          "caption": "マタニティ",
          "date": "2024.04.09",
          "ar": 1.2493,
          "tags": [
            "maternity"
          ]
        },
        {
          "no": "0127",
          "file": "g/maternity-studio-et-hashima-13.jpg",
          "caption": "マタニティ",
          "date": "2024.04.09",
          "ar": 1.25,
          "tags": [
            "maternity"
          ]
        },
        {
          "no": "0125",
          "file": "g/shichigosan-boy-studio-et-hashima-33.jpg",
          "caption": "753",
          "date": "2024.04.05",
          "ar": 1.25,
          "tags": [
            "753",
            "753boy",
            "753boy"
          ]
        },
        {
          "no": "0119",
          "file": "g/school-entrance-studio-et-hashima-21.jpg",
          "caption": "入園・入学",
          "date": "2024.03.24",
          "ar": 0.6667,
          "tags": [
            "school"
          ]
        },
        {
          "no": "0120",
          "file": "g/school-entrance-studio-et-hashima-22.jpg",
          "caption": "入園・入学",
          "date": "2024.03.24",
          "ar": 0.6667,
          "tags": [
            "school"
          ]
        },
        {
          "no": "0117",
          "file": "g/school-entrance-studio-et-hashima-23.jpg",
          "caption": "入園・入学",
          "date": "2024.03.22",
          "ar": 1.2493,
          "tags": [
            "school"
          ]
        },
        {
          "no": "0118",
          "file": "g/school-entrance-studio-et-hashima-24.jpg",
          "caption": "入園・入学",
          "date": "2024.03.22",
          "ar": 1.2493,
          "tags": [
            "school"
          ]
        },
        {
          "no": "0113",
          "file": "g/birthday-studio-et-hashima-31.jpg",
          "caption": "バースデー",
          "date": "2024.03.14",
          "ar": 1.2493,
          "tags": [
            "birthday"
          ]
        },
        {
          "no": "0110",
          "file": "g/maternity-studio-et-hashima-14.jpg",
          "caption": "マタニティ",
          "date": "2024.03.12",
          "ar": 1.25,
          "tags": [
            "maternity"
          ]
        },
        {
          "no": "0106",
          "file": "g/maternity-family-studio-et-hashima-14.jpg",
          "caption": "マタニティ",
          "date": "2024.03.07",
          "ar": 1.25,
          "tags": [
            "maternity",
            "family"
          ]
        },
        {
          "no": "0107",
          "file": "g/maternity-family-studio-et-hashima-15.jpg",
          "caption": "マタニティ",
          "date": "2024.03.07",
          "ar": 1.2493,
          "tags": [
            "maternity",
            "family"
          ]
        },
        {
          "no": "0103",
          "file": "g/school-entrance-studio-et-hashima-25.jpg",
          "caption": "入園・入学",
          "date": "2024.02.29",
          "ar": 0.6648,
          "tags": [
            "school"
          ]
        },
        {
          "no": "0104",
          "file": "g/school-entrance-studio-et-hashima-26.jpg",
          "caption": "入園・入学",
          "date": "2024.02.29",
          "ar": 0.6648,
          "tags": [
            "school"
          ]
        },
        {
          "no": "0101",
          "file": "g/birthday-studio-et-hashima-32.jpg",
          "caption": "バースデー",
          "date": "2024.02.26",
          "ar": 1.25,
          "tags": [
            "other",
            "birthday"
          ]
        },
        {
          "no": "0094",
          "file": "g/maternity-family-studio-et-hashima-16.jpg",
          "caption": "マタニティ",
          "date": "2024.02.20",
          "ar": 1.2493,
          "tags": [
            "maternity",
            "family"
          ]
        },
        {
          "no": "0095",
          "file": "g/maternity-studio-et-hashima-15.jpg",
          "caption": "マタニティ",
          "date": "2024.02.20",
          "ar": 1.2493,
          "tags": [
            "maternity"
          ]
        },
        {
          "no": "0096",
          "file": "g/maternity-studio-et-hashima-16.jpg",
          "caption": "マタニティ",
          "date": "2024.02.20",
          "ar": 1.2493,
          "tags": [
            "maternity"
          ]
        },
        {
          "no": "0093",
          "file": "g/maternity-studio-et-hashima-17.jpg",
          "caption": "マタニティ",
          "date": "2024.02.19",
          "ar": 0.6652,
          "tags": [
            "maternity"
          ]
        },
        {
          "no": "0090",
          "file": "g/school-entrance-studio-et-hashima-27.jpg",
          "caption": "入園・入学",
          "date": "2024.02.17",
          "ar": 1.2493,
          "tags": [
            "school"
          ]
        },
        {
          "no": "0091",
          "file": "g/school-entrance-studio-et-hashima-28.jpg",
          "caption": "入園・入学",
          "date": "2024.02.17",
          "ar": 1.2493,
          "tags": [
            "school"
          ]
        },
        {
          "no": "0083",
          "file": "g/school-entrance-studio-et-hashima-29.jpg",
          "caption": "入園・入学",
          "date": "2024.02.12",
          "ar": 1.2493,
          "tags": [
            "school"
          ]
        },
        {
          "no": "0085",
          "file": "g/school-entrance-studio-et-hashima-30.jpg",
          "caption": "入園・入学",
          "date": "2024.02.12",
          "ar": 1.2493,
          "tags": [
            "school"
          ]
        },
        {
          "no": "0079",
          "file": "g/shichigosan-boy-studio-et-hashima-34.jpg",
          "caption": "753",
          "date": "2024.02.04",
          "ar": 0.667,
          "tags": [
            "753",
            "753boy",
            "753boy"
          ]
        },
        {
          "no": "0080",
          "file": "g/shichigosan-boy-studio-et-hashima-35.jpg",
          "caption": "753",
          "date": "2024.02.04",
          "ar": 0.6648,
          "tags": [
            "753",
            "753boy",
            "753boy"
          ]
        },
        {
          "no": "0075",
          "file": "g/photo-studio-et-hashima-05.jpg",
          "caption": "Photo",
          "date": "2024.01.27",
          "ar": 0.6667,
          "tags": [
            "other"
          ]
        },
        {
          "no": "0076",
          "file": "g/photo-studio-et-hashima-06.jpg",
          "caption": "Photo",
          "date": "2024.01.27",
          "ar": 0.6667,
          "tags": [
            "other"
          ]
        },
        {
          "no": "0077",
          "file": "g/photo-studio-et-hashima-07.jpg",
          "caption": "Photo",
          "date": "2024.01.27",
          "ar": 0.6667,
          "tags": [
            "other"
          ]
        },
        {
          "no": "0072",
          "file": "g/shichigosan-girl-studio-et-hashima-89.jpg",
          "caption": "753",
          "date": "2024.01.26",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl",
            "753girl"
          ]
        },
        {
          "no": "0073",
          "file": "g/shichigosan-girl-studio-et-hashima-90.jpg",
          "caption": "753",
          "date": "2024.01.26",
          "ar": 0.6652,
          "tags": [
            "753",
            "753girl",
            "753girl"
          ]
        },
        {
          "no": "0068",
          "file": "g/maternity-family-studio-et-hashima-17.jpg",
          "caption": "マタニティ",
          "date": "2024.01.18",
          "ar": 0.6663,
          "tags": [
            "maternity",
            "family"
          ]
        },
        {
          "no": "0069",
          "file": "g/maternity-family-studio-et-hashima-18.jpg",
          "caption": "マタニティ",
          "date": "2024.01.18",
          "ar": 0.6663,
          "tags": [
            "maternity",
            "family"
          ]
        },
        {
          "no": "0066",
          "file": "g/maternity-studio-et-hashima-18.jpg",
          "caption": "マタニティ",
          "date": "2024.01.13",
          "ar": 1.25,
          "tags": [
            "maternity"
          ]
        },
        {
          "no": "0057",
          "file": "g/coming-of-age-studio-et-hashima-01.jpg",
          "caption": "成人式",
          "date": "2024.01.08",
          "ar": 0.6667,
          "tags": [
            "furisode",
            "seijin"
          ]
        },
        {
          "no": "0058",
          "file": "g/coming-of-age-studio-et-hashima-02.jpg",
          "caption": "成人式",
          "date": "2024.01.08",
          "ar": 0.6667,
          "tags": [
            "furisode",
            "seijin"
          ]
        },
        {
          "no": "0059",
          "file": "g/coming-of-age-studio-et-hashima-03.jpg",
          "caption": "成人式",
          "date": "2024.01.08",
          "ar": 0.6667,
          "tags": [
            "furisode",
            "seijin"
          ]
        },
        {
          "no": "0060",
          "file": "g/coming-of-age-studio-et-hashima-04.jpg",
          "caption": "成人式",
          "date": "2024.01.08",
          "ar": 0.6667,
          "tags": [
            "furisode",
            "seijin"
          ]
        },
        {
          "no": "0053",
          "file": "g/shichigosan-girl-boy-family-studio-et-hashima-10.jpg",
          "caption": "753",
          "date": "2023.12.15",
          "ar": 0.6629,
          "tags": [
            "753",
            "753boy",
            "753girl",
            "family"
          ]
        },
        {
          "no": "0055",
          "file": "g/shichigosan-girl-boy-family-studio-et-hashima-11.jpg",
          "caption": "753",
          "date": "2023.12.15",
          "ar": 0.6629,
          "tags": [
            "753",
            "family",
            "753boy",
            "753girl"
          ]
        },
        {
          "no": "0049",
          "file": "g/birthday-studio-et-hashima-33.jpg",
          "caption": "バースデー",
          "date": "2023.12.10",
          "ar": 1.2493,
          "tags": [
            "birthday"
          ]
        },
        {
          "no": "0051",
          "file": "g/birthday-studio-et-hashima-34.jpg",
          "caption": "バースデー",
          "date": "2023.12.10",
          "ar": 1.25,
          "tags": [
            "birthday"
          ]
        },
        {
          "no": "0046",
          "file": "g/shichigosan-boy-studio-et-hashima-36.jpg",
          "caption": "753",
          "date": "2023.12.05",
          "ar": 1.25,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0048",
          "file": "g/shichigosan-boy-studio-et-hashima-37.jpg",
          "caption": "753",
          "date": "2023.12.05",
          "ar": 1.2493,
          "tags": [
            "753",
            "753boy",
            "753boy"
          ]
        },
        {
          "no": "0037",
          "file": "g/school-entrance-studio-et-hashima-31.jpg",
          "caption": "バースデー",
          "date": "2023.11.18",
          "ar": 1.2493,
          "tags": [
            "birthday",
            "school"
          ]
        },
        {
          "no": "0038",
          "file": "g/school-entrance-studio-et-hashima-32.jpg",
          "caption": "バースデー",
          "date": "2023.11.18",
          "ar": 1.2493,
          "tags": [
            "birthday",
            "school"
          ]
        },
        {
          "no": "0032",
          "file": "g/school-entrance-studio-et-hashima-33.jpg",
          "caption": "バースデー",
          "date": "2023.11.04",
          "ar": 0.6652,
          "tags": [
            "birthday",
            "school"
          ]
        },
        {
          "no": "0033",
          "file": "g/school-entrance-studio-et-hashima-34.jpg",
          "caption": "バースデー",
          "date": "2023.11.04",
          "ar": 0.6667,
          "tags": [
            "birthday",
            "school"
          ]
        },
        {
          "no": "0027",
          "file": "g/maternity-family-studio-et-hashima-19.jpg",
          "caption": "マタニティ",
          "date": "2023.10.11",
          "ar": 0.6626,
          "tags": [
            "maternity",
            "family"
          ]
        },
        {
          "no": "0013",
          "file": "g/maternity-family-studio-et-hashima-20.jpg",
          "caption": "マタニティ",
          "date": "2023.08.14",
          "ar": 0.6648,
          "tags": [
            "maternity",
            "family"
          ]
        },
        {
          "no": "0014",
          "file": "g/maternity-family-studio-et-hashima-21.jpg",
          "caption": "マタニティ",
          "date": "2023.08.14",
          "ar": 0.6629,
          "tags": [
            "maternity",
            "family"
          ]
        },
        {
          "no": "0009",
          "file": "g/school-entrance-family-studio-et-hashima-02.jpg",
          "caption": "バースデー",
          "date": "2023.08.08",
          "ar": 0.6659,
          "tags": [
            "family",
            "school",
            "birthday"
          ]
        },
        {
          "no": "0011",
          "file": "g/school-entrance-family-studio-et-hashima-03.jpg",
          "caption": "バースデー",
          "date": "2023.08.08",
          "ar": 0.6629,
          "tags": [
            "family",
            "birthday",
            "school"
          ]
        },
        {
          "no": "0005",
          "file": "g/school-entrance-family-studio-et-hashima-04.jpg",
          "caption": "バースデー",
          "date": "2023.08.02",
          "ar": 0.6674,
          "tags": [
            "family",
            "birthday",
            "school"
          ]
        },
        {
          "no": "0001",
          "file": "g/birthday-studio-et-hashima-35.jpg",
          "caption": "バースデー",
          "date": "2023.08.01",
          "ar": 0.6648,
          "tags": [
            "birthday"
          ]
        },
        {
          "no": "0002",
          "file": "g/birthday-studio-et-hashima-36.jpg",
          "caption": "バースデー",
          "date": "2023.08.01",
          "ar": 0.6648,
          "tags": [
            "birthday"
          ]
        },
        {
          "no": "0863",
          "file": "g/event-studio-et-hashima-06.jpg",
          "caption": "イベント",
          "date": "",
          "ar": 1.7787,
          "tags": [
            "event"
          ]
        },
        {
          "no": "0901",
          "file": "g/event-studio-et-hashima-07.jpg",
          "caption": "イベント",
          "date": "",
          "ar": 1.7787,
          "tags": [
            "event"
          ]
        }
      ],
      "kimono": {
        "heading": "Kimono",
        "body": "和裁士によるオートクチュールの、一点ものの着物を仕立てています。\n花飾りのヘアアレンジも含めたトータルコーディネートをご提供します。",
        "items": [
          {
            "file": "kimono-3yo-girl-studio-et-hashima-09.jpg",
            "name": "三歳女の子 09",
            "desc": "",
            "category": "3y-girl"
          },
          {
            "file": "kimono-3yo-girl-studio-et-hashima-10.jpg",
            "name": "三歳女の子 10",
            "desc": "",
            "category": "3y-girl"
          },
          {
            "file": "kimono-3yo-girl-studio-et-hashima-11.jpg",
            "name": "三歳女の子 11",
            "desc": "",
            "category": "3y-girl"
          },
          {
            "file": "kimono-3yo-girl-studio-et-hashima-01.jpg",
            "name": "三歳女の子 01",
            "desc": "",
            "top": true,
            "category": "3y-girl"
          },
          {
            "file": "kimono-3yo-girl-studio-et-hashima-02.jpg",
            "name": "三歳女の子 02",
            "desc": "",
            "category": "3y-girl"
          },
          {
            "file": "kimono-3yo-girl-studio-et-hashima-03.jpg",
            "name": "三歳女の子 03",
            "desc": "",
            "category": "3y-girl"
          },
          {
            "file": "kimono-3yo-girl-studio-et-hashima-04.jpg",
            "name": "三歳女の子 04",
            "desc": "",
            "category": "3y-girl"
          },
          {
            "file": "kimono-3yo-girl-studio-et-hashima-05.jpg",
            "name": "三歳女の子 05",
            "desc": "",
            "category": "3y-girl"
          },
          {
            "file": "kimono-3yo-girl-studio-et-hashima-06.jpg",
            "name": "三歳女の子 06",
            "desc": "",
            "category": "3y-girl"
          },
          {
            "file": "kimono-3yo-girl-studio-et-hashima-07.jpg",
            "name": "三歳女の子 07",
            "desc": "",
            "category": "3y-girl"
          },
          {
            "file": "kimono-3yo-girl-studio-et-hashima-08.jpg",
            "name": "三歳女の子 08",
            "desc": "",
            "category": "3y-girl"
          },
          {
            "file": "kimono-7yo-girl-studio-et-hashima-01.jpg",
            "name": "七歳女の子 01",
            "desc": "",
            "category": "7y-girl"
          },
          {
            "file": "kimono-7yo-girl-studio-et-hashima-02.jpg",
            "name": "七歳女の子 02",
            "desc": "",
            "category": "7y-girl"
          },
          {
            "file": "kimono-7yo-girl-studio-et-hashima-03.jpg",
            "name": "七歳女の子 03",
            "desc": "",
            "category": "7y-girl"
          },
          {
            "file": "kimono-7yo-girl-studio-et-hashima-04.jpg",
            "name": "七歳女の子 04",
            "desc": "",
            "category": "7y-girl"
          },
          {
            "file": "kimono-10yo-girl-studio-et-hashima-01.jpg",
            "name": "十歳女の子 01",
            "desc": "",
            "category": "10y-girl"
          },
          {
            "file": "kimono-10yo-girl-studio-et-hashima-02.jpg",
            "name": "十歳女の子 02",
            "desc": "",
            "category": "10y-girl"
          },
          {
            "file": "kimono-10yo-girl-studio-et-hashima-03.jpg",
            "name": "十歳女の子 03",
            "desc": "",
            "category": "10y-girl"
          },
          {
            "file": "kimono-omiyamairi-studio-et-hashima-01.jpg",
            "name": "お宮参り 01",
            "desc": "",
            "category": "omairi"
          },
          {
            "file": "kimono-omiyamairi-studio-et-hashima-02.jpg",
            "name": "お宮参り 02",
            "desc": "",
            "category": "omairi"
          },
          {
            "file": "kimono-omiyamairi-studio-et-hashima-03.jpg",
            "name": "お宮参り 03",
            "desc": "",
            "category": "omairi"
          },
          {
            "file": "kimono-3yo-boy-studio-et-hashima-01.jpg",
            "name": "三歳男の子 01",
            "desc": "",
            "category": "3y-boy"
          },
          {
            "file": "kimono-3yo-boy-studio-et-hashima-02.jpg",
            "name": "三歳男の子 02",
            "desc": "",
            "category": "3y-boy"
          },
          {
            "file": "kimono-3yo-boy-studio-et-hashima-03.jpg",
            "name": "三歳男の子 03",
            "desc": "",
            "category": "3y-boy"
          },
          {
            "file": "kimono-3yo-boy-studio-et-hashima-04.jpg",
            "name": "三歳男の子 04",
            "desc": "",
            "category": "3y-boy"
          },
          {
            "file": "kimono-3yo-boy-studio-et-hashima-05.jpg",
            "name": "三歳男の子 05",
            "desc": "",
            "category": "3y-boy"
          },
          {
            "file": "kimono-3yo-boy-studio-et-hashima-06.jpg",
            "name": "三歳男の子 06",
            "desc": "",
            "category": "3y-boy"
          },
          {
            "file": "kimono-3yo-boy-studio-et-hashima-07.jpg",
            "name": "三歳男の子 07",
            "desc": "",
            "category": "3y-boy"
          },
          {
            "file": "kimono-3yo-boy-studio-et-hashima-08.jpg",
            "name": "三歳男の子 08",
            "desc": "",
            "category": "3y-boy"
          },
          {
            "file": "kimono-3yo-boy-studio-et-hashima-09.jpg",
            "name": "三歳男の子 09",
            "desc": "",
            "category": "3y-boy"
          },
          {
            "file": "kimono-3yo-boy-studio-et-hashima-10.jpg",
            "name": "三歳男の子 10",
            "desc": "",
            "category": "3y-boy"
          },
          {
            "file": "kimono-5yo-boy-studio-et-hashima-05.jpg",
            "name": "五歳男の子 05",
            "desc": "",
            "category": "5y-boy"
          },
          {
            "file": "kimono-5yo-boy-studio-et-hashima-01.jpg",
            "name": "五歳男の子 01",
            "desc": "",
            "top": true,
            "category": "5y-boy"
          },
          {
            "file": "kimono-5yo-boy-studio-et-hashima-02.jpg",
            "name": "五歳男の子 02",
            "desc": "",
            "category": "5y-boy"
          },
          {
            "file": "kimono-5yo-boy-studio-et-hashima-03.jpg",
            "name": "五歳男の子 03",
            "desc": "",
            "category": "5y-boy"
          },
          {
            "file": "kimono-5yo-boy-studio-et-hashima-04.jpg",
            "name": "五歳男の子 04",
            "desc": "",
            "category": "5y-boy"
          },
          {
            "file": "kimono-10yo-boy-studio-et-hashima-01.jpg",
            "name": "十歳男の子 01",
            "desc": "",
            "category": "10y-boy"
          },
          {
            "file": "omairi-kimono-3yo-girl-studio-et-hashima-01.jpg",
            "name": "お詣り 三歳女の子 01",
            "desc": "",
            "category": "mairi-3g"
          },
          {
            "file": "omairi-kimono-3yo-girl-studio-et-hashima-02.jpg",
            "name": "お詣り 三歳女の子 02",
            "desc": "",
            "category": "mairi-3g"
          },
          {
            "file": "omairi-kimono-3yo-girl-studio-et-hashima-03.jpg",
            "name": "お詣り 三歳女の子 03",
            "desc": "",
            "category": "mairi-3g"
          },
          {
            "file": "omairi-kimono-7yo-girl-studio-et-hashima-01.jpg",
            "name": "お詣り 七歳女の子 01",
            "desc": "",
            "category": "mairi-7g"
          },
          {
            "file": "omairi-kimono-7yo-girl-studio-et-hashima-02.jpg",
            "name": "お詣り 七歳女の子 02",
            "desc": "",
            "category": "mairi-7g"
          },
          {
            "file": "omairi-kimono-7yo-girl-studio-et-hashima-03.jpg",
            "name": "お詣り 七歳女の子 03",
            "desc": "",
            "category": "mairi-7g"
          },
          {
            "file": "omairi-kimono-7yo-girl-studio-et-hashima-04.jpg",
            "name": "お詣り 七歳女の子 04",
            "desc": "",
            "category": "mairi-7g"
          },
          {
            "file": "omairi-kimono-3yo-boy-studio-et-hashima-01.jpg",
            "name": "お詣り 三歳男の子 01",
            "desc": "",
            "category": "mairi-3b"
          },
          {
            "file": "omairi-kimono-3yo-boy-studio-et-hashima-02.jpg",
            "name": "お詣り 三歳男の子 02",
            "desc": "",
            "category": "mairi-3b"
          },
          {
            "file": "omairi-kimono-3yo-boy-studio-et-hashima-03.jpg",
            "name": "お詣り 三歳男の子 03",
            "desc": "",
            "category": "mairi-3b"
          },
          {
            "file": "omairi-kimono-5yo-boy-studio-et-hashima-01.jpg",
            "name": "お詣り 五歳男の子 01",
            "desc": "",
            "category": "mairi-5b"
          },
          {
            "file": "omairi-kimono-5yo-boy-studio-et-hashima-02.jpg",
            "name": "お詣り 五歳男の子 02",
            "desc": "",
            "category": "mairi-5b"
          },
          {
            "file": "omairi-kimono-5yo-boy-studio-et-hashima-03.jpg",
            "name": "お詣り 五歳男の子 03",
            "desc": "",
            "category": "mairi-5b"
          }
        ]
      },
      "costume": {
        "heading": "Costume",
        "body": "スタジオの空間と調和する衣装を独自にセレクトしています。\nカジュアル衣装やジャケットスタイルなど、お子様の自然な表情が引き立つ一着をご用意しています。",
        "items": [
          {
            "file": "co/costume-baby-girl-studio-et-hashima-01.jpg",
            "name": "ベビー女の子 01",
            "desc": "",
            "category": "baby-girl"
          },
          {
            "file": "co/costume-baby-girl-studio-et-hashima-02.jpg",
            "name": "ベビー女の子 02",
            "desc": "",
            "category": "baby-girl"
          },
          {
            "file": "co/costume-baby-girl-studio-et-hashima-03.jpg",
            "name": "ベビー女の子 03",
            "desc": "",
            "category": "baby-girl"
          },
          {
            "file": "co/costume-baby-girl-studio-et-hashima-04.jpg",
            "name": "ベビー女の子 04",
            "desc": "",
            "category": "baby-girl"
          },
          {
            "file": "co/costume-baby-girl-studio-et-hashima-05.jpg",
            "name": "ベビー女の子 05",
            "desc": "",
            "category": "baby-girl"
          },
          {
            "file": "co/costume-baby-girl-studio-et-hashima-06.jpg",
            "name": "ベビー女の子 06",
            "desc": "",
            "category": "baby-girl"
          },
          {
            "file": "co/costume-1y-girl-studio-et-hashima-01.jpg",
            "name": "1歳女の子 01",
            "desc": "",
            "category": "1y-girl"
          },
          {
            "file": "co/costume-1y-girl-studio-et-hashima-02.jpg",
            "name": "1歳女の子 02",
            "desc": "",
            "category": "1y-girl"
          },
          {
            "file": "co/costume-1y-girl-studio-et-hashima-03.jpg",
            "name": "1歳女の子 03",
            "desc": "",
            "category": "1y-girl"
          },
          {
            "file": "co/costume-1y-girl-studio-et-hashima-04.jpg",
            "name": "1歳女の子 04",
            "desc": "",
            "category": "1y-girl"
          },
          {
            "file": "co/costume-1y-girl-studio-et-hashima-05.jpg",
            "name": "1歳女の子 05",
            "desc": "",
            "category": "1y-girl"
          },
          {
            "file": "co/costume-1y-girl-studio-et-hashima-06.jpg",
            "name": "1歳女の子 06",
            "desc": "",
            "category": "1y-girl"
          },
          {
            "file": "co/costume-2y6y-girl-studio-et-hashima-01.jpg",
            "name": "2〜6歳女の子 01",
            "desc": "",
            "category": "2y6y-girl"
          },
          {
            "file": "co/costume-2y6y-girl-studio-et-hashima-02.jpg",
            "name": "2〜6歳女の子 02",
            "desc": "",
            "category": "2y6y-girl"
          },
          {
            "file": "co/costume-2y6y-girl-studio-et-hashima-03.jpg",
            "name": "2〜6歳女の子 03",
            "desc": "",
            "category": "2y6y-girl"
          },
          {
            "file": "co/costume-2y6y-girl-studio-et-hashima-04.jpg",
            "name": "2〜6歳女の子 04",
            "desc": "",
            "category": "2y6y-girl"
          },
          {
            "file": "co/costume-2y6y-girl-studio-et-hashima-05.jpg",
            "name": "2〜6歳女の子 05",
            "desc": "",
            "category": "2y6y-girl"
          },
          {
            "file": "co/costume-2y6y-girl-studio-et-hashima-06.jpg",
            "name": "2〜6歳女の子 06",
            "desc": "",
            "category": "2y6y-girl"
          },
          {
            "file": "co/costume-3y8y-girl-studio-et-hashima-01.jpg",
            "name": "3〜8歳女の子 01",
            "desc": "",
            "category": "3y8y-girl"
          },
          {
            "file": "co/costume-3y8y-girl-studio-et-hashima-02.jpg",
            "name": "3〜8歳女の子 02",
            "desc": "",
            "category": "3y8y-girl"
          },
          {
            "file": "co/costume-3y8y-girl-studio-et-hashima-03.jpg",
            "name": "3〜8歳女の子 03",
            "desc": "",
            "category": "3y8y-girl"
          },
          {
            "file": "co/costume-3y8y-girl-studio-et-hashima-04.jpg",
            "name": "3〜8歳女の子 04",
            "desc": "",
            "category": "3y8y-girl"
          },
          {
            "file": "co/costume-3y8y-girl-studio-et-hashima-05.jpg",
            "name": "3〜8歳女の子 05",
            "desc": "",
            "category": "3y8y-girl"
          },
          {
            "file": "co/costume-3y8y-girl-studio-et-hashima-06.jpg",
            "name": "3〜8歳女の子 06",
            "desc": "",
            "category": "3y8y-girl"
          },
          {
            "file": "co/costume-baby-boy-studio-et-hashima-01.jpg",
            "name": "ベビー男の子 01",
            "desc": "",
            "category": "baby-boy"
          },
          {
            "file": "co/costume-baby-boy-studio-et-hashima-02.jpg",
            "name": "ベビー男の子 02",
            "desc": "",
            "category": "baby-boy"
          },
          {
            "file": "co/costume-baby-boy-studio-et-hashima-03.jpg",
            "name": "ベビー男の子 03",
            "desc": "",
            "category": "baby-boy"
          },
          {
            "file": "co/costume-baby-boy-studio-et-hashima-04.jpg",
            "name": "ベビー男の子 04",
            "desc": "",
            "category": "baby-boy"
          },
          {
            "file": "co/costume-baby-boy-studio-et-hashima-05.jpg",
            "name": "ベビー男の子 05",
            "desc": "",
            "category": "baby-boy"
          },
          {
            "file": "co/costume-baby-boy-studio-et-hashima-06.jpg",
            "name": "ベビー男の子 06",
            "desc": "",
            "category": "baby-boy"
          },
          {
            "file": "co/costume-1y-boy-studio-et-hashima-01.jpg",
            "name": "1歳男の子 01",
            "desc": "",
            "category": "1y-boy"
          },
          {
            "file": "co/costume-1y-boy-studio-et-hashima-02.jpg",
            "name": "1歳男の子 02",
            "desc": "",
            "category": "1y-boy"
          },
          {
            "file": "co/costume-1y-boy-studio-et-hashima-03.jpg",
            "name": "1歳男の子 03",
            "desc": "",
            "category": "1y-boy"
          },
          {
            "file": "co/costume-1y-boy-studio-et-hashima-04.jpg",
            "name": "1歳男の子 04",
            "desc": "",
            "category": "1y-boy"
          },
          {
            "file": "co/costume-1y-boy-studio-et-hashima-05.jpg",
            "name": "1歳男の子 05",
            "desc": "",
            "category": "1y-boy"
          },
          {
            "file": "co/costume-1y-boy-studio-et-hashima-06.jpg",
            "name": "1歳男の子 06",
            "desc": "",
            "category": "1y-boy"
          },
          {
            "file": "co/costume-2y6y-boy-studio-et-hashima-01.jpg",
            "name": "2〜6歳男の子 01",
            "desc": "",
            "category": "2y6y-boy"
          },
          {
            "file": "co/costume-2y6y-boy-studio-et-hashima-02.jpg",
            "name": "2〜6歳男の子 02",
            "desc": "",
            "category": "2y6y-boy"
          },
          {
            "file": "co/costume-2y6y-boy-studio-et-hashima-03.jpg",
            "name": "2〜6歳男の子 03",
            "desc": "",
            "category": "2y6y-boy"
          },
          {
            "file": "co/costume-2y6y-boy-studio-et-hashima-04.jpg",
            "name": "2〜6歳男の子 04",
            "desc": "",
            "category": "2y6y-boy"
          },
          {
            "file": "co/costume-2y6y-boy-studio-et-hashima-05.jpg",
            "name": "2〜6歳男の子 05",
            "desc": "",
            "category": "2y6y-boy"
          },
          {
            "file": "co/costume-2y6y-boy-studio-et-hashima-06.jpg",
            "name": "2〜6歳男の子 06",
            "desc": "",
            "category": "2y6y-boy"
          },
          {
            "file": "co/costume-3y7y-boy-studio-et-hashima-01.jpg",
            "name": "3〜7歳男の子 01",
            "desc": "",
            "category": "3y7y-boy"
          },
          {
            "file": "co/costume-3y7y-boy-studio-et-hashima-02.jpg",
            "name": "3〜7歳男の子 02",
            "desc": "",
            "category": "3y7y-boy"
          },
          {
            "file": "co/costume-3y7y-boy-studio-et-hashima-03.jpg",
            "name": "3〜7歳男の子 03",
            "desc": "",
            "category": "3y7y-boy"
          },
          {
            "file": "co/costume-3y7y-boy-studio-et-hashima-04.jpg",
            "name": "3〜7歳男の子 04",
            "desc": "",
            "category": "3y7y-boy"
          },
          {
            "file": "co/costume-3y7y-boy-studio-et-hashima-05.jpg",
            "name": "3〜7歳男の子 05",
            "desc": "",
            "category": "3y7y-boy"
          },
          {
            "file": "co/costume-3y7y-boy-studio-et-hashima-06.jpg",
            "name": "3〜7歳男の子 06",
            "desc": "",
            "category": "3y7y-boy"
          }
        ],
        "gallery": [
          {
            "no": "0806",
            "file": "c/costume-half-birthday-studio-et-hashima-07.jpg",
            "caption": "1/2バースデー",
            "date": "2026.07.21",
            "ar": 1.2491,
            "tags": [
              "halfbd",
              "birthday"
            ]
          },
          {
            "no": "0775",
            "file": "c/costume-shichigosan-family-studio-et-hashima-01.jpg",
            "caption": "753",
            "date": "2026.06.01",
            "ar": 1.2491,
            "tags": [
              "753",
              "family"
            ]
          },
          {
            "no": "0772",
            "file": "c/costume-half-birthday-studio-et-hashima-06.jpg",
            "caption": "1/2バースデー",
            "date": "2026.05.27",
            "ar": 1.25,
            "tags": [
              "halfbd",
              "birthday"
            ]
          },
          {
            "no": "0755",
            "file": "c/costume-half-birthday-studio-et-hashima-05.jpg",
            "caption": "1/2バースデー",
            "date": "2026.05.08",
            "ar": 0.6667,
            "tags": [
              "halfbd",
              "birthday"
            ]
          },
          {
            "no": "0729",
            "file": "c/costume-photo-studio-et-hashima-02.jpg",
            "caption": "Photo",
            "date": "2026.04.07",
            "ar": 1.25,
            "tags": [
              "other"
            ]
          },
          {
            "no": "0719",
            "file": "c/costume-half-birthday-studio-et-hashima-04.jpg",
            "caption": "1/2バースデー",
            "date": "2026.03.21",
            "ar": 0.6667,
            "tags": [
              "birthday",
              "halfbd"
            ]
          },
          {
            "no": "0642",
            "file": "c/costume-half-birthday-studio-et-hashima-03.jpg",
            "caption": "1/2バースデー",
            "date": "2025.12.23",
            "ar": 1.2491,
            "tags": [
              "birthday",
              "halfbd"
            ]
          },
          {
            "no": "0635",
            "file": "c/costume-birthday-family-studio-et-hashima-02.jpg",
            "caption": "バースデー",
            "date": "2025.12.05",
            "ar": 0.6667,
            "tags": [
              "birthday",
              "family"
            ]
          },
          {
            "no": "0615",
            "file": "c/costume-half-birthday-family-studio-et-hashima-01.jpg",
            "caption": "1/2バースデー",
            "date": "2025.11.14",
            "ar": 0.6667,
            "tags": [
              "family",
              "birthday",
              "halfbd"
            ]
          },
          {
            "no": "0602",
            "file": "c/costume-birthday-studio-et-hashima-08.jpg",
            "caption": "バースデー",
            "date": "2025.10.31",
            "ar": 0.6667,
            "tags": [
              "birthday"
            ]
          },
          {
            "no": "0565",
            "file": "c/costume-birthday-studio-et-hashima-07.jpg",
            "caption": "バースデー",
            "date": "2025.09.06",
            "ar": 1.25,
            "tags": [
              "school",
              "birthday"
            ]
          },
          {
            "no": "0435",
            "file": "c/costume-half-coming-of-age-studio-et-hashima-01.jpg",
            "caption": "1/2成人式",
            "date": "2025.03.13",
            "ar": 1.25,
            "tags": [
              "halfseijin",
              "other"
            ]
          },
          {
            "no": "0334",
            "file": "c/costume-photo-family-studio-et-hashima-01.jpg",
            "caption": "家族",
            "date": "2024.12.26",
            "ar": 0.6667,
            "tags": [
              "family"
            ]
          },
          {
            "no": "0277",
            "file": "c/costume-birthday-studio-et-hashima-06.jpg",
            "caption": "バースデー",
            "date": "2024.10.23",
            "ar": 1.2486,
            "tags": [
              "birthday"
            ]
          },
          {
            "no": "0243",
            "file": "c/costume-birthday-studio-et-hashima-05.jpg",
            "caption": "バースデー",
            "date": "2024.09.17",
            "ar": 0.6644,
            "tags": [
              "birthday",
              "other"
            ]
          },
          {
            "no": "0224",
            "file": "c/costume-half-birthday-studio-et-hashima-02.jpg",
            "caption": "1/2バースデー",
            "date": "2024.08.24",
            "ar": 0.6652,
            "tags": [
              "birthday",
              "halfbd"
            ]
          },
          {
            "no": "0185",
            "file": "c/costume-half-birthday-studio-et-hashima-01.jpg",
            "caption": "1/2バースデー",
            "date": "2024.07.09",
            "ar": 1.25,
            "tags": [
              "birthday",
              "halfbd"
            ]
          },
          {
            "no": "0164",
            "file": "c/costume-birthday-studio-et-hashima-04.jpg",
            "caption": "バースデー",
            "date": "2024.06.11",
            "ar": 0.6652,
            "tags": [
              "birthday"
            ]
          },
          {
            "no": "0140",
            "file": "c/costume-birthday-studio-et-hashima-03.jpg",
            "caption": "バースデー",
            "date": "2024.04.27",
            "ar": 0.6667,
            "tags": [
              "birthday"
            ]
          },
          {
            "no": "0088",
            "file": "c/costume-birthday-studio-et-hashima-02.jpg",
            "caption": "バースデー",
            "date": "2024.02.16",
            "ar": 0.6667,
            "tags": [
              "birthday"
            ]
          },
          {
            "no": "0051",
            "file": "c/costume-birthday-studio-et-hashima-01.jpg",
            "caption": "バースデー",
            "date": "2023.12.10",
            "ar": 1.25,
            "tags": [
              "birthday"
            ]
          },
          {
            "no": "0039",
            "file": "c/costume-photo-studio-et-hashima-01.jpg",
            "caption": "Photo",
            "date": "2023.11.19",
            "ar": 0.6659,
            "tags": [
              "other"
            ]
          },
          {
            "no": "0005",
            "file": "c/costume-birthday-family-studio-et-hashima-01.jpg",
            "caption": "バースデー",
            "date": "2023.08.02",
            "ar": 0.6674,
            "tags": [
              "family",
              "birthday",
              "school"
            ]
          }
        ]
      },
      "plans": [
        {
          "key": "one",
          "name": "One Plan",
          "desc": "「ちょっと気軽に\"いま\"を残したい」 メインのお子様1人のプラン。オプションで家族撮影・きょうだい撮影を追加できます。",
          "tag": "20CUT - 1衣装",
          "detail": {
            "heroImage": "plan-one-studio-et-hashima.jpg",
            "tagline": "ちょっと気軽に \"いま\" を残したい",
            "longDescription": "「ちょっと気軽に \"いま\" を残したい」――メインのお子様お一人のプランです。\n撮影料・編集済みデータ20カット・衣装1着・ヘアメイクがセットになっています。\nオプションで家族撮影・きょうだい撮影も追加いただけます。\nメインのお子様が2人以上いらっしゃる場合は Family Plan をお選びください。\nお子様1人でも、衣装を2着着たい方・カット数を多く残したい方は Family Plan（50カット／衣装2着）をご検討ください。\n\n753（3才・5才・7才）/ お宮参り / 100日祝 / ハーフバースデー / 1才バースデー / 2才以上のバースデー / 入園・入学 / ハーフ成人式 などの撮影メニューに対応しています。",
            "notes": "※土日祝は +¥5,500 となります。\n※メインのお子様が2人以上の場合は Family Plan をお選びください。\n※ご予約は1家族様1枠となります。2世帯で撮影されたい場合は2枠をご予約ください。\n※お宮参りの産着レンタル：当日スタジオ撮影×外レンタル ¥11,000 / 別日外レンタルのみ ¥11,000"
          },
          "variants": [
            {
              "cuts": 20,
              "label": "One Plan（20cut）",
              "price": "¥25,000",
              "duration": "",
              "description": "撮影料 + 撮影データ20cut + 衣装1着 / ヘアメイク（土日祝 +¥5,500）",
              "includes": [
                "撮影料（お子様1名分）",
                "編集済みデータ 20カット",
                "衣装1着",
                "ヘアメイク"
              ],
              "options": [
                {
                  "name": "きょうだい撮影",
                  "price": "¥4,500"
                },
                {
                  "name": "家族撮影",
                  "price": "¥4,500"
                },
                {
                  "name": "撮影料（きょうだい・家族撮影で撮影に入るお子様1人追加につき）",
                  "price": "¥2,200"
                },
                {
                  "name": "＋データ 5cut",
                  "price": "¥4,400"
                },
                {
                  "name": "＋データ 10cut（追加合計は10cutまで）",
                  "price": "¥6,600"
                },
                {
                  "name": "753 撮影料金（753撮影料金カレンダーをご確認ください）",
                  "price": "¥6,600〜"
                },
                {
                  "name": "お宮参り撮影料金",
                  "price": "¥3,300"
                },
                {
                  "name": "ハーフ成人 撮影料金（女児）",
                  "price": "¥15,000"
                },
                {
                  "name": "ハーフ成人 撮影料金（男児）",
                  "price": "¥11,000"
                },
                {
                  "name": "et.Movie（約3分 / 撮影日の2週間前までにご予約ください）",
                  "price": "¥28,000"
                },
                {
                  "name": "Art photo coordinate 1パターン（瓶差し・髪飾り・ランドセルなど）",
                  "price": "¥18,000〜"
                },
                {
                  "name": "追加パターン（1パターンにつき）",
                  "price": "+¥9,000",
                  "sub": true
                },
                {
                  "name": "Art photo coordinate（空間装飾）",
                  "price": "¥28,000〜"
                },
                {
                  "name": "追加パターン（瓶差し・髪飾り・ランドセルなど）",
                  "price": "+¥9,000",
                  "sub": true
                }
              ],
              "gallery": [
                "plan-one-studio-et-hashima.jpg",
                "plan-one-gallery-studio-et-hashima-02.jpg",
                "costume-dress-studio-et-hashima-03.jpg"
              ]
            }
          ]
        },
        {
          "key": "family",
          "name": "Family Plan",
          "desc": "「家族みんなで一緒に撮影したい」 メインのお子様が2人以上のプラン。お子様1人でも、衣装を2着着たい方・カット数を多く残したい方にもおすすめです。",
          "tag": "50CUT - 2衣装",
          "detail": {
            "heroImage": "plan-family-studio-et-hashima.jpg",
            "tagline": "家族みんなで一緒に撮影したい",
            "longDescription": "メインのお子様が2人以上の撮影プランです。\n衣装を2着まで着られるのが Family Plan の大きな特長。着物と洋装など、雰囲気の違う2パターンを1回の撮影で残せます。\nお子様1人でも、衣装を2着着たい方・カット数を多く残したい方には Family Plan がおすすめです（One Plan は20カット／衣装1着、Family Plan は50カット／衣装2着）。\n家族写真・ごきょうだい写真は追加料金なく撮影できます。\n\n753（3才・5才・7才）/ お宮参り / 100日祝 / ハーフバースデー / 1才バースデー / 2才以上のバースデー / 入園・入学 / ハーフ成人式 などの撮影メニューに対応しています。",
            "notes": "※メインのお子様が1人の場合は One Plan もお選びいただけます。衣装2着・50カットをご希望の方は Family Plan のご案内となります。\n※土日祝は +¥5,500 となります。\n※ご予約は1家族様1枠となります。2世帯で撮影されたい場合は2枠をご予約ください。\n※ご家族撮影の場合、ママのヘアセット1回分をサービスで承れます（ママがお着物の場合はヘアセットを承っておりません。撮影までに外部で着付け・ヘアセットのうえお越しください）。\n※お宮参りの産着レンタル：当日スタジオ撮影×外レンタル ¥11,000 / 別日外レンタルのみ ¥11,000"
          },
          "variants": [
            {
              "cuts": 50,
              "label": "Family Plan（50cut）",
              "price": "¥43,000",
              "duration": "",
              "description": "撮影料（お子様1名分）+ 撮影データ50cut + 衣装2着 / ヘアメイク（土日祝 +¥5,500）",
              "includes": [
                "撮影料（お子様1名分）",
                "編集済みデータ 50カット",
                "衣装2着（1着でも可）",
                "ヘアメイク",
                "家族撮影・きょうだい撮影 込み"
              ],
              "options": [
                {
                  "name": "撮影料（きょうだい・家族撮影で撮影に入るお子様1人追加につき）",
                  "price": "¥2,200"
                },
                {
                  "name": "753 撮影料金（753撮影料金カレンダーをご確認ください）",
                  "price": "¥6,600〜"
                },
                {
                  "name": "お宮参り撮影料金",
                  "price": "¥3,300"
                },
                {
                  "name": "ハーフ成人 撮影料金（女児）",
                  "price": "¥15,000"
                },
                {
                  "name": "ハーフ成人 撮影料金（男児）",
                  "price": "¥11,000"
                },
                {
                  "name": "et.Movie（約3分 / 撮影日の2週間前までにご予約ください）",
                  "price": "¥28,000"
                },
                {
                  "name": "Art photo coordinate 1パターン（瓶差し・髪飾り・ランドセルなど）",
                  "price": "¥18,000〜"
                },
                {
                  "name": "追加パターン（1パターンにつき）",
                  "price": "+¥9,000",
                  "sub": true
                },
                {
                  "name": "Art photo coordinate（空間装飾）",
                  "price": "¥28,000〜"
                },
                {
                  "name": "追加パターン（瓶差し・髪飾り・ランドセルなど）",
                  "price": "+¥9,000",
                  "sub": true
                }
              ],
              "gallery": [
                "goods-studio-et-hashima-02.jpg",
                "plan-family-gallery-studio-et-hashima-02.jpg",
                "plan-family-gallery-studio-et-hashima-03.jpg"
              ]
            }
          ]
        },
        {
          "key": "maternity",
          "name": "Maternity Plan",
          "desc": "「もうすぐ会える喜びを残したい」 ママの\"好き\"を詰め込めるマタニティプラン。",
          "tag": "20CUT - 衣装1〜2着",
          "detail": {
            "heroImage": "plan-maternity-studio-et-hashima.jpg",
            "tagline": "もうすぐ会える喜びを残したい",
            "longDescription": "ママの\"好き\"を詰め込めるマタニティプランです。\n撮影料・編集済みデータ20カット・マタニティ衣装1着〜2着・ヘアセットがセットになっています。",
            "notes": "※土日祝は +¥5,500 となります。\n※マタニティ衣装のインナーはご自身でご用意をお願いします。\n※表示価格はすべて税込です。\n※メイクはご自身でお願いしております。"
          },
          "variants": [
            {
              "cuts": 20,
              "label": "Maternity Plan（20cut）",
              "price": "¥45,000",
              "duration": "",
              "description": "撮影料 + 撮影データ20cut + マタニティ衣装1着〜2着 / ヘアセット（土日祝 +¥5,500）",
              "includes": [
                "撮影料",
                "編集済みデータ 20カット",
                "マタニティ衣装1着〜2着（インナーはご自身でご用意）",
                "ヘアセット"
              ],
              "options": [
                {
                  "name": "撮影料（撮影に入るお子様1人追加につき）",
                  "price": "¥2,200"
                },
                {
                  "name": "＋データ 5cut",
                  "price": "¥5,000"
                },
                {
                  "name": "＋データ 10cut（追加合計は10cutまで）",
                  "price": "¥9,000"
                },
                {
                  "name": "Flower Art（生花）1着",
                  "price": "¥5,500〜"
                },
                {
                  "name": "Flower Art（生花）2着",
                  "price": "¥8,800〜"
                },
                {
                  "name": "et. Movie（約3分 / 撮影日の2週間前までにご予約ください）",
                  "price": "¥28,000"
                }
              ],
              "gallery": [
                "plan-maternity-studio-et-hashima.jpg"
              ]
            }
          ]
        },
        {
          "key": "furisode",
          "name": "Furisode Plan",
          "desc": "「ハタチのあなたらしさを大切にしたい」 成人式の前撮り・後撮りプラン。et. だから残せる、新しい振袖写真の形です。",
          "tag": "10CUT - USB付き",
          "detail": {
            "heroImage": "plan-furisode-studio-et-hashima.jpg",
            "tagline": "ハタチのあなたらしさを大切にしたい",
            "longDescription": "成人式の前撮り・後撮りプランです。\n決まった従来の形より、ハタチのあなたらしさを大切にしたい。et. だから残せる、新しい振袖写真の形です。\n撮影料・編集済みデータ10カット（USB付き）がセットになっています。\n振袖のレンタル・着付け・ヘアセットは承っておりません。着付け・ヘアセットを済ませた状態でご来店ください。",
            "notes": "※土日祝は +¥5,500 となります。\n※衣装レンタルはございません。着付け・ヘアセットはすべて済ませた状態でご来店をお願いします。\n※表示価格はすべて税込です。"
          },
          "variants": [
            {
              "cuts": 10,
              "label": "Furisode Plan（10cut）",
              "price": "¥25,500",
              "duration": "",
              "description": "撮影料 + 撮影データ10cut（USB付き）（土日祝 +¥5,500）",
              "includes": [
                "撮影料",
                "編集済みデータ 10カット（USB付き）"
              ],
              "options": [
                {
                  "name": "5cut データ追加",
                  "price": "¥8,000"
                },
                {
                  "name": "10cut データ追加",
                  "price": "¥15,000"
                },
                {
                  "name": "兄弟撮影（撮影に入るお子様1人追加につき 撮影料 +¥2,200）",
                  "price": "¥5,500"
                },
                {
                  "name": "家族撮影（撮影に入るお子様1人追加につき 撮影料 +¥2,200）",
                  "price": "¥5,500"
                },
                {
                  "name": "Flower Art（生花）",
                  "price": "¥5,500〜"
                },
                {
                  "name": "et. Movie（約3分 / 撮影日の2週間前までにご予約ください）",
                  "price": "¥28,000"
                }
              ],
              "gallery": [
                "plan-furisode-studio-et-hashima.jpg"
              ]
            }
          ]
        }
      ],
      "goods": {
        "heading": "Goods",
        "body": "想い出を形に残せるオリジナルグッズをご用意しています。単品のほか、当日限定のお得なセットメニューもございます。\n※価格はすべて税込です。納期は写真決定から約2ヵ月後になります。",
        "items": [
          {
            "file": "goods-metal-photo-frame-studio-et-hashima-04.jpg",
            "name": "メタルフォトフレーム",
            "price": "¥9,900〜",
            "desc": "特殊表面処理されたアルミ製のメタル素材に転写印刷したフレーム。高い耐久性と、優れた発色・深みのある光沢感が特徴です。専用のアクリルスタンド付き。\n15Q(15.2×15.2cm) ¥9,900 ／ 17T(12.7×17.7cm) ¥9,900 ／ 25T(20.3×25.4cm) ¥14,900 ／ 35T(27.9×35.5cm) ¥19,900"
          },
          {
            "file": "goods-album-studio-et-hashima-05.jpg",
            "name": "アルバム",
            "price": "¥19,000〜",
            "desc": "飽きのこないシンプルなデザインと手に取りやすいサイズ感にこだわった一冊。ハードカバー仕様で専用ケース付き、表紙にお名前を入れることもできます。\nハーフレター(21.6×17.0cm) 10P ¥19,000 ／ 20P ¥23,000（20Pは50cut Plan限定）\nレター(28.8×22.4cm) 10P ¥34,800 ／ 20P ¥39,800（20Pは50cut Plan限定）\nオプション：ネーム入り ¥1,000"
          },
          {
            "file": "goods-key-ring-studio-et-hashima-06.jpg",
            "name": "キーリング",
            "price": "¥3,800〜",
            "desc": "イタリアから輸入した本革を使用し、写真フレームは一点ずつ削り出しました。お気に入りの一枚を入れたプレートを差し込んで、いつも持ち歩けます。\n全10色：Black／Milk／Cinnamon／Sakura／Momo／Cocoa／Caramel／Oimo／Maccha／Blueberry\n刻印なし ¥3,800 ／ 刻印あり ¥4,800（大文字アルファベット最大7文字・記号は「.」「&」が使用できます）"
          },
          {
            "file": "goods-usb-studio-et-hashima-07.jpg",
            "name": "USB（写真データ）",
            "price": "¥3,300",
            "desc": "ご購入いただいた写真データを1つにまとめて保管できます。飾りたくなる専用ケース付きなので、祖父母へのプレゼントにも。当日お渡しいたします。"
          },
          {
            "file": "goods-first-set-studio-et-hashima-08.jpg",
            "name": "First set",
            "price": "¥19,900",
            "desc": "想い出を3つのカタチに残せる、はじめての方におすすめなセット（¥2,000 off）。\n・メタルフォトフレーム【17T】1個\n・キーリング（刻印なし）2個\n・スライドショー"
          },
          {
            "file": "goods-decorate-set-studio-et-hashima-09.jpg",
            "name": "Decorate set",
            "price": "¥29,900",
            "desc": "大人気のメタルフォトフレームが3個ついた、お家に飾るセット（¥4,200 off）。\n・メタルフォトフレーム【15Q】【17T】から3個\n・スライドショー"
          },
          {
            "file": "goods-gift-set-studio-et-hashima-10.jpg",
            "name": "Gift set",
            "price": "¥39,900",
            "desc": "いまの姿をカタチに残して、プレゼントできるセット（¥4,200 off）。\n・メタルフォトフレーム【17T】1個\n・キーリング（刻印なし）4個\n・アルバム ハーフレター 10ページ"
          },
          {
            "file": "goods-treasure-set-studio-et-hashima-11.jpg",
            "name": "Treasure set",
            "price": "¥47,000",
            "desc": "あれもこれも悩んでしまう方の、とてもお得なセット（¥4,500 off）。\n・メタルフォトフレーム【17T】1個／【25T】1個\n・アルバム ハーフレター 10ページ\n・スライドショー\n・USB 1個"
          }
        ]
      },
      "calendar": {
        "heading": "Calendar",
        "body": "753撮影の料金カレンダーです。\nシーズンや曜日によって撮影料金が変動します。\n最新の空き状況は予約ページよりご確認ください。",
        "embedUrl": "",
        "note": "※A / B / C は753撮影料金の区分です。 / ※定休日：水曜・木曜 / 撮影は完全予約制となっております。 / ※年末年始（12/28〜1/4）は休業いたします。",
        "priceMap": {
          "2026-01": {
            "b": [
              5,
              6,
              9,
              16,
              19,
              20,
              23,
              26,
              27
            ],
            "c": [
              7,
              10,
              11,
              12,
              13,
              17,
              18,
              24,
              25,
              30,
              31
            ]
          },
          "2026-02": {
            "a": [
              2,
              3,
              6,
              9,
              12,
              16,
              17,
              20,
              24,
              27
            ],
            "b": [
              1,
              7,
              8,
              11,
              14,
              15,
              21,
              22,
              23,
              28
            ]
          },
          "2026-03": {
            "a": [
              2,
              3,
              6,
              9,
              10,
              13,
              16,
              17,
              23,
              24,
              27,
              30,
              31
            ],
            "b": [
              1,
              7,
              8,
              14,
              15,
              20,
              21,
              22,
              28,
              29
            ]
          },
          "2026-04": {
            "a": [
              3,
              6,
              7,
              10,
              13,
              14,
              17,
              20,
              21,
              24,
              27,
              28,
              30
            ],
            "b": [
              4,
              5,
              11,
              12,
              18,
              19,
              25,
              26,
              29
            ]
          },
          "2026-05": {
            "a": [
              11,
              12,
              15,
              18,
              19,
              22,
              25,
              26,
              29
            ],
            "b": [
              2,
              3,
              4,
              5,
              6,
              9,
              10,
              16,
              17,
              23,
              24,
              30,
              31
            ]
          },
          "2026-06": {
            "a": [
              1,
              2,
              5,
              8,
              9,
              12,
              15,
              16,
              19,
              22,
              23,
              26,
              29,
              30
            ],
            "b": [
              6,
              7,
              13,
              14,
              20,
              21,
              27,
              28
            ]
          },
          "2026-07": {
            "a": [
              3,
              6,
              7,
              10,
              13,
              14,
              17,
              21,
              24,
              27,
              28,
              31
            ],
            "b": [
              4,
              5,
              11,
              12,
              18,
              19,
              20,
              25,
              26
            ]
          },
          "2026-08": {
            "a": [
              3,
              4,
              7,
              10,
              14,
              17,
              18,
              21,
              24,
              25,
              28,
              31
            ],
            "b": [
              1,
              2,
              8,
              9,
              11,
              15,
              16,
              22,
              23,
              29,
              30
            ]
          },
          "2026-09": {
            "b": [
              1,
              4,
              5,
              7,
              8,
              11,
              12,
              16,
              17,
              19,
              26,
              28,
              29
            ],
            "c": [
              6,
              13,
              14,
              20,
              21,
              22,
              23,
              27
            ]
          },
          "2026-10": {
            "b": [
              5,
              7,
              16,
              20,
              23,
              24,
              26,
              27,
              30
            ],
            "c": [
              2,
              3,
              4,
              8,
              10,
              11,
              12,
              13,
              17,
              18,
              19,
              25,
              31
            ]
          },
          "2026-11": {
            "b": [
              2,
              9,
              13,
              17,
              20,
              24,
              27,
              30
            ],
            "c": [
              1,
              3,
              6,
              7,
              8,
              10,
              14,
              15,
              16,
              21,
              22,
              23,
              28,
              29
            ]
          },
          "2026-12": {
            "b": [
              1,
              7,
              10,
              14,
              18,
              22
            ],
            "c": [
              4,
              5,
              6,
              9,
              12,
              13,
              15,
              19,
              20,
              21,
              25,
              26,
              27
            ]
          },
          "2027-01": {
            "b": [
              5,
              6,
              8,
              12,
              15,
              18,
              19,
              22,
              25,
              26,
              29
            ],
            "c": [
              9,
              10,
              11,
              16,
              17,
              23,
              24,
              30,
              31
            ]
          },
          "2027-02": {
            "a": [
              1,
              2,
              5,
              8,
              10,
              15,
              16,
              19,
              22,
              26
            ],
            "b": [
              6,
              7,
              11,
              13,
              14,
              20,
              21,
              23,
              27,
              28
            ]
          },
          "2027-03": {
            "a": [
              1,
              2,
              5,
              8,
              9,
              12,
              15,
              16,
              19,
              23,
              26,
              29,
              30
            ],
            "b": [
              6,
              7,
              13,
              14,
              20,
              21,
              22,
              27,
              28
            ]
          }
        }
      },
      "reservation": {
        "heading": "Reservation",
        "body": "ご予約はSTORES予約（オンライン）にて承っております。\n753のお詣り日着物レンタルも受付中です。",
        "formUrl": "https://studio-et.stores.jp/reserve/hashima/733693",
        "note": "ご予約後、7営業日以内に確認のお電話を差し上げます。",
        "blocks": [
          {
            "mark": "A",
            "title": "撮影予約について",
            "bookingUrl": "https://studio-et.stores.jp/reserve/hashima/733693",
            "bookingLabel": "撮影のご予約はこちら",
            "plansUrl": "plans.html",
            "plansLabel": "撮影プラン・料金の詳細について",
            "calendarUrl": "calendar.html#omairi",
            "calendarLabel": "753お詣り日カレンダーはこちら",
            "notes": [
              "ご予約はSTORES予約サイトで承ります。ご希望日時を選択後、撮影プラン（One / Family / Maternity / Furisode）と撮影メニュー（753・お宮参り・バースデー・入園入学など）をアンケート形式でお選びいただきます。",
              "予約受付：撮影日の3ヶ月前の20日 21:00 から、撮影日の12時間前まで。",
              "日程変更・キャンセルは撮影日の3日前のご予約時間まで、予約サイトからお手続きいただけます。",
              "ご予約後、7営業日以内に確認のお電話（050-1751-2601）を差し上げます。（水曜・木曜は定休日をいただいております）",
              "ご予約は1家族様1枠でお願いいたします。",
              "ご不明な点は Instagram DM・LINE でお問い合わせいただけます。",
              {
                "text": "キャンセルポリシー",
                "sub": "ご予約後はキャンセルポリシーが適用されます。事前にご確認をお願いいたします。",
                "link": {
                  "href": "./cancel-policy.html",
                  "label": "キャンセルポリシーはこちら →"
                }
              }
            ]
          },
          {
            "mark": "B",
            "title": "753お詣り日予約について",
            "bookingUrl": "https://studio-et.stores.jp/reserve/hashima/2688037",
            "bookingLabel": "お詣り日のご予約はこちら",
            "plansUrl": "reservation.html#omairi-plan",
            "plansLabel": "お詣りプラン・料金の詳細について",
            "calendarUrl": "calendar.html#omairi",
            "calendarLabel": "753お詣り日カレンダーはこちら",
            "notes": [
              "スタジオ撮影×お詣り着物レンタルのセットプランです。スタジオ撮影日と神社へお詣りに行く日の2日間をご予約いただき、各日違うお着物をお選びいただけます。",
              "撮影がお済みでない方は、上記Aの撮影予約も併せてお取りください。（撮影予約は撮影日の3ヶ月前の20日 21:00 に受付開始）",
              "お詣り日予約の受付：2026年5月1日(金) 21:00 〜。予約サイトからご予約いただけるのは2026年9月〜12月のお詣り日です。2027年1月〜3月など、それ以外の日程はお電話・Instagram DM・LINEへお問い合わせください。",
              "お詣り日・対象スタジオ撮影期間：2026年4月1日〜2027年3月31日（前撮り・後撮りどちらも対象）。",
              "予約受付は24時間前まで。日程変更・キャンセルは予約日時の2日前まで、予約サイトからお手続きいただけます。",
              "お詣りに行かれる神社はお客様でお選びいただけます（神社へのスタッフ同行はありません）。お着物は当日ご来店時にお選びいただき、お出かけ当日17時までにスタジオへご返却をお願いします。"
            ]
          }
        ],
        "omairiPlan": {
          "title": "スタジオ撮影 × お詣り着物レンタルプラン",
          "description": "スタジオ撮影とお詣り着物レンタルがセットになった753お詣りプランです。\n撮影日とお詣り日でそれぞれお好きなお着物をお選びいただけます。\nお日にちの組み合わせ次第で料金が変わります。",
          "includes": "スタジオ撮影 / お着物2着 / 着付け2日分 / ヘアメイク2日分 / クリーニング込",
          "basePlan": "One plan（20cut） / Family plan（50cut）",
          "periods": [
            "2026年 4月〜9月",
            "2026年 10月〜12月",
            "2027年 1月〜3月"
          ],
          "rows": [
            {
              "label": "平日",
              "sublabel": "お子様1人追加料金",
              "prices": [
                "¥20,000 (¥18,000)",
                "¥24,000 (¥22,000)",
                "¥22,000 (¥20,000)"
              ]
            },
            {
              "label": "土日祝日大安",
              "sublabel": "お子様1人追加料金",
              "prices": [
                "¥25,000 (¥23,000)",
                "¥29,000 (¥27,000)",
                "¥27,000 (¥25,000)"
              ]
            }
          ],
          "example": "【お詣りセットプラン料金例】撮影5月平日／お詣り10月平日／お子様1人の場合：Family plan ¥43,000 + 753撮影料金 ¥6,600 + お詣り着物レンタル料金 ¥24,000 ＝ 合計 ¥73,600"
        }
      },
      "cancelPolicy": {
        "heading": "Cancellation Policy",
        "body": "撮影のご予約をいただいた後、キャンセルされる場合は下記の通り料金が発生いたします。\nご予約前に必ずご確認ください。",
        "items": [
          {
            "when": "撮影日の8日前まで",
            "fee": "無料（予約サイトから日程変更・キャンセル可能）"
          },
          {
            "when": "撮影日の7日前〜4日前",
            "fee": "基本プラン料金の 30%"
          },
          {
            "when": "撮影日の3日前〜前日",
            "fee": "基本プラン料金の 50%"
          },
          {
            "when": "撮影日当日",
            "fee": "基本プラン料金の 100%"
          },
          {
            "when": "Art photo coordinate（撮影日の7日前から）",
            "fee": "オプション料金の半額（¥9,000〜）"
          }
        ],
        "note": "お客様都合のキャンセル（体調不良を含む）は、理由を問わずキャンセル料金の対象となります。撮影・et.Movieのキャンセルは、1ヶ月以内の空き枠で日程調整にご協力いただける場合、予約振替1回無料です。キャンセル料金は次回ご来店時のお支払い、または銀行振込（振込手数料はお客様ご負担）にてお願いいたします。"
      },
      "qa": {
        "heading": "Q & A",
        "body": "よくいただくご質問をまとめました。\nその他のご質問はお気軽にお問い合わせください。",
        "items": [
          {
            "q": "何歳から何歳までが撮影料の対象になりますか？",
            "a": "撮影料は、1ヶ月のお子さまから18歳までが対象です。<br>なお、生後1ヶ月未満のお子さまの撮影はご遠慮いただいておりますので、ご了承ください。"
          },
          {
            "q": "撮影時間はどれくらいですか？",
            "a": "撮影自体は約30〜90分が目安です（プランにより前後します）。ご来店からお帰りまでは2〜3時間ほどをみておいてください。お子さまの様子を見ながら柔軟に進めます。"
          },
          {
            "q": "兄弟での撮影は可能ですか？",
            "a": "可能です。ご予約時に人数をお知らせください。追加料金が発生する場合があります。"
          },
          {
            "q": "ニューボーン撮影はできますか？",
            "a": "申し訳ございませんが、ニューボーン撮影は承っておりません。"
          },
          {
            "q": "ペットと一緒に撮影できますか？",
            "a": "申し訳ございませんが、ペットとの撮影は承っておりません。"
          },
          {
            "q": "Family Plan の撮影枚数を増やすことはできますか？",
            "a": "申し訳ございませんが、Family Plan の撮影枚数を追加することはできません。"
          },
          {
            "q": "衣装は持ち込めますか？",
            "a": "はい、お気に入りの衣装をお持ち込みいただけます。スタジオの衣装と組み合わせることも可能です。"
          },
          {
            "q": "持ち込みの着物で着付け・撮影はできますか？",
            "a": "はい、可能です。<br>ご来店前に一度お子さまに着物を羽織っていただき、袖の長さが合っているか、肩上げがされているかをご確認ください。<br>また、結び帯のお着物は当店では着付けを承ることができませんので、あらかじめご了承ください。"
          },
          {
            "q": "着物を遠方までレンタルすることはできますか？",
            "a": "申し訳ございませんが、着物の遠方へのレンタルは承っておりません。"
          },
          {
            "q": "カジュアル衣装は何cmまで用意がありますか？",
            "a": "カジュアル衣装は、120cmくらいまでご用意しております。<br>120cmを超えるサイズのお子さまにつきましては、お洋服のお持ち込みをお願いいたします。"
          },
          {
            "q": "日本髪のヘアセットは可能ですか？",
            "a": "日本髪 / 桃割れ のヘアセットは承っておりません。"
          },
          {
            "q": "髪飾りはありますか？",
            "a": "当店でご用意がございます。髪飾りのお持ち込みも可能です。"
          },
          {
            "q": "大人の着物着付け・ヘアセットは可能ですか？",
            "a": "大人の方の着付け・ヘアセットは承っておりません。\nご希望の場合は、撮影までにお着付け・ヘアセットを行ってからご来店ください。"
          },
          {
            "q": "スタジオで用意した生花を髪飾りとして付けてもらうことはできますか？",
            "a": "申し訳ございませんが、スタジオでご用意している生花を髪飾りとして使用することは承っておりません。<br>ご希望の場合は、Art photo coordinate のオプションを追加してください。"
          },
          {
            "q": "生花を持ち込んで髪飾りとして付けてもらうことはできますか？",
            "a": "申し訳ございませんが、生花のお持ち込みはご遠慮いただいております。<br>ご希望の場合は、Art photo coordinate のオプションを追加してください。"
          },
          {
            "q": "造花を持ち込んで、髪飾りや瓶差しのように飾ることはできますか？",
            "a": "髪飾りとして使用する場合は、髪に付けられるピンなどが付いた状態で、2〜3輪程度であれば可能です。<br>ただし、Art photo coordinate の髪飾りと同じようなスタイリングでのご用意はできませんので、あらかじめご了承ください。<br>また、造花を瓶差しのようにセッティングすることはできません。花瓶の貸し出しも行っておりませんので、ご了承ください。"
          },
          {
            "q": "Art photo coordinate のお花は、品種を指定できますか？",
            "a": "お花のお色味についてはご希望をお伺いしております。<br>ただし、お花の仕入れ状況などにより、品種のご指定は承っておりませんので、ご了承ください。"
          },
          {
            "q": "Art photo coordinate で使用したお花は、撮影後に持ち帰ることはできますか？",
            "a": "申し訳ございませんが、撮影後のお花のお持ち帰りはご遠慮いただいております。<br>なお、撮影で使用したお花を他のお客さまの撮影で再利用することはございませんので、ご安心ください。"
          },
          {
            "q": "スマッシュケーキはできますか？",
            "a": "はい、可能です。追加オプションとして ¥5,500 で承っております。<br>ただし、以下の点についてあらかじめご了承ください。<br>・撮影時間は 14:30〜 の撮影枠のみご案内可能です。<br>・スマッシュケーキの撮影時は、お持ち込みのお洋服で撮影いたします。<br>・お持ち込みのお洋服は、衣装1着分としてカウントさせていただきます。<br>・ケーキを保管する場所がないため、保冷バッグをご持参ください。<br>・撮影後に洗い流せる場所がないため、タオルやウェットシートなどを多めにご用意ください。<br><br>【お持ち物】<br>・ケーキ<br>・ケーキを乗せる台またはお皿（撮影でも使用させていただきます）<br>・お洋服<br>・タオル・ウェットシート<br>・レジャーシート<br>・スマッシュケーキの際に床に敷く布<br><br>床に敷く布は、150cm×120cm以上の大きさをご用意ください。布・シーツなど、扱いやすいもので大丈夫です。<br>スタジオの雰囲気に合わせやすいよう、白やベージュ系のお色味がおすすめです。"
          },
          {
            "q": "撮影中に動画を撮影することはできますか？",
            "a": "はい、スマートフォンや携帯電話での動画撮影は可能です。<br>ご家族の思い出として、ぜひ動画もお楽しみください。"
          },
          {
            "q": "一眼レフやミラーレスカメラ、ビデオカメラなどを持ち込んで撮影できますか？",
            "a": "安全面の都合上、一眼レフ・ミラーレスカメラ・ビデオカメラなどのお持ち込みはご遠慮いただいております。<br>撮影中はお客さまやスタッフの出入りがあり、カメラとの接触などによる事故を防ぐため、ご理解とご協力をお願いいたします。"
          },
          {
            "q": "小物は持ち込めますか？",
            "a": "はい、可能です。お子さまのお気に入りのおもちゃや思い出の品など、ぜひお持ち込みください。<br>ただし、生花・なまもの・壊れやすいものにつきましては、安全面や衛生面の都合上、お持ち込みをご遠慮いただいております。"
          },
          {
            "q": "雨天時はどうなりますか？",
            "a": "屋内スタジオでの撮影のため、天候に関わらず予定通り行えます。"
          },
          {
            "q": "撮影データはどのように納品されますか？",
            "a": "撮影後、フォトグラファーがお写真のセレクトから編集まで行い、当日中にお客さまのスマートフォンへお送りいたします。<br>スムーズにデータをお受け取りいただけるよう、事前にスマートフォンの空き容量を確保していただきますようお願いいたします。<br>アルバムやフォトフレームなどの商品は、後日のお届けとなります。"
          },
          {
            "q": "撮影後、自分で写真を選ぶことはできますか？",
            "a": "当日は数百枚のお写真を撮影するため、フォトグラファーがセレクトしたお写真を納品いたします。<br>お客さまご自身でのお写真選びは承っておりませんので、あらかじめご了承ください。"
          },
          {
            "q": "ギガファイル便でデータを送ってもらったり、持ち込んだUSBにデータを入れてもらったりできますか？",
            "a": "申し訳ございませんが、ギガファイル便でのデータ送信や、お持ち込みいただいたUSBへのデータ保存は承っておりません。<br>USBをご希望の場合は、当店でも ¥3,300 でUSBをご用意しております。ご購入いただいた場合は、そちらに撮影データを入れてお渡しいたします。"
          },
          {
            "q": "撮影当日に商品を購入しなかった場合、後日購入することはできますか？",
            "a": "はい、可能です。後日、オンラインストアからご購入いただけます。<br>ただし、セット商品につきましては撮影当日限定の商品となりますので、あらかじめご了承ください。"
          },
          {
            "q": "事前に衣装やスタジオを見学することはできますか？",
            "a": "はい、可能です。事前のご予約が必要となります。<br>見学は 16:00 または 16:30 の時間帯で承っております。ご希望の場合は、事前にお問い合わせください。"
          },
          {
            "q": "駐車場はありますか？",
            "a": "スタジオ前にお客様専用駐車場をご用意しております。（駐車台数に限りがございます。）"
          },
          {
            "q": "お詣りの料金は撮影料金とは別ですか？",
            "a": "撮影料金（One Plan または Family Plan）＋ お詣り料金となります。両日のご予約をお願いいたします。"
          },
          {
            "q": "お詣り日の予約と撮影日の予約は両方必要ですか？",
            "a": "お詣りセットプランをご希望の場合は、お詣り日とスタジオ撮影日の2つご予約を取っていただく必要があります。<br>お詣り日のご予約はこちら → <a href=\"https://studio-et.stores.jp/reserve/hashima/2688037\" target=\"_blank\" rel=\"noopener\">お詣り日予約ページ</a><br>撮影のご予約はこちら → <a href=\"https://studio-et.stores.jp/reserve/hashima/733693\" target=\"_blank\" rel=\"noopener\">撮影予約ページ</a>"
          },
          {
            "q": "お詣りのロケ撮影はできますか？",
            "a": "基本的には神社へのスタッフの同行・撮影は行っておりません。ご希望の場合はお問い合わせください。"
          },
          {
            "q": "撮影はせず、お詣り日のレンタルのみはできますか？",
            "a": "可能です。ご希望の場合はお問い合わせください。"
          },
          {
            "q": "着物の返却は翌日に延長できますか？",
            "a": "着物の返却は当日の17時までにお願いいたします。1泊などの延長貸出しは行っておりません。渋滞などで返却が遅れそうな場合は必ずご連絡をお願いいたします。"
          }
        ],
        "categories": [
          {
            "title": "撮影・料金について",
            "items": [
              {
                "q": "何歳から何歳までが撮影料の対象になりますか？",
                "a": "撮影料は、1ヶ月のお子さまから18歳までが対象です。<br>なお、生後1ヶ月未満のお子さまの撮影はご遠慮いただいておりますので、ご了承ください。"
              },
              {
                "q": "撮影時間はどれくらいですか？",
                "a": "撮影自体は約30〜90分が目安です（プランにより前後します）。ご来店からお帰りまでは2〜3時間ほどをみておいてください。お子さまの様子を見ながら柔軟に進めます。"
              },
              {
                "q": "兄弟での撮影は可能ですか？",
                "a": "可能です。ご予約時に人数をお知らせください。追加料金が発生する場合があります。"
              },
              {
                "q": "ニューボーン撮影はできますか？",
                "a": "申し訳ございませんが、ニューボーン撮影は承っておりません。"
              },
              {
                "q": "ペットと一緒に撮影できますか？",
                "a": "申し訳ございませんが、ペットとの撮影は承っておりません。"
              },
              {
                "q": "Family Plan の撮影枚数を増やすことはできますか？",
                "a": "申し訳ございませんが、Family Plan の撮影枚数を追加することはできません。"
              }
            ]
          },
          {
            "title": "衣装・スタイリングについて",
            "items": [
              {
                "q": "衣装は持ち込めますか？",
                "a": "はい、お気に入りの衣装をお持ち込みいただけます。スタジオの衣装と組み合わせることも可能です。"
              },
              {
                "q": "持ち込みの着物で着付け・撮影はできますか？",
                "a": "はい、可能です。<br>ご来店前に一度お子さまに着物を羽織っていただき、袖の長さが合っているか、肩上げがされているかをご確認ください。<br>また、結び帯のお着物は当店では着付けを承ることができませんので、あらかじめご了承ください。"
              },
              {
                "q": "着物を遠方までレンタルすることはできますか？",
                "a": "申し訳ございませんが、着物の遠方へのレンタルは承っておりません。"
              },
              {
                "q": "カジュアル衣装は何cmまで用意がありますか？",
                "a": "カジュアル衣装は、120cmくらいまでご用意しております。<br>120cmを超えるサイズのお子さまにつきましては、お洋服のお持ち込みをお願いいたします。"
              },
              {
                "q": "日本髪のヘアセットは可能ですか？",
                "a": "日本髪 / 桃割れ のヘアセットは承っておりません。"
              },
              {
                "q": "髪飾りはありますか？",
                "a": "当店でご用意がございます。髪飾りのお持ち込みも可能です。"
              },
              {
                "q": "大人の着物着付け・ヘアセットは可能ですか？",
                "a": "大人の方の着付け・ヘアセットは承っておりません。\nご希望の場合は、撮影までにお着付け・ヘアセットを行ってからご来店ください。"
              },
              {
                "q": "スタジオで用意した生花を髪飾りとして付けてもらうことはできますか？",
                "a": "申し訳ございませんが、スタジオでご用意している生花を髪飾りとして使用することは承っておりません。<br>ご希望の場合は、Art photo coordinate のオプションを追加してください。"
              },
              {
                "q": "生花を持ち込んで髪飾りとして付けてもらうことはできますか？",
                "a": "申し訳ございませんが、生花のお持ち込みはご遠慮いただいております。<br>ご希望の場合は、Art photo coordinate のオプションを追加してください。"
              },
              {
                "q": "造花を持ち込んで、髪飾りや瓶差しのように飾ることはできますか？",
                "a": "髪飾りとして使用する場合は、髪に付けられるピンなどが付いた状態で、2〜3輪程度であれば可能です。<br>ただし、Art photo coordinate の髪飾りと同じようなスタイリングでのご用意はできませんので、あらかじめご了承ください。<br>また、造花を瓶差しのようにセッティングすることはできません。花瓶の貸し出しも行っておりませんので、ご了承ください。"
              },
              {
                "q": "Art photo coordinate のお花は、品種を指定できますか？",
                "a": "お花のお色味についてはご希望をお伺いしております。<br>ただし、お花の仕入れ状況などにより、品種のご指定は承っておりませんので、ご了承ください。"
              },
              {
                "q": "Art photo coordinate で使用したお花は、撮影後に持ち帰ることはできますか？",
                "a": "申し訳ございませんが、撮影後のお花のお持ち帰りはご遠慮いただいております。<br>なお、撮影で使用したお花を他のお客さまの撮影で再利用することはございませんので、ご安心ください。"
              }
            ]
          },
          {
            "title": "撮影内容・お持ち込みについて",
            "items": [
              {
                "q": "スマッシュケーキはできますか？",
                "a": "はい、可能です。追加オプションとして ¥5,500 で承っております。<br>ただし、以下の点についてあらかじめご了承ください。<br>・撮影時間は 14:30〜 の撮影枠のみご案内可能です。<br>・スマッシュケーキの撮影時は、お持ち込みのお洋服で撮影いたします。<br>・お持ち込みのお洋服は、衣装1着分としてカウントさせていただきます。<br>・ケーキを保管する場所がないため、保冷バッグをご持参ください。<br>・撮影後に洗い流せる場所がないため、タオルやウェットシートなどを多めにご用意ください。<br><br>【お持ち物】<br>・ケーキ<br>・ケーキを乗せる台またはお皿（撮影でも使用させていただきます）<br>・お洋服<br>・タオル・ウェットシート<br>・レジャーシート<br>・スマッシュケーキの際に床に敷く布<br><br>床に敷く布は、150cm×120cm以上の大きさをご用意ください。布・シーツなど、扱いやすいもので大丈夫です。<br>スタジオの雰囲気に合わせやすいよう、白やベージュ系のお色味がおすすめです。"
              },
              {
                "q": "撮影中に動画を撮影することはできますか？",
                "a": "はい、スマートフォンや携帯電話での動画撮影は可能です。<br>ご家族の思い出として、ぜひ動画もお楽しみください。"
              },
              {
                "q": "一眼レフやミラーレスカメラ、ビデオカメラなどを持ち込んで撮影できますか？",
                "a": "安全面の都合上、一眼レフ・ミラーレスカメラ・ビデオカメラなどのお持ち込みはご遠慮いただいております。<br>撮影中はお客さまやスタッフの出入りがあり、カメラとの接触などによる事故を防ぐため、ご理解とご協力をお願いいたします。"
              },
              {
                "q": "小物は持ち込めますか？",
                "a": "はい、可能です。お子さまのお気に入りのおもちゃや思い出の品など、ぜひお持ち込みください。<br>ただし、生花・なまもの・壊れやすいものにつきましては、安全面や衛生面の都合上、お持ち込みをご遠慮いただいております。"
              },
              {
                "q": "雨天時はどうなりますか？",
                "a": "屋内スタジオでの撮影のため、天候に関わらず予定通り行えます。"
              }
            ]
          },
          {
            "title": "撮影データ・商品について",
            "items": [
              {
                "q": "撮影データはどのように納品されますか？",
                "a": "撮影後、フォトグラファーがお写真のセレクトから編集まで行い、当日中にお客さまのスマートフォンへお送りいたします。<br>スムーズにデータをお受け取りいただけるよう、事前にスマートフォンの空き容量を確保していただきますようお願いいたします。<br>アルバムやフォトフレームなどの商品は、後日のお届けとなります。"
              },
              {
                "q": "撮影後、自分で写真を選ぶことはできますか？",
                "a": "当日は数百枚のお写真を撮影するため、フォトグラファーがセレクトしたお写真を納品いたします。<br>お客さまご自身でのお写真選びは承っておりませんので、あらかじめご了承ください。"
              },
              {
                "q": "ギガファイル便でデータを送ってもらったり、持ち込んだUSBにデータを入れてもらったりできますか？",
                "a": "申し訳ございませんが、ギガファイル便でのデータ送信や、お持ち込みいただいたUSBへのデータ保存は承っておりません。<br>USBをご希望の場合は、当店でも ¥3,300 でUSBをご用意しております。ご購入いただいた場合は、そちらに撮影データを入れてお渡しいたします。"
              },
              {
                "q": "撮影当日に商品を購入しなかった場合、後日購入することはできますか？",
                "a": "はい、可能です。後日、オンラインストアからご購入いただけます。<br>ただし、セット商品につきましては撮影当日限定の商品となりますので、あらかじめご了承ください。"
              }
            ]
          },
          {
            "title": "ご予約・ご来店について",
            "items": [
              {
                "q": "事前に衣装やスタジオを見学することはできますか？",
                "a": "はい、可能です。事前のご予約が必要となります。<br>見学は 16:00 または 16:30 の時間帯で承っております。ご希望の場合は、事前にお問い合わせください。"
              },
              {
                "q": "駐車場はありますか？",
                "a": "スタジオ前にお客様専用駐車場をご用意しております。（駐車台数に限りがございます。）"
              }
            ]
          },
          {
            "title": "お詣り・着物レンタルについて",
            "items": [
              {
                "q": "お詣りの料金は撮影料金とは別ですか？",
                "a": "撮影料金（One Plan または Family Plan）＋ お詣り料金となります。両日のご予約をお願いいたします。"
              },
              {
                "q": "お詣り日の予約と撮影日の予約は両方必要ですか？",
                "a": "お詣りセットプランをご希望の場合は、お詣り日とスタジオ撮影日の2つご予約を取っていただく必要があります。<br>お詣り日のご予約はこちら → <a href=\"https://studio-et.stores.jp/reserve/hashima/2688037\" target=\"_blank\" rel=\"noopener\">お詣り日予約ページ</a><br>撮影のご予約はこちら → <a href=\"https://studio-et.stores.jp/reserve/hashima/733693\" target=\"_blank\" rel=\"noopener\">撮影予約ページ</a>"
              },
              {
                "q": "お詣りのロケ撮影はできますか？",
                "a": "基本的には神社へのスタッフの同行・撮影は行っておりません。ご希望の場合はお問い合わせください。"
              },
              {
                "q": "撮影はせず、お詣り日のレンタルのみはできますか？",
                "a": "可能です。ご希望の場合はお問い合わせください。"
              },
              {
                "q": "着物の返却は翌日に延長できますか？",
                "a": "着物の返却は当日の17時までにお願いいたします。1泊などの延長貸出しは行っておりません。渋滞などで返却が遅れそうな場合は必ずご連絡をお願いいたします。"
              }
            ]
          }
        ]
      },
      "flow": {
        "heading": "Flow",
        "body": "ご予約から撮影、納品までの流れをご案内します。",
        "steps": [
          {
            "title": "Web予約（STORES予約）",
            "desc": "予約サイトでご希望日時を選択し、撮影プラン（One / Family / Maternity / Furisode）と撮影メニューをお選びください。",
            "note": "受付は撮影日の3ヶ月前の20日21:00から。"
          },
          {
            "title": "予約完了メール受信",
            "desc": "ご登録のメールアドレスに予約確認メールをお送りします。",
            "note": ""
          },
          {
            "title": "事前の電話確認",
            "desc": "撮影内容・衣装・ご希望のイメージなどを丁寧にヒアリングします。",
            "note": "ご予約後7営業日以内（水・木曜定休）"
          },
          {
            "title": "当日撮影",
            "desc": "リラックスした雰囲気の中で、お子さまの自然な表情を撮影します。",
            "note": ""
          },
          {
            "title": "当日データ納品",
            "desc": "撮影後はフォトグラファーがお写真のセレクト・編集を行い、撮影当日に編集済みデータをお渡しします（写真データはフォトグラファーがお選びします）。",
            "note": "スマホでお受け取りいただけます。データ容量に空きをご用意のうえご来店ください。アルバム・フォトフレームなどは後日納品。"
          }
        ]
      },
      "recruit": {
        "heading": "Recruit",
        "body": "現在、募集しておりません。",
        "positions": [],
        "contactEmail": "recruit@trunklii.com"
      },
      "ctaHeading": "今のあなたにいつでも会える。\nCelebrating you, my special, always.",
      "ctaNote": "ご予約・お問い合わせはお気軽に",
      "plansLead": "Studio et. の撮影は One / Family / Maternity / Furisode の4プランです。\n753・お宮参り・バースデー・入園入学などの撮影メニューは、One PlanとFamily Plan のどちらでもお選びいただけます。\n\n表示の料金は目安です。オプションや詳しいお見積り・ご不明点は、お気軽にお問い合わせください。"
    },
    "nr": {
      "key": "nr",
      "name": "Maison nr.",
      "shortName": "nr.",
      "tagline": "A new chapter begins",
      "description": "2026年10月 OPEN。\nMaison nr. は、独自の世界観で\n新たな表現とスタイルをご提供する\nフォトスタジオです。",
      "accentColor": "#7a9e95",
      "address": "〒486-0806 愛知県春日井市大手田酉町1丁目5-9",
      "tel": "050-1732-9505",
      "hours": "受付 9:00–17:00 ／ 撮影 9:00–18:00（火・水曜定休）",
      "instagram": "https://www.instagram.com/maison_nr._/",
      "instagramHandle": "@maison_nr._",
      "mapUrl": "https://maps.google.com/?q=%E3%80%92486-0806%20%E6%84%9B%E7%9F%A5%E7%9C%8C%E6%98%A5%E6%97%A5%E4%BA%95%E5%B8%82%E5%A4%A7%E6%89%8B%E7%94%B0%E9%85%89%E7%94%BA1%E4%B8%81%E7%9B%AE5-9%20Maison%20nr.&ftid=0x6003734a78e48dbf:0x5816e7367a122c44",
      "bookingUrl": "https://reserve.trunklii.com/reserve/nr",
      "bookingLabel": "予約する",
      "comingSoon": false,
      "heroImages": [
        {
          "file": "maison-nr-kasugai-hero-pc-13.jpg",
          "alt": "Maison nr. 七五三 掛け軸の前で",
          "pos": "center 85%"
        },
        {
          "file": "maison-nr-kasugai-hero-pc-12.jpg",
          "alt": "Maison nr. 七五三 緑の着物と壺",
          "pos": "center 20%"
        },
        {
          "file": "maison-nr-kasugai-hero-pc-16.jpg",
          "alt": "Maison nr. ベビー撮影 チェックの布とクッションの前のふたり",
          "pos": "center 50%"
        },
        {
          "file": "maison-nr-kasugai-hero-pc-10.jpg",
          "alt": "Maison nr. 七五三 青い着物と赤い花",
          "pos": "center 35%"
        },
        {
          "file": "maison-nr-kasugai-hero-pc-17.jpg",
          "alt": "Maison nr. キッズ撮影 アンティークのソファと黄色い帽子",
          "pos": "center 90%"
        },
        {
          "file": "maison-nr-kasugai-hero-pc-18.jpg",
          "alt": "Maison nr. キッズ撮影 草花と籐のカート",
          "pos": "center 75%"
        }
      ],
      "heroImagesSp": [
        {
          "file": "maison-nr-kasugai-hero-sp-22.jpg",
          "alt": "Maison nr. 七五三 青い着物の後ろ姿と赤い花"
        },
        {
          "file": "maison-nr-kasugai-hero-sp-26.jpg",
          "alt": "Maison nr. 七五三 掛け軸の前を歩く緑の着物"
        },
        {
          "file": "maison-nr-kasugai-hero-sp-23.jpg",
          "alt": "Maison nr. 七五三 緑の着物と紫の背景"
        },
        {
          "file": "maison-nr-kasugai-hero-sp-24.jpg",
          "alt": "Maison nr. ベビー撮影 ブラウンの衣装のふたり"
        },
        {
          "file": "maison-nr-kasugai-hero-sp-27.jpg",
          "alt": "Maison nr. 七五三 花の髪飾りと吊るした生花のアレンジ"
        }
      ],
      "about": {
        "image": "about-maison-nr-kasugai-03.jpg",
        "heading": "About Maison nr.",
        "body": "nr.（ナル）｜narrative―世界観・意味づけ・物語性\nつかの間の愛らしさを、生花の儚さとともに。\nその一瞬を、これからを彩りつづける物語に。\n\nMaison nr.内のフラワーショップも近日オープン予定",
        "alt": "Maison nr. 店づくりの設計図と素材サンプルを貼った壁"
      },
      "gallery": [
        {
          "no": "0128",
          "file": "g/shichigosan-boy-maison-nr-kasugai-39.jpg",
          "caption": "七五三",
          "date": "2026.11.17",
          "ar": 1.3333,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0127",
          "file": "g/shichigosan-boy-maison-nr-kasugai-38.jpg",
          "caption": "七五三",
          "date": "2026.11.17",
          "ar": 1.3322,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0126",
          "file": "g/shichigosan-boy-family-maison-nr-kasugai-07.jpg",
          "caption": "七五三",
          "date": "2026.11.16",
          "ar": 1.3333,
          "tags": [
            "753",
            "753boy",
            "family",
            "mamakimono"
          ]
        },
        {
          "no": "0125",
          "file": "g/shichigosan-boy-family-maison-nr-kasugai-06.jpg",
          "caption": "七五三",
          "date": "2026.11.16",
          "ar": 1.3333,
          "tags": [
            "753",
            "753boy",
            "family",
            "mamakimono"
          ]
        },
        {
          "no": "0124",
          "file": "g/shichigosan-boy-family-maison-nr-kasugai-05.jpg",
          "caption": "七五三",
          "date": "2026.11.16",
          "ar": 1.3333,
          "tags": [
            "753",
            "753boy",
            "family",
            "mamakimono"
          ]
        },
        {
          "no": "0123",
          "file": "g/birthday-family-maison-nr-kasugai-08.jpg",
          "caption": "バースデー",
          "date": "2026.11.15",
          "ar": 1.3267,
          "tags": [
            "birthday",
            "baby",
            "family"
          ]
        },
        {
          "no": "0122",
          "file": "g/birthday-family-maison-nr-kasugai-07.jpg",
          "caption": "バースデー",
          "date": "2026.11.15",
          "ar": 1.2353,
          "tags": [
            "birthday",
            "baby",
            "family"
          ]
        },
        {
          "no": "0121",
          "file": "g/omiyamairi-newborn-maison-nr-kasugai-03.jpg",
          "caption": "お宮参り",
          "date": "2026.11.11",
          "ar": 1.3333,
          "tags": [
            "omiyamairi",
            "baby"
          ]
        },
        {
          "no": "0120",
          "file": "g/omiyamairi-newborn-maison-nr-kasugai-02.jpg",
          "caption": "お宮参り",
          "date": "2026.11.10",
          "ar": 1.3333,
          "tags": [
            "omiyamairi",
            "baby"
          ]
        },
        {
          "no": "0119",
          "file": "g/omiyamairi-newborn-maison-nr-kasugai-01.jpg",
          "caption": "お宮参り",
          "date": "2026.11.10",
          "ar": 0.6681,
          "tags": [
            "omiyamairi",
            "baby"
          ]
        },
        {
          "no": "0118",
          "file": "g/shichigosan-girl-family-maison-nr-kasugai-14.jpg",
          "caption": "七五三",
          "date": "2026.11.09",
          "ar": 1.3333,
          "tags": [
            "753",
            "753girl",
            "family",
            "mamakimono",
            "papakimono"
          ]
        },
        {
          "no": "0117",
          "file": "g/shichigosan-girl-family-maison-nr-kasugai-13.jpg",
          "caption": "七五三",
          "date": "2026.11.09",
          "ar": 1.3267,
          "tags": [
            "753",
            "753girl",
            "family",
            "mamakimono",
            "papakimono"
          ]
        },
        {
          "no": "0116",
          "file": "g/shichigosan-girl-family-maison-nr-kasugai-12.jpg",
          "caption": "七五三",
          "date": "2026.11.08",
          "ar": 1.2739,
          "tags": [
            "753",
            "753girl",
            "family",
            "mamakimono",
            "papakimono"
          ]
        },
        {
          "no": "0115",
          "file": "g/shichigosan-girl-family-maison-nr-kasugai-11.jpg",
          "caption": "七五三",
          "date": "2026.11.08",
          "ar": 1.2739,
          "tags": [
            "753",
            "753girl",
            "family",
            "mamakimono",
            "papakimono"
          ]
        },
        {
          "no": "0114",
          "file": "g/shichigosan-boy-family-maison-nr-kasugai-04.jpg",
          "caption": "七五三",
          "date": "2026.11.06",
          "ar": 0.6663,
          "tags": [
            "753",
            "753boy",
            "family"
          ]
        },
        {
          "no": "0113",
          "file": "g/shichigosan-boy-family-maison-nr-kasugai-03.jpg",
          "caption": "七五三",
          "date": "2026.11.06",
          "ar": 0.6663,
          "tags": [
            "753",
            "753boy",
            "family"
          ]
        },
        {
          "no": "0112",
          "file": "g/shichigosan-boy-maison-nr-kasugai-37.jpg",
          "caption": "七五三",
          "date": "2026.11.05",
          "ar": 1.3333,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0111",
          "file": "g/shichigosan-boy-maison-nr-kasugai-36.jpg",
          "caption": "七五三",
          "date": "2026.11.05",
          "ar": 1.3322,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0110",
          "file": "g/shichigosan-boy-maison-nr-kasugai-35.jpg",
          "caption": "七五三",
          "date": "2026.11.05",
          "ar": 1.3333,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0109",
          "file": "g/shichigosan-boy-maison-nr-kasugai-34.jpg",
          "caption": "七五三",
          "date": "2026.11.04",
          "ar": 1.3333,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0108",
          "file": "g/shichigosan-boy-maison-nr-kasugai-33.jpg",
          "caption": "七五三",
          "date": "2026.11.04",
          "ar": 0.6681,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0107",
          "file": "g/shichigosan-boy-maison-nr-kasugai-32.jpg",
          "caption": "七五三",
          "date": "2026.11.03",
          "ar": 1.3333,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0106",
          "file": "g/shichigosan-girl-maison-nr-kasugai-39.jpg",
          "caption": "七五三",
          "date": "2026.11.03",
          "ar": 0.6663,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0105",
          "file": "g/shichigosan-girl-maison-nr-kasugai-38.jpg",
          "caption": "七五三",
          "date": "2026.11.03",
          "ar": 0.6663,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0104",
          "file": "g/shichigosan-girl-family-maison-nr-kasugai-10.jpg",
          "caption": "七五三",
          "date": "2026.11.03",
          "ar": 1.3333,
          "tags": [
            "753",
            "753girl",
            "family"
          ]
        },
        {
          "no": "0103",
          "file": "g/shichigosan-girl-family-maison-nr-kasugai-09.jpg",
          "caption": "七五三",
          "date": "2026.11.03",
          "ar": 1.3333,
          "tags": [
            "753",
            "753girl",
            "family"
          ]
        },
        {
          "no": "0102",
          "file": "g/shichigosan-girl-family-maison-nr-kasugai-08.jpg",
          "caption": "七五三",
          "date": "2026.11.02",
          "ar": 0.6675,
          "tags": [
            "753",
            "753girl",
            "family"
          ]
        },
        {
          "no": "0101",
          "file": "g/shichigosan-girl-family-maison-nr-kasugai-07.jpg",
          "caption": "七五三",
          "date": "2026.11.02",
          "ar": 0.6675,
          "tags": [
            "753",
            "753girl",
            "family"
          ]
        },
        {
          "no": "0100",
          "file": "g/shichigosan-girl-family-maison-nr-kasugai-06.jpg",
          "caption": "七五三",
          "date": "2026.11.02",
          "ar": 0.6675,
          "tags": [
            "753",
            "753girl",
            "family"
          ]
        },
        {
          "no": "0099",
          "file": "g/shichigosan-girl-family-maison-nr-kasugai-05.jpg",
          "caption": "七五三",
          "date": "2026.11.02",
          "ar": 1.3333,
          "tags": [
            "753",
            "753girl",
            "family"
          ]
        },
        {
          "no": "0098",
          "file": "g/shichigosan-girl-maison-nr-kasugai-37.jpg",
          "caption": "七五三",
          "date": "2026.11.02",
          "ar": 1.3333,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0097",
          "file": "g/shichigosan-girl-maison-nr-kasugai-36.jpg",
          "caption": "七五三",
          "date": "2026.11.02",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0096",
          "file": "g/shichigosan-girl-maison-nr-kasugai-35.jpg",
          "caption": "七五三",
          "date": "2026.11.01",
          "ar": 1.3333,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0095",
          "file": "g/shichigosan-girl-maison-nr-kasugai-34.jpg",
          "caption": "七五三",
          "date": "2026.10.31",
          "ar": 1.3333,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0094",
          "file": "g/shichigosan-girl-maison-nr-kasugai-33.jpg",
          "caption": "七五三",
          "date": "2026.10.31",
          "ar": 1.3333,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0093",
          "file": "g/shichigosan-girl-maison-nr-kasugai-32.jpg",
          "caption": "七五三",
          "date": "2026.10.31",
          "ar": 0.6669,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0092",
          "file": "g/shichigosan-girl-maison-nr-kasugai-31.jpg",
          "caption": "七五三",
          "date": "2026.10.31",
          "ar": 0.6669,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0091",
          "file": "g/shichigosan-girl-maison-nr-kasugai-30.jpg",
          "caption": "七五三",
          "date": "2026.10.31",
          "ar": 1.3333,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0090",
          "file": "g/shichigosan-girl-maison-nr-kasugai-29.jpg",
          "caption": "七五三",
          "date": "2026.10.30",
          "ar": 1.3333,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0089",
          "file": "g/shichigosan-girl-maison-nr-kasugai-28.jpg",
          "caption": "七五三",
          "date": "2026.10.30",
          "ar": 1.3333,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0088",
          "file": "g/shichigosan-girl-maison-nr-kasugai-27.jpg",
          "caption": "七五三",
          "date": "2026.10.30",
          "ar": 0.6681,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0087",
          "file": "g/shichigosan-girl-maison-nr-kasugai-26.jpg",
          "caption": "七五三",
          "date": "2026.10.30",
          "ar": 1.3333,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0086",
          "file": "g/shichigosan-girl-maison-nr-kasugai-25.jpg",
          "caption": "七五三",
          "date": "2026.10.30",
          "ar": 1.3322,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0085",
          "file": "g/shichigosan-boy-family-maison-nr-kasugai-02.jpg",
          "caption": "七五三",
          "date": "2026.10.28",
          "ar": 1.3333,
          "tags": [
            "753",
            "753boy",
            "family"
          ]
        },
        {
          "no": "0084",
          "file": "g/shichigosan-boy-family-maison-nr-kasugai-01.jpg",
          "caption": "七五三",
          "date": "2026.10.28",
          "ar": 1.3333,
          "tags": [
            "753",
            "753boy",
            "family"
          ]
        },
        {
          "no": "0083",
          "file": "g/shichigosan-boy-maison-nr-kasugai-31.jpg",
          "caption": "七五三",
          "date": "2026.10.28",
          "ar": 0.6681,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0082",
          "file": "g/shichigosan-boy-maison-nr-kasugai-30.jpg",
          "caption": "七五三",
          "date": "2026.10.25",
          "ar": 1.2353,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0081",
          "file": "g/shichigosan-boy-maison-nr-kasugai-29.jpg",
          "caption": "七五三",
          "date": "2026.10.25",
          "ar": 1.3333,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0080",
          "file": "g/shichigosan-boy-maison-nr-kasugai-28.jpg",
          "caption": "七五三",
          "date": "2026.10.25",
          "ar": 1.3333,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0079",
          "file": "g/shichigosan-boy-maison-nr-kasugai-27.jpg",
          "caption": "七五三",
          "date": "2026.10.24",
          "ar": 1.3333,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0078",
          "file": "g/shichigosan-boy-maison-nr-kasugai-26.jpg",
          "caption": "七五三",
          "date": "2026.10.24",
          "ar": 0.6681,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0077",
          "file": "g/shichigosan-boy-maison-nr-kasugai-25.jpg",
          "caption": "七五三",
          "date": "2026.10.24",
          "ar": 1.3333,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0076",
          "file": "g/shichigosan-boy-maison-nr-kasugai-24.jpg",
          "caption": "七五三",
          "date": "2026.10.23",
          "ar": 1.3333,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0075",
          "file": "g/shichigosan-boy-maison-nr-kasugai-23.jpg",
          "caption": "七五三",
          "date": "2026.10.22",
          "ar": 1.2353,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0074",
          "file": "g/shichigosan-boy-maison-nr-kasugai-22.jpg",
          "caption": "七五三",
          "date": "2026.10.21",
          "ar": 1.3333,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0073",
          "file": "g/shichigosan-girl-family-maison-nr-kasugai-04.jpg",
          "caption": "七五三",
          "date": "2026.10.20",
          "ar": 1.3333,
          "tags": [
            "753",
            "753girl",
            "family",
            "mamakimono"
          ]
        },
        {
          "no": "0072",
          "file": "g/shichigosan-girl-family-maison-nr-kasugai-03.jpg",
          "caption": "七五三",
          "date": "2026.10.17",
          "ar": 1.3333,
          "tags": [
            "753",
            "753girl",
            "family",
            "mamakimono"
          ]
        },
        {
          "no": "0071",
          "file": "g/shichigosan-girl-family-maison-nr-kasugai-02.jpg",
          "caption": "七五三",
          "date": "2026.10.17",
          "ar": 1.3333,
          "tags": [
            "753",
            "753girl",
            "family",
            "mamakimono"
          ]
        },
        {
          "no": "0070",
          "file": "g/shichigosan-girl-family-maison-nr-kasugai-01.jpg",
          "caption": "七五三",
          "date": "2026.10.16",
          "ar": 1.2353,
          "tags": [
            "753",
            "753girl",
            "family",
            "mamakimono"
          ]
        },
        {
          "no": "0069",
          "file": "g/birthday-maison-nr-kasugai-18.jpg",
          "caption": "バースデー",
          "date": "2026.10.16",
          "ar": 1.3322,
          "tags": [
            "birthday",
            "baby"
          ]
        },
        {
          "no": "0068",
          "file": "g/birthday-maison-nr-kasugai-17.jpg",
          "caption": "バースデー",
          "date": "2026.10.16",
          "ar": 1.3333,
          "tags": [
            "birthday",
            "baby"
          ]
        },
        {
          "no": "0067",
          "file": "g/birthday-maison-nr-kasugai-16.jpg",
          "caption": "バースデー",
          "date": "2026.10.15",
          "ar": 0.6681,
          "tags": [
            "birthday",
            "baby"
          ]
        },
        {
          "no": "0066",
          "file": "g/birthday-maison-nr-kasugai-15.jpg",
          "caption": "バースデー",
          "date": "2026.10.15",
          "ar": 1.3333,
          "tags": [
            "birthday",
            "baby"
          ]
        },
        {
          "no": "0065",
          "file": "g/birthday-maison-nr-kasugai-14.jpg",
          "caption": "バースデー",
          "date": "2026.10.15",
          "ar": 1.2353,
          "tags": [
            "birthday",
            "baby"
          ]
        },
        {
          "no": "0064",
          "file": "g/shichigosan-boy-maison-nr-kasugai-21.jpg",
          "caption": "七五三",
          "date": "2026.10.14",
          "ar": 1.3333,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0063",
          "file": "g/shichigosan-boy-maison-nr-kasugai-20.jpg",
          "caption": "七五三",
          "date": "2026.10.13",
          "ar": 1.3333,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0062",
          "file": "g/shichigosan-boy-maison-nr-kasugai-19.jpg",
          "caption": "七五三",
          "date": "2026.10.13",
          "ar": 1.3333,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0061",
          "file": "g/shichigosan-boy-maison-nr-kasugai-18.jpg",
          "caption": "七五三",
          "date": "2026.10.12",
          "ar": 1.3333,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0060",
          "file": "g/shichigosan-boy-maison-nr-kasugai-17.jpg",
          "caption": "七五三",
          "date": "2026.10.11",
          "ar": 1.3322,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0059",
          "file": "g/shichigosan-boy-maison-nr-kasugai-16.jpg",
          "caption": "七五三",
          "date": "2026.10.11",
          "ar": 1.3322,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0058",
          "file": "g/birthday-maison-nr-kasugai-13.jpg",
          "caption": "バースデー",
          "date": "2026.10.11",
          "ar": 1.3333,
          "tags": [
            "birthday",
            "baby"
          ]
        },
        {
          "no": "0057",
          "file": "g/birthday-maison-nr-kasugai-12.jpg",
          "caption": "バースデー",
          "date": "2026.10.11",
          "ar": 1.3333,
          "tags": [
            "birthday",
            "baby"
          ]
        },
        {
          "no": "0056",
          "file": "g/birthday-maison-nr-kasugai-11.jpg",
          "caption": "バースデー",
          "date": "2026.10.10",
          "ar": 1.3333,
          "tags": [
            "birthday",
            "baby"
          ]
        },
        {
          "no": "0055",
          "file": "g/shichigosan-girl-maison-nr-kasugai-24.jpg",
          "caption": "七五三",
          "date": "2026.10.10",
          "ar": 1.3333,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0054",
          "file": "g/shichigosan-girl-maison-nr-kasugai-23.jpg",
          "caption": "七五三",
          "date": "2026.10.09",
          "ar": 1.3333,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0053",
          "file": "g/shichigosan-girl-maison-nr-kasugai-22.jpg",
          "caption": "七五三",
          "date": "2026.10.07",
          "ar": 1.3333,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0052",
          "file": "g/shichigosan-girl-maison-nr-kasugai-21.jpg",
          "caption": "七五三",
          "date": "2026.10.07",
          "ar": 1.3333,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0051",
          "file": "g/shichigosan-girl-maison-nr-kasugai-20.jpg",
          "caption": "七五三",
          "date": "2026.10.07",
          "ar": 1.3333,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0050",
          "file": "g/shichigosan-girl-maison-nr-kasugai-19.jpg",
          "caption": "七五三",
          "date": "2026.10.07",
          "ar": 1.3333,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0049",
          "file": "g/birthday-maison-nr-kasugai-10.jpg",
          "caption": "バースデー",
          "date": "2026.10.05",
          "ar": 0.6669,
          "tags": [
            "birthday",
            "baby"
          ]
        },
        {
          "no": "0048",
          "file": "g/birthday-maison-nr-kasugai-09.jpg",
          "caption": "バースデー",
          "date": "2026.10.05",
          "ar": 0.6669,
          "tags": [
            "birthday",
            "baby"
          ]
        },
        {
          "no": "0047",
          "file": "g/birthday-maison-nr-kasugai-08.jpg",
          "caption": "バースデー",
          "date": "2026.10.05",
          "ar": 1.3333,
          "tags": [
            "birthday",
            "baby"
          ]
        },
        {
          "no": "0046",
          "file": "g/birthday-maison-nr-kasugai-07.jpg",
          "caption": "バースデー",
          "date": "2026.10.05",
          "ar": 1.25,
          "tags": [
            "birthday",
            "baby"
          ]
        },
        {
          "no": "0045",
          "file": "g/shichigosan-boy-maison-nr-kasugai-15.jpg",
          "caption": "七五三",
          "date": "2026.10.04",
          "ar": 0.6669,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0044",
          "file": "g/shichigosan-boy-maison-nr-kasugai-14.jpg",
          "caption": "七五三",
          "date": "2026.10.04",
          "ar": 1.3333,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0043",
          "file": "g/shichigosan-boy-maison-nr-kasugai-13.jpg",
          "caption": "七五三",
          "date": "2026.10.04",
          "ar": 1.3333,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0042",
          "file": "g/shichigosan-boy-maison-nr-kasugai-12.jpg",
          "caption": "七五三",
          "date": "2026.10.03",
          "ar": 1.3333,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0041",
          "file": "g/shichigosan-boy-maison-nr-kasugai-11.jpg",
          "caption": "七五三",
          "date": "2026.10.03",
          "ar": 1.3333,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0040",
          "file": "g/shichigosan-boy-maison-nr-kasugai-10.jpg",
          "caption": "七五三",
          "date": "2026.10.03",
          "ar": 1.3333,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0039",
          "file": "g/shichigosan-girl-maison-nr-kasugai-18.jpg",
          "caption": "七五三",
          "date": "2026.10.03",
          "ar": 1.251,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0038",
          "file": "g/shichigosan-girl-maison-nr-kasugai-17.jpg",
          "caption": "七五三",
          "date": "2026.10.03",
          "ar": 1.3333,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0037",
          "file": "g/birthday-maison-nr-kasugai-06.jpg",
          "caption": "バースデー",
          "date": "2026.10.01",
          "ar": 1.251,
          "tags": [
            "birthday",
            "baby"
          ]
        },
        {
          "no": "0036",
          "file": "g/birthday-maison-nr-kasugai-05.jpg",
          "caption": "バースデー",
          "date": "2026.10.01",
          "ar": 1.3333,
          "tags": [
            "birthday",
            "baby"
          ]
        },
        {
          "no": "0035",
          "file": "g/birthday-maison-nr-kasugai-04.jpg",
          "caption": "バースデー",
          "date": "2026.10.01",
          "ar": 1.3333,
          "tags": [
            "birthday",
            "baby"
          ]
        },
        {
          "no": "0034",
          "file": "g/birthday-maison-nr-kasugai-03.jpg",
          "caption": "バースデー",
          "date": "2026.10.01",
          "ar": 0.6667,
          "tags": [
            "birthday",
            "baby"
          ]
        },
        {
          "no": "0033",
          "file": "g/shichigosan-boy-maison-nr-kasugai-09.jpg",
          "caption": "七五三",
          "date": "2026.10.01",
          "ar": 1.25,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0032",
          "file": "g/shichigosan-boy-maison-nr-kasugai-08.jpg",
          "caption": "七五三",
          "date": "2026.10.01",
          "ar": 0.6667,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0031",
          "file": "g/shichigosan-boy-maison-nr-kasugai-07.jpg",
          "caption": "七五三",
          "date": "2026.10.01",
          "ar": 1.3333,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0030",
          "file": "g/shichigosan-boy-maison-nr-kasugai-06.jpg",
          "caption": "七五三",
          "date": "2026.09.30",
          "ar": 1.3333,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0029",
          "file": "g/shichigosan-boy-maison-nr-kasugai-05.jpg",
          "caption": "七五三",
          "date": "2026.09.30",
          "ar": 1.3333,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0028",
          "file": "g/shichigosan-girl-maison-nr-kasugai-16.jpg",
          "caption": "七五三",
          "date": "2026.09.30",
          "ar": 1.3333,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0027",
          "file": "g/shichigosan-girl-maison-nr-kasugai-15.jpg",
          "caption": "七五三",
          "date": "2026.09.30",
          "ar": 0.6663,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0026",
          "file": "g/shichigosan-girl-maison-nr-kasugai-14.jpg",
          "caption": "七五三",
          "date": "2026.09.30",
          "ar": 1.3333,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0025",
          "file": "g/shichigosan-boy-maison-nr-kasugai-04.jpg",
          "caption": "七五三",
          "date": "2026.09.29",
          "ar": 0.6667,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0024",
          "file": "g/shichigosan-boy-maison-nr-kasugai-03.jpg",
          "caption": "七五三",
          "date": "2026.09.29",
          "ar": 0.6667,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0023",
          "file": "g/shichigosan-boy-maison-nr-kasugai-02.jpg",
          "caption": "七五三",
          "date": "2026.09.28",
          "ar": 0.6667,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0022",
          "file": "g/shichigosan-boy-maison-nr-kasugai-01.jpg",
          "caption": "七五三",
          "date": "2026.09.28",
          "ar": 1.249,
          "tags": [
            "753",
            "753boy"
          ]
        },
        {
          "no": "0021",
          "file": "g/birthday-maison-nr-kasugai-02.jpg",
          "caption": "バースデー",
          "date": "2026.09.27",
          "ar": 1.3322,
          "tags": [
            "birthday",
            "baby"
          ]
        },
        {
          "no": "0020",
          "file": "g/birthday-maison-nr-kasugai-01.jpg",
          "caption": "バースデー",
          "date": "2026.09.27",
          "ar": 0.6667,
          "tags": [
            "birthday",
            "baby"
          ]
        },
        {
          "no": "0019",
          "file": "g/birthday-family-maison-nr-kasugai-06.jpg",
          "caption": "バースデー",
          "date": "2026.09.26",
          "ar": 1.249,
          "tags": [
            "birthday",
            "baby",
            "family"
          ]
        },
        {
          "no": "0018",
          "file": "g/birthday-family-maison-nr-kasugai-05.jpg",
          "caption": "バースデー",
          "date": "2026.09.26",
          "ar": 1.3333,
          "tags": [
            "birthday",
            "baby",
            "family"
          ]
        },
        {
          "no": "0017",
          "file": "g/birthday-family-maison-nr-kasugai-04.jpg",
          "caption": "バースデー",
          "date": "2026.09.25",
          "ar": 0.6667,
          "tags": [
            "birthday",
            "baby",
            "family"
          ]
        },
        {
          "no": "0016",
          "file": "g/birthday-family-maison-nr-kasugai-03.jpg",
          "caption": "バースデー",
          "date": "2026.09.25",
          "ar": 1.3333,
          "tags": [
            "birthday",
            "baby",
            "family"
          ]
        },
        {
          "no": "0015",
          "file": "g/birthday-family-maison-nr-kasugai-02.jpg",
          "caption": "バースデー",
          "date": "2026.09.25",
          "ar": 1.3333,
          "tags": [
            "birthday",
            "baby",
            "family"
          ]
        },
        {
          "no": "0014",
          "file": "g/birthday-family-maison-nr-kasugai-01.jpg",
          "caption": "バースデー",
          "date": "2026.09.25",
          "ar": 0.6667,
          "tags": [
            "birthday",
            "baby",
            "family"
          ]
        },
        {
          "no": "0013",
          "file": "g/shichigosan-girl-maison-nr-kasugai-13.jpg",
          "caption": "七五三",
          "date": "2026.09.24",
          "ar": 1.3322,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0012",
          "file": "g/shichigosan-girl-maison-nr-kasugai-12.jpg",
          "caption": "七五三",
          "date": "2026.09.24",
          "ar": 0.6667,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0011",
          "file": "g/shichigosan-girl-maison-nr-kasugai-11.jpg",
          "caption": "七五三",
          "date": "2026.09.23",
          "ar": 1.3322,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0010",
          "file": "g/shichigosan-girl-maison-nr-kasugai-10.jpg",
          "caption": "七五三",
          "date": "2026.09.23",
          "ar": 1.3322,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0009",
          "file": "g/shichigosan-girl-maison-nr-kasugai-09.jpg",
          "caption": "七五三",
          "date": "2026.09.23",
          "ar": 1.3333,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0008",
          "file": "g/shichigosan-girl-maison-nr-kasugai-08.jpg",
          "caption": "七五三",
          "date": "2026.09.22",
          "ar": 1.3333,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0007",
          "file": "g/shichigosan-girl-maison-nr-kasugai-07.jpg",
          "caption": "七五三",
          "date": "2026.09.22",
          "ar": 1.3333,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0006",
          "file": "g/shichigosan-girl-maison-nr-kasugai-06.jpg",
          "caption": "七五三",
          "date": "2026.09.22",
          "ar": 0.666,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0005",
          "file": "g/shichigosan-girl-maison-nr-kasugai-05.jpg",
          "caption": "七五三",
          "date": "2026.09.21",
          "ar": 1.3322,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0004",
          "file": "g/shichigosan-girl-maison-nr-kasugai-04.jpg",
          "caption": "七五三",
          "date": "2026.09.21",
          "ar": 1.3322,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0003",
          "file": "g/shichigosan-girl-maison-nr-kasugai-03.jpg",
          "caption": "七五三",
          "date": "2026.09.20",
          "ar": 1.3333,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0002",
          "file": "g/shichigosan-girl-maison-nr-kasugai-02.jpg",
          "caption": "七五三",
          "date": "2026.09.19",
          "ar": 1.3333,
          "tags": [
            "753",
            "753girl"
          ]
        },
        {
          "no": "0001",
          "file": "g/shichigosan-girl-maison-nr-kasugai-01.jpg",
          "caption": "七五三",
          "date": "2026.09.18",
          "ar": 1.3333,
          "tags": [
            "753",
            "753girl"
          ]
        }
      ],
      "kimono": {
        "heading": "Kimono",
        "body": "七五三・お宮参り・ハーフ成人の着物をご用意しています。\nお子さまの晴れの日を、ママ・パパも着物姿でご一緒に。\nママ・パパの着物は身長に合わせて選べるレンタルです。\n着付けと和装ヘアセットもスタジオで承ります。\n※ ママの着物には花飾りのヘアアレンジは付きません。",
        "groups": [
          "studio",
          "parents"
        ],
        "hideCats": [
          "parents-look",
          "10y-boy"
        ],
        "items": [
          {
            "file": "kimono-3yo-girl-maison-nr-kasugai-01.jpg",
            "name": "三歳女の子 01",
            "desc": "",
            "category": "3y-girl"
          },
          {
            "file": "kimono-3yo-girl-maison-nr-kasugai-02.jpg",
            "name": "三歳女の子 02",
            "desc": "",
            "category": "3y-girl"
          },
          {
            "file": "kimono-3yo-girl-maison-nr-kasugai-03.jpg",
            "name": "三歳女の子 03",
            "desc": "",
            "category": "3y-girl"
          },
          {
            "file": "kimono-3yo-girl-maison-nr-kasugai-04.jpg",
            "name": "三歳女の子 04",
            "desc": "",
            "category": "3y-girl"
          },
          {
            "file": "kimono-7yo-girl-maison-nr-kasugai-01.jpg",
            "name": "七歳女の子 01",
            "desc": "",
            "category": "7y-girl"
          },
          {
            "file": "kimono-7yo-girl-maison-nr-kasugai-02.jpg",
            "name": "七歳女の子 02",
            "desc": "",
            "category": "7y-girl",
            "top": true
          },
          {
            "file": "kimono-7yo-girl-maison-nr-kasugai-03.jpg",
            "name": "七歳女の子 03",
            "desc": "",
            "category": "7y-girl"
          },
          {
            "file": "kimono-7yo-girl-maison-nr-kasugai-04.jpg",
            "name": "七歳女の子 04",
            "desc": "",
            "category": "7y-girl"
          },
          {
            "file": "kimono-7yo-girl-maison-nr-kasugai-05.jpg",
            "name": "七歳女の子 05",
            "desc": "",
            "category": "7y-girl"
          },
          {
            "file": "kimono-7yo-girl-maison-nr-kasugai-06.jpg",
            "name": "七歳女の子 06",
            "desc": "",
            "category": "7y-girl"
          },
          {
            "file": "kimono-10yo-girl-maison-nr-kasugai-01.jpg",
            "name": "十歳女の子 01",
            "desc": "",
            "category": "10y-girl"
          },
          {
            "file": "kimono-10yo-girl-maison-nr-kasugai-02.jpg",
            "name": "十歳女の子 02",
            "desc": "",
            "category": "10y-girl"
          },
          {
            "file": "kimono-omiyamairi-maison-nr-kasugai-01.jpg",
            "name": "お宮参り 01",
            "desc": "",
            "category": "omairi"
          },
          {
            "file": "kimono-omiyamairi-maison-nr-kasugai-02.jpg",
            "name": "お宮参り 02",
            "desc": "",
            "category": "omairi",
            "top": true
          },
          {
            "file": "kimono-omiyamairi-maison-nr-kasugai-03.jpg",
            "name": "お宮参り 03",
            "desc": "",
            "category": "omairi"
          },
          {
            "file": "kimono-omiyamairi-maison-nr-kasugai-04.jpg",
            "name": "お宮参り 04",
            "desc": "",
            "category": "omairi"
          },
          {
            "file": "kimono-omiyamairi-maison-nr-kasugai-05.jpg",
            "name": "お宮参り 05",
            "desc": "",
            "category": "omairi"
          },
          {
            "file": "kimono-omiyamairi-maison-nr-kasugai-06.jpg",
            "name": "お宮参り 06",
            "desc": "",
            "category": "omairi"
          },
          {
            "file": "kimono-omiyamairi-maison-nr-kasugai-07.jpg",
            "name": "お宮参り 07",
            "desc": "",
            "category": "omairi"
          },
          {
            "file": "kimono-omiyamairi-maison-nr-kasugai-08.jpg",
            "name": "お宮参り 08",
            "desc": "",
            "category": "omairi"
          },
          {
            "file": "kimono-3yo-boy-maison-nr-kasugai-01.jpg",
            "name": "三歳男の子 01",
            "desc": "",
            "category": "3y-boy"
          },
          {
            "file": "kimono-3yo-boy-maison-nr-kasugai-02.jpg",
            "name": "三歳男の子 02",
            "desc": "",
            "category": "3y-boy",
            "top": true
          },
          {
            "file": "kimono-3yo-boy-maison-nr-kasugai-03.jpg",
            "name": "三歳男の子 03",
            "desc": "",
            "category": "3y-boy"
          },
          {
            "file": "kimono-3yo-boy-maison-nr-kasugai-04.jpg",
            "name": "三歳男の子 04",
            "desc": "",
            "category": "3y-boy"
          },
          {
            "file": "kimono-3yo-boy-maison-nr-kasugai-05.jpg",
            "name": "三歳男の子 05",
            "desc": "",
            "category": "3y-boy"
          },
          {
            "file": "kimono-3yo-boy-maison-nr-kasugai-06.jpg",
            "name": "三歳男の子 06",
            "desc": "",
            "category": "3y-boy"
          },
          {
            "file": "kimono-5yo-boy-maison-nr-kasugai-01.jpg",
            "name": "五歳男の子 01",
            "desc": "",
            "category": "5y-boy"
          },
          {
            "file": "kimono-5yo-boy-maison-nr-kasugai-02.jpg",
            "name": "五歳男の子 02",
            "desc": "",
            "category": "5y-boy"
          },
          {
            "file": "kimono-5yo-boy-maison-nr-kasugai-03.jpg",
            "name": "五歳男の子 03",
            "desc": "",
            "category": "5y-boy",
            "top": true
          },
          {
            "file": "kimono-5yo-boy-maison-nr-kasugai-04.jpg",
            "name": "五歳男の子 04",
            "desc": "",
            "category": "5y-boy"
          },
          {
            "file": "kimono-adult-mama-maison-nr-kasugai-07.jpg",
            "name": "ママ着物 象牙色",
            "desc": "象牙色",
            "category": "mama",
            "detail": "kimono-adult-mama-detail-maison-nr-kasugai-07.jpg",
            "height": "136〜146cm"
          },
          {
            "file": "kimono-adult-mama-maison-nr-kasugai-06.jpg",
            "name": "ママ着物 鶯色",
            "desc": "鶯色",
            "category": "mama",
            "detail": "kimono-adult-mama-detail-maison-nr-kasugai-06.jpg",
            "height": "145〜155cm"
          },
          {
            "file": "kimono-adult-mama-maison-nr-kasugai-03.jpg",
            "name": "ママ着物 紫紺",
            "desc": "紫紺",
            "category": "mama",
            "detail": "kimono-adult-mama-detail-maison-nr-kasugai-03.jpg",
            "height": "147〜157cm"
          },
          {
            "file": "kimono-adult-mama-maison-nr-kasugai-01.jpg",
            "name": "ママ着物 若草色",
            "desc": "若草色",
            "category": "mama",
            "detail": "kimono-adult-mama-detail-maison-nr-kasugai-01.jpg",
            "height": "149〜159cm"
          },
          {
            "file": "kimono-adult-mama-maison-nr-kasugai-02.jpg",
            "name": "ママ着物 白練",
            "desc": "白練",
            "category": "mama",
            "detail": "kimono-adult-mama-detail-maison-nr-kasugai-02.jpg",
            "height": "153〜163cm"
          },
          {
            "file": "kimono-adult-mama-maison-nr-kasugai-04.jpg",
            "name": "ママ着物 山吹茶",
            "desc": "山吹茶",
            "category": "mama",
            "detail": "kimono-adult-mama-detail-maison-nr-kasugai-04.jpg",
            "height": "155〜165cm"
          },
          {
            "file": "kimono-adult-mama-maison-nr-kasugai-05.jpg",
            "name": "ママ着物 水色",
            "desc": "水色",
            "category": "mama",
            "detail": "kimono-adult-mama-detail-maison-nr-kasugai-05.jpg",
            "height": "159〜169cm"
          },
          {
            "file": "kimono-adult-papa-maison-nr-kasugai-04.jpg",
            "name": "パパ着物 鼠色",
            "desc": "鼠色",
            "category": "papa",
            "detail": "kimono-adult-papa-detail-maison-nr-kasugai-04.jpg",
            "height": "156〜166cm"
          },
          {
            "file": "kimono-adult-papa-maison-nr-kasugai-01.jpg",
            "name": "パパ着物 深緑",
            "desc": "深緑",
            "category": "papa",
            "detail": "kimono-adult-papa-detail-maison-nr-kasugai-01.jpg",
            "height": "161〜171cm"
          },
          {
            "file": "kimono-adult-papa-maison-nr-kasugai-03.jpg",
            "name": "パパ着物 焦茶",
            "desc": "焦茶",
            "category": "papa",
            "detail": "kimono-adult-papa-detail-maison-nr-kasugai-03.jpg",
            "height": "171〜181cm"
          },
          {
            "file": "kimono-adult-papa-maison-nr-kasugai-02.jpg",
            "name": "パパ着物 藍色",
            "desc": "藍色",
            "category": "papa",
            "detail": "kimono-adult-papa-detail-maison-nr-kasugai-02.jpg",
            "height": "182〜192cm"
          },
          {
            "file": "shichigosan-family-kimono-maison-nr-kasugai-01.jpg",
            "name": "着用イメージ 01",
            "desc": "ママ・パパの着物",
            "category": "parents-look"
          },
          {
            "file": "shichigosan-family-kimono-maison-nr-kasugai-02.jpg",
            "name": "着用イメージ 02",
            "desc": "ママ・パパの着物",
            "category": "parents-look"
          },
          {
            "file": "shichigosan-family-kimono-maison-nr-kasugai-03.jpg",
            "name": "着用イメージ 03",
            "desc": "ママ・パパの着物",
            "category": "parents-look"
          },
          {
            "file": "shichigosan-family-kimono-maison-nr-kasugai-04.jpg",
            "name": "着用イメージ 04",
            "desc": "ママ・パパの着物",
            "category": "parents-look"
          }
        ]
      },
      "costume": {
        "heading": "Costume",
        "body": "スタジオ独自にセレクトした衣装をご用意しています。\n洋装・和装どちらもご対応可能です。",
        "items": [
          {
            "file": "costume-dress-maison-nr-kasugai-01.jpg",
            "name": "Dress A",
            "desc": "クラシック・ホワイト"
          },
          {
            "file": "costume-dress-maison-nr-kasugai-02.jpg",
            "name": "Dress B",
            "desc": "ダスティ・ピンク"
          },
          {
            "file": "costume-dress-maison-nr-kasugai-03.jpg",
            "name": "Dress C",
            "desc": "ロイヤルブルー"
          }
        ]
      },
      "plans": [
        {
          "key": "753",
          "name": "753 Plan",
          "desc": "アンティーク着物レンタルから着付け・ヘアメイク・撮影まで。手ぶらでお越しいただける七五三の記念撮影プラン。",
          "tag": "40CUT - 撮影料金＋プラン",
          "detail": {
            "heroImage": "plan-753-maison-nr-kasugai-02.jpg",
            "tagline": "七五三の晴れ姿を、生花とともに。",
            "longDescription": "アンティーク着物のレンタルから着付け・ヘアメイク・撮影まで含んだ、手ぶらでお越しいただける七五三の記念撮影プランです。\nご料金は「撮影料金（お子様の年齢・性別）＋ プラン（生花髪飾り／空間装飾／両方）」の合計です。\n撮影データは40枚、ソロ写真とご家族写真の両方をお撮りします。",
            "notes": "※「撮影料金 ＋ プラン」の合計金額となります。オプションは別途となります。\n※所要時間は 2時間〜2時間30分 です。\n※土日祝は +¥5,500 となります。\n※ハイシーズン（10月〜12月）は全日 +¥5,500 となります（土日祝はさらに +¥5,500 で合計 +¥11,000）。\n※パパママ着物、ごきょうだいのお支度料は追加オプションとなります。\n※きょうだいオプションは＋10cut の追加撮影です。いずれもソロ撮影／きょうだい写真を含みます。\n※生花はスタジオでご用意するため、お持ち込みはご遠慮いただいております。\n※オプションでカット数を追加した場合の合計は、メイン撮影のお子様が1人の場合は最大50cut、2人以上の場合は最大70cutまで撮影可能です。\n※表示価格はすべて税込です。"
          },
          "variants": [
            {
              "cuts": 40,
              "label": "【 蕾 】生花髪飾り／3・5歳 男の子",
              "price": "¥60,000",
              "duration": "2時間〜2時間30分",
              "description": "撮影料金 ¥10,000（3・5歳 男の子）＋ 生花髪飾り ¥50,000 ＝ ¥60,000（土日祝 +¥5,500 / ハイシーズン10〜12月 全日 +¥5,500）",
              "includes": [
                "編集済みデータ 40枚",
                "ソロ写真 / 家族写真（撮影に入るお子様1人追加につき撮影料 +¥3,300）",
                "着物 1着",
                "ヘアメイク",
                "生花髪飾り or 手持ちフラワー（当日選んだ衣装に合わせてコーディネートします）"
              ],
              "options": [
                {
                  "name": "髪飾りイメージオーダー",
                  "price": "¥5,500"
                },
                {
                  "name": "髪飾り 1人追加",
                  "price": "¥12,000"
                },
                {
                  "name": "カラー背景紙",
                  "price": "¥3,300"
                },
                {
                  "name": "日本髪",
                  "price": "¥5,500"
                },
                {
                  "name": "カット数追加 10cut",
                  "price": "¥7,700"
                },
                {
                  "name": "2style +10cut追加（カジュアル衣装のみ）",
                  "price": "¥11,000"
                },
                {
                  "name": "きょうだい撮影 お宮参り",
                  "price": "¥8,800"
                },
                {
                  "name": "きょうだい撮影 3歳・5歳 男の子着物",
                  "price": "¥10,000"
                },
                {
                  "name": "きょうだい撮影 3歳 女の子着物",
                  "price": "¥13,000"
                },
                {
                  "name": "きょうだい撮影 7歳 女の子着物",
                  "price": "¥15,000"
                },
                {
                  "name": "きょうだい撮影 ハーフ成人（男の子）",
                  "price": "¥11,000"
                },
                {
                  "name": "きょうだい撮影 ハーフ成人（女の子）",
                  "price": "¥15,000"
                },
                {
                  "name": "カジュアル衣装（きょうだい・家族撮影のみ）",
                  "price": "¥3,300"
                },
                {
                  "name": "カジュアル衣装（ソロ撮影も希望 / +10cut追加）",
                  "price": "¥11,000"
                },
                {
                  "name": "ママ 着付け＋和装ヘアセット（着物レンタル）",
                  "price": "¥22,000"
                },
                {
                  "name": "ママ 着付けのみ（着物レンタル）",
                  "price": "¥16,000"
                },
                {
                  "name": "ママ 着付け＋和装ヘアセット（持込着物）",
                  "price": "¥17,000"
                },
                {
                  "name": "ママ 着付けのみ（持込着物）",
                  "price": "¥11,000"
                },
                {
                  "name": "ママ 和装ヘアセット",
                  "price": "¥7,700"
                },
                {
                  "name": "パパ 着付け（着物レンタル）",
                  "price": "¥13,000"
                },
                {
                  "name": "パパ 着付け（持込着物）",
                  "price": "¥8,800"
                }
              ],
              "gallery": []
            },
            {
              "cuts": 40,
              "label": "【 蕾 】生花髪飾り／3歳 女の子",
              "price": "¥63,000",
              "duration": "2時間〜2時間30分",
              "description": "撮影料金 ¥13,000（3歳 女の子）＋ 生花髪飾り ¥50,000 ＝ ¥63,000（土日祝 +¥5,500 / ハイシーズン10〜12月 全日 +¥5,500）",
              "includes": [
                "編集済みデータ 40枚",
                "ソロ写真 / 家族写真（撮影に入るお子様1人追加につき撮影料 +¥3,300）",
                "着物 1着",
                "ヘアメイク",
                "生花髪飾り or 手持ちフラワー（当日選んだ衣装に合わせてコーディネートします）"
              ],
              "options": [
                {
                  "name": "髪飾りイメージオーダー",
                  "price": "¥5,500"
                },
                {
                  "name": "髪飾り 1人追加",
                  "price": "¥12,000"
                },
                {
                  "name": "カラー背景紙",
                  "price": "¥3,300"
                },
                {
                  "name": "日本髪",
                  "price": "¥5,500"
                },
                {
                  "name": "カット数追加 10cut",
                  "price": "¥7,700"
                },
                {
                  "name": "2style +10cut追加（カジュアル衣装のみ）",
                  "price": "¥11,000"
                },
                {
                  "name": "きょうだい撮影 お宮参り",
                  "price": "¥8,800"
                },
                {
                  "name": "きょうだい撮影 3歳・5歳 男の子着物",
                  "price": "¥10,000"
                },
                {
                  "name": "きょうだい撮影 3歳 女の子着物",
                  "price": "¥13,000"
                },
                {
                  "name": "きょうだい撮影 7歳 女の子着物",
                  "price": "¥15,000"
                },
                {
                  "name": "きょうだい撮影 ハーフ成人（男の子）",
                  "price": "¥11,000"
                },
                {
                  "name": "きょうだい撮影 ハーフ成人（女の子）",
                  "price": "¥15,000"
                },
                {
                  "name": "カジュアル衣装（きょうだい・家族撮影のみ）",
                  "price": "¥3,300"
                },
                {
                  "name": "カジュアル衣装（ソロ撮影も希望 / +10cut追加）",
                  "price": "¥11,000"
                },
                {
                  "name": "ママ 着付け＋和装ヘアセット（着物レンタル）",
                  "price": "¥22,000"
                },
                {
                  "name": "ママ 着付けのみ（着物レンタル）",
                  "price": "¥16,000"
                },
                {
                  "name": "ママ 着付け＋和装ヘアセット（持込着物）",
                  "price": "¥17,000"
                },
                {
                  "name": "ママ 着付けのみ（持込着物）",
                  "price": "¥11,000"
                },
                {
                  "name": "ママ 和装ヘアセット",
                  "price": "¥7,700"
                },
                {
                  "name": "パパ 着付け（着物レンタル）",
                  "price": "¥13,000"
                },
                {
                  "name": "パパ 着付け（持込着物）",
                  "price": "¥8,800"
                }
              ],
              "gallery": []
            },
            {
              "cuts": 40,
              "label": "【 蕾 】生花髪飾り／7歳 女の子",
              "price": "¥65,000",
              "duration": "2時間〜2時間30分",
              "description": "撮影料金 ¥15,000（7歳 女の子）＋ 生花髪飾り ¥50,000 ＝ ¥65,000（土日祝 +¥5,500 / ハイシーズン10〜12月 全日 +¥5,500）",
              "includes": [
                "編集済みデータ 40枚",
                "ソロ写真 / 家族写真（撮影に入るお子様1人追加につき撮影料 +¥3,300）",
                "着物 1着",
                "ヘアメイク",
                "生花髪飾り or 手持ちフラワー（当日選んだ衣装に合わせてコーディネートします）"
              ],
              "options": [
                {
                  "name": "髪飾りイメージオーダー",
                  "price": "¥5,500"
                },
                {
                  "name": "髪飾り 1人追加",
                  "price": "¥12,000"
                },
                {
                  "name": "カラー背景紙",
                  "price": "¥3,300"
                },
                {
                  "name": "日本髪",
                  "price": "¥5,500"
                },
                {
                  "name": "カット数追加 10cut",
                  "price": "¥7,700"
                },
                {
                  "name": "2style +10cut追加（カジュアル衣装のみ）",
                  "price": "¥11,000"
                },
                {
                  "name": "きょうだい撮影 お宮参り",
                  "price": "¥8,800"
                },
                {
                  "name": "きょうだい撮影 3歳・5歳 男の子着物",
                  "price": "¥10,000"
                },
                {
                  "name": "きょうだい撮影 3歳 女の子着物",
                  "price": "¥13,000"
                },
                {
                  "name": "きょうだい撮影 7歳 女の子着物",
                  "price": "¥15,000"
                },
                {
                  "name": "きょうだい撮影 ハーフ成人（男の子）",
                  "price": "¥11,000"
                },
                {
                  "name": "きょうだい撮影 ハーフ成人（女の子）",
                  "price": "¥15,000"
                },
                {
                  "name": "カジュアル衣装（きょうだい・家族撮影のみ）",
                  "price": "¥3,300"
                },
                {
                  "name": "カジュアル衣装（ソロ撮影も希望 / +10cut追加）",
                  "price": "¥11,000"
                },
                {
                  "name": "ママ 着付け＋和装ヘアセット（着物レンタル）",
                  "price": "¥22,000"
                },
                {
                  "name": "ママ 着付けのみ（着物レンタル）",
                  "price": "¥16,000"
                },
                {
                  "name": "ママ 着付け＋和装ヘアセット（持込着物）",
                  "price": "¥17,000"
                },
                {
                  "name": "ママ 着付けのみ（持込着物）",
                  "price": "¥11,000"
                },
                {
                  "name": "ママ 和装ヘアセット",
                  "price": "¥7,700"
                },
                {
                  "name": "パパ 着付け（着物レンタル）",
                  "price": "¥13,000"
                },
                {
                  "name": "パパ 着付け（持込着物）",
                  "price": "¥8,800"
                }
              ],
              "gallery": []
            },
            {
              "cuts": 40,
              "label": "【 華 】空間装飾／3・5歳 男の子",
              "price": "¥83,000",
              "duration": "2時間〜2時間30分",
              "description": "撮影料金 ¥10,000（3・5歳 男の子）＋ 空間装飾 ¥73,000 ＝ ¥83,000（土日祝 +¥5,500 / ハイシーズン10〜12月 全日 +¥5,500）",
              "includes": [
                "編集済みデータ 40枚",
                "ソロ写真 / 家族写真（撮影に入るお子様1人追加につき撮影料 +¥3,300）",
                "着物 1着",
                "ヘアメイク",
                "空間装飾"
              ],
              "options": [
                {
                  "name": "髪飾りイメージオーダー",
                  "price": "¥5,500"
                },
                {
                  "name": "髪飾り 1人追加",
                  "price": "¥12,000"
                },
                {
                  "name": "カラー背景紙",
                  "price": "¥3,300"
                },
                {
                  "name": "日本髪",
                  "price": "¥5,500"
                },
                {
                  "name": "カット数追加 10cut",
                  "price": "¥7,700"
                },
                {
                  "name": "2style +10cut追加（カジュアル衣装のみ）",
                  "price": "¥11,000"
                },
                {
                  "name": "きょうだい撮影 お宮参り",
                  "price": "¥8,800"
                },
                {
                  "name": "きょうだい撮影 3歳・5歳 男の子着物",
                  "price": "¥10,000"
                },
                {
                  "name": "きょうだい撮影 3歳 女の子着物",
                  "price": "¥13,000"
                },
                {
                  "name": "きょうだい撮影 7歳 女の子着物",
                  "price": "¥15,000"
                },
                {
                  "name": "きょうだい撮影 ハーフ成人（男の子）",
                  "price": "¥11,000"
                },
                {
                  "name": "きょうだい撮影 ハーフ成人（女の子）",
                  "price": "¥15,000"
                },
                {
                  "name": "カジュアル衣装（きょうだい・家族撮影のみ）",
                  "price": "¥3,300"
                },
                {
                  "name": "カジュアル衣装（ソロ撮影も希望 / +10cut追加）",
                  "price": "¥11,000"
                },
                {
                  "name": "ママ 着付け＋和装ヘアセット（着物レンタル）",
                  "price": "¥22,000"
                },
                {
                  "name": "ママ 着付けのみ（着物レンタル）",
                  "price": "¥16,000"
                },
                {
                  "name": "ママ 着付け＋和装ヘアセット（持込着物）",
                  "price": "¥17,000"
                },
                {
                  "name": "ママ 着付けのみ（持込着物）",
                  "price": "¥11,000"
                },
                {
                  "name": "ママ 和装ヘアセット",
                  "price": "¥7,700"
                },
                {
                  "name": "パパ 着付け（着物レンタル）",
                  "price": "¥13,000"
                },
                {
                  "name": "パパ 着付け（持込着物）",
                  "price": "¥8,800"
                }
              ],
              "gallery": []
            },
            {
              "cuts": 40,
              "label": "【 華 】空間装飾／3歳 女の子",
              "price": "¥86,000",
              "duration": "2時間〜2時間30分",
              "description": "撮影料金 ¥13,000（3歳 女の子）＋ 空間装飾 ¥73,000 ＝ ¥86,000（土日祝 +¥5,500 / ハイシーズン10〜12月 全日 +¥5,500）",
              "includes": [
                "編集済みデータ 40枚",
                "ソロ写真 / 家族写真（撮影に入るお子様1人追加につき撮影料 +¥3,300）",
                "着物 1着",
                "ヘアメイク",
                "空間装飾"
              ],
              "options": [
                {
                  "name": "髪飾りイメージオーダー",
                  "price": "¥5,500"
                },
                {
                  "name": "髪飾り 1人追加",
                  "price": "¥12,000"
                },
                {
                  "name": "カラー背景紙",
                  "price": "¥3,300"
                },
                {
                  "name": "日本髪",
                  "price": "¥5,500"
                },
                {
                  "name": "カット数追加 10cut",
                  "price": "¥7,700"
                },
                {
                  "name": "2style +10cut追加（カジュアル衣装のみ）",
                  "price": "¥11,000"
                },
                {
                  "name": "きょうだい撮影 お宮参り",
                  "price": "¥8,800"
                },
                {
                  "name": "きょうだい撮影 3歳・5歳 男の子着物",
                  "price": "¥10,000"
                },
                {
                  "name": "きょうだい撮影 3歳 女の子着物",
                  "price": "¥13,000"
                },
                {
                  "name": "きょうだい撮影 7歳 女の子着物",
                  "price": "¥15,000"
                },
                {
                  "name": "きょうだい撮影 ハーフ成人（男の子）",
                  "price": "¥11,000"
                },
                {
                  "name": "きょうだい撮影 ハーフ成人（女の子）",
                  "price": "¥15,000"
                },
                {
                  "name": "カジュアル衣装（きょうだい・家族撮影のみ）",
                  "price": "¥3,300"
                },
                {
                  "name": "カジュアル衣装（ソロ撮影も希望 / +10cut追加）",
                  "price": "¥11,000"
                },
                {
                  "name": "ママ 着付け＋和装ヘアセット（着物レンタル）",
                  "price": "¥22,000"
                },
                {
                  "name": "ママ 着付けのみ（着物レンタル）",
                  "price": "¥16,000"
                },
                {
                  "name": "ママ 着付け＋和装ヘアセット（持込着物）",
                  "price": "¥17,000"
                },
                {
                  "name": "ママ 着付けのみ（持込着物）",
                  "price": "¥11,000"
                },
                {
                  "name": "ママ 和装ヘアセット",
                  "price": "¥7,700"
                },
                {
                  "name": "パパ 着付け（着物レンタル）",
                  "price": "¥13,000"
                },
                {
                  "name": "パパ 着付け（持込着物）",
                  "price": "¥8,800"
                }
              ],
              "gallery": []
            },
            {
              "cuts": 40,
              "label": "【 華 】空間装飾／7歳 女の子",
              "price": "¥88,000",
              "duration": "2時間〜2時間30分",
              "description": "撮影料金 ¥15,000（7歳 女の子）＋ 空間装飾 ¥73,000 ＝ ¥88,000（土日祝 +¥5,500 / ハイシーズン10〜12月 全日 +¥5,500）",
              "includes": [
                "編集済みデータ 40枚",
                "ソロ写真 / 家族写真（撮影に入るお子様1人追加につき撮影料 +¥3,300）",
                "着物 1着",
                "ヘアメイク",
                "空間装飾"
              ],
              "options": [
                {
                  "name": "髪飾りイメージオーダー",
                  "price": "¥5,500"
                },
                {
                  "name": "髪飾り 1人追加",
                  "price": "¥12,000"
                },
                {
                  "name": "カラー背景紙",
                  "price": "¥3,300"
                },
                {
                  "name": "日本髪",
                  "price": "¥5,500"
                },
                {
                  "name": "カット数追加 10cut",
                  "price": "¥7,700"
                },
                {
                  "name": "2style +10cut追加（カジュアル衣装のみ）",
                  "price": "¥11,000"
                },
                {
                  "name": "きょうだい撮影 お宮参り",
                  "price": "¥8,800"
                },
                {
                  "name": "きょうだい撮影 3歳・5歳 男の子着物",
                  "price": "¥10,000"
                },
                {
                  "name": "きょうだい撮影 3歳 女の子着物",
                  "price": "¥13,000"
                },
                {
                  "name": "きょうだい撮影 7歳 女の子着物",
                  "price": "¥15,000"
                },
                {
                  "name": "きょうだい撮影 ハーフ成人（男の子）",
                  "price": "¥11,000"
                },
                {
                  "name": "きょうだい撮影 ハーフ成人（女の子）",
                  "price": "¥15,000"
                },
                {
                  "name": "カジュアル衣装（きょうだい・家族撮影のみ）",
                  "price": "¥3,300"
                },
                {
                  "name": "カジュアル衣装（ソロ撮影も希望 / +10cut追加）",
                  "price": "¥11,000"
                },
                {
                  "name": "ママ 着付け＋和装ヘアセット（着物レンタル）",
                  "price": "¥22,000"
                },
                {
                  "name": "ママ 着付けのみ（着物レンタル）",
                  "price": "¥16,000"
                },
                {
                  "name": "ママ 着付け＋和装ヘアセット（持込着物）",
                  "price": "¥17,000"
                },
                {
                  "name": "ママ 着付けのみ（持込着物）",
                  "price": "¥11,000"
                },
                {
                  "name": "ママ 和装ヘアセット",
                  "price": "¥7,700"
                },
                {
                  "name": "パパ 着付け（着物レンタル）",
                  "price": "¥13,000"
                },
                {
                  "name": "パパ 着付け（持込着物）",
                  "price": "¥8,800"
                }
              ],
              "gallery": []
            },
            {
              "cuts": 40,
              "label": "【 雅 】生花髪飾り ＋ 空間装飾／3・5歳 男の子",
              "price": "¥95,000",
              "duration": "2時間〜2時間30分",
              "description": "撮影料金 ¥10,000（3・5歳 男の子）＋ 生花髪飾り ＋ 空間装飾 ¥85,000 ＝ ¥95,000（土日祝 +¥5,500 / ハイシーズン10〜12月 全日 +¥5,500）",
              "includes": [
                "編集済みデータ 40枚",
                "ソロ写真 / 家族写真（撮影に入るお子様1人追加につき撮影料 +¥3,300）",
                "着物 1着",
                "ヘアメイク",
                "生花髪飾り ＋ 空間装飾"
              ],
              "options": [
                {
                  "name": "髪飾りイメージオーダー",
                  "price": "¥5,500"
                },
                {
                  "name": "髪飾り 1人追加",
                  "price": "¥12,000"
                },
                {
                  "name": "カラー背景紙",
                  "price": "¥3,300"
                },
                {
                  "name": "日本髪",
                  "price": "¥5,500"
                },
                {
                  "name": "カット数追加 10cut",
                  "price": "¥7,700"
                },
                {
                  "name": "2style +10cut追加（カジュアル衣装のみ）",
                  "price": "¥11,000"
                },
                {
                  "name": "きょうだい撮影 お宮参り",
                  "price": "¥8,800"
                },
                {
                  "name": "きょうだい撮影 3歳・5歳 男の子着物",
                  "price": "¥10,000"
                },
                {
                  "name": "きょうだい撮影 3歳 女の子着物",
                  "price": "¥13,000"
                },
                {
                  "name": "きょうだい撮影 7歳 女の子着物",
                  "price": "¥15,000"
                },
                {
                  "name": "きょうだい撮影 ハーフ成人（男の子）",
                  "price": "¥11,000"
                },
                {
                  "name": "きょうだい撮影 ハーフ成人（女の子）",
                  "price": "¥15,000"
                },
                {
                  "name": "カジュアル衣装（きょうだい・家族撮影のみ）",
                  "price": "¥3,300"
                },
                {
                  "name": "カジュアル衣装（ソロ撮影も希望 / +10cut追加）",
                  "price": "¥11,000"
                },
                {
                  "name": "ママ 着付け＋和装ヘアセット（着物レンタル）",
                  "price": "¥22,000"
                },
                {
                  "name": "ママ 着付けのみ（着物レンタル）",
                  "price": "¥16,000"
                },
                {
                  "name": "ママ 着付け＋和装ヘアセット（持込着物）",
                  "price": "¥17,000"
                },
                {
                  "name": "ママ 着付けのみ（持込着物）",
                  "price": "¥11,000"
                },
                {
                  "name": "ママ 和装ヘアセット",
                  "price": "¥7,700"
                },
                {
                  "name": "パパ 着付け（着物レンタル）",
                  "price": "¥13,000"
                },
                {
                  "name": "パパ 着付け（持込着物）",
                  "price": "¥8,800"
                }
              ],
              "gallery": []
            },
            {
              "cuts": 40,
              "label": "【 雅 】生花髪飾り ＋ 空間装飾／3歳 女の子",
              "price": "¥98,000",
              "duration": "2時間〜2時間30分",
              "description": "撮影料金 ¥13,000（3歳 女の子）＋ 生花髪飾り ＋ 空間装飾 ¥85,000 ＝ ¥98,000（土日祝 +¥5,500 / ハイシーズン10〜12月 全日 +¥5,500）",
              "includes": [
                "編集済みデータ 40枚",
                "ソロ写真 / 家族写真（撮影に入るお子様1人追加につき撮影料 +¥3,300）",
                "着物 1着",
                "ヘアメイク",
                "生花髪飾り ＋ 空間装飾"
              ],
              "options": [
                {
                  "name": "髪飾りイメージオーダー",
                  "price": "¥5,500"
                },
                {
                  "name": "髪飾り 1人追加",
                  "price": "¥12,000"
                },
                {
                  "name": "カラー背景紙",
                  "price": "¥3,300"
                },
                {
                  "name": "日本髪",
                  "price": "¥5,500"
                },
                {
                  "name": "カット数追加 10cut",
                  "price": "¥7,700"
                },
                {
                  "name": "2style +10cut追加（カジュアル衣装のみ）",
                  "price": "¥11,000"
                },
                {
                  "name": "きょうだい撮影 お宮参り",
                  "price": "¥8,800"
                },
                {
                  "name": "きょうだい撮影 3歳・5歳 男の子着物",
                  "price": "¥10,000"
                },
                {
                  "name": "きょうだい撮影 3歳 女の子着物",
                  "price": "¥13,000"
                },
                {
                  "name": "きょうだい撮影 7歳 女の子着物",
                  "price": "¥15,000"
                },
                {
                  "name": "きょうだい撮影 ハーフ成人（男の子）",
                  "price": "¥11,000"
                },
                {
                  "name": "きょうだい撮影 ハーフ成人（女の子）",
                  "price": "¥15,000"
                },
                {
                  "name": "カジュアル衣装（きょうだい・家族撮影のみ）",
                  "price": "¥3,300"
                },
                {
                  "name": "カジュアル衣装（ソロ撮影も希望 / +10cut追加）",
                  "price": "¥11,000"
                },
                {
                  "name": "ママ 着付け＋和装ヘアセット（着物レンタル）",
                  "price": "¥22,000"
                },
                {
                  "name": "ママ 着付けのみ（着物レンタル）",
                  "price": "¥16,000"
                },
                {
                  "name": "ママ 着付け＋和装ヘアセット（持込着物）",
                  "price": "¥17,000"
                },
                {
                  "name": "ママ 着付けのみ（持込着物）",
                  "price": "¥11,000"
                },
                {
                  "name": "ママ 和装ヘアセット",
                  "price": "¥7,700"
                },
                {
                  "name": "パパ 着付け（着物レンタル）",
                  "price": "¥13,000"
                },
                {
                  "name": "パパ 着付け（持込着物）",
                  "price": "¥8,800"
                }
              ],
              "gallery": []
            },
            {
              "cuts": 40,
              "label": "【 雅 】生花髪飾り ＋ 空間装飾／7歳 女の子",
              "price": "¥100,000",
              "duration": "2時間〜2時間30分",
              "description": "撮影料金 ¥15,000（7歳 女の子）＋ 生花髪飾り ＋ 空間装飾 ¥85,000 ＝ ¥100,000（土日祝 +¥5,500 / ハイシーズン10〜12月 全日 +¥5,500）",
              "includes": [
                "編集済みデータ 40枚",
                "ソロ写真 / 家族写真（撮影に入るお子様1人追加につき撮影料 +¥3,300）",
                "着物 1着",
                "ヘアメイク",
                "生花髪飾り ＋ 空間装飾"
              ],
              "options": [
                {
                  "name": "髪飾りイメージオーダー",
                  "price": "¥5,500"
                },
                {
                  "name": "髪飾り 1人追加",
                  "price": "¥12,000"
                },
                {
                  "name": "カラー背景紙",
                  "price": "¥3,300"
                },
                {
                  "name": "日本髪",
                  "price": "¥5,500"
                },
                {
                  "name": "カット数追加 10cut",
                  "price": "¥7,700"
                },
                {
                  "name": "2style +10cut追加（カジュアル衣装のみ）",
                  "price": "¥11,000"
                },
                {
                  "name": "きょうだい撮影 お宮参り",
                  "price": "¥8,800"
                },
                {
                  "name": "きょうだい撮影 3歳・5歳 男の子着物",
                  "price": "¥10,000"
                },
                {
                  "name": "きょうだい撮影 3歳 女の子着物",
                  "price": "¥13,000"
                },
                {
                  "name": "きょうだい撮影 7歳 女の子着物",
                  "price": "¥15,000"
                },
                {
                  "name": "きょうだい撮影 ハーフ成人（男の子）",
                  "price": "¥11,000"
                },
                {
                  "name": "きょうだい撮影 ハーフ成人（女の子）",
                  "price": "¥15,000"
                },
                {
                  "name": "カジュアル衣装（きょうだい・家族撮影のみ）",
                  "price": "¥3,300"
                },
                {
                  "name": "カジュアル衣装（ソロ撮影も希望 / +10cut追加）",
                  "price": "¥11,000"
                },
                {
                  "name": "ママ 着付け＋和装ヘアセット（着物レンタル）",
                  "price": "¥22,000"
                },
                {
                  "name": "ママ 着付けのみ（着物レンタル）",
                  "price": "¥16,000"
                },
                {
                  "name": "ママ 着付け＋和装ヘアセット（持込着物）",
                  "price": "¥17,000"
                },
                {
                  "name": "ママ 着付けのみ（持込着物）",
                  "price": "¥11,000"
                },
                {
                  "name": "ママ 和装ヘアセット",
                  "price": "¥7,700"
                },
                {
                  "name": "パパ 着付け（着物レンタル）",
                  "price": "¥13,000"
                },
                {
                  "name": "パパ 着付け（持込着物）",
                  "price": "¥8,800"
                }
              ],
              "gallery": []
            }
          ]
        },
        {
          "key": "halfseijin",
          "name": "ハーフ成人",
          "desc": "10歳の節目に。アンティーク着物の着付け・ヘアメイクから撮影まで、生花とともに残すハーフ成人の記念撮影プラン。",
          "tag": "40CUT - 撮影料金＋プラン",
          "detail": {
            "heroImage": "plan-half-seijin-maison-nr-kasugai-01.jpg",
            "tagline": "10歳の節目を、生花とともに。",
            "longDescription": "アンティーク着物のレンタルから着付け・ヘアメイク・撮影まで含んだ、手ぶらでお越しいただけるハーフ成人（10歳）の記念撮影プランです。\nご料金は「撮影料金（ハーフ成人 女の子）＋ プラン（生花髪飾り／空間装飾／両方）」の合計です。\n撮影データは40枚、ソロ写真とご家族写真の両方をお撮りします。",
            "notes": "※「撮影料金 ＋ プラン」の合計金額となります。オプションは別途となります。\n※所要時間は 2時間30分〜3時間 です。\n※土日祝は +¥5,500 となります。\n※ハイシーズン（10月〜12月）は全日 +¥5,500 となります（土日祝はさらに +¥5,500 で合計 +¥11,000）。\n※パパママ着物、ごきょうだいのお支度料は追加オプションとなります。\n※きょうだいオプションは＋10cut の追加撮影です。いずれもソロ撮影／きょうだい写真を含みます。\n※生花はスタジオでご用意するため、お持ち込みはご遠慮いただいております。\n※オプションでカット数を追加した場合の合計は、メイン撮影のお子様が1人の場合は最大50cut、2人以上の場合は最大70cutまで撮影可能です。\n※表示価格はすべて税込です。"
          },
          "variants": [
            {
              "cuts": 40,
              "label": "【 蕾 】生花髪飾り／ハーフ成人 女の子",
              "price": "¥65,000",
              "duration": "2時間30分〜3時間",
              "description": "撮影料金 ¥15,000（ハーフ成人 女の子）＋ 生花髪飾り ¥50,000 ＝ ¥65,000（土日祝 +¥5,500 / ハイシーズン10〜12月 全日 +¥5,500）",
              "includes": [
                "編集済みデータ 40枚",
                "ソロ写真 / 家族写真（撮影に入るお子様1人追加につき撮影料 +¥3,300）",
                "着物 1着",
                "ヘアメイク",
                "生花髪飾り or 手持ちフラワー（当日選んだ衣装に合わせてコーディネートします）"
              ],
              "options": [
                {
                  "name": "髪飾りイメージオーダー",
                  "price": "¥5,500"
                },
                {
                  "name": "髪飾り 1人追加",
                  "price": "¥12,000"
                },
                {
                  "name": "カラー背景紙",
                  "price": "¥3,300"
                },
                {
                  "name": "日本髪",
                  "price": "¥5,500"
                },
                {
                  "name": "カット数追加 10cut",
                  "price": "¥7,700"
                },
                {
                  "name": "2style +10cut追加（カジュアル衣装のみ）",
                  "price": "¥11,000"
                },
                {
                  "name": "きょうだい撮影 お宮参り",
                  "price": "¥8,800"
                },
                {
                  "name": "きょうだい撮影 3歳・5歳 男の子着物",
                  "price": "¥10,000"
                },
                {
                  "name": "きょうだい撮影 3歳 女の子着物",
                  "price": "¥13,000"
                },
                {
                  "name": "きょうだい撮影 7歳 女の子着物",
                  "price": "¥15,000"
                },
                {
                  "name": "きょうだい撮影 ハーフ成人（男の子）",
                  "price": "¥11,000"
                },
                {
                  "name": "きょうだい撮影 ハーフ成人（女の子）",
                  "price": "¥15,000"
                },
                {
                  "name": "カジュアル衣装（きょうだい・家族撮影のみ）",
                  "price": "¥3,300"
                },
                {
                  "name": "カジュアル衣装（ソロ撮影も希望 / +10cut追加）",
                  "price": "¥11,000"
                },
                {
                  "name": "ママ 着付け＋和装ヘアセット（着物レンタル）",
                  "price": "¥22,000"
                },
                {
                  "name": "ママ 着付けのみ（着物レンタル）",
                  "price": "¥16,000"
                },
                {
                  "name": "ママ 着付け＋和装ヘアセット（持込着物）",
                  "price": "¥17,000"
                },
                {
                  "name": "ママ 着付けのみ（持込着物）",
                  "price": "¥11,000"
                },
                {
                  "name": "ママ 和装ヘアセット",
                  "price": "¥7,700"
                },
                {
                  "name": "パパ 着付け（着物レンタル）",
                  "price": "¥13,000"
                },
                {
                  "name": "パパ 着付け（持込着物）",
                  "price": "¥8,800"
                }
              ],
              "gallery": []
            },
            {
              "cuts": 40,
              "label": "【 華 】空間装飾／ハーフ成人 女の子",
              "price": "¥88,000",
              "duration": "2時間30分〜3時間",
              "description": "撮影料金 ¥15,000（ハーフ成人 女の子）＋ 空間装飾 ¥73,000 ＝ ¥88,000（土日祝 +¥5,500 / ハイシーズン10〜12月 全日 +¥5,500）",
              "includes": [
                "編集済みデータ 40枚",
                "ソロ写真 / 家族写真（撮影に入るお子様1人追加につき撮影料 +¥3,300）",
                "着物 1着",
                "ヘアメイク",
                "空間装飾"
              ],
              "options": [
                {
                  "name": "髪飾りイメージオーダー",
                  "price": "¥5,500"
                },
                {
                  "name": "髪飾り 1人追加",
                  "price": "¥12,000"
                },
                {
                  "name": "カラー背景紙",
                  "price": "¥3,300"
                },
                {
                  "name": "日本髪",
                  "price": "¥5,500"
                },
                {
                  "name": "カット数追加 10cut",
                  "price": "¥7,700"
                },
                {
                  "name": "2style +10cut追加（カジュアル衣装のみ）",
                  "price": "¥11,000"
                },
                {
                  "name": "きょうだい撮影 お宮参り",
                  "price": "¥8,800"
                },
                {
                  "name": "きょうだい撮影 3歳・5歳 男の子着物",
                  "price": "¥10,000"
                },
                {
                  "name": "きょうだい撮影 3歳 女の子着物",
                  "price": "¥13,000"
                },
                {
                  "name": "きょうだい撮影 7歳 女の子着物",
                  "price": "¥15,000"
                },
                {
                  "name": "きょうだい撮影 ハーフ成人（男の子）",
                  "price": "¥11,000"
                },
                {
                  "name": "きょうだい撮影 ハーフ成人（女の子）",
                  "price": "¥15,000"
                },
                {
                  "name": "カジュアル衣装（きょうだい・家族撮影のみ）",
                  "price": "¥3,300"
                },
                {
                  "name": "カジュアル衣装（ソロ撮影も希望 / +10cut追加）",
                  "price": "¥11,000"
                },
                {
                  "name": "ママ 着付け＋和装ヘアセット（着物レンタル）",
                  "price": "¥22,000"
                },
                {
                  "name": "ママ 着付けのみ（着物レンタル）",
                  "price": "¥16,000"
                },
                {
                  "name": "ママ 着付け＋和装ヘアセット（持込着物）",
                  "price": "¥17,000"
                },
                {
                  "name": "ママ 着付けのみ（持込着物）",
                  "price": "¥11,000"
                },
                {
                  "name": "ママ 和装ヘアセット",
                  "price": "¥7,700"
                },
                {
                  "name": "パパ 着付け（着物レンタル）",
                  "price": "¥13,000"
                },
                {
                  "name": "パパ 着付け（持込着物）",
                  "price": "¥8,800"
                }
              ],
              "gallery": []
            },
            {
              "cuts": 40,
              "label": "【 雅 】生花髪飾り ＋ 空間装飾／ハーフ成人 女の子",
              "price": "¥100,000",
              "duration": "2時間30分〜3時間",
              "description": "撮影料金 ¥15,000（ハーフ成人 女の子）＋ 生花髪飾り ＋ 空間装飾 ¥85,000 ＝ ¥100,000（土日祝 +¥5,500 / ハイシーズン10〜12月 全日 +¥5,500）",
              "includes": [
                "編集済みデータ 40枚",
                "ソロ写真 / 家族写真（撮影に入るお子様1人追加につき撮影料 +¥3,300）",
                "着物 1着",
                "ヘアメイク",
                "生花髪飾り ＋ 空間装飾"
              ],
              "options": [
                {
                  "name": "髪飾りイメージオーダー",
                  "price": "¥5,500"
                },
                {
                  "name": "髪飾り 1人追加",
                  "price": "¥12,000"
                },
                {
                  "name": "カラー背景紙",
                  "price": "¥3,300"
                },
                {
                  "name": "日本髪",
                  "price": "¥5,500"
                },
                {
                  "name": "カット数追加 10cut",
                  "price": "¥7,700"
                },
                {
                  "name": "2style +10cut追加（カジュアル衣装のみ）",
                  "price": "¥11,000"
                },
                {
                  "name": "きょうだい撮影 お宮参り",
                  "price": "¥8,800"
                },
                {
                  "name": "きょうだい撮影 3歳・5歳 男の子着物",
                  "price": "¥10,000"
                },
                {
                  "name": "きょうだい撮影 3歳 女の子着物",
                  "price": "¥13,000"
                },
                {
                  "name": "きょうだい撮影 7歳 女の子着物",
                  "price": "¥15,000"
                },
                {
                  "name": "きょうだい撮影 ハーフ成人（男の子）",
                  "price": "¥11,000"
                },
                {
                  "name": "きょうだい撮影 ハーフ成人（女の子）",
                  "price": "¥15,000"
                },
                {
                  "name": "カジュアル衣装（きょうだい・家族撮影のみ）",
                  "price": "¥3,300"
                },
                {
                  "name": "カジュアル衣装（ソロ撮影も希望 / +10cut追加）",
                  "price": "¥11,000"
                },
                {
                  "name": "ママ 着付け＋和装ヘアセット（着物レンタル）",
                  "price": "¥22,000"
                },
                {
                  "name": "ママ 着付けのみ（着物レンタル）",
                  "price": "¥16,000"
                },
                {
                  "name": "ママ 着付け＋和装ヘアセット（持込着物）",
                  "price": "¥17,000"
                },
                {
                  "name": "ママ 着付けのみ（持込着物）",
                  "price": "¥11,000"
                },
                {
                  "name": "ママ 和装ヘアセット",
                  "price": "¥7,700"
                },
                {
                  "name": "パパ 着付け（着物レンタル）",
                  "price": "¥13,000"
                },
                {
                  "name": "パパ 着付け（持込着物）",
                  "price": "¥8,800"
                }
              ],
              "gallery": []
            }
          ]
        },
        {
          "key": "omiyamairi",
          "name": "お宮参り",
          "desc": "産着とカジュアル衣装の2着で。季節の生花とともに、生まれて間もない今の姿を残す記念撮影プラン。",
          "tag": "",
          "detail": {
            "heroImage": "plan-omiyamairi-maison-nr-kasugai-02.jpg",
            "tagline": "生まれて間もない今を、生花とともに。",
            "longDescription": "お宮参りは産着とカジュアル衣装の2着で。ソロ写真とご家族写真、季節の生花（5本）が含まれます。\n",
            "notes": "※土日祝は +¥5,500 となります。ハイシーズンの加算はありません。\n※所要時間は 2時間〜2時間30分 です。\n※オプションでカット数を追加した場合の合計は、メイン撮影のお子様が1人の場合は最大40cut、2人以上の場合は最大60cutまで撮影可能です。\n※表示価格はすべて税込です。"
          },
          "variants": [
            {
              "cuts": 30,
              "label": "お宮参り",
              "price": "¥42,000",
              "duration": "2時間〜2時間30分",
              "description": "お宮参り ¥42,000（土日祝 +¥5,500 / ハイシーズンの加算はありません）",
              "includes": [
                "編集済みデータ 30枚",
                "ソロ写真 / 家族写真",
                "産着とカジュアル衣装 2着",
                "季節の生花（5本）"
              ],
              "options": [
                {
                  "name": "空間装飾",
                  "price": "¥35,000"
                },
                {
                  "name": "瓶差し",
                  "price": "¥22,000"
                },
                {
                  "name": "ランドセル",
                  "price": "¥18,000"
                },
                {
                  "name": "カジュアル衣装（きょうだい・家族撮影のみ）",
                  "price": "¥3,300"
                },
                {
                  "name": "カジュアル衣装（ソロ撮影も希望 / +10cut追加）",
                  "price": "¥11,000"
                },
                {
                  "name": "カラー背景紙",
                  "price": "¥3,300"
                },
                {
                  "name": "カット数追加 10cut",
                  "price": "¥7,700"
                }
              ],
              "gallery": []
            }
          ]
        },
        {
          "key": "birthday",
          "name": "Baby & Kids",
          "desc": "1歳のスマッシュケーキ、お誕生日、入園・入学。季節の生花とともに、その年の姿を残す記念撮影プラン。",
          "tag": "",
          "detail": {
            "heroImage": "plan-birthday-maison-nr-kasugai-02.jpg",
            "tagline": "その年のいちばんを、生花とともに。",
            "longDescription": "1歳のお誕生日はスマッシュケーキ、それ以降のお誕生日や入園・入学はカジュアルで。ソロ写真とご家族写真、季節の生花（5本）が含まれます。\n",
            "notes": "※土日祝は +¥5,500 となります。ハイシーズンの加算はありません。\n※所要時間は 2時間〜2時間30分 です。\n※オプションでカット数を追加した場合の合計は、メイン撮影のお子様が1人の場合は最大40cut、2人以上の場合は最大60cutまで撮影可能です。\n※表示価格はすべて税込です。"
          },
          "variants": [
            {
              "cuts": 30,
              "label": "SMASH CAKE（1st Birthday）",
              "price": "¥42,000",
              "duration": "2時間〜2時間30分",
              "description": "SMASH CAKE ¥42,000（土日祝 +¥5,500 / ハイシーズンの加算はありません）",
              "includes": [
                "編集済みデータ 30枚",
                "ソロ写真 / 家族写真",
                "スマッシュケーキ（持込のみ）",
                "衣装 2着（レンタル衣装1着＋おむつ or 持込衣装1着）",
                "ヘアメイク（できるお子様）",
                "季節の生花（5本）"
              ],
              "options": [
                {
                  "name": "空間装飾",
                  "price": "¥35,000"
                },
                {
                  "name": "瓶差し",
                  "price": "¥22,000"
                },
                {
                  "name": "ランドセル",
                  "price": "¥18,000"
                },
                {
                  "name": "カジュアル衣装（きょうだい・家族撮影のみ）",
                  "price": "¥3,300"
                },
                {
                  "name": "カジュアル衣装（ソロ撮影も希望 / +10cut追加）",
                  "price": "¥11,000"
                },
                {
                  "name": "カラー背景紙",
                  "price": "¥3,300"
                },
                {
                  "name": "カット数追加 10cut",
                  "price": "¥7,700"
                }
              ],
              "gallery": []
            },
            {
              "cuts": 30,
              "label": "CASUAL（Birthday / 入園・入学）",
              "price": "¥39,000",
              "duration": "2時間〜2時間30分",
              "description": "CASUAL ¥39,000（土日祝 +¥5,500 / ハイシーズンの加算はありません）",
              "includes": [
                "編集済みデータ 30枚",
                "ソロ写真 / 家族写真",
                "衣装 1着",
                "ヘアメイク（できるお子様）",
                "季節の生花（5本）"
              ],
              "options": [
                {
                  "name": "空間装飾",
                  "price": "¥35,000"
                },
                {
                  "name": "瓶差し",
                  "price": "¥22,000"
                },
                {
                  "name": "ランドセル",
                  "price": "¥18,000"
                },
                {
                  "name": "カジュアル衣装（きょうだい・家族撮影のみ）",
                  "price": "¥3,300"
                },
                {
                  "name": "カジュアル衣装（ソロ撮影も希望 / +10cut追加）",
                  "price": "¥11,000"
                },
                {
                  "name": "カラー背景紙",
                  "price": "¥3,300"
                },
                {
                  "name": "カット数追加 10cut",
                  "price": "¥7,700"
                },
                {
                  "name": "2style +10cut追加（カジュアル衣装のみ）",
                  "price": "¥11,000"
                }
              ],
              "gallery": []
            }
          ]
        },
        {
          "key": "group",
          "name": "Group Photo",
          "desc": "お友だちやいとこ同士で。季節の生花とともに、みんなで過ごす今を残すグループ撮影プラン。",
          "tag": "15CUT - 基本プラン",
          "detail": {
            "heroImage": "plan-group-photo-maison-nr-kasugai-01.jpg",
            "tagline": "みんなで過ごす今を、生花とともに。",
            "longDescription": "お友だち・いとこ同士など、ご家族をまたいだグループでの撮影プランです。\nお子様2人・2パターン（例：お子様それぞれのソロ／集合写真）の撮影で、データは15枚です。\nお子様の追加（最大5人）や撮影パターンの追加はオプションでお選びいただけます。",
            "notes": "※衣装・小物のレンタルはありません。\n※土日祝は1家族につき +¥3,300 となります（ハイシーズンの加算はありません）。\n※9:30の枠のみ受け付けています。\n※ご参加は最大15人までです（それ以上の場合はご相談ください）。\n※撮影内容は事前に打ち合わせをさせていただきます。\n※表示価格はすべて税込です。"
          },
          "variants": [
            {
              "cuts": 15,
              "label": "基本プラン",
              "price": "¥39,000",
              "duration": "",
              "description": "基本プラン ¥39,000（お子様2人まで。1人追加 +¥12,000・最大5人／土日祝は1家族 +¥3,300・ハイシーズンの加算はありません）",
              "includes": [
                "編集済みデータ 15枚",
                "お子様2人まで",
                "撮影パターン 2パターンまで（例：①お子様それぞれのソロ ②集合写真）",
                "ヘアメイク",
                "季節の生花（最大5本）"
              ],
              "options": [
                {
                  "name": "メインのお子様 1人追加（最大5人まで）",
                  "price": "¥12,000"
                },
                {
                  "name": "撮影1パターン追加 +5cut（1回の撮影で1つまで）",
                  "price": "¥7,700"
                },
                {
                  "name": "空間装飾（ご参加のご家族で共有）",
                  "price": "¥35,000"
                },
                {
                  "name": "ママヘア（1人）",
                  "price": "¥3,300"
                },
                {
                  "name": "カラー背景紙",
                  "price": "¥3,300"
                }
              ],
              "gallery": []
            }
          ]
        },
        {
          "key": "comingsoon",
          "name": "Coming Soon",
          "desc": "ハーフ成人（男の子） / マタニティ",
          "cardImage": "plan-coming-soon-maison-nr-kasugai-04.jpg",
          "tag": "",
          "detail": null,
          "variants": []
        }
      ],
      "goods": {
        "heading": "Goods",
        "body": "想い出を形に残せるオリジナルグッズをご用意しています。",
        "items": [
          {
            "file": "kimono-3yo-boy-maison-nr-kasugai-03.jpg",
            "name": "アルバム",
            "price": "¥22,000〜",
            "desc": "厳選した写真を一冊に。"
          },
          {
            "file": "photo-family-maison-nr-kasugai-01.jpg",
            "name": "フォトフレーム",
            "price": "¥8,800〜",
            "desc": "お気に入りの一枚を飾って。"
          },
          {
            "file": "kimono-10yo-girl-maison-nr-kasugai-03.jpg",
            "name": "データUSB",
            "price": "¥5,500〜",
            "desc": "編集済みデータを全て保存してお渡しします（One Plan 20カット〜 / Family Plan 50カット〜）。"
          }
        ]
      },
      "calendar": {
        "heading": "Calendar",
        "body": "料金カレンダーは、準備が整い次第こちらで公開いたします。\n撮影料金・空き状況は、ご予約ページよりご確認ください。",
        "embedUrl": "",
        "note": "※定休日：火曜・水曜 / ※年末年始（12/28〜1/4）は休業いたします。 / ※撮影は完全予約制です。"
      },
      "reservation": {
        "heading": "Reservation",
        "body": "撮影のご予約は、公式サイトのご予約ページから承ります。",
        "formUrl": "",
        "note": ""
      },
      "cancelPolicy": {
        "heading": "Cancellation Policy",
        "body": "撮影のご予約をいただいた後、キャンセルされる場合は下記の通り料金が発生いたします。\nキャンセル料金は撮影メニューによって異なります。ご予約前に必ずご確認ください。",
        "items": [
          {
            "when": "Baby & Kids（カジュアル・お宮参り・スマッシュケーキ）",
            "fee": ""
          },
          {
            "when": "撮影日の3日前まで",
            "fee": "無料（予約サイトから日程変更・キャンセル可能）"
          },
          {
            "when": "撮影日の2日前〜前日",
            "fee": "撮影依頼料金の 50%"
          },
          {
            "when": "撮影日当日",
            "fee": "撮影依頼料金の 100%"
          },
          {
            "when": "生花オプション（空間装飾・瓶差し・ランドセル）（撮影日の7日前から）",
            "fee": "オプション料金の半額（日程の振替の場合もかかります）"
          },
          {
            "when": "日程の振替（1ヶ月以内の空き枠）",
            "fee": "1回まで無料"
          },
          {
            "when": "七五三（蕾を含むすべてのプラン）",
            "fee": ""
          },
          {
            "when": "撮影日の15日前まで",
            "fee": "無料（予約サイトから日程変更・キャンセル可能）"
          },
          {
            "when": "撮影日の14日前〜8日前",
            "fee": "撮影依頼料金の 30%"
          },
          {
            "when": "撮影日の7日前〜2日前",
            "fee": "撮影依頼料金の 50%"
          },
          {
            "when": "撮影日の前日・当日",
            "fee": "撮影依頼料金の 100%"
          },
          {
            "when": "日程の振替",
            "fee": "無料の振替はございません"
          }
        ],
        "note": "Baby & Kids は、1ヶ月以内の空き枠で日程調整にご協力いただける場合、日程の振替を1回まで無料で承ります。ただし、生花のオプション（空間装飾・瓶差し・ランドセル）をご注文の場合は、お花のご用意があるため、撮影日の7日前からオプション料金の半額がかかります。日程を振り替えた場合も同様です。七五三は、蕾を含むすべてのプランでキャンセル料金がかかり、無料の振替はございません。予約サイトでの日程変更・キャンセルは、Baby & Kids は撮影日の3日前まで、七五三は撮影日の15日前まで承ります。それ以降は、キャンセル料金がかかる期間のため、日程変更・キャンセルともにお電話でのみ承ります。お客様都合のキャンセル（体調不良を含む）は、理由を問わずキャンセル料金の対象となります。"
      },
      "qa": {
        "heading": "Q & A",
        "body": "よくいただくご質問をまとめました。\nその他のご質問はお気軽にお問い合わせください。",
        "items": [
          {
            "q": "何歳から撮影できますか？",
            "a": "生後1ヶ月のお子さまから撮影を承っております。お宮参りの記念撮影にも、ぜひご利用ください。"
          },
          {
            "q": "撮影時間はどれくらいですか？",
            "a": "ご来店からお帰りまで、2時間〜2時間30分ほどが目安です。七五三の着物での撮影も、カジュアル衣装での撮影も、お着替え・ヘアメイクを含めてほぼ同じお時間となります。当日はお子さまのご様子に合わせて無理なく進めてまいりますので、お時間に余裕をもってお越しいただけますと安心です。"
          },
          {
            "q": "きょうだいでの撮影は可能ですか？",
            "a": "はい、ごきょうだいでの撮影も承っております。ご予約の際に、撮影されるお子さまの人数をお知らせください。<br>ごきょうだいが撮影に入られる場合は、七五三・カジュアルなどのプランにかかわらず、おひとりにつき ¥3,300（おふたりの場合は ¥6,600）となります。カジュアル衣装（5歳前後までのサイズをご用意）とヘアメイクが含まれ、ごきょうだい揃っての写真やご家族写真をお撮りいただけます。<br>ごきょうだいも着物などでお支度される場合や、ソロ撮影もご希望の場合は、「きょうだいオプション」をご利用ください。+10cutの追加撮影が付き、ごきょうだいのソロ撮影もお楽しみいただけます。<br>【きょうだいオプション】お宮参り ¥8,800／3歳・5歳 男の子着物 ¥10,000／3歳 女の子着物 ¥13,000／7歳 女の子着物 ¥15,000／ハーフ成人（男の子）¥11,000／ハーフ成人（女の子）¥15,000／カジュアル衣装（ソロ撮影込み）¥11,000<br>きょうだいオプションをお選びいただいた場合は、¥3,300 はかからず、オプション料金のみとなります。"
          },
          {
            "q": "ニューボーン撮影はできますか？",
            "a": "恐れ入りますが、当スタジオではニューボーンフォトの撮影は行っておりません。生後1ヶ月からのご利用を心よりお待ちしております。"
          },
          {
            "q": "ペットと一緒に撮影できますか？",
            "a": "申し訳ございませんが、ペットとご一緒の撮影はお受けしておりません。ご理解のほどよろしくお願いいたします。"
          },
          {
            "q": "撮影カット数を増やすことはできますか？",
            "a": "はい、「カット数追加」オプション（10cut ¥7,700）で撮影カット数を増やしていただけます。<br>追加後の合計カット数は、七五三ではメイン撮影のお子さまがおひとりの場合で最大50cut、おふたり以上で最大70cutまで、お宮参り・Baby & Kidsではおひとりの場合で最大40cut、おふたり以上で最大60cutまでとなります。"
          },
          {
            "q": "七五三のプラン料金のほかに、かかる料金はありますか？",
            "a": "七五三のご料金は、「七五三撮影料金」＋「プラン料金」＋「オプション（任意）」の合計となります。七五三撮影料金は、お子さまの年齢・性別によって異なります。<br>3歳 女の子：¥13,000<br>7歳 女の子：¥15,000<br>3歳・5歳 男の子：¥10,000<br>（すべて税込）<br>また、撮影日によって次の料金が加わります。<br>土日祝日：+¥5,500<br>ハイシーズン（10〜12月）：+¥5,500"
          },
          {
            "q": "衣装は持ち込めますか？",
            "a": "はい、お気に入りのお洋服や衣装をぜひお持ちください。スタジオの衣装と組み合わせてコーディネートすることもできます。<br>なお、組み合わせたコーディネートは1着として撮影いたしますので、アイテムを付けた状態と外した状態の両方を撮影することはできかねます。あらかじめご了承ください。"
          },
          {
            "q": "持ち込みの着物で着付け・撮影はできますか？",
            "a": "はい、お持ち込みのお着物での着付け・撮影も承っております。<br>当日スムーズにお支度いただけるよう、肩上げを済ませた状態でのお持ち込みをお願いしております。<br>なお、結び帯のお着物につきましては、当店では着付けをお受けできかねますので、あらかじめご了承ください。"
          },
          {
            "q": "着物を遠方までレンタルすることはできますか？",
            "a": "恐れ入りますが、着物の遠方へのお貸し出しは行っておりません。ご了承いただけますと幸いです。"
          },
          {
            "q": "カジュアル衣装は何歳くらいのサイズまでありますか？",
            "a": "カジュアル衣装は、5歳前後のサイズまでご用意しております。<br>それより大きいサイズのお子さまは、恐れ入りますが、お気に入りのお洋服をお持ち込みいただけますようお願いいたします。"
          },
          {
            "q": "日本髪のヘアセットは可能ですか？",
            "a": "はい、七五三では日本髪のヘアセットをオプション（¥5,500）にて承っております。<br>日本髪の髪飾りは、プランに含まれる髪飾りかお持ち込みの髪飾りの、どちらか一方をお選びください。<br>【蕾】【雅】プラン：生花の髪飾りまたはお持ち込みの髪飾り<br>【華】プラン：着物の生地を使った小物またはお持ち込みの髪飾り<br>着物の生地を使った小物は日本髪用のものではないため、きれいにおつけできない場合がございます。あらかじめご了承ください。<br>日本髪用の髪飾りは当店ではご用意がございませんので、ご希望の場合はお手数ですがご持参いただけますようお願いいたします。<br>撮影の途中で、プランの髪飾りとお持ち込みの髪飾りを付け替えることはできかねますので、あらかじめご了承ください。"
          },
          {
            "q": "髪飾りはありますか？",
            "a": "七五三の【蕾】【雅】プランには、生花の髪飾り（または手持ちのフラワー）が含まれております。当日お選びいただいたお着物に合わせて、スタッフがコーディネートいたします。<br>【華】プランには生花の髪飾りは含まれませんが、空間全体を生花で彩る「空間装飾」が付いております。髪飾りは、お着物に合わせて、着物の生地を使った小物をご用意しております。"
          },
          {
            "q": "ママ・パパの着付けやヘアセットもお願いできますか？",
            "a": "はい、ママ・パパの着付けと、ママの和装ヘアセットも承っております。お着物はレンタル（身長に合わせてお選びいただけます）・お持ち込みのどちらでもご利用いただけます。<br>【ママ】着付け＋和装ヘアセット ¥22,000（お着物お持ち込みの場合 ¥17,000）／着付けのみ ¥16,000（お持ち込みの場合 ¥11,000）／和装ヘアセットのみ ¥7,700<br>【パパ】着付け ¥13,000（お着物お持ち込みの場合 ¥8,800）<br>なお、どのプランにもご家族での撮影が含まれております。ご家族撮影の際、和装以外のカジュアルな洋装でお越しのママには、ご希望に応じてヘアセットを1回分無料で承ります。和装でのヘアセットをご希望の場合は、¥7,700で追加いただけます。ヘアセットのあり・なしは、当日の変更も可能です。<br>足袋・肌着などは、お手数ですがご持参いただけますようお願いいたします。また、ママの和装ヘアには生花の髪飾りはお付けしておりませんので、あらかじめご了承ください。<br>なお、妊娠中のママのお着付けはお受けしておりません。ご理解のほどよろしくお願いいたします。<br><a href=\"kimono.html#mama\">ママ・パパの着物を見る →</a>"
          },
          {
            "q": "髪飾りを付ける人を増やすことはできますか？",
            "a": "はい、生花髪飾りは1名さま追加（¥12,000）にて承っております。ごきょうだいの髪飾りをご希望の際は、お気軽にご相談ください。なお、ママへの生花髪飾りはお付けできかねますので、あらかじめご了承ください。"
          },
          {
            "q": "生花を持ち込んで髪飾りとして付けてもらうことはできますか？",
            "a": "当スタジオの撮影プランには、すべて生花が含まれております。そのため、恐れ入りますが、生花のお持ち込みはご遠慮いただいております。ご理解のほどよろしくお願いいたします。"
          },
          {
            "q": "造花を持ち込んで、髪飾りや瓶差しのように飾ることはできますか？",
            "a": "当スタジオの撮影プランには、すべて生花が含まれております。そのため、恐れ入りますが、造花のお持ち込み（髪飾りとしてのご使用や、瓶差しのように飾るセッティングを含む）はご遠慮いただいております。<br>スタジオでご用意する生花で、お写真を華やかに彩りますので、ご了承いただけますと幸いです。"
          },
          {
            "q": "髪飾りのお花の色や種類は指定できますか？",
            "a": "生花髪飾りは、当日お選びいただいたお着物に合わせて、スタジオでコーディネートいたします。<br>お色や雰囲気にご希望がございましたら、「髪飾りイメージオーダー」オプション（¥5,500）にてイメージをお伺いいたします。なお、お花の品種のご指定は承っておりませんので、あらかじめご了承ください。"
          },
          {
            "q": "七五三の着物のほかに、もう1着着ることはできますか？",
            "a": "はい、「2style+10cut」オプションをご利用いただくと、七五三のお着物に加えて、カジュアル衣装でも撮影いただけます。撮影カット数も、10cut追加となります。<br>Baby & KidsのCASUALプラン（衣装1着）で、衣装をもう1着増やしたい場合も、同じく「2style+10cut」オプションにて承っております。なお、お宮参り・SMASH CAKEプランにはもともと衣装2着が含まれているため、こちらのオプションの対象外となります。"
          },
          {
            "q": "スマッシュケーキはできますか？",
            "a": "はい、Baby & Kidsの「SMASH CAKE（1st Birthday）」プラン（¥42,000）にて承っております。ケーキは、お手数ですがお客さまご自身でご用意のうえお持ち込みください。<br>衣装は2着までお楽しみいただけます。スマッシュケーキの撮影では、お子さまが思いきりケーキを楽しめるよう、おむつ姿またはお持ち込みの衣装で撮影いたします。スマッシュケーキ以外の撮影では、スタジオのレンタル衣装をお選びいただけます。<br>【当日のお持ち物】ケーキ／スマッシュケーキ用の持ち込み衣装／タオル・ウェットシート／保冷バッグ<br>ケーキをのせる台は当店でもご用意しておりますので、お貸し出しも可能です。お気に入りのものがございましたら、ぜひお持ちください。"
          },
          {
            "q": "撮影中に動画を撮影することはできますか？",
            "a": "はい、スマートフォンでの動画撮影は可能です。撮影中の楽しいご様子を、ぜひご家族の思い出に残してください。"
          },
          {
            "q": "一眼レフやミラーレスカメラ、デジタルカメラ、ビデオカメラ、三脚などを持ち込んで撮影できますか？",
            "a": "恐れ入りますが、一眼レフ・ミラーレスカメラ・デジタルカメラ・ビデオカメラ・三脚などのお持ち込みはご遠慮いただいております。<br>撮影中はお客さまやスタッフの移動が多く、機材との接触による思わぬ事故を防ぐためです。ご理解とご協力をお願いいたします。なお、スマートフォンでの撮影は可能です。"
          },
          {
            "q": "小物は持ち込めますか？",
            "a": "はい、お子さまのお気に入りのおもちゃや思い出の品など、ぜひお持ちください。<br>ただし、なまもの・壊れやすいものにつきましては、安全面・衛生面の観点からお持ち込みをご遠慮いただいております。また、撮影プランにはすべて生花が含まれておりますので、生花・造花のお持ち込みもご遠慮いただいております。"
          },
          {
            "q": "雨天時はどうなりますか？",
            "a": "屋内スタジオでの撮影ですので、雨の日も天候を気にせず、予定どおり撮影いたします。なお、雨天時や曇りなど外の光が少ない日は、ストロボや照明を使用して撮影することもございます。"
          },
          {
            "q": "ご家族撮影のとき、大人の靴は持っていく必要がありますか？",
            "a": "七五三のご家族撮影では足元まで写りますので、撮影でお履きになるママ・パパの靴をお持ちいただけますようお願いいたします。<br>スタジオ内は土足でのご入室をご遠慮いただいておりますので、お持ちいただく靴は、未使用のもの、または靴底をきれいに拭いたものをご用意ください。ご協力をお願いいたします。<br>なお、カジュアル衣装でのご家族撮影は、裸足での撮影が多くなっております。"
          },
          {
            "q": "撮影データはどのように受け取れますか？",
            "a": "撮影後、フォトグラファーがお写真のセレクトから編集までを丁寧に行い、撮影日から2週間以内にLINEにてダウンロードのご案内をお送りいたします。<br>データをスムーズに保存いただけるよう、スマートフォンなどの空き容量をご確認いただけますと安心です。<br>なお、アルバムやフォトフレームなどの商品は撮影プランには含まれておりません。ご購入いただいた場合は、後日お届けいたします。"
          },
          {
            "q": "撮影後、自分で写真を選ぶことはできますか？",
            "a": "当日は数百枚のお写真を撮影いたしますので、その中からフォトグラファーが厳選したお写真をお届けしております。<br>そのため、お客さまご自身でお写真をお選びいただく形式は行っておりません。あらかじめご了承ください。"
          },
          {
            "q": "持ち込んだUSBにデータを入れてもらうことはできますか？",
            "a": "撮影データは、撮影日から2週間以内にLINEにてダウンロードのご案内をお送りいたします。<br>なお、お持ち込みのUSBへのデータ保存は承っておりませんので、あらかじめご了承ください。"
          },
          {
            "q": "撮影当日に商品を購入しなかった場合、後日購入することはできますか？",
            "a": "はい、撮影日以降もご購入いただけます。ご希望の際は、お電話またはLINEにてお気軽にご連絡ください。"
          },
          {
            "q": "予約はどのようにすればよいですか？",
            "a": "HPのご予約ページから、撮影プラン・日時・お客さま情報をご入力ください。入力後に表示される画面からLINEを開き、ボタンを押していただくとご予約が確定します（LINEの友だち追加が必要です）。<br>ご予約確定後に撮影アンケートが届きますので、お手数ですが、その場でご回答いただけますと幸いです。"
          },
          {
            "q": "予約の変更・キャンセルはできますか？",
            "a": "Baby & Kids（お宮参りを含む）は撮影日の3日前まで、七五三は撮影日の15日前まで、予約サイトから日程の変更・キャンセルを承っております。それ以降はキャンセル料が発生する期間となりますので、お電話にてご連絡ください。<br>詳しくは<a href=\"cancel-policy.html\">キャンセルポリシー</a>をご覧ください。"
          },
          {
            "q": "事前に衣装やスタジオを見学することはできますか？",
            "a": "はい、事前にご予約いただければ、衣装やスタジオをご見学いただけます。<br>見学のお時間は16:00または16:30からとなります。ご希望の際は、お気軽にお問い合わせください。"
          },
          {
            "q": "駐車場はありますか？",
            "a": "スタジオ前と、スタジオ横の砂利のスペースに、お客さま専用の駐車場をご用意しております。台数に限りがございますので、あらかじめご了承ください。"
          },
          {
            "q": "支払い方法は何が使えますか？",
            "a": "現金のほか、クレジットカード、PayPay、楽天ペイをご利用いただけます。"
          },
          {
            "q": "撮影当日に子どもが発熱・体調不良になった場合はどうすればよいですか？",
            "a": "お子さまの体調を第一に、どうぞ無理をなさらないでください。発熱や体調不良の場合は、お電話またはLINEにてお早めにご連絡ください。<br>【七五三以外のメニュー（お宮参り・Baby & Kidsなど）】1回に限り、無料でご予約の振替を承ります。<br>振替はご予約の撮影日から1ヶ月以内で、空きのある日にご変更いただける場合に限ります。<br>【七五三】撮影日の15日前までは、無料で日程変更・キャンセルを承ります。それ以降は、体調不良の場合もキャンセルポリシーに基づくキャンセル料を頂戴しておりますので、あらかじめご了承ください。<br>詳しくは<a href=\"cancel-policy.html\">キャンセルポリシー</a>をご覧ください。"
          },
          {
            "q": "家族やきょうだいが感染症にかかった場合も日程変更できますか？",
            "a": "七五三以外のメニューでは、ご家族やごきょうだいが感染症にかかられた場合も、6-1と同じ条件で日程の振替を承ります。七五三の場合は、6-1のとおりキャンセルポリシーに基づく対応となります。ほかのお客さまやスタッフへの感染を防ぐため、ご理解とご協力をお願いいたします。"
          },
          {
            "q": "熱がある場合も撮影できますか？",
            "a": "37.5℃以上の発熱がある場合は、日程の変更をご検討ください。<br>体調がすぐれないときは、お子さまもご機嫌や集中力が続きにくく、いつもの笑顔や自然な表情を引き出しにくくなってしまいます。せっかくの記念のお写真を素敵に残すためにも、体調が整った日にあらためてお越しいただけますと幸いです。<br>日程変更の条件は、6-1をご覧ください。"
          },
          {
            "q": "撮影中はマスクを着用する必要がありますか？",
            "a": "マスクの着用は、お客さまのご判断におまかせしております。撮影の際は、マスクを外してのお撮影となります。"
          }
        ],
        "categories": [
          {
            "title": "撮影・料金について",
            "items": [
              {
                "q": "何歳から撮影できますか？",
                "a": "生後1ヶ月のお子さまから撮影を承っております。お宮参りの記念撮影にも、ぜひご利用ください。"
              },
              {
                "q": "撮影時間はどれくらいですか？",
                "a": "ご来店からお帰りまで、2時間〜2時間30分ほどが目安です。七五三の着物での撮影も、カジュアル衣装での撮影も、お着替え・ヘアメイクを含めてほぼ同じお時間となります。当日はお子さまのご様子に合わせて無理なく進めてまいりますので、お時間に余裕をもってお越しいただけますと安心です。"
              },
              {
                "q": "きょうだいでの撮影は可能ですか？",
                "a": "はい、ごきょうだいでの撮影も承っております。ご予約の際に、撮影されるお子さまの人数をお知らせください。<br>ごきょうだいが撮影に入られる場合は、七五三・カジュアルなどのプランにかかわらず、おひとりにつき ¥3,300（おふたりの場合は ¥6,600）となります。カジュアル衣装（5歳前後までのサイズをご用意）とヘアメイクが含まれ、ごきょうだい揃っての写真やご家族写真をお撮りいただけます。<br>ごきょうだいも着物などでお支度される場合や、ソロ撮影もご希望の場合は、「きょうだいオプション」をご利用ください。+10cutの追加撮影が付き、ごきょうだいのソロ撮影もお楽しみいただけます。<br>【きょうだいオプション】お宮参り ¥8,800／3歳・5歳 男の子着物 ¥10,000／3歳 女の子着物 ¥13,000／7歳 女の子着物 ¥15,000／ハーフ成人（男の子）¥11,000／ハーフ成人（女の子）¥15,000／カジュアル衣装（ソロ撮影込み）¥11,000<br>きょうだいオプションをお選びいただいた場合は、¥3,300 はかからず、オプション料金のみとなります。"
              },
              {
                "q": "ニューボーン撮影はできますか？",
                "a": "恐れ入りますが、当スタジオではニューボーンフォトの撮影は行っておりません。生後1ヶ月からのご利用を心よりお待ちしております。"
              },
              {
                "q": "ペットと一緒に撮影できますか？",
                "a": "申し訳ございませんが、ペットとご一緒の撮影はお受けしておりません。ご理解のほどよろしくお願いいたします。"
              },
              {
                "q": "撮影カット数を増やすことはできますか？",
                "a": "はい、「カット数追加」オプション（10cut ¥7,700）で撮影カット数を増やしていただけます。<br>追加後の合計カット数は、七五三ではメイン撮影のお子さまがおひとりの場合で最大50cut、おふたり以上で最大70cutまで、お宮参り・Baby & Kidsではおひとりの場合で最大40cut、おふたり以上で最大60cutまでとなります。"
              },
              {
                "q": "七五三のプラン料金のほかに、かかる料金はありますか？",
                "a": "七五三のご料金は、「七五三撮影料金」＋「プラン料金」＋「オプション（任意）」の合計となります。七五三撮影料金は、お子さまの年齢・性別によって異なります。<br>3歳 女の子：¥13,000<br>7歳 女の子：¥15,000<br>3歳・5歳 男の子：¥10,000<br>（すべて税込）<br>また、撮影日によって次の料金が加わります。<br>土日祝日：+¥5,500<br>ハイシーズン（10〜12月）：+¥5,500"
              }
            ]
          },
          {
            "title": "衣装・スタイリングについて",
            "items": [
              {
                "q": "衣装は持ち込めますか？",
                "a": "はい、お気に入りのお洋服や衣装をぜひお持ちください。スタジオの衣装と組み合わせてコーディネートすることもできます。<br>なお、組み合わせたコーディネートは1着として撮影いたしますので、アイテムを付けた状態と外した状態の両方を撮影することはできかねます。あらかじめご了承ください。"
              },
              {
                "q": "持ち込みの着物で着付け・撮影はできますか？",
                "a": "はい、お持ち込みのお着物での着付け・撮影も承っております。<br>当日スムーズにお支度いただけるよう、肩上げを済ませた状態でのお持ち込みをお願いしております。<br>なお、結び帯のお着物につきましては、当店では着付けをお受けできかねますので、あらかじめご了承ください。"
              },
              {
                "q": "着物を遠方までレンタルすることはできますか？",
                "a": "恐れ入りますが、着物の遠方へのお貸し出しは行っておりません。ご了承いただけますと幸いです。"
              },
              {
                "q": "カジュアル衣装は何歳くらいのサイズまでありますか？",
                "a": "カジュアル衣装は、5歳前後のサイズまでご用意しております。<br>それより大きいサイズのお子さまは、恐れ入りますが、お気に入りのお洋服をお持ち込みいただけますようお願いいたします。"
              },
              {
                "q": "日本髪のヘアセットは可能ですか？",
                "a": "はい、七五三では日本髪のヘアセットをオプション（¥5,500）にて承っております。<br>日本髪の髪飾りは、プランに含まれる髪飾りかお持ち込みの髪飾りの、どちらか一方をお選びください。<br>【蕾】【雅】プラン：生花の髪飾りまたはお持ち込みの髪飾り<br>【華】プラン：着物の生地を使った小物またはお持ち込みの髪飾り<br>着物の生地を使った小物は日本髪用のものではないため、きれいにおつけできない場合がございます。あらかじめご了承ください。<br>日本髪用の髪飾りは当店ではご用意がございませんので、ご希望の場合はお手数ですがご持参いただけますようお願いいたします。<br>撮影の途中で、プランの髪飾りとお持ち込みの髪飾りを付け替えることはできかねますので、あらかじめご了承ください。"
              },
              {
                "q": "髪飾りはありますか？",
                "a": "七五三の【蕾】【雅】プランには、生花の髪飾り（または手持ちのフラワー）が含まれております。当日お選びいただいたお着物に合わせて、スタッフがコーディネートいたします。<br>【華】プランには生花の髪飾りは含まれませんが、空間全体を生花で彩る「空間装飾」が付いております。髪飾りは、お着物に合わせて、着物の生地を使った小物をご用意しております。"
              },
              {
                "q": "ママ・パパの着付けやヘアセットもお願いできますか？",
                "a": "はい、ママ・パパの着付けと、ママの和装ヘアセットも承っております。お着物はレンタル（身長に合わせてお選びいただけます）・お持ち込みのどちらでもご利用いただけます。<br>【ママ】着付け＋和装ヘアセット ¥22,000（お着物お持ち込みの場合 ¥17,000）／着付けのみ ¥16,000（お持ち込みの場合 ¥11,000）／和装ヘアセットのみ ¥7,700<br>【パパ】着付け ¥13,000（お着物お持ち込みの場合 ¥8,800）<br>なお、どのプランにもご家族での撮影が含まれております。ご家族撮影の際、和装以外のカジュアルな洋装でお越しのママには、ご希望に応じてヘアセットを1回分無料で承ります。和装でのヘアセットをご希望の場合は、¥7,700で追加いただけます。ヘアセットのあり・なしは、当日の変更も可能です。<br>足袋・肌着などは、お手数ですがご持参いただけますようお願いいたします。また、ママの和装ヘアには生花の髪飾りはお付けしておりませんので、あらかじめご了承ください。<br>なお、妊娠中のママのお着付けはお受けしておりません。ご理解のほどよろしくお願いいたします。<br><a href=\"kimono.html#mama\">ママ・パパの着物を見る →</a>"
              },
              {
                "q": "髪飾りを付ける人を増やすことはできますか？",
                "a": "はい、生花髪飾りは1名さま追加（¥12,000）にて承っております。ごきょうだいの髪飾りをご希望の際は、お気軽にご相談ください。なお、ママへの生花髪飾りはお付けできかねますので、あらかじめご了承ください。"
              },
              {
                "q": "生花を持ち込んで髪飾りとして付けてもらうことはできますか？",
                "a": "当スタジオの撮影プランには、すべて生花が含まれております。そのため、恐れ入りますが、生花のお持ち込みはご遠慮いただいております。ご理解のほどよろしくお願いいたします。"
              },
              {
                "q": "造花を持ち込んで、髪飾りや瓶差しのように飾ることはできますか？",
                "a": "当スタジオの撮影プランには、すべて生花が含まれております。そのため、恐れ入りますが、造花のお持ち込み（髪飾りとしてのご使用や、瓶差しのように飾るセッティングを含む）はご遠慮いただいております。<br>スタジオでご用意する生花で、お写真を華やかに彩りますので、ご了承いただけますと幸いです。"
              },
              {
                "q": "髪飾りのお花の色や種類は指定できますか？",
                "a": "生花髪飾りは、当日お選びいただいたお着物に合わせて、スタジオでコーディネートいたします。<br>お色や雰囲気にご希望がございましたら、「髪飾りイメージオーダー」オプション（¥5,500）にてイメージをお伺いいたします。なお、お花の品種のご指定は承っておりませんので、あらかじめご了承ください。"
              },
              {
                "q": "七五三の着物のほかに、もう1着着ることはできますか？",
                "a": "はい、「2style+10cut」オプションをご利用いただくと、七五三のお着物に加えて、カジュアル衣装でも撮影いただけます。撮影カット数も、10cut追加となります。<br>Baby & KidsのCASUALプラン（衣装1着）で、衣装をもう1着増やしたい場合も、同じく「2style+10cut」オプションにて承っております。なお、お宮参り・SMASH CAKEプランにはもともと衣装2着が含まれているため、こちらのオプションの対象外となります。"
              }
            ]
          },
          {
            "title": "撮影内容・お持ち込みについて",
            "items": [
              {
                "q": "スマッシュケーキはできますか？",
                "a": "はい、Baby & Kidsの「SMASH CAKE（1st Birthday）」プラン（¥42,000）にて承っております。ケーキは、お手数ですがお客さまご自身でご用意のうえお持ち込みください。<br>衣装は2着までお楽しみいただけます。スマッシュケーキの撮影では、お子さまが思いきりケーキを楽しめるよう、おむつ姿またはお持ち込みの衣装で撮影いたします。スマッシュケーキ以外の撮影では、スタジオのレンタル衣装をお選びいただけます。<br>【当日のお持ち物】ケーキ／スマッシュケーキ用の持ち込み衣装／タオル・ウェットシート／保冷バッグ<br>ケーキをのせる台は当店でもご用意しておりますので、お貸し出しも可能です。お気に入りのものがございましたら、ぜひお持ちください。"
              },
              {
                "q": "撮影中に動画を撮影することはできますか？",
                "a": "はい、スマートフォンでの動画撮影は可能です。撮影中の楽しいご様子を、ぜひご家族の思い出に残してください。"
              },
              {
                "q": "一眼レフやミラーレスカメラ、デジタルカメラ、ビデオカメラ、三脚などを持ち込んで撮影できますか？",
                "a": "恐れ入りますが、一眼レフ・ミラーレスカメラ・デジタルカメラ・ビデオカメラ・三脚などのお持ち込みはご遠慮いただいております。<br>撮影中はお客さまやスタッフの移動が多く、機材との接触による思わぬ事故を防ぐためです。ご理解とご協力をお願いいたします。なお、スマートフォンでの撮影は可能です。"
              },
              {
                "q": "小物は持ち込めますか？",
                "a": "はい、お子さまのお気に入りのおもちゃや思い出の品など、ぜひお持ちください。<br>ただし、なまもの・壊れやすいものにつきましては、安全面・衛生面の観点からお持ち込みをご遠慮いただいております。また、撮影プランにはすべて生花が含まれておりますので、生花・造花のお持ち込みもご遠慮いただいております。"
              },
              {
                "q": "雨天時はどうなりますか？",
                "a": "屋内スタジオでの撮影ですので、雨の日も天候を気にせず、予定どおり撮影いたします。なお、雨天時や曇りなど外の光が少ない日は、ストロボや照明を使用して撮影することもございます。"
              },
              {
                "q": "ご家族撮影のとき、大人の靴は持っていく必要がありますか？",
                "a": "七五三のご家族撮影では足元まで写りますので、撮影でお履きになるママ・パパの靴をお持ちいただけますようお願いいたします。<br>スタジオ内は土足でのご入室をご遠慮いただいておりますので、お持ちいただく靴は、未使用のもの、または靴底をきれいに拭いたものをご用意ください。ご協力をお願いいたします。<br>なお、カジュアル衣装でのご家族撮影は、裸足での撮影が多くなっております。"
              }
            ]
          },
          {
            "title": "撮影データ・商品について",
            "items": [
              {
                "q": "撮影データはどのように受け取れますか？",
                "a": "撮影後、フォトグラファーがお写真のセレクトから編集までを丁寧に行い、撮影日から2週間以内にLINEにてダウンロードのご案内をお送りいたします。<br>データをスムーズに保存いただけるよう、スマートフォンなどの空き容量をご確認いただけますと安心です。<br>なお、アルバムやフォトフレームなどの商品は撮影プランには含まれておりません。ご購入いただいた場合は、後日お届けいたします。"
              },
              {
                "q": "撮影後、自分で写真を選ぶことはできますか？",
                "a": "当日は数百枚のお写真を撮影いたしますので、その中からフォトグラファーが厳選したお写真をお届けしております。<br>そのため、お客さまご自身でお写真をお選びいただく形式は行っておりません。あらかじめご了承ください。"
              },
              {
                "q": "持ち込んだUSBにデータを入れてもらうことはできますか？",
                "a": "撮影データは、撮影日から2週間以内にLINEにてダウンロードのご案内をお送りいたします。<br>なお、お持ち込みのUSBへのデータ保存は承っておりませんので、あらかじめご了承ください。"
              },
              {
                "q": "撮影当日に商品を購入しなかった場合、後日購入することはできますか？",
                "a": "はい、撮影日以降もご購入いただけます。ご希望の際は、お電話またはLINEにてお気軽にご連絡ください。"
              }
            ]
          },
          {
            "title": "ご予約・ご来店について",
            "items": [
              {
                "q": "予約はどのようにすればよいですか？",
                "a": "HPのご予約ページから、撮影プラン・日時・お客さま情報をご入力ください。入力後に表示される画面からLINEを開き、ボタンを押していただくとご予約が確定します（LINEの友だち追加が必要です）。<br>ご予約確定後に撮影アンケートが届きますので、お手数ですが、その場でご回答いただけますと幸いです。"
              },
              {
                "q": "予約の変更・キャンセルはできますか？",
                "a": "Baby & Kids（お宮参りを含む）は撮影日の3日前まで、七五三は撮影日の15日前まで、予約サイトから日程の変更・キャンセルを承っております。それ以降はキャンセル料が発生する期間となりますので、お電話にてご連絡ください。<br>詳しくは<a href=\"cancel-policy.html\">キャンセルポリシー</a>をご覧ください。"
              },
              {
                "q": "事前に衣装やスタジオを見学することはできますか？",
                "a": "はい、事前にご予約いただければ、衣装やスタジオをご見学いただけます。<br>見学のお時間は16:00または16:30からとなります。ご希望の際は、お気軽にお問い合わせください。"
              },
              {
                "q": "駐車場はありますか？",
                "a": "スタジオ前と、スタジオ横の砂利のスペースに、お客さま専用の駐車場をご用意しております。台数に限りがございますので、あらかじめご了承ください。"
              },
              {
                "q": "支払い方法は何が使えますか？",
                "a": "現金のほか、クレジットカード、PayPay、楽天ペイをご利用いただけます。"
              }
            ]
          },
          {
            "title": "体調・感染症について",
            "items": [
              {
                "q": "撮影当日に子どもが発熱・体調不良になった場合はどうすればよいですか？",
                "a": "お子さまの体調を第一に、どうぞ無理をなさらないでください。発熱や体調不良の場合は、お電話またはLINEにてお早めにご連絡ください。<br>【七五三以外のメニュー（お宮参り・Baby & Kidsなど）】1回に限り、無料でご予約の振替を承ります。<br>振替はご予約の撮影日から1ヶ月以内で、空きのある日にご変更いただける場合に限ります。<br>【七五三】撮影日の15日前までは、無料で日程変更・キャンセルを承ります。それ以降は、体調不良の場合もキャンセルポリシーに基づくキャンセル料を頂戴しておりますので、あらかじめご了承ください。<br>詳しくは<a href=\"cancel-policy.html\">キャンセルポリシー</a>をご覧ください。"
              },
              {
                "q": "家族やきょうだいが感染症にかかった場合も日程変更できますか？",
                "a": "七五三以外のメニューでは、ご家族やごきょうだいが感染症にかかられた場合も、6-1と同じ条件で日程の振替を承ります。七五三の場合は、6-1のとおりキャンセルポリシーに基づく対応となります。ほかのお客さまやスタッフへの感染を防ぐため、ご理解とご協力をお願いいたします。"
              },
              {
                "q": "熱がある場合も撮影できますか？",
                "a": "37.5℃以上の発熱がある場合は、日程の変更をご検討ください。<br>体調がすぐれないときは、お子さまもご機嫌や集中力が続きにくく、いつもの笑顔や自然な表情を引き出しにくくなってしまいます。せっかくの記念のお写真を素敵に残すためにも、体調が整った日にあらためてお越しいただけますと幸いです。<br>日程変更の条件は、6-1をご覧ください。"
              },
              {
                "q": "撮影中はマスクを着用する必要がありますか？",
                "a": "マスクの着用は、お客さまのご判断におまかせしております。撮影の際は、マスクを外してのお撮影となります。"
              }
            ]
          }
        ]
      },
      "flow": {
        "heading": "Flow",
        "body": "ご予約から撮影、納品までの流れをご案内します。",
        "steps": [
          {
            "title": "撮影プランと日時を選ぶ",
            "desc": "ご予約ページで、撮影プラン・ご希望の日時・お客様情報を順にお選びいただきます。空いている枠だけが表示されます。",
            "note": ""
          },
          {
            "title": "LINEで予約を確定する",
            "desc": "入力後の画面からLINEを開き、ボタンを押すだけで確定します。メッセージを送る操作はいりません。",
            "note": "LINEの友だち追加が必要です"
          },
          {
            "title": "確定のご案内が届く",
            "desc": "LINEのトークとメールに、確定のご案内をお送りします。この時点でお席が確保されます。",
            "note": ""
          },
          {
            "title": "撮影アンケートにご回答",
            "desc": "確定のご案内と一緒に、撮影アンケートをお送りします。お子様の人数やご希望のイメージを伺うもので、2〜3分で終わります。ご回答がないと、当日のご準備が整いません。",
            "note": "後日ではなく、ご案内が届いたその場でご回答ください",
            "urgent": true
          },
          {
            "title": "事前の電話カウンセリング",
            "desc": "お電話で、撮影内容・衣装・ご希望のイメージを伺います。",
            "note": "ご予約から7営業日以内"
          },
          {
            "title": "撮影・2週間以内にデータ納品",
            "desc": "撮影後、フォトグラファーがお写真のセレクト・編集を行い、撮影日から2週間以内にLINEでダウンロードのご案内をお送りします。スマホの空き容量をご確認ください。",
            "note": "アルバム・フォトフレームなどは後日納品"
          }
        ]
      },
      "recruit": {
        "heading": "Recruit",
        "body": "現在、募集しておりません。",
        "positions": [],
        "contactEmail": "recruit@trunklii.com"
      },
      "ctaHeading": "",
      "ctaNote": "最新情報はInstagramで",
      "menuSheets": [
        {
          "key": "753",
          "eyebrow": "SHICHI-GO-SAN · 2026",
          "title": "七五三 撮影メニュー",
          "lead": "ご料金は <b>撮影料金</b> ＋ <b>プラン</b> ＋ <b>オプション（任意）</b> の合計です。",
          "steps": [
            {
              "no": "①",
              "req": true,
              "title": "七五三撮影料金",
              "type": "fees",
              "items": [
                {
                  "label": "3歳 女の子",
                  "price": 13000,
                  "image": "plan-753-3yo-girl-maison-nr-kasugai-01.jpg",
                  "en": "GIRL · 3 YEARS"
                },
                {
                  "label": "7歳 女の子",
                  "price": 15000,
                  "image": "plan-753-7yo-girl-maison-nr-kasugai-01.jpg",
                  "en": "GIRL · 7 YEARS"
                },
                {
                  "label": "3歳・5歳 男の子",
                  "price": 10000,
                  "image": "plan-753-3-5yo-boy-maison-nr-kasugai-01.jpg",
                  "en": "BOY · 3 & 5 YEARS"
                }
              ],
              "label": "753撮影料金"
            },
            {
              "no": "②",
              "req": true,
              "title": "プラン料金",
              "sub": "いずれか1つをお選びください",
              "type": "plans",
              "items": [
                {
                  "name": "【 蕾 】生花髪飾り",
                  "en": "TSUBOMI · HAIR ORNAMENT",
                  "price": 50000,
                  "includes": [
                    "データ 40枚",
                    "ソロ / 家族写真（撮影に入るお子様1人追加につき撮影料 +¥3,300）",
                    "着物 1着",
                    "ヘアメイク",
                    "生花髪飾り or 手持ちフラワー"
                  ],
                  "note": "当日選んだ衣装に合わせてコーディネートします",
                  "image": "plan-753-fresh-flower-maison-nr-kasugai-01.jpg"
                },
                {
                  "name": "【 華 】空間装飾",
                  "en": "HANA · SPACE DECORATION",
                  "price": 73000,
                  "includes": [
                    "データ 40枚",
                    "ソロ / 家族写真（撮影に入るお子様1人追加につき撮影料 +¥3,300）",
                    "着物 1着",
                    "ヘアメイク",
                    "空間装飾"
                  ],
                  "image": "plan-753-space-decoration-maison-nr-kasugai-01.jpg",
                  "note": "LINEにて事前打ち合わせがあります"
                },
                {
                  "name": "【 雅 】生花髪飾り ＋ 空間装飾",
                  "en": "MIYABI · HAIR ORNAMENT + SPACE DECORATION",
                  "price": 85000,
                  "includes": [
                    "データ 40枚",
                    "ソロ / 家族写真（撮影に入るお子様1人追加につき撮影料 +¥3,300）",
                    "着物 1着",
                    "ヘアメイク",
                    "生花髪飾り ＋ 空間装飾"
                  ],
                  "image": "plan-753-fresh-flower-space-decoration-maison-nr-kasugai-01.jpg",
                  "note": "LINEにて事前打ち合わせがあります"
                }
              ]
            },
            {
              "no": "③",
              "req": false,
              "title": "オプション料金（任意）",
              "type": "optionGroups",
              "items": [
                {
                  "title": "大人着物",
                  "en": "FOR PARENTS",
                  "rows": [
                    {
                      "head": "ママ（着物レンタル）"
                    },
                    {
                      "name": "着付け＋和装ヘアセット",
                      "price": "¥22,000"
                    },
                    {
                      "name": "着付けのみ",
                      "price": "¥16,000"
                    },
                    {
                      "head": "ママ（持込着物）"
                    },
                    {
                      "name": "着付け＋和装ヘアセット",
                      "price": "¥17,000"
                    },
                    {
                      "name": "着付けのみ",
                      "price": "¥11,000"
                    },
                    {
                      "name": "和装ヘアセット",
                      "price": "¥7,700"
                    },
                    {
                      "head": "パパ（着物レンタル）"
                    },
                    {
                      "name": "着付け",
                      "price": "¥13,000"
                    },
                    {
                      "head": "パパ（持込着物）"
                    },
                    {
                      "name": "着付け",
                      "price": "¥8,800"
                    }
                  ],
                  "link": {
                    "href": "kimono.html#mama",
                    "label": "ママ・パパの着物を見る",
                    "en": "Rental Kimono for Parents",
                    "images": [
                      "kimono-adult-mama-detail-maison-nr-kasugai-04.jpg",
                      "kimono-adult-papa-detail-maison-nr-kasugai-01.jpg",
                      "kimono-adult-mama-detail-maison-nr-kasugai-05.jpg"
                    ]
                  }
                },
                {
                  "title": "生花髪飾り",
                  "en": "HAIR ORNAMENT",
                  "rows": [
                    {
                      "name": "髪飾りイメージオーダー",
                      "price": "¥5,500",
                      "sub": "色や花材の希望はオプション追加になります"
                    },
                    {
                      "name": "髪飾り 1人追加",
                      "price": "¥12,000"
                    }
                  ],
                  "stack": true
                },
                {
                  "title": "その他",
                  "en": "OTHERS",
                  "rows": [
                    {
                      "name": "カラー背景紙",
                      "price": "¥3,300"
                    },
                    {
                      "name": "日本髪",
                      "price": "¥5,500"
                    },
                    {
                      "name": "カット数追加 10cut",
                      "price": "¥7,700"
                    },
                    {
                      "name": "2style +10cut追加",
                      "price": "¥11,000",
                      "sub": "カジュアル衣装のみ / ヘアチェンジあり"
                    }
                  ],
                  "stack": true
                },
                {
                  "title": "きょうだい",
                  "en": "SIBLING",
                  "rows": [
                    {
                      "name": "お宮参り",
                      "price": "¥8,800"
                    },
                    {
                      "name": "3歳・5歳 男の子着物",
                      "price": "¥10,000"
                    },
                    {
                      "name": "3歳 女の子着物",
                      "price": "¥13,000"
                    },
                    {
                      "name": "7歳 女の子着物",
                      "price": "¥15,000"
                    },
                    {
                      "name": "ハーフ成人（男の子）",
                      "price": "¥11,000"
                    },
                    {
                      "name": "ハーフ成人（女の子）",
                      "price": "¥15,000"
                    },
                    {
                      "name": "カジュアル衣装",
                      "price": "¥3,300",
                      "sub": "きょうだい・家族撮影のみ希望の場合"
                    },
                    {
                      "name": "カジュアル衣装",
                      "price": "¥11,000",
                      "sub": "ソロ撮影も希望の場合 / +10cut追加"
                    }
                  ],
                  "note": "お宮参り・着物・ハーフ成人のオプションは +10cut の追加撮影です（ソロ撮影 / きょうだい撮影 が可能）。カジュアル衣装は ¥11,000 の場合のみ +10cut の追加撮影となります。"
                }
              ]
            }
          ],
          "surcharge": {
            "weekendLabel": "土日祝は",
            "weekend": "+¥5,500",
            "footer": "ハイシーズン（10月〜12月）は全日 +¥5,500"
          },
          "notes": [
            "例：3歳 男の子／生花髪飾り／10月の平日 ＝ ¥10,000 ＋ ¥50,000 ＋ ¥5,500 ＝ ¥65,500。7歳 女の子／生花髪飾り＋空間装飾／10月の土曜 ＝ ¥15,000 ＋ ¥85,000 ＋ ¥11,000 ＝ ¥111,000。",
            "所要時間は 2時間〜2時間30分 です。",
            "全てのプランに生花がついています。",
            "ごきょうだいのお支度料は追加オプションとなります。",
            "オプションでカット数を追加した場合の合計は、メイン撮影のお子様が1人の場合は最大50cut、2人以上の場合は最大70cutまで撮影可能です。",
            "生花はこちらでご用意するため、お持ち込みはご遠慮いただいております。"
          ]
        },
        {
          "key": "halfseijin",
          "eyebrow": "HALF COMING OF AGE · 2026",
          "title": "ハーフ成人 撮影メニュー",
          "lead": "ご料金は <b>撮影料金</b> ＋ <b>プラン</b> ＋ <b>オプション（任意）</b> の合計です。",
          "steps": [
            {
              "no": "①",
              "req": true,
              "title": "ハーフ成人撮影料金",
              "type": "fees",
              "items": [
                {
                  "label": "ハーフ成人 女の子",
                  "price": 15000,
                  "image": "plan-half-seijin-maison-nr-kasugai-01.jpg",
                  "en": "GIRL · 10 YEARS"
                }
              ],
              "label": "ハーフ成人撮影料金"
            },
            {
              "no": "②",
              "req": true,
              "title": "プラン料金",
              "sub": "いずれか1つをお選びください",
              "type": "plans",
              "items": [
                {
                  "name": "【 蕾 】生花髪飾り",
                  "en": "TSUBOMI · HAIR ORNAMENT",
                  "price": 50000,
                  "includes": [
                    "データ 40枚",
                    "ソロ / 家族写真（撮影に入るお子様1人追加につき撮影料 +¥3,300）",
                    "着物 1着",
                    "ヘアメイク",
                    "生花髪飾り or 手持ちフラワー"
                  ],
                  "note": "当日選んだ衣装に合わせてコーディネートします",
                  "image": "plan-753-fresh-flower-maison-nr-kasugai-01.jpg"
                },
                {
                  "name": "【 華 】空間装飾",
                  "en": "HANA · SPACE DECORATION",
                  "price": 73000,
                  "includes": [
                    "データ 40枚",
                    "ソロ / 家族写真（撮影に入るお子様1人追加につき撮影料 +¥3,300）",
                    "着物 1着",
                    "ヘアメイク",
                    "空間装飾"
                  ],
                  "image": "plan-753-space-decoration-maison-nr-kasugai-01.jpg",
                  "note": "LINEにて事前打ち合わせがあります"
                },
                {
                  "name": "【 雅 】生花髪飾り ＋ 空間装飾",
                  "en": "MIYABI · HAIR ORNAMENT + SPACE DECORATION",
                  "price": 85000,
                  "includes": [
                    "データ 40枚",
                    "ソロ / 家族写真（撮影に入るお子様1人追加につき撮影料 +¥3,300）",
                    "着物 1着",
                    "ヘアメイク",
                    "生花髪飾り ＋ 空間装飾"
                  ],
                  "image": "plan-753-fresh-flower-space-decoration-maison-nr-kasugai-01.jpg",
                  "note": "LINEにて事前打ち合わせがあります"
                }
              ]
            },
            {
              "no": "③",
              "req": false,
              "title": "オプション料金（任意）",
              "type": "optionGroups",
              "items": [
                {
                  "title": "大人着物",
                  "en": "FOR PARENTS",
                  "rows": [
                    {
                      "head": "ママ（着物レンタル）"
                    },
                    {
                      "name": "着付け＋和装ヘアセット",
                      "price": "¥22,000"
                    },
                    {
                      "name": "着付けのみ",
                      "price": "¥16,000"
                    },
                    {
                      "head": "ママ（持込着物）"
                    },
                    {
                      "name": "着付け＋和装ヘアセット",
                      "price": "¥17,000"
                    },
                    {
                      "name": "着付けのみ",
                      "price": "¥11,000"
                    },
                    {
                      "name": "和装ヘアセット",
                      "price": "¥7,700"
                    },
                    {
                      "head": "パパ（着物レンタル）"
                    },
                    {
                      "name": "着付け",
                      "price": "¥13,000"
                    },
                    {
                      "head": "パパ（持込着物）"
                    },
                    {
                      "name": "着付け",
                      "price": "¥8,800"
                    }
                  ],
                  "link": {
                    "href": "kimono.html#mama",
                    "label": "ママ・パパの着物を見る",
                    "en": "Rental Kimono for Parents",
                    "images": [
                      "kimono-adult-mama-detail-maison-nr-kasugai-04.jpg",
                      "kimono-adult-papa-detail-maison-nr-kasugai-01.jpg",
                      "kimono-adult-mama-detail-maison-nr-kasugai-05.jpg"
                    ]
                  }
                },
                {
                  "title": "生花髪飾り",
                  "en": "HAIR ORNAMENT",
                  "rows": [
                    {
                      "name": "髪飾りイメージオーダー",
                      "price": "¥5,500",
                      "sub": "色や花材の希望はオプション追加になります"
                    },
                    {
                      "name": "髪飾り 1人追加",
                      "price": "¥12,000"
                    }
                  ],
                  "stack": true
                },
                {
                  "title": "その他",
                  "en": "OTHERS",
                  "rows": [
                    {
                      "name": "カラー背景紙",
                      "price": "¥3,300"
                    },
                    {
                      "name": "日本髪",
                      "price": "¥5,500"
                    },
                    {
                      "name": "カット数追加 10cut",
                      "price": "¥7,700"
                    },
                    {
                      "name": "2style +10cut追加",
                      "price": "¥11,000",
                      "sub": "カジュアル衣装のみ / ヘアチェンジあり"
                    }
                  ],
                  "stack": true
                },
                {
                  "title": "きょうだい",
                  "en": "SIBLING",
                  "rows": [
                    {
                      "name": "お宮参り",
                      "price": "¥8,800"
                    },
                    {
                      "name": "3歳・5歳 男の子着物",
                      "price": "¥10,000"
                    },
                    {
                      "name": "3歳 女の子着物",
                      "price": "¥13,000"
                    },
                    {
                      "name": "7歳 女の子着物",
                      "price": "¥15,000"
                    },
                    {
                      "name": "ハーフ成人（男の子）",
                      "price": "¥11,000"
                    },
                    {
                      "name": "ハーフ成人（女の子）",
                      "price": "¥15,000"
                    },
                    {
                      "name": "カジュアル衣装",
                      "price": "¥3,300",
                      "sub": "きょうだい・家族撮影のみ希望の場合"
                    },
                    {
                      "name": "カジュアル衣装",
                      "price": "¥11,000",
                      "sub": "ソロ撮影も希望の場合 / +10cut追加"
                    }
                  ],
                  "note": "お宮参り・着物・ハーフ成人のオプションは +10cut の追加撮影です（ソロ撮影 / きょうだい撮影 が可能）。カジュアル衣装は ¥11,000 の場合のみ +10cut の追加撮影となります。"
                }
              ]
            }
          ],
          "surcharge": {
            "weekendLabel": "土日祝は",
            "weekend": "+¥5,500",
            "footer": "ハイシーズン（10月〜12月）は全日 +¥5,500"
          },
          "notes": [
            "例：ハーフ成人 女の子／生花髪飾り／10月の平日 ＝ ¥15,000 ＋ ¥50,000 ＋ ¥5,500 ＝ ¥70,500。ハーフ成人 女の子／生花髪飾り＋空間装飾／10月の土曜 ＝ ¥15,000 ＋ ¥85,000 ＋ ¥11,000 ＝ ¥111,000。",
            "所要時間は 2時間30分〜3時間 です。",
            "全てのプランに生花がついています。",
            "ごきょうだいのお支度料は追加オプションとなります。",
            "オプションでカット数を追加した場合の合計は、メイン撮影のお子様が1人の場合は最大50cut、2人以上の場合は最大70cutまで撮影可能です。",
            "生花はこちらでご用意するため、お持ち込みはご遠慮いただいております。"
          ]
        },
        {
          "key": "omiyamairi",
          "eyebrow": "OMIYAMAIRI · 2026",
          "title": "お宮参り 撮影メニュー",
          "lead": "ご料金は <b>撮影料金</b> ＋ <b>オプション（任意）</b> の合計です。",
          "surcharge": {
            "weekendLabel": "土日祝は",
            "weekend": "+¥5,500",
            "footer": ""
          },
          "notes": [
            "例：お宮参り／10月の土曜 ＝ ¥42,000 ＋ ¥5,500 ＝ ¥47,500。平日 ＝ ¥42,000。",
            "所要時間は 2時間〜2時間30分 です。",
            "ハイシーズン（10月〜12月）の加算はありません。",
            "全てのプランに生花がついています。季節の生花は撮影アイテムとしてお子様の周りに置いたり手に持って使います。",
            "ごきょうだいのお支度料は追加オプションとなります。",
            "オプションでカット数を追加した場合の合計は、メイン撮影のお子様が1人の場合は最大40cut、2人以上の場合は最大60cutまで撮影可能です。"
          ],
          "steps": [
            {
              "no": "①",
              "req": true,
              "title": "撮影料金",
              "type": "plans",
              "label": "お宮参り 撮影料金",
              "items": [
                {
                  "name": "お宮参り",
                  "en": "OMIYAMAIRI",
                  "price": 42000,
                  "image": "plan-omiyamairi-maison-nr-kasugai-02.jpg",
                  "includes": [
                    "データ 30枚",
                    "ソロ / 家族写真",
                    "産着とカジュアル衣装 2着",
                    "季節の生花（5本）"
                  ]
                }
              ]
            },
            {
              "no": "②",
              "req": false,
              "title": "オプション料金（任意）",
              "type": "optionGroups",
              "items": [
                {
                  "title": "生花",
                  "en": "FLOWER",
                  "rows": [
                    {
                      "name": "空間装飾",
                      "price": "¥35,000"
                    },
                    {
                      "name": "瓶差し",
                      "price": "¥22,000"
                    },
                    {
                      "name": "ランドセル",
                      "price": "¥18,000"
                    }
                  ]
                },
                {
                  "title": "きょうだい",
                  "en": "SIBLING",
                  "rows": [
                    {
                      "name": "カジュアル衣装",
                      "price": "¥3,300",
                      "sub": "きょうだい・家族撮影のみ希望の場合"
                    },
                    {
                      "name": "カジュアル衣装",
                      "price": "¥11,000",
                      "sub": "ソロ撮影も希望の場合 / +10cut追加"
                    }
                  ]
                },
                {
                  "title": "その他",
                  "en": "OTHER",
                  "rows": [
                    {
                      "name": "カラー背景紙",
                      "price": "¥3,300"
                    },
                    {
                      "name": "カット数追加 10cut",
                      "price": "¥7,700"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "key": "birthday",
          "eyebrow": "SMASH CAKE / CASUAL · 2026",
          "title": "Baby & Kids 撮影メニュー",
          "lead": "ご料金は <b>撮影料金</b> ＋ <b>オプション（任意）</b> の合計です。",
          "steps": [
            {
              "no": "①",
              "req": true,
              "title": "撮影料金",
              "type": "plans",
              "items": [
                {
                  "name": "SMASH CAKE",
                  "en": "1ST BIRTHDAY",
                  "price": 42000,
                  "image": "plan-birthday-maison-nr-kasugai-03.jpg",
                  "includes": [
                    "データ 30枚",
                    "ソロ / 家族写真",
                    "スマッシュケーキ（持込のみ）",
                    "衣装 2着",
                    "ヘアメイク（できるお子様）",
                    "季節の生花（5本）"
                  ],
                  "note": "衣装はレンタル衣装1着＋おむつ or 持込衣装1着（スマッシュケーキ用）"
                },
                {
                  "name": "CASUAL",
                  "en": "BIRTHDAY / 入園・入学",
                  "price": 39000,
                  "image": "plan-birthday-maison-nr-kasugai-02.jpg",
                  "includes": [
                    "データ 30枚",
                    "ソロ / 家族写真",
                    "衣装 1着",
                    "ヘアメイク（できるお子様）",
                    "季節の生花（5本）"
                  ]
                }
              ],
              "label": "Baby & Kids 撮影料金"
            },
            {
              "no": "②",
              "req": false,
              "title": "オプション料金（任意）",
              "type": "optionGroups",
              "items": [
                {
                  "title": "生花",
                  "en": "FLOWER",
                  "rows": [
                    {
                      "name": "空間装飾",
                      "price": "¥35,000"
                    },
                    {
                      "name": "瓶差し",
                      "price": "¥22,000"
                    },
                    {
                      "name": "ランドセル",
                      "price": "¥18,000"
                    }
                  ]
                },
                {
                  "title": "きょうだい",
                  "en": "SIBLING",
                  "rows": [
                    {
                      "name": "カジュアル衣装",
                      "price": "¥3,300",
                      "sub": "きょうだい・家族撮影のみ希望の場合"
                    },
                    {
                      "name": "カジュアル衣装",
                      "price": "¥11,000",
                      "sub": "ソロ撮影も希望の場合 / +10cut追加"
                    }
                  ]
                },
                {
                  "title": "その他",
                  "en": "OTHER",
                  "rows": [
                    {
                      "name": "カラー背景紙",
                      "price": "¥3,300"
                    },
                    {
                      "name": "カット数追加 10cut",
                      "price": "¥7,700"
                    },
                    {
                      "name": "2style +10cut追加",
                      "price": "¥11,000",
                      "sub": "CASUALプランのみ / カジュアル衣装 / ヘアチェンジあり"
                    }
                  ]
                }
              ]
            }
          ],
          "surcharge": {
            "weekendLabel": "土日祝は",
            "weekend": "+¥5,500",
            "footer": ""
          },
          "notes": [
            "例：CASUAL／10月の土曜 ＝ ¥39,000 ＋ ¥5,500 ＝ ¥44,500。SMASH CAKE／平日 ＝ ¥42,000。",
            "所要時間は 2時間〜2時間30分 です。",
            "ハイシーズン（10月〜12月）の加算はありません。",
            "全てのプランに生花がついています。季節の生花は撮影アイテムとしてお子様の周りに置いたり手に持って使います。",
            "ごきょうだいのお支度料は追加オプションとなります。",
            "オプションでカット数を追加した場合の合計は、メイン撮影のお子様が1人の場合は最大40cut、2人以上の場合は最大60cutまで撮影可能です。"
          ]
        },
        {
          "key": "group",
          "eyebrow": "GROUP PHOTO · 2026",
          "title": "グループフォト 撮影メニュー",
          "lead": "ご料金は <b>基本プラン</b> ＋ <b>オプション（任意）</b> の合計です。",
          "photos": [
            "plan-group-photo-maison-nr-kasugai-02.jpg",
            "plan-group-photo-maison-nr-kasugai-03.jpg",
            "plan-group-photo-maison-nr-kasugai-04.jpg",
            "plan-group-photo-maison-nr-kasugai-05.jpg"
          ],
          "steps": [
            {
              "no": "①",
              "req": true,
              "title": "基本プラン",
              "type": "plans",
              "label": "グループフォト 基本プラン",
              "items": [
                {
                  "name": "基本プラン",
                  "en": "BASIC PLAN · 15CUT",
                  "price": 39000,
                  "image": "plan-group-photo-maison-nr-kasugai-01.jpg",
                  "includes": [
                    "データ 15枚",
                    "お子様2人まで",
                    "撮影パターン 2パターンまで（例：①お子様それぞれのソロ ②集合写真）",
                    "ヘアメイク",
                    "季節の生花（最大5本）"
                  ],
                  "note": "衣装・小物のレンタルはありません"
                }
              ]
            },
            {
              "no": "②",
              "req": false,
              "title": "オプション料金（任意）",
              "type": "optionGroups",
              "items": [
                {
                  "title": "オプション",
                  "en": "OPTION",
                  "rows": [
                    {
                      "name": "メインのお子様 1人追加",
                      "price": "¥12,000",
                      "sub": "1人あたり / 最大5人まで"
                    },
                    {
                      "name": "撮影1パターン追加 +5cut",
                      "price": "¥7,700",
                      "sub": "1回の撮影で追加は1つまで"
                    },
                    {
                      "name": "空間装飾",
                      "price": "¥35,000",
                      "sub": "ご参加のご家族で共有してお使いいただけます"
                    },
                    {
                      "name": "ママヘア",
                      "price": "¥3,300",
                      "sub": "1人あたり"
                    },
                    {
                      "name": "カラー背景紙",
                      "price": "¥3,300"
                    }
                  ]
                }
              ]
            }
          ],
          "surcharge": {
            "weekendLabel": "土日祝は1家族",
            "weekend": "+¥3,300",
            "footer": ""
          },
          "notes": [
            "例：お子様3人・2家族／土曜 ＝ ¥39,000 ＋ ¥12,000 ＋ ¥3,300 × 2家族 ＝ ¥57,600。",
            "データは最大60cutまでです（後日納品）。",
            "お子様全員の集合写真は最大15枚までです。",
            "無料のママヘアはありません。",
            "9:30の枠のみ受け付けています。",
            "ご参加は最大15人までです（それ以上の場合はご相談ください）。",
            "撮影内容は事前に打ち合わせをさせていただきます。内容によっては撮影日の変更をお願いする場合がございます。",
            "ハイシーズン（10月〜12月）の加算はありません。"
          ]
        }
      ]
    }
  }
};
