import { Contact } from '@/components/sections/contact'
import { Hero } from '@/components/sections/hero'
import { Projects } from '@/components/sections/projects'

export default function Home() {
    return (
        <main className="mx-auto flex min-h-screen w-full max-w-[650px] flex-col justify-center gap-12 p-4">
            <Hero />
            <Projects />
            <Contact />
        </main>
    )
}
