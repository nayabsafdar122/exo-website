import { ButtonLink } from "@/components/ui/Button";
import { ParticleField } from "@/components/effects/ParticleField";

export default function NotFound() {
  return (
    <section className="relative -mt-[72px] grid min-h-[90vh] place-items-center overflow-hidden pt-[72px]">
      <ParticleField className="opacity-60" />
      <div className="relative text-center">
        <p className="font-display text-[9rem] leading-none font-bold text-transparent [-webkit-text-stroke:2px_#22e1ff] sm:text-[12rem]">404</p>
        <h1 className="mt-4 font-display text-3xl font-bold">Lost in the network.</h1>
        <p className="mt-3 text-mist">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-8 flex justify-center gap-4">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/contact" variant="outline">Contact us</ButtonLink>
        </div>
      </div>
    </section>
  );
}
