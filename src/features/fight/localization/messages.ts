const TR: FightUi.Messages = {
  playerLabel: "Oyuncu",
  botLabel: "Bot",
  left: "Sol",
  right: "Sağ",
  attack: "Saldırı",
  restart: "Yeniden başlat",
  win: "Kazandın",
  lose: "Kaybettin",
  keyboardHints: "A/D yürü · J vur · R yeniden",
};

const EN: FightUi.Messages = {
  playerLabel: "Player",
  botLabel: "Bot",
  left: "Left",
  right: "Right",
  attack: "Attack",
  restart: "Restart",
  win: "You win",
  lose: "You lose",
  keyboardHints: "A/D walk · J attack · R restart",
};

export function fightMessages(locale: string = navigator.language): FightUi.Messages {
  return locale.toLowerCase().startsWith("en") ? EN : TR;
}
