// Starlight exports the props separately from its .astro source. Use them for standalone TypeScript checks.
declare module "@astrojs/starlight/components/StarlightPage.astro" {
  import type { StarlightPageProps } from "@astrojs/starlight/props";
  import type { JSX } from "astro/jsx-runtime";

  export default function StarlightPage(props: StarlightPageProps & { readonly children?: JSX.Children }): JSX.Element;
}
