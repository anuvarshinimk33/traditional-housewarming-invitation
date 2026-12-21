import { useState } from 'react';
import { InvitationFolio } from './components/InvitationFolio';

export default function App() {
  const [isFolioOpen, setIsFolioOpen] = useState<boolean>(false);

  return (
    <main className="min-h-[100dvh] w-full overflow-x-clip bg-[#feeef1] text-[#351b25]">
      <InvitationFolio isOpen={isFolioOpen} onToggleOpen={setIsFolioOpen} />
    </main>
  );
}
