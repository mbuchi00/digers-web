import Image from "next/image";

type LogoProps = {
  className?: string;
  size?: number;
  priority?: boolean;
};

export function Logo({ className = "", size = 88, priority = false }: LogoProps) {
  return (
    <div className={className}>
      <Image
        src="/brand/logo-circle.png"
        alt="Digers Smash Burger"
        width={1206}
        height={1062}
        priority={priority}
        className="object-contain"
        style={{ width: size, height: "auto" }}
      />
    </div>
  );
}
