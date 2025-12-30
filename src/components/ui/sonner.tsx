import { useTheme } from "@/components/theme-provider";
import { Toaster as SonnerToaster, ToasterProps } from "sonner";

export function Toaster({ ...props }: ToasterProps) {
  const { theme = "system" } = useTheme();

  return (
    <SonnerToaster
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      {...props}
    />
  );
}