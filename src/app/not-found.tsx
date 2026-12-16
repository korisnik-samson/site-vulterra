import { Eyebrow, PillButton } from '@/components/ui/PillButton'

export default function NotFound() {
    return (
        <div className="shell page">
            <Eyebrow>404</Eyebrow>

            <h1 className="page__h1">Nothing here.</h1>
            <p className="page__lead">The page you were looking for doesn&apos;t exist or has moved.</p>

            <div className="mt-10">
                <PillButton href="/" variant="dark" arrow="right">
                    Back home
                </PillButton>
            </div>
        </div>
    )
}