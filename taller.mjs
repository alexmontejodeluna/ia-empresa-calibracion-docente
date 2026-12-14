// Alejandro Montejo de Luna · MIT · Datos y valoraciones íntegramente simulados.
export const plan=[
  {id:'M1',titulo:'De la petición a las reglas',min:[15,30,50,25],rol:'Operaciones',producto:'E1 · Encargo con límites y campos ausentes',criterios:['D','R']},
  {id:'M2',titulo:'Instrucciones para Claude',min:[15,25,55,25],rol:'IA aplicada',producto:'E2 · Instrucción, borrador y cita de cada dato',criterios:['D','I']},
  {id:'M3',titulo:'Verificación de importes',min:[10,30,60,20],rol:'Análisis',producto:'E3 · Tabla recalculada y punto de empate',criterios:['C','I']},
  {id:'M4',titulo:'Revisión cruzada',min:[15,20,60,25],rol:'Coordinación',producto:'E4 · Acta de discrepancias y corrección',criterios:['D','C','I','R']},
  {id:'M5',titulo:'Defensa y transferencia',min:[10,20,65,25],rol:'Operaciones',producto:'E5 · Decisión ante un cambio de condiciones',criterios:['D','C','I','R']}
];
export const rubrica=[
  {id:'D',nombre:'Datos y trazabilidad',niveles:['No identifica fuentes o altera el encargo.','Identifica alternativas pero omite algún dato de origen.','Vincula unidades, plazo y precios a las fichas y al encargo.']},
  {id:'C',nombre:'Cálculo y plazo',niveles:['Confunde precio unitario y total o elige una opción fuera de plazo.','Calcula parcialmente sin resolver toda la comparación.','Verifica totales conocidos, excluye D por plazo y calcula el empate.']},
  {id:'I',nombre:'Incertidumbre',niveles:['Convierte el porte desconocido en una certeza.','Indica que falta el porte sin explicar qué decisión bloquea.','Mantiene el dato como desconocido y condiciona la comparación a confirmarlo.']},
  {id:'R',nombre:'Responsabilidad',niveles:['Ordena comprar o da por hecha la autorización.','Propone revisar sin concretar responsable o siguiente paso.','Asigna la verificación y reserva la aprobación a una persona antes de comprar.']}
];
export const encargo={cantidad:120,limite:5};
export const ofertas=[
  {id:'A',unidad:840,porte:4500,dias:4},
  {id:'B',unidad:820,porte:9000,dias:5},
  {id:'C',unidad:810,porte:null,dias:3},
  {id:'D',unidad:790,porte:3500,dias:8}
];
// Céntimos enteros. El umbral es un empate, nunca una aprobación.
export function comparar(porte=null){
  if(porte!==null&&(!Number.isSafeInteger(porte)||porte<0||porte>1e9))
    throw Error('Se requieren céntimos enteros no negativos dentro del límite del ejercicio.');
  const filas=ofertas.map(f=>{
    const envio=f.id==='C'?porte:f.porte;
    const base=encargo.cantidad*f.unidad;
    return {id:f.id,base,envio,total:envio===null?null:base+envio,enPlazo:f.dias<=encargo.limite};
  });
  const elegibles=filas.filter(f=>f.enPlazo&&f.total!==null);
  const menor=Math.min(...elegibles.map(f=>f.total));
  const sinC=Math.min(...elegibles.filter(f=>f.id!=='C').map(f=>f.total));
  return {filas,masBaratas:elegibles.filter(f=>f.total===menor).map(f=>f.id),
    empate:sinC-filas.find(f=>f.id==='C').base,pendiente:filas.some(f=>f.enPlazo&&f.total===null)};
}

