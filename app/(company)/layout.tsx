import PageContainer from "@/components/page-container";

export default function CompanyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // One child, so the frame draws no divider lines between page sections.
  return (
    <PageContainer>
      <div>{children}</div>
    </PageContainer>
  );
}
