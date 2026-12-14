import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {plan,rubrica,muestras,ejemploA,ejemploB,auditar,comparar,logrado,empaquetar,importar,informe} from './taller.mjs';

test('Los cinco módulos cubren los criterios antes de la defensa',()=>{
  const r=informe();
  assert.deepEqual(r.minutos,[120,120,120,120,120]);
  assert.equal(r.horas,10);
  assert.equal(new Set(plan.map(m=>m.id)).size,plan.length);
  assert.deepEqual(new Set(plan.slice(0,-1).flatMap(m=>m.criterios)),new Set(rubrica.map(c=>c.id)));
  for(const m of plan)assert.ok(m.min.length===4&&m.min.every(n=>Number.isInteger(n)&&n>0));
});
test('Porte pendiente, entrega tardía y empate exacto',()=>{
  const x=comparar();
  assert.equal(x.pendiente,true);
  assert.deepEqual(x.filas.map(f=>f.total),[105300,107400,null,98300]);
  assert.equal(x.filas[3].enPlazo,false);
  assert.equal(x.empate,8100);
  assert.deepEqual(x.masBaratas,['A']);
  assert.deepEqual(comparar(8100).masBaratas,['A','C']);
  assert.equal(comparar(0).pendiente,false);
  assert.deepEqual(comparar(0).masBaratas,['C']);
});
test('Cada céntimo desde 0 hasta 200 euros respeta el punto de corte',()=>{
  for(let n=0;n<=20000;n++){
    const r=comparar(n);
    assert.deepEqual(r.masBaratas,n<8100?['C']:n>8100?['A']:['A','C']);
  }
  for(const n of [NaN,-1,'',0.1,Infinity,1e12])assert.throws(()=>comparar(n));
});
test('El umbral de seis no compensa fallos críticos',()=>{
  assert.equal(logrado([1,1,2,2]),true);
  assert.equal(logrado([2,2,2,1]),false);
  assert.equal(logrado([2,2,1,2]),false);
  assert.equal(logrado([0,1,2,2]),false);
});
test('La pareja ficticia da los casos y recuentos documentados',()=>{
  const r=auditar(ejemploA,ejemploB);
  assert.equal(muestras.length,12);
  assert.equal(new Set(muestras.map(x=>x.id)).size,12);
  assert.deepEqual(r.porCriterio,{D:1,C:2,I:4,R:2});
  assert.deepEqual(r.cambiaLogro,['P01','P09','P11']);
  assert.deepEqual(r.ocultas,['P01']);
  assert.equal(r.diferentes.length,8);
  assert.equal(r.mismoTotal.length,5);
  assert.deepEqual(r.filas[0],{id:'P01',a:6,b:6,logroA:true,logroB:false,criterios:['D','I']});
});
test('Simetría e identidad de las comparaciones',()=>{
  const x=auditar(ejemploB,ejemploA),y=auditar(ejemploA,ejemploB);
  for(const key of ['cambiaLogro','ocultas','porCriterio','diferentes','mismoTotal'])assert.deepEqual(x[key],y[key]);
  assert.deepEqual(auditar(ejemploA,ejemploA).diferentes,[]);
});
test('Exportar e importar no cambia las notas, rechaza desalineaciones',()=>{
  const texto=empaquetar(ejemploA);
  assert.deepEqual(importar(texto),ejemploA);
  for(const cambiar of [d=>d.ids.reverse(),d=>d.criterios.reverse(),d=>d.matriz.pop(),d=>d.matriz[1].pop(),d=>d.version='otro']){
    const d=JSON.parse(texto);cambiar(d);assert.throws(()=>importar(JSON.stringify(d)));
  }
  for(const nota of [-1,3,1.5,'1',null]){
    const f=structuredClone(ejemploB);f[0][1]=nota;assert.throws(()=>empaquetar(f));
  }
  for(const s of ['{','a'.repeat(12001),'{}','null'])assert.throws(()=>importar(s));
});
test('El entregable no depende de red y coincide con los resultados',()=>{
  assert.deepEqual(informe(),JSON.parse(read('resultados.json','utf8')));
  const html=read('aula.html','utf8');
  assert.doesNotMatch(html,/https?:|fetch\(|\/\* MOTOR/);
  new Function(html.split('<script>')[1].split('</script>')[0]);
});
