// Entrada
const nome = "Seth Fuller";
const xp = 9001;

// Processamento
function xpLevel(xp) {
  if (xp < 1000) {
    return "Ferro";
  } else if (xp >= 1001 && xp <= 2000) {
    return "Bronze";
  } else if (xp >= 2001 && xp <= 5000) {
    return "Prata";
  } else if (xp >= 6001 && xp <= 7000) {
    return "Ouro";
  } else if (xp >= 7001 && xp <= 8000) {
    return "Platina";
  } else if (xp >= 8001 && xp <= 9000) {
    return "Ascendente";
  } else if (xp >= 9001 && xp <= 10000) {
    return "Imortal";
  } else if (xp >= 10001) {
    return "Radiante";
  }
}

// Saída
console.log(`O Heroi de nome ${nome} possui ${xp} pontos de experiência e está no nível de ${xpLevel(xp)}`);