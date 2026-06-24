import { Avatar, AvatarFallback, AvatarImage } from "./avatar";
import { Badge } from "./badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "./dropdown-menu";
import { cn } from "../../lib/utils";
import { Icon } from "@iconify/react";

const MENU_ITEMS = {
  profile: [
    { icon: "solar:user-circle-line-duotone", label: "Mi Perfil", action: "profile" },
    { icon: "solar:history-line-duotone", label: "Historial", action: "history" },
    { icon: "solar:settings-line-duotone", label: "Configuración", action: "settings" },
    { icon: "solar:bell-line-duotone", label: "Notificaciones", action: "notifications" }
  ],
  support: [
    { 
      icon: "solar:question-circle-line-duotone", 
      label: "Ayuda y Soporte", 
      action: "support"
    },
    { 
      icon: "solar:letter-unread-line-duotone", 
      label: "¿Qué hay de nuevo?", 
      action: "whats-new"
    }
  ],
  account: [
    { icon: "solar:logout-2-bold-duotone", label: "Cerrar sesión", action: "logout" }
  ]
};

export const UserDropdown = ({ 
  user = {
    name: "Usuario Eco",
    username: "@eco",
    avatar: "",
    initials: "UE",
    status: "activo"
  },
  onAction = () => {},
}: any) => {
  const renderMenuItem = (item: any, index: number) => (
    <DropdownMenuItem 
      key={index}
      className={cn(item.badge || item.showAvatar || item.rightIcon ? "justify-between" : "", "p-2 rounded-lg cursor-pointer hover:bg-gray-50")}
      onClick={() => onAction(item.action)}
    >
      <span className="flex items-center gap-2 font-medium text-gray-700">
        <Icon
          icon={item.icon}
          className={`size-5 ${item.iconClass || "text-gray-500"}`}
        />
        {item.label}
      </span>
      {item.badge && (
        <Badge className={item.badge.className}>
          {item.badge.text}
        </Badge>
      )}
      {item.rightIcon && (
        <Icon
          icon={item.rightIcon}
          className="size-4 text-gray-500"
        />
      )}
      {item.showAvatar && (
        <Avatar className="cursor-pointer size-6 shadow border border-white">
          <AvatarImage src={user.avatar} alt={user.name} />
          <AvatarFallback>{user.initials}</AvatarFallback>
        </Avatar>
      )}
    </DropdownMenuItem>
  );

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Avatar className="cursor-pointer h-10 w-10 border-2 border-[#00513b]/20 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#00513b] focus:ring-offset-2">
          <AvatarImage src={user.avatar} alt={user.name} />
          <AvatarFallback className="bg-[#00513b]/10 text-[#00513b] font-bold">{user.initials}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="no-scrollbar w-[260px] rounded-2xl bg-white p-2 shadow-xl border border-gray-100 mt-2 z-50 overflow-hidden" align="end">
        <div className="flex items-center p-2 mb-2 bg-gray-50/50 rounded-xl">
          <div className="flex-1 flex items-center gap-3">
            <Avatar className="cursor-pointer size-10 border-2 border-white shadow-sm">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback className="bg-[#00513b]/10 text-[#00513b] font-bold">{user.initials}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-bold text-sm text-gray-800">{user.name}</h3>
              <p className="text-[#00513b] font-semibold text-xs">{user.username}</p>
            </div>
          </div>
        </div>

        <DropdownMenuGroup>
          {MENU_ITEMS.profile.map(renderMenuItem)}
        </DropdownMenuGroup>

        <DropdownMenuSeparator className="bg-gray-100 my-1" />
        <DropdownMenuGroup>
          {MENU_ITEMS.support.map(renderMenuItem)}
        </DropdownMenuGroup>

        <DropdownMenuSeparator className="bg-gray-100 my-1" />
        <DropdownMenuGroup>
          {MENU_ITEMS.account.map((item, index) => (
            <DropdownMenuItem 
              key={index}
              className="p-2 rounded-lg cursor-pointer hover:bg-red-50 text-red-600 transition-colors"
              onClick={() => onAction(item.action)}
            >
              <span className="flex items-center gap-2 font-bold">
                <Icon icon={item.icon} className="size-5" />
                {item.label}
              </span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserDropdown;
