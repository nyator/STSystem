import { useEffect } from "react"

// Keeps the browser tab title in step with the current route.
function PageTitle({ title }) {
    useEffect(() => {
        document.title = title ? `${title} · STSystem` : "STSystem"
    }, [title])
    return null
}

export default PageTitle
