"use client";
import AdminPageShell from "../_components/AdminPageShell";
import CalendarManager from "./_CalendarManager";
export default function Page() {
  return <AdminPageShell title="Calendar" sub="Block or configure booking dates"><CalendarManager /></AdminPageShell>;
}
