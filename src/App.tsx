import { useState } from 'react';
import { Player } from './types';
import {
  loadPlayers,
  savePlayers,
  loadTrainerSkill,
  saveTrainerSkill,
  loadTournamentConfig,
  saveTournamentConfig
} from './services/storage';
import { Navbar, ActiveTab } from './components/Navbar';
import { TrainingView } from './components/TrainingView';
import { PlayerManagement } from './components/PlayerManagement';
import { TransferView } from './components/TransferView';
import { PwaUpdateBanner } from './components/PwaUpdateBanner';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('training');
  const [players, setPlayers] = useState<Player[]>(() => loadPlayers());
  const [trainerSkill, setTrainerSkill] = useState<number>(() => loadTrainerSkill());
  const [sessionRefreshKey, setSessionRefreshKey] = useState<number>(0);

  // Aktualisierung bei Datenänderung (z. B. nach QR-Scan, Backup-Import oder Demo-Reset)
  const refreshData = () => {
    setPlayers(loadPlayers());
    setTrainerSkill(loadTrainerSkill());
    setSessionRefreshKey(prev => prev + 1);
  };

  const handleUpdatePlayers = (updatedPlayers: Player[]) => {
    savePlayers(updatedPlayers);
    setPlayers(updatedPlayers);
  };

  const handleAddPlayer = (newPlayerData: Omit<Player, 'id' | 'createdAt'>) => {
    const newPlayer: Player = {
      ...newPlayerData,
      id: `p-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      createdAt: Date.now()
    };
    const updated = [...players, newPlayer];
    savePlayers(updated);
    setPlayers(updated);
  };

  const handleUpdatePlayer = (updatedPlayer: Player) => {
    const updated = players.map(p => (p.id === updatedPlayer.id ? updatedPlayer : p));
    savePlayers(updated);
    setPlayers(updated);
  };

  const handleDeletePlayer = (id: string) => {
    const updated = players
      .filter(p => p.id !== id)
      .map(p => (p.invitedByPlayerId === id ? { ...p, invitedByPlayerId: undefined } : p));
    savePlayers(updated);
    setPlayers(updated);

    // Gelöschten Spieler auch aus eventuellen Turnier-Paarungen & Schleifchen-Listen entfernen
    const tourn = loadTournamentConfig();
    const cleanedPairs = tourn.pairs.filter(pair => pair.player1Id !== id && pair.player2Id !== id);
    const cleanedSchleifchen = tourn.schleifchenPlayerIds.filter(pid => pid !== id);
    if (
      cleanedPairs.length !== tourn.pairs.length ||
      cleanedSchleifchen.length !== tourn.schleifchenPlayerIds.length
    ) {
      saveTournamentConfig({
        ...tourn,
        pairs: cleanedPairs,
        schleifchenPlayerIds: cleanedSchleifchen
      });
    }
  };

  const handleUpdateTrainerSkill = (skill: number) => {
    const clamped = Math.max(1, Math.min(10, skill));
    saveTrainerSkill(clamped);
    setTrainerSkill(clamped);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
      {/* PWA Update Banner (wenn online eine neue Version bereitsteht) */}
      <PwaUpdateBanner />

      {/* Mobile-optimierte Sticky Header Bar */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        playerCount={players.length}
      />

      {/* Hauptbereich */}
      <main className="flex-1 max-w-4xl w-full mx-auto p-4 sm:p-6">
        {activeTab === 'training' && (
          <TrainingView
            key={sessionRefreshKey}
            players={players}
            trainerSkill={trainerSkill}
            onUpdateTrainerSkill={handleUpdateTrainerSkill}
            onUpdatePlayers={handleUpdatePlayers}
          />
        )}

        {activeTab === 'players' && (
          <PlayerManagement
            players={players}
            onAddPlayer={handleAddPlayer}
            onUpdatePlayer={handleUpdatePlayer}
            onDeletePlayer={handleDeletePlayer}
            onUpdatePlayers={handleUpdatePlayers}
          />
        )}

        {activeTab === 'transfer' && (
          <TransferView onDataChanged={refreshData} />
        )}
      </main>

      {/* Footer mit Update-Prüfung */}
      <footer className="py-4 text-center text-xs text-slate-400 border-t border-slate-200 space-y-1">
        <div>Badminton Matchmaker • v1.1 • 100 % Offline im Browser</div>
        <div className="text-[11px] text-slate-500 font-medium">Umsetzung durch Claus Arnold und Gemini.</div>
        <div>
          <button
            onClick={() => {
              if ('serviceWorker' in navigator) {
                navigator.serviceWorker.getRegistration().then(reg => {
                  if (reg) {
                    reg.update().then(() => {
                      alert('Suche nach Updates abgeschlossen. Falls eine neue Version vorliegt, erscheint oben ein Update-Banner.');
                    });
                  } else {
                    window.location.reload();
                  }
                });
              } else {
                window.location.reload();
              }
            }}
            className="text-[11px] text-slate-400 hover:text-emerald-600 underline transition cursor-pointer"
          >
            Nach Updates suchen
          </button>
        </div>
      </footer>
    </div>
  );
}
