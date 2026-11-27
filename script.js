const $=id=>document.getElementById(id);
function clasif(i){
 if(i<25)return[0,"No obeso","Tu valor está por debajo de 25. No se considera obesidad según la escala de referencia."];
 if(i<35)return[1,"Obeso grado 1","Tu IMC está entre 25,0 y 34,9. Se sugiere cuidar la alimentación y la actividad física."];
 if(i<40)return[2,"Obeso grado 2","Tu IMC está entre 35 y 39,9. Conviene consultar a un profesional de la salud."];
 return[3,"Obeso grado 3","Tu IMC es igual o mayor a 40. Se recomienda consultar pronto a un profesional de la salud."];
}
$("calc").onclick=()=>{
 const p=parseFloat($("peso").value),a=parseFloat($("alt").value);
 $("err").textContent="";
 if(!(p>0)||!(a>0)){$("res").style.display="none";$("err").textContent="Ingresá un peso y una altura mayores que cero.";return}
 const i=p/(a*a),[k,c,m]=clasif(i);
 $("val").textContent=i.toFixed(1).replace(".",",");
 $("cat").textContent=c;$("msg").textContent=m;$("res").style.display="block";
 document.querySelectorAll("#scale div").forEach(d=>d.classList.toggle("act",+d.dataset.k===k));
};
$("clr").onclick=()=>{$("peso").value="";$("alt").value="";$("err").textContent="";$("res").style.display="none";document.querySelectorAll("#scale div").forEach(d=>d.classList.remove("act"))};