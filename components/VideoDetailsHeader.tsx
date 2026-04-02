'use client'

import React, {useEffect, useState} from 'react'
import Image from "next/image";
import {useRouter} from "next/navigation";
import {daysAgo} from "@/lib/utils";

const VideoDetailsHeader = ({title,createdAt,userImg,username,videoId,ownerId,visibility,thumbnailUrl,id}:VideoDetailHeaderProps) => {
    const router = useRouter()
    const [Copied, setCopied] = useState(false);
    console.log(Copied)

    const handleCopyLink = ()=>{
        navigator.clipboard.writeText(`${window.location.origin}/video/${id}`)
        setCopied(true)
    }

    useEffect(() => {
        const timer = setTimeout(() => {
            setCopied(false)
        }, 2000);

        return () => clearTimeout(timer);
    }, [Copied]);


    return (
        <header className='detail-header'>
            <aside className={'user-info'}>
                <h1>{title}</h1>
                <figure>
                    <button onClick={()=> router.push(`/profile/${ownerId}`)}>
                        <Image src={userImg || ""} alt={'user'} width={24} height={24} className={'rounded-full'}/>
                        <h2>{username ?? 'Munnu'}</h2>
                    </button>
                    <figcaption>
                        <span className={'m-1'}>・</span>
                        <p>{daysAgo(createdAt)}</p>
                    </figcaption>
                </figure>
            </aside>
            <aside className={'cta'}>
                <button onClick={handleCopyLink}>
                    <Image src={Copied ? '/assets/images/checked.png' : '/assets/icons/link.svg'} alt={'copy link'} width={24} height={24} />
                </button>
            </aside>
        </header>
    )
}
export default VideoDetailsHeader
