import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { LogOut } from "lucide-react";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-background border-4 border-card m-2 sm:m-4">
      <nav className="border-b border-dashed">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between">
          <span className="text-lg font-bold uppercase tracking-tighter">
            MARKY
          </span>
          <div className="flex items-center gap-6">
            <span className="text-[10px] font-mono text-muted-foreground hidden sm:block uppercase">
              USER: <span className="lowercase">{user.email}</span>
            </span>
            <form action="/auth/signout" method="post">
              <button
                type="submit"
                className="flex items-center gap-2 text-[10px] font-bold text-error border border-error/20 px-3 py-1 hover:bg-error/10 transition-colors uppercase tracking-widest"
              >
                <LogOut className="w-3 h-3" />
                logout
              </button>
            </form>
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {children}
      </main>
    </div>
  );
}
