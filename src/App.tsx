/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {FarmStandards} from './components/FarmStandards';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {LeadershipSection} from './components/LeadershipSection';
import {OrderBuilder} from './components/OrderBuilder';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F9FAF8] text-[#141C17]">
      <Header />
      <main className="flex-1">
        <Hero />
        <OrderBuilder />
        <FarmStandards />
        <LeadershipSection />
      </main>
      <Footer />
    </div>
  );
}
