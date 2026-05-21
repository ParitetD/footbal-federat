import { createLocalizedPathnamesNavigation } from 'next-intl/navigation';
import { createNavigation } from "next-intl/navigation";
import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["ky", "ru", "en"],
  defaultLocale: "ru",
  pathnames: {
    "/": "/",
    "/federation": "/federation",
    "/federation/leadership": "/federation/leadership",
    "/federation/structure": "/federation/structure",
    "/federation/departments": "/federation/departments",
    "/federation/history": "/federation/history",
    "/federation/documents": "/federation/documents",
    "/federation/regulations": "/federation/regulations",
    "/federation/partners": "/federation/partners",
    "/federation/vacancies": "/federation/vacancies",
    "/federation/faq": "/federation/faq",
    "/national-teams/men": "/national-teams/men",
    "/national-teams/women": "/national-teams/women",
    "/national-teams/youth": "/national-teams/youth",
    "/national-teams/futsal": "/national-teams/futsal",
    "/national-teams/beach": "/national-teams/beach",
    "/tournaments/championships": "/tournaments/championships",
    "/tournaments/calendar": "/tournaments/calendar",
    "/tournaments/results": "/tournaments/results",
    "/tournaments/tables": "/tournaments/tables",
    "/tournaments/stats": "/tournaments/stats",
    "/development/academies": "/development/academies",
    "/development/referees": "/development/referees",
    "/development/coaches": "/development/coaches",
    "/development/licensing": "/development/licensing",
    "/media/news": "/media/news",
    "/media/photo": "/media/photo",
    "/media/video": "/media/video",
    "/media/press": "/media/press",
    "/registrations/player": "/registrations/player",
    "/registrations/coach": "/registrations/coach",
    "/registrations/referee": "/registrations/referee",
    "/registrations/academy": "/registrations/academy",
    "/contacts": "/contacts",
  },
  localePrefix: "always",
});

export const { Link, redirect, usePathname, useRouter } = createNavigation(routing);