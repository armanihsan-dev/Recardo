'use client'
import {ChangeEvent, useEffect, useState} from 'react'
import FormField from "@/components/FormField";
import FileInput from "@/components/FileInput";
import {useFileInput} from "@/lib/hooks/useFileInput";
import {MAX_THUMBNAIL_SIZE, MAX_VIDEO_SIZE} from "@/constants";
import {getThumbnailUploadUrl, getVideoUploadUrl, saveVideoDetails} from "@/lib/actoins/video";
import {useRouter} from "next/navigation";

const uploadFileToBunny = async(file:File,uploadUrl:string,accessKey:string):Promise<void>=>{
    return await fetch(uploadUrl,{
        method:'PUT',
        headers:{
            'Content-Type':file.type,
            AccessKey:accessKey
        },
        body:file
    }).then((res)=> {
        if(!res.ok){
            throw new Error('Failed to upload file')
        }
    })
}

const Page = () => {

    const router = useRouter()
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [videoDuration, setVideoDuration] = useState(0);


    const [formData, setFormData] = useState({
        title: '',
        description: '',
        visibility: 'public',
    })
    const [error, setError] = useState('')

    const video = useFileInput(MAX_VIDEO_SIZE)
    const thumbnail = useFileInput(MAX_THUMBNAIL_SIZE)

    useEffect(()=>{
        if(video.duration !== null || 0){
            setVideoDuration(video.duration)
        }
    },[video.duration])

    useEffect(() => {
        (async ()=>{
            try {
                const stored = sessionStorage.getItem('record-video')
                if(!stored) return
                const {url,name,type,duration}=JSON.parse(stored)
                const blob = await fetch(url).then((res)=> res.blob())
                const file = new File([blob], name, {
                    type, lastModified:Date.now()
                })

                if (video.inputRef.current){
                    const  dataTransfer  = new DataTransfer()
                    dataTransfer.items.add(file)
                    video.inputRef.current.files = dataTransfer.files
                    const event = new Event('change',{bubbles:true})
                    video.inputRef.current.dispatchEvent(event)

                    video.handleFileChange({
                        target:{files: dataTransfer.files}
                    } as ChangeEvent<HTMLInputElement>)
                }
                if(duration)setVideoDuration(duration)
                sessionStorage.removeItem('record-video')
                URL.revokeObjectURL(url)

            }catch (e) {
                console.error(e,'Error loading recorded video')
            }
        })()

    }, []);


    const handleInput = (e:ChangeEvent<HTMLInputElement>) => {
        const {name, value} = e.target
        setFormData((prev)=>({
            ...prev,
            [name]:value
        }))
    }
    const handleSubmit = async (e:ChangeEvent<HTMLFormElement>)=>{
        e.preventDefault()
        if(!video.file || !thumbnail.file){
            setError('Please upload a video and thumbnail')
            return
        }
        if(!formData.title || !formData.description){
            setError('Please fill in all the details')
            return
        }
        setIsSubmitting(true)
        try {

            //upload the video to bunny
            const {videoID:videoId,uploadURL:videoUploadUrl,accessKey:videoAccessKey} =  await getVideoUploadUrl()
            if(!videoUploadUrl || !videoAccessKey){
                throw new Error('Failed to get video upload url')
                return
            }
            //upload the thumbnail to DB
            await uploadFileToBunny(video.file,videoUploadUrl,videoAccessKey)
            //attach thumbnail to video
            const {uploadURL:thumbnailUploadUrl,accessKey:thumbnailAccessKey,cdnURL:thumbnailCDNUrl} =  await getThumbnailUploadUrl(videoId)
            if(!thumbnailUploadUrl || !thumbnailAccessKey || !thumbnailCDNUrl){
                throw new Error('Failed to get thumbnail upload url')
                return
            }
            await uploadFileToBunny(thumbnail.file,thumbnailUploadUrl,thumbnailAccessKey)
            //Create the new DB entry for the video details(urls,data)
            await saveVideoDetails({
                videoId,
                thumbnailUrl:thumbnailCDNUrl,
                ...formData,
                duration:videoDuration
            })
            router.push(`/`)
        }catch(error){
            console.log(error)
        }finally {
             setIsSubmitting(false)
        }
    }

    return (
        <main className='wrapper-md upload-page'>
            <h1>Upload a video</h1>
            {error && <p className='error'>{error}</p>}
            <form className='rounded-20 shadow-10 gap-6 w-full flex flex-col px-5 py-7.5' onSubmit={handleSubmit}>
                <FormField
                    id='title'
                    label='Title'
                    value={formData.title}
                    onChange={handleInput}
                    placeholder= 'Enter a clean and consise video title'
                />
                <FormField
                    id='description'
                    label='Description'
                    value={formData.description}
                    onChange={handleInput}
                    placeholder= 'Describe your video in a few words'
                    as='textarea'
                />
                {/*One input for the video*/}
                <FileInput
                    id="video"
                    label="Video"
                    accept="video/*"
                    file={video.file}
                    previewUrl={video.previewUrl}
                    inputRef={video.inputRef}
                    onChange={video.handleFileChange}
                    onReset={video.resetFile}
                    type="video"
                />

                {/*One input for the thumbnail of the video*/}
                <FileInput
                    id="thumbnail"
                    label="Thumbnail"
                    accept="image/*"
                    file={thumbnail.file}
                    previewUrl={thumbnail.previewUrl}
                    inputRef={thumbnail.inputRef}
                    onChange={thumbnail.handleFileChange}
                    onReset={thumbnail.resetFile}
                    type="image"
                />

                <FormField
                    id='visibility'
                    label='Visibility'
                    value={formData.visibility}
                    onChange={handleInput}
                    as='select'
                    options={[
                        {label:'Public', value:'public'},
                        {label:'Private', value:'private'},
                    ]}
                />
                <button className='submit-button' type={'submit'} disabled={isSubmitting}>{isSubmitting ? "Uploading ..." :'Upload video'}</button>
            </form>
        </main>
    )
}
export default Page
