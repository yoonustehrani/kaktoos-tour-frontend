'use client';

import Link from "next/link";
import { MouseEventHandler, TouchEventHandler, useContext } from "react";
import { ReactNode, useEffect, useRef, useState } from "react";
import { SubMenuContext } from "./navContexts";
import { SetStateAction } from "react";

type Props = {
    title: string;
    children: ReactNode;
    menuItems: MenuItemProps[]
}

// type HProps = {
//     children: ReactNode;
//     active: boolean;
//     handleClick: () => void
//     // key: "country" | "category"
// }

// function SubHeader({active, children, handleClick}: HProps) {
//     return (
//         <li onClick={handleClick} className={`px-2 py-1 rounded-md ${active ? 'bg-white' : 'cursor-pointer'}`}>
//             <span className="flex items-center gap-1">
//                 {children}
//                 {!active && (<i className="fi ml-2 fi-rs-angle-small-left size-5"></i>)}
//             </span>
//         </li>
//     )
// }


export function SubMenuList({name, children}: {name: string; children: ReactNode}) {
    const currenSubMenu = useContext(SubMenuContext)
    
    return (
        <ul className={`w-fit ${currenSubMenu == name ? 'grid' : 'hidden'} grid-cols-2 text-base gap-4 mt-3`}>{children}</ul>
    )
}

type XOR<T, U> =
  | (T & { [K in keyof U]?: never })
  | (U & { [K in keyof T]?: never })

type MenuItemProps = {title: string;} & XOR<{ name: string; iconClass: string; }, { href: string }>;

function MenuItem({title, name, iconClass, href, setSubMenu}: MenuItemProps & {setSubMenu: (value: SetStateAction<string | undefined>) => void})
{
    const currenSubMenu = useContext(SubMenuContext)
    if (href) {
        return (
            <Link href={href} className={`flex gap-3 mt-auto items-center hover:text-gray-900 duration-300 cursor-pointer min-w-52 rounded-md py-1 px-1`}>
                <span className="text-gray-800 text-lg">{title}</span>
                <i className="fi fi-rs-arrow-left size-3 text-xs mr-auto"></i>
            </Link>
        )
    }
    const handle: MouseEventHandler<HTMLLIElement> & TouchEventHandler<HTMLLIElement> = function() {
        setSubMenu(name)
    }
    return (
        <li onTouchEnd={handle} onMouseEnter={handle} className={`flex gap-3 items-center ${currenSubMenu === name ? 'bg-gray-200' : ''} hover:bg-gray-200 duration-300 cursor-pointer min-w-52 rounded-md py-1 px-1`}>
            <i className={`size-5 box-content ${iconClass} p-2 rounded-lg`}></i>
            <span className="text-gray-800 text-lg">{title}</span>
            <i className="fi fi-rs-angle-left size-3 text-xs mr-auto"></i>
        </li>
    )
}


export default function HasSubMenu({ title, children, menuItems }: Props) {
    const [display, setDisplay] = useState(false);
    const [subMenu, setSubMenu] = useState<string|undefined>()
    const anchorRef = useRef<HTMLLIElement>(null); // Ref specifically for the <a> tag
    useEffect(() => {
        const handleClickOutside: (this: Document, ev: MouseEvent) => void = (event) => {
            // Close if click is outside the anchor tag
            if (anchorRef.current && !anchorRef.current.contains(event.target as Node)) {
                setDisplay(false);
                setSubMenu(undefined);
            }
        }

        // Only listen if dropdown is open
        if (display) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [display]);

    return (
        <li className="relative" ref={anchorRef}>
            <a onClick={(e) => {
                e.preventDefault()
                setDisplay(x => !x)
            }} className="flex items-center gap-1" href="#outbound">
                <span>{title}</span>
                <i className={`fi size-5 ${display ? 'fi-rs-angle-small-up' : 'fi-rs-angle-small-down'}`}></i>
            </a>
            {display && (
                <div className="fixed top-0 right-0 h-full bg-antiFlashWhite w-4/5 md:absolute md:top-auto md:right-auto z-50 md:h-fit md:w-max rounded-lg shadow-lg p-3 md:mt-2">
                    {/*   flex gap-2  */}
                    <div className="md:flex gap-3 w-full h-full md:w-fit md:h-fit">
                        <div className="w-full md:w-max min-w-48 rounded-lg min-h-full p-3 flex flex-col justify-center gap-4">
                            <p className="text-sm font-semibold text-gray-700">{title}</p>
                            <ul className="flex flex-col gap-2 min-w-full w-max text-xl md:grow" onClick={(e) => {
                                if (e.currentTarget === e.target) {
                                    setSubMenu(undefined);
                                }
                            }}>
                                {menuItems.map((itemProps, i) => <MenuItem key={i} setSubMenu={setSubMenu} {...itemProps}/>)}
                            </ul>
                        </div>
                        {subMenu && (
                            <div className="fixed top-0 right-0 flex flex-col justify-center md:justify-start md:relative z-[101] w-4/5 md:w-max md:min-w-48 bg-stone-50 rounded-lg shadow-lg min-h-full md:min-h-96 p-3">
                                <p className="text-sm font-semibold text-gray-700">{menuItems.filter(x => x?.name == subMenu).at(0)?.title}</p>
                                <SubMenuContext value={subMenu}>
                                    {children}
                                </SubMenuContext>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </li>
    )
}