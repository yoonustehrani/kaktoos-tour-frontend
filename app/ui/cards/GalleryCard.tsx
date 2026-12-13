import { getStorageUrl } from "@/app/lib/storage";
import { DBMedia } from "@/app/utils/types";
import Image from "next/image";

const baseClassNames = "w-32 lg:w-52 aspect-[3/4] rounded-3xl border-[5px] border-white shadow-collage overflow-hidden transform bg-gray-100 transition-transform duration-300 hover:scale-105 hover:z-30 flex justify-center items-center";
const classArray = [
    "-rotate-12 translate-x-10 translate-y-2 z-10",
    "rotate-6 translate-x-4 z-[11]",
    "rotate-[30deg] -translate-x-8 translate-y-12 z-10",
]


export default function GalleryCard({media, index}: {media: DBMedia, index: number})
{
    return (
         <div className={`${baseClassNames} ${classArray[index]}`}>
            <Image
                alt={media.alt || ''}
                src={getStorageUrl(media.file.path)}
                className="w-full h-full object-cover"
                height={400}
                width={300}
            />
         </div>
    )
}
