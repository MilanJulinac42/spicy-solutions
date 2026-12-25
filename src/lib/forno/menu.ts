/**
 * Menu of Forno, the made-up pizzeria behind the ordering demo. Copied from
 * the Forno demo site; prices are in dinars and every pizza is 32 cm.
 * `say` is how the name is pronounced in Serbian.
 */
export type MenuItem = { id: string; name: string; say: string; group: string; contents: string; price: number };

const item = (group: string) => (id: string, name: string, say: string, contents: string, price: number): MenuItem =>
  ({ id, name, say, group, contents, price });
const pizza = item("Pice"), side = item("Prilozi"), drink = item("Pića");

export const MENU: MenuItem[] = [
  pizza("margherita", "Margherita", "margarita", "paradajz, mocarela, bosiljak, maslinovo ulje", 1190),
  pizza("diavola", "Diavola", "diavola", "paradajz, mocarela, ljuta salama, čili, med", 1690),
  pizza("capricciosa", "Capricciosa", "kapričoza", "paradajz, mocarela, šunka, šampinjoni, artičoke, masline", 1490),
  pizza("quattro-formaggi", "Quattro Formaggi", "kvatro formađi", "mocarela, gorgonzola, pekorino, parmezan, orasi", 1590),
  pizza("prosciutto-rucola", "Prosciutto & Rucola", "pršuta i rukola", "paradajz, mocarela, pršuta, rukola, parmezan, čeri paradajz", 1690),
  pizza("nduja-burrata", "’Nduja & Burrata", "enduja i burata", "paradajz, ljuta namaz-kobasica enduja, burata, crveni luk, bosiljak", 1890),
  side("focaccia", "Focaccia", "fokača", "beli luk, ruzmarin, krupna so, maslinovo ulje", 550),
  side("burrata", "Burrata", "burata", "burata, čeri paradajz, bosiljak, balzamiko", 990),
  side("insalata-mista", "Insalata mista", "mešana salata", "mešana salata, čeri paradajz, parmezan, limun-vinegret", 690),
  drink("limunada", "Limunada", "limunada", "sveže ceđena, nana, 0,4 l", 420),
  drink("craft-ipa", "Craft IPA", "kraft pivo", "domaća zanatska pivara, 0,33 l", 550),
  drink("chianti", "Chianti", "kjanti", "crno vino, čaša 0,15 l", 650),
];

export const findItem = (id: string) => MENU.find((m) => m.id === id);

export const menuForPrompt = () =>
  [...new Set(MENU.map((m) => m.group))]
    .map((g) => `## ${g}\n${MENU.filter((m) => m.group === g).map((m) => `${m.id} | ${m.say} | ${m.contents} | ${m.price}`).join("\n")}`)
    .join("\n\n");
