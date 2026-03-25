import {
  LayoutDashboard,
  // GraduationCap,
  // FileText,
  // ClipboardList,
  // Users,
  // Settings,
  // User,
  // Wrench,
  LayoutGrid,
  Workflow,
} from "lucide-react";

export const SidebarMenus = {
  MAIN: [
    {
      label: "Dashboard",
      href: "/",
      icon: LayoutDashboard,
    },
    // {
    //   label: "Profile",
    //   href: "/profile",
    //   icon: User,
    // },
  ],

  // STUDENT: [
  //   {
  //     label: "Admissions",
  //     icon: GraduationCap,
  //     children: [
  //       {
  //         label: "New Admission",
  //         href: "/admissions/new",
  //         icon: FileText,
  //       },
  //       {
  //         label: "My Applications",
  //         href: "/admissions/list",
  //         icon: ClipboardList,
  //       },
  //     ],
  //   },
  //   {
  //     label: "Examinations",
  //     icon: FileText,
  //     children: [
  //       {
  //         label: "Exam Form",
  //         href: "/exams/form",
  //         icon: ClipboardList,
  //       },
  //       {
  //         label: "Results",
  //         href: "/exams/results",
  //         icon: FileText,
  //       },
  //     ],
  //   },
  // ],

  ADMIN: [
    {
      label: "Service",
      href: "/admin/services",
      icon: LayoutGrid,
    },
    {
      label: "Workflow Templates",
      href: "/admin/workflow-templates",
      icon: Workflow,
    },
  ],
};
