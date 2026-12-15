import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  cn,
  defaultProfileImage,
  getDisplayName,
  getInitials,
} from "@/lib/utils";
import { SidebarUser } from ".";

interface UserAvatarProps {
  user: SidebarUser;
  className?: string;
}

export function UserAvatar({ user, className }: UserAvatarProps) {
  const name = getDisplayName(user);
  const initials = getInitials(name);

  return (
    <Avatar className={cn("size-12", className)}>
      <AvatarImage
        src={
          user.image ? user.image : defaultProfileImage({ email: user.email })
        }
        alt={`${name}'s profile image`}
      />
      {!user.image && (
        <div className="absolute top-0 left-0 z-10 flex size-full items-center justify-center rounded-full bg-background/5 font-bold text-background">
          {initials}
        </div>
      )}
      <AvatarFallback className="bg-primary-foreground/15 text-sm font-medium text-primary-foreground">
        {initials}
      </AvatarFallback>
    </Avatar>
  );
}
