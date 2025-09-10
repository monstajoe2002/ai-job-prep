"use client";

import {
  BrainCircuit,
  User,
  LogOut,
  SpeechIcon,
  BookOpenIcon,
  FileSlidersIcon,
} from "lucide-react";
import { SignOutButton, UserButton } from "@clerk/nextjs";
import ThemeToggle from "@/components/ThemeToggle";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useClerk } from "@clerk/nextjs";
import Link from "next/link";
import { UserAvatar } from "@/features/users/components/UserAvatar";
import { useParams, usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "Interviews", href: "interviews", Icon: SpeechIcon },
  { name: "Questions", href: "questions", Icon: BookOpenIcon },
  { name: "Resumes", href: "resume", Icon: FileSlidersIcon },
];

export function Navbar({ user }: { user: { name: string; imageUrl: string } }) {
  const { openUserProfile } = useClerk();
  const { jobInfoId } = useParams();
  const pathname = usePathname();

  return (
    <header className="h-header border-b">
      <nav className="container flex h-full items-center justify-between">
        <Link href="/app" className="flex items-center gap-2">
          <BrainCircuit className="size-8 text-primary" />
          <span className="text-lg font-semibold">Landr</span>
        </Link>

        <div className="flex items-center gap-4">
          {typeof jobInfoId === "string" &&
            navLinks.map(({ name, href, Icon }) => {
              const hrefPath = `/app/job-infos/${jobInfoId}/${href}`;
              return (
                <Button
                  key={name}
                  variant={pathname === hrefPath ? "secondary" : "ghost"}
                  asChild
                  className="cursor-pointer max-sm:hidden"
                >
                  <Link href={hrefPath}>
                    <Icon />
                    {name}
                  </Link>
                </Button>
              );
            })}

          <ThemeToggle />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <UserAvatar user={user} />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuGroup>
                <DropdownMenuItem
                  onClick={() => openUserProfile()}
                  className="gap-2"
                >
                  <User className="mr-2" />
                  Profile
                </DropdownMenuItem>
                <SignOutButton>
                  <DropdownMenuItem>
                    <LogOut className="mr-2" />
                    Log out
                  </DropdownMenuItem>
                </SignOutButton>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </nav>
    </header>
  );
}
