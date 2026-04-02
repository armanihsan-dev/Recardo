import React from 'react'
import Header from "@/components/Header";
import VideoCard from "@/components/VideoCard";
import {dummyCards} from "@/constants";
import {getAllVideos} from "@/lib/actoins/video";
import EmptyState from "@/components/EmptyState";

const Page = async ({searchParams}:SearchParams) => {
 const {query, filter, page } = await searchParams

 const {videos,pagination} = await getAllVideos(query,filter,Number(page)|| 1)
  return (
    <main className="wrapper page">
        <Header title="All Videos" subHeader="Public Library"/>
        {
            videos.length > 0 ? (
                <section className='video-grid'>
                    {videos.map(({video,user})=>(
                        <VideoCard key={video.id} {...video} userImg={user?.image || ""} username={user?.name || "Munnu"} thumbnail={video.thumbnailUrl}/>
                    ))}
                </section>
            ) : (
                <div>
                    <EmptyState icon='/assets/icons/video.svg' title="No Videos Found" description={"Try adjusting your search"}/>
                </div>
            )
        }
    </main>
  )
}

export default Page