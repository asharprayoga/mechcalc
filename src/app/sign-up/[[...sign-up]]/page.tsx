import { SignUp } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import Hero from "@/components/Hero";

export default function Page() {
    return (
        <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-dark-950">
            {/* Blurred Background Layer - using Hero component */}
            <div className="absolute inset-0 z-0 pointer-events-none filter blur-md opacity-40 select-none">
                <Hero />
            </div>

            {/* Auth Card */}
            <div className="relative z-10 p-4">
                <SignUp
                    appearance={{
                        baseTheme: dark,
                        elements: {
                            card: "bg-dark-900/80 backdrop-blur-md border border-white/10 shadow-2xl",
                            headerTitle: "text-white",
                            headerSubtitle: "text-white/60",
                            socialButtonsBlockButton: "bg-white/5 border-white/10 hover:bg-white/10 text-white",
                            formFieldLabel: "text-white/70",
                            formFieldInput: "bg-black/20 border-white/10 text-white placeholder-white/30",
                            footerActionLink: "text-primary-400 hover:text-primary-300",
                            formButtonPrimary: "bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400 text-white border-0"
                        }
                    }}
                />
            </div>
        </div>
    );
}
