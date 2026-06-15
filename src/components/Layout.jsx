import Sidebar from "./Sidebar";

export default function Layout({children}){

return(

<div className="flex">

<Sidebar/>

<div className="ml-72 p-8 w-full bg-slate-100 min-h-screen">

{children}

</div>

</div>

)

}