import { FrameMarks } from "@/components/ui/frame-marks";

export default function PageContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative mx-auto max-w-4xl">
      <div className="relative divide-y divide-dashed divide-border border border-border border-dashed">
        {/* The frame's last line, above the footer. Its top is open. */}
        <FrameMarks edges={["bottom"]} />
        {children}
      </div>
    </div>
  );
}
