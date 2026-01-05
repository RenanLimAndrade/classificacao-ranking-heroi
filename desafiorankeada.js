// DESAFIO 2 DO FELIPÃO: Calculadora de partidas Rankeadas
//Crie uma função que recebe como parâmetro a quantidade de vitórias e derrotas de um jogador,depois disso retorne o resultado para uma variável, o saldo de Rankeadas deve ser feito através do calculo (vitórias - derrotas)

let resultadoJogos = saldoVitorias(210, 90)
let nivel = classificacaoRankeada(resultadoJogos)

console.log(`O herói tem de daldo de ${resultadoJogos} e está no nível ${nivel}`)

function saldoVitorias(vitorias, derrotas){
    return vitorias - derrotas
}

function classificacaoRankeada(resultadoJogos){
	let ranking

    if (resultadoJogos < 10){
        ranking = "Ferro"
    } else if( resultadoJogos >= 11 && resultadoJogos <= 20){
      	ranking = "Bronze"
    
    } else if (resultadoJogos >= 21 && resultadoJogos <= 50){
    	ranking = "Prata"
    
    } else if(resultadoJogos >= 51 && resultadoJogos <= 80){
    	ranking ="Ouro"
    
    } else if(resultadoJogos >= 81 && resultadoJogos <= 90){
    	ranking = "Diamante"
    
    } else if(resultadoJogos >= 91 && resultadoJogos <= 100){
    	ranking ="Lendário"
    
    } else if(resultadoJogos >= 101){
    	ranking = "Imortal"
    
    }
return ranking
}