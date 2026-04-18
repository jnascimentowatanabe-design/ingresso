function comprar() {
    //Pegar os valores do HTML
    let ingressos = document.getElementById('tipo-ingresso').value;
    let quantidade = parseInt(document.getElementById('qtd').value);
    let disDaPista = document.getElementById('qtd-pista');
    let disDoSuperior = document.getElementById('qtd-superior');
    let disDoInferior = document.getElementById('qtd-inferior');
    //Relacionar valores com a disponibilidade
    let NumPista = parseInt(disDaPista.textContent);
    let NumSuperior = parseInt(disDoSuperior.textContent);
    let NumInferior = parseInt(disDoInferior.textContent);

    // número invalido (negativo)
    if (isNaN(quantidade) || quantidade <= 0) {
        alert('a quantidade inserida é inválida')
        return; 
    }

    //Sobra dos ingressos
    if (ingressos === 'pista') {
        let sobraPista = NumPista - quantidade;
        disDaPista.innerHTML = sobraPista;
    } else if (ingressos === 'superior') {
        let sobraSuperior = NumSuperior - quantidade;
        disDoSuperior.innerHTML = sobraSuperior;
    } else if (ingressos === 'inferior') {
        let sobraInferior = NumInferior - quantidade;
        disDoInferior.innerHTML = sobraInferior;
    }
    //cancelar a compra caso a quantidade seja maior que a disponibilidade
    if (ingressos === 'pista' && quantidade > NumPista) {
        alert('Quantidade de ingressos excede a disponibilidade da pista. Compra cancelada.');
        
        disDaPista.innerHTML = NumPista;
        return;
    } else if (ingressos === 'superior' && quantidade > NumSuperior) {
        alert('Quantidade de ingressos excede a disponibilidade do superior. Compra cancelada.');
        
        disDoSuperior.innerHTML = NumSuperior;
        return;
    } else if (ingressos === 'inferior' && quantidade > NumInferior) {
        alert('Quantidade de ingressos excede a disponibilidade do inferior. Compra cancelada.');
        
        disDoInferior.innerHTML = NumInferior;
        return;
    }
    
}

