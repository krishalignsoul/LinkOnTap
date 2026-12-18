"use client";

import CommonHeader from "@/components/common/Header/Header";
import { navigation } from "@/constants/LandingPanel";
import Brand from "./Brand";
import DownloadButton from "./DownloadButton";

export default function Header() {
  return (
    <CommonHeader
      brand={<Brand />}
      navigation={navigation}
      actions={
        <DownloadButton
          label="Download App"
          variant="secondary"
          size="sm"
          className="header-download"
        />
      }
    />
  );
}
