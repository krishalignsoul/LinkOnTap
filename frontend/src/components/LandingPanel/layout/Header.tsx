"use client";

import CommonHeader from "@/components/common/Header/Header";
import { headerCtaConfig, navigationConfig } from "@/config/landingpanel/navigation.config";
import Brand from "./Brand";
import DownloadButton from "./DownloadButton";

export default function Header() {
  return (
    <CommonHeader
      brand={<Brand />}
      navigation={navigationConfig}
      actions={
        <DownloadButton
          {...headerCtaConfig}
          className="header-download"
        />
      }
    />
  );
}
