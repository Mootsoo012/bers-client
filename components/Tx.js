"use client";

import { useLanguage } from "@/components/LanguageProvider";

export default function Tx({ id, values, as: Tag = "span", className, ...rest }) {
  const { t } = useLanguage();
  const text = t(id, values);
  if (!Tag) return text;
  return (
    <Tag className={className} {...rest}>
      {text}
    </Tag>
  );
}
