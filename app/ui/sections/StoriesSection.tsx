'use client';

import Image from "next/image"
import { useEffect, useRef, useState } from "react";
// import ModalForm from "../forms/NewTourSearchForm/components/ModalForm";
import Modal from "../Modal";
import './stories.css';
import Link from "next/link";
import type { HttpError, Story } from "@/app/utils/types";
import { getStories } from "@/app/utils/queries";
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";

const queryClient = new QueryClient()

function Story({story, activate}: {story: Story, activate: (story: Story) => void}) {
    return (
        <li className="flex flex-col items-center space-y-2 relative cursor-pointer" onClick={() => activate(story)}>
            <div className="bg-gradient-to-tr from-yellow-500 to-pink-600 rounded-full p-1">
                <div className="block bg-white p-1 rounded-full transform transition hover:rotate-12 duration-300">
                    <Image loading="lazy" className="size-20 rounded-full" width={100} height={100} src={`/storage/${story.cover_image_src}`}  alt="image" />
                </div>
            </div>
            <p className="bg-white/85 border text-nowrap border-black/10 px-2 rounded-full absolute -bottom-2 text-sm">{story.title}</p>
        </li>
    )
}

function ProgressBar({seconds, id}: {seconds: number, id: string|number }) {
    const [progress, setProgress] = useState<number>(0)

    useEffect(() => {
        setProgress(0)
        let step = 1;
        const interval = setInterval(() => {
            setProgress(0.5 * step)
            step++;
        }, (seconds * 1000) / 200);

        return () => clearInterval(interval)
    }, [id])

    return (
        <progress key={id} className="w-full rounded-full h-[6px]" color="#ffffff" max="100" value={progress}>{progress}%</progress>
    )
}

const seconds = 15;

function Stories()
{
    const {data, isPending, isError, error} = useQuery<Story[], HttpError>({
        queryKey: ['stories'],
        queryFn: () => getStories(),
    })

    const [activeStory, setActiveStory] = useState<Story>()
    const modalRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        if (activeStory && data) {
            modalRef.current?.showModal()
            const tout = setTimeout(() => {
                const i = data.findIndex(x => x.id === activeStory.id)
                modalRef.current?.close()
                if (typeof (data[i + 1]) === 'undefined') {
                    return;
                }
                setActiveStory(data[i + 1])
                modalRef.current?.showModal()
            }, seconds * 1000 + 400);
            return () => clearTimeout(tout)
        }
    }, [activeStory, data])

    if (!data || data.length == 0) {
        return (<div className="h-1 w-full"></div>)
    }
    return (
        <section className="w-full overflow-x-auto md:overflow-hidden md:w-4/5 bg-gray-100 border border-black/10 shadow-lg md:rounded-full -mt-6 md:-mt-14 px-8 pt-2 pb-5 z-20">
            <ul className="flex w-max md:w-full items-center justify-center gap-4">
                {data && data.map((props, i) => (
                    <Story activate={story => setActiveStory(story)} story={props} key={i}/>
                ))}
            </ul>
            <Modal ref={modalRef} handleClose={() => {
                setTimeout(() => {
                    if (! modalRef.current?.open) {
                        setActiveStory(undefined)
                    }
                }, 500);
            }}>
                <div className='w-full relative max-w-[24rem] aspect-[9/16] bg-transparent overflow-hidden border-2 border-black/10 shadow-md rounded-3xl flex flex-col justify-between'>
                    {activeStory && (
                        <>
                            <div className="py-1 px-3 absolute w-full">
                                <ProgressBar id={activeStory.id} seconds={seconds}/>
                            </div>
                            <img className="h-full w-full" src={`/storage/${activeStory.image_src}`}/>
                            <div className="h-16 absolute bottom-0 w-full bg-black/60 flex items-center justify-center gap-4">
                                {activeStory.tour && (
                                    <Link href={`/tours/${activeStory.tour.id}/${activeStory.tour.slug}`} className="bg-websiteOrange text-white pl-3 pr-1 py-1 rounded-full flex items-center gap-2">
                                        <span className="fi fi-rs-link w-8 h-8 bg-black/10 rounded-full shadow-inner shadow-black/20"></span>
                                        <span>صفحه تـــور</span>
                                    </Link>
                                )}
                                <Link href={'/contact'} className="bg-[#61BC67] text-white pl-3 pr-1 py-1 rounded-full flex items-center gap-2">
                                    <span className="fi fi-rs-phone-flip w-8 h-8 bg-black/10 rounded-full shadow-inner shadow-black/20"></span>
                                    <span>تماس و رزرو</span>
                                </Link>
                            </div>
                        </>
                    )}
                </div>
            </Modal>
        </section>
    )
}

export default function StoriesSection()
{
    return (
        <QueryClientProvider client={queryClient}>
            <Stories />
        </QueryClientProvider>
    )
}