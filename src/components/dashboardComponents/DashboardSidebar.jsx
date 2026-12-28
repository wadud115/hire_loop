

import { Bell, Briefcase, Envelope, Factory, Gear, House, Magnifier, Person, Persons, PlusShape} from "@gravity-ui/icons";
import {Button, Drawer} from "@heroui/react";
import {LayoutSideContentLeft} from '@gravity-ui/icons';
import Link from "next/link";


import {
 
  Bookmark,
  FileText,
  Wallet,
  
} from "@gravity-ui/icons";
import { map } from "better-auth";
import { getUserSession } from "@/lib/core/session";
import { redirect } from "next/navigation";
import { BuildingComplexPlusIcon, FactoryIcon, SquaresExclude } from "lucide-react";

export async function Dashboard() {


  const user = await getUserSession()
  const recruiterNavLinks = [
    {icon: House, href: '/dashboard/recruiter', label: "Home"},
    {icon: Briefcase, href: "/dashboard/recruiter/jobs", label: "Jobs"},
    {icon: PlusShape, href: "/dashboard/recruiter/jobs/new", label: "Create Job"},
    {icon: Factory, href: '/dashboard/recruiter/company', label: "company Profile"},
    {icon: Envelope,href: '/dashboard/recruiter', label: "Messages"},
    
    
    {icon: Gear,href: '/dashboard/recruiter', label: "Settings"},
  ];


  const seekerNavLinks = [
  {
    icon:  House,
    href: "/dashboard/seeker",
    label: "Dashboard",
  },
  {
    icon: Magnifier,
    href: "/dashboard/seeker/jobs",
    label: "Jobs",
  },
  {
    icon: Bookmark,
    href: "/dashboard/seeker/saved-jobs",
    label: "Saved Jobs",
  },
  {
    icon: FileText,
    href: "/dashboard/seeker/applications",
    label: "Applications",
  },
  {
    icon: Wallet,
    href: "/dashboard/seeker/billing",
    label: "Billing",
  },
  {
    icon: Gear,
    href: "/dashboard/seeker/settings",
    label: "Settings",
  },
];



const adminNavLinks = [
  {
    icon: SquaresExclude,
    href: "/dashboard/admin",
    label: "Dashboard",
  },
  {
    icon: Persons,
    href: "/dashboard/admin/users",
    label: "Users",
  },
  {
    icon: FactoryIcon,
    href: "/dashboard/admin/companies",
    label: "Companies",
  },
  {
    icon: Briefcase,
    href: "/dashboard/admin/jobs",
    label: "Jobs",
  },
  {
    icon: Wallet,
    href: "/dashboard/admin/payments",
    label: "Payments",
  },
  {
    icon: Gear,
    href: "/dashboard/admin/settings",
    label: "Settings",
  },
];

const mapNavLinks = {
  seeker : seekerNavLinks,
  recruiter : recruiterNavLinks,
  admin : adminNavLinks
}

if (!user) {
    redirect("/auth/signin");
}


const navItems = mapNavLinks[user.role || "seeker"]


const navContent = <nav className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <Link
                  href={item.href}
                    key={item.label}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-default"
                    type="button"
                  >
                    <item.icon className="size-5 text-muted" />
                    {item.label}
                  </Link>
                ))}
              </nav>

  return (
  

    <>
    <aside className="hidden lg:block shrink-0 border-r border-default w-64 p-4">
        {navContent}
    </aside>
   
    <Drawer>
      <Button className='lg:hidden' variant="secondary">
        <LayoutSideContentLeft />
        Sidebar
      </Button>
      <Drawer.Backdrop>
        <Drawer.Content placement="left">
          <Drawer.Dialog>
            <Drawer.CloseTrigger />
            <Drawer.Header>
              <Drawer.Heading>Navigation</Drawer.Heading>
            </Drawer.Header>
            <Drawer.Body>
              {navContent}
            </Drawer.Body>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </Drawer>
    </>
  );
}