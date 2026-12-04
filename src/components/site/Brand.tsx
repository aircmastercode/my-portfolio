import { profile } from "@/data/profile";

// The name as it is set in the nav and the footer.
export default function Brand() {
  return <span className="brand">{profile.name}</span>;
}
