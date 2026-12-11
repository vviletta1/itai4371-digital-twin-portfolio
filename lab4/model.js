// Times are minutes. Work is assigned in request order to the first free forklift.
function runShop(capacity, horizon = 180) {
  const freeAt = Array(capacity).fill(0);
  const events = [];
  for (let t = 5; t <= horizon; t += 5) events.push({t, task:'store', id:t/5});
  let finished = 0, busy = 0, maxWait = 0;
  while (events.length) {
    events.sort((a,b) => a.t-b.t || a.id-b.id);
    const {t,task,id} = events.shift();
    if (t > horizon) break;
    const truck = freeAt.indexOf(Math.min(...freeAt));
    const start = Math.max(t, freeAt[truck]);
    const end = start + (task === 'store' ? 6 : 5);
    freeAt[truck] = end;
    busy += Math.max(0, Math.min(horizon,end)-Math.min(horizon,start));
    maxWait = Math.max(maxWait, Math.min(horizon,start)-t);
    if (task === 'store') events.push({t:end+20,task:'retrieve',id});
    else if (end <= horizon) finished++;
  }
  const arrivals = Math.floor(horizon/5);
  return {capacity,arrivals,finished,inProcess:arrivals-finished,utilization:+(100*busy/(capacity*horizon)).toFixed(1),maxWait};
}
if(typeof module !== 'undefined') module.exports=runShop;
