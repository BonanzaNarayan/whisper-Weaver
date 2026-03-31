import Link from "next/link";
import AuthForm from "@/components/auth-form";
import BackgroundParticles from "@/components/background-particles";

export default function LoginPage() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center p-4">
      <BackgroundParticles />
      <div className="absolute top-4 left-4">
        <Link href="/" className="font-headline text-2xl font-bold text-glow">
          Whisper Weaver
        </Link>
      </div>
      <AuthForm />
    </div>
  );
}
