import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import PrefetchLink from './PrefetchLink';
import { preloadPage } from '../app/pageLoaders';

jest.mock('../app/pageLoaders', () => ({ preloadPage: jest.fn() }));

test('warms the page on hover, keyboard focus, and touch while retaining caller events', () => {
  const onFocus = jest.fn();
  render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <PrefetchLink to="/path" onFocus={onFocus}>오시는 길</PrefetchLink>
    </MemoryRouter>
  );
  const link = screen.getByRole('link', { name: '오시는 길' });
  fireEvent.mouseEnter(link);
  fireEvent.focus(link);
  fireEvent.touchStart(link);
  expect(preloadPage).toHaveBeenCalledTimes(3);
  expect(preloadPage).toHaveBeenLastCalledWith('/path');
  expect(onFocus).toHaveBeenCalledTimes(1);
  expect(link).toHaveAttribute('href', '/path');
});
