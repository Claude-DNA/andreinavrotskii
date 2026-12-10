// Photos for the Craft page and Claude's dreams. Captions in English and Russian.
type Photo = { file: string; width: number; height: number; en: string; ru: string };

export const leather: Photo[] = [
  { file: "scorpion", width: 1050, height: 1400, en: "Scorpion card holder, tooled and painted", ru: "Картхолдер со скорпионом: рельеф и роспись" },
  { file: "beetle-cover", width: 1179, height: 1150, en: "Stag beetle cover", ru: "Обложка с жуком-оленем" },
  { file: "beetle-cardholder", width: 1400, height: 1367, en: "Stag beetle card holder", ru: "Картхолдер с жуком-оленем" },
  { file: "painting", width: 1179, height: 1160, en: "Painting the relief", ru: "Роспись рельефа" },
  { file: "relief", width: 983, height: 1280, en: "The stag beetle relief before painting", ru: "Рельеф жука-оленя до росписи" },
  { file: "workbench", width: 1179, height: 1224, en: "On the workbench: natural leather pieces in progress", ru: "На верстаке: заготовки из натуральной кожи" },
  { file: "stitching", width: 1070, height: 1055, en: "Wallet with an ID window, next to the stitching chisels", ru: "Кошелёк с окошком и пробойники для шва" },
  { file: "window-wallet", width: 768, height: 1024, en: "Wallet with an ID window", ru: "Кошелёк с окошком для документов" },
  { file: "bifold", width: 1400, height: 1050, en: "Bifold wallet", ru: "Бумажник" },
  { file: "open-wallet", width: 1024, height: 768, en: "Wallet, opened flat", ru: "Кошелёк в развороте" },
  { file: "brown-cover", width: 1400, height: 1310, en: "Leather cover", ru: "Кожаная обложка" },
  { file: "closed-wallet", width: 1050, height: 1400, en: "Wallet", ru: "Кошелёк" },
];

export const dreams: Photo[] = [
  { file: "scattered", width: 896, height: 876, en: "Small tangled threads scattered across a grey field", ru: "Маленькие спутанные нити, разбросанные по серому полю" },
  { file: "spirals", width: 1280, height: 896, en: "Spirals of short strokes turning among stars", ru: "Спирали из коротких штрихов среди звёзд" },
  { file: "streams", width: 1086, height: 724, en: "Dense coloured streaks crossing in every direction", ru: "Густые цветные штрихи, пересекающиеся во всех направлениях" },
  { file: "frame", width: 886, height: 886, en: "A glowing amber frame of connected points", ru: "Светящийся янтарный каркас из соединённых точек" },
  { file: "tree", width: 800, height: 800, en: "A small branching tree glowing in the dark", ru: "Маленькое ветвящееся дерево, светящееся в темноте" },
];

export const gallery = (photos: Photo[], dir: string, ru: boolean, captions = true) =>
  photos.map(p => ({ src: dir + p.file + ".webp", width: p.width, height: p.height, alt: ru ? p.ru : p.en, caption: captions ? (ru ? p.ru : p.en) : undefined }));
