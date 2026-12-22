import type { Metadata } from "next";
import { getFigenWorld } from "../worldData";
import FigenWorld from "../FigenWorld";
import AuthorSchema from "../AuthorSchema";
const path = "/yazarlar/figen-yavuz";
export const metadata: Metadata = {
  title: {absolute:"Figen Yavuz | Official Author Website"},
  description:"Explore Figen Yavuz's literary world, Bir Şifacının Kanadı, 22 Reader, 22 Audio and the PİNHAN collection.",
  alternates:{canonical:path+"/en",languages:{tr:path,en:path+"/en","x-default":path}},
  openGraph:{title:"Figen Yavuz | Official Author Website",description:"Some journeys lead us back to ourselves.",locale:"en_US",url:path+"/en",images:["/figen-yavuz/portrait-izmir-foca-sketch.webp"]},
  ...(process.env.VERCEL_ENV==="preview"?{robots:{index:false,follow:false}}:{})
};
export const dynamic = "force-dynamic";
export default async function Page(){
  const author=await getFigenWorld();
  if(!author)return null;
  return <><AuthorSchema author={author}/><FigenWorld author={author} initialEnglish/></>;
}
