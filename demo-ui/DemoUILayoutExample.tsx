import { Sidebar } from 'isperience-ui-components';
import { ArchiMateView } from '../../src/components/ArchiMateView/ArchiMateView';

export default function DemoUILayoutExample() {
  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      <Sidebar />
      <div style={{ flex: 1, overflow: 'auto' }}>
        <ArchiMateView />
      </div>
    </div>
  );
}
