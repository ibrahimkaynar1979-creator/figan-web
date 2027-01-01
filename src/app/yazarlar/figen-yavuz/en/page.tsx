import type { Metadata } from "next";
import { getFigenWorld,contentRows } from "../worldData";
import {artworkEntries,journalEntries} from "../editorialData";
import FigenWorld from "../FigenWorld";
import AuthorSchema from "../AuthorSchema";
import {authorCanonical,publisherHome} from "../authorSeo";
const path = "/yazarlar/figen-yavuz";
export const metadata: Metadata = {
  title: {absolute:"Figen Yavuz | Official Author Website"},
  description:"Explore Figen Yavuz's literary world, Bir Şifacının Kanadı, 22 Reader, 22 Audio and the PİNHAN collection.",
  alternates:{canonical:authorCanonical(path+"/en"),languages:{tr:authorCanonical(path),en:authorCanonical(path+"/en"),"x-default":authorCanonical(path)}},
  openGraph:{title:"Figen Yavuz | Official Author Website",description:"Some journeys lead us back to ourselves.",locale:"en_US",url:authorCanonical(path+"/en"),images:["/figen-yavuz/portrait-izmir-foca-sketch.webp"]},
  ...(process.env.VERCEL_ENV==="preview"?{robots:{index:false,follow:false}}:{})
};
export const dynamic = "force-dynamic";
export default async function Page(){
  const [author,content]=await Promise.all([getFigenWorld(),contentRows()]);
  if(!author)return null;
  return <><AuthorSchema author={author}/><FigenWorld publisherHref={publisherHome} author={author} artworks={artworkEntries(content)} journalEntries={journalEntries(content)} initialEnglish/></>;
}

