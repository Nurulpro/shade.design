import { Head } from '@inertiajs/react';
// import { Commercial } from '@/components/landing/commercial';
// import { Drawings } from '@/components/landing/drawings';
import { Hero } from '@/components/landing/hero';
// import { Rooms } from '@/components/landing/rooms';
// import { Contact } from '@/components/landing/site-footer';
import { SiteFooter } from '@/components/landing/site-footer';
import { SiteHeader } from '@/components/landing/site-header';
import { About } from '@/components/landing/studio';
// import {
//     Fees,
//     Moods,
//     Process,
//     Services,
//     Team,
// } from '@/components/landing/studio';

export default function Landing() {
    return (
        <>
            <Head title="Residential and commercial interiors in Dhaka" />
            <div className="landing">
                <SiteHeader />
                <main>
                    <Hero />
                    <About />
                    {/* <Rooms /> */}
                    {/* <Drawings /> */}
                    {/* <Commercial /> */}
                    {/* <Moods /> */}
                    {/* <Services /> */}
                    {/* <Process /> */}
                    {/* <Fees /> */}
                    {/* <Team /> */}
                    {/* <Contact /> */}
                </main>
                <SiteFooter />
            </div>
        </>
    );
}
