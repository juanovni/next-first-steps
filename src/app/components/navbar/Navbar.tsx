import Link from "next/link"
import { HomeIcon } from "@primer/octicons-react"
import { ActiveLink } from "@/app/components";

const navItems = [
    { path: '/about', title: 'About' },
    { path: '/pricing', title: 'Pricing' },
    { path: '/contact', title: 'Contact' }
];

export const Navbar = () => {
    return (
        <nav className="flex bg-blue-800 bg-opacity-30 p-2 m-2 rounded">

            <Link href='/' className="flex items-center">
                <HomeIcon className="mr-2" />
                <span>Home</span>
            </Link>

            <div className="flex flex-1"></div>
            {/*  <a className="mr-2" href="/about">About</a>
            <a className="mr-2" href="/pricing">Pricing</a>
            <a className="mr-2" href="/contact">Contact</a> */}
            {navItems.map(nav => (
                <ActiveLink key={nav.path} {...nav} />
            ))}
        </nav>
    )
}
