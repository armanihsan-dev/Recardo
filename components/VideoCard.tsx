'use client'
import React from 'react'
import Link from "next/link";
import Image from "next/image";

const VideoCard = ({id,username,title,userImg,thumbnail,duration, views,createdAt,visibility}:VideoCardProps) => {
    return (
        <Link href={`/video/${id}`} className="video-card">
            <Image
                src={thumbnail}
                width={290}
                height={160}
                alt="thumbnail"
                className="thumbnail"
            />
            <article>
                <div>
                    <figure>
                        <Image
                            src={userImg}
                            width={36}
                            height={36}
                            alt="avater"
                            className="rounded-full aspect-square"
                        />
                        <figcaption>
                            <h4>{username}</h4>
                            <p>{visibility}</p>
                        </figcaption>
                    </figure>
                    <aside>
                        <Image src={'/assets/icons/eye.svg'} alt={"views"} width={16} height={16}/>
                        <span>{views}</span>
                    </aside>
                </div>
                <h2>{title} - {" "} {createdAt.toLocaleDateString('en-US',{
                    year:'numeric',
                    month:'short',
                    day:'numeric'
                })}</h2>
                <button onClick={()=>{}} className='copy'>
                    <Image src={'/assets/icons/link.svg'} alt={"copy"} width={18} height={18} className={"theme-icon"}/>
                </button>
            </article>

            {duration && (
                <span className='duration'>{Math.ceil(duration/60)}min</span>
            )}
        </Link>
    )
}
export default VideoCard
