import { FrameMarks } from "@/components/ui/frame-marks";

export default function PageContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative mx-auto max-w-4xl">
      <div className="relative divide-y divide-dashed divide-border border-border border-x border-t border-dashed">
        {/* The footer's top line closes the frame, so the frame draws no
            bottom line of its own: one line, with the last pair of marks. */}
        <FrameMarks edges={["bottom"]} />
        {children}
      </div>
    </div>
  );
}
