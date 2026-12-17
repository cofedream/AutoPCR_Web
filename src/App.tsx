import { RouterProvider, createRouter } from '@tanstack/react-router'

import { URL_PREFIX } from './config'
import { routeTree } from './routeTree.gen'

// Set up a Router instance
const router = createRouter({
    routeTree,
    basepath: URL_PREFIX || '/',
    defaultPreload: 'intent',
    context: {
    },
})

// Register things for typesafety
declare module '@tanstack/react-router' {
    interface Register {
        router: typeof router
    }
}

function InnerApp() {
    return <RouterProvider router={router} context={{}} />
}

function App() {
    return (
        <InnerApp />
    )
}

export default App
