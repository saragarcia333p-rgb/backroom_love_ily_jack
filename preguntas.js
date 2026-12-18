/* Banco de preguntas y respuestas. Puedes añadir variantes dentro de answers. */
window.PREGUNTAS = {
  archivo: {
    color: "archivo",
    titulo: "ARCHIVO",
    descripcion: "Da la respuesta más antigua que sepas.",
    preguntas: [
      { pregunta: "Nombra un lugar en el que nos hayamos besado.", respuestas: [
        {nivel:"Común (me odias)",puntos:0,answers:["Enigma","Tauro season"]},
        {nivel:"Curioso",puntos:20,answers:["casa jack","mi casa","casa sara"]},
        {nivel:"Especial",puntos:40,answers:["bar","centro centro"]},
        {nivel:"Raro",puntos:60,answers:["metro nuevos ministerios","nuevos ministerios","cuatro caminos"]},
        {nivel:"Secreto",puntos:80,answers:["casa lavapi","casa vieja de jack"]},
        {nivel:"Imposible (true love)",puntos:100,answers:["callao","metro callao","metro de callao","calle gran via","granvia","gran vía"]}
      ]},
      { pregunta: "Nombra un lugar en el que hayamos tenido una cita.", respuestas: [
        {nivel:"Común (me odias)",puntos:0,answers:["casa jack"]},
        {nivel:"Curioso",puntos:20,answers:["usera","restaurante usera"]},
        {nivel:"Especial",puntos:40,answers:["el rastro","moncloa"]},
        {nivel:"Raro",puntos:60,answers:["libreria cuatro caminos","librería cuatro caminos","nuevos ministerios"]},
        {nivel:"Secreto",puntos:80,answers:["centro centro"]},
        {nivel:"Imposible (true love)",puntos:100,answers:["tribunal","tribu","bar malasaña","bar malabar","malasaña bar tribunal"]}
      ]},
      { pregunta: "Nombra una película que hayamos visto juntos.", respuestas: [
        {nivel:"Común (me odias)",puntos:0,answers:["primetime","backrooms"]},
        {nivel:"Curioso",puntos:20,answers:["abortion party"]},
        {nivel:"Especial",puntos:40,answers:["tesis","titane"]},
        {nivel:"Raro",puntos:60,answers:["paprika"]},
        {nivel:"Secreto",puntos:80,answers:["barbie"]},
        {nivel:"Imposible (true love)",puntos:100,answers:["gummo"]}
      ]},
      { pregunta: "Nombra una exposición o un museo al que hayamos ido juntos.", respuestas: [
        {nivel:"Común (me odias)",puntos:0,answers:["internetcore","internet core"]},
        {nivel:"Curioso",puntos:20,answers:["cinezeta","cine zeta"]},
        {nivel:"Especial",puntos:40,answers:["cccb"]},
        {nivel:"Raro",puntos:60,answers:["no hemos ido a tantos"]},
        {nivel:"Secreto",puntos:80,answers:["el prado","prado"]},
        {nivel:"Imposible (true love)",puntos:100,answers:["centro centro","no va a quedar nada de todo esto"]}
      ]},
      { pregunta: "Nombra algo que hayamos comido juntos.", respuestas: [
        {nivel:"Común (me odias)",puntos:0,answers:["hamburguesa"]},
        {nivel:"Curioso",puntos:20,answers:["lentejas al curry"]},
        {nivel:"Especial",puntos:40,answers:["popeyes"]},
        {nivel:"Raro",puntos:60,answers:["comida asiatica","comida asiática","noodles"]},
        {nivel:"Secreto",puntos:80,answers:["pokebowl","poke bowl"]},
        {nivel:"Imposible (true love)",puntos:100,answers:["setas ostra","setas con arroz","setas"]}
      ]},
      { pregunta: "Nombra un juego online que hayamos jugado juntos.", respuestas: [
        {nivel:"Común (me odias)",puntos:0,answers:["krillion"]},
        {nivel:"Curioso",puntos:20,answers:["farflung"]},
        {nivel:"Especial",puntos:40,answers:["kabloom"]},
        {nivel:"Raro",puntos:60,answers:["one in a moon"]},
        {nivel:"Secreto",puntos:80,answers:["wonderhop"]},
        {nivel:"Imposible (true love)",puntos:100,answers:["geoguesser","geoguessr"]}
      ]},
      { pregunta: "Nombra un regalo que me hayas hecho.", respuestas: [
        {nivel:"Común (me odias)",puntos:0,answers:["tabi"]},
        {nivel:"Curioso",puntos:20,answers:["abortion party jack"]},
        {nivel:"Especial",puntos:40,answers:["iphone","movil","móvil","telefono","teléfono"]},
        {nivel:"Raro",puntos:60,answers:["gatito madera mexico","gatito de madera mexico","gatito madera"]},
        {nivel:"Secreto",puntos:80,answers:["ceramica","cerámica","ceramica marroqui","cerámica marroquí"]},
        {nivel:"Imposible (true love)",puntos:100,answers:["piti con lazo","piti","cigarro","cigarro con lazo"]}
      ]}
    ]
  },
  backrooms: {
    color: "backrooms",
    titulo: "BACKROOMS",
    descripcion: "Da la respuesta que nadie daría.",
    preguntas: [
      {pregunta:"Nombra una película que hayamos visto.",respuestas:[
        {nivel:"Común (me odias)",puntos:0,answers:["8 apellidos marroquis","8 apellidos marroquíes"]},
        {nivel:"Curioso",puntos:20,answers:["hamnet"]},{nivel:"Especial",puntos:40,answers:["abortion party"]},{nivel:"Raro",puntos:60,answers:["the great beauty"]},{nivel:"Secreto",puntos:80,answers:["cecil b demented","cortos cinezeta","cortos cine zeta","mecanica de los fluidos","mecánica de los fluidos"]},{nivel:"Imposible (true love)",puntos:100,answers:["yes we fuck"]}
      ]},
      {pregunta:"Nombra un vehículo en el que hayamos estado juntos.",respuestas:[
        {nivel:"Común (me odias)",puntos:0,answers:["coches padres sara","coche padres sara"]},{nivel:"Curioso",puntos:20,answers:["coche padres jack"]},{nivel:"Especial",puntos:40,answers:["coche sara"]},{nivel:"Raro",puntos:60,answers:["bicimad"]},{nivel:"Secreto",puntos:80,answers:["barco"]},{nivel:"Imposible (true love)",puntos:100,answers:["moto"]}
      ]},
      {pregunta:"Nombra un restaurante en el que hayamos estado.",respuestas:[
        {nivel:"Común (me odias)",puntos:0,answers:["restaurante usera"]},{nivel:"Curioso",puntos:20,answers:["restaurante indio lavapies","restaurante indio lavapiés"]},{nivel:"Especial",puntos:40,answers:["restaurante indio"]},{nivel:"Raro",puntos:60,answers:["restaurante barcelona"]},{nivel:"Secreto",puntos:80,answers:["restaurante soller","restaurante sóller"]},{nivel:"Imposible (true love)",puntos:100,answers:["georgiano lavapi","georgiano lavapies","georgiano lavapiés"]}
      ]},
      {pregunta:"Nombra un acontecimiento sexual que hayamos vivido.",respuestas:[
        {nivel:"Común (me odias)",puntos:0,answers:["piscina san pere de ribes"]},{nivel:"Curioso",puntos:20,answers:["sangre en las sabanas","sangre en las sábanas"]},{nivel:"Especial",puntos:40,answers:["candidiasis"]},{nivel:"Raro",puntos:60,answers:["tardar tanto en singar"]},{nivel:"Secreto",puntos:80,answers:["forzarte estando enfermo","estando enfermo"]},{nivel:"Imposible (true love)",puntos:100,answers:["role play compañeros de trabajo","roleplay compañeros de trabajo"]}
      ]},
      {pregunta:"¿Qué apodo usamos?",respuestas:[
        {nivel:"Común (me odias)",puntos:0,answers:["bebe","bebé"]},{nivel:"Curioso",puntos:20,answers:["amor"]},{nivel:"Especial",puntos:40,answers:["cariño"]},{nivel:"Raro",puntos:60,answers:["pastel pastelito","pastelito"]},{nivel:"Secreto",puntos:80,answers:["cafecito"]},{nivel:"Imposible (true love)",puntos:100,answers:["tentempie","tentempié"]}
      ]},
      {pregunta:"Nombra una exposición a la que hayamos ido.",respuestas:[
        {nivel:"Común (me odias)",puntos:0,answers:["prado"]},{nivel:"Curioso",puntos:20,answers:["centro centro"]},{nivel:"Especial",puntos:40,answers:["internet core","internetcore"]},{nivel:"Raro",puntos:60,answers:["cine zeta","cinezeta"]},{nivel:"Secreto",puntos:80,answers:["cccb"]},{nivel:"Imposible (true love)",puntos:100,answers:["competicion geoguesser","competición geoguesser","geoguesser casa encendida","geoguessr casa encendida"]}
      ]},
      {pregunta:"Nombra un personaje secundario que tengamos en común.",respuestas:[
        {nivel:"Común (me odias)",puntos:0,answers:["blach pere","blanca pere","blanca perez","blanca pérez"]},{nivel:"Curioso",puntos:20,answers:["ayub"]},{nivel:"Especial",puntos:40,answers:["cesar","césar"]},{nivel:"Raro",puntos:60,answers:["lucia","lucía","lucia fouces","lucía fouces"]},{nivel:"Secreto",puntos:80,answers:["coti","cotipucci"]},{nivel:"Imposible (true love)",puntos:100,answers:["marc"]}
      ]}
    ]
  },
  promesa: {
    color: "promesa",
    titulo: "PROMESA",
    descripcion: "Da la respuesta más nueva que se te ocurra.",
    preguntas: [
      {pregunta:"Nombra una discusión que hayamos tenido.",respuestas:[
        {nivel:"Común (me odias)",puntos:0,answers:["experiencia universal femenina"]},{nivel:"Curioso",puntos:20,answers:["mallorca celos"]},{nivel:"Especial",puntos:40,answers:["mallorca y sexo"]},{nivel:"Raro",puntos:60,answers:["propina barcelona"]},{nivel:"Secreto",puntos:80,answers:["sara siendo pasota","pasota","pasotismo"]},{nivel:"Imposible (true love)",puntos:100,answers:["cortisol jack","fragilidad cortisol jack"]}
      ]},
      {pregunta:"Nombra algo que nos decimos para vacilar o joder.",respuestas:[
        {nivel:"Común (me odias)",puntos:0,answers:["leche"]},
        {nivel:"Curioso",puntos:20,answers:["es muy tarde para ver una serie"]},
        {nivel:"Especial",puntos:40,answers:["tik tak tik tak","tic tac tic tac"]},
        {nivel:"Raro",puntos:60,answers:["no me voy a quedar a dormir","ahora cojo el metro","no me voy a quedar a dormir ahora cojo el metro"]},
        {nivel:"Secreto",puntos:80,answers:["te he puesto los cuernos","mi otra novia","la otra el otro","mi otro novio"]},
        {nivel:"Imposible (true love)",puntos:100,answers:["bajamos las revoluciones","las revoluciones"]}
      ]},
      {pregunta:"Nombra un sitio en el que hayas vivido.",respuestas:[
        {nivel:"Común (me odias)",puntos:0,answers:["emiratos arabes","emiratos árabes"]},{nivel:"Curioso",puntos:20,answers:["barcelona"]},{nivel:"Especial",puntos:40,answers:["calle amparo 97","amparo 97"]},{nivel:"Raro",puntos:60,answers:["hong kong"]},{nivel:"Secreto",puntos:80,answers:["calle rosas 26 la latina","el rastro","la latina"]},{nivel:"Imposible (true love)",puntos:100,answers:["francos rodriguez","francos rodríguez","calle moguer 4","moguer 4"]}
      ]},
      {pregunta:"Nombra un sticker que hayamos usado.",respuestas:[
        {nivel:"Común (me odias)",puntos:0,answers:["monito triste"]},{nivel:"Curioso",puntos:20,answers:["hello kitty","corazones"]},{nivel:"Especial",puntos:40,answers:["emojis amarillos"]},{nivel:"Raro",puntos:60,answers:["sara hormiga trabajadora"]},{nivel:"Secreto",puntos:80,answers:["sara guapa","sara"]},{nivel:"Imposible (true love)",puntos:100,answers:["un cafecito","un cafecito riquito riquito","un cafecito joker","un cafecito riquito riquito joker"]}
      ]},
      {pregunta:"Nombra a un hombre que idolatramos.",respuestas:[
        {nivel:"Común (me odias)",puntos:0,answers:["pablo motos"]},{nivel:"Curioso",puntos:20,answers:["reza negarestani"]},{nivel:"Especial",puntos:40,answers:["cesar","césar"]},{nivel:"Raro",puntos:60,answers:["ernesto castro"]},{nivel:"Secreto",puntos:80,answers:["pedro garcia pastor","pedro garcía pastor"]},{nivel:"Imposible (true love)",puntos:100,answers:["nathan fielder"]}
      ]},
      {pregunta:"Nombra una serie que no hayamos terminado.",respuestas:[
        {nivel:"Común (me odias)",puntos:0,answers:["como conoci a vuestra madre","como conocí a vuestra madre"]},{nivel:"Curioso",puntos:20,answers:["house"]},{nivel:"Especial",puntos:40,answers:["widows bay"]},{nivel:"Raro",puntos:60,answers:["the altruist"]},{nivel:"Secreto",puntos:80,answers:["arcane"]},{nivel:"Imposible (true love)",puntos:100,answers:["the curse"]}
      ]},
      {pregunta:"¿Cuánto te ha gustado este regalo del 1 al 1000?",tipo:"numero",respuestas:[
        {nivel:"Común (me odias)",puntos:0,min:0,max:99,answers:[]},{nivel:"Curioso",puntos:20,min:100,max:300,answers:[]},{nivel:"Especial",puntos:40,min:301,max:500,answers:[]},{nivel:"Raro",puntos:60,min:501,max:700,answers:[]},{nivel:"Secreto",puntos:80,min:701,max:999,answers:[]},{nivel:"Imposible (true love)",puntos:100,min:1000,max:Infinity,answers:[]}
      ]}
    ]
  },
  nicho: {
    color: "nicho",
    titulo: "NICHO",
    descripcion: "Da la respuesta que casi todo el mundo daría.",
    preguntas: [
      {pregunta:"Nombra una de nuestras canciones.",respuestas:[
        {nivel:"Común (me odias)",puntos:0,answers:["cobra"]},{nivel:"Curioso",puntos:20,answers:["azucar y sal","azúcar y sal"]},{nivel:"Especial",puntos:40,answers:["ultrasur"]},{nivel:"Raro",puntos:60,answers:["mon amour"]},{nivel:"Secreto",puntos:80,answers:["cafecito"]},{nivel:"Imposible (true love)",puntos:100,answers:["you were always on my mind"]}
      ]},
      {pregunta:"¿Cómo nos conocimos?",respuestas:[
        {nivel:"Común (me odias)",puntos:0,answers:["alguien nos presento","alguien nos presentó"]},{nivel:"Curioso",puntos:20,answers:["instagram"]},{nivel:"Especial",puntos:40,answers:["en una discoteca","discoteca"]},{nivel:"Raro",puntos:60,answers:["enigma"]},{nivel:"Secreto",puntos:80,answers:["tinder"]},{nivel:"Imposible (true love)",puntos:100,answers:["amigos en comun","amigos en común"]}
      ]},
      {pregunta:"Nombra una receta que más hacemos.",respuestas:[
        {nivel:"Común (me odias)",puntos:0,answers:["pescado"]},{nivel:"Curioso",puntos:20,answers:["guisos"]},{nivel:"Especial",puntos:40,answers:["pasta"]},{nivel:"Raro",puntos:60,answers:["arroz con boniato"]},{nivel:"Secreto",puntos:80,answers:["katsu curry"]},{nivel:"Imposible (true love)",puntos:100,answers:["noodles","noodles asiaticos","noodles asiáticos","fideos"]}
      ]},
      {pregunta:"Nombra a un compañero de piso.",respuestas:[
        {nivel:"Común (me odias)",puntos:0,answers:["sara"]},{nivel:"Curioso",puntos:20,answers:["jaime"]},{nivel:"Especial",puntos:40,answers:["eloy"]},{nivel:"Raro",puntos:60,answers:["luis"]},{nivel:"Secreto",puntos:80,answers:["miguel"]},{nivel:"Imposible (true love)",puntos:100,answers:["cesar","césar"]}
      ]},
      {pregunta:"Nombra una de nuestras series favoritas.",respuestas:[
        {nivel:"Común (me odias)",puntos:0,answers:["el castillo"]},{nivel:"Curioso",puntos:20,answers:["arcane"]},{nivel:"Especial",puntos:40,answers:["the curse"]},{nivel:"Raro",puntos:60,answers:["nathan for you"]},{nivel:"Secreto",puntos:80,answers:["the rehearsal"]},{nivel:"Imposible (true love)",puntos:100,answers:["severance"]}
      ]},
      {pregunta:"Nombra un proyecto conjunto próximo o pasado.",respuestas:[
        {nivel:"Común (me odias)",puntos:0,answers:["alex"]},{nivel:"Curioso",puntos:20,answers:["fotografia experimental","fotografía experimental"]},{nivel:"Especial",puntos:40,answers:["libro que vamos a hacer"]},{nivel:"Raro",puntos:60,answers:["cuadro de rothko","rothko"]},{nivel:"Secreto",puntos:80,answers:["cv de sara","curriculum de sara","currículum de sara"]},{nivel:"Imposible (true love)",puntos:100,answers:["miradas criticas","miradas críticas","cartel miradas criticas","cartel miradas críticas"]}
      ]},
      {pregunta:"¿Cómo se llamará nuestro hijo?",respuestas:[
        {nivel:"Común (me odias)",puntos:0,answers:["pedro"]},{nivel:"Curioso",puntos:20,answers:["tom"]},{nivel:"Especial",puntos:40,answers:["cesar","césar"]},{nivel:"Raro",puntos:60,answers:["carlota"]},{nivel:"Secreto",puntos:80,answers:["noa"]},{nivel:"Imposible (true love)",puntos:100,answers:["alex"]}
      ]},
      {pregunta:"Nombra una fiesta que recordemos.",respuestas:[
        {nivel:"Común (me odias)",puntos:0,answers:["sitges ideologico","sitges ideológico"]},{nivel:"Curioso",puntos:20,answers:["madklean"]},{nivel:"Especial",puntos:40,answers:["skin"]},{nivel:"Raro",puntos:60,answers:["tauro season"]},{nivel:"Secreto",puntos:80,answers:["enigma reencuentro"]},{nivel:"Imposible (true love)",puntos:100,answers:["moncloa con cesar y vincent","moncloa con césar y vincent"]}
      ]}
    ]
  }
};
