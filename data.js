// ===== KONFIGURACJA =====
// Wklej tutaj adres /exec z Google Apps Script (Wdróż → Aplikacja internetowa).
const API_URL = "https://script.google.com/macros/s/AKfycbzl416zGLBUm9pWoMX9TRnVgi6v7mCqlqMbGvOzdC2iB_xZQgj3Buwnmvwh5H9K3ilZ/exec";

// Własne tytuły klipów (opcjonalnie): "Folder/plik.mp4": "Mój tytuł"
const TITLE_OVERRIDES = {};

// Pliki .mp4 wrzucone luzem do głównego katalogu repozytorium (zamiast do podfolderów)
const ROOT_FILES = new Set([
  "00736032-c5e7-4af7-a964-f8cc9c54ecfd-render.mp4",
  "036f3e6b-2ffd-4cd7-8cb0-f80a96ecc188-render.mp4",
  "4fa3a08d-bec1-4a32-953a-352bf70598fb-render.mp4",
  "70622a30-f253-4841-b70f-c12f7522e811-render.mp4",
  "8d5a79e5-8c60-488c-a2c7-708ea4b08e15-render.mp4",
  "Backrooms Escape Together_20260301003523_pag3i_Untitled_Medal.mp4",
  "Escape the Backrooms_20260124203640_pag3i_Untitled_Medal.mp4",
  "Euro Truck Simulator 2_20260723201423_pag3i_Untitled_Medal.mp4",
  "Euro Truck Simulator 2_20260811003344_pag3i_Untitled_Medal.mp4",
  "MedalTVAlpineClientMinecraft20260730014650222-trim-1786281094165.mp4",
  "MedalTVAlpineClientMinecraft20260801004655060-trim-1786281158860.mp4",
  "MedalTVAmericanTruckSimulator20261124203739308-trim-1795883825374.mp4",
  "MedalTVBACKROOMS20250929195616-tr-edit.mp4",
  "MedalTVBACKROOMS20250929203859-tr-edit.mp4",
  "MedalTVBACKROOMS20250929204627-tr-edit.mp4",
  "MedalTVBACKROOMS20260112212300387-tr-edit.mp4",
  "MedalTVBACKROOMS20260123221353805-tr-edit-3e92.mp4",
  "MedalTVBACKROOMS20260822232816569-trim-1787695118567.mp4",
  "MedalTVBACKROOMS20260922211937992-trim-1790117715453.mp4",
  "MedalTVBACKROOMS20260922223418293-trim-1790118157213.mp4",
  "MedalTVBackroomsEscapeTogether20250907215137-tr-edit.mp4",
  "MedalTVBackroomsEscapeTogether20250907220023-tr-edit.mp4",
  "MedalTVBackroomsEscapeTogether20250907220252-tr-edit.mp4",
  "MedalTVBackroomsEscapeTogether20250909211505-tr-edit.mp4",
  "MedalTVCounterStrikeGlobalOffensive20260924221109360-trim-1795886839898.mp4",
  "MedalTVCounterStrikeGlobalOffensive20260924223728031-trim-1795886687317.mp4",
  "MedalTVCounterStrikeGlobalOffensive20261014230157910-trim-1795885935561.mp4",
  "MedalTVDONUTGAME00120260925152149148-trim-1790342633619.mp4",
  "MedalTVEuroTruckSimulator220260724214059972-trim-1786279844866.mp4",
  "MedalTVEuroTruckSimulator220260809004959192-trim-1786281606517.mp4",
  "MedalTVEuroTruckSimulator220260809010415427-trim-1786281669581.mp4",
  "MedalTVGrandmaHorrorMultiplayer20260814001808211-trim-1787694380536.mp4",
  "MedalTVLethalCompany20260131222818371-tr-edit.mp4",
  "MedalTVLethalCompany20260131225059236-tr-edit.mp4",
  "MedalTVMinecraft20260323002711435-tr-edit.mp4",
  "MedalTVPeak20260823234743213-trim-1787695207795.mp4",
  "MedalTVREPO20260305220413581-tr-edit.mp4",
  "MedalTVReadyOrNot20260208202538851-tr-edit.mp4",
  "MedalTVReadyOrNot20260208224436269-tr-edit.mp4",
  "MedalTVReadyOrNot20260208230421340-tr-edit.mp4",
  "MedalTVReadyOrNot20260328223547133-tr-edit.mp4",
  "MedalTVReadyOrNot20261127230001396-trim-1795816859865.mp4",
  "MedalTVRoblox20250927220739-tr-edit.mp4",
  "MedalTVRoblox20251106212700-tr-edit.mp4",
  "MedalTVRoblox20251122213733376-tr-edit.mp4",
  "MedalTVRoblox20260105004921223-tr-edit.mp4",
  "MedalTVRoblox20260118001241801-tr-edit.mp4",
  "MedalTVRoblox20260320231545734-tr-edit.mp4",
  "MedalTVRoblox20260321000115054-tr-edit.mp4",
  "MedalTVScamLine20260328003839879-tr-edit.mp4",
  "Roblox_20260411232806_pag3i_Untitled_Medal.mp4",
  "SPOILER_uncapped_edit_1762107037569.mp4",
  "Video Project 1.mp4",
  "be03d891-3ddc-4a00-bae3-04aef707b2e2-render.mp4",
  "e47c7748-ea8b-4043-984b-95cd938b2eea-render.mp4",
  "o dziury dziury.mp4"
]);

