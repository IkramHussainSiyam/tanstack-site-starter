import type { DetailedHTMLProps, LinkHTMLAttributes } from "react";

import interTightBold from "../fonts/InterTight-Bold.ttf?url";
import interTightMedium from "../fonts/InterTight-Medium.ttf?url";
import interTightRegular from "../fonts/InterTight-Regular.ttf?url";
import interTightSemiBold from "../fonts/InterTight-SemiBold.ttf?url";

import manropeBold from "../fonts/Manrope-Bold.ttf?url";
import manropeMedium from "../fonts/Manrope-Medium.ttf?url";
import manropeRegular from "../fonts/Manrope-Regular.ttf?url";
import manropeSemiBold from "../fonts/Manrope-SemiBold.ttf?url";

type SiteFonts = DetailedHTMLProps<LinkHTMLAttributes<HTMLLinkElement>, HTMLLinkElement>[];

const siteFonts: SiteFonts = [
  {
    rel: "preload",
    href: interTightRegular,
    as: "font",
    type: "font/ttf",
    crossOrigin: "anonymous",
  },
  {
    rel: "preload",
    href: interTightMedium,
    as: "font",
    type: "font/ttf",
    crossOrigin: "anonymous",
  },
  {
    rel: "preload",
    href: interTightSemiBold,
    as: "font",
    type: "font/ttf",
    crossOrigin: "anonymous",
  },
  {
    rel: "preload",
    href: interTightBold,
    as: "font",
    type: "font/ttf",
    crossOrigin: "anonymous",
  },

  {
    rel: "preload",
    href: manropeRegular,
    as: "font",
    type: "font/ttf",
    crossOrigin: "anonymous",
  },
  {
    rel: "preload",
    href: manropeMedium,
    as: "font",
    type: "font/ttf",
    crossOrigin: "anonymous",
  },
  {
    rel: "preload",
    href: manropeSemiBold,
    as: "font",
    type: "font/ttf",
    crossOrigin: "anonymous",
  },
  {
    rel: "preload",
    href: manropeBold,
    as: "font",
    type: "font/ttf",
    crossOrigin: "anonymous",
  },
];

export default siteFonts;
