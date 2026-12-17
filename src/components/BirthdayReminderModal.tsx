import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Calendar, Bell, Plus, Trash2, X, Gift, ArrowRight } from 'lucide-react';
import { BirthdayReminder } from '../types';

export const BirthdayReminderBanner: React.FC = () => {
  const { birthdayReminders, setIsBirthdayModalOpen, setActiveFilterCategory } = useStore();

  if (birthdayReminders.length === 0) return null;

  const nextBirthday = birthdayReminders[0];

  return (
    <div className="bg-[#FAF0F4] border-b border-[#F7D8E3] py-2.5 px-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 text-neutral-800">
          <span className="w-6 h-6 rounded-full bg-[#E93B81] text-white flex items-center justify-center text-xs">
            🎂
          </span>
          <span className="font-medium">
            Upcoming celebration: <strong className="text-neutral-900 font-bold">{nextBirthday.name}</strong>'s special day is coming up!
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setActiveFilterCategory('birthday');
              const el = document.getElementById('shop-section');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="font-bold text-[#E93B81] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>Shop Birthday Cakes</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <span className="text-neutral-300">|</span>
          <button
            onClick={() => setIsBirthdayModalOpen(true)}
            className="text-neutral-600 hover:text-neutral-900 font-medium cursor-pointer"
          >
            Manage Reminders ({birthdayReminders.length})
          </button>
        </div>
      </div>
    </div>
  );
};

export const BirthdayReminderModal: React.FC = () => {
  const { 
    isBirthdayModalOpen, 
    setIsBirthdayModalOpen, 
    birthdayReminders, 
    addBirthdayReminder, 
    removeBirthdayReminder,
    setActiveFilterCategory
  } = useStore();

  const [name, setName] = useState('');
  const [relationship, setRelationship] = useState('Best Friend');
  const [birthDate, setBirthDate] = useState('');
  const [notes, setNotes] = useState('');
  const [flavour, setFlavour] = useState('Dark Chocolate Cherry');

  if (!isBirthdayModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !birthDate) return;
    
    addBirthdayReminder({
      name,
      relationship,
      birthDate,
      notes,
      favoriteFlavour: flavour,
    });

    setName('');
    setBirthDate('');
    setNotes('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-0 sm:p-4 overflow-y-auto">
      <div className="bg-[#FAF8F5] rounded-none sm:rounded-3xl max-w-lg w-full h-full sm:h-auto sm:max-h-[92vh] overflow-y-auto p-5 sm:p-6 shadow-2xl border border-[#EAE4DC] animate-in zoom-in-95">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#FAF0F4] text-[#E93B81] flex items-center justify-center">
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display font-black text-lg text-neutral-900 uppercase">
                Sweet Birthday Reminders
              </h3>
              <p className="text-xs text-neutral-500">
                Never panic-order a stale cake last-minute again.
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsBirthdayModalOpen(false)}
            aria-label="Close birthday reminders"
            className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-neutral-200 text-neutral-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Existing Reminders List */}
        <div className="mt-4 max-h-52 overflow-y-auto space-y-2">
          {birthdayReminders.map((r) => (
            <div
              key={r.id}
              className="bg-white p-3 rounded-2xl border border-neutral-200 flex items-center justify-between shadow-sm"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-neutral-900">{r.name}</span>
                  <span className="text-[10px] font-bold bg-[#FAF0F4] text-[#E93B81] px-2 py-0.5 rounded-full">
                    {r.relationship}
                  </span>
                </div>
                <div className="text-xs text-neutral-500 mt-0.5">
                  Date: <span className="font-semibold text-neutral-700">{r.birthDate}</span> · Fav: {r.favoriteFlavour}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setIsBirthdayModalOpen(false);
                    setActiveFilterCategory('birthday');
                    const el = document.getElementById('shop-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-2.5 py-1 bg-neutral-900 hover:bg-[#E93B81] text-white text-[11px] font-bold rounded-lg transition-colors"
                >
                  Send Cake
                </button>
                <button
                  onClick={() => removeBirthdayReminder(r.id)}
                  className="p-1.5 text-neutral-400 hover:text-red-500 rounded-lg hover:bg-neutral-100"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Add New Form */}
        <form onSubmit={handleSubmit} className="mt-5 pt-4 border-t border-neutral-200 space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-neutral-600">
            Add Someone to Sweet List:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input
              type="text"
              placeholder="Name (e.g. Maya)"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="px-3 py-2.5 text-base sm:text-xs rounded-xl border border-neutral-200 bg-white focus:outline-none focus:border-[#E93B81]"
            />
            <select
              value={relationship}
              onChange={(e) => setRelationship(e.target.value)}
              className="px-3 py-2.5 text-base sm:text-xs rounded-xl border border-neutral-200 bg-white focus:outline-none focus:border-[#E93B81]"
            >
              <option>Best Friend</option>
              <option>Partner</option>
              <option>Mom</option>
              <option>Dad</option>
              <option>Sibling</option>
              <option>Coworker</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              required
              className="px-3 py-2.5 text-base sm:text-xs rounded-xl border border-neutral-200 bg-white focus:outline-none focus:border-[#E93B81]"
            />
            <input
              type="text"
              placeholder="Favorite cake flavour"
              value={flavour}
              onChange={(e) => setFlavour(e.target.value)}
              className="px-3 py-2.5 text-base sm:text-xs rounded-xl border border-neutral-200 bg-white focus:outline-none focus:border-[#E93B81]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 min-h-[44px] bg-[#E93B81] hover:bg-[#d42d72] text-white rounded-xl text-xs font-black uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Save Birthday Alert</span>
          </button>
        </form>

      </div>
    </div>
  );
};
