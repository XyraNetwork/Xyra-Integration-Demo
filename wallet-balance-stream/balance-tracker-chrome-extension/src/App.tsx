
import { useState, useEffect } from 'react';
import { ConnectForm, type FormData } from './components/ConnectForm';
import { BalanceDashboard } from './components/BalanceDashboard';
import { getNonce } from './services/api';
import { signNonce } from './services/signer';
import { socketService } from './services/socket';
import { AlertCircle } from 'lucide-react';
import clsx from 'clsx';

type AppState = 'idle' | 'connecting' | 'connected' | 'error';

interface BalanceData {
  address: string;
  balance: Array<{
    assetCode: string;
    balance: string;
  }>;
}

function App() {
  const [appState, setAppState] = useState<AppState>('idle');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [balanceData, setBalanceData] = useState<BalanceData | null>(null);

  // Clean up socket on unmount
  useEffect(() => {
    return () => {
      socketService.disconnect();
    };
  }, []);

  const handleConnect = async (formData: FormData) => {
    setAppState('connecting');
    setErrorMsg('');
    setBalanceData(null);

    try {
      // 1. Fetch Nonce
      console.log('Fetching nonce for:', formData);
      let nonce: string;
      try {
        const nonceData = await getNonce();
        nonce = nonceData.nonce;
      } catch (err: any) {
        throw new Error(`Failed to fetch nonce: ${err.message} `);
      }

      // 2. Sign Nonce
      const signature = signNonce(nonce);

      // 3. Connect Socket
      const socketParams = {
        address: formData.address,
        signature,
        chain: formData.chain,
        chainType: formData.chainType
      };

      socketService.connect(
        socketParams,
        (data) => {
          // On Data
          setAppState('connected');
          setBalanceData(data);
        },
        (err) => {
          // On Error
          console.error('Socket error:', err);
          setAppState('error');
          setErrorMsg(err.message || 'Connection failed');
        }
      );

      // Removed the mock timeout logic as we are now using real services or updated logic.

    } catch (err: any) {
      console.error(err);
      setAppState('error');
      setErrorMsg(err.message || 'Failed to connect');
    }
  };

  const handleDisconnect = () => {
    socketService.disconnect();
    setAppState('idle');
    setBalanceData(null);
  };

  return (
    <div className={clsx(
      "w-[400px] h-[600px] bg-slate-950 flex flex-col p-4 overflow-auto",
      appState === 'connected' ? "items-start justify-start" : "items-center justify-center"
    )}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/20 rounded-full blur-[120px]" />
      </div>

      <div className={clsx(
        "z-10 w-full flex flex-col",
        appState === 'connected' ? "max-w-full" : "max-w-5xl items-center"
      )}>
        {appState === 'error' && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-3 text-red-400 w-full max-w-md">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p className="text-sm font-medium">{errorMsg}</p>
          </div>
        )}

        {(appState === 'idle' || appState === 'connecting' || appState === 'error') && (
          <ConnectForm
            isLoading={appState === 'connecting'}
            onSubmit={handleConnect}
          />
        )}

        {appState === 'connected' && balanceData && (
          <BalanceDashboard
            data={balanceData}
            onDisconnect={handleDisconnect}
          />
        )}
      </div>
    </div>
  );
}

export default App;
