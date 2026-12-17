import { permanentRedirect } from "next/navigation";

/** The setup guide is unpublished while the pool is closing. */
export default function StartPage() {
  permanentRedirect("/");
}
