export interface Town {
  name: string;
  postalCodes?: string[];
}

export interface County {
  name: string;
  code: string;
  towns: Town[];
}

export const COUNTY_COORDINATES: Record<string, [number, number]> = {
  Nairobi: [-1.2921, 36.8219],
  Mombasa: [-4.0435, 39.6682],
  Kisumu: [-0.0917, 34.768],
  Nakuru: [-0.3031, 36.08],
  Kiambu: [-1.1714, 36.8356],
  "Uasin Gishu": [0.5143, 35.2698],
  Machakos: [-1.5177, 37.2634],
  Kajiado: [-2.098, 36.782],
  Meru: [0.0469, 37.6496],
  Nyeri: [-0.4197, 36.9519],
  Kakamega: [0.2827, 34.7519],
  Bungoma: [0.5635, 34.5606],
  "Trans Nzoia": [1.0152, 34.9503],
  Kilifi: [-3.6311, 39.8499],
  Kwale: [-4.1742, 39.452],
  Embu: [-0.531, 37.457],
  Kirinyaga: [-0.6659, 37.3827],
  "Murang'a": [-0.721, 37.1526],
  Nyandarua: [-0.1808, 36.4667],
  Laikipia: [0.3556, 36.782],
  Kericho: [-0.3676, 35.2836],
  Bomet: [-0.7895, 35.3088],
  Narok: [-1.083, 35.8711],
  Baringo: [0.4684, 36.0891],
  "Elgeyo Marakwet": [0.8167, 35.4667],
  Nandi: [0.1833, 35.1167],
  "West Pokot": [1.6212, 35.1124],
  Samburu: [1.2153, 36.9459],
  Turkana: [3.1167, 35.5986],
  Marsabit: [2.3284, 37.9884],
  Isiolo: [0.3556, 37.5826],
  Wajir: [1.7471, 40.0573],
  Mandera: [3.9366, 41.856],
  Garissa: [-0.4536, 39.6401],
  "Tana River": [-1.6974, 40.0573],
  Lamu: [-2.2717, 40.902],
  "Taita Taveta": [-3.3167, 38.4833],
  Kitui: [-1.3667, 38.0167],
  Makueni: [-2.2667, 37.8167],
  "Tharaka Nithi": [-0.2955, 37.7167],
  Nyamira: [-0.5667, 34.9333],
  Kisii: [-0.6778, 34.7797],
  Migori: [-1.0634, 34.4731],
  "Homa Bay": [-0.5273, 34.4571],
  Siaya: [0.0618, 34.2883],
  Busia: [0.4608, 34.1112],
  Vihiga: [0.0667, 34.7167],
};

