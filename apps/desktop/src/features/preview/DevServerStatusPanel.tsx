import PanelShell from '../../components/PanelShell';

function DevServerStatusPanel(): JSX.Element {
  return (
    <PanelShell
      title="Dev Server Status"
      description="Surface running process info, detected ports, and quick actions."
      footer="Upcoming: Task 43 (controller), Task 46 (log console)."
    >
      <ul className="space-y-2 text-sm text-neutral-300">
        <li>• Process: not running</li>
        <li>• Port: auto-detect pending</li>
        <li>• Logs will stream here once the controller is wired.</li>
      </ul>
    </PanelShell>
  );
}

export default DevServerStatusPanel;
