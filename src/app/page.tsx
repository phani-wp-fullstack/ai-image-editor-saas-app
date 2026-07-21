import { env } from "~/env";

export default function HomePage() {
  return <div className="text-yellow-500"> {env.BETTER_AUTH_URL} </div>;
}
