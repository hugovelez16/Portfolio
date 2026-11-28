import { Providers } from "../providers";
import { LanguageToggle } from "@/components/ui/language-toggle";

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <Providers>
            {children}
            <LanguageToggle />
        </Providers>
    );
}
