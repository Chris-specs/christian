import { cn } from '@/lib/utils'
import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import Link from 'next/link'
import { buttonVariants } from '../ui/button'

export function Projects() {
    return (
        <section>
            <h2 className="mb-4 font-medium">Projects</h2>
            <div className="mb-4">
                <Link
                    href="https://use-sse.christiansan.com"
                    target="_blank"
                    className={cn(
                        buttonVariants({ variant: 'link' }),
                        'mb-2 h-fit px-0 text-base'
                    )}
                >
                    use-sse-events
                    <HugeiconsIcon icon={ArrowUpRight01Icon} />
                </Link>
                <p className="text-muted-foreground">
                    A lightweight, type-safe, and production-ready React hook
                    for Server-Sent Events (SSE)
                </p>
            </div>
            <p className="text-muted-foreground">
                See more on{' '}
                <Link
                    href="https://github.com/chris-specs"
                    target="_blank"
                    className={cn(
                        buttonVariants({ variant: 'link' }),
                        'h-fit px-0 text-base font-normal'
                    )}
                >
                    GitHub
                    <HugeiconsIcon icon={ArrowUpRight01Icon} />
                </Link>
            </p>
        </section>
    )
}