// ===== TYTUŁY KLIPÓW (generowane z nazwy pliku) =====
const GAME_RX = [[/mecchachameleon/i,"Mecha Chameleon"],[/minecraft/i,"Minecraft"],[/roblox/i,"Roblox"],[/backrooms/i,"Backrooms"],[/counterstrike/i,"Counter-Strike 2"],[/american\s?truck/i,"American Truck Simulator"],[/euro\s?truck/i,"Euro Truck Simulator 2"],[/grandma/i,"Grandma Horror"],[/lethal/i,"Lethal Company"],[/readyornot/i,"Ready or Not"],[/medaltvpeak/i,"PEAK"],[/scamline/i,"Scam Line"],[/donutgame/i,"Donut Game"],[/medaltvrepo/i,"R.E.P.O."]];
function clipTitle(folder, f, n) {
  const k = folder + "/" + f;
  if (TITLE_OVERRIDES[k]) return TITLE_OVERRIDES[k];
  const g = GAME_RX.find(([r]) => r.test(f));
  if (g) return `${g[1]} – klip ${n}`;
  if (/-render\.mp4$/.test(f)) return `Klip ${n}`;
  return f.replace(/\.mp4$/, "").replace(/^SPOILER_/, "").replace(/_/g, " ").replace(/\s*\d{8,}$/, "").trim() || `Klip ${n}`;
}
const enc = p => p.split("/").map(encodeURIComponent).join("/");
const clipUrl = (folder, f) => ROOT_FILES.has(f) ? enc(f) : enc(folder + "/" + f);

