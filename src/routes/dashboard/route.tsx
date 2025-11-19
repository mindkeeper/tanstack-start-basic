import { Card, CardContent } from '@/components/ui/card'
import { createFileRoute, Link, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard')({
  component: DashboardLayout,
})

function DashboardLayout() {
  return (
    <div className="w-full flex flex-col ">
      <aside className="bg-gray-100"   >
        <h2>Dashboard Menu</h2>
        <ul>
          <li><Link to="/dashboard">Overview</Link></li>
          <li><Link to="/dashboard/profile">Profile</Link></li>
          <li><Link to="/dashboard/settings">Settings</Link></li>
        </ul>
      </aside>
      <main>
        <div className='h-auto flex items-center justify-center'>
            <Card>
                <CardContent>
                    <Outlet /> {/* Child routes render here */}
                </CardContent>
            </Card>
        </div>
      </main>
    </div>
  )
}
