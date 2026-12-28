export interface FightMessages {
  playerLabel: string;
  botLabel: string;
  left: string;
  right: string;
  attack: string;
  restart: string;
  win: string;
  lose: string;
}

const TR: FightMessages = {
  playerLabel: "Oyuncu",
  botLabel: "Bot",
  left: "Sol",
  right: "Sağ",
  attack: "Saldırı",
  restart: "Yeniden başlat",
  win: "Kazandın",
  lose: "Kaybettin",
};

const EN: FightMessages = {
  playerLabel: "Player",
  botLabel: "Bot",
  left: "Left",
  right: "Right",
  attack: "Attack",
  restart: "Restart",
  win: "You win",
  lose: "You lose",
};

export function fightMessages(locale: string = navigator.language): FightMessages {
  return locale.toLowerCase().startsWith("en") ? EN : TR;
}
