import { Sidebar } from "../components/sidebar/sidebar";
import { Outlet } from "react-router";

export function DashboardLayout() {
  return (
    <div>
     <div className="flex min-h-screen flex-col lg:flex-row">

     <Sidebar/>

     <main className="flex-1 bg-black/93 text-white"> 

      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col p-4 lg:p-8">

        <section className="flex-1 rounded-2xl border border-white/10 p-4 shadow-2xl shadow-slate-950-30 sm:p-6 lg:p-8">

        <Outlet/>

        </section>

      </div>

     </main>

     </div>
    </div>
  )
}
