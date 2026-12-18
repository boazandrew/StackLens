import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import '@/config/i18n';
import i18n from '@/config/i18n';
import { App } from '@/app/App';
import { STORAGE_KEYS } from '@/constants';
import { useSimulationStore, useThemeStore } from '@/stores';

describe('StackLens App Shell', () => {
  beforeEach(async () => {
    window.localStorage.clear();
    window.history.pushState({}, '', '/');
    await i18n.changeLanguage('en');
    useThemeStore.getState().setTheme('light');
    useSimulationStore.getState().resetSimulation();
  });

  it('renders home route in English by default', () => {
    render(<App />);
    expect(screen.getByText('The client sends a request to the server.')).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('en');
  });

  it('switches language to conversational Tamil, updates document lang, and persists choice', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'தமிழ்' }));

    expect(screen.getByText('Client ஒரு request-ஐ Server-க்கு அனுப்புது.')).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('ta');
    expect(window.localStorage.getItem(STORAGE_KEYS.language)).toBe('ta');
  });

  it('toggles dark and light theme and persists choice', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(document.documentElement.classList.contains('dark')).toBe(false);

    await user.click(screen.getByRole('button', { name: 'Switch to dark theme' }));

    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(window.localStorage.getItem(STORAGE_KEYS.theme)).toBe('dark');

    await user.click(screen.getByRole('button', { name: 'Switch to light theme' }));

    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(window.localStorage.getItem(STORAGE_KEYS.theme)).toBe('light');
  });

  it('preserves simulation state when switching languages', async () => {
    const user = userEvent.setup();
    window.history.pushState({}, '', '/learn/client-server/request-response');
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Next step' }));
    expect(screen.getByTestId('simulation-step')).toHaveTextContent('2 / 4');

    await user.click(screen.getByRole('button', { name: 'தமிழ்' }));
    expect(screen.getByText('Client ஒரு request-ஐ Server-க்கு அனுப்புது.')).toBeInTheDocument();
    expect(screen.getByTestId('simulation-step')).toHaveTextContent('2 / 4');
    expect(useSimulationStore.getState().simulation.playback.currentStepIndex).toBe(1);
  });

  it('navigates across placeholder routes including 404', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('link', { name: 'Modules' }));
    expect(screen.getByRole('heading', { name: 'Learning Modules' })).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'About' }));
    expect(screen.getByRole('heading', { name: 'About StackLens' })).toBeInTheDocument();

    window.history.pushState({}, '', '/does-not-exist');
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  });
});
