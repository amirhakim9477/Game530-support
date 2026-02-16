export interface GameProvider {
  id: string;
  name: string;
  icon: string;
}

export interface SlotGame {
  id: string;
  name: string;
  provider: string;
  image: string;
}

export const providers: GameProvider[] = [
  { id: "pragmatic", name: "PRAGMATIC", icon: "🎰" },
  { id: "habanero", name: "HABANERO", icon: "🌶️" },
  { id: "booongo", name: "BOOONGO", icon: "🥁" },
  { id: "playson", name: "PLAYSON", icon: "▶️" },
  { id: "cq9", name: "CQ9", icon: "🎮" },
  { id: "evoplay", name: "EVOPLAY", icon: "≋" },
  { id: "dreamtech", name: "DREAMTECH", icon: "🐲" },
  { id: "pgsoft", name: "PGSOFT", icon: "PG" },
  { id: "gameart", name: "GAMEART", icon: "🎨" },
  { id: "gmw", name: "GMW", icon: "W" },
  { id: "playstar", name: "PLAYSTAR", icon: "⭐" },
  { id: "microgaming", name: "MICROGAMING", icon: "Ⓜ" },
  { id: "redtiger", name: "REDTIGER", icon: "🐅" },
  { id: "naga", name: "NAGA", icon: "🐍" },
  { id: "btg", name: "BTG", icon: "🔵" },
  { id: "quickspin", name: "QUICKSPIN", icon: "💎" },
  { id: "mascotgaming", name: "MASCOTGAMING", icon: "🎭" },
  { id: "inout", name: "INOUT", icon: "↔️" },
];

