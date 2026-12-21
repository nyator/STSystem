import { useState } from "react"

const PALETTE = [
    "bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-200",
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200",
    "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-200",
    "bg-violet-100 text-violet-800 dark:bg-violet-500/20 dark:text-violet-200",
    "bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-200",
]

const initialsOf = (member) => {
    const first = member?.firstName?.trim()?.[0] || member?.email?.[0] || "?"
    const last = member?.lastName?.trim()?.[0] || ""
    return `${first}${last}`.toUpperCase()
}

// Member photo with an initials fallback, so a missing or broken image never shows an empty circle.
function Avatar({ member, className = "h-6 w-6" }) {
    const [failed, setFailed] = useState(false)
    const key = member?.id || member?.email || ""
    const shape = /\brounded-/.test(className) ? "" : "rounded-full"
    const tone = PALETTE[[...key].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % PALETTE.length]

    if (member?.avatar && !failed) {
        return (
            <img
                src={member.avatar}
                alt=""
                loading="lazy"
                onError={() => setFailed(true)}
                className={`${className} ${shape} shrink-0 object-cover`}
            />
        )
    }

    return (
        <span
            aria-hidden="true"
            className={`${className} ${shape} ${tone} inline-flex shrink-0 select-none items-center justify-center text-[10px] font-semibold leading-none`}
        >
            {initialsOf(member)}
        </span>
    )
}

export default Avatar
