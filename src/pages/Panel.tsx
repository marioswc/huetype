import PanelOptions from "#/features/panel/components/PanelOptions.tsx";
import PanelPreview from "#/features/panel/components/PanelPreview.tsx";

function PanelPage() {
  return (
    <div className="flex-1 grid grid-cols-1 lg:grid-cols-[320px_1fr]">
      <PanelOptions />
      <PanelPreview />
    </div>
  );
}
export default PanelPage;