// ===== KATEGORIE WIDEO: [id, nazwa (= nazwa folderu), opis, pliki] =====
const CLIP_CATS = [
["fart","Fart Roku","Największe szczęście i niemożliwy fart w grze.",[
"279cc322-a489-46fc-9afe-42612e519816-render.mp4",
"432a9462-00db-4ab9-bb51-33573c14cc9c-render.mp4",
"MedalTVMECCHACHAMELEON20260629170950683-trim-1784793871206.mp4",
"MedalTVMECCHACHAMELEON20260704232043078-trim-1783200444739.mp4",
"MedalTVMinecraft20260325002816852-tr-edit.mp4",
"MedalTVRoblox20260329220049228-1774814539.mp4"]],

["niefart","Nie fart Roku","Największy pech, który aż boli oglądać.",[
"MedalTVAlpineClientMinecraft20260730014650222-trim-1786281094165.mp4",
"MedalTVAlpineClientMinecraft20260801004655060-trim-1786281158860.mp4",
"MedalTVAmericanTruckSimulator20261124203739308-trim-1795883825374.mp4",
"MedalTVBACKROOMS20250929195616-tr-edit.mp4",
"MedalTVBACKROOMS20260822232816569-trim-1787695118567.mp4",
"MedalTVCounterStrikeGlobalOffensive20261014230157910-trim-1795885935561.mp4",
"MedalTVEuroTruckSimulator220260809010415427-trim-1786281669581.mp4",
"MedalTVMinecraft20260323002711435-tr-edit.mp4",
"MedalTVRoblox20260105004921223-tr-edit.mp4",
"MedalTVRoblox20260118001241801-tr-edit.mp4"]],

["jumpscare","Jumpscare Roku","Moment, przy którym serce stanęło najbardziej.",[
"MedalTVBACKROOMS20250929204627-tr-edit.mp4",
"MedalTVBackroomsEscapeTogether20250907215137-tr-edit.mp4",
"MedalTVBackroomsEscapeTogether20250907220023-tr-edit.mp4",
"MedalTVCounterStrikeGlobalOffensive20260924223728031-trim-1795886687317.mp4",
"MedalTVEuroTruckSimulator220260809004959192-trim-1786281606517.mp4",
"MedalTVGrandmaHorrorMultiplayer20260814001808211-trim-1787694380536.mp4",
"MedalTVRoblox20251106212700-tr-edit.mp4",
"MedalTVRoblox20260321000115054-tr-edit.mp4"]],

["radosc","Moment Radości","Najbardziej szczera i głośna ekscytacja na głosowym.",[
"3cbdeef3-c5f4-4288-a341-0816aec1eb7c-render.mp4",
"MedalTVReadyOrNot20260328223246863-tr-edit.mp4"]],

["najgorsze","Najgorsze Zagranie Roku","Największy fail, throw albo absolutny brak skilla.",[
"4fa3a08d-bec1-4a32-953a-352bf70598fb-render.mp4",
"Euro Truck Simulator 2_20260811003344_pag3i_Untitled_Medal.mp4",
"MedalTVBackroomsEscapeTogether20250909211505-tr-edit.mp4",
"MedalTVCounterStrikeGlobalOffensive20260924221109360-trim-1795886839898.mp4",
"MedalTVLethalCompany20260131222818371-tr-edit.mp4",
"MedalTVPeak20260823234743213-trim-1787695207795.mp4",
"MedalTVReadyOrNot20260208202538851-tr-edit.mp4",
"MedalTVReadyOrNot20260208230421340-tr-edit.mp4",
"MedalTVRoblox20250927220739-tr-edit.mp4"]],

["najlepsze","Najlepsze Zagranie Roku","Czysty skill, clutch i akcja godna profesjonalisty.",[
"MedalTVCounterStrikeGlobalOffensive20260906171905884-trim-1790115483745.mp4",
"MedalTVMECCHACHAMELEON20260706222847059-trim-1784793520507.mp4",
"MedalTVMECCHACHAMELEON20260717234110837-trim-1784772880966.mp4",
"MedalTVMinecraft20260324231914934-tr-edit.mp4"]],

["schiza","Schiza Roku","Największa odklejka, paranoja i dziwne akcje.",[
"00736032-c5e7-4af7-a964-f8cc9c54ecfd-render.mp4",
"036f3e6b-2ffd-4cd7-8cb0-f80a96ecc188-render.mp4",
"70622a30-f253-4841-b70f-c12f7522e811-render.mp4",
"e47c7748-ea8b-4043-984b-95cd938b2eea-render.mp4",
"MedalTVBACKROOMS20260112212300387-tr-edit.mp4",
"MedalTVBACKROOMS20260922211937992-trim-1790117715453.mp4",
"MedalTVBACKROOMS20260922223418293-trim-1790118157213.mp4",
"MedalTVReadyOrNot20260208224436269-tr-edit.mp4",
"MedalTVReadyOrNot20260328223547133-tr-edit.mp4",
"MedalTVScamLine20260328003839879-tr-edit.mp4",
"SPOILER_uncapped_edit_1762107037569.mp4"]],

["timing","Timing Roku","Idealne (albo tragiczne) zgranie w czasie co do sekundy.",[
"be03d891-3ddc-4a00-bae3-04aef707b2e2-render.mp4",
"Escape the Backrooms_20260124203640_pag3i_Untitled_Medal.mp4",
"MedalTVBackroomsEscapeTogether20250907220252-tr-edit.mp4",
"MedalTVDONUTGAME00120260925152149148-trim-1790342633619.mp4",
"MedalTVEuroTruckSimulator220260724214059972-trim-1786279844866.mp4",
"MedalTVRoblox20251122213733376-tr-edit.mp4",
"MedalTVRoblox20260320231545734-tr-edit.mp4",
"Video Project 1.mp4"]],

["zwrot","Zwrot Akcji","Plot twist, którego kompletnie nikt się nie spodziewał.",[
"8d5a79e5-8c60-488c-a2c7-708ea4b08e15-render.mp4",
"MedalTVBACKROOMS20250929203859-tr-edit.mp4",
"MedalTVBACKROOMS20260123221353805-tr-edit-3e92.mp4",
"MedalTVReadyOrNot20261127230001396-trim-1795816859865.mp4",
"MedalTVREPO20260305220413581-tr-edit.mp4",
"Roblox_20260411232806_pag3i_Untitled_Medal.mp4"]]
];

