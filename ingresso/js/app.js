function comprar() {
    let quantidadeIngresso = document.getElementById ('qtd').value;
    let tipoIngresso = document.getElementById ('tipo-ingresso').value;
    let pista = document.getElementById('qtd-pista');
    let quantidadePista = pista.innerHTML
    let superior = document.getElementById ('qtd-superior');
    let quantidadeSuperior = superior.innerHTML
    let inferior = document.getElementById ('qtd-inferior');
    let quantidadeInferior = inferior.innerHTML
if (quantidadeIngresso<=0) {
    alert ('Quantidade de ingressos não definida')
    document.getElementById ('qtd').value = 0;
    return;
}  
if (tipoIngresso == "pista") {
quantidadePista = quantidadePista - quantidadeIngresso;
 if (quantidadePista <0) {
    alert ('Não a ingressos o suficiente')
    return;
}else {
    alert ('Compra realizada')
pista.innerHTML = quantidadePista;
}
} else if (tipoIngresso == "superior") {
quantidadeSuperior = quantidadeSuperior - quantidadeIngresso;
if (quantidadeSuperior <0) {
    alert ('Não a ingressos o suficiente')
    return;
}else {
    alert ('Compra realizada')
    superior.innerHTML = quantidadeSuperior;
}
} else if (tipoIngresso == "inferior") {
quantidadeInferior = quantidadeInferior - quantidadeIngresso;
if (quantidadeInferior <0) {
    alert ('Não a ingressos o suficiente')
    return;
} else {
    alert ('Compra realizada')
    inferior.innerHTML = quantidadeInferior;
}
}


document.getElementById ('qtd').value = 1;
}
