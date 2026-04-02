import React from 'react'
import {getVideoById} from "@/lib/actoins/video";
import {redirect} from "next/navigation";
import VideoPlayer from "@/components/VideoPlayer";
import VideoDetailsHeader from "@/components/VideoDetailsHeader";

const Page =async ({params}:ParamsWithSearch) => {
    const { videoId } = await params
    const { user, video }= await getVideoById(videoId)

    if(!video) redirect('/404')
    return (
        <main className='wrapper page'>
            <VideoDetailsHeader {...video} userImg={user?.image} username={user?.name} ownerId={video.userId}/>

            <section className={'video-details'}>
                <div className='content'>
                   <VideoPlayer videoId={video.videoId}/>
                </div>
            </section>

        </main>
    )
}
export default Page
