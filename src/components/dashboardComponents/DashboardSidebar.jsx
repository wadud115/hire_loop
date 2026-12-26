

import { Bell, Briefcase, Envelope, Factory, Gear, House, Magnifier, Person, PlusShape} from "@gravity-ui/icons";
import {Button, Drawer} from "@heroui/react";
import {LayoutSideContentLeft} from '@gravity-ui/icons';
import Link from "next/link";

export function Dashboard() {
  const navItems = [
    {icon: House, href: '/dashboard/recruiter', label: "Home"},
    {icon: Briefcase, href: "/dashboard/recruiter/jobs", label: "Jobs"},
    {icon: PlusShape, href: "/dashboard/recruiter/jobs/new", label: "Create Job"},
    {icon: Factory, href: '/dashboard/recruiter/company', label: "company Profile"},
    {icon: Envelope,href: '/dashboard/recruiter', label: "Messages"},
    
    
    {icon: Gear,href: '/dashboard/recruiter', label: "Settings"},
  ];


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