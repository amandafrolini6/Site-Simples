'use strict'

const switcher = document.querySelector('.btn');

switcher.addEventListener('click', function(){
    document.body.classList.toggle('dark-theme')

    // Melhor forma de verificar a classe ativa
    if (document.body.classList.contains('dark-theme')) {
        this.textContent = "Light";
    }
    else {
        this.textContent = "Dark";
    }

  console.log('current class name: ' + document.body.className);
}); //É uma convenção JavaScript usar letras concatenadas para nomes de variáveis
//com mais de uma palavra – por exemplo, a variável className.

