function carregar() {
    var data = new Date()
    var horas = data.getHours()
    var msg = window.document.getElementById('msg')
    var img = window.document.getElementById('foto')
    var header = window.document.querySelector('header')
    var footer = window.document.querySelector('footer')
    
    msg.innerHTML = `Agora são ${horas} horas`



    if (horas >= 0 && horas < 12) {
        img.src =  'imagem/fotodia.jpg'  
        document.body.style.background = 'rgb(255, 182, 48)'
        header.style.color = 'black'
        footer.style.color = 'black'
    
    } else if (horas >= 12 && horas < 18) {
        img.src = 'imagem/fototarde.jpg'
        document.body.style.background = 'rgb(255, 255, 234)'
        header.style.color = 'black'
        footer.style.color = 'black'
    
    } else {
        img.src = 'imagem/fotonoite.jpg'
             document.body.style.background = 'rgb(0, 7, 68)'
    }
}