import { Link, useLocation } from "react-router-dom";
import { UtensilsCrossed, LayoutDashboard, LogOut, Menu, Globe } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";

const links = [
    { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
    // { name: "Menu View", href: "/menu", icon: UtensilsCrossed },
];

const SidebarContent = ({ onClose }: { onClose?: () => void }) => {
    const { logout } = useAuth();
    const location = useLocation();

    return (
        <div className="flex h-full flex-col">
            <div className="mb-10 flex items-center gap-3 px-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
                    <UtensilsCrossed className="h-6 w-6" />
                </div>
                <span className="font-display text-2xl font-bold tracking-tight text-foreground">SweetSpoon</span>
            </div>

            <nav className="flex-1 space-y-2">
                {links.map((link) => (
                    <Link
                        key={link.name}
                        to={link.href}
                        onClick={onClose}
                        className={cn(
                            "group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200",
                            location.pathname === link.href
                                ? "bg-primary text-primary-foreground shadow-md shadow-primary/10"
                                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                        )}
                    >
                        <link.icon className={cn(
                            "h-5 w-5 transition-transform duration-200 group-hover:scale-110",
                            location.pathname === link.href ? "text-primary-foreground" : "text-muted-foreground"
                        )} />
                        {link.name}
                    </Link>
                ))}
            </nav>

            <div className="mt-auto border-t pt-6 space-y-2">
                <Button
                    variant="ghost"
                    className="w-full justify-start gap-3 rounded-xl px-4 py-6 text-destructive hover:bg-destructive/5 hover:text-destructive"
                    onClick={logout}
                >
                    <LogOut className="h-5 w-5" />
                    <span className="font-semibold">Logout</span>
                </Button>

                <Link to="/" onClick={onClose}>
                    <Button
                        variant="ghost"
                        className="w-full justify-start gap-3 rounded-xl px-4 py-6 text-muted-foreground hover:bg-accent hover:text-foreground"
                    >
                        <Globe className="h-5 w-5" />
                        <span className="font-semibold">Back to Website</span>
                    </Button>
                </Link>
            </div>
        </div>
    );
};

const AdminSidebar = () => {
    const [open, setOpen] = useState(false);

    return (
        <>
            {/* Desktop Sidebar */}
            <aside className="hidden sticky top-0 self-start h-screen w-72 flex-col border-r bg-card/50 backdrop-blur-xl p-6 lg:flex">
                <SidebarContent />
            </aside>

            {/* Mobile Sidebar Trigger */}
            <div className="fixed top-4 left-4 z-40 lg:hidden">
                <Sheet open={open} onOpenChange={setOpen}>
                    <SheetTrigger asChild>
                        <Button variant="outline" size="icon" className="h-10 w-10 rounded-xl bg-background/80 backdrop-blur-md border-border/40 shadow-sm">
                            <Menu className="h-6 w-6" />
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-[300px] p-6 pt-12">
                        <SidebarContent onClose={() => setOpen(false)} />
                    </SheetContent>
                </Sheet>
            </div>
        </>
    );
};

export default AdminSidebar;
