import { createFileRoute } from '@tanstack/react-router'
import Users from "@components/Users/Index.tsx";

export const Route = createFileRoute('/_sidebar/user/')({
    component: Users,
})

