// Fictional 3D-style illustrated avatars. Never based on real children's photos.
import a1 from "@/assets/avatars/avatar-1.jpg";
import a2 from "@/assets/avatars/avatar-2.jpg";
import a3 from "@/assets/avatars/avatar-3.jpg";
import a4 from "@/assets/avatars/avatar-4.jpg";

const avatars = [a1, a2, a3, a4];

export function avatarFor(index: number) {
  return avatars[index % avatars.length];
}
