var notes = [12, 8, 15, 10, 7];
var somme = 0;
var max = notes[0];
var compteurvalide = 0;

for (var i = 0; i < notes.length; i++) 
{
    somme = somme + notes[i];
    
    if (notes[i] > max) 
    {
        max = notes[i];
    }
    
    if (notes[i] >= 10) 
    {
        compteurvalide++;
    }
}

var moyenne = somme / notes.length;

console.log("Moyenne : " + moyenne);
console.log("Meilleure note : " + max);
console.log("Nombre de notes >= 10 : " + compteurvalide);