function afficherIndice() {
    var indiceBloc = document.createElement('p');
    indiceBloc.innerText = "L'indice est: Des lumières scintillantes dans le ciel nocturne!";
    var indiceSection = document.getElementById('indice');
    indiceSection.appendChild(indiceBloc);
    document.getElementById('bouton-indice').disabled = true;
}