// ===== FINAŁOWA KATEGORIA WIDEO (na samym końcu głosowania) =====
const FINAL_CLIP_CAT = ["legendarny","Legendarny Clip Roku","WIELKI FINAŁ – absolutnie najlepszy i najbardziej kultowy klip całego roku!",[
"Backrooms Escape Together_20260301003523_pag3i_Untitled_Medal.mp4",
"Euro Truck Simulator 2_20260723201423_pag3i_Untitled_Medal.mp4",
"MedalTVLethalCompany20260131225059236-tr-edit.mp4",
"o dziury dziury.mp4"]];

// ===== KATEGORIA GIER: [nazwa gry, plik w folderze "Gra Roku"] =====
const GAMES = [
  ["Escape the Backrooms","backrooms.webp"],
  ["Bopl Battle","bopl.jpg"],
  ["Mecha Chameleon","capsule_616x353.jpg"],
  ["Euro Truck Simulator 2","ets.jpg"],
  ["Counter-Strike 2","header.jpg"],
  ["RLCraft","MzWz0e4.png"],
  ["Path of Exile","poe.jpg"],
  ["PEAK","peak.jpg"],
  ["Ready or Not","redy or not.jpg"],
  ["R.E.P.O.","REPO.jpg"],
  ["Roblox","roblox.jpg"],
  ["Minecraft Minigames","Untitled project.jpg"],
  ["Vintage Story","Vintage story.jpg"]
];

// ===== KATEGORIE OSOBOWE: [id, nazwa, folder, opis] =====
const PEOPLE = [["Ksawery","ksawery.jpg"],["Michał","michał.jpg"],["Paweł","Paweł.jpg"],["Przemek","Przemek.jpg"],["Tomek","Tomek.jpg"],["Tymek","tymek.jpg"]];
const PEOPLE_CATS = [
  ["homo","Najbardziej Homoseksualna osoba","Najbardziej Homoseksualna osoba","Osoba o najbardziej podejrzanych tekstach i zachowaniach na Discordzie."],
  ["odmawiacz","Największy odmawiacz","Najwiekszy odmawiacz","Osoba, której nigdy nic nie pasuje i mało gra z innymi."],
  ["wynalazca","Wynalazca","Wynalazca","Osoba, która najczęściej inicjuje nowe gry oraz najczęściej musi namawiać innych do grania."],
  ["przegryw","Największy przegryw","Najwiekszy przegryw","Osoba, która najczęściej jest najsłabsza w przeróżnych rozgrywkach."],
  ["wygryw","Największy wygryw","Najwiekszy wygryw","Osoba, która najlepiej sobie radzi w rozgrywkach."]
];

const mapClipCat = ([id, name, desc, files]) => ({
  id, name, desc, type: "clip",
  nominees: files.map((f, i) => {
    const t = clipTitle(name, f, i + 1);
    return { id: f, title: t, label: `${t} | ${f}`, video: clipUrl(name, f) };
  })
});

// ===== WSZYSTKIE 16 KATEGORII (nazwy muszą się zgadzać z Code.gs) =====
const CATS = [
  ...CLIP_CATS.map(mapClipCat),
  { id: "gra", name: "Gra Roku", desc: "Tytuł, przy którym spędziliśmy najlepszy czas w tym roku.", type: "game",
    nominees: GAMES.map(([t, f]) => ({ id: t, title: t, label: t, img: enc("Gra Roku/" + f) })) },
  ...PEOPLE_CATS.map(([id, name, folder, desc]) => ({ id, name, desc, type: "person",
    nominees: PEOPLE.map(([t, f]) => ({ id: t, title: t, label: t, img: enc(folder + "/" + f) })) })),
  mapClipCat(FINAL_CLIP_CAT)
];
