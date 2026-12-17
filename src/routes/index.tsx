import { createFileRoute, redirect } from '@tanstack/react-router'
import { Route as AccountRoute } from '@routes/_sidebar/account/index'

// 打开站点根路径时自动带到账号主页（实际前缀由 router basepath 提供）；
// 未登录时账号主页的请求会 401，全局拦截器会自动送去登录页。
export const Route = createFileRoute('/')({
    beforeLoad: () => {
        throw redirect({ to: AccountRoute.to })
    },
})
