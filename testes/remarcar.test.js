/* Mudar a data de uma reserva (02/12/2026): a Melissa apagou a saida do dia 22,
   abriu a do dia 21 e a reserva ficou presa no dia que nao existia mais — sem
   tirar vaga de lugar nenhum. A reserva tem que ir junto, e a vaga com ela. */
const fs=require('fs'), vm=require('vm'), assert=require('assert');
const SERVE=[__dirname+'/..', __dirname+'/../serve'].find(d=>fs.existsSync(d+'/store.js'));
let falhas=0; const casos=[]; const t=(n,f)=>casos.push([n,f]);

function amb(){
  const ctx={console,JSON,AbortController,Date,Math,Number,Object,Array,String,Set,
    localStorage:{_d:{},getItem(k){return this._d[k]??null},setItem(k,v){this._d[k]=v},removeItem(k){delete this._d[k]}}};
  vm.createContext(ctx); vm.runInContext(fs.readFileSync(SERVE+'/store.js','utf8'),ctx);
  vm.runInContext(`load();
    DB.tours=[{id:'vinhos',priceMode:'person',price:225,max:7,min:3,name:{pt:'Vinhos'}}];
    DB.rules=[]; DB.blocks=[]; DB.bookings=[];
    DB.departures=[
      {id:'d17',tourId:'vinhos',date:'2031-12-17',time:'10:00 as 18h',capacity:7},
      {id:'d22',tourId:'vinhos',date:'2031-12-22',time:'10:00 as 18h',capacity:7}];
    __a = Bookings.criarManual({tourId:'vinhos',date:'2031-12-22',time:'10:00 as 18h',name:'Cliente Teste',pax:3,criancas:1,total:565,recebido:565,metodo:'pix'});`,ctx);
  return ctx;
}
const r=(c,js)=>vm.runInContext(js,c);
const livres=(c,dia,hora,cap)=>r(c,`Cal.seatsLeft('vinhos','${dia}','${hora}',${cap})`);

console.log('mudar a data de uma reserva');
t('antes: a reserva tira vaga do dia em que esta', ()=>{
  const c=amb();
  assert.strictEqual(livres(c,'2031-12-22','10:00 as 18h',7),4);
  assert.strictEqual(r(c,'Bookings.semSaida(__a)'),false);
});
t('saida apagada: a reserva fica sem saida e o app sabe disso', ()=>{
  const c=amb();
  r(c,"Cal.removeDeparture('d22'); Cal.addDeparture({tourId:'vinhos',date:'2031-12-21',time:'10:00',capacity:7});");
  assert.strictEqual(r(c,'Bookings.semSaida(__a)'),true,'reserva no dia 22 sem saida tem que ser apontada');
  assert.strictEqual(livres(c,'2031-12-21','10:00',7),7,'a data nova ainda nao recebeu ninguem');
});
t('mudar a data leva a vaga junto', ()=>{
  const c=amb();
  r(c,"Cal.removeDeparture('d22'); Cal.addDeparture({tourId:'vinhos',date:'2031-12-21',time:'10:00',capacity:7});");
  assert.strictEqual(r(c,"Bookings.remarcar(__a.id,'2031-12-21','10:00')"),true);
  assert.strictEqual(livres(c,'2031-12-21','10:00',7),4,'7 lugares menos 3 = 4');
  assert.strictEqual(r(c,'Bookings.semSaida(__a)'),false);
  assert.strictEqual(r(c,"Bookings.vendidosEm('vinhos','2031-12-22','10:00 as 18h')"),0,'o dia antigo fica vazio');
});
t('valor, pagamentos, codigo e pessoas nao mudam', ()=>{
  const c=amb();
  const antes=r(c,'JSON.stringify([__a.code,__a.total,__a.pax,__a.criancas,__a.status,Bookings.paid(__a)])');
  r(c,"Cal.addDeparture({tourId:'vinhos',date:'2031-12-21',time:'10:00',capacity:7}); Bookings.remarcar(__a.id,'2031-12-21','10:00')");
  assert.strictEqual(r(c,'JSON.stringify([__a.code,__a.total,__a.pax,__a.criancas,__a.status,Bookings.paid(__a)])'),antes);
  assert.strictEqual(r(c,'__a.date+" "+__a.time'),'2031-12-21 10:00');
});
t('fica anotado de que dia ela veio', ()=>{
  const c=amb();
  r(c,"Bookings.remarcar(__a.id,'2031-12-17','10:00 as 18h')");
  assert.strictEqual(r(c,'__a.remarcada.length'),1);
  assert.strictEqual(r(c,'__a.remarcada[0].de+" "+__a.remarcada[0].hora'),'2031-12-22 10:00 as 18h');
});
t('mesma data, data vazia ou reserva que nao existe: nao faz nada', ()=>{
  const c=amb();
  assert.strictEqual(r(c,"Bookings.remarcar(__a.id,'2031-12-22','10:00 as 18h')"),false);
  assert.strictEqual(r(c,"Bookings.remarcar(__a.id,'','10:00')"),false);
  assert.strictEqual(r(c,"Bookings.remarcar('nao-existe','2031-12-21','10:00')"),false);
  assert.strictEqual(r(c,'__a.remarcada'),undefined);
});
t('reserva cancelada ou pedido nao pago nunca e "sem saida"', ()=>{
  const c=amb();
  r(c,"Cal.removeDeparture('d22'); __a.status='cancelled'");
  assert.strictEqual(r(c,'Bookings.semSaida(__a)'),false);
  r(c,"__a.status='pending'");
  assert.strictEqual(r(c,'Bookings.semSaida(__a)'),false);
});
t('mudar os lugares de uma data', ()=>{
  const c=amb();
  r(c,"__n = Cal.addDeparture({tourId:'vinhos',date:'2031-12-21',time:'10:00',capacity:4}); Bookings.remarcar(__a.id,'2031-12-21','10:00')");
  assert.strictEqual(livres(c,'2031-12-21','10:00',r(c,'__n.capacity')),1,'aberta com 4 e 3 reservados sobra 1');
  assert.strictEqual(r(c,'Cal.mudaLugares(__n.id, 7)'),true);
  assert.strictEqual(livres(c,'2031-12-21','10:00',r(c,'__n.capacity')),4,'com 7 lugares sobram 4');
  assert.strictEqual(r(c,'Cal.mudaLugares(__n.id, 0)'),false);
  assert.strictEqual(r(c,'__n.capacity'),7);
});

(async()=>{for(const [n,f] of casos){try{await f();console.log('  ok  '+n)}catch(e){falhas++;console.log('  FALHA '+n+'\n       '+e.message)}}
console.log(falhas?`\n${falhas} FALHA(S)`:'\ntudo passou');process.exit(falhas?1:0)})();
