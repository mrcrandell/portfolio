declare module "juice/client.js" {
  import type juice from "juice";

  export default function inlineCss(html: string, options?: juice.Options): string;
}
