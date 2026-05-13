import { cn } from '@/lib/utils'
import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import Link from 'next/link'
import { buttonVariants } from '../ui/button'

export function Contact() {
    return (
        <section>
            <h2 className="mb-4 font-medium">Contact</h2>
            <div className="flex flex-wrap items-center gap-2">
                <Link
                    href="mailto:hi@christiansan.com"
                    className={cn(
                        buttonVariants({ variant: 'secondary', size: 'sm' }),
                        'font-normal'
                    )}
                >
                    hi@christiansan.com
                    <HugeiconsIcon icon={ArrowUpRight01Icon} />
                </Link>
                <Link
                    href="https://x.com/chris_specs"
                    target="_blank"
                    className={cn(
                        buttonVariants({ variant: 'secondary', size: 'sm' }),
                        'font-normal'
                    )}
                >
                    X
                    <HugeiconsIcon icon={ArrowUpRight01Icon} />
                </Link>
                <Link
                    href="https://www.linkedin.com/in/christian-sanchez-molina"
                    target="_blank"
                    className={cn(
                        buttonVariants({ variant: 'secondary', size: 'sm' }),
                        'font-normal'
                    )}
                >
                    LinkedIn
                    <HugeiconsIcon icon={ArrowUpRight01Icon} />
                </Link>
            </div>
        </section>
    )
}
