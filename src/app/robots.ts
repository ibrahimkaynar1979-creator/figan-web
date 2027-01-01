import type { MetadataRoute } from "next";
import {headers} from "next/headers";
import {personalOrigin,isPersonalHost,publisherOrigin} from "./yazarlar/figen-yavuz/authorSeo";
export const dynamic="force-dynamic";

export default async function robots(): Promise<MetadataRoute.Robots> {
 const base=personalOrigin&&isPersonalHost((await headers()).get("host")||"")?personalOrigin:publisherOrigin;
 if(process.env.VERCEL_ENV==="preview")return {rules:{userAgent:"*",disallow:"/"}};
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/panel/", "/api/"],
    },
    sitemap: base+"/sitemap.xml",
    host: base,
  };
}
