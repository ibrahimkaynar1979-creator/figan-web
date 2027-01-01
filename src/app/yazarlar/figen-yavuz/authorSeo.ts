export const publisherOrigin="https://www.22yayinevi.com";
export const authorRoot="/yazarlar/figen-yavuz";
const requested=process.env.FIGEN_PUBLIC_ORIGIN?.replace(/\/$/,"");
export const personalOrigin=requested==="https://figenyavuz.com"||requested==="https://www.figenyavuz.com"?requested:undefined;
export function authorCanonical(path=authorRoot){const clean=path.startsWith(authorRoot)?path.slice(authorRoot.length)||"/":path;return personalOrigin?personalOrigin+clean:publisherOrigin+path;}
export function isPersonalHost(host:string){return /^(www\.)?figenyavuz\.com$/i.test(host.split(":")[0]);}

export const publisherHome=personalOrigin?publisherOrigin+"/":"/";
