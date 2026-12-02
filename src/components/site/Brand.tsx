import { profile } from "@/data/profile";

// The name with its mark: five ticks, like a short stretch of ruler.
export default function Brand() {
  return (
    <span className="brand">
      <span className="brand-mark" aria-hidden>
        <i />
        <i />
        <i />
        <i />
        <i />
      </span>
      {profile.name}
    </span>
  );
}
