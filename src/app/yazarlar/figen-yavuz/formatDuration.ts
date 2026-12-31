export function formatDuration(value:string|undefined, english=false):string{
 if(!value)return "";
 const chunks=value.split(":").map(Number);
 if(chunks.length===3&&chunks.every(Number.isFinite)){
  const [h,m,s]=chunks;
  return [h ? h+(english?" hr":" sa") : "",m ? m+(english?" min":" dk") : "",!h&&!m&&s ? s+(english?" sec":" sn") : ""].filter(Boolean).join(" ")||value;
 }
 return value;
}
