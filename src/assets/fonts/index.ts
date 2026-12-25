import type { DetailedHTMLProps, LinkHTMLAttributes } from "react";

import interTightBold from "../fonts/InterTight-Bold.woff2?url";
import interTightMedium from "../fonts/InterTight-Medium.woff2?url";
import interTightRegular from "../fonts/InterTight-Regular.woff2?url";
import interTightSemiBold from "../fonts/InterTight-SemiBold.woff2?url";

import manropeBold from "../fonts/Manrope-Bold.woff2?url";
import manropeMedium from "../fonts/Manrope-Medium.woff2?url";
import manropeRegular from "../fonts/Manrope-Regular.woff2?url";
import manropeSemiBold from "../fonts/Manrope-SemiBold.woff2?url";

type SiteFonts = DetailedHTMLProps<LinkHTMLAttributes<HTMLLinkElement>, HTMLLinkElement>[];

const siteFonts: SiteFonts = [
  {
    rel: "preload",
    href: interTightRegular,
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  },
  {
    rel: "preload",
    href: interTightMedium,
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  },
  {
    href: interTightSemiBold,
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  },
  {
    href: interTightBold,
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  },

  {
    rel: "preload",
    href: manropeRegular,
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  },
  {
    href: manropeMedium,
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  },
  {
    rel: "preload",
    href: manropeSemiBold,
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  },
  {
    href: manropeBold,
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  },
];

export default siteFonts;
