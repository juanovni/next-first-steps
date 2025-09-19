"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";

interface Props {
    path: string;
    title: string
}

export const ActiveLink = ({ path, title }: Props) => {
    const pathName = usePathname();

    return (
        <Link
            className={`hover:bg-blue-500 text-white font-bold py-2 px-4 rounded ${(pathName === path) && "bg-blue-500"} `}
            href={path}
        >
            {title}
        </Link>
    )
}
