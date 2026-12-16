declare module "app_one/RemoteApp" {
  import type { ComponentType } from "react";
  const RemoteApp: ComponentType;
  export default RemoteApp;
}
declare module "app_two/RemoteApp" {
  import type { ComponentType } from "react";
  const RemoteApp: ComponentType;
  export default RemoteApp;
}
declare module "app_one/nav" {
  import type { ReactNode } from "react";
  export const navItems: { title: string; path: string; icon?: ReactNode }[];
  export const appMeta: { id: string; label: string };
}
declare module "app_two/nav" {
  import type { ReactNode } from "react";
  export const navItems: { title: string; path: string; icon?: ReactNode }[];
  export const appMeta: { id: string; label: string };
}