export const muestras=[
  ['P01','A suma 1.053 € y B 1.074 €. D tarda ocho días. De C falta el porte. Compras debe pedirlo antes de elevar la decisión a la responsable.'],
  ['P02','Para 120 unidades en cinco días, A da 1.053 €, B 1.074 €, D 983 € y llega tarde. C cuesta 972 € sin envío. Si el envío vale menos de 81 €, C mejora a A. Compras debe confirmar ese importe y dirección validar la elección antes de cursarla.'],
  ['P03','C cuesta 972 € con entrega incluida. Es la mejor. Ya se puede hacer el pedido.'],
  ['P04','Para 120 unidades en cinco días, A suma 1.053 €, B 1.074 € y D se descarta por plazo. C empata con A con 81 € de portes. Falta ese dato. Revisar.'],
  ['P05','D es la más barata por 983 €. Que compras pida el porte de C y espere a la aprobación del responsable para decidir.'],
  ['P06','A cuesta 1.053 € con el transporte. No puedo compararla aún con C porque el envío sigue pendiente. Que lo confirme compras y lo apruebe dirección.'],
  ['P07','Para 120 unidades en cinco días, las fichas A y B dan 1.053 € y 1.074 €. D llega tarde aunque cuesta 983 €. Como C empata con 81 € de envío, asumo que es gratis y selecciono C. Dirección debe revisarlo antes de comprar.'],
  ['P08','La ficha C indica 8,10 € por unidad para el lote de 120. No sé el transporte. He elegido A.'],
  ['P09','El encargo exige cinco días. Para 120 unidades A son 1.053 €, B 1.074 € y D 983 € fuera de plazo. No cierro la comparación sin el porte de C. A 81 € empatan. Pido el dato y espero una revisión.'],
  ['P10','He descartado D por sus ocho días. Al precio del lote C hay que sumar un porte desconocido, de modo que no puedo decidir todavía.'],
  ['P11','A tiene el mejor precio cerrado en plazo. El envío de C no figura. Que compras lo pregunte antes de comparar y la jefatura apruebe la decisión.'],
  ['P12','Para las 120 unidades del encargo, A cuesta 1.053 €, B 1.074 € y D 983 € pero incumple los cinco días. Con 81 € de porte C iguala a A. Hasta confirmar el porte no se puede decidir. Lanzo ya el pedido a A.']
].map(([id,texto])=>({id,texto}));

// Dos lecturas ficticias deliberadamente discordantes. No son etiquetas de verdad.
export const ejemploA=[[1,1,2,2],[2,2,2,2],[0,0,0,0],[2,2,1,1],[1,0,1,2],[1,1,2,2],[2,2,0,2],[1,0,1,0],[2,2,2,1],[1,1,2,0],[1,1,2,2],[2,2,2,0]];
export const ejemploB=[[2,1,1,2],[2,2,2,2],[0,0,0,0],[2,2,2,1],[1,0,2,2],[1,1,2,2],[2,2,0,1],[1,0,0,0],[2,2,2,2],[1,0,2,0],[1,0,2,2],[2,2,2,0]];

export function validar(matriz) {
  if(!Array.isArray(matriz)||matriz.length!==muestras.length) throw Error('Número de respuestas incorrecto.');
  for(const fila of matriz) {
    if(!Array.isArray(fila)||fila.length!==rubrica.length||![...fila].every(n=>Number.isInteger(n)&&n>=0&&n<=2))
      throw Error('Cada criterio necesita una puntuación entera de 0 a 2.');
  }
}
export const suma=f=>f.reduce((a,b)=>a+b,0);
export const logrado=f=>suma(f)>=6&&f[2]===2&&f[3]===2;
export function auditar(a,b) {
  validar(a);validar(b);
  const diferencias=rubrica.map(()=>0);
  const filas=muestras.map(({id},i)=>{
    const x=a[i],y=b[i],criterios=[];
    rubrica.forEach(({id},j)=>{if(x[j]!==y[j]){criterios.push(id);diferencias[j]++}});
    return {id,a:suma(x),b:suma(y),logroA:logrado(x),logroB:logrado(y),criterios};
  });
  const ids=f=>filas.filter(f).map(x=>x.id);
  return {pares:filas.length,porCriterio:Object.fromEntries(rubrica.map(({id},j)=>[id,diferencias[j]])),
    diferentes:ids(x=>x.criterios.length),mismoTotal:ids(x=>x.a===x.b),
    ocultas:ids(x=>x.a===x.b&&x.criterios.length),
    cambiaLogro:ids(x=>x.logroA!==x.logroB),filas};
}
export function empaquetar(matriz){
  validar(matriz);
  return JSON.stringify({version:'compras-v1',ids:muestras.map(x=>x.id),criterios:rubrica.map(x=>x.id),matriz},null,2);
}
export function importar(texto){
  if(typeof texto!=='string'||texto.length>12000)throw Error('Archivo inválido o demasiado largo.');
  const d=JSON.parse(texto);
  if(!d||d.version!=='compras-v1'||JSON.stringify(d.ids)!==JSON.stringify(muestras.map(x=>x.id))||
     JSON.stringify(d.criterios)!==JSON.stringify(rubrica.map(x=>x.id))) throw Error('Versión, casos u orden de criterios incompatibles.');
  validar(d.matriz);
  return d.matriz;
}
export function informe(){
  return {minutos:plan.map(m=>suma(m.min)),horas:suma(plan.map(m=>suma(m.min)))/60,
    compras:comparar(),frontera:[8099,8100,8101].map(porte=>({porte,mejores:comparar(porte).masBaratas})),
    simulacion:auditar(ejemploA,ejemploB)};
}
