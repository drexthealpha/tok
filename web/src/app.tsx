import { useEffect, useState } from 'preact/hooks';
import { BASE } from './config';
import { keepChainWarm, wakeServer } from './chain';
import { PayScreen } from './screens/pay';
import { ClaimScreen } from './screens/claim';
import { WalletScreen } from './screens/wallet';
import { lazy, Suspense } from 'preact/compat';

// Chat and shop load only when opened, so the first screen downloads less.
const ChatScreen = lazy(() => import('./screens/chat').then((m) => ({ default: m.ChatScreen })));
const ShopScreen = lazy(() => import('./screens/shop').then((m) => ({ default: m.ShopScreen })));
import { counter } from './counter';

export type Route = 'pay' | 'claim' | 'wallet' | 'chat' | 'shop';

export function routeOf(pathname: string): Route {
  const p = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname.replace(/^\//, '');
  const head = p.split('/')[0] ?? '';
  if (head === 'c') return 'claim';
  if (head === 'w') return 'wallet';
  if (head === 'chat') return 'chat';
  if (head === 'shop') return 'shop';
  return 'pay';
}

export const href = (r: Route) => BASE + (r === 'pay' ? '' : r === 'claim' ? 'c' : r === 'wallet' ? 'w' : r);

export function go(r: Route) {
  history.pushState(null, '', href(r));
  dispatchEvent(new PopStateEvent('popstate'));
}

export function App() {
  const [route, setRoute] = useState<Route>(routeOf(location.pathname));
  const [count, setCount] = useState(counter.value);
  useEffect(() => {
    wakeServer();
    const cool = keepChainWarm();
    const on = () => setRoute(routeOf(location.pathname));
    addEventListener('popstate', on);
    const off = counter.subscribe(setCount);
    return () => {
      removeEventListener('popstate', on);
      off();
      cool();
    };
  }, []);
  const tab = (r: Route, label: string) => (
    <a
      href={href(r)}
      aria-current={route === r ? 'page' : undefined}
      onClick={(e) => {
        e.preventDefault();
        go(r);
      }}
    >
      {label}
    </a>
  );
  return (
    <>
      {counter.visible && <div class="counter" aria-live="polite">{count} {count === 1 ? 'action' : 'actions'}</div>}
      <div class="top">
        <span class="brand">Tok</span>
        <span class="row-gap">
          <a class="src" href="https://drexthealpha.github.io/tok/demo.mp4">Video</a>
          <a class="src" href="https://explorer.solana.com/address/2pZCUFv63kde6rkaAaZ3GGhUu4u4jzM8kBcyshZ9qauH?cluster=devnet">Program</a>
          <a class="src" href="https://github.com/drexthealpha/tok">Source</a>
          <span class="net">devnet, test money</span>
        </span>
      </div>
      {route === 'pay' && <PayScreen />}
      {route === 'claim' && <ClaimScreen />}
      {route === 'wallet' && <WalletScreen />}
      <Suspense fallback={<div class="state"><div class="spinner" /></div>}>
        {route === 'chat' && <ChatScreen />}
        {route === 'shop' && <ShopScreen />}
      </Suspense>
      {route !== 'claim' && (
        <nav class="tabs">
          {tab('pay', 'Pay')}
          {tab('chat', 'Chat')}
          {tab('shop', 'Shop')}
          {tab('wallet', 'Wallet')}
        </nav>
      )}
    </>
  );
}
