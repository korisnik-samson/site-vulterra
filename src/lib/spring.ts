interface Options {
    tension?: number
    friction?: number
    onUpdate: (value: number) => void
    onRest?: () => void
}

export function spring({ tension = 170, friction = 26, onUpdate, onRest }: Options) {
    let x = 0
    let v = 0

    const dt = 1 / 60
    let id = 0

    const step = () => {
        const a = tension * (1 - x) - friction * v

        v += a * dt
        x += v * dt

        if (Math.abs(1 - x) < 0.001 && Math.abs(v) < 0.001) {
            onUpdate(1)
            onRest?.()
            return
        }

        onUpdate(x)
        id = requestAnimationFrame(step)
    }

    id = requestAnimationFrame(step)

    return () => cancelAnimationFrame(id)
}