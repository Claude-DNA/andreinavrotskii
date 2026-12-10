import { leather, dolls, candles, design3d } from "./media";

type Link = { href: string; en: string; ru: string; download?: boolean };
export type Craft = {
  slug: string; dir: string; photos: typeof leather; preview: number;
  title: { en: string; ru: string }; text: { en: string; ru: string };
  software?: string; links?: Link[];
};

// One entry per craft. `preview` = how many photos the /craft overview shows;
// a craft with more photos than that gets its own page at /craft/<slug>.
export const crafts: Craft[] = [
  {
    slug: "dolls", dir: "/craft/dolls/", photos: dolls, preview: 6,
    title: { en: "Portrait dolls", ru: "Портретные куклы" },
    text: {
      en: "Each doll captures the likeness of a real person or a character. They were made in my own portrait doll studio.",
      ru: "Каждая кукла передаёт черты конкретного человека или персонажа. Их создавала моя мастерская портретной куклы.",
    },
  },
  {
    slug: "leather", dir: "/craft/leather/", photos: leather, preview: 6,
    title: { en: "Leatherwork", ru: "Изделия из кожи" },
    text: {
      en: "Wallets, covers and card holders made by hand, with tooled relief, hand painting and hand stitching.",
      ru: "Кошельки, обложки и картхолдеры ручной работы: рельефное тиснение, роспись и ручной шов.",
    },
  },
  {
    slug: "candles", dir: "/craft/candles/", photos: candles, preview: 6,
    title: { en: "Carved candles", ru: "Резные свечи" },
    text: {
      en: "Candles carved by hand from layers of coloured wax.",
      ru: "Свечи, вырезанные вручную из слоёв цветного воска.",
    },
  },
  {
    slug: "3d", dir: "/craft/3d/", photos: design3d, preview: 6,
    title: { en: "3D design", ru: "3D-дизайн" },
    text: {
      en: "From 2016 to 2022 I worked as a freelance 3D artist. I built jewellery models for an American jewellery company, for visualisation and 3D-printed casting moulds. I made architectural and interior visualisations for clients and architecture studios. For three years I supervised groups of students at ARCHI.Teach Graphic School in New Zealand as they learned 3ds Max and Unreal Engine 4.",
      ru: "С 2016 по 2022 год я работал фрилансером в 3D. Создавал модели украшений для американской ювелирной компании — для визуализации и 3D-печати литейных форм. Делал визуализации архитектуры и интерьеров для заказчиков и архитектурных студий. Три года курировал группы студентов новозеландской онлайн-школы ARCHI.Teach Graphic School, которые осваивали 3ds Max и Unreal Engine 4.",
    },
    software: "3ds Max, Corona Renderer, V-Ray, Arnold, AutoCAD, Rhinoceros, Fusion 360, Unreal Engine 4, ZBrush, Adobe Photoshop",
    links: [
      { href: "/craft/3d/Andrei_Navrotskii_3D_Portfolio.pdf", en: "Download portfolio (PDF, 4 MB)", ru: "Скачать портфолио (PDF, 4 МБ)", download: true },
      { href: "https://drive.google.com/drive/folders/1a_vfr0zkpADTyIS0Xm_jBpP-li0Cqiw-?usp=sharing", en: "More works on Google Drive", ru: "Другие работы на Google Диске" },
      { href: "https://youtube.com/playlist?list=PLSE6AxWnsFcjWIiPkw9Klq3axqkEi5OXK", en: "Interior pipelines on YouTube", ru: "Интерьеры: процесс работы на YouTube" },
      { href: "https://youtube.com/playlist?list=PLSE6AxWnsFciJZOWD82PZfEWs85wzjLAF", en: "Exterior pipelines on YouTube", ru: "Экстерьеры: процесс работы на YouTube" },
    ],
  },
];

export const hasPage = (c: Craft) => c.photos.length > c.preview;