export const slotGames: SlotGame[] = [
  { id: "1", name: "The Dog House - Dog or Alive", provider: "PRAGMATIC PLAY", image: "/img/0e621a565ef413c50798294d014cb1e96550effe8ab5befcd1d6774d9dc20148.jpg" },
  { id: "2", name: "Sweet Bonanza 1000", provider: "PRAGMATIC PLAY", image: "/img/106cc105dd714484de30a9795e23324d417fc1aa9b60648903549be1a5bb1a9e.jpg" },
  { id: "3", name: "Sugar Rush 1000", provider: "PRAGMATIC PLAY", image: "/img/144c471394fc6a78d9eb20e23dc42527ade698b1723f6a1c501efa6e67f1c9c8.png" },
  { id: "4", name: "Sugar Rush", provider: "PRAGMATIC PLAY", image: "/img/14d5410c6cf4c303d291262a10e949dc14b0ac2eca2a7a730b0401919c01358e.jpg" },
  { id: "5", name: "5 Lions Megaways", provider: "PRAGMATIC PLAY", image: "/img/2cef1d4fc88f4f91ab86775d25b4cc3fed042af3ac81d641a559a4c517f3d9ef.png" },
  { id: "6", name: "Gates of Olympus", provider: "PRAGMATIC PLAY", image: "/img/2e82458f31fbf81b90f62da7eb27bf63fd50701aeff11aae0e959b9d2a59a135.jpg" },
  { id: "7", name: "Gates of Olympus 1000", provider: "PRAGMATIC PLAY", image: "/img/3fd6d9de7b4e08acca4d60f12839575b99afbe450f2c0aa1d2f1d8e0b84db974.png" },
  { id: "8", name: "The Dog House Megaways", provider: "PRAGMATIC PLAY", image: "/img/4d09ae1229bdc16eaf545c3291e73d235c27b21ce2795c0a40362d0a3d12f018.png" },
  { id: "9", name: "Power of Merlin Megaways", provider: "PRAGMATIC PLAY", image: "/img/513989e83e5078b3a03a8d1d3c71b5ac8dfdc8a064430adc3e34eca732733b8e.png" },
  { id: "10", name: "5 Rabbits Megaways", provider: "PRAGMATIC PLAY", image: "/img/58d261aa0cb26e3647956d9cedb3d6efbd8bf9fc12d1498dda8ee053c64cc064.png" },
  { id: "11", name: "Zeus vs Hades - Gods of War", provider: "PRAGMATIC PLAY", image: "/img/628496a33da1c9c2c781d908a993a0de45f6672a1a4187b03e014743280f9f71.png" },
  { id: "12", name: "Panda's Fortune", provider: "PRAGMATIC PLAY", image: "/img/647adfdc81071cb7f9e205fb886b437ac005e7983a5d89b29a3849ab649a9044.png" },
  { id: "13", name: "The Tweety House", provider: "PRAGMATIC PLAY", image: "/img/6bd16708800d460b31c2ee7996f01a806496830fe5cff923daa003eeca3d0fd8.png" },
  { id: "14", name: "Sugar Rush Xmas", provider: "PRAGMATIC PLAY", image: "/img/6de4ad5cbac5be1dbb06c9bbee87bea4b08b1d30fa4715229cc421f972a65337.png" },
  { id: "15", name: "Wild West Gold", provider: "PRAGMATIC PLAY", image: "/img/73754d4bf421b78fbd3895bbc7890d379797588cb699d6cbe47f3656aa93613b.png" },
  { id: "16", name: "Buffalo King Megaways", provider: "PRAGMATIC PLAY", image: "/img/741f8f9dd2ead70e1e3fb9b34ef4058b0b431ea93f60f17b71ac65fa7f41bf17.jpg" },
  { id: "17", name: "Saiyan Mania", provider: "PRAGMATIC PLAY", image: "/img/7681efb7a93a1213310cb40d18f06111d8809ce1becf6b77ef033ac83d2d1d24.png" },
  { id: "18", name: "The Dog House", provider: "PRAGMATIC PLAY", image: "/img/7beb8d9a3555d964d702dc7c466dbb8970db965854a7ef1863591a5fa030e91c.png" },
  { id: "19", name: "Power of Thor Megaways", provider: "PRAGMATIC PLAY", image: "/img/8641f39a396b6d38f7259c16f09f320f5f1b5652c4ce8ec4a231bd585ff9ba5b.png" },
  { id: "20", name: "Fortune of Giza", provider: "PRAGMATIC PLAY", image: "/img/8777ab38250f62af7f6f7f0d4665cb12354a2774ca5e2be7e78958c8a118fa64.png" },
  { id: "21", name: "Great Rhino Megaways", provider: "PRAGMATIC PLAY", image: "/img/938221a5e413a428d8b0ba3a0d8394ee38db8f90ed49bf584c1956deadc5461d.png" },
  { id: "22", name: "Panda Fortune 2", provider: "PRAGMATIC PLAY", image: "/img/9b33e65dac8fca557649b0e87eb60754a62cc9ba40abd415b68ddfde4d799997.png" },
  { id: "23", name: "Barn Festival", provider: "PRAGMATIC PLAY", image: "/img/aaacc8699dca7545dad680689a41b90b814936c9adfbf32421d1b3962b1058bf.png" },
  { id: "24", name: "Rocket Blast Megaways", provider: "PRAGMATIC PLAY", image: "/img/af029854450316db8a056596d8aa043a47f765361c3251d7945c71bb3cac3e17.png" },
  { id: "25", name: "Sweet Bonanza", provider: "PRAGMATIC PLAY", image: "/img/b5e89d92223f5bd7eba578016adb1f7d16a3423e0062ac6368a63d4b237fc85d.png" },
  { id: "26", name: "Starlight Princess 1000", provider: "PRAGMATIC PLAY", image: "/img/b8fb893a0d64717477418032d9a18f87deb1067e09be54835ab670c452aac7fa.png" },
  { id: "27", name: "Cleocatra", provider: "PRAGMATIC PLAY", image: "/img/d458ccd98456e4181292976ebfcc87bfe1a48773945ca4ab3d799e69f38019b5.png" },
  { id: "28", name: "Starlight Princess", provider: "PRAGMATIC PLAY", image: "/img/eb75dbe63e5b45feb035e02cba7f846d6e71a9343f66187387a32ee8abe21e75.jpg" },
  { id: "29", name: "Madame Destiny Megaways", provider: "PRAGMATIC PLAY", image: "/img/efed5a3fd23d5a61db4a034fffb1b2df5614c121df71b4914eac0ba2c5a6ea57.png" },
  { id: "30", name: "Club Ticana", provider: "PRAGMATIC PLAY", image: "/img/f38cea26bce753243bbdbc06ffb7a4b46972bc1254e41f3c79ace5fba9e6aae2.png" },
  { id: "31", name: "Buffalo King", provider: "PRAGMATIC PLAY", image: "/img/f70977c5cfc807c12e34dbeb4e0188f28662b077ad5b4d807738a14a96072699.png" },
  { id: "32", name: "Pyramid Bonanza", provider: "PRAGMATIC PLAY", image: "/img/f8599efe28ee0205325f47b4776941b83273be25517af23d23f895b285d0f064.jpg" },
  { id: "33", name: "Wisdom of Athena", provider: "PRAGMATIC PLAY", image: "/img/f95b3adf9d28d57496dd8da909c0cb97515104194924c5abb4cc9ad792f35dfe.jpg" },
  { id: "34", name: "Return of the Dead", provider: "PRAGMATIC PLAY", image: "/img/fb17464538c19b76e9b501e8bb3bcfe787643779a5059d788141d6d21f736400.png" },
  { id: "35", name: "Muertos Multiplier Megaways", provider: "PRAGMATIC PLAY", image: "/img/fc22be6a978d7c75535e44fd0140159b7c9d7272c3e5b7ad7bb94eba8d4460dc.png" },
  { id: "36", name: "Mammoth Gold Megaways", provider: "PRAGMATIC PLAY", image: "/img/fdf333e96a5e21555bbb4e9e04a3ee4e1986c9cca9aa75141597041cc8334d23.png" },
];
