function crearTarjetas(){
    let contenido = "";
    let divTarjetas = document.getElementById("divTarjetas")
    let desde = document.getElementById("txtDesde")
    let n1 = desde.value;
    let i = parseInt(n1)
    let hasta = document.getElementById("txtHasta")
    let n2 = hasta.value;
    let valor = parseInt(n2)
    let salto = document.getElementById("txtSalto")
    let n3 = salto.value;
    let inc = parseInt(n3)
    for(;i <= valor; (i += inc) ){
        contenido = contenido + "<div class='item'>" + i + "</div>"
        console.log(contenido)
        divTarjetas.innerHTML = contenido
    }
}