export const KENYAN_COUNTIES: County[] = [
  {
    name: "Nairobi",
    code: "47",
    towns: [
      { name: "Nairobi CBD", postalCodes: ["00100", "00200"] },
      { name: "Westlands", postalCodes: ["00600", "00800"] },
      { name: "Kilimani", postalCodes: ["00100"] },
      { name: "Parklands", postalCodes: ["00600"] },
      { name: "Karen", postalCodes: ["00502"] },
      { name: "Lavington", postalCodes: ["00100"] },
      { name: "South B", postalCodes: ["00100"] },
      { name: "South C", postalCodes: ["00100"] },
      { name: "Embakasi", postalCodes: ["00100"] },
      { name: "Kasarani", postalCodes: ["00618"] },
      { name: "Kahawa", postalCodes: ["00100"] },
      { name: "Ruaraka", postalCodes: ["00100"] },
      { name: "Roysambu", postalCodes: ["00100"] },
      { name: "Dagoretti", postalCodes: ["00100"] },
      { name: "Kibra", postalCodes: ["00100"] },
      { name: "Langata", postalCodes: ["00100"] },
      { name: "Mathare", postalCodes: ["00100"] },
      { name: "Starehe", postalCodes: ["00100"] },
    ],
  },
  {
    name: "Mombasa",
    code: "01",
    towns: [
      { name: "Mombasa Island", postalCodes: ["80100"] },
      { name: "Likoni", postalCodes: ["80100"] },
      { name: "Changamwe", postalCodes: ["80100"] },
      { name: "Jomvu", postalCodes: ["80100"] },
      { name: "Kisauni", postalCodes: ["80100"] },
      { name: "Nyali", postalCodes: ["80100"] },
      { name: "Bamburi", postalCodes: ["80100"] },
      { name: "Mvita", postalCodes: ["80100"] },
    ],
  },
  {
    name: "Kisumu",
    code: "42",
    towns: [
      { name: "Kisumu", postalCodes: ["40100"] },
      { name: "Ahero", postalCodes: ["40101"] },
      { name: "Maseno", postalCodes: ["40105"] },
      { name: "Muhoroni", postalCodes: ["40104"] },
      { name: "Chemelil", postalCodes: ["40104"] },
      { name: "Kombewa", postalCodes: ["40100"] },
    ],
  },
  {
    name: "Nakuru",
    code: "32",
    towns: [
      { name: "Nakuru Town", postalCodes: ["20100"] },
      { name: "Naivasha", postalCodes: ["20117"] },
      { name: "Gilgil", postalCodes: ["20116"] },
      { name: "Molo", postalCodes: ["20106"] },
      { name: "Njoro", postalCodes: ["20107"] },
      { name: "Rongai", postalCodes: ["20104"] },
      { name: "Subukia", postalCodes: ["20108"] },
      { name: "Bahati", postalCodes: ["20100"] },
    ],
  },
  {
    name: "Kiambu",
    code: "22",
    towns: [
      { name: "Kiambu Town", postalCodes: ["00900"] },
      { name: "Thika", postalCodes: ["01000"] },
      { name: "Ruiru", postalCodes: ["00232"] },
      { name: "Kikuyu", postalCodes: ["00902"] },
      { name: "Limuru", postalCodes: ["00217"] },
      { name: "Karuri", postalCodes: ["00902"] },
      { name: "Githunguri", postalCodes: ["00216"] },
      { name: "Gatundu", postalCodes: ["01030"] },
      { name: "Juja", postalCodes: ["00200"] },
      { name: "Kabete", postalCodes: ["00625"] },
    ],
  },
  {
    name: "Uasin Gishu",
    code: "27",
    towns: [
      { name: "Eldoret", postalCodes: ["30100"] },
      { name: "Turbo", postalCodes: ["30106"] },
      { name: "Burnt Forest", postalCodes: ["30105"] },
      { name: "Soy", postalCodes: ["30100"] },
      { name: "Ainabkoi", postalCodes: ["30100"] },
      { name: "Kapseret", postalCodes: ["30100"] },
    ],
  },
  {
    name: "Machakos",
    code: "16",
    towns: [
      { name: "Machakos Town", postalCodes: ["90100"] },
      { name: "Athi River", postalCodes: ["00204"] },
      { name: "Kangundo", postalCodes: ["90115"] },
      { name: "Masii", postalCodes: ["90113"] },
      { name: "Matuu", postalCodes: ["90138"] },
      { name: "Tala", postalCodes: ["90131"] },
    ],
  },
  {
    name: "Kajiado",
    code: "34",
    towns: [
      { name: "Kajiado Town", postalCodes: ["01100"] },
      { name: "Ngong", postalCodes: ["00208"] },
      { name: "Ongata Rongai", postalCodes: ["00206"] },
      { name: "Kitengela", postalCodes: ["00205"] },
      { name: "Namanga", postalCodes: ["01104"] },
      { name: "Loitokitok", postalCodes: ["00209"] },
      { name: "Bissil", postalCodes: ["01103"] },
    ],
  },
  {
    name: "Meru",
    code: "08",
    towns: [
      { name: "Meru Town", postalCodes: ["60200"] },
      { name: "Maua", postalCodes: ["60600"] },
      { name: "Mikinduri", postalCodes: ["60401"] },
      { name: "Nkubu", postalCodes: ["60202"] },
      { name: "Timau", postalCodes: ["60201"] },
      { name: "Kianjai", postalCodes: ["60200"] },
    ],
  },
  {
    name: "Nyeri",
    code: "19",
    towns: [
      { name: "Nyeri Town", postalCodes: ["10100"] },
      { name: "Karatina", postalCodes: ["10101"] },
      { name: "Othaya", postalCodes: ["10106"] },
      { name: "Mukurweini", postalCodes: ["10102"] },
      { name: "Narumoru", postalCodes: ["10107"] },
    ],
  },
  {
    name: "Kakamega",
    code: "37",
    towns: [
      { name: "Kakamega Town", postalCodes: ["50100"] },
      { name: "Mumias", postalCodes: ["50102"] },
      { name: "Butere", postalCodes: ["50105"] },
      { name: "Malava", postalCodes: ["50104"] },
      { name: "Khayega", postalCodes: ["50100"] },
      { name: "Shinyalu", postalCodes: ["50107"] },
    ],
  },
  {
    name: "Bungoma",
    code: "39",
    towns: [
      { name: "Bungoma Town", postalCodes: ["50200"] },
      { name: "Webuye", postalCodes: ["50205"] },
      { name: "Chwele", postalCodes: ["50202"] },
      { name: "Kimilili", postalCodes: ["50204"] },
      { name: "Sirisia", postalCodes: ["50208"] },
    ],
  },
  {
    name: "Trans Nzoia",
    code: "26",
    towns: [
      { name: "Kitale", postalCodes: ["30200"] },
      { name: "Endebess", postalCodes: ["30201"] },
      { name: "Kwanza", postalCodes: ["30202"] },
      { name: "Kiminini", postalCodes: ["30203"] },
    ],
  },
  {
    name: "Kilifi",
    code: "03",
    towns: [
      { name: "Kilifi Town", postalCodes: ["80108"] },
      { name: "Malindi", postalCodes: ["80200"] },
      { name: "Watamu", postalCodes: ["80202"] },
      { name: "Kaloleni", postalCodes: ["80105"] },
      { name: "Mariakani", postalCodes: ["80113"] },
      { name: "Mtwapa", postalCodes: ["80109"] },
    ],
  },
  {
    name: "Kwale",
    code: "02",
    towns: [
      { name: "Kwale Town", postalCodes: ["80403"] },
      { name: "Ukunda", postalCodes: ["80400"] },
      { name: "Diani", postalCodes: ["80401"] },
      { name: "Msambweni", postalCodes: ["80404"] },
      { name: "Kinango", postalCodes: ["80302"] },
      { name: "Lunga Lunga", postalCodes: ["80406"] },
    ],
  },
  {
    name: "Embu",
    code: "14",
    towns: [
      { name: "Embu Town", postalCodes: ["60100"] },
      { name: "Siakago", postalCodes: ["60102"] },
      { name: "Runyenjes", postalCodes: ["60103"] },
    ],
  },
  {
    name: "Kirinyaga",
    code: "20",
    towns: [
      { name: "Kerugoya", postalCodes: ["10300"] },
      { name: "Kutus", postalCodes: ["10304"] },
      { name: "Sagana", postalCodes: ["10308"] },
      { name: "Wang'uru", postalCodes: ["10302"] },
    ],
  },
  {
    name: "Murang'a",
    code: "21",
    towns: [
      { name: "Murang'a Town", postalCodes: ["10200"] },
      { name: "Kenol", postalCodes: ["01000"] },
      { name: "Kandara", postalCodes: ["10303"] },
      { name: "Makuyu", postalCodes: ["01032"] },
    ],
  },
  {
    name: "Nyandarua",
    code: "18",
    towns: [
      { name: "Ol Kalou", postalCodes: ["20303"] },
      { name: "Nyahururu", postalCodes: ["20300"] },
      { name: "Engineer", postalCodes: ["20321"] },
      { name: "Njabini", postalCodes: ["20318"] },
    ],
  },
  {
    name: "Laikipia",
    code: "31",
    towns: [
      { name: "Nanyuki", postalCodes: ["10400"] },
      { name: "Nyahururu", postalCodes: ["20300"] },
      { name: "Rumuruti", postalCodes: ["20321"] },
    ],
  },
  {
    name: "Kericho",
    code: "35",
    towns: [
      { name: "Kericho Town", postalCodes: ["20200"] },
      { name: "Litein", postalCodes: ["20202"] },
      { name: "Londiani", postalCodes: ["20203"] },
      { name: "Kipkelion", postalCodes: ["20204"] },
    ],
  },
  {
    name: "Bomet",
    code: "36",
    towns: [
      { name: "Bomet Town", postalCodes: ["20400"] },
      { name: "Sotik", postalCodes: ["20403"] },
      { name: "Mulot", postalCodes: ["20404"] },
    ],
  },
  {
    name: "Narok",
    code: "33",
    towns: [
      { name: "Narok Town", postalCodes: ["20500"] },
      { name: "Kilgoris", postalCodes: ["20501"] },
      { name: "Mau Narok", postalCodes: ["20502"] },
    ],
  },
  {
    name: "Baringo",
    code: "30",
    towns: [
      { name: "Kabarnet", postalCodes: ["30400"] },
      { name: "Marigat", postalCodes: ["30403"] },
      { name: "Mogotio", postalCodes: ["20601"] },
    ],
  },
  {
    name: "Elgeyo Marakwet",
    code: "28",
    towns: [
      { name: "Iten", postalCodes: ["30700"] },
      { name: "Kapsowar", postalCodes: ["30701"] },
      { name: "Cheptongei", postalCodes: ["30702"] },
    ],
  },
  {
    name: "Nandi",
    code: "29",
    towns: [
      { name: "Kapsabet", postalCodes: ["30300"] },
      { name: "Mosoriot", postalCodes: ["30301"] },
      { name: "Nandi Hills", postalCodes: ["30302"] },
    ],
  },
  {
    name: "West Pokot",
    code: "24",
    towns: [
      { name: "Kapenguria", postalCodes: ["30600"] },
      { name: "Makutano", postalCodes: ["30601"] },
      { name: "Chepareria", postalCodes: ["30602"] },
    ],
  },
  {
    name: "Samburu",
    code: "25",
    towns: [
      { name: "Maralal", postalCodes: ["20600"] },
      { name: "Baragoi", postalCodes: ["20601"] },
    ],
  },
  {
    name: "Turkana",
    code: "23",
    towns: [
      { name: "Lodwar", postalCodes: ["30500"] },
      { name: "Kakuma", postalCodes: ["30501"] },
      { name: "Lokichoggio", postalCodes: ["30502"] },
    ],
  },
  {
    name: "Marsabit",
    code: "10",
    towns: [
      { name: "Marsabit Town", postalCodes: ["60500"] },
      { name: "Moyale", postalCodes: ["60700"] },
      { name: "Laisamis", postalCodes: ["60502"] },
    ],
  },
  {
    name: "Isiolo",
    code: "11",
    towns: [
      { name: "Isiolo Town", postalCodes: ["60300"] },
      { name: "Merti", postalCodes: ["60301"] },
    ],
  },
  {
    name: "Wajir",
    code: "12",
    towns: [
      { name: "Wajir Town", postalCodes: ["70200"] },
      { name: "Buna", postalCodes: ["70201"] },
    ],
  },
  {
    name: "Mandera",
    code: "09",
    towns: [
      { name: "Mandera Town", postalCodes: ["70300"] },
      { name: "Elwak", postalCodes: ["70301"] },
      { name: "Rhamu", postalCodes: ["70302"] },
    ],
  },
  {
    name: "Garissa",
    code: "07",
    towns: [
      { name: "Garissa Town", postalCodes: ["70100"] },
      { name: "Dadaab", postalCodes: ["70101"] },
      { name: "Masalani", postalCodes: ["70102"] },
    ],
  },
  {
    name: "Tana River",
    code: "04",
    towns: [
      { name: "Hola", postalCodes: ["80300"] },
      { name: "Garsen", postalCodes: ["80301"] },
    ],
  },
  {
    name: "Lamu",
    code: "05",
    towns: [
      { name: "Lamu Town", postalCodes: ["80500"] },
      { name: "Mpeketoni", postalCodes: ["80502"] },
    ],
  },
  {
    name: "Taita Taveta",
    code: "06",
    towns: [
      { name: "Voi", postalCodes: ["80300"] },
      { name: "Wundanyi", postalCodes: ["80304"] },
      { name: "Taveta", postalCodes: ["80302"] },
      { name: "Mwatate", postalCodes: ["80305"] },
    ],
  },
  {
    name: "Kitui",
    code: "15",
    towns: [
      { name: "Kitui Town", postalCodes: ["90200"] },
      { name: "Mwingi", postalCodes: ["90400"] },
      { name: "Mutomo", postalCodes: ["90201"] },
    ],
  },
  {
    name: "Makueni",
    code: "17",
    towns: [
      { name: "Wote", postalCodes: ["90300"] },
      { name: "Makindu", postalCodes: ["90138"] },
      { name: "Emali", postalCodes: ["90301"] },
      { name: "Sultan Hamud", postalCodes: ["90302"] },
    ],
  },
  {
    name: "Tharaka Nithi",
    code: "13",
    towns: [
      { name: "Chuka", postalCodes: ["60400"] },
      { name: "Kathwana", postalCodes: ["60401"] },
      { name: "Marimanti", postalCodes: ["60402"] },
    ],
  },
  {
    name: "Nyamira",
    code: "46",
    towns: [
      { name: "Nyamira Town", postalCodes: ["40500"] },
      { name: "Keroka", postalCodes: ["40503"] },
      { name: "Nyansiongo", postalCodes: ["40501"] },
    ],
  },
  {
    name: "Kisii",
    code: "45",
    towns: [
      { name: "Kisii Town", postalCodes: ["40200"] },
      { name: "Ogembo", postalCodes: ["40202"] },
      { name: "Keroka", postalCodes: ["40503"] },
    ],
  },
  {
    name: "Migori",
    code: "44",
    towns: [
      { name: "Migori Town", postalCodes: ["40400"] },
      { name: "Rongo", postalCodes: ["40404"] },
      { name: "Kehancha", postalCodes: ["40401"] },
      { name: "Isebania", postalCodes: ["40405"] },
    ],
  },
  {
    name: "Homa Bay",
    code: "43",
    towns: [
      { name: "Homa Bay Town", postalCodes: ["40300"] },
      { name: "Mbita", postalCodes: ["40305"] },
      { name: "Ndhiwa", postalCodes: ["40301"] },
    ],
  },
  {
    name: "Siaya",
    code: "41",
    towns: [
      { name: "Siaya Town", postalCodes: ["40600"] },
      { name: "Bondo", postalCodes: ["40601"] },
      { name: "Ugunja", postalCodes: ["40607"] },
      { name: "Yala", postalCodes: ["40610"] },
    ],
  },
  {
    name: "Busia",
    code: "40",
    towns: [
      { name: "Busia Town", postalCodes: ["50400"] },
      { name: "Malaba", postalCodes: ["50401"] },
      { name: "Bumala", postalCodes: ["50402"] },
    ],
  },
  {
    name: "Vihiga",
    code: "38",
    towns: [
      { name: "Mbale", postalCodes: ["50314"] },
      { name: "Luanda", postalCodes: ["50313"] },
      { name: "Majengo", postalCodes: ["50300"] },
    ],
  },
];
