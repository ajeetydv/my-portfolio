"use client";

import DOMPurify from "isomorphic-dompurify";

export default function BlogContent({ html }: { html: string }) {
  const cleanHTML = DOMPurify.sanitize(html);

  return (
    <div dangerouslySetInnerHTML={{ __html: cleanHTML }} />
  );
}