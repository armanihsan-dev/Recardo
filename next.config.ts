import type { NextConfig } from "next";

const nextConfig = {
  eslint:{
    ignoreDuringBuilds:true,
  },
  reactCompiler: true,
  typescript:{
    ignoreBuildErrors:true
  },
  images:{
    remotePatterns:[
      {hostname:'procodrr-recardo.b-cdn.net', protocol:"https" as const,port:'',pathname:'/**'},
        {hostname:'lh3.googleusercontent.com', protocol:"https" as const,port:'',pathname:'/**'},

    ]
  }
};

export default nextConfig satisfies NextConfig;
