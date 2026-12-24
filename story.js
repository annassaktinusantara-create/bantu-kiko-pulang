// Muat sebagai skrip biasa. Tanda · memisahkan suku kata untuk penyorotan.
window.STORY = {
  "judul": "Bantu Kiko Pulang",
  "awal": "pembuka",
  "adegan": {
    "pembuka": {
      "judul": "Bantu Kiko Pulang",
      "video": "assets/video/01-pembuka.mp4",
      "ulang": true,
      "visual": "Kiko berjalan mengitari satu pohon sambil menangis. Ia melintas di depan batang, menghilang sejenak di belakangnya, lalu muncul kembali. Gerakan berulang mulus dengan latar diam.",
      "kalimat": [],
      "narator": "",
      "pilihan": {
        "PLAY": "01-di-bawah-pohon"
      },
      "tantangan": null
    },
    "01-di-bawah-pohon": {
      "judul": "Di bawah pohon",
      "video": "assets/video/01-pembuka.mp4",
      "ulang": false,
      "visual": "Tampilkan bingkai awal klip pembuka saat Kiko terlihat jelas sedang menangis di bawah pohon. Hentikan gerakan dan mulai narasi.",
      "kalimat": [
        {
          "teks": "Ini Kiko.",
          "sukuKata": "I·ni Ki·ko."
        },
        {
          "teks": "Kiko menangis di bawah pohon.",
          "sukuKata": "Ki·ko me·na·ngis di ba·wah po·hon."
        },
        {
          "teks": "Tadi, Ibu ada di sini.",
          "sukuKata": "Ta·di, I·bu a·da di si·ni."
        },
        {
          "teks": "Kiko menoleh ke kiri.",
          "sukuKata": "Ki·ko me·no·leh ke ki·ri."
        },
        {
          "teks": "Kiko menoleh ke kanan.",
          "sukuKata": "Ki·ko me·no·leh ke ka·nan."
        },
        {
          "teks": "“Ibuku hilang!”",
          "sukuKata": "“I·bu·ku hi·lang!”"
        },
        {
          "teks": "Kiko mencari ibunya.",
          "sukuKata": "Ki·ko men·ca·ri i·bu·nya."
        },
        {
          "teks": "“Aku ingin pulang bersama Ibu.”",
          "sukuKata": "“A·ku i·ngin pu·lang ber·sa·ma I·bu.”"
        },
        {
          "teks": "“Maukah kamu membantuku?”",
          "sukuKata": "“Ma·u·kah ka·mu mem·ban·tu·ku?”"
        }
      ],
      "narator": "Ini Kiko. Kiko menangis di bawah pohon. Tadi, Ibu ada di sini. Kiko menoleh ke kiri. Kiko menoleh ke kanan. “Ibuku hilang!” Kiko mencari ibunya. “Aku ingin pulang bersama Ibu.” “Maukah kamu membantuku?”",
      "pujian": "Terima kasih sudah datang!",
      "cobaLagi": "Ayo bantu Kiko lagi.",
      "pilihan": {
        "MAU!": "02-hilang"
      },
      "tantangan": null,
      "bingkaiDiam": 0
    },
    "02-hilang": {
      "judul": "Jejak atau suara?",
      "video": "assets/video/02-hilang.mp4",
      "ulang": false,
      "visual": "Kiko sendirian di hutan. Jejak besar mengarah ke kiri. Telinganya menoleh ke kanan saat terdengar suara kucing dalam narasi.",
      "kalimat": [
        {
          "teks": "Kiko sendirian di hutan.",
          "sukuKata": "Ki·ko sen·di·ri·an di hu·tan."
        },
        {
          "teks": "“Ibu, Ibu di mana?”",
          "sukuKata": "“I·bu, I·bu di ma·na?”"
        },
        {
          "teks": "Kiko melihat jejak besar.",
          "sukuKata": "Ki·ko me·li·hat je·jak be·sar."
        },
        {
          "teks": "“Apa itu jejak Ibu?”",
          "sukuKata": "“A·pa i·tu je·jak I·bu?”"
        },
        {
          "teks": "Dari semak terdengar suara.",
          "sukuKata": "Da·ri se·mak ter·de·ngar su·a·ra."
        },
        {
          "teks": "“Meong, meong!”",
          "sukuKata": "“Me·ong, me·ong!”"
        },
        {
          "teks": "“Apa itu suara Ibu?”",
          "sukuKata": "“A·pa i·tu su·a·ra I·bu?”"
        }
      ],
      "narator": "Kiko sendirian di hutan. “Ibu, Ibu di mana?” Kiko melihat jejak besar. “Apa itu jejak Ibu?” Dari semak terdengar suara. “Meong, meong!” “Apa itu suara Ibu?”",
      "pilihan": {
        "Ikut jejak": "03a-bebek",
        "Ikut suara": "03b-bubu"
      },
      "tantangan": {
        "tingkat": 1,
        "jenis": "susun",
        "setelah": "pilihan",
        "perintah": {
          "teks": "Ayo susun nama Kiko!",
          "sukuKata": "A·yo su·sun na·ma Ki·ko!"
        },
        "opsi": [
          "Ki",
          "ko",
          "bu"
        ],
        "jawaban": [
          "Ki",
          "ko"
        ],
        "petunjuk": [
          {
            "teks": "Cari Ki, awal nama Kiko.",
            "sukuKata": "Ca·ri Ki, a·wal na·ma Ki·ko."
          },
          {
            "teks": "Sekarang, cari ko.",
            "sukuKata": "Se·ka·rang, ca·ri ko."
          }
        ],
        "baca": {
          "teks": "Baca bersama: Kiko!",
          "sukuKata": "Ba·ca ber·sa·ma: Ki·ko!"
        },
        "pujian": {
          "teks": "Kiko jadi agak semangat.",
          "sukuKata": "Ki·ko ja·di a·gak se·ma·ngat."
        }
      }
    },
    "03a-bebek": {
      "judul": "Sepatu siapa?",
      "video": "assets/video/03a-bebek.mp4",
      "ulang": false,
      "visual": "Jejak itu berakhir di kaki Bebek. Setiap kali Bebek mengangkat kaki, sepatu botnya hampir lepas. Bebek menunjuk ke sungai.",
      "kalimat": [
        {
          "teks": "Kiko mengikuti jejak itu.",
          "sukuKata": "Ki·ko me·ngi·ku·ti je·jak i·tu."
        },
        {
          "teks": "Tapi, kok ada sepatu?",
          "sukuKata": "Ta·pi, kok a·da se·pa·tu?"
        },
        {
          "teks": "Rupanya itu jejak Bebek!",
          "sukuKata": "Ru·pa·nya i·tu je·jak Be·bek!"
        },
        {
          "teks": "Bebek memakai sepatu bot.",
          "sukuKata": "Be·bek me·ma·kai se·pa·tu bot."
        },
        {
          "teks": "Bot itu terlalu besar.",
          "sukuKata": "Bot i·tu ter·la·lu be·sar."
        },
        {
          "teks": "Satu bot hampir lepas!",
          "sukuKata": "Sa·tu bot ham·pir le·pas!"
        },
        {
          "teks": "“Bebek, kamu melihat Ibuku?”",
          "sukuKata": "“Be·bek, ka·mu me·li·hat I·bu·ku?”"
        },
        {
          "teks": "Bebek menunjuk ke sungai.",
          "sukuKata": "Be·bek me·nun·juk ke su·ngai."
        }
      ],
      "narator": "Kiko mengikuti jejak itu. Tapi, kok ada sepatu? Rupanya itu jejak Bebek! Bebek memakai sepatu bot. Bot itu terlalu besar. Satu bot hampir lepas! “Bebek, kamu melihat Ibuku?” Bebek menunjuk ke sungai.",
      "berikutnya": "04-sungai",
      "tantangan": {
        "tingkat": 2,
        "jenis": "pilih",
        "setelah": 5,
        "perintah": {
          "teks": "Ayo pasang! Cari kata bot.",
          "sukuKata": "A·yo pa·sang! Ca·ri ka·ta bot."
        },
        "opsi": [
          "bot",
          "bak",
          "bus"
        ],
        "jawaban": [
          "bot"
        ],
        "petunjuk": [
          {
            "teks": "Coba bunyikan bo, lalu t.",
            "sukuKata": "Co·ba bu·nyi·kan bo, la·lu t."
          }
        ],
        "baca": {
          "teks": "Baca bersama: bot!",
          "sukuKata": "Ba·ca ber·sa·ma: bot!"
        },
        "pujian": {
          "teks": "Bot Bebek terpasang lagi.",
          "sukuKata": "Bot Be·bek ter·pa·sang la·gi."
        }
      }
    },
    "03b-bubu": {
      "judul": "Siapa yang mengeong?",
      "video": "assets/video/03b-bubu.mp4",
      "ulang": false,
      "visual": "Kiko mengintip ke balik daun. Bubu membuka paruh dan menirukan suara kucing lagi. Sayapnya menunjuk ke sungai.",
      "kalimat": [
        {
          "teks": "Kiko mengintip dari balik daun.",
          "sukuKata": "Ki·ko me·ngin·tip da·ri ba·lik da·un."
        },
        {
          "teks": "“Ibu, aku di sini!”",
          "sukuKata": "“I·bu, a·ku di si·ni!”"
        },
        {
          "teks": "“Meong, meong!”",
          "sukuKata": "“Me·ong, me·ong!”"
        },
        {
          "teks": "Eh, itu Bubu si Burung!",
          "sukuKata": "Eh, i·tu Bu·bu si Bu·rung!"
        },
        {
          "teks": "Bubu bisa meniru suara kucing.",
          "sukuKata": "Bu·bu bi·sa me·ni·ru su·a·ra ku·cing."
        },
        {
          "teks": "“Bubu, kamu melihat Ibuku?”",
          "sukuKata": "“Bu·bu, ka·mu me·li·hat I·bu·ku?”"
        },
        {
          "teks": "Bubu menunjuk dengan sayapnya.",
          "sukuKata": "Bu·bu me·nun·juk de·ngan sa·yap·nya."
        },
        {
          "teks": "“Ke sungai, Kiko!”",
          "sukuKata": "“Ke su·ngai, Ki·ko!”"
        }
      ],
      "narator": "Kiko mengintip dari balik daun. “Ibu, aku di sini!” “Meong, meong!” Eh, itu Bubu si Burung! Bubu bisa meniru suara kucing. “Bubu, kamu melihat Ibuku?” Bubu menunjuk dengan sayapnya. “Ke sungai, Kiko!”",
      "berikutnya": "04-sungai",
      "tantangan": {
        "tingkat": 2,
        "jenis": "pilih",
        "setelah": 4,
        "perintah": {
          "teks": "Ayo panggil nama Bubu!",
          "sukuKata": "A·yo pang·gil na·ma Bu·bu!"
        },
        "opsi": [
          "Budi",
          "Bibi",
          "Bubu"
        ],
        "jawaban": [
          "Bubu"
        ],
        "petunjuk": [
          {
            "teks": "Baca perlahan, Bu lalu bu.",
            "sukuKata": "Ba·ca per·la·han, Bu la·lu bu."
          }
        ],
        "baca": {
          "teks": "Baca bersama: Bubu!",
          "sukuKata": "Ba·ca ber·sa·ma: Bu·bu!"
        },
        "pujian": {
          "teks": "Bubu menoleh ke Kiko.",
          "sukuKata": "Bu·bu me·no·leh ke Ki·ko."
        }
      }
    },
    "04-sungai": {
      "judul": "Di tepi sungai",
      "video": "assets/video/04-sungai.mp4",
      "ulang": false,
      "visual": "Kiko memandang pepohonan di seberang sungai. Kura-kura mendekat. Sebuah batu bundar muncul di air.",
      "kalimat": [
        {
          "teks": "Kiko tiba di tepi sungai.",
          "sukuKata": "Ki·ko ti·ba di te·pi su·ngai."
        },
        {
          "teks": "Di seberang ada bukit.",
          "sukuKata": "Di se·be·rang a·da bu·kit."
        },
        {
          "teks": "“Aku harus menyeberang!”",
          "sukuKata": "“A·ku ha·rus me·nye·be·rang!”"
        },
        {
          "teks": "“Mungkin Ibu sudah pulang.”",
          "sukuKata": "“Mung·kin I·bu su·dah pu·lang.”"
        },
        {
          "teks": "Seekor kura-kura mendekat.",
          "sukuKata": "Se·e·kor ku·ra-ku·ra men·de·kat."
        },
        {
          "teks": "Ada juga batu bundar.",
          "sukuKata": "A·da ju·ga ba·tu bun·dar."
        },
        {
          "teks": "“Aku lewat mana, ya?”",
          "sukuKata": "“A·ku le·wat ma·na, ya?”"
        }
      ],
      "narator": "Kiko tiba di tepi sungai. Di seberang ada bukit. “Aku harus menyeberang!” “Mungkin Ibu sudah pulang.” Seekor kura-kura mendekat. Ada juga batu bundar. “Aku lewat mana, ya?”",
      "pilihan": {
        "Naik kura-kura": "05a-kurakura",
        "Lompat di batu": "05b-kudanil"
      },
      "tantangan": {
        "tingkat": 3,
        "jenis": "frasa",
        "setelah": 2,
        "perintah": {
          "teks": "Ayo susun: seberang sungai!",
          "sukuKata": "A·yo su·sun: se·be·rang su·ngai!"
        },
        "opsi": [
          "seberang",
          "sungai",
          "hutan"
        ],
        "jawaban": [
          "seberang",
          "sungai"
        ],
        "petunjuk": [
          {
            "teks": "Cari kata seberang dahulu.",
            "sukuKata": "Ca·ri ka·ta se·be·rang da·hu·lu."
          },
          {
            "teks": "Sekarang, cari sungai.",
            "sukuKata": "Se·ka·rang, ca·ri su·ngai."
          }
        ],
        "baca": {
          "teks": "Baca bersama: seberang sungai!",
          "sukuKata": "Ba·ca ber·sa·ma: se·be·rang su·ngai!"
        },
        "pujian": {
          "teks": "Kiko tahu arahnya.",
          "sukuKata": "Ki·ko ta·hu a·rah·nya."
        }
      }
    },
    "05a-kurakura": {
      "judul": "Gelembung dengkur",
      "video": "assets/video/05a-kurakura.mp4",
      "ulang": false,
      "visual": "Kiko naik ke punggung Kura-kura. Sesaat sebelum tiba, Kura-kura tertidur. Tiap dengkuran membentuk gelembung yang mendorong mereka hingga ke tepi sungai di seberang.",
      "kalimat": [
        {
          "teks": "Kiko naik ke punggung Kura-kura.",
          "sukuKata": "Ki·ko na·ik ke pung·gung Ku·ra-ku·ra."
        },
        {
          "teks": "Mereka hampir sampai.",
          "sukuKata": "Me·re·ka ham·pir sam·pai."
        },
        {
          "teks": "Tiba-tiba, Kura-kura tertidur!",
          "sukuKata": "Ti·ba-ti·ba, Ku·ra-ku·ra ter·ti·dur!"
        },
        {
          "teks": "“Kok malah tidur?”",
          "sukuKata": "“Kok ma·lah ti·dur?”"
        },
        {
          "teks": "Dengkurnya jadi gelembung.",
          "sukuKata": "Deng·kur·nya ja·di ge·lem·bung."
        },
        {
          "teks": "Gelembung itu mendorong mereka.",
          "sukuKata": "Ge·lem·bung i·tu men·do·rong me·re·ka."
        },
        {
          "teks": "Akhirnya mereka sampai di tepi.",
          "sukuKata": "A·khir·nya me·re·ka sam·pai di te·pi."
        },
        {
          "teks": "“Ibu, aku datang!”",
          "sukuKata": "“I·bu, a·ku da·tang!”"
        }
      ],
      "narator": "Kiko naik ke punggung Kura-kura. Mereka hampir sampai. Tiba-tiba, Kura-kura tertidur! “Kok malah tidur?” Dengkurnya jadi gelembung. Gelembung itu mendorong mereka. Akhirnya mereka sampai di tepi. “Ibu, aku datang!”",
      "berikutnya": "06-desa",
      "tantangan": {
        "tingkat": 4,
        "jenis": "kalimat",
        "setelah": 4,
        "perintah": {
          "teks": "Apa yang terjadi?",
          "sukuKata": "A·pa yang ter·ja·di?"
        },
        "opsi": [
          "Kura-kura tertidur.",
          "Kiko tertidur.",
          "Kura-kura bersin."
        ],
        "jawaban": [
          "Kura-kura tertidur."
        ],
        "petunjuk": [
          {
            "teks": "Tiba-tiba, Kura-kura tertidur!",
            "sukuKata": "Ti·ba-ti·ba, Ku·ra-ku·ra ter·ti·dur!"
          }
        ],
        "baca": {
          "teks": "Baca bersama: Kura-kura tertidur.",
          "sukuKata": "Ba·ca ber·sa·ma: Ku·ra-ku·ra ter·ti·dur."
        }
      }
    },
    "05b-kudanil": {
      "judul": "Batu itu bersin!",
      "video": "assets/video/05b-kudanil.mp4",
      "ulang": false,
      "visual": "Kiko melompat ke batu. Sepasang mata terbuka. Kuda Nil bersin dan melontarkan Kiko hingga mendarat empuk di rumput seberang.",
      "kalimat": [
        {
          "teks": "Kiko melompat ke atas batu.",
          "sukuKata": "Ki·ko me·lom·pat ke a·tas ba·tu."
        },
        {
          "teks": "Lho, batu itu berkedip!",
          "sukuKata": "Lho, ba·tu i·tu ber·ke·dip!"
        },
        {
          "teks": "Ternyata itu kuda nil!",
          "sukuKata": "Ter·nya·ta i·tu ku·da nil!"
        },
        {
          "teks": "Hidung kuda nil bergerak.",
          "sukuKata": "Hi·dung ku·da nil ber·ge·rak."
        },
        {
          "teks": "Kuda nil bersin.",
          "sukuKata": "Ku·da nil ber·sin."
        },
        {
          "teks": "Kiko terlempar ke seberang!",
          "sukuKata": "Ki·ko ter·lem·par ke se·be·rang!"
        },
        {
          "teks": "Untung ada rumput empuk.",
          "sukuKata": "Un·tung a·da rum·put em·puk."
        },
        {
          "teks": "“Hore, aku sampai di seberang!”",
          "sukuKata": "“Ho·re, a·ku sam·pai di se·be·rang!”"
        }
      ],
      "narator": "Kiko melompat ke atas batu. Lho, batu itu berkedip! Ternyata itu kuda nil! Hidung kuda nil bergerak. Kuda nil bersin. Kiko terlempar ke seberang! Untung ada rumput empuk. “Hore, aku sampai di seberang!”",
      "berikutnya": "06-desa",
      "tantangan": {
        "tingkat": 4,
        "jenis": "kalimat",
        "setelah": 3,
        "perintah": {
          "teks": "Apa yang akan terjadi?",
          "sukuKata": "A·pa yang a·kan ter·ja·di?"
        },
        "opsi": [
          "Kuda nil bersin.",
          "Kuda nil tertidur.",
          "Kiko bersin."
        ],
        "jawaban": [
          "Kuda nil bersin."
        ],
        "petunjuk": [
          {
            "teks": "Hidung kuda nil bergerak.",
            "sukuKata": "Hi·dung ku·da nil ber·ge·rak."
          }
        ]
      }
    },
    "06-desa": {
      "judul": "Kiko pulang",
      "video": "assets/video/06-desa.mp4",
      "ulang": false,
      "visual": "Di desa, Ibu menempel poster dengan gambar Kiko yang jelek, berkumis miring dan bertelinga tidak sama besar. Tulisan dua baris “DI CARI” dan “KIKO” ditambahkan lewat HTML. Kiko tertawa lalu melompat kecil ke pelukan Ibu. Tampilkan poin, lencana, dan MAIN LAGI.",
      "kalimat": [
        {
          "teks": "Di desa, Kiko melihat Ibu.",
          "sukuKata": "Di de·sa, Ki·ko me·li·hat I·bu."
        },
        {
          "teks": "Ibu sedang menempel poster.",
          "sukuKata": "I·bu se·dang me·nem·pel pos·ter."
        },
        {
          "teks": "Tulisannya “Dicari Kiko”.",
          "sukuKata": "Tu·lis·an·nya “Di·ca·ri Ki·ko”."
        },
        {
          "teks": "“Kok kumisku miring, Bu?”",
          "sukuKata": "“Kok ku·mis·ku mi·ring, Bu?”"
        },
        {
          "teks": "Kiko pun tertawa.",
          "sukuKata": "Ki·ko pun ter·ta·wa."
        },
        {
          "teks": "“Ibu, aku di sini!”",
          "sukuKata": "“I·bu, a·ku di si·ni!”"
        },
        {
          "teks": "Ibu memeluk Kiko erat-erat.",
          "sukuKata": "I·bu me·me·luk Ki·ko e·rat-e·rat."
        },
        {
          "teks": "“Ibu juga mencarimu, Nak.”",
          "sukuKata": "“I·bu ju·ga men·ca·ri·mu, Nak.”"
        },
        {
          "teks": "“Yuk, kita pulang bersama.”",
          "sukuKata": "“Yuk, ki·ta pu·lang ber·sa·ma.”"
        }
      ],
      "narator": "Di desa, Kiko melihat Ibu. Ibu sedang menempel poster. Tulisannya “Dicari Kiko”. “Kok kumisku miring, Bu?” Kiko pun tertawa. “Ibu, aku di sini!” Ibu memeluk Kiko erat-erat. “Ibu juga mencarimu, Nak.” “Yuk, kita pulang bersama.”",
      "pujian": "Hore, Kiko sudah pulang!",
      "cobaLagi": "Ayo coba jalan lain!",
      "pilihan": {
        "MAIN LAGI": "01-di-bawah-pohon"
      },
      "tantangan": null
    }
  }
};